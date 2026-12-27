"""An exact SQLite vector store for small, document-scoped collections."""
import sqlite3
from collections import Counter
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.decomposition import TruncatedSVD
from sklearn.preprocessing import normalize
from lexical import tokens


def fit(rows, dim=96):
    tf = TfidfVectorizer(analyzer=tokens, min_df=2)
    x = tf.fit_transform(r['text'] for r in rows)
    svd = TruncatedSVD(n_components=dim, random_state=42, n_iter=7)
    svd.fit(x)
    passages = normalize(svd.transform(x)).astype('<f4')
    # The common query length factor cancels under final L2 normalization.
    terms = (svd.components_.T * tf.idf_[:, None]).astype('<f4')
    return passages, dict(zip(tf.get_feature_names_out().tolist(), terms))


def connect(path):
    db = sqlite3.connect(path)
    def dot(a, b):
        return float(np.frombuffer(a, '<f4') @ np.frombuffer(b, '<f4'))
    db.create_function('cosine', 2, dot, deterministic=True)
    return db


def populate(db, rows, passages, terms):
    with db:
        db.execute('CREATE TABLE passage (id INTEGER PRIMARY KEY, source TEXT, vec BLOB)')
        db.execute('CREATE INDEX scope ON passage(source)')
        db.execute('CREATE TABLE term (word TEXT PRIMARY KEY, vec BLOB)')
        db.executemany('INSERT INTO passage VALUES (?,?,?)',
                       ((i,r['source'],v.tobytes()) for i,(r,v) in enumerate(zip(rows,passages,strict=True))))
        db.executemany('INSERT INTO term VALUES (?,?)',
                       ((t,v.tobytes()) for t,v in terms.items()))


def encode(db, question):
    parts = []
    for t, n in Counter(tokens(question)).items():
        row = db.execute('SELECT vec FROM term WHERE word=?',(t,)).fetchone()
        if row:
            parts.append(n*np.frombuffer(row[0], '<f4'))
    if not parts:
        return None
    v = np.sum(parts, axis=0)
    length = np.linalg.norm(v)
    return (v/length).astype('<f4') if length else None


def nearest(db, source, question):
    v = encode(db, question)
    if v is None:
        return []
    sql = """SELECT cosine(vec,?) AS score, id FROM passage
             WHERE source=? AND score>0 ORDER BY score DESC, id ASC"""
    return db.execute(sql,(v.tobytes(),source)).fetchall()

"""Create a portable, offline copy of the vector index for the browser."""
from retrieval import load, connect, Path
from lexical import STOP
import json, base64

db = connect('vectors.sqlite')
rows = load()
terms, vectors = zip(*db.execute('SELECT word,vec FROM term ORDER BY word'))
docs = list(db.execute('SELECT id,source,vec FROM passage ORDER BY id'))
assert len(rows)==len(docs) and all(i==j and s==rows[j]['source'] for j,(i,s,_) in enumerate(docs))
blob = b''.join(vectors)+b''.join(d[2] for d in docs)
assert len(blob)==(len(terms)+len(rows))*96*4
payload = dict(terms=terms,rows=rows,stop=sorted(STOP),blob=base64.b64encode(blob).decode())
html = Path('template.html').read_text(encoding='utf8')
Path('index.html').write_text(html.replace('PAYLOAD',json.dumps(payload).replace('<',r'\u003c')),encoding='utf8')
db.close()

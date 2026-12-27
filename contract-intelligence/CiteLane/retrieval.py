from pathlib import Path
from lexical import Index, tokens, csv
from vectors import connect, nearest

ROOT = Path(__file__).resolve().parent


def load():
    with (ROOT/'data/passages.csv').open(encoding='utf8') as f:
        return list(csv.DictReader(f))


class Retriever(Index):
    def __init__(self, rows, db):
        super().__init__(rows)
        self.db = db

    def rank(self, source, query, method='context'):
        if method == 'context':
            hits = nearest(self.db, source, query)
            return hits[:3] if hits and hits[0][0] >= .10 else []
        if method == 'lsa':
            return nearest(self.db, source, query)
        if method != 'hybrid':
            return super().rank(source, query, method)
        terms = set(tokens(query))
        if not terms:
            return []
        hits = []
        for cosine, i in nearest(self.db, source, query):
            coverage = len(terms.intersection(self.counts[i])) / len(terms)
            score = .85*cosine + .15*coverage
            if score >= .18:
                hits.append((score,i))
        return sorted(hits, key=lambda h:(-h[0],h[1]))[:3]

    def evidence(self, source, question):
        return [dict(ref=f'P{i}',score=round(score,5),**self.rows[i])
                for score,i in self.rank(source, question)]

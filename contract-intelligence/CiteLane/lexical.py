"""Contract-scoped lexical retrieval. Labels are used only for evaluation."""
import csv, re, math
from collections import Counter, defaultdict

STOP = set("a an how what when where why do does can we who is be it are shall this that the for on of or by if in to at and under have has may any either party parties agreement contract must without with i our their will there which".split())


def tokens(text):
    return [t for t in re.findall('[a-z0-9]+', text.lower()) if t not in STOP]


class Index:
    def __init__(self, rows):
        self.docs = defaultdict(list)
        self.counts = []
        self.rows = rows
        df = Counter()
        for i, row in enumerate(rows):
            self.docs[row['source']].append(i)
            counts = Counter(tokens(row['text']))
            self.counts.append(counts)
            df.update(counts.keys())
        self.avg = sum(c.total() for c in self.counts) / len(rows)
        self.idf = {t: math.log(1 + (len(rows)-n+.5)/(n+.5)) for t,n in df.items()}

    def rank(self, source, query, method='bm25'):
        if method not in ('bm25', 'overlap'):
            raise ValueError(method)
        terms = list(dict.fromkeys(tokens(query)))
        hits = []
        for i in self.docs.get(source, []):
            c = self.counts[i]
            norm = 1.2 * (.25 + .75*c.total()/self.avg)
            matches = [t for t in terms if c[t]]
            if not matches:
                continue
            score = len(matches) if method == 'overlap' else sum(
                self.idf[t]*2.2*c[t]/(c[t]+norm) for t in matches)
            hits.append((score, i))
        return sorted(hits, key=lambda h: -h[0])

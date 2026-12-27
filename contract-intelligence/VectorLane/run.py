import csv
from pathlib import Path
from lexical import Index
from vectors import connect, populate, fit, nearest
from benchmark import benchmark


class Engine(Index):
    def __init__(self, rows, db):
        super().__init__(rows)
        self.db = db

    def rank(self, source, query, method='lsa'):
        if method == 'lsa':
            return nearest(self.db,source,query)
        return super().rank(source,query,method)


def load():
    with open('data/passages.csv', encoding='utf8') as f:
        return list(csv.DictReader(f))


if __name__ == '__main__':
    rows = load()
    path = Path('vectors.sqlite')
    tmp = Path('vectors.build.sqlite')
    if tmp.exists():
        raise FileExistsError('Check unfinished build before removing vectors.build.sqlite')
    db = connect(tmp)
    passages, terms = fit(rows)
    print(passages.shape,len(terms))
    populate(db,rows,passages,terms)
    engine = Engine(rows,db)
    with open('trials.csv','w',encoding='utf8',newline='') as f:
        writer = csv.writer(f)
        writer.writerow(['method','source','topic','question','rank_zero_if_missing'])
        for method in ['overlap','bm25','lsa']:
            stats, trials = benchmark(engine,method)
            print(method,stats)
            writer.writerows((method,*t) for t in trials)
    db.close()
    tmp.replace(path)

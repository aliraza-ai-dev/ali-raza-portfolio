from retrieval import ROOT, load, connect
from vectors import fit, populate

if __name__ == '__main__':
    rows = load()
    target = ROOT/'vectors.build.sqlite'
    if target.exists():
        raise FileExistsError('Inspect unfinished vectors.build.sqlite first')
    db = connect(target)
    try:
        populate(db,rows,*fit(rows))
    finally:
        db.close()
    target.replace(ROOT/'vectors.sqlite')

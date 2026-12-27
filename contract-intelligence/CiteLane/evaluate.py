from retrieval import Retriever, load, connect, ROOT, csv
from benchmark import benchmark
import json

if __name__ == '__main__':
    db = connect(ROOT/'vectors.sqlite')
    engine = Retriever(load(),db)
    report = {}
    for method in ['overlap','lsa','hybrid','context']:
        report[method],trials = benchmark(engine,method)
    with open(ROOT/'trials.csv','w',newline='',encoding='utf8') as f:
        writer = csv.writer(f)
        writer.writerow(['source','topic','query','rank_zero_if_missing'])
        writer.writerows(trials)
    print(report)
    (ROOT/'metrics.json').write_text(json.dumps(report,indent=2))
    db.close()

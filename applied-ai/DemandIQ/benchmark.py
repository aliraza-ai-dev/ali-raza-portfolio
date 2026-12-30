"""Generate the reproducible portfolio benchmark and offline scenario inputs."""
import csv
from datetime import date, timedelta
from pathlib import Path
import engine as e

def benchmark():
    rows=[]
    for store in e.STORES:
        for category in ['Coffee','Tea','Juice']:
            r=e.run(dict(e.example,store=store,category=category))
            rows.append({k:r[k] for k in ('store','category','tomorrow','wape','seasonal','mae','covered','units')})
    return rows


if __name__=='__main__':
    rows=benchmark()
    with open('benchmark.csv','w',newline='') as f:
        writer=csv.DictWriter(f,fieldnames=rows[0])
        writer.writeheader()
        writer.writerows(rows)
    with open('sample_sales.csv','w',newline='') as f:
        writer=csv.writer(f)
        writer.writerow(['date','units'])
        for i,v in enumerate(e.history('Riyadh','Coffee')):
            writer.writerow([date(2025,1,1)+timedelta(days=i),int(v)])
    print({k:v for k,v in e.run(e.example).items() if not isinstance(v,list) or len(v)==2})
    print('Coverage',sum(r['covered'] for r in rows),'/',56*len(rows))

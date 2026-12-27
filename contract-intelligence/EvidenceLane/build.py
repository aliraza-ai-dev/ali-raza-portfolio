from pathlib import Path
import json, csv
from search import STOP
from evaluate import QUESTIONS

with open('data/passages.csv',encoding='utf8') as f:
    payload = dict(rows=list(csv.DictReader(f)),stop=sorted(STOP),
                   questions=[QUESTIONS[k][0] for k in ['Audit Rights','Insurance','Anti-Assignment']])
html = Path('template.html').read_text(encoding='utf8')
Path('index.html').write_text(html.replace('PAYLOAD',json.dumps(payload).replace('<',r'\u003c')),encoding='utf8')

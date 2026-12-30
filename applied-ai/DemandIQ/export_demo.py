from pathlib import Path
import json
import engine as e
from benchmark import benchmark

folder=Path(__file__).parent
table=benchmark()
data={r['store']+r['category']:e.run(dict(e.example,store=r['store'],category=r['category'])) for r in table}
html=(folder/'template.html').read_text(encoding='utf8').replace('SUMMARY',json.dumps(table))
(folder/'index.html').write_text(html,encoding='utf8')
offline=html[:html.index('async function call')]+"""
const fixture="""+json.dumps(data)+"""
async function call(path,p){
 const d=fixture[p.store+p.category],target=Math.ceil(d.exact*(1+p.buffer/100))
 return {...d,...p,target,units:Math.max(0,target-p.stock)}
}
"""+html[html.index('let last,serial'):]
offline=offline.replace('<a href="/docs">API docs</a>','Offline demo · Precomputed forecasts')
(folder/'demo.html').write_text(offline,encoding='utf8')

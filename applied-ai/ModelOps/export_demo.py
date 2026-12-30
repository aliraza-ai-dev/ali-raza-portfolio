"""Refresh local dashboard and versioned metrics from the same in-memory forests."""
from pathlib import Path
import json
import sklearn
import engine as e

folder=Path(__file__).parent
html=(folder/'template.html').read_text(encoding='utf8')
(folder/'index.html').write_text(html,encoding='utf8')
reports={v:e.run(dict(version=v,floor=.90)) for v in ('rf-2','rf-5','rf-9')}
registry=dict(sklearn=sklearn.__version__,random_state=42,n_estimators=100,min_samples_leaf=5,
              data='cycles.csv',cooler_split=[3,20,100],reports=reports)
(folder/'registry.json').write_text(json.dumps(registry,indent=2,allow_nan=False))
js="""const reports="""+json.dumps(reports,allow_nan=False)+"""
async function call(path,p){
 const d=reports[p.version],r=d.records.find(x=>x.version===p.version),reasons=[]
 if(r.validation.recall<p.floor)reasons.push('Validation recall below policy')
 if(r.audit.recall<p.floor)reasons.push('Audit recall below policy')
 if(Math.max(...Object.values(d.shift))>2)reasons.push('Mean shift above 2 training standard deviations')
 return {...d,...p,reasons,decision:reasons.length?'Hold':'Eligible'}
}
"""
offline=html[:html.index('async function call')]+js+html[html.index('let last,serial'):]
offline=offline.replace('<a href="/docs">API docs</a>','Precomputed results · UCI hydraulic rig')
(folder/'demo.html').write_text(offline,encoding='utf8')

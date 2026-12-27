"""Optional Node.js check of the offline scoring implementation."""
import json, csv, subprocess
from pathlib import Path

js = Path('index.html').read_text(encoding='utf8').split('<script>')[1].split('</script>')[0]
with open('trials.csv', encoding='utf8') as f:
    tests = [r for r in list(csv.reader(f))[1:] if r[0] != 'bm25']
stub = """
class Element {
 constructor(){this.value='';this.children=[];this.style={}}
 add(x){}
 append(x){this.children.push(x)}
 replaceChildren(){this.children=[]}
}
let elements={};
const document={querySelector:s=>elements[s]??=new Element(),createElement:()=>new Element()},Option=Element;
"""
check = """
if(bundle.kw.length || bundle.lsa[0].topic!=='Audit Rights')throw Error('audit');
$('#loss').onclick();
if(bundle.kw[0].topic!=='Cap On Liability'||bundle.lsa[0].topic!=='Insurance')throw Error('cap');
q.value='zzqqvv';show();if(!$('#save').disabled)throw Error('empty');
const failed=tests.filter(([m,s,t,q,k])=>rank(s,q)[m==='lsa'?'lsa':'kw'].findIndex(h=>rows[h.i].topic===t)+1!==Number(k));
console.log('Trials',tests.length,'mismatches',failed.length);
if(failed.length) process.exit(1)
"""
subprocess.run(['node'],input=stub+js+'\nconst tests='+json.dumps(tests)+';'+check,text=True,check=True)

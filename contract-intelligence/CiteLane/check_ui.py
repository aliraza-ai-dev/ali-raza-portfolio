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
let elements={},location={origin:"null"};
const document={querySelector:s=>elements[s]??=new Element(),createElement:()=>new Element()},Option=Element;
"""
check = """
if(current.evidence[0].ref!=='P26')throw Error('audit');
$('#miss').onclick();
if(current.status!=='no_match')throw Error('miss');
const failed=tests.filter(([s,t,q,k])=>retrieve(s,q).findIndex(h=>h.topic===t)+1!==Number(k));
console.log('Trials',tests.length,'mismatches',failed.length);
if(failed.length) process.exit(1)
"""
subprocess.run(['node'],input=stub+js+'\nconst tests='+json.dumps(tests)+';'+check,text=True,check=True)

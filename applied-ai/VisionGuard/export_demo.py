"""Regenerate both local pages from their templates."""
from pathlib import Path
import json
from clips import model, cutoff

p=Path(__file__).parent
for name in ['demo','index']:
    src=(p/'templates'/(name+'.html')).read_text(encoding='utf8')
    src=src.replace('</style>',"""#lab{margin-top:24px;border-top:3px solid var(--brand)}#bars{display:grid;grid-template-columns:repeat(8,1fr);gap:8px;margin:20px 0}#bars label{margin:0;text-align:center;min-width:0;background:#101519;padding:12px 2px;border-radius:8px}#bars input{appearance:slider-vertical;writing-mode:vertical-lr;direction:rtl;height:105px;width:24px;margin:10px auto;padding:0}#bars b{display:block;font-size:14px;color:#ffbd52}#risk{font-size:26px}#presets{display:flex;flex-wrap:wrap;gap:6px}#presets button{font-size:13px}#lab p{max-width:800px}#lab h2{margin-top:10px}</style>""")
    src=src.replace('<footer>',"""<section id="lab"><div class="line"><div><small>02 / Independent simulation</small><h2>Would you review this clip?</h2></div><div id="presets"><button onclick="preset(0)">One hit</button><button onclick="preset(1)">Sustained</button><button onclick="preset(2)">Missed frames</button></div></div>
<p>Adjust the strongest in-zone score in each frame. Zero means no detection. This experiment is separate from the scene above.</p>
<div id="bars"></div><div class="line"><output id="risk" aria-live="polite"></output><em id="rule"></em><button onclick="downloadClip()">Export clip JSON ↓</button></div><p id="explain"></p><small>Simulated training data · Research only</small></section><footer>""")
    js="""
const [weights,bias,limit]=PARAMS
const traces=[[0,0,0,94,0,0,0,0],[0,0,82,88,91,78,0,0],[0,82,0,84,0,76,0,0]]
for(let i=0;i<8;i++){
 let l=document.createElement('label')
 l.innerHTML='F0'+(i+1)+'<input type="range" min="0" max="100" aria-label="Frame '+(i+1)+'" oninput="scoreClip()"><b></b>'
 $('bars').append(l)
}
const sliders=[...document.querySelectorAll('#bars input')]
function preset(n){sliders.forEach((s,i)=>s.value=traces[n][i]);scoreClip()}
function scoreClip(){
 let x=sliders.map(s=>{s.nextElementSibling.textContent=s.value+'%';return +s.value/100})
 let hits=x.map(v=>v>=.5)
 let vec=[Math.max(...x),x.reduce((a,b)=>a+b,0)/8,hits.filter(Boolean).length,hits.filter((h,i)=>h&&hits[i-1]).length]
 let z=weights.reduce((sum,w,i)=>sum+w*vec[i],bias),prob=1/(1+Math.exp(-z))
 show('risk',(prob>=limit?'Flag for review':'Below cutoff')+' · '+(100*prob).toFixed(1)+'%')
 show('rule','Any-hit rule: '+(vec[2]?'Flag':'Below cutoff'))
 show('explain','Model cutoff '+Math.round(100*limit)+'% · '+vec[2]+' frames at or above 50% · '+vec[3]+' adjacent hit pairs. Target: three or more consecutive occupied frames.')
 return {left:.45,frames:x.map(v=>v?[[.51,.31,.58,.69,v]]:[])}
}
function downloadClip(){
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(scoreClip())],{type:'application/json'}));a.download='clip.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500)
}
preset(1)
""".replace('PARAMS',json.dumps([model.coef_[0].tolist(),float(model.intercept_[0]),cutoff]))
    src=src.replace('</script>',js+'</script>').replace('return {rect:[a,b,c,d]', 'return {foot:[(a+c)/2,d],rect:[a,b,c,d]').replace('const ticket=++serial','const ticket=++serial;last=null')
    (p/(name+'.html')).write_text(src,encoding='utf8')

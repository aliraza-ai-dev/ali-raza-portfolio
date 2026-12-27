from pathlib import Path
from run import train_all
import json


def build():
    v,model,threshold,out = train_all()
    bundle = dict(vocab=v.get_feature_names_out().tolist(),idf=v.idf_.tolist(),
        w=model.coef_.tolist(),bias=model.intercept_.tolist(),
        threshold=threshold,labels=model.classes_.tolist(),
        cases=out[['source','start','end','text','topic']].to_dict('records'))
    text = json.dumps(bundle,ensure_ascii=True,separators=(',',':')).replace('<','\\u003c')
    template = Path('web/template.html').read_text(encoding='utf8')
    Path('web/index.html').write_text(template.replace('__DATA__',text),encoding='utf8')


if __name__=='__main__':
    build()

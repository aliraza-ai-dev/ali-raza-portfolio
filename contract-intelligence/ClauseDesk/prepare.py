"""Rebuild the labeled passage table from the original CUAD v1 JSON."""
import sys
import json
import re
import pandas as pd

TOPICS = ['Renewal Term','Termination For Convenience','Anti-Assignment',
          'Audit Rights','Cap On Liability','Insurance']


def extract(data):
    rows = []
    for document in data:
        for para in document['paragraphs']:
            for q in para['qas']:
                topic = q['id'].split('__')[-1]
                if topic not in TOPICS:
                    continue
                for answer in q['answers']:
                    text = answer['text']
                    start = answer['answer_start']
                    if para['context'][start:start+len(text)] != text:
                        continue
                    rows.append((document['title'],start,start+len(text),topic,text))
    return pd.DataFrame(rows,columns=['source','start','end','topic','text'])


def clean(raw):
    d = raw.copy()
    d['text'] = d.text.str.replace(r'\s+',' ',regex=True).str.strip()
    key = d.text.str.lower().str.replace(r'[^a-z0-9]+',' ',regex=True).str.strip()
    keep = d.text.str.len().between(80,1400)
    unambiguous = d.groupby(key).topic.transform('nunique').eq(1)
    return d[keep & unambiguous & ~key.duplicated()].reset_index(drop=True)


if __name__=='__main__':
    with open(sys.argv[1],encoding='utf8') as f:
        raw = extract(json.load(f)['data'])
    d = clean(raw)
    print(len(raw),len(d),d.source.nunique(),d.topic.value_counts())
    d.to_csv('data/passages.csv',index=False)

from pathlib import Path
import pandas as pd
from engine import split,vectorizer,compare,cutoff,classify
from fastapi import FastAPI
from pydantic import BaseModel, Field, ConfigDict

app = FastAPI(title='ClauseDesk | passage classifier')
train,valid,_ = split(pd.read_csv(Path(__file__).parent/'data/passages.csv'))
v = vectorizer()
x = v.fit_transform(train.text)
xv = v.transform(valid.text)
model,_ = compare(x,train.topic,xv,valid.topic)
threshold = cutoff(model.decision_function(xv),valid.topic,model.classes_)


class Passage(BaseModel):
    model_config = ConfigDict(extra='forbid',str_strip_whitespace=True)
    text: str = Field(min_length=1,max_length=5000)


@app.post('/classify')
def score(p: Passage):
    return classify(v,model,threshold,p.text)


@app.get('/topics')
def topics():
    return model.classes_.tolist()

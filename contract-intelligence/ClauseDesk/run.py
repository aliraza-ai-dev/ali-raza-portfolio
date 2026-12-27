from engine import *
from pathlib import Path
import json


def train_all():
    data = pd.read_csv('data/passages.csv')
    train,valid,test = split(data)
    print([(len(t),t.source.nunique()) for t in [train,valid,test]])
    v = vectorizer()
    x = v.fit_transform(train.text)
    xv = v.transform(valid.text)
    model,board = compare(x,train.topic,xv,valid.topic)
    print(x.shape,board)
    assert hasattr(model,'decision_function'), 'Review export for a non-linear-score model'
    labels = model.classes_
    threshold = cutoff(model.decision_function(xv),valid.topic,labels)
    xt = v.transform(test.text)
    scores = model.decision_function(xt)
    pred = model.predict(xt)
    accepted = margins(scores)>=threshold
    print(classification_report(test.topic,pred,digits=4))
    print(threshold,accepted.sum(),(pred[accepted]==test.topic[accepted]).sum())
    print(confusion_matrix(test.topic,pred,labels=labels))
    print('overlap',xt.multiply(xt).sum(axis=1).min())
    out = test.assign(predicted=pred,gap=margins(scores),accepted=accepted)
    out.to_csv('reports/test.csv',index=False)
    Path('reports/validation.json').write_text(json.dumps(board,indent=2))
    return v,model,threshold,out


if __name__=='__main__':
    train_all()

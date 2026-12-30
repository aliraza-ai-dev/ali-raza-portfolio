"""Classify short simulated clips from eight zone scores."""
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix
from engine import run


def simulate(n, seed, dropout=.20):
    rng = np.random.default_rng(seed)
    traces, labels = [], []
    for _ in range(n):
        # Hidden truth: at least three consecutive occupied frames.
        duration = int(rng.choice(9, p=[.42,.14,.10,.08,.07,.06,.05,.04,.04]))
        start = rng.integers(0,9-duration)
        occupied = (np.arange(8)>=start) & (np.arange(8)<start+duration)
        visible = occupied & (rng.random(8)>=dropout)
        scores = np.where(visible, rng.beta(6,2,8), 0.)
        noise = rng.random(8)<.12
        scores = np.maximum(scores, noise*rng.beta(3,3,8))
        traces.append(scores)
        labels.append(int(duration>=3))
    return np.array(traces), np.array(labels)


def features(scores):
    hits = scores >= .50
    return np.column_stack([scores.max(axis=1),scores.mean(axis=1),
                            hits.sum(axis=1),(hits[:,1:] & hits[:,:-1]).sum(axis=1)])


def metrics(y, pred):
    tn,fp,fn,tp = map(int,confusion_matrix(y,pred,labels=[0,1]).ravel())
    return dict(tp=tp,fp=fp,fn=fn,tn=tn,precision=round(tp/max(1,tp+fp),3),
                recall=round(tp/max(1,tp+fn),3),cost=fp+3*fn)


def train():
    x,y = simulate(3600,13)
    clf = LogisticRegression(max_iter=500).fit(features(x),y)
    val,truth = simulate(1200,14)
    p = clf.predict_proba(features(val))[:,1]
    threshold = min(range(1,100),key=lambda k:(metrics(truth,p>=k/100)['cost'],-k))/100
    return clf, threshold


model, cutoff = train()


def evaluate(seed=15, dropout=.20):
    x,y = simulate(1200,seed,dropout)
    p = model.predict_proba(features(x))[:,1]
    return {'any hit':metrics(y,x.max(axis=1)>=.5),
            'three consecutive':metrics(y,np.any(np.lib.stride_tricks.sliding_window_view(
                x>=.5,3,axis=1).all(axis=2),axis=1)),
            'logistic':metrics(y,p>=cutoff)}


def review(payload):
    frames = payload['frames']
    if not isinstance(frames,list) or len(frames)!=8 or not all(isinstance(f,list) for f in frames):
        raise ValueError('Expected eight lists of detections.')
    scores=[]
    for frame in frames:
        rows=run(dict(boxes=frame,threshold=0,left=payload['left']))['rows']
        scores.append(max((r['confidence'] for r in rows if r['status']=='Inside'),default=0.))
    vec=features(np.array([scores]))
    p=float(model.predict_proba(vec)[0,1])
    return dict(scores=scores,features=vec[0].tolist(),probability=p,
                cutoff=cutoff,flag=p>=cutoff)


if __name__=='__main__':
    print('Cutoff',cutoff,'Weights',model.coef_,model.intercept_)
    print('Standard',evaluate())
    print('Stress',evaluate(16,.45))

"""Track candidate versions on a lab dataset. Test data is a fixed audit."""
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from pathlib import Path
from functools import lru_cache


@lru_cache(maxsize=1)
def dataset():
    df = pd.read_csv(Path(__file__).with_name('cycles.csv'))
    if not df.cycle.is_unique or df.isna().any().any():
        raise ValueError("Check cycle IDs and missing values")
    return df


@lru_cache(maxsize=3)
def forest(version):
    if version not in ('rf-2','rf-5','rf-9'):
        raise ValueError('Unknown version')
    df=dataset()
    base=df[df.cooler==3]
    model=RandomForestClassifier(n_estimators=100,max_depth=int(version[3:]),
                                 min_samples_leaf=5,random_state=42)
    return model.fit(base.iloc[:,3:],base.grade>0)


def monitor(version, frame):
    df=dataset()
    sensors=df.columns[3:].tolist()
    labeled='grade' in frame
    if set(frame.columns)!=set(sensors+(['grade'] if labeled else [])) or not frame.columns.is_unique:
        raise ValueError('Provide the ten sensor columns and optional grade.')
    if not 1<=len(frame)<=5000:
        raise ValueError('Expected 1 to 5000 rows.')
    if any(c.dtype.kind not in 'iuf' for _,c in frame.items()) or not np.isfinite(frame.to_numpy()).all():
        raise ValueError('Use finite numeric values.')
    if labeled and not frame.grade.isin([0,1,2]).all():
        raise ValueError('Unknown grade.')
    x=frame[sensors]
    ref=df.loc[df.cooler==3,sensors]
    shift=((x.mean()-ref.mean()).abs()/ref.std()).sort_values(ascending=False)
    if not np.isfinite(shift).all() or (x.abs()>1e12).any().any():
        raise ValueError('Check sensor scale.')
    pred=forest(version).predict_proba(x)[:,1]>=.35
    result=dict(version=version,size=len(x),alerts=int(pred.sum()),
                drift=bool(shift.max()>2),shift=shift.to_dict(),metrics=None)
    if labeled:
        y=(frame.grade>0).to_numpy()
        tp=int((y & pred).sum())
        positives=int(y.sum())
        result['metrics']=dict(positives=positives,hits=tp,misses=positives-tp,
            false_alarms=int(pred.sum())-tp,true_negatives=int((~y & ~pred).sum()),
            recall=tp/positives if positives else None,
            precision=tp/int(pred.sum()) if pred.any() else None)
    return result


@lru_cache(maxsize=1)
def train():
    df=dataset()
    records=[]
    for version in ('rf-2','rf-5','rf-9'):
        rec=dict(version=version)
        for name,setting in [('validation',20),('audit',100)]:
            batch=monitor(version,df[df.cooler==setting].iloc[:,2:])
            rec[name]=batch['metrics']
        records.append(rec)
    return records,batch['shift']


@lru_cache(maxsize=3)
def replay(version):
    audit=dataset().query('cooler == 100').sort_values('cycle')
    windows=[]
    for start in range(0,len(audit),100):
        part=audit.iloc[start:start+100]
        r=monitor(version,part.iloc[:,2:])
        windows.append(dict(first=int(part.cycle.min()),last=int(part.cycle.max()),
                            size=r['size'],alerts=r['alerts'],metrics=r['metrics'],
                            temperature=r['shift']['temperature'],drift=r['drift']))
    return windows


def run(payload):
    records, shift = train()
    floor = payload['floor']
    if type(floor) not in (float,int):
        raise ValueError('Enter a numeric floor.')
    if not 0 <= floor <= 1:
        raise ValueError('Expected recall between 0 and 1')
    record = next((r for r in records if r['version']==payload['version']),None)
    if record is None:
        raise ValueError('Unknown version')
    reasons = []
    if record['validation']['recall'] < floor:
        reasons.append('Validation recall below policy')
    if record['audit']['recall'] < floor:
        reasons.append('Audit recall below policy')
    if max(shift.values()) > 2:
        reasons.append('Mean shift above 2 training standard deviations')
    return dict(version=record['version'],floor=floor,threshold=.35,windows=replay(record['version']),records=records, shift=shift, decision='Hold' if reasons else 'Eligible', reasons=reasons)


def track():
    import mlflow
    mlflow.set_experiment('hydraulic-audit')
    for r in train()[0]:
        with mlflow.start_run(run_name=r['version']):
            mlflow.log_params({'depth':int(r['version'][3:]), 'threshold':.35, 'seed':42})
            for label in ('validation','audit'):
                mlflow.log_metrics({label+'_'+k:v for k,v in r[label].items() if v is not None})


example = dict(version='rf-5', floor=.9)

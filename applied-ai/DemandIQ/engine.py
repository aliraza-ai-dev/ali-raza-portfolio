"""Direct one-day forecasts with expanding origins and known calendar fields."""
import os
os.environ.setdefault("OMP_NUM_THREADS","1")
from functools import lru_cache
import numpy as np
from sklearn.ensemble import HistGradientBoostingRegressor

STORES = ['Riyadh', 'Lahore', 'Doha', 'Jeddah']


def history(store, category):
    seed = STORES.index(store) + 7 * ['Coffee','Tea','Juice'].index(category)
    rng = np.random.default_rng(seed)
    day = np.arange(365)
    mean = 55 + 9*(seed%7) + .09*day + 16*np.cos(day*2*np.pi/7) + 22*(day%30<4)
    return rng.poisson(mean).astype(float)


def features(y, day):
    return [day, day%7, int(day%30<4), y[day-7], y[day-1], y[day-28:day].mean()]


def forecast_series(y, backend='hist'):
    """Return 84 one-step predictions and tomorrow, all at full precision."""
    y = np.asarray(y, dtype=float)
    if y.shape != (365,) or not np.isfinite(y).all() or (y<0).any() or (y>1e8).any():
        raise ValueError('Use 365 finite daily sales in [0, 100000000].')
    predictions = []
    for day in [281, 309, 337, 365]:
        x = [features(y, i) for i in range(28, day)]
        if backend == 'lightgbm':
            from lightgbm import LGBMRegressor
            model = LGBMRegressor(n_estimators=70, num_leaves=8, random_state=5, verbosity=-1, n_jobs=1)
        elif backend == 'hist':
            model = HistGradientBoostingRegressor(max_iter=70, max_leaf_nodes=8, random_state=5)
        else:
            raise ValueError('Unknown model')
        model.fit(x, y[28:day])
        predictions.extend(model.predict([features(y,i) for i in range(day,min(day+28,366))]))
    return np.maximum(0, predictions)


def radius(errors):
    # 27th smallest of 28 previous absolute errors for nominal 90%.
    return float(np.sort(np.abs(errors))[int(np.ceil(.90*(len(errors)+1)))-1])


def wape(actual, prediction):
    volume = actual.sum()
    return round(float(abs(actual-prediction).sum()/volume*100),2) if volume else None


def report(y, predictions, stock, buffer):
    if type(stock) is not int or not 0 <= stock <= 100000000:
        raise ValueError('Use 0 to 100000000 whole stock units.')
    if type(buffer) not in (float,int) or not 0 <= buffer <= 50:
        raise ValueError('Use a buffer from 0 to 50 percent.')
    actual, baseline, pred = y[-56:], y[-63:-7], predictions[28:-1]
    errors = y[281:] - predictions[:-1]
    widths = [radius(errors[i:i+28]) for i in (0,28,56)]
    band = np.repeat(widths[:2],28)
    target = int(np.ceil(predictions[-1]*(1+buffer/100)))
    return dict(actual=actual.tolist(), forecast=pred.round(1).tolist(), naive=baseline.tolist(),
                lower=np.maximum(0,pred-band).round(1).tolist(), upper=(pred+band).round(1).tolist(),
                covered=int((abs(actual-pred)<=band).sum()),
                interval=[round(max(0.,float(predictions[-1])-widths[-1]),1),
                          round(float(predictions[-1])+widths[-1],1)],
                wape=wape(actual,pred), seasonal=wape(actual,baseline),
                mae=round(float(abs(actual-pred).mean()),2),
                tomorrow=round(float(predictions[-1]),1), exact=float(predictions[-1]),
                units=max(0,target-stock),target=target,stock=stock,buffer=buffer)


@lru_cache(maxsize=24)
def evaluate(store, category, backend='hist'):
    y = history(store, category)
    return y, forecast_series(y,backend)


def run(payload):
    y, pred = evaluate(payload['store'], payload['category'], payload.get('backend','hist'))
    return dict(report(y,pred,payload['stock'],payload['buffer']),
                store=payload['store'], category=payload['category'])


example = dict(store='Riyadh', category='Coffee', stock=45, buffer=10)

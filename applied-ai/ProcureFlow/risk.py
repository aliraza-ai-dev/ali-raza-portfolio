"""Late relative to the supplier's promise. Synthetic demonstration only."""
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import confusion_matrix, average_precision_score, roc_auc_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler


def simulate(n=6000, seed=11):
    rng = np.random.default_rng(seed)
    score = rng.integers(75, 101, n)
    lead = rng.integers(1, 11, n)
    share = rng.uniform(0, 1, n)
    X = np.column_stack([score, lead, share])
    # These assumptions define a teaching exercise, not observed supplier behaviour.
    logits = -2.4 + .12*(90-score) + .19*(5-lead) + 2.6*share**2
    late = rng.binomial(1, 1/(1+np.exp(-logits)))
    return X, late


def split_data(X, y):
    A, T, a, t = train_test_split(X, y, test_size=.2, random_state=11, stratify=y)
    B, V, b, v = train_test_split(A, a, test_size=.25, random_state=11, stratify=a)
    return (B, b), (V, v), (T, t)


def fit(train):
    model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=500))
    return model.fit(*train)


def evaluate(y, p, cutoff):
    tn, fp, fn, tp = map(int, confusion_matrix(y, p >= cutoff, labels=[0, 1]).ravel())
    return dict(cutoff=float(cutoff), tn=tn, fp=fp, fn=fn, tp=tp,
                precision=round(tp/max(tp+fp, 1), 4), recall=round(tp/max(tp+fn, 1), 4),
                loss=fp+4*fn)


def choose(model, validation):
    X, y = validation
    p = model.predict_proba(X)[:, 1]
    return min((evaluate(y, p, k/100) for k in range(1, 101)),
               key=lambda row: (row['loss'], row['fp']))['cutoff']


train, validation, test = split_data(*simulate())
model = fit(train)
cutoff = choose(model, validation)


def advisory(score, lead, units, stock):
    if units > stock:
        return dict(late_probability=None, flag=None)
    p = float(model.predict_proba([[score, lead, units/stock]])[0, 1])
    return dict(late_probability=p, flag=p >= cutoff)


def benchmark():
    X, y = test
    p = model.predict_proba(X)[:, 1]
    print('ROC AUC', round(roc_auc_score(y, p), 4), 'AP', round(average_precision_score(y, p), 4))
    print('Never flag:', evaluate(y, np.zeros_like(p), .5))
    for k in (.5, cutoff):
        print(evaluate(y, p, k))


if __name__ == '__main__':
    benchmark()

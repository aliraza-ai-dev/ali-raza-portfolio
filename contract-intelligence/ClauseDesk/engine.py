import numpy as np
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.model_selection import GroupShuffleSplit
from sklearn.metrics import f1_score,classification_report,confusion_matrix
from sklearn.linear_model import LogisticRegression
from sklearn.svm import LinearSVC
from sklearn.naive_bayes import MultinomialNB


def split(d):
    def divide(frame,share):
        splitter = GroupShuffleSplit(n_splits=1,test_size=share,random_state=42)
        i,j = next(splitter.split(frame,groups=frame.source))
        return frame.iloc[i].copy(),frame.iloc[j].copy()
    dev,test = divide(d,.2)
    train,valid = divide(dev,.25)
    return train,valid,test


def vectorizer():
    return TfidfVectorizer(token_pattern=r'[a-z0-9]{2,}',ngram_range=(1,2),
                           min_df=2,max_features=6000,sublinear_tf=True)


def compare(x,y,xv,yv):
    models = {'Naive Bayes':MultinomialNB(alpha=.2),
              'Logistic':LogisticRegression(class_weight='balanced',max_iter=1000),
              'Linear SVM':LinearSVC(class_weight='balanced',random_state=42)}
    scores = {}
    for name, model in models.items():
        model.fit(x,y)
        scores[name] = f1_score(yv,model.predict(xv),average='macro')
    return models[max(scores,key=scores.get)],scores


def margins(scores):
    ordered = np.sort(scores,axis=1)
    return ordered[:,-1] - ordered[:,-2]


def cutoff(scores,y,classes):
    correct = classes[scores.argmax(axis=1)] == np.asarray(y)
    gap = margins(scores)
    # Maximize agreement with reference labels at minimum 80% validation coverage.
    options = []
    for t in np.unique(np.r_[0,gap]):
        mask = gap >= t
        if mask.mean() >= .8:
            options.append((correct[mask].mean(),mask.mean(),-float(t)))
    return -max(options)[2]


def explain(v,model,text):
    row = v.transform([text])
    scores = model.decision_function(row)[0]
    top = int(scores.argmax())
    values = row.multiply(model.coef_[top]).tocoo()
    terms = v.get_feature_names_out()[values.col]
    best = sorted(zip(terms,values.data),key=lambda x:-x[1])
    return [(str(t),float(w)) for t,w in best if w>0][:5]


def classify(v,model,threshold,text):
    row = v.transform([text])
    if row.nnz == 0:
        return dict(label=None,gap=0,review=True,terms=[])
    scores = model.decision_function(row)
    gap = float(margins(scores)[0])
    return dict(label=str(model.classes_[scores.argmax()]),gap=gap,
                review=gap<threshold,terms=explain(v,model,text))

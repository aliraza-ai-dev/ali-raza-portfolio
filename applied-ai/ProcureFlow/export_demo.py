"""Freeze the fitted scaler and logistic model for the offline HTML page."""
import json
import re
from pathlib import Path
from risk import model, cutoff

scale, clf = model.steps[0][1], model.steps[1][1]
w = clf.coef_[0] / scale.scale_
b = float(clf.intercept_[0] - w @ scale.mean_)
path = Path(__file__).with_name('demo.html')
data = json.dumps([*w.tolist(), b, cutoff])
html, count = re.subn(r'const params=\[.*?\];', 'const params='+data+';', path.read_text(encoding='utf8'))
assert count == 1
path.write_text(html, encoding='utf8')

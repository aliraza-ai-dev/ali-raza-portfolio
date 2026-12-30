# ModelOps | Model registry and release checks

[Interactive demo](https://alirazaml.me/demos/modelops/) · [Portfolio](https://alirazaml.me/#/projects/modelops) · [Notebook](ModelOps.ipynb)

An engineering team wants to stop a model release if performance weakens after an operating-condition change. The local registry compares three random forest depths.

## Start here

Open demo.html directly in a browser for a standalone example. The server version serves index.html and requires Python 3.12. Run the following in this directory with an active virtual environment.

    python -m pip install -r requirements.txt
    python -m unittest -v
    python -m uvicorn api:app --host 127.0.0.1 --port 8000

Visit http://127.0.0.1:8000 and http://127.0.0.1:8000/docs. GET /example gives a valid payload for POST /run. Export JSON to inspect a result.

## Example

The depth-five forest misses 106 of 328 leakage cycles in the audit. Recall equals 222 divided by 328 or about 67.68 percent. Temperature moves by 6.771 training standard deviations.

## Method and checks

The data comes from a UCI hydraulic rig. The first three columns describe cycle, cooler setting and leakage grade. Ten sensor summaries form X. Positive grade means the cycle contains leakage.

Train at cooler setting 3, validate at 20 and audit at 100. A probability score at least 0.35 flags a cycle. Compare recall to the policy floor. A large absolute mean difference in training standard deviations also blocks release.

Lowering the policy floor to 65 percent still leaves a hold because the shift check is independent. Use a new unseen rig for future decisions after exploring this audit.

## Optional integrations and boundaries

The Python service trains three forests locally. Install mlflow and run python -c "from engine import track; track()" to log metrics to your own local tracking store. The CI example tests the default implementation. There is no live cloud monitoring.

## Container

    docker build -t modelops .
    docker run --rm -p 127.0.0.1:8000:8000 modelops

This is a local portfolio prototype. Use non-sensitive examples. No authentication, external deployment or live integrations are enabled by default. Docker and optional extensions require separate environment checks. Container-local data is temporary.

N. Helwig, E. Pignanelli and A. Schütze (2015), Condition monitoring of hydraulic systems. UCI Machine Learning Repository, https://doi.org/10.24432/C5CW21. CC BY 4.0 https://creativecommons.org/licenses/by/4.0/. Adapted from the PumpWatch project. Five channels summarized per cycle, rounded to six decimals, with two condition codes. No endorsement.

## Batch monitoring and release automation

Run from repository with the dependencies installed. The notebook additionally
uses matplotlib==3.10.8. It contains the cycle data, so it also runs on its own.

    python monitor.py --version rf-5 --floor 0.90
    python monitor.py --csv unlabeled.csv --version rf-5
    python monitor.py --version rf-5 --floor 0.90 --fail-on-hold
    python export_demo.py

The third command prints the full report and exits with status 2 on Hold.
Check the JSON decision as well as the exit code because invalid CLI arguments
can also return 2. No command deploys anything. The last command regenerates
registry.json, demo.html and index.html from the local dataset and template.
The registry records evaluation snapshots and settings. The fitted estimators
are cached in memory per process and retrained on restart. The optional MLflow
path logs metrics separately. Keep new model experiments off this fixed audit.

### Custom batch contract

Use the exact ten sensor headers in unlabeled.csv and matching measurement
units. That file is the first 100 audit cycles without identifiers or labels.
Optionally supply grade for every row (0, 1 or 2). Omit cycle and cooler.
Each batch accepts 1 to 5000 rows. Small samples can give noisy shift estimates.
Treat the mean shift limit of two training standard deviations as illustrative.
This check cannot detect all changes in a distribution or label relationship.

With the server running, send the same data from Python:

    import httpx, pandas as pd
    rows = pd.read_csv('unlabeled.csv').to_dict('records')
    r = httpx.post('http://127.0.0.1:8000/monitor',
                   json={'version':'rf-5','rows':rows}, timeout=30)
    r.raise_for_status()
    print(r.json())

No labels means metrics=null. With labels, recall is null when the batch has
no positives, and precision is null without predicted positives. The replay
uses seven 100-cycle groups and one of 41, sorted by cycle. This is historical
evaluation on one laboratory dataset. No cloud service or live stream is needed.
Use a new rig or independent holdout before any deployment decision.

## Explore

[Notebook guide](01-Notebook.pdf) · [Architecture](02-Architecture.pdf) · [Interview questions](03-Interview.pdf)

The included workflow is a template for this folder as a standalone repository. Run tests locally from this directory with Python 3.12.

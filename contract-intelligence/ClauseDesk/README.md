# ClauseDesk
**Contract passage classification and review triage · Ali Raza**

Open [web/index.html](web/index.html) locally in a browser. Search the held-out contracts by passage, inspect a prediction against its source and export selected results. Paste a single English clause to see which terms drive the prediction. The standalone page runs locally without an API key.

![ClauseDesk review workspace](preview.png)

## Evaluation

The task is to assign one of six topics to an already identified passage. Topics cover renewal, termination for convenience, anti-assignment, audit rights, liability caps and insurance.

The 2,788 passages come from 432 contracts. Splitting by contract keeps passages from one document together. Training uses 1,624 passages from 258 contracts. Validation uses 625 from 87 contracts and the final test uses 539 from another 87 contracts.

| TF-IDF classifier | Validation macro F1 |
|---|---:|
| Naive Bayes | 0.9558 |
| Logistic regression | 0.9661 |
| Linear SVM | 0.9701 |

The selected SVM classified 525 of 539 test passages correctly (97.40% accuracy, 96.05% macro F1). A validation-based cutoff on the gap between the two highest scores routed 67 passages to review. Of these, 12 were errors and 55 were correct. Two errors escaped the filter. Inspect case #116 to see how termination wording in a renewal provision can mislead the classifier.

The gap is not a probability. Similar contract templates may recur across splits. This benchmark excludes ambiguous labels and does not measure extraction from PDFs, unseen categories or performance on Arabic contracts. Unrelated text can still trigger a label. Keep a human reviewer responsible for interpretation. This tool does not provide legal advice.

## Reproduce with Python 3.12

Run from the repository root in a fresh virtual environment.

```bash
python -m pip install -r requirements.txt
python export.py
python -m unittest -v
python -m uvicorn api:app
```

The exporter rebuilds the offline page. The API fits on startup. In a second terminal try

```bash
curl http://127.0.0.1:8000/topics
curl -X POST http://127.0.0.1:8000/classify -H 'Content-Type: application/json' -d '{"text":"This agreement shall automatically renew for successive one year terms."}'
```

Alternatively, build the API with Docker.

```bash
docker build -t clausedesk .
docker run --rm -p 127.0.0.1:8000:8000 clausedesk
```

Use ClauseDesk.ipynb for the standalone walkthrough. The reusable model logic lives in engine.py. Run python run.py to regenerate evaluation reports. Edit web/template.html before exporting any UI changes.

## Data and attribution

Adapted from [CUAD v1](https://huggingface.co/datasets/theatticusproject/cuad/tree/main/CUAD_v1), The Atticus Project, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The packaged CSV and demo include selected, whitespace-normalized excerpts with source titles and original character offsets. To reconstruct the CSV, download CUAD_v1.json from the source and run `python prepare.py path/to/CUAD_v1.json`. The script verifies source spans, selects six topics, keeps passages of 80–1,400 characters and removes duplicate and conflicting normalized texts.

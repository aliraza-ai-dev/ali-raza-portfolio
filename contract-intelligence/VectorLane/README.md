# VectorLane
**Ali Raza · Contract-scoped latent semantic search**

Open index.html locally. The audit example surfaces a passage about inspecting records even though none of the three retained query terms occur in the selected excerpts. Switch to the liability counterexample to see insurance displace the intended clause. Expand the source to inspect the document title and offsets. Both examples use the same Dova agreement.

## Reproduce

Use Python 3.12 in an isolated environment at the project root. VectorLane.ipynb is a standalone alternative with an embedded CSV.

```sh
python -m pip install -r requirements.txt
python run.py
python -m unittest -v
python build.py
python check_ui.py
```

The last check requires Node.js 18+ and compares ranking behavior with a minimal DOM stub. It does not validate rendering. The generated SQLite store and offline page are included. Rebuilding replaces vectors.sqlite, trials.csv and index.html. Keep data and model versions together. The scorecard in template.html is a fixed benchmark snapshot.

## Design

- lexical.py supplies tokenization and the overlap and BM25 baselines.
- vectors.py fits TF-IDF and 96-component truncated SVD on the searchable collection. It stores normalized float32 passage vectors and IDF-weighted word projections in SQLite.
- run.py joins results by CSV row position. The source index restricts candidates. A Python function registered on the SQLite connection scores them exactly by dot product. No approximate index or external API is used.
- benchmark.py checks topic ranks. trials.csv records zero for an absent match. build.py embeds the vectors, vocabulary and public text in the offline page.

## Results

For 164 contracts containing at least four of six topics, run three fixed queries per present topic. Labels enter only evaluation and display. A hit means that the annotated topic appears within the specified cutoff.

| Ranking | Hit@1 count | Hit@3 count | MRR |
|---|---:|---:|---:|
| Keyword overlap | 1557 | 1725 | 0.7144 |
| BM25 | 1500 | 1711 | 0.6993 |
| LSA | 1805 | 2112 | 0.8559 |

LSA gained 364 first hits and lost 116 against overlap in 2,292 paired trials. Only 18 question templates were used. The benchmark excludes unsupported topics and cannot measure answer sufficiency, production traffic or unseen-document generalization. Scores are not probabilities. Known terms can yield irrelevant matches. Stop words may hide negation or qualification. Review original documents before drawing conclusions.

## Data

Derived from [CUAD v1](https://huggingface.co/datasets/theatticusproject/cuad), The Atticus Project, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The EvidenceLane subset has 2,788 excerpts from 432 source titles. Selected six topics, normalized whitespace, restricted length to 80–1,400 characters and removed duplicate and ambiguous text. Offsets refer to the original source text with an exclusive end. This static page exposes all indexed excerpts. Do not use this distribution model for confidential records.

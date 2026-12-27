# EvidenceLane
**Ali Raza · Contract evidence retrieval**

Which passage identifies who can audit a manufacturer's records? Open index.html locally. The default Upjohn example retrieves the source span at [204919, 205373) using keyword overlap. Compare BM25, inspect matching terms and export the evidence as JSON. The text includes restrictions on notice and frequency that a short answer could miss.

## Reproduce
Use Python 3.10 or later from this directory. The implementation needs only the standard library. EvidenceLane.ipynb contains an independent walkthrough with the corpus embedded.

```sh
python evaluate.py
python -m unittest -v
python build.py
```

search.py handles token counts, global inverse document frequency and contract-scoped ranking. evaluate.py writes one CSV per method. Zero means no relevant hit. build.py embeds the corpus in template.html. For static hosting copy index.html to the desired public directory. The benchmark panel is a fixed snapshot of this dataset version.

## Ranking experiment

18 hand-written questions across six topics. In 164 documents with at least four indexed topics, each present topic gets three questions. Each method sees the same 2,292 trials. The first CUAD passage with the target topic counts as relevant, regardless of whether it resolves the exact question.

| Method | First hit in top 1 | First hit in top 3 | MRR |
|---|---:|---:|---:|
| Unique term overlap | 1557 | 1725 | 0.7144 |
| BM25 | 1500 | 1711 | 0.6993 |

Overlap is the default because it won on this question bank. Ties follow source CSV order. Terms use exact matching after filtering. Test the Dova promotion agreement with “Who may examine financial statements?” and then “audit records” to see a vocabulary mismatch. The fixed questions and positive-only eligibility limit generalization. A stronger evaluation needs independent queries, unsupported questions and reviewer judgments of answer sufficiency.

## Data and limits
Adapted from [CUAD v1](https://huggingface.co/datasets/theatticusproject/cuad), The Atticus Project, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), using the ClauseDesk subset. Selected 80–1400 character excerpts, normalized whitespace, removed duplicates and ambiguous labels. Original character offsets are end-exclusive. The 2,788 passages from 432 source titles cover audit, insurance, assignment, renewal, liability caps and termination for convenience.

The dashboard distributes the full public subset. Do not package confidential material this way. Search is lexical and does not generate answers, ingest PDFs or establish legal conclusions. Always check the full source.

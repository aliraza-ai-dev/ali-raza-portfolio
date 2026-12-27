# CiteLane
**Ali Raza · Local contract research assistant**

Compare the answer to its quoted evidence. CiteLane retrieves up to three passages inside a single contract and asks a local language model for short cited claims. If a reference or quote fails validation, the entire draft is withheld.

## Try it

Open index.html directly to search the bundled public excerpts without a model. For the full local application, install [Ollama](https://ollama.com/) and Python 3.12. Start Ollama first. In Windows PowerShell from the extracted project directory run

```powershell
ollama pull qwen2.5:1.5b
py -3.12 -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements.txt
.venv\Scripts\python.exe server.py
```

On macOS or Linux use python3.12 -m venv .venv and replace the Windows interpreter path with .venv/bin/python. Open http://127.0.0.1:8765 and select **Local LLM + citations**. Click Audit rights. Check the parties, notice conditions and exceptions against P26. Compare Liability limit and Missing evidence. A positive cosine score is not a guarantee that an answer exists.

## How the pieces fit

- CiteLane.ipynb embeds the CSV and rebuilds the index in memory. Switch LIVE to True only in a notebook running on the same machine as Ollama.
- lexical.py and vectors.py build the LSA features. retrieval.py selects rows by contract and ranks normalized 96-dimensional vectors stored in SQLite. IDs are CSV row positions.
- rag.py uses the [Ollama chat API](https://docs.ollama.com/api/chat) with a JSON schema. The server receives POST /ask with source and question strings. The source must be the exact title from data/passages.csv.
- Status cited means that the references and literal quotations matched. It does not establish entailment. Status insufficient means the model returned no claims. Status no_match skips generation. Status rejected blocks malformed drafts. Status offline preserves the passages when the local service fails.
- server.py binds to loopback. build.py exports public data and the vector index into a standalone evidence viewer. Only the local server enables generation.

## Reproduction and review

Run inside the Python environment. The included database is ready. Rebuild only when needed, with the server stopped.

```sh
python reindex.py
python evaluate.py
python build.py
python -m unittest -v
python check_ui.py
python review.py
```

The UI check requires Node.js 18+ and compares search ranks with a DOM stub. The HTTP test stubs the model response. Live model quality has not been measured. review.py writes five cases to review.json for human inspection with a running model. Review subject, action, conditions, support for every claim and appropriateness of abstention. Do not include offline responses as successful abstentions.

## Retrieval results

Positive-topic trials use 18 shared prompts in 164 eligible contracts. Only prompts for annotated topics present in each contract are counted. The corpus itself is indexed, not held out.

| Policy | First hit | Hit within three | MRR |
|---|---:|---:|---:|
| Overlap | 1557 | 1725 | 0.7144 |
| Unfiltered LSA | 1805 | 2112 | 0.8559 |
| Experimental hybrid with 0.18 cutoff | 1560 | 1685 | 0.7062 |
| App context with best cosine at least 0.10 | 1710 | 1953 | 0.7943 |

The app keeps the first three positive hits only when the strongest reaches 0.10. This heuristic loses 159 top-three hits compared with raw LSA on 2,292 trials. Its benefit on unsupported queries is unproven. Context MRR is truncated at three. These metrics measure topic coverage, not generated answer quality.

## Data and limitations

Derived from [CUAD v1](https://huggingface.co/datasets/theatticusproject/cuad), The Atticus Project, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The VectorLane subset contains 2,788 selected, whitespace-normalized passages from 432 contracts. Six topics, length filter 80–1,400 characters, duplicates and ambiguous labels removed. Original source offsets are end-exclusive.

This is a research prototype, not legal advice. It does not parse uploaded PDFs. Every browser receives all public excerpts. Do not use private records or expose the development server publicly. Treat inputs and model drafts as untrusted. The model weights are downloaded separately.

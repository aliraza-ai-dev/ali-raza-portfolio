# Contract intelligence
Four experiments by Ali Raza using the same 2,788 selected CUAD excerpts across 432 commercial contracts. Each folder includes a runnable notebook, Python source, tests and an offline demo.

| Project | Research question | Interactive demo |
|---|---|---|
| [ClauseDesk](ClauseDesk/) | Can a review queue catch errors without checking every prediction? | [Open demo](https://alirazaml.me/demos/clausedesk/) |
| [EvidenceLane](EvidenceLane/) | Which lexical search method brings the right topic to the top? | [Open demo](https://alirazaml.me/demos/evidencelane/) |
| [VectorLane](VectorLane/) | Can a passage rank first even if it shares no keywords with the question? | [Open demo](https://alirazaml.me/demos/vectorlane/) |
| [CiteLane](CiteLane/) | Can a reviewer trace each generated claim to the retrieved text? | [Open demo](https://alirazaml.me/demos/citelane/) |

The browser demos run on public data. CiteLane uses local Ollama for generation. Its hosted preview is evidence-only. Retrieval scores measure the presence of a matching topic, not generated answer quality.

Excerpts adapted from [CUAD v1](https://huggingface.co/datasets/theatticusproject/cuad), The Atticus Project, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Selected, normalized and deduplicated for these experiments.

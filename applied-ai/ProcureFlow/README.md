# ProcureFlow | Supplier selection under purchasing constraints

[Interactive demo](https://alirazaml.me/demos/procureflow/) · [Portfolio](https://alirazaml.me/#/projects/procureflow) · [Notebook](ProcureFlow.ipynb)

A buyer needs 120 filters within five days for SAR 17,000. The cheapest quote can arrive too late. Return an eligible shortlist or a clear hold.

## Start here

Open demo.html directly in a browser for a standalone example. The server version serves index.html and requires Python 3.12. Run the following in this directory with an active virtual environment.

    python -m pip install -r requirements.txt
    python -m unittest -v
    python -m uvicorn api:app --host 127.0.0.1 --port 8000

Visit http://127.0.0.1:8000 and http://127.0.0.1:8000/docs. GET /example gives a valid payload for POST /run. Export JSON to inspect a result.

## Example

For Dune Parts, 125 SAR x 100 percent x 120 plus zero freight gives SAR 15,000. Copperline costs SAR 13,540 but needs nine days and scores 81 against a minimum of 85.

## Method and checks

The catalog has four products. Each quote uses a fictional price multiplier, flat freight, available stock and a reliability score. The buyer enters quantity and deadline separately from free text.

Character TF-IDF turns short phrases into vectors of overlapping 3 to 5 character sequences. A dot product of normalized vectors scores similarity. A low top score or a narrow lead over the next product stops routing.

Change days from five to one and observe the hold. Try an unfamiliar product and inspect the error. For a stronger evaluation, label real procurement requests and count wrong matches and rejected requests separately.

## Optional integrations and boundaries

Demo uses keyword matching and JSON export. The API uses TF-IDF and SQLite. To use PostgreSQL, install psycopg[binary] and set DATABASE_URL. Install langgraph and run python -c "import engine as e; print(e.graph_run(e.example))" to try the optional workflow. No LLM, vendor connection or payment execution.

## Container

    docker build -t procureflow .
    docker run --rm -p 127.0.0.1:8000:8000 procureflow

This is a local portfolio prototype. Use non-sensitive examples. No authentication, external deployment or live integrations are enabled by default. Docker and optional extensions require separate environment checks. Container-local data is temporary.



## Project 11 extension | Delivery risk

Run `python risk.py` to reproduce a simulation with seed 11. The binary target
is arrival after the vendor's own promise. The policy label Late means the
promise already exceeds the buyer deadline. These are separate events.
The three features are historical supplier rating, promised lead and
requested fraction of stock. Rating is a quality index on a 100-point scale.
The simulation independently generates orders and assumes nonlinear
stock pressure. A scaled logistic model trains on 3,600 rows at startup.
Validation on 1,200 rows selects a threshold minimizing 4 FN + FP. The 4:1
ratio is illustrative. Test on 1,200 untouched rows yielded 250 hits,
56 misses and 327 false alarms at 0.22. Precision 43.3%, recall 81.7%.
All results describe synthetic orders only. Review flags do not alter ranking.
No risk is returned for insufficient stock.

Try 800 filters with SAR 110000 and five days. Dune Parts qualifies but
receives a risk flag. The offline demo uses coefficients frozen at build time.
Regenerate its coefficients with `python export_demo.py` after changing risk.py.
For real data use matured outcomes, time-based evaluation, supplier holdouts
and a separate calibration check. Include the cost of extra reviews.

## Explore

[Notebook guide](01-Notebook.pdf) · [Architecture](02-Architecture.pdf) · [Interview questions](03-Interview.pdf)

The included workflow is a template for this folder as a standalone repository. Run tests locally from this directory with Python 3.12.

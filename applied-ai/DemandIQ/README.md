# DemandIQ | Next-day demand and replenishment

[Interactive demo](https://alirazaml.me/demos/demandiq/) · [Portfolio](https://alirazaml.me/#/projects/demandiq) · [Notebook](DemandIQ.ipynb)

A store planner needs tomorrow's expected sales and an order quantity. Compare a boosted tree with repeating last week's sales, then adjust for inventory and a buffer.

## Start here

Open demo.html directly in a browser for a standalone example. The server version serves index.html and requires Python 3.12. Run the following in this directory with an active virtual environment.

    python -m pip install -r requirements.txt
    python -m unittest -v
    python -m uvicorn api:app --host 127.0.0.1 --port 8000

Visit http://127.0.0.1:8000 and http://127.0.0.1:8000/docs. GET /example gives a valid payload for POST /run. Export JSON to inspect a result.

## Example

Riyadh coffee gives 103.1 displayed units. Apply a 10 percent buffer and round the unrounded forecast upward to 114. Subtract 45 on hand to order 69. WAPE is total absolute error divided by total observed sales.

## Method and checks

Four store names and three categories label twelve simulated series. A fixed seed generates 365 daily observations per series using weekday variation, trend and a recurring calendar effect.

For day t use the day index, weekly position, calendar flag, yesterday, seven days ago and the prior 28-day mean. Fit at day indices 309 and 337, updating lag values daily. Refit at 365 for the next day.

The default 56-day illustrative backtest gives 8.81 percent WAPE against 15.51 percent for the seasonal baseline. Switch stores and inspect both scores. The synthetic generator does not model stockouts.

## Optional integrations and boundaries

The default engine uses scikit-learn histogram boosting. The offline demo ships precomputed predictions. To compare the optional alternative, install lightgbm then run python -c "import engine as e; print(e.run(dict(e.example, backend='lightgbm')))" on a fixed environment. The displayed benchmark is for the default model.

## Container

    docker build -t demandiq .
    docker run --rm -p 127.0.0.1:8000:8000 demandiq

This is a local portfolio prototype. Use non-sensitive examples. No authentication, external deployment or live integrations are enabled by default. Docker and optional extensions require separate environment checks. Container-local data is temporary.



## Reproduce the extended backtest

Run these commands from repository with the installed dependencies.

    python benchmark.py
    python sales.py sample_sales.csv --stock 45 --buffer 10
    python export_demo.py

benchmark.py regenerates benchmark.csv and the simulated sample_sales.csv.
export_demo.py rebuilds demo.html and index.html from template.html.
The standalone notebook also requires matplotlib==3.10.8.
The offline dashboard uses precomputed results. CSV analysis runs locally
through sales.py or POST /sales. Example with the server running:

    import httpx
    from pathlib import Path
    payload = dict(csv=Path('sample_sales.csv').read_text(), stock=45, buffer=10)
    r = httpx.post('http://127.0.0.1:8000/sales', json=payload, timeout=30)
    r.raise_for_status()
    print(r.json()['units'])

Use exactly 365 consecutive daily rows, oldest first, with header date,units.
Dates are YYYY-MM-DD. Units and stock must be nonnegative whole numbers
up to 100000000. One product per store per file. No imputation. The sample
uses synthetic values aligned to 2025 for demonstration. The model uses a
recurring four-day feature every 30 days anchored at row zero. Reassess
this assumption for your own data. Recorded sales may understate demand
when stock is unavailable. Replenishment assumes immediate availability.

### Forecast uncertainty

Fit at zero-based index 281 for 28 warm-up predictions, then refit at
309, 337 and 365. Each day's features include only earlier sales. For each
block, use the 27th smallest absolute error of the previous 28 forecasts
as a symmetric radius around the forecast, clipping at zero. This is an
empirical nominal 90% range. Time dependence and shifts can change coverage.
Across 12 simulated series it covered 628 of 672 test observations.
Metrics and order rounding use unrounded estimates. Zero-volume windows
return null WAPE. MAE remains available. No real retail performance claimed.

## Explore

[Notebook guide](01-Notebook.pdf) · [Architecture](02-Architecture.pdf) · [Interview questions](03-Interview.pdf)

The included workflow is a template for this folder as a standalone repository. Run tests locally from this directory with Python 3.12.

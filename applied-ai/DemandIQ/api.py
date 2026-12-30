import os
os.environ.setdefault('OMP_NUM_THREADS', '1')
from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import FileResponse
from engine import run, example

app = FastAPI(title='DemandIQ')


@app.get('/')
def index():
    return FileResponse('index.html')


@app.get('/example')
def sample():
    return example


@app.post('/run')
def analyze(data: dict):
    try:
        return run(data)
    except ImportError:
        raise HTTPException(400, 'Optional package missing. See README.')
    except (KeyError, AttributeError, ValueError, TypeError, OverflowError, IndexError) as error:
        raise HTTPException(422, 'Check input. ' + str(error)[:120])


@app.post('/sales')
def custom(data: dict):
    import csv
    from sales import analyze_sales
    try:
        return analyze_sales(data['csv'], data['stock'], data['buffer'])
    except (KeyError, TypeError, ValueError, OverflowError, csv.Error):
        raise HTTPException(422, 'Check CSV format, 365 consecutive dates, units, stock and buffer.')

import os
os.environ.setdefault('OMP_NUM_THREADS', '1')
from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import FileResponse
from engine import run, example

app = FastAPI(title='ModelOps')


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


@app.post('/monitor')
def batch(data: dict):
    from engine import monitor
    import pandas as pd
    rows=data.get('rows')
    if not isinstance(rows,list) or not 1<=len(rows)<=5000 or not all(isinstance(r,dict) for r in rows):
        raise HTTPException(422,'Expected 1 to 5000 sensor records.')
    try:
        return monitor(data['version'],pd.DataFrame(rows))
    except (TypeError, ValueError, KeyError, OverflowError):
        raise HTTPException(422,'Check model version, sensor names and numeric values.')

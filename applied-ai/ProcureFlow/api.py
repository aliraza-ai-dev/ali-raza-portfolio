import os
os.environ.setdefault('OMP_NUM_THREADS', '1')
from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import FileResponse
from engine import run, example

app = FastAPI(title='ProcureFlow')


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


@app.post('/review')
def record(data: dict):
    """Store a draft, never submit an order."""
    import sqlite3
    import json
    import hashlib
    result = analyze(data)
    if not result['supplier']:
        raise HTTPException(409, 'No eligible quote')
    value = json.dumps(result, sort_keys=True)
    key = hashlib.sha256(value.encode()).hexdigest()[:16]
    if os.getenv('DATABASE_URL'):
        import psycopg
        with psycopg.connect(os.environ['DATABASE_URL']) as db:
            db.execute('CREATE TABLE IF NOT EXISTS drafts (id TEXT PRIMARY KEY, body TEXT)')
            db.execute('INSERT INTO drafts VALUES (%s,%s) ON CONFLICT DO NOTHING',(key,value))
    else:
        with sqlite3.connect('drafts.db') as db:
            db.execute('CREATE TABLE IF NOT EXISTS drafts (id TEXT PRIMARY KEY, body TEXT)')
            db.execute('INSERT OR IGNORE INTO drafts VALUES (?,?)',(key,value))
    return {'reference': key}

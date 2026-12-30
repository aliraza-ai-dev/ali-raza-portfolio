import os
os.environ.setdefault('OMP_NUM_THREADS', '1')
from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import FileResponse
from engine import run, example

app = FastAPI(title='VisionGuard')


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


@app.post('/detect')
async def detect_image(request: Request):
    import engine
    from starlette.concurrency import run_in_threadpool
    raw = await request.body()
    if len(raw)>4000000:
        raise HTTPException(413,'Use an image below 4 MB')
    try:
        return await run_in_threadpool(engine.detect, raw)
    except Exception:
        raise HTTPException(422,'Detector unavailable. Check trusted person.pt weights, dependencies and image.')


@app.post('/clip')
def clip(data: dict):
    from clips import review
    try:
        return review(data)
    except (TypeError, ValueError, KeyError, OverflowError):
        raise HTTPException(422, 'Supply eight frames of normalized boxes and a valid left edge.')

import os
os.environ.setdefault('OMP_NUM_THREADS', '1')
from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import FileResponse
from engine import run, example

app = FastAPI(title='DocuArabia')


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


@app.post('/ocr')
async def ocr(request: Request, lang: str='eng'):
    from engine import read_image
    from starlette.concurrency import run_in_threadpool
    try:
        return {'text': await run_in_threadpool(read_image, await request.body(), lang)}
    except Exception:
        raise HTTPException(422,'Check image size, Tesseract installation and language packs.')

# DocuArabia | Arabic and English invoice reconciliation

[Interactive demo](https://alirazaml.me/demos/docuarabia/) · [Portfolio](https://alirazaml.me/#/projects/docuarabia) · [Notebook](DocuArabia.ipynb)

A finance reviewer needs the invoice reference, subtotal, VAT and total with a source line for every value. The app flags uncertain text for manual correction.

## Start here

Open demo.html directly in a browser for a standalone example. The server version serves index.html and requires Python 3.12. Run the following in this directory with an active virtual environment.

    python -m pip install -r requirements.txt
    python -m unittest -v
    python -m uvicorn api:app --host 127.0.0.1 --port 8000

Visit http://127.0.0.1:8000 and http://127.0.0.1:8000/docs. GET /example gives a valid payload for POST /run. Export JSON to inspect a result.

## Example

The bilingual sample has 12,500.00 plus 1,875.00 equaling 14,375.00. The residual equals total minus subtotal minus VAT. Reducing the VAT entry by one makes the residual positive one.

## Method and checks

Each example line has a label, colon and value. Arabic, Persian and Western digits are normalized. The current template accepts nonnegative SAR amounts with at most two decimals.

The parser checks each label at the beginning of a line, validates thousands separators and records duplicates. Decimal arithmetic preserves currency precision. The OCR stage is separate and optional.

Try deleting the total line and adding a duplicate VAT entry. For an OCR benchmark, split by vendor layout and report amount exact match separately from document balance.

## Optional integrations and boundaries

The demo accepts pasted text. The Python server adds local Tesseract OCR via POST /ocr. Install tesseract-ocr and tesseract-ocr-ara for bilingual scans. Try invoice.png with English selected. English OCR was checked on that fixture. Arabic OCR requires independent validation. This build uses rules rather than a trained transformer.

## Container

    docker build -t docuarabia .
    docker run --rm -p 127.0.0.1:8000:8000 docuarabia

This is a local portfolio prototype. Use non-sensitive examples. No authentication, external deployment or live integrations are enabled by default. Docker and optional extensions require separate environment checks. Container-local data is temporary.



## Label suggestions and evaluation

Run `python benchmark.py`. The nearest-neighbour classifier in labels.py
stores 20 manually chosen examples. Each class receives the best Dice overlap
of its character bigrams. Unknown labels require a score of at least 0.75
and a lead of 0.10 for a hint. Only exact parser rules populate fields.
Every unknown nonblank line triggers review, including extra metadata.
The four supported fields are Invoice, Subtotal, VAT and Total. This template
excludes discounts, additional charges, multiple currencies and credit notes.

The threshold minimizes 4 x wrong hints + missed relevant labels on 16
handwritten validation cases. On 24 separate probes it suggested 13 of
16 relevant labels correctly and rejected 8 of 8 unrelated labels. Three
labels were missed. Spelling variants are related. These tiny checks cannot
estimate accuracy on unseen vendors or images.

Try the label typo button and correct the label manually to VAT. Compare
the Arabic preset with the mixed-language original. Export contains extracted
fields and can contain identifying information. Use fictional examples.
A balanced result describes arithmetic only. No tax or authenticity checks.

Example API client after starting uvicorn:

    import httpx
    from pathlib import Path
    base = 'http://127.0.0.1:8000'
    scan = httpx.post(base+'/ocr?lang=eng', content=Path('invoice.png').read_bytes(), timeout=20)
    scan.raise_for_status()
    print(httpx.post(base+'/run', json=scan.json()).json())

The OCR test uses the provided English image if Tesseract is installed.
For production, enforce request limits before buffering, isolate OCR, restrict access,
audit edits, and evaluate representative scans by language and supplier.

## Explore

[Notebook guide](01-Notebook.pdf) · [Architecture](02-Architecture.pdf) · [Interview questions](03-Interview.pdf)

The included workflow is a template for this folder as a standalone repository. Run tests locally from this directory with Python 3.12.

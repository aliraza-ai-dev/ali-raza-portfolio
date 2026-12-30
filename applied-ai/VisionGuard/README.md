# VisionGuard | Restricted-zone detection review

[Interactive demo](https://alirazaml.me/demos/visionguard/) · [Portfolio](https://alirazaml.me/#/projects/visionguard) · [Notebook](VisionGuard.ipynb)

A reviewer needs to see which detected people overlap a defined floor zone. The prototype uses the bottom center of a bounding box as a proxy for foot position.

## Start here

Open demo.html directly in a browser for a standalone example. The server version serves index.html and requires Python 3.12. Run the following in this directory with an active virtual environment.

    python -m pip install -r requirements.txt
    python -m unittest -v
    python -m uvicorn api:app --host 127.0.0.1 --port 8000

Visit http://127.0.0.1:8000 and http://127.0.0.1:8000/docs. GET /example gives a valid payload for POST /run. Export JSON to inspect a result.

## Example

In Bay 04 the middle box spans 0.51 to 0.58. Its foot is at 0.545 and 0.69. It passes the 0.50 threshold and lies inside the zone. Moving the left edge to 0.60 excludes it.

## Method and checks

Each detection is a row of five normalized numbers. The first four give left, top, right and bottom coordinates. The last is the detector score. All three illustrated scenes use scripted boxes.

Filter low confidence boxes. Compute foot x as the mean of left and right, with foot y equal to bottom. Check inclusive horizontal and vertical boundaries. This step is geometry after detection.

Test a point exactly on the boundary and an inverted box. Real evaluation needs annotated camera footage split by camera location, lighting and occlusion. Report missed entries and nuisance alerts per hour.

## Optional integrations and boundaries

Use boxes.json or the illustrated scenes in demo.html. The API adds POST /detect for JPEG and PNG. Install ultralytics and PyTorch separately and supply your own trusted, appropriately licensed person.pt with a person class. No weights are bundled. No live detector results or safety claims are implied.

## Container

    docker build -t visionguard .
    docker run --rm -p 127.0.0.1:8000:8000 visionguard

This is a local portfolio prototype. Use non-sensitive examples. No authentication, external deployment or live integrations are enabled by default. Docker and optional extensions require separate environment checks. Container-local data is temporary.



## Eight-frame classification

Run `python clips.py` to reproduce the simulation. For POST /clip submit
clip.json as the request body. Each of eight frames is a list of normalized
boxes, or [] when empty. The left edge applies to all eight frames.
The model uses the maximum in-zone score per frame, counting an empty
frame as zero. Frame controls on the dashboard are independent of the
eight-slider simulation. Export clip JSON creates a /clip input with a fixed
left edge of 0.45. The top export saves single-frame results.

    curl -H "Content-Type: application/json" --data-binary @clip.json http://127.0.0.1:8000/clip

The target is at least three consecutive truly occupied frames. No identity
tracking. Inputs are peak, mean, count at or above 0.50 and adjacent hit pairs.
The logistic model trains on 3,600 simulated clips at module import. Validation
uses 1,200 clips, selecting a 0.25 cutoff by minimizing FP + 3 FN.
The cost ratio is illustrative. Run `python export_demo.py` after changing
the model or templates to refresh the frozen browser coefficients.

| Policy on 1,200 held-out simulated clips | TP | FP | FN | TN | Cost |
|---|---:|---:|---:|---:|---:|
| Any hit | 422 | 424 | 1 | 353 | 427 |
| Three consecutive hits | 281 | 4 | 142 | 773 | 430 |
| Logistic regression | 404 | 111 | 19 | 666 | 168 |

Recall falls from 95.5% to 78.6% in a second simulation with 45% dropout.
All clips have one possible occupancy interval and independent detection noise.
This does not benchmark YOLO. Correlated errors, camera perspective, frame
rate changes and multiple entries require validation on labeled recordings.
Use for education only. No live camera, emergency response or access control.

## Explore

[Notebook guide](01-Notebook.pdf) · [Architecture](02-Architecture.pdf) · [Interview questions](03-Interview.pdf)

The included workflow is a template for this folder as a standalone repository. Run tests locally from this directory with Python 3.12.

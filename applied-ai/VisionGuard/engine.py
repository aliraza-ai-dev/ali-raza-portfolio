"""Zone analytics, normalized [x1,y1,x2,y2] person detections."""
import io
from PIL import Image

SCENES = {
    'Bay 04': [[.16,.35,.225,.73,.93],[.51,.31,.58,.69,.88],[.77,.38,.83,.71,.41]],
    'East gate': [[.18,.27,.24,.61,.91],[.32,.39,.37,.74,.75]],
    'Assembly': [[.48,.33,.54,.76,.86],[.66,.30,.73,.64,.95],[.78,.35,.84,.66,.91]]
}


def run(payload):
    threshold, left = payload['threshold'], payload['left']
    if any(type(v) not in (int,float) for v in (threshold,left)):
        raise ValueError('Use numeric controls.')
    if not (0 <= threshold <= 1 and .1 <= left <= .85):
        raise ValueError('Invalid threshold or boundary.')
    boxes = payload.get('boxes')
    if boxes is None:
        boxes = SCENES[payload['scene']]
    if not isinstance(boxes, list) or len(boxes)>500:
        raise ValueError('Use at most 500 boxes.')
    for row in boxes:
        if not isinstance(row,list) or len(row)!=5 or any(type(v) not in (int,float) for v in row):
            raise ValueError('Expected five numbers per box.')
    rows = []
    for x1,y1,x2,y2,score in boxes:
        if not (0 <= x1 < x2 <= 1 and 0 <= y1 < y2 <= 1 and 0 <= score <= 1):
            raise ValueError('Invalid detection.')
        foot = (x1 + x2) / 2
        status = 'Filtered' if score < threshold else (
            'Inside' if left <= foot <= .93 and .55 <= y2 <= .88 else 'Outside')
        rows.append(dict(foot=[foot,y2], rect=[x1,y1,x2,y2], confidence=score, status=status))
    return dict(rows=rows, inside=sum(r['status']=='Inside' for r in rows))


def detect(raw):
    from pathlib import Path
    path = Path('person.pt')
    if not path.is_file():
        raise ValueError('Install the optional detector and provide trusted person.pt weights.')
    from ultralytics import YOLO
    image = Image.open(io.BytesIO(raw))
    if image.format not in ("JPEG","PNG"):
        raise ValueError("Use JPEG or PNG.")
    if image.width * image.height > 9000000:
        raise ValueError('Image is too large.')
    result = YOLO(str(path)).predict(image.convert('RGB'), conf=.01, verbose=False)[0]
    return [xy + [score] for xy, score, cls in zip(result.boxes.xyxyn.tolist(),
            result.boxes.conf.tolist(), result.boxes.cls.tolist()) if result.names[int(cls)] == 'person']


example = dict(scene='Bay 04', threshold=.5, left=.45)

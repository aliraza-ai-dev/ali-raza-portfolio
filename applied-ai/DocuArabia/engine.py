"""Bilingual invoice audit. Never infer a missing amount."""
from labels import suggest
import re
from decimal import Decimal
import subprocess
import io
from PIL import Image

LABELS = {
    'Invoice': 'invoice(?: no)?|رقم الفاتورة',
    'Subtotal': 'subtotal|المجموع الفرعي',
    'VAT': 'vat|ضريبة القيمة المضافة|الضريبة',
    'Total': 'total|الإجمالي|الاجمالي',
}
DIGITS = str.maketrans('٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹٫٬', '01234567890123456789.,')


def extract(text):
    if not isinstance(text, str) or len(text) > 20000 or len(text.splitlines()) > 200:
        raise ValueError('Use up to 200 lines and 20000 characters.')
    found, issues, hints, repeated = {}, [], [], set()
    for i, line in enumerate(text.splitlines(), 1):
        s = line.translate(DIGITS).strip()
        for field, pattern in LABELS.items():
            m = re.fullmatch(r'(?:' + pattern + r')\s*[:：#]\s*(.*)', s, re.I)
            if not m:
                continue
            value = m[1].strip()
            if field != 'Invoice':
                value = re.sub(r'(?i)^SAR\s*|\s*SAR$', '', value)
                if not re.fullmatch(r'(?:[0-9]{1,10}|[0-9]{1,3}(?:,[0-9]{3}){1,2})(?:\.[0-9]{1,2})?', value):
                    issues.append('Invalid amount on line ' + str(i))
                    continue
                value = format(Decimal(value.replace(',', '')), '.2f')
            elif not re.fullmatch('[A-Za-z0-9/-]{1,45}', value):
                issues.append('Invalid invoice ID')
                continue
            if field in found:
                repeated.add(field)
                issues.append(f'Repeated field: {field} on line {i}')
            else:
                found[field] = dict(value=value, line=i)
        if s and not any(re.match(r'(?:' + pat + r')\s*[:：#]', s, re.I) for pat in LABELS.values()):
            issues.append(f'Unrecognized line {i}')
            label = re.split('[:：#]', s, 1)[0].strip()
            hint = suggest(label)
            if hint:
                hints.append(dict(line=i, label=label, **hint))
    for key in repeated:
        found.pop(key, None)
    issues.extend('Missing: ' + k for k in LABELS if k not in found and k not in repeated)
    return found, issues, hints


def run(payload):
    fields, issues, hints = extract(payload['text'])
    delta = None
    if all(k in fields for k in ['Subtotal','VAT','Total']):
        subtotal, tax, total = [Decimal(fields[k]['value']) for k in ['Subtotal','VAT','Total']]
        delta = str(total - subtotal - tax)
        if Decimal(delta):
            issues.append('Total does not reconcile')
    return dict(hints=hints, fields=fields, issues=issues, delta=delta, status='Review' if issues else 'Balanced')


def read_image(raw, lang='eng'):
    if lang not in ('eng', 'ara+eng') or len(raw) > 4000000:
        raise ValueError('Unsupported language or image size.')
    image = Image.open(io.BytesIO(raw))
    if image.format not in ("PNG","JPEG"):
        raise ValueError("Use PNG or JPEG.")
    if image.width * image.height > 10000000:
        raise ValueError('Use a smaller image.')
    stream = io.BytesIO()
    image.convert('L').save(stream, format='PNG')
    return subprocess.run(['tesseract','stdin','stdout','-l',lang,'--psm','6'],
                          input=stream.getvalue(), capture_output=True, timeout=15, check=True).stdout.decode()


example = {'text':'رقم الفاتورة: INV-2048\nالمجموع الفرعي: ١٢٬٥٠٠٫٠٠\nVAT: 1,875.00\nالإجمالي: ١٤٬٣٧٥٫٠٠'}

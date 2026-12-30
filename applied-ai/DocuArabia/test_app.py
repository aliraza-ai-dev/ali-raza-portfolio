import unittest
from api import app
from fastapi.testclient import TestClient
import engine as e

class Tests(unittest.TestCase):
    def test_example(self):
        client = TestClient(app)
        self.assertEqual(client.get('/').status_code, 200)
        self.assertEqual(client.post('/run',json=client.get('/example').json()).json(),e.run(e.example))
        self.assertEqual(client.post('/run',json={}).status_code,422)

    def test_duplicate(self):
        self.assertEqual(e.run(e.example)['status'],'Balanced')
        self.assertEqual(e.run({'text':e.example['text']+'\nVAT: 400'})['status'],'Review')

    def test_mismatch(self):
        result=e.run({'text':e.example['text'].replace('1,875','1,874')})
        self.assertEqual(result['delta'],'1.00')
        self.assertEqual(e.run({'text':'Total: १२'})['status'],'Review')

    def test_duplicate_blocks_arithmetic(self):
        r=e.run({'text':e.example['text']+'\nVAT: 4'})
        self.assertIsNone(r['delta'])
        self.assertNotIn('VAT',r['fields'])

    def test_hint_does_not_write(self):
        r=e.run({'text':e.example['text'].replace('VAT:', 'VAT amont:')})
        self.assertEqual(r['hints'][0]['field'],'VAT')
        self.assertNotIn('VAT',r['fields'])
        self.assertIsNone(r['delta'])

    def test_formats(self):
        r=e.run({'text':'Invoice: ۱۲\nSubtotal: SAR ۰٫۱۰\nVAT: 0.20\nTotal: 0.30'})
        self.assertEqual(r['delta'],'0.00')
        self.assertEqual(r['fields']['Invoice']['value'],'12')
        for bad in ['1,87,5.00','-5','NaN','۱۲.۳۴۵','१२']:
            self.assertNotIn('VAT',e.run({'text':'VAT: '+bad})['fields'])

    def test_review_other_lines(self):
        self.assertEqual(e.run({'text':e.example['text']+'\nDiscount: 3'})['status'],'Review')

    def test_limits(self):
        c=TestClient(app)
        for text in [True, 'x'*20001, 'abc\n'*201]:
            self.assertEqual(c.post('/run',json={'text':text}).status_code,422)
        self.assertEqual(c.post('/ocr',content=b'broken').status_code,422)

    def test_scan(self):
        import shutil
        from pathlib import Path
        if not shutil.which('tesseract'):
            self.skipTest('Requires English Tesseract')
        r=TestClient(app).post('/ocr',content=Path(__file__).with_name('invoice.png').read_bytes())
        self.assertEqual(r.status_code,200)
        parsed=e.run(r.json())
        self.assertEqual(parsed['status'],'Balanced')
        self.assertEqual(parsed['fields']['Total']['value'],'575.00')

    def test_abstain(self):
        from labels import suggest
        self.assertIsNone(suggest('vendor'))
        self.assertEqual(suggest('رقم الفاتوره')['field'],'Invoice')

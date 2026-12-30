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

    def test_veto(self):
        d=e.run(dict(e.example,floor=.5))
        self.assertEqual(d['decision'],'Hold')
        self.assertEqual(len(d['reasons']),1)

    def test_registry(self):
        self.assertEqual(len(e.train()[0]),3)
        with self.assertRaises(ValueError):
            e.run(dict(e.example,version='bad'))

    def test_replay(self):
        for v in ('rf-2','rf-5','rf-9'):
            windows=e.replay(v)
            self.assertEqual(sum(w['size'] for w in windows),741)
            record=next(r for r in e.train()[0] if r['version']==v)
            self.assertEqual(sum(w['metrics']['misses'] for w in windows),record['audit']['misses'])

    def test_pending(self):
        frame=e.dataset().iloc[:20,3:]
        r=TestClient(app).post('/monitor',json=dict(rows=frame.to_dict('records'),version='rf-5'))
        self.assertEqual(r.status_code,200)
        self.assertIsNone(r.json()['metrics'])

    def test_no_positives(self):
        self.assertIsNone(e.replay('rf-5')[0]['metrics']['recall'])

    def test_schema(self):
        for rows in [[],[{'grade':2}], [{'bad':1}]]:
            self.assertEqual(TestClient(app).post('/monitor',json=dict(rows=rows,version='rf-5')).status_code,422)

    def test_numeric(self):
        for v in [None,'hi',float('inf')]:
            x=e.dataset().iloc[:5,3:].copy()
            x['power']=v
            with self.assertRaises(ValueError):
                e.monitor('rf-5',x)

    def test_floor(self):
        for v in [True,-.1,1.01,None]:
            with self.assertRaises(ValueError):
                e.run(dict(e.example,floor=v))

    def test_counts(self):
        r=e.train()[0][1]['audit']
        self.assertEqual((r['hits'],r['misses'],r['true_negatives'],r['false_alarms']),(222,106,413,0))

    def test_baseline(self):
        ref=e.dataset().query('cooler==3').iloc[:,3:]
        self.assertFalse(e.monitor('rf-2',ref)['drift'])

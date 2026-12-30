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

    def test_hold(self):
        self.assertIsNone(e.run(dict(e.example, days=1))['supplier'])
        self.assertEqual(e.run(e.example)['supplier'],'Dune Parts')
        with self.assertRaises(ValueError):
            e.run(dict(e.example,request='zzz'))

    def test_repeat(self):
        import tempfile,os,contextlib
        from unittest.mock import patch
        with tempfile.TemporaryDirectory() as d, contextlib.chdir(d), patch.dict(os.environ,DATABASE_URL=''):
            client=TestClient(app)
            a=client.post('/review',json=e.example)
            self.assertEqual(a.status_code,200)
            self.assertEqual(a.json(),client.post('/review',json=e.example).json())
            self.assertEqual(client.post('/review',json=dict(e.example,days=1)).status_code,409)

    def test_boundary(self):
        self.assertEqual(e.run(dict(e.example, days=4, budget=15000))['supplier'], 'Dune Parts')
        self.assertEqual(e.run(dict(e.example, budget=14999))['decision'], 'Hold')
        self.assertEqual(e.run(dict(e.example, days=2))['supplier'], 'Harbor Supply')

    def test_input(self):
        for value in (True, 0, 1.2, 1201, '10'):
            with self.assertRaises(ValueError):
                e.run(dict(e.example, units=value))

    def test_risk(self):
        import risk
        self.assertIsNone(risk.advisory(90, 4, 501, 500)['flag'])
        d = e.run(dict(e.example, units=800, budget=110000))
        self.assertEqual(d['supplier'], 'Dune Parts')
        self.assertTrue(d['quotes'][0]['flag'])
        self.assertEqual([len(x) for x,y in (risk.train,risk.validation,risk.test)], [3600,1200,1200])

    def test_cost(self):
        import risk
        import numpy as np
        self.assertEqual(risk.evaluate([1, 0],np.array([.1,.3]), .2)['loss'], 5)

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

    def test_future(self):
        a=e.history('Doha','Coffee')
        b=a.copy()
        b[309:]=0
        self.assertEqual(e.features(a,309),e.features(b,309))

    def test_stock(self):
        x=e.run(dict(e.example,stock=999))
        self.assertEqual(len(x['actual']),56)
        self.assertEqual(x['units'],0)

    def test_zero(self):
        import numpy as np
        y=np.zeros(365)
        d=e.report(y,e.forecast_series(y),0,0)
        self.assertIsNone(d['wape'])
        self.assertEqual(d['interval'],[0,0])
        self.assertEqual(d['units'],0)

    def test_invalid(self):
        for field,value in [('stock',False),('stock',-1),('buffer',51),('buffer',True)]:
            with self.assertRaises(ValueError):
                e.run(dict(e.example,**{field:value}))

    def test_band_no_future(self):
        y,p=e.evaluate('Riyadh','Coffee')
        changed=y.copy()
        changed[309:]=0
        q=e.forecast_series(changed)
        self.assertAlmostEqual(q[28],p[28])
        self.assertEqual(e.report(changed,q,0,0)['upper'][0],e.report(y,p,0,0)['upper'][0])

    def test_rank(self):
        import numpy as np
        self.assertEqual(e.radius(np.arange(1,29)),27)

    def test_csv(self):
        from pathlib import Path
        txt=Path(__file__).with_name('sample_sales.csv').read_text()
        r=TestClient(app).post('/sales',json=dict(csv=txt,stock=45,buffer=10))
        self.assertEqual(r.status_code,200)
        self.assertEqual(r.json()['forecast_date'],'2026-01-01')
        self.assertEqual(r.json()['units'],69)

    def test_bad_csv(self):
        from sales import parse_sales
        for text in ['date,units\n2025-01-01,2\n2025-01-03,1','date,units\n2025-01-01,-2','date,units\n']:
            with self.assertRaises(ValueError):
                parse_sales(text)
        self.assertEqual(TestClient(app).post('/sales',json={}).status_code,422)

    def test_rounding(self):
        import numpy as np
        d=e.report(np.ones(365),np.full(85,100.01),0,0)
        self.assertEqual(d['tomorrow'],100.0)
        self.assertEqual(d['target'],101)

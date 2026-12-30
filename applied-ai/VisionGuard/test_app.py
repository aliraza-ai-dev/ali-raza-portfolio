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

    def test_boundary(self):
        result=e.run(dict(e.example,boxes=[[.4,.25,.5,.55,.5]]))
        self.assertEqual(result['inside'],1)
        self.assertEqual(e.run(dict(e.example,threshold=.95))['inside'],0)

    def test_invalid(self):
        with self.assertRaises(ValueError):
            e.run(dict(e.example,boxes=[[.6,.1,.4,.9,.8]]))

    def test_shape(self):
        for x in [[True,0,.8,.7,.6],[.2,.3,.4,.6,'0.8'],[.1,.2]]:
            self.assertEqual(TestClient(app).post('/run',json=dict(e.example,boxes=[x])).status_code,422)

    def test_scenes(self):
        self.assertEqual([e.run(dict(e.example,scene=s))['inside'] for s in e.SCENES],[1,0,3])

    def test_pairs(self):
        import clips, numpy as np
        self.assertEqual(clips.features(np.array([[.5,.5,.5,0,0,0,0,0]]))[0].tolist(),[.5,.1875,3,2])

    def test_clip(self):
        from clips import review
        box=[[.51,.3,.58,.69,.88]]
        p={'frames':[box]*4+[[]]*4,'left':.45}
        self.assertTrue(review(p)['flag'])
        self.assertFalse(review(dict(p,left=.6))['flag'])
        self.assertEqual(TestClient(app).post('/clip',json=p).json(),review(p))

    def test_short(self):
        self.assertEqual(TestClient(app).post('/clip',json={'frames':[[]]*7,'left':.45}).status_code,422)

    def test_all_empty(self):
        from clips import review
        self.assertFalse(review(dict(frames=[[]]*8,left=.45))['flag'])

    def test_one_peak(self):
        from clips import review
        self.assertFalse(review(dict(frames=[[]]*7+[[[.4,.2,.7,.8,.98]]],left=.45))['flag'])

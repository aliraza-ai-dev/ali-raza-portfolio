import unittest
from fastapi.testclient import TestClient
from api import app, v, model, threshold, train, valid
from engine import pd, np, classify, margins, split, cutoff
from prepare import clean
client = TestClient(app)
d = pd.read_csv('data/passages.csv')
test = split(d)[2]


class Checks(unittest.TestCase):
    def test_groups(self):
        a,b,c = [set(f.source) for f in (train,valid,test)]
        self.assertFalse((a&b)|(a&c)|(b&c))

    def test_clean(self):
        self.assertEqual(len(clean(d)),len(d))
        self.assertTrue((d.end>d.start).all())

    def test_duplicate_and_conflict(self):
        x=d.head(1)
        self.assertEqual(len(clean(pd.concat([x,x],ignore_index=True))),1)
        self.assertEqual(len(clean(pd.concat([x,x.assign(topic='Other')],ignore_index=True))),0)

    def test_vocabulary(self):
        self.assertTrue(v.transform(['zzzzunknownxyz']).nnz==0)

    def test_margin(self):
        self.assertAlmostEqual(margins(np.array([[.2,.3,.9]]))[0],.6)

    def test_validation(self):
        s = model.decision_function(v.transform(valid.text))
        self.assertGreaterEqual((margins(s)>=threshold).mean(),.8)

    def test_reference(self):
        pred=model.predict(v.transform(test.text))
        self.assertEqual((pred==test.topic).sum(),525)

    def test_api(self):
        self.assertEqual(len(client.get('/topics').json()),6)
        out=client.post('/classify',json={'text':test.text.iloc[0]}).json()
        self.assertEqual(out['label'],'Renewal Term')
        self.assertTrue(out['terms'])

    def test_unknown(self):
        self.assertIsNone(classify(v,model,threshold,'???')['label'])

    def test_validation_errors(self):
        for text in ['  ','x'*5001]:
            self.assertEqual(client.post('/classify',json={'text':text}).status_code,422)

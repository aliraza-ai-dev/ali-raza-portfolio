import unittest
from evaluate import Index, benchmark, csv
from search import tokens


class SearchTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with open('data/passages.csv',encoding='utf8') as f:
            cls.idx = Index(list(csv.DictReader(f)))
        cls.s = cls.idx.rows[0]['source']

    def test_shape(self):
        self.assertEqual((len(self.idx.docs),len(self.idx.rows)), (432,2788))

    def test_empty(self):
        for q in ['','the is a','xxyyzzqq']:
            self.assertEqual(self.idx.rank(self.s,q), [])

    def test_repetition(self):
        self.assertEqual(self.idx.rank(self.s,'annual'),self.idx.rank(self.s,'annual ANNUAL'))

    def test_scope(self):
        for source in self.idx.docs:
            for _, i in self.idx.rank(source,'terms assignment records liability insurance'):
                self.assertEqual(source,self.idx.rows[i]['source'])

    def test_topical(self):
        self.assertEqual(self.idx.rank(self.s,'renewable')[0][1],0)

    def test_totals(self):
        for m,t in [('bm25',1500),('overlap',1557)]:
            self.assertEqual(benchmark(self.idx,m)[0]['top1'],t)

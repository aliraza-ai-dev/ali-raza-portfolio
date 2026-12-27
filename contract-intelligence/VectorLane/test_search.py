import unittest
import numpy as np
from run import load, Engine, connect, benchmark
from vectors import encode


class TestStore(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.db = connect('vectors.sqlite')
        cls.engine = Engine(load(),cls.db)
        cls.s = next(s for s in cls.engine.docs if s.startswith('Dova'))

    @classmethod
    def tearDownClass(cls):
        cls.db.close()

    def test_dimensions(self):
        self.assertEqual(self.db.execute('SELECT COUNT(*) FROM passage WHERE length(vec)=384').fetchone()[0],2788)

    def test_norm(self):
        self.assertAlmostEqual(float(np.linalg.norm(encode(self.db,'audit records'))),1,places=5)

    def test_unknown(self):
        for q in ['the','', 'zzqqvv']:
            self.assertEqual(self.engine.rank(self.s,q),[])

    def test_invalid_scope(self):
        self.assertEqual(self.engine.rank("missing source",'audit'),[])

    def test_isolation(self):
        for s in self.engine.docs:
            for _,i in self.engine.rank(s,'insurance audit'):
                self.assertEqual(self.engine.rows[i]['source'],s)

    def test_audit(self):
        q = 'Who may examine financial statements?'
        self.assertEqual(self.engine.rank(self.s,q,'overlap'),[])
        self.assertEqual(self.engine.rank(self.s,q)[0][1],26)

    def test_regression(self):
        q = 'Is there a cap on liability?'
        topics = [self.engine.rows[i]['topic'] for _,i in self.engine.rank(self.s,q)[:2]]
        self.assertEqual(topics,['Insurance','Cap On Liability'])

    def test_counts(self):
        self.assertEqual(benchmark(self.engine,'lsa')[0]['top1'],1805)

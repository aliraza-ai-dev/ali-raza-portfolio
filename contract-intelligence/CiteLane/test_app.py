import json
import threading
import unittest
from unittest.mock import Mock, patch
from http.server import ThreadingHTTPServer
from urllib.request import Request,urlopen
from retrieval import Retriever, load, ROOT, connect
from rag import ask
from server import Handler


class Tests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.db = connect(ROOT/'vectors.sqlite')
        cls.e = Retriever(load(),cls.db)
        cls.s = next(s for s in cls.e.docs if s.startswith('Dova'))
        cls.q = 'Who may examine financial statements?'
        cls.example = dict(answer='Review the accounting firm requirement.',ref='P26',
                           quote='through certified public accounting firm or other auditor')

    @classmethod
    def tearDownClass(cls):
        cls.db.close()

    def draft(self,**changes):
        return ask(self.e,self.s,self.q,lambda messages:dict(claims=[dict(self.example,**changes)]))

    def test_quote(self):
        self.assertEqual(self.draft()['status'],'cited')

    def test_bad_id(self):
        self.assertEqual(self.draft(ref='P900')['status'],'rejected')

    def test_fabricated(self):
        self.assertEqual(self.draft(quote='A made up clause with enough characters')['status'],'rejected')

    def test_partial(self):
        result = ask(self.e,self.s,self.q,lambda m:dict(claims=[self.example,{}]))
        self.assertEqual(result['claims'],[])

    def test_no_match_skips_model(self):
        model = Mock()
        self.assertEqual(ask(self.e,self.s,'What is the CEO salary?',model)['status'],'no_match')
        model.assert_not_called()

    def test_bad_source(self):
        with self.assertRaises(ValueError):
            ask(self.e,'unknown',self.q)

    def test_scope(self):
        for s in self.e.docs:
            evidence = self.e.evidence(s,self.q)
            self.assertLessEqual(len(evidence),3)
            self.assertTrue(all(p['source']==s for p in evidence))

    def test_insufficient(self):
        self.assertEqual(ask(self.e,self.s,self.q,lambda m:{'claims':[]})['status'],'insufficient')

    def test_offline(self):
        self.assertEqual(ask(self.e,self.s,self.q,Mock(side_effect=TimeoutError))['status'],'offline')

    def test_excerpts(self):
        self.assertEqual(ask(self.e,self.s,self.q,None)['evidence'][0]['ref'],'P26')

    def test_http_with_stubbed_model(self):
        with ThreadingHTTPServer(('127.0.0.1',0),Handler) as app:
            thread = threading.Thread(target=app.serve_forever,daemon=True)
            thread.start()
            try:
                url = 'http://127.0.0.1:'+str(app.server_port)
                with urlopen(url) as f:
                    self.assertIn(b'CiteLane',f.read())
                req = Request(url+'/ask',json.dumps(dict(source=self.s,question=self.q)).encode(),
                              {'Content-Type':'application/json'})
                from io import BytesIO
                body = dict(message=dict(content=json.dumps(dict(claims=[self.example]))))
                with patch('rag.urllib.request.urlopen',return_value=BytesIO(json.dumps(body).encode())) as model:
                    with urlopen(req) as f:
                        self.assertEqual(json.load(f)['status'],'cited')
                    self.assertIn('P26',model.call_args.args[0].data.decode())
            finally:
                app.shutdown()
                thread.join()

"""Single-user loopback demo. Serve only the app and its JSON endpoint."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
from contextlib import closing
from retrieval import load, ROOT, Retriever, connect
from rag import ask

ROWS = load()


class Handler(BaseHTTPRequestHandler):
    def send_bytes(self, status, data, kind='application/json'):
        self.send_response(status)
        self.send_header('Content-Type',kind+'; charset=utf-8')
        self.send_header('Content-Length',str(len(data)))
        self.send_header('Cache-Control','no-store')
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        if self.path not in ('/','/index.html'):
            return self.send_error(404)
        self.send_bytes(200,(ROOT/'index.html').read_bytes(),'text/html')

    def do_POST(self):
        if self.path != '/ask' or self.headers.get_content_type()!='application/json':
            return self.send_error(400)
        if self.headers.get('Origin') not in (None,'http://127.0.0.1:8765','http://localhost:8765'):
            return self.send_error(403)
        try:
            length = int(self.headers.get('Content-Length',0))
            if not 0<length<=8192:
                raise ValueError
            obj = json.loads(self.rfile.read(length))
            with closing(connect(ROOT/'vectors.sqlite')) as db:
                result = ask(Retriever(ROWS,db),obj['source'],obj['question'])
        except (KeyError,TypeError,ValueError):
            return self.send_bytes(400,b'{"error":"Invalid request"}')
        self.send_bytes(200,json.dumps(result).encode())


if __name__ == '__main__':
    print('Open http://127.0.0.1:8765',flush=True)
    ThreadingHTTPServer(('127.0.0.1',8765),Handler).serve_forever()

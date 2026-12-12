"""Test doubles for the PC uploader: a tiny in-memory GitHub API and an ntfy endpoint on one local
HTTP server. Used by test_flow.py; nothing here talks to the internet."""
import base64
import hashlib
import http.server
import json
import threading
import urllib.parse

REPO = 'anjana9969/techsplained'
CHANNEL = 'UCirbzUdu_-qWpiUxpbz9Hcw'
TOKEN = 'test-token'


def blob_sha(b):
    return hashlib.sha1(b'blob %d\0' % len(b) + b).hexdigest()


class Repo:
    def __init__(self, main_files, media_files):
        self.blobs, self.trees, self.commits, self.refs = {}, {}, {}, {}
        self.main = {p: self.put_blob(b) for p, b in main_files.items()}
        self.main_commits = []           # commit messages on main
        self.conflict_once = {}          # path -> function(text) -> text: a "concurrent push" before our PUT
        self.fail_put = {}               # path -> number of PUTs that fail with HTTP 500
        self.fail_api_raw = set()        # media paths whose API download fails (raw fallback is used)
        self.lock = threading.Lock()
        if media_files:
            tree = self.make_tree([{'path': p, 'mode': '100644', 'type': 'blob', 'sha': self.put_blob(b)}
                                   for p, b in media_files.items()])
            self.refs['media'] = self.make_commit(tree, 'Pending uploads', [])

    def put_blob(self, b):
        sha = blob_sha(b)
        self.blobs[sha] = b
        return sha

    def make_tree(self, entries):
        entries = sorted(entries, key=lambda e: e['path'])
        sha = hashlib.sha1(json.dumps(entries, sort_keys=True).encode()).hexdigest()
        self.trees[sha] = entries
        return sha

    def make_commit(self, tree, message, parents):
        sha = hashlib.sha1(f'{tree}{message}{parents}{len(self.commits)}'.encode()).hexdigest()
        self.commits[sha] = {'tree': tree, 'message': message, 'parents': parents}
        return sha

    def text(self, path):
        return self.blobs[self.main[path]].decode('utf-8')

    def set_text(self, path, text, message='concurrent push'):
        self.main[path] = self.put_blob(text.encode('utf-8'))
        self.main_commits.append(message)

    def media_files(self):
        if 'media' not in self.refs:
            return {}
        tree = self.trees[self.commits[self.refs['media']]['tree']]
        return {e['path']: self.blobs[e['sha']] for e in tree}


class Mock:
    def __init__(self, main_files, media_files):
        self.repo = Repo(main_files, media_files)
        self.notifications = []   # (topic, title, body)
        mock = self

        class H(http.server.BaseHTTPRequestHandler):
            def log_message(self, *a):
                pass

            def send(self, code, body=b'', ctype='application/json', headers=None):
                if isinstance(body, (dict, list)):
                    body = json.dumps(body).encode()
                elif isinstance(body, str):
                    body = body.encode()
                self.send_response(code)
                self.send_header('Content-Type', ctype)
                self.send_header('Content-Length', str(len(body)))
                for k, v in (headers or {}).items():
                    self.send_header(k, v)
                self.end_headers()
                self.wfile.write(body)

            def body(self):
                n = int(self.headers.get('Content-Length') or 0)
                return self.rfile.read(n) if n else b''

            def authed(self):
                return self.headers.get('Authorization') == 'Bearer ' + TOKEN

            def do_GET(self):
                mock.route(self, 'GET')

            def do_POST(self):
                mock.route(self, 'POST')

            def do_PUT(self):
                mock.route(self, 'PUT')

            def do_PATCH(self):
                mock.route(self, 'PATCH')

        self.server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H)
        self.base = f'http://127.0.0.1:{self.server.server_address[1]}'
        threading.Thread(target=self.server.serve_forever, daemon=True).start()

    def stop(self):
        self.server.shutdown()

    def env(self):
        return {'TS_API': self.base + '/api', 'TS_RAW': self.base + '/raw', 'TS_NTFY': self.base + '/ntfy'}

    # ----- routing -----
    def route(self, h, method):
        u = urllib.parse.urlsplit(h.path)
        q = dict(urllib.parse.parse_qsl(u.query))
        p = u.path
        try:
            if p.startswith('/api/repos/' + REPO + '/'):
                return self.github(h, method, p[len('/api/repos/' + REPO + '/'):], q)
            if p.startswith('/raw/' + REPO + '/'):
                ref, path = p[len('/raw/' + REPO + '/'):].split('/', 1)
                files = self.repo.media_files() if ref == 'media' else {k: self.repo.blobs[v] for k, v in self.repo.main.items()}
                return h.send(200, files[path], 'application/octet-stream') if path in files else h.send(404, 'not found', 'text/plain')
            if p.startswith('/ntfy/'):
                self.notifications.append((p[6:], h.headers.get('Title'), h.body().decode('utf-8')))
                return h.send(200, {'ok': True})
            h.send(404, 'no route', 'text/plain')
        except Exception as e:  # make test failures visible
            h.send(500, {'message': f'mock error: {e!r}'})
            raise

    def github(self, h, method, p, q):
        r = self.repo
        with r.lock:
            if p.startswith('contents/'):
                path = p[len('contents/'):]
                ref = q.get('ref', 'main')
                if method == 'GET':
                    if ref == 'media':
                        files = r.media_files()
                        if path not in files:
                            return h.send(404, {'message': 'Not Found'})
                        if path in r.fail_api_raw:
                            return h.send(500, {'message': 'simulated API failure'})
                        return h.send(200, files[path], 'application/octet-stream')
                    if path not in r.main:
                        return h.send(404, {'message': 'Not Found'})
                    b = r.blobs[r.main[path]]
                    if 'raw' in (h.headers.get('Accept') or ''):
                        return h.send(200, b, 'application/octet-stream')
                    return h.send(200, {'sha': r.main[path], 'encoding': 'base64', 'content': base64.b64encode(b).decode()})
                if method == 'PUT':
                    if not h.authed():
                        return h.send(401, {'message': 'Requires authentication'})
                    body = json.loads(h.body())
                    if r.fail_put.get(path):
                        r.fail_put[path] -= 1
                        return h.send(500, {'message': 'simulated server error'})
                    if path in r.conflict_once:  # someone else pushed just before us
                        r.set_text(path, r.conflict_once.pop(path)(r.text(path)))
                    if body.get('sha') != r.main.get(path):
                        return h.send(409, {'message': f'{path} does not match {body.get("sha")}'})
                    r.set_text(path, base64.b64decode(body['content']).decode('utf-8'), body['message'])
                    return h.send(200, {'content': {'sha': r.main[path]}, 'commit': {'sha': 'c' * 40}})
            if p == 'git/ref/heads/media' and method == 'GET':
                if 'media' not in r.refs:
                    return h.send(404, {'message': 'Not Found'})
                return h.send(200, {'ref': 'refs/heads/media', 'object': {'sha': r.refs['media'], 'type': 'commit'}})
            if p.startswith('git/trees/') and method == 'GET':
                sha = p[len('git/trees/'):]
                tree = r.commits[sha]['tree'] if sha in r.commits else sha
                entries = [dict(e, size=len(r.blobs[e['sha']])) for e in r.trees[tree]]
                return h.send(200, {'sha': tree, 'tree': entries, 'truncated': False})
            if not h.authed():
                return h.send(401, {'message': 'Requires authentication'})
            body = json.loads(h.body() or b'{}')
            if p == 'git/trees' and method == 'POST':
                entries = []
                for e in body['tree']:
                    sha = r.put_blob(e['content'].encode()) if 'content' in e else e['sha']
                    if sha not in r.blobs:
                        return h.send(422, {'message': f'unknown blob {sha}'})
                    entries.append({'path': e['path'], 'mode': e['mode'], 'type': 'blob', 'sha': sha})
                return h.send(201, {'sha': r.make_tree(entries)})
            if p == 'git/commits' and method == 'POST':
                if body['tree'] not in r.trees:
                    return h.send(422, {'message': 'unknown tree'})
                return h.send(201, {'sha': r.make_commit(body['tree'], body['message'], body.get('parents', []))})
            if p == 'git/refs/heads/media' and method == 'PATCH':
                if body['sha'] not in r.commits:
                    return h.send(422, {'message': 'unknown commit'})
                r.refs['media'] = body['sha']
                return h.send(200, {'ref': 'refs/heads/media', 'object': {'sha': body['sha']}})
            if p == 'git/blobs' and method == 'POST':
                return h.send(201, {'sha': r.put_blob(body['content'].encode())})
        h.send(404, {'message': 'mock: no such endpoint ' + p})

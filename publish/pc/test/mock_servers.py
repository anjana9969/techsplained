"""Test doubles for the PC uploader: a tiny in-memory GitHub API, a mock of the YouTube Studio upload
dialog (served with a strict CSP and Trusted Types, like Studio) and an ntfy endpoint, all on one
local HTTP server. Used by test_flow.py; nothing here talks to the internet."""
import base64
import calendar
import datetime as dt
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


def studio_page(today):
    months = []
    y, m = today.year, today.month
    for _ in range(3):
        days = ''.join(f'<span class="calendar-day">{d}</span> ' for d in range(1, calendar.monthrange(y, m)[1] + 1))
        months.append(f'<div class="calendar-month"><div class="calendar-header">{calendar.month_abbr[m]} {y}</div>{days}</div>')
        y, m = (y + 1, 1) if m == 12 else (y, m + 1)
    start = f'{calendar.month_abbr[today.month]} {today.day}, {today.year}'
    return f'''<!doctype html><html><head><title>Mock Studio</title>
<style>body{{font-family:sans-serif}} .calendar-day{{display:inline-block;padding:2px}}</style></head><body>
<ytcp-uploads-dialog style="display:block">
 <ytcp-uploads-file-picker id="picker" style="display:block">Drag and drop video files to upload
  <input type="file" name="Filedata" style="display:none"></ytcp-uploads-file-picker>
 <div id="form-slot"></div>
</ytcp-uploads-dialog>
<ytcp-scrollable-calendar style="display:none">{''.join(months)}</ytcp-scrollable-calendar>
<template id="form">
 <div id="page-details" style="display:block">
  <ytcp-social-suggestions-textbox id="title-textarea"><div id="textbox" contenteditable="true"></div></ytcp-social-suggestions-textbox>
  <ytcp-social-suggestions-textbox id="description-textarea"><div id="textbox" contenteditable="true"></div></ytcp-social-suggestions-textbox>
  <tp-yt-paper-radio-button name="VIDEO_MADE_FOR_KIDS_MFK">Yes, it's made for kids</tp-yt-paper-radio-button>
  <tp-yt-paper-radio-button name="VIDEO_MADE_FOR_KIDS_NOT_MFK">No, it's not made for kids</tp-yt-paper-radio-button>
  <ytcp-button id="toggle-button">Show more</ytcp-button>
  <div id="more" style="display:none">
   <tp-yt-paper-radio-button name="VIDEO_HAS_ALTERED_CONTENT_YES">Yes</tp-yt-paper-radio-button>
   <tp-yt-paper-radio-button name="VIDEO_HAS_ALTERED_CONTENT_NO">No</tp-yt-paper-radio-button>
   <div id="tags-container"><input aria-label="Tags"></div>
  </div>
 </div>
 <div id="page-elements" style="display:none">Video elements</div>
 <div id="page-checks" style="display:none">Checks</div>
 <div id="page-visibility" style="display:none">
  <tp-yt-paper-radio-button name="PRIVATE">Private</tp-yt-paper-radio-button>
  <tp-yt-paper-radio-button name="PUBLIC">Public</tp-yt-paper-radio-button>
  <ytcp-icon-button id="second-container-expand-button" aria-label="Schedule">Schedule</ytcp-icon-button>
  <div id="schedule-box" style="display:none">
   <ytcp-text-dropdown-trigger id="datepicker-trigger"><span id="date-text">{start}</span></ytcp-text-dropdown-trigger>
   <ytcp-form-input-container id="time-of-day-container"><input value="12:00 AM"></ytcp-form-input-container>
   <ytcp-text-dropdown-trigger id="timezone-select-button">(GMT+0530) Local Time</ytcp-text-dropdown-trigger>
  </div>
 </div>
 <ytcp-video-upload-progress><span class="progress-label">Uploading 0% ...</span></ytcp-video-upload-progress>
 <div id="video-link-slot"></div>
 <ytcp-button id="next-button">Next</ytcp-button>
 <ytcp-button id="done-button">Save</ytcp-button>
</template>
<script nonce="mock">
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const mock = window.__mock = {{ file: null, page: 0, visibility: null, id: null }};
const input = $('ytcp-uploads-file-picker input[type=file]');
const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
function radio(el, group) {{ $$(group).forEach(r => {{ r.removeAttribute('checked'); r.setAttribute('aria-checked', 'false'); }}); el.setAttribute('checked', ''); el.setAttribute('aria-checked', 'true'); }}
input.addEventListener('change', () => {{
  const f = input.files[0]; mock.file = f ? {{ name: f.name, size: f.size }} : null;
  $('#picker').style.display = 'none';
  $('#form-slot').appendChild(document.getElementById('form').content.cloneNode(true));
  mock.id = 'M' + Array.from(crypto.getRandomValues(new Uint8Array(10)), b => A[b % 64]).join('');
  const a = document.createElement('a'); a.href = 'https://youtu.be/' + mock.id; a.textContent = a.href; $('#video-link-slot').appendChild(a);
  const prog = $('ytcp-video-upload-progress .progress-label'); let pct = 0;
  const t = setInterval(() => {{ pct += 25; prog.textContent = pct < 100 ? `Uploading ${{pct}}% ...` : 'Upload complete ... Processing will begin shortly'; if (pct >= 100) clearInterval(t); }}, 600);
  $$('tp-yt-paper-radio-button[name^="VIDEO_MADE_FOR_KIDS"]').forEach(r => r.addEventListener('click', () => radio(r, 'tp-yt-paper-radio-button[name^="VIDEO_MADE_FOR_KIDS"]')));
  $$('tp-yt-paper-radio-button[name^="VIDEO_HAS_ALTERED"]').forEach(r => r.addEventListener('click', () => radio(r, 'tp-yt-paper-radio-button[name^="VIDEO_HAS_ALTERED"]')));
  $('#toggle-button').addEventListener('click', () => {{ $('#more').style.display = 'block'; $('#toggle-button').textContent = 'Show less'; }});
  const pages = ['#page-details', '#page-elements', '#page-checks', '#page-visibility'];
  $('#next-button').addEventListener('click', () => {{
    if (mock.page === 0 && !$('tp-yt-paper-radio-button[name^="VIDEO_MADE_FOR_KIDS"][checked]')) return; // audience is required
    if (mock.page < 3) {{ $(pages[mock.page]).style.display = 'none'; mock.page++; $(pages[mock.page]).style.display = 'block'; }}
  }});
  $$('#page-visibility tp-yt-paper-radio-button').forEach(r => r.addEventListener('click', () => {{ radio(r, '#page-visibility tp-yt-paper-radio-button'); mock.visibility = r.getAttribute('name'); $('#done-button').textContent = 'Publish'; }}));
  $('#second-container-expand-button').addEventListener('click', () => {{ $('#schedule-box').style.display = 'block'; mock.visibility = 'SCHEDULE'; $('#done-button').textContent = 'Schedule'; }});
  $('#datepicker-trigger').addEventListener('click', () => {{ $('ytcp-scrollable-calendar').style.display = 'block'; }});
  const time = $('#time-of-day-container input');
  time.addEventListener('change', () => {{ const m = time.value.trim().match(/^(\\d{{1,2}}):(\\d{{2}})\\s*(AM|PM)$/i); if (m) time.value = `${{+m[1]}}:${{m[2]}}\\u202f${{m[3].toUpperCase()}}`; }});
  $('#done-button').addEventListener('click', async () => {{
    const vis = mock.visibility, date = $('#date-text').textContent, tm = time.value;
    const d = document.createElement(vis ? 'ytcp-video-share-dialog' : 'ytcp-uploads-still-processing-dialog');
    const p = document.createElement('p');
    p.textContent = vis === 'SCHEDULE' ? `Video scheduled. Your video will be set to public on ${{date}} at ${{tm}}.` : 'Video published';
    const b = document.createElement('button'); b.textContent = 'Close'; b.addEventListener('click', () => d.remove());
    d.append(p, b); document.body.appendChild(d);
    await fetch('/studio/mock/uploaded', {{ method: 'POST', body: JSON.stringify({{ id: mock.id, file: mock.file,
      title: $('#title-textarea #textbox').innerText, description: $('#description-textarea #textbox').innerText,
      kidsNo: !!$('tp-yt-paper-radio-button[name="VIDEO_MADE_FOR_KIDS_NOT_MFK"][checked]'),
      alteredNo: !!$('tp-yt-paper-radio-button[name="VIDEO_HAS_ALTERED_CONTENT_NO"][checked]'),
      tags: $('#tags-container input').value, visibility: vis, date, time: tm, tz: Intl.DateTimeFormat().resolvedOptions().timeZone }}) }});
  }});
}});
$$('ytcp-scrollable-calendar .calendar-month').forEach(m => {{
  const [mon, yr] = m.querySelector('.calendar-header').textContent.split(' ');
  m.querySelectorAll('.calendar-day').forEach(day => day.addEventListener('click', () => {{
    $('#date-text').textContent = `${{mon}} ${{day.textContent.trim()}}, ${{yr}}`;
    $('#time-of-day-container input').value = '12:00\\u202fAM';  // picking a day resets the time, like Studio
    $('ytcp-scrollable-calendar').style.display = 'none';
  }}));
}});
</script></body></html>'''


class Mock:
    def __init__(self, main_files, media_files):
        self.repo = Repo(main_files, media_files)
        self.uploaded = []        # what the mock Studio received
        self.notifications = []   # (topic, title, body)
        self.signin_required = False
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
        return {'TS_API': self.base + '/api', 'TS_RAW': self.base + '/raw',
                'TS_STUDIO': self.base + '/studio', 'TS_NTFY': self.base + '/ntfy'}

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
            if p.startswith('/studio/'):
                return self.studio(h, method, p[len('/studio'):], q)
            h.send(404, 'no route', 'text/plain')
        except Exception as e:  # make test failures visible
            h.send(500, {'message': f'mock error: {e!r}'})
            raise

    def studio(self, h, method, p, q):
        csp = {'Content-Security-Policy': "default-src 'self'; script-src 'nonce-mock'; require-trusted-types-for 'script'"}
        if method == 'POST' and p == '/mock/uploaded':
            self.uploaded.append(json.loads(h.body()))
            return h.send(200, {'ok': True})
        if p.startswith('/v3/signin/'):
            return h.send(200, '<!doctype html><title>Sign in</title><main>Sign in to continue to YouTube</main>', 'text/html; charset=utf-8')
        base = f'/channel/{CHANNEL}/videos/'
        if p.startswith(base):
            tab = p[len(base):]
            if tab == 'upload' and q.get('d') == 'ud':
                if self.signin_required:
                    return h.send(302, '', 'text/plain', {'Location': '/studio/v3/signin/identifier?continue=x&service=youtube'})
                today = dt.datetime.now(dt.timezone(dt.timedelta(hours=5, minutes=30))).date()
                return h.send(200, studio_page(today), 'text/html; charset=utf-8', csp)
            rows = ''.join(f'<ytcp-video-row><a href="/video/{u["id"]}/edit">{u["title"]}</a> '
                           f'{"Scheduled " + u["date"] + " " + u["time"] if u["visibility"] == "SCHEDULE" else "Public"}</ytcp-video-row>'
                           for u in self.uploaded)
            return h.send(200, f'<!doctype html><meta charset="utf-8"><body>{rows}</body>', 'text/html; charset=utf-8', csp)
        h.send(404, 'no page', 'text/plain')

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

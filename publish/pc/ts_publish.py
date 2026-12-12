#!/usr/bin/env python3
"""Techsplained PC uploader: uploads the videos the daily make run finished and schedules them in
YouTube Studio, without Claude. It runs on the owner's Windows PC from Task Scheduler, every hour.

  python ts_publish.py            upload and schedule everything that is waiting (the scheduled run)
  python ts_publish.py --login    open the uploader's own browser window to sign in to YouTube once
  python ts_publish.py --check    check the settings, the GitHub token and the YouTube sign-in
  python ts_publish.py --dry-run  show what would be uploaded; change nothing

A normal run:
 1. Reads content/plan.json from GitHub. Items with status "made" and upload.status "pending" are
    waiting. When nothing is waiting it stops straight away, without opening a browser.
 2. Downloads each waiting video from the media branch and checks it against GitHub's checksum.
 3. Opens YouTube Studio in its own browser profile and drives the upload dialog with
    publish/studio_upload.js (the same in-page helper the Claude run used): details, Not made for
    kids, altered content No, then Schedule for the item's slot in Sri Lanka time, or Public at once
    when the slot has passed (or is less than 30 minutes away).
 4. Writes each video id into plan.json, removes uploaded videos from the media branch, adds an entry
    to logs/runs.md and, if an ntfy topic is set, sends a phone notification.

It never types passwords. If YouTube asks to sign in, it stops and says so; sign in again with
--login (the "Techsplained sign in" shortcut on the desktop).

Files live in %LOCALAPPDATA%\\Techsplained: config.json (GitHub token, ntfy topic), chrome-profile\\,
videos\\ (downloads), logs\\publish.log, logs\\*.png (screenshots of failures) and state.json.
"""
import argparse
import base64
import datetime as dt
import hashlib
import json
import os
import re
import subprocess
import sys
import time
import traceback
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

REPO = 'anjana9969/techsplained'
CHANNEL = 'UCirbzUdu_-qWpiUxpbz9Hcw'
STUDIO = os.environ.get('TS_STUDIO', 'https://studio.youtube.com').rstrip('/') + f'/channel/{CHANNEL}'
UPLOAD_URL = STUDIO + '/videos/upload?d=ud'
API = os.environ.get('TS_API', 'https://api.github.com').rstrip('/')  # TS_* overrides are for the tests
RAW = os.environ.get('TS_RAW', 'https://raw.githubusercontent.com').rstrip('/') + f'/{REPO}'
NTFY = os.environ.get('TS_NTFY', 'https://ntfy.sh').rstrip('/')
SL = dt.timezone(dt.timedelta(hours=5, minutes=30))  # Sri Lanka time, no daylight saving
MIN_LEAD = dt.timedelta(minutes=30)  # a slot closer than this is published at once instead of scheduled
HOME = Path(os.environ.get('TS_HOME') or Path(os.environ.get('LOCALAPPDATA') or Path.home()) / 'Techsplained')
PROFILE = HOME / 'chrome-profile'
VIDEOS = HOME / 'videos'
LOGS = HOME / 'logs'
CONFIG = HOME / 'config.json'
STATE = HOME / 'state.json'
LOCK = HOME / 'run.lock'
HERE = Path(__file__).resolve().parent
INTERACTIVE = sys.stdout is not None  # False under pythonw (Task Scheduler)
FILE_INPUT = 'ytcp-uploads-file-picker input[type=file]'


# ---------- small helpers ----------

def now_sl():
    return dt.datetime.now(SL)


def log(msg):
    line = f'{now_sl():%Y-%m-%d %H:%M:%S} {msg}'
    try:
        LOGS.mkdir(parents=True, exist_ok=True)
        with open(LOGS / 'publish.log', 'a', encoding='utf-8') as f:
            f.write(line + '\n')
    except OSError:
        pass
    if INTERACTIVE:
        try:
            print(line, flush=True)
        except Exception:
            pass


def load_json(path, default):
    try:  # utf-8-sig: Windows PowerShell 5 writes files with a byte-order mark
        return json.loads(Path(path).read_text(encoding='utf-8-sig'))
    except (OSError, ValueError):
        return default


def save_json(path, data):
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.name + '.tmp')
    tmp.write_text(json.dumps(data, indent=1, ensure_ascii=False), encoding='utf-8')
    os.replace(tmp, path)


def norm(s):
    return ' '.join((s or '').split())


def when_text(d):
    return f'{d.day} {d:%b %H:%M}'  # e.g. 13 Dec 07:00


def short(e, n=160):
    s = norm(str(e))
    return s if len(s) <= n else s[:n - 1] + '…'


def load_config():
    cfg = load_json(CONFIG, {})
    if os.environ.get('TS_GITHUB_TOKEN'):
        cfg['github_token'] = os.environ['TS_GITHUB_TOKEN']
    cfg.setdefault('github_token', '')
    cfg.setdefault('ntfy_topic', '')
    cfg.setdefault('browser_path', '')
    cfg.setdefault('headless', False)
    cfg.setdefault('auto_update', True)
    return cfg


def git_blob_sha(path):
    p = Path(path)
    h = hashlib.sha1(b'blob %d\0' % p.stat().st_size)
    with open(p, 'rb') as f:
        for chunk in iter(lambda: f.read(1 << 20), b''):
            h.update(chunk)
    return h.hexdigest()


def in_git_checkout(p):
    return any((d / '.git').exists() for d in [p, *p.parents])


# ---------- GitHub ----------

class GitHubError(Exception):
    def __init__(self, code, msg):
        super().__init__(msg)
        self.code = code


class GitHub:
    def __init__(self, token=''):
        self.token = (token or '').strip()

    def open(self, url, method='GET', body=None, accept='application/vnd.github+json', timeout=60):
        data = None if body is None else json.dumps(body).encode('utf-8')
        req = urllib.request.Request(url, data=data, method=method)
        req.add_header('Accept', accept)
        req.add_header('User-Agent', 'techsplained-pc-uploader')
        if url.startswith(API):
            req.add_header('X-GitHub-Api-Version', '2022-11-28')
            if self.token:
                req.add_header('Authorization', 'Bearer ' + self.token)
        if data is not None:
            req.add_header('Content-Type', 'application/json')
        try:
            return urllib.request.urlopen(req, timeout=timeout)
        except urllib.error.HTTPError as e:
            detail = norm(e.read().decode('utf-8', 'replace'))[:200]
            raise GitHubError(e.code, f'{method} {url.replace(API, "")}: HTTP {e.code} {detail}') from None

    def api(self, method, path, body=None):
        with self.open(API + path, method, body) as r:
            raw = r.read()
        return json.loads(raw) if raw else None

    def get_text(self, path, ref='main'):
        """(text, blob sha) of a file in the repo."""
        j = self.api('GET', f'/repos/{REPO}/contents/{path}?ref={ref}')
        return base64.b64decode(j['content']).decode('utf-8'), j['sha']

    def edit_text(self, path, change, message, tries=5):
        """Read a file on main, apply change(text) -> new text and write it back.
        Retries when someone else pushed in the meantime."""
        for i in range(tries):
            text, sha = self.get_text(path)
            new = change(text)
            if new == text:
                return False
            body = {'message': message, 'branch': 'main', 'sha': sha,
                    'content': base64.b64encode(new.encode('utf-8')).decode('ascii')}
            try:
                self.api('PUT', f'/repos/{REPO}/contents/{path}', body)
                return True
            except GitHubError as e:
                if e.code in (409, 422) and i < tries - 1:
                    time.sleep(2 + 3 * i)
                    continue
                raise

    def download(self, path, dest, size, sha, ref='media'):
        """Stream a file from the media branch to dest and check it against its git blob sha."""
        dest = Path(dest)
        if dest.exists() and dest.stat().st_size == size and git_blob_sha(dest) == sha:
            return 'already downloaded'
        tmp = dest.with_name(dest.name + '.part')
        sources = [(f'{API}/repos/{REPO}/contents/{path}?ref={ref}', 'application/vnd.github.raw'),
                   (f'{RAW}/{ref}/{path}', '*/*')]
        last = None
        for url, accept in sources:
            try:
                t0 = time.time()
                with self.open(url, accept=accept, timeout=120) as r, open(tmp, 'wb') as f:
                    for chunk in iter(lambda: r.read(1 << 20), b''):
                        f.write(chunk)
                got = tmp.stat().st_size
                if got != size:
                    raise ValueError(f'got {got} bytes, expected {size}')
                if git_blob_sha(tmp) != sha:
                    raise ValueError('checksum does not match GitHub')
                os.replace(tmp, dest)
                return f'{size / 1e6:.1f} MB in {time.time() - t0:.0f}s'
            except Exception as e:
                last = e
                log(f'  download from {urllib.parse.urlsplit(url).netloc} failed: {short(e)}')
        raise RuntimeError(f'could not download {path}: {short(last)}')


# ---------- plan.json and the media branch ----------

def item_paths(it):
    return list(it.get('video_parts') or ([it['video']] if it.get('video') else []))


def slot(it):
    return dt.datetime.strptime(f"{it['date']} {it['time']}", '%Y-%m-%d %H:%M').replace(tzinfo=SL)


def upload_status(it):
    return (it.get('upload') or {}).get('status')


def waiting(plan):
    items = [it for it in plan.get('items', []) if it.get('status') == 'made' and upload_status(it) == 'pending']
    return sorted(items, key=slot)


def media_tree(gh):
    """(commit sha, {path: tree entry}) of the media branch, or (None, {}) when it does not exist."""
    try:
        ref = gh.api('GET', f'/repos/{REPO}/git/ref/heads/media')
    except GitHubError as e:
        if e.code == 404:
            return None, {}
        raise
    commit = ref['object']['sha']
    tree = gh.api('GET', f'/repos/{REPO}/git/trees/{commit}?recursive=1')
    return commit, {e['path']: e for e in tree.get('tree', []) if e.get('type') == 'blob'}


def rebuild_media(gh, plan, dry=False):
    """Replace the media branch with one fresh commit without the videos that are already on YouTube.
    Everything else stays (also videos whose plan item is not marked made yet: the make run pushes the
    media branch before plan.json)."""
    commit, files = media_tree(gh)
    if commit is None:
        return 'no media branch'
    done = set()
    for it in plan.get('items', []):
        if upload_status(it) in ('scheduled', 'published'):
            done.update(item_paths(it))
    drop = sorted(p for p in files if p in done)
    if not drop:
        return 'nothing to remove'
    if dry:
        return 'would remove ' + ', '.join(drop)
    keep = sorted(p for p in files if p not in done and p != 'README.md')
    names = sorted({Path(p).name.split('.mp4')[0] for p in keep})
    readme = '# Videos waiting to be uploaded\n' + ''.join(f'- {p}\n' for p in keep)
    tree = [{'path': 'README.md', 'mode': '100644', 'type': 'blob', 'content': readme}]
    tree += [{'path': p, 'mode': files[p]['mode'], 'type': 'blob', 'sha': files[p]['sha']} for p in keep]
    new_tree = gh.api('POST', f'/repos/{REPO}/git/trees', {'tree': tree})
    new_commit = gh.api('POST', f'/repos/{REPO}/git/commits', {
        'message': 'Pending uploads: ' + (', '.join(names) or 'none'), 'tree': new_tree['sha'], 'parents': []})
    if gh.api('GET', f'/repos/{REPO}/git/ref/heads/media')['object']['sha'] != commit:
        return 'media branch changed meanwhile; the next run tidies it'
    gh.api('PATCH', f'/repos/{REPO}/git/refs/heads/media', {'sha': new_commit['sha'], 'force': True})
    return 'removed ' + ', '.join(drop)


def record(gh, item_id, status, upload):
    """Write an upload into plan.json. Returns another video id if the item was already uploaded by
    someone else (then this upload is a duplicate and nothing is changed)."""
    clash = []

    def change(text):
        plan = json.loads(text)
        for it in plan.get('items', []):
            if it.get('id') != item_id:
                continue
            cur = it.get('upload') or {}
            if cur.get('video_id') == upload['video_id']:
                return text
            if cur.get('status') not in (None, 'pending'):
                clash.append(cur.get('video_id'))
                return text
            it['status'] = status
            it['upload'] = upload
        return json.dumps(plan, indent=1, ensure_ascii=False)

    gh.edit_text('content/plan.json', change, f'PC uploader: {item_id} {status} ({upload["video_id"]})')
    return clash[-1] if clash else None


def add_log(gh, lines):
    t = now_sl()
    entry = f'\n## {t:%Y-%m-%d} (PC uploader, {t:%H:%M})\n' + ''.join(f'- {line}\n' for line in lines)
    gh.edit_text('logs/runs.md', lambda text: text.rstrip('\n') + '\n' + entry, 'Run log: PC uploader')


def studio_js(gh):
    """Latest publish/studio_upload.js from GitHub (saved locally as a fallback)."""
    saved = HOME / 'studio_upload.js'
    if not os.environ.get('TS_LOCAL_JS'):
        try:
            text = gh.get_text('publish/studio_upload.js')[0]
            saved.parent.mkdir(parents=True, exist_ok=True)
            saved.write_text(text, encoding='utf-8')
            return text
        except Exception as e:
            log(f'Could not fetch the latest studio_upload.js ({short(e)}); using the saved copy.')
    for p in (HERE.parent / 'studio_upload.js', HERE / 'studio_upload.js', saved):
        if p.exists():
            return p.read_text(encoding='utf-8')
    raise RuntimeError('studio_upload.js not found')


def notify(cfg, title, message, key=None, every_hours=6):
    """Phone notification through ntfy.sh, when an ntfy topic is set. Notices with the same key are
    sent at most once every few hours (so an hourly run does not repeat the same problem)."""
    topic = (cfg.get('ntfy_topic') or '').strip()
    state = load_json(STATE, {})
    if key:
        last = state.get('notified', {}).get(key)
        if last and time.time() - last < every_hours * 3600:
            return False
    if topic:
        try:
            req = urllib.request.Request(NTFY + '/' + urllib.parse.quote(topic, safe=''),
                                         data=message.encode('utf-8'), method='POST')
            req.add_header('Title', title.encode('ascii', 'replace').decode('ascii'))
            req.add_header('Tags', 'movie_camera')
            urllib.request.urlopen(req, timeout=20).read()
        except Exception as e:
            log(f'Phone notification failed: {short(e)}')
    if key:
        state.setdefault('notified', {})[key] = time.time()
        save_json(STATE, state)
    return True


def clear_notice(key):
    state = load_json(STATE, {})
    if key in state.get('notified', {}):
        del state['notified'][key]
        save_json(STATE, state)


# ---------- the browser ----------

class NeedsSignIn(Exception):
    pass


def find_browser(cfg):
    if cfg.get('browser_path'):
        if Path(cfg['browser_path']).exists():
            return cfg['browser_path']
        log(f'browser_path {cfg["browser_path"]} not found; looking for Chrome or Edge.')
    env = os.environ
    cands = [Path(b) / 'Google/Chrome/Application/chrome.exe'
             for b in (env.get('PROGRAMFILES'), env.get('PROGRAMFILES(X86)'), env.get('LOCALAPPDATA')) if b]
    cands += [Path(b) / 'Microsoft/Edge/Application/msedge.exe'
              for b in (env.get('PROGRAMFILES(X86)'), env.get('PROGRAMFILES')) if b]
    if not os.environ.get('TS_BUNDLED_BROWSER'):
        cands += [Path('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'), Path('/usr/bin/google-chrome')]
    for c in cands:
        if c.exists():
            return str(c)
    return None  # Playwright's own Chromium


class Studio:
    """YouTube Studio in the uploader's own browser profile. In-page code runs through the DevTools
    protocol (Runtime.evaluate), like the Claude browser's JavaScript tool: Studio's Trusted Types
    policy blocks the page's own eval and script tags, but not this."""

    def __init__(self, cfg, js_text):
        from playwright.sync_api import sync_playwright
        self.js_text = js_text
        self.pw = sync_playwright().start()
        opts = dict(headless=bool(cfg.get('headless')), timezone_id='Asia/Colombo', locale='en-US',
                    viewport={'width': 1400, 'height': 950}, args=['--no-first-run', '--no-default-browser-check'])
        exe = find_browser(cfg)
        if exe:
            opts['executable_path'] = exe
        PROFILE.mkdir(parents=True, exist_ok=True)
        try:
            self.ctx = self.pw.chromium.launch_persistent_context(str(PROFILE), **opts)
        except Exception as e:
            self.pw.stop()
            raise RuntimeError('could not start the browser; close any open Techsplained browser window and '
                               f'try again ({short(e, 300)})') from None
        self.page = self.ctx.pages[0] if self.ctx.pages else self.ctx.new_page()
        self.page.on('dialog', lambda d: d.accept())  # "Leave site?" after a failed upload
        self.cdp = self.ctx.new_cdp_session(self.page)

    def close(self):
        for f in (self.ctx.close, self.pw.stop):
            try:
                f()
            except Exception:
                pass

    def evaluate(self, expression, timeout_s=None):
        """Run JavaScript in the page (await promises) and return its JSON value."""
        if timeout_s:
            expression = (f'Promise.race([Promise.resolve().then(() => ({expression})), new Promise((_, no) => '
                          f'setTimeout(() => no(new Error("timed out after {timeout_s}s")), {int(timeout_s * 1000)}))])')
        r = self.cdp.send('Runtime.evaluate', {'expression': expression, 'awaitPromise': True,
                                               'returnByValue': True, 'userGesture': True})
        if r.get('exceptionDetails'):
            ex = r['exceptionDetails']
            raise RuntimeError(((ex.get('exception') or {}).get('description') or ex.get('text') or 'error').split('\n')[0])
        return (r.get('result') or {}).get('value')

    def open_upload(self):
        """Open a fresh upload dialog and load the in-page helper. Raises NeedsSignIn on Google's sign-in page."""
        self.page.goto(UPLOAD_URL, wait_until='domcontentloaded', timeout=90000)
        deadline = time.time() + 60
        while True:
            url = self.page.url
            if re.search(r'accounts\.google\.com|ServiceLogin|/signin', url):
                raise NeedsSignIn(url.split('?')[0])
            if self.page.query_selector(FILE_INPUT):
                break
            if time.time() > deadline:
                raise RuntimeError('YouTube Studio did not show the upload dialog (page: ' + url.split('?')[0] + ')')
            self.page.wait_for_timeout(500)
        ready = self.evaluate(self.js_text)
        if ready != 'uploader ready':
            raise RuntimeError(f'studio_upload.js did not load: {ready!r}')

    def upload(self, item, path, when):
        """Upload one video. when: 'now' or (date, time) in Sri Lanka time. Returns (video id, what Studio showed)."""
        self.open_upload()
        self.page.set_input_files(FILE_INPUT, str(path))
        meta = {'title': item['title'], 'description': item.get('description') or '', 'tags': item.get('tags') or []}
        det = self.evaluate(f'__ts.fillDetails({json.dumps(meta, ensure_ascii=False)})', 150) or {}
        if norm(det.get('title')) != norm(item['title']):
            raise RuntimeError(f'title did not stick: {det.get("title")!r}')
        if not det.get('kidsNo'):
            log('  warning: could not confirm "No, it\'s not made for kids" is selected; check it in Studio')
        self.evaluate('__ts.toVisibility()', 60)
        if when == 'now':
            public = ('(() => { const r = document.querySelector(\'tp-yt-paper-radio-button[name="PUBLIC"]\'); '
                      'return !!r && (r.hasAttribute("checked") || r.getAttribute("aria-checked") === "true" || r.checked === true); })()')
            for _ in range(2):
                self.evaluate('__ts.publishNow()', 30)
                if self.evaluate(public, 10):
                    break
            else:
                raise RuntimeError('could not select Public')
        else:
            s = self.evaluate(f'__ts.schedule({json.dumps(when[0])}, {json.dumps(when[1])})', 120) or {}
            if not s.get('ok'):
                raise RuntimeError(f'schedule did not stick: wanted {s.get("want")}, Studio shows {s.get("shown")}')
        progress = self.evaluate('__ts.waitUploaded(3600000)', 3700) or ''
        if re.search(r'fail|error|abandon|cancel', progress, re.I):
            raise RuntimeError(f'upload did not finish: {norm(progress)}')
        res = self.evaluate('__ts.finish()', 150) or {}
        if not res.get('id'):
            raise RuntimeError(f'no video id after pressing {"Publish" if when == "now" else "Schedule"}: {res}')
        return res['id'], norm(res.get('shown'))

    def report(self):
        try:
            return self.evaluate('window.__ts ? __ts.report() : null', 15)
        except Exception as e:
            return f'(no report: {short(e)})'

    def screenshot(self, name):
        p = LOGS / f'{now_sl():%Y%m%d-%H%M%S}-{name}.png'
        try:
            LOGS.mkdir(parents=True, exist_ok=True)
            self.page.screenshot(path=str(p))
            return str(p)
        except Exception:
            return None

    def listed(self, ids):
        """What the Shorts and Videos lists in Studio say about each video (best effort)."""
        out = {}
        for tab in ('short', 'upload'):
            if all(v in out for v in ids):
                break
            try:
                self.page.goto(f'{STUDIO}/videos/{tab}', wait_until='domcontentloaded', timeout=90000)
                self.page.wait_for_timeout(6000)
                for vid in ids:
                    if vid not in out:
                        txt = self.evaluate(
                            '(() => { const a = document.querySelector(\'a[href*="/video/%s/"]\'); '
                            'const row = a && (a.closest("ytcp-video-row") || a.closest("[role=row]") || a.parentElement); '
                            'return row ? row.innerText.replace(/\\s+/g, " ").trim().slice(0, 240) : null; })()' % vid, 20)
                        if txt:
                            out[vid] = txt
            except Exception as e:
                log(f'  could not read the {tab} list: {short(e)}')
        return out


# ---------- the runs ----------

def run(cfg, dry=False):
    gh = GitHub(cfg.get('github_token'))
    if not gh.token and not dry:
        log('No GitHub token in config.json, so uploads could not be recorded in plan.json. Run the installer '
            'again (or add "github_token" to config.json).')
        notify(cfg, 'Techsplained uploader needs setup', 'No GitHub token in config.json. Run the installer again.', key='token')
        return 1
    plan = json.loads(gh.get_text('content/plan.json')[0])
    state = load_json(STATE, {})
    earlier = state.setdefault('uploaded', {})  # item id -> {status, upload}, until plan.json has it

    # Uploads from an earlier run that never made it into plan.json (GitHub was unreachable, say)
    recorded = False
    for it in plan.get('items', []):
        r = earlier.get(it['id'])
        if not r or dry:
            continue
        cur = it.get('upload') or {}
        if cur.get('video_id') == r['upload']['video_id']:
            pass
        elif cur.get('status') == 'pending':
            log(f'{it["id"]}: recording the earlier upload {r["upload"]["video_id"]} in plan.json')
            other = record(gh, it['id'], r['status'], r['upload'])
            if other:
                log(f'{it["id"]}: plan.json already has {other}, so {r["upload"]["video_id"]} is a duplicate; delete one in Studio.')
            recorded = True
        else:
            log(f'{it["id"]}: plan.json has {cur.get("video_id")}, but this PC also uploaded {r["upload"]["video_id"]}; '
                'that is a duplicate: delete one of them in Studio.')
        del earlier[it['id']]
        save_json(STATE, state)
    if recorded:
        plan = json.loads(gh.get_text('content/plan.json')[0])

    items = [it for it in waiting(plan) if it['id'] not in earlier]
    if not items:
        log('Nothing waiting to upload.')
        if not dry:  # tidy up after earlier runs (also when the make run put an uploaded video back)
            media = rebuild_media(gh, plan)
            if not media.startswith(('nothing', 'no media')):
                log(f'Media branch: {media}')
        return 0

    commit, files = media_tree(gh)
    now = now_sl()
    jobs, problems = [], []
    for it in items:
        paths = item_paths(it)
        missing = [p for p in paths if p not in files]
        if not paths or missing:
            msg = f'{it["id"]}: video file not on the media branch ({", ".join(missing) or "no video in plan.json"}); skipped'
            log(msg)
            problems.append(msg)
            continue
        when = 'now' if slot(it) - now < MIN_LEAD else (it['date'], it['time'])
        jobs.append((it, paths, when))
        what = f'publish now (slot {when_text(slot(it))} has passed)' if when == 'now' else f'schedule for {when_text(slot(it))}'
        log(f'{it["id"]}: {what}: {it["title"]}')
    if dry:
        log('Dry run: nothing downloaded or uploaded. ' + rebuild_media(gh, plan, dry=True))
        return 0

    VIDEOS.mkdir(parents=True, exist_ok=True)
    ready = []
    for it, paths, when in jobs:
        try:
            local = []
            for p in paths:
                dest = VIDEOS / Path(p).name
                log(f'  downloading {p} ...')
                log(f'  {p}: {gh.download(p, dest, files[p]["size"], files[p]["sha"])}')
                local.append(dest)
            if len(local) > 1:  # a long video split into parts
                joined = VIDEOS / f'{it["id"]}.mp4'
                with open(joined, 'wb') as out:
                    for part in local:
                        with open(part, 'rb') as f:
                            for chunk in iter(lambda: f.read(1 << 20), b''):
                                out.write(chunk)
                local = [joined]
            ready.append((it, local[0], when))
        except Exception as e:
            log(f'{it["id"]}: {short(e, 300)}')
            problems.append(f'{it["id"]}: download failed')

    done = []
    if ready:
        studio = Studio(cfg, studio_js(gh))
        try:
            try:
                studio.open_upload()
            except NeedsSignIn:
                shot = studio.screenshot('sign-in')
                log(f'YouTube asked to sign in, so nothing was uploaded. Sign in again with the "Techsplained sign in" '
                    f'shortcut (python ts_publish.py --login). Screenshot: {shot}')
                if notify(cfg, 'Techsplained: sign-in needed',
                          f'{len(ready)} video(s) are waiting, but YouTube asked the uploader to sign in. On the PC, '
                          'double-click "Techsplained sign in" on the desktop and sign in to YouTube.', key='signin'):
                    try:
                        add_log(gh, [f'YouTube asked the PC uploader to sign in; nothing uploaded. Waiting: '
                                     f'{", ".join(it["id"] for it, _, _ in ready)}.'])
                    except Exception as e:
                        log(f'Could not write the run log: {short(e)}')
                return 2
            clear_notice('signin')
            fails = 0
            for it, path, _ in ready:
                # decide again now: downloads can take minutes
                when = 'now' if slot(it) - now_sl() < MIN_LEAD else (it['date'], it['time'])
                log(f'{it["id"]}: uploading {path.name} ({path.stat().st_size / 1e6:.0f} MB) ...')
                t0 = time.time()
                try:
                    vid, shown = studio.upload(it, path, when)
                except Exception as e:
                    fails += 1
                    shot = studio.screenshot(it['id'])
                    rep = studio.report()
                    log(f'{it["id"]}: upload failed: {short(e, 400)}')
                    log(f'  dialog: {rep}')
                    log(f'  screenshot: {shot}')
                    draft = rep.get('id') if isinstance(rep, dict) else None
                    problems.append(f'{it["id"]}: {short(e, 120)}'
                                    + (f' (it left a draft video {draft} in Studio: delete it there)' if draft else ''))
                    if fails >= 2:
                        log('Two uploads failed in a row; stopping this run (the next run tries again).')
                        break
                    continue
                fails = 0
                status = 'published' if when == 'now' else 'scheduled'
                t = now_sl()
                upload = {
                    'status': status, 'video_id': vid,
                    'scheduled_for': f'{t:%Y-%m-%d %H:%M} +05:30' if when == 'now' else f'{it["date"]} {it["time"]} +05:30',
                    'note': f'Uploaded {t:%Y-%m-%d %H:%M} by the PC uploader (publish/pc/ts_publish.py).'
                            + (f' Its slot ({when_text(slot(it))}) had passed, so it was published at once.' if when == 'now' else ''),
                }
                earlier[it['id']] = {'status': status, 'upload': upload}
                save_json(STATE, state)
                log(f'{it["id"]}: done in {time.time() - t0:.0f}s: https://youtu.be/{vid} ({shown or status})')
                try:
                    other = record(gh, it['id'], status, upload)
                    if other:
                        msg = (f'{it["id"]} was already uploaded by another run as {other}; this upload {vid} is a '
                               'duplicate. Delete one of them in Studio.')
                        log(msg)
                        problems.append(msg)
                    else:
                        del earlier[it['id']]
                        save_json(STATE, state)
                except Exception as e:
                    log(f'{it["id"]}: plan.json not updated yet ({short(e)}); the next run records it.')
                done.append((it, vid, when))
                try:
                    path.unlink()
                except OSError:
                    pass
            listed = studio.listed([vid for _, vid, _ in done]) if done else {}
            for it, vid, when in done:
                log(f'  Studio list, {it["id"]}: {listed.get(vid) or "not found in the list yet"}')
        finally:
            studio.close()

    lines = []
    if done:
        try:
            media = rebuild_media(gh, json.loads(gh.get_text('content/plan.json')[0]))
        except Exception as e:
            media = f'not rebuilt ({short(e)}); the next run tries again'
        log(f'Media branch: {media}')
        sched = [f'{it["id"]} {vid} ({when_text(slot(it))})' for it, vid, when in done if when != 'now']
        now_ = [f'{it["id"]} {vid} (slot {when_text(slot(it))} had passed)' for it, vid, when in done if when == 'now']
        if sched:
            lines.append('Scheduled: ' + '; '.join(sched) + '.')
        if now_:
            lines.append('Published at once: ' + '; '.join(now_) + '.')
        lines.append(f'Media branch: {media}.')
    lines += [f'Problem: {p}' for p in problems]
    if lines:
        try:
            add_log(gh, lines)
        except Exception as e:
            log(f'Could not write the run log: {short(e)}')
    if done:
        msg = '\n'.join(f'{"Scheduled " + when_text(slot(it)) if when != "now" else "Published now"}: '
                        f'{it["title"]} https://youtu.be/{vid}' for it, vid, when in done)
        if problems:
            msg += '\nProblems: ' + '; '.join(problems)
        notify(cfg, f'Techsplained: {len(done)} video(s) uploaded', msg)
    elif problems:
        notify(cfg, 'Techsplained uploader: upload failed', '; '.join(problems)[:900], key='fail:' + ','.join(sorted(problems))[:80])
    return 0 if not problems else 1


def check(cfg):
    ok = True
    gh = GitHub(cfg.get('github_token'))
    try:
        plan = json.loads(gh.get_text('content/plan.json')[0])
        log(f'GitHub: plan.json read ({len(waiting(plan))} video(s) waiting to upload).')
    except Exception as e:
        log(f'GitHub: cannot read plan.json: {short(e)}')
        ok = False
    if not gh.token:
        log('GitHub token: missing (uploads could not be recorded).')
        ok = False
    else:
        try:  # an unreferenced blob is harmless and proves the token may write
            gh.api('POST', f'/repos/{REPO}/git/blobs', {'content': 'uploader token check', 'encoding': 'utf-8'})
            log('GitHub token: OK, it can write to the repo.')
        except GitHubError as e:
            log(f'GitHub token: cannot write to {REPO} (it needs "Contents: Read and write"): {short(e)}')
            ok = False
    exe = find_browser(cfg)
    log(f'Browser: {exe or "Playwright Chromium"}')
    try:
        studio = Studio(cfg, studio_js(gh))
        try:
            studio.open_upload()
            log('YouTube Studio: signed in; the upload dialog opens and the uploader helper loads.')
        except NeedsSignIn:
            log('YouTube Studio: NOT signed in. Run: python ts_publish.py --login')
            ok = False
        finally:
            studio.close()
    except Exception as e:
        log(f'Browser problem: {short(e, 400)}')
        ok = False
    if (cfg.get('ntfy_topic') or '').strip():
        notify(cfg, 'Techsplained uploader', 'Test notification: the PC uploader can reach your phone.')
        log('Sent a test phone notification through ntfy.')
    log('All good.' if ok else 'Something needs fixing (see above).')
    return 0 if ok else 1


def login(cfg):
    exe = find_browser(cfg)
    if not exe:
        log('Chrome or Edge not found. Install Google Chrome, or set "browser_path" in config.json.')
        return 1
    PROFILE.mkdir(parents=True, exist_ok=True)
    log('Opening the uploader\'s own browser window. Sign in to YouTube with the channel\'s Google account, '
        'check that YouTube Studio opens on Techsplained, then close that window.')
    subprocess.Popen([exe, f'--user-data-dir={PROFILE}', '--no-first-run', '--no-default-browser-check',
                      STUDIO + '/videos/short']).wait()
    log('Window closed. Checking the sign-in ...')
    time.sleep(4)  # let the browser release its profile
    return check(cfg)


def self_update(gh, argv):
    """Use the latest ts_publish.py from the repo's main branch (fixes reach the PC by themselves)."""
    me = Path(__file__).resolve()
    if os.environ.get('TS_UPDATED') or in_git_checkout(me.parent):
        return None
    try:
        latest = gh.get_text('publish/pc/ts_publish.py')[0]
        if latest == me.read_text(encoding='utf-8'):
            return None
        compile(latest, 'ts_publish.py', 'exec')
    except Exception as e:
        log(f'Update check skipped: {short(e)}')
        return None
    me.write_text(latest, encoding='utf-8')
    log('Updated ts_publish.py from GitHub; running the new version.')
    return subprocess.call([sys.executable, str(me), *argv], env=dict(os.environ, TS_UPDATED='1'))


def take_lock():
    HOME.mkdir(parents=True, exist_ok=True)
    try:
        if LOCK.exists() and time.time() - LOCK.stat().st_mtime > 2.5 * 3600:  # left by a crashed run
            LOCK.unlink()
        fd = os.open(str(LOCK), os.O_CREAT | os.O_EXCL | os.O_WRONLY)
        os.write(fd, str(os.getpid()).encode())
        os.close(fd)
        return True
    except FileExistsError:
        return False


def main(argv=None):
    global INTERACTIVE
    argv = sys.argv[1:] if argv is None else list(argv)
    ap = argparse.ArgumentParser(description='Techsplained PC uploader (YouTube Studio, no Claude needed)')
    ap.add_argument('--login', action='store_true', help='open the uploader browser to sign in to YouTube once')
    ap.add_argument('--check', action='store_true', help='check the token, the browser and the YouTube sign-in')
    ap.add_argument('--dry-run', action='store_true', help='show what would be uploaded; change nothing')
    ap.add_argument('--headless', action='store_true', help='run the browser without a window')
    ap.add_argument('--pause', action='store_true', help='wait for Enter before closing (desktop shortcuts)')
    args = ap.parse_args(argv)
    if sys.stdout is None or sys.stderr is None:  # pythonw: give Playwright somewhere to write
        LOGS.mkdir(parents=True, exist_ok=True)
        sys.stdout = sys.stderr = open(LOGS / 'console.log', 'a', encoding='utf-8', buffering=1)
        INTERACTIVE = False
    else:
        for s in (sys.stdout, sys.stderr):
            try:
                s.reconfigure(errors='replace')
            except Exception:
                pass
    cfg = load_config()
    if args.headless:
        cfg['headless'] = True
    child = bool(os.environ.get('TS_UPDATED'))  # started by self_update, which holds the lock
    if not child and not take_lock():
        log('Another uploader run is still going; leaving it alone.')
        return 0
    code = 1
    try:
        if not (args.login or args.check or args.dry_run) and cfg.get('auto_update', True):
            updated = self_update(GitHub(cfg.get('github_token')), argv)
            if updated is not None:
                code = updated
                return code
        if args.login:
            code = login(cfg)
        elif args.check:
            code = check(cfg)
        else:
            code = run(cfg, dry=args.dry_run)
    except Exception as e:
        log('ERROR: ' + ''.join(traceback.format_exception_only(type(e), e)).strip())
        log(traceback.format_exc())
        notify(cfg, 'Techsplained uploader failed', short(e, 600), key='error:' + type(e).__name__)
        code = 1
    finally:
        if not child:
            try:
                LOCK.unlink()
            except OSError:
                pass
        if args.pause and INTERACTIVE:
            try:
                input('\nPress Enter to close this window.')
            except Exception:
                pass
    return code


if __name__ == '__main__':
    sys.exit(main())

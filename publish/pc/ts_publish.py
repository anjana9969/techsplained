#!/usr/bin/env python3
"""Techsplained uploader: puts the videos the daily make run finished on YouTube and schedules them,
with the official YouTube Data API, the same way Guess It in 3 does. No browser, no Claude.
It lives in F:\\CosmosByNumbers\\Techsplained on the owner's PC; Task Scheduler runs it every hour.

  python ts_publish.py                    upload and schedule everything that is waiting
  python ts_publish.py connect            connect the Techsplained channel (once; opens a browser)
  python ts_publish.py connect --claude-browser
                                          same, but saves the Google link to logs/connect-url.txt
                                          so the sign-in can be finished in the Claude app's browser
  python ts_publish.py check              check the YouTube connection and GitHub
  python ts_publish.py --dry-run          show what would be uploaded; change nothing

A run:
 1. Reads content/plan.json from GitHub (public, no sign-in). Items with status "made" and
    upload.status "pending" that this PC has not uploaded yet are waiting. Nothing waiting: it stops.
 2. Downloads each one from the media branch and checks it against GitHub's checksum.
 3. Uploads it with the YouTube Data API: private with publishAt = its slot (Sri Lanka time), so
    YouTube makes it public on time; public at once when the slot has passed or is less than
    30 minutes away. Not made for kids, altered content No, category Science & Technology.
 4. Writes the upload to content/published.json (it never uploads an item twice) and checks
    YouTube's status for it. With a GitHub token in config.json it also records the video id in
    plan.json, removes uploaded videos from the media branch and adds to logs/runs.md; without one,
    the cloud make run drops videos from the media branch a few days after their slot.

Files next to this script: client_secret.json (the Google API key; copied from Guess It in 3),
secrets/token.json (the channel connection), content/published.json, logs/, videos/ (downloads,
deleted after upload), config.json (optional: github_token, ntfy_topic, auto_update).
"""
import argparse
import base64
import datetime as dt
import hashlib
import json
import os
import random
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
CHANNEL_NAME = 'Techsplained'
API = os.environ.get('TS_API', 'https://api.github.com').rstrip('/')  # TS_* overrides are for the tests
RAW = os.environ.get('TS_RAW', 'https://raw.githubusercontent.com').rstrip('/') + f'/{REPO}'
NTFY = os.environ.get('TS_NTFY', 'https://ntfy.sh').rstrip('/')
SL = dt.timezone(dt.timedelta(hours=5, minutes=30))  # Sri Lanka time, no daylight saving
MIN_LEAD = dt.timedelta(minutes=30)  # a slot closer than this is published at once instead of scheduled
SCOPES = ['https://www.googleapis.com/auth/youtube.upload',
          'https://www.googleapis.com/auth/youtube.force-ssl']  # the same as Guess It in 3
CATEGORY = '28'  # Science & Technology
RETRY_STATUS = {500, 502, 503, 504}
HERE = Path(__file__).resolve().parent
HOME = Path(os.environ.get('TS_HOME') or HERE)
SECRETS = HOME / 'secrets'
TOKEN = SECRETS / 'token.json'
PUBLISHED = HOME / 'content' / 'published.json'
MADE = HOME / 'content' / 'made.json'  # videos made on this PC by ts_make.py
VIDEOS = HOME / 'videos'
LOGS = HOME / 'logs'
CONFIG = HOME / 'config.json'
STATE = HOME / 'state.json'
LOCK = HOME / 'run.lock'
INTERACTIVE = sys.stdout is not None  # False under pythonw (Task Scheduler)


# ---------- small helpers ----------

def now_sl():
    return dt.datetime.now(SL)


def log(msg):
    line = f'{now_sl():%Y-%m-%d %H:%M:%S} {msg}'
    try:
        LOGS.mkdir(parents=True, exist_ok=True)
        with open(LOGS / 'uploader.log', 'a', encoding='utf-8') as f:
            f.write(line + '\n')
    except OSError:
        pass
    if INTERACTIVE:
        try:
            print(line, flush=True)
        except Exception:
            pass


def load_json(path, default):
    try:  # utf-8-sig: Windows tools may write a byte-order mark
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


def short(e, n=160):
    s = norm(str(e))
    return s if len(s) <= n else s[:n - 1] + '…'


def when_text(d):
    return f'{d.day} {d:%b %H:%M}'  # e.g. 13 Dec 07:00


def load_config():
    cfg = load_json(CONFIG, {})
    if os.environ.get('TS_GITHUB_TOKEN'):
        cfg['github_token'] = os.environ['TS_GITHUB_TOKEN']
    cfg.setdefault('github_token', '')
    cfg.setdefault('ntfy_topic', '')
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


def load_published():
    rows = load_json(PUBLISHED, [])
    return rows if isinstance(rows, list) else []


# ---------- GitHub (reading needs no sign-in; writing only with a token) ----------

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
        req.add_header('User-Agent', 'techsplained-uploader')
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
        """Read a file on main, apply change(text) -> new text and write it back (needs a token).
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


def local_waiting(plan, mine):
    """Videos ts_make.py made on this PC (content/made.json) that are not uploaded yet. One that plan.json
    already shows as made or uploaded elsewhere is left alone, so nothing goes up twice."""
    by_id = {it['id']: it for it in plan.get('items', [])}
    out = []
    for r in load_json(MADE, []):
        it = by_id.get(r.get('id'))
        if not isinstance(r, dict) or r.get('id') in mine or not r.get('file') or not (HOME / r['file']).exists():
            continue
        if it is not None and (it.get('status') != 'planned' or upload_status(it) not in (None, 'pending')):
            continue
        out.append(dict(r, local_file=str(HOME / r['file'])))
    return sorted(out, key=slot)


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


def rebuild_media(gh, plan):
    """(Token only.) Replace the media branch with one fresh commit without the videos already on
    YouTube. Videos whose item is not marked made yet stay (the make run pushes media first)."""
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
    """(Token only.) Write an upload into plan.json. Returns another video id if the item was already
    uploaded by someone else (then this upload is a duplicate and nothing is changed)."""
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


# ---------- notifications (optional) ----------

def notify(cfg, title, message, key=None, every_hours=6):
    """Phone notification through ntfy.sh when an ntfy topic is set in config.json. Notices with the
    same key are sent at most once every few hours. Returns False when held back."""
    state = load_json(STATE, {})
    if key:
        last = state.get('notified', {}).get(key)
        if last and time.time() - last < every_hours * 3600:
            return False
    topic = (cfg.get('ntfy_topic') or '').strip()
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


# ---------- YouTube ----------

class NeedsConnect(Exception):
    pass


class YouTubeError(Exception):
    def __init__(self, msg, reason=''):
        super().__init__(msg)
        self.reason = reason


def client_secret_path():
    """The Google API key: this folder's copy, or Guess It in 3's / Cosmos by Numbers' next door."""
    for p in (HOME / 'client_secret.json', HOME.parent / 'GuessItIn3' / 'client_secret.json',
              HOME.parent / 'CosmosByNumbers' / 'client_secret.json'):
        if p.exists():
            return p
    return None


def _http_error(e):
    """(message, reason) of a googleapiclient HttpError."""
    try:
        err = json.loads(e.content.decode('utf-8'))['error']
        reason = ((err.get('errors') or [{}])[0].get('reason') or err.get('status') or '')
        return f'HTTP {e.resp.status} {reason}: {short(err.get("message"), 200)}', reason
    except Exception:
        return f'HTTP {getattr(e.resp, "status", "?")}: {short(e, 200)}', ''


class YouTube:
    """The few YouTube Data API calls the uploader needs."""

    def __init__(self, svc):
        self.svc = svc

    def channel(self):
        res = self.svc.channels().list(part='snippet', mine=True).execute()
        items = res.get('items') or []
        return {'id': items[0]['id'], 'title': items[0]['snippet']['title']} if items else None

    def insert(self, path, body, progress=log):
        from googleapiclient.errors import HttpError
        from googleapiclient.http import MediaFileUpload
        media = MediaFileUpload(str(path), mimetype='video/mp4', chunksize=8 * 1024 * 1024, resumable=True)
        req = self.svc.videos().insert(part='snippet,status', body=body, media_body=media, notifySubscribers=True)
        response, retry, shown = None, 0, -25
        while response is None:
            try:
                status, response = req.next_chunk()
                if status and int(status.progress() * 100) >= shown + 25:
                    shown = int(status.progress() * 100)
                    progress(f'  uploading {shown}%')
            except HttpError as e:
                if e.resp.status in RETRY_STATUS and retry < 8:
                    retry += 1
                    time.sleep(min(60, 2 ** retry + random.random()))
                    continue
                raise YouTubeError(*_http_error(e)) from None
            except (OSError, ConnectionError):
                if retry < 8:
                    retry += 1
                    time.sleep(min(60, 2 ** retry + random.random()))
                    continue
                raise
        return response['id']

    def status(self, vid):
        res = self.svc.videos().list(part='status', id=vid).execute()
        items = res.get('items') or []
        return items[0].get('status', {}) if items else None


def youtube():
    """The connected Techsplained channel. Raises NeedsConnect when there is no working connection."""
    from google.auth.transport.requests import Request
    from google.oauth2.credentials import Credentials
    from googleapiclient.discovery import build
    if not TOKEN.exists():
        raise NeedsConnect('YouTube is not connected yet: run "Connect YouTube".')
    creds = Credentials.from_authorized_user_file(str(TOKEN), SCOPES)
    if creds.expired and creds.refresh_token:
        try:
            creds.refresh(Request())
        except Exception as e:
            raise NeedsConnect(f'The YouTube connection stopped working ({short(e)}): run "Connect YouTube" again.') from None
    if not creds.valid:
        raise NeedsConnect('The YouTube connection is not valid: run "Connect YouTube" again.')
    return YouTube(build('youtube', 'v3', credentials=creds, cache_discovery=False))


def video_body(item, publish_at, synthetic_field=True):
    status = {'privacyStatus': 'private' if publish_at else 'public', 'selfDeclaredMadeForKids': False,
              'embeddable': True, 'license': 'youtube'}
    if synthetic_field:
        status['containsSyntheticMedia'] = False  # "altered or synthetic content: No" (cartoon animation)
    if publish_at:
        status['publishAt'] = publish_at
    return {'snippet': {'title': item['title'], 'description': item.get('description') or '',
                        'tags': item.get('tags') or [], 'categoryId': CATEGORY,
                        'defaultLanguage': 'en', 'defaultAudioLanguage': 'en'},
            'status': status}


def upload_item(yt, item, path, publish_at):
    try:
        return yt.insert(path, video_body(item, publish_at))
    except YouTubeError as e:
        if 'containsSyntheticMedia' in str(e) or 'syntheticMedia' in str(e):  # older API: leave the field out
            return yt.insert(path, video_body(item, publish_at, synthetic_field=False))
        raise


def check_status(st, publish_at):
    """'' when YouTube shows what we asked for, otherwise what is wrong."""
    if st is None:
        return 'YouTube does not list the video'
    if st.get('uploadStatus') in ('failed', 'rejected', 'deleted'):
        return f'YouTube says the upload {st.get("uploadStatus")} ({st.get("failureReason") or st.get("rejectionReason") or "no reason given"})'
    if publish_at:
        if st.get('privacyStatus') != 'private' or not st.get('publishAt'):
            return f'YouTube shows it as {st.get("privacyStatus")} without a publish time, so it will not go public by itself'
        return ''
    return '' if st.get('privacyStatus') == 'public' else f'YouTube shows it as {st.get("privacyStatus")}, not public'


# ---------- the runs ----------

def run(cfg, dry=False, yt_factory=None):
    gh = GitHub(cfg.get('github_token'))
    plan = json.loads(gh.get_text('content/plan.json')[0])
    published = load_published()
    mine = {r['id']: r for r in published}

    # With a token: put uploads that plan.json does not show yet into it
    if gh.token and not dry:
        for it in plan.get('items', []):
            r = mine.get(it['id'])
            if r and upload_status(it) == 'pending':
                try:
                    record(gh, it['id'], r['status'], r['upload'])
                    log(f'{it["id"]}: recorded the earlier upload {r["video_id"]} in plan.json')
                except Exception as e:
                    log(f'{it["id"]}: could not record it in plan.json yet ({short(e)})')

    items = [it for it in waiting(plan) if it['id'] not in mine]
    local_items = local_waiting(plan, mine)
    if not items and not local_items:
        log('Nothing waiting to upload.')
        if gh.token and not dry:
            try:
                media = rebuild_media(gh, json.loads(gh.get_text('content/plan.json')[0]))
                if not media.startswith(('nothing', 'no media')):
                    log(f'Media branch: {media}')
            except Exception as e:
                log(f'Media branch not tidied: {short(e)}')
        return 0

    commit, files = media_tree(gh) if items else (None, {})
    jobs, problems = [], []
    for it in local_items:  # made on this PC: nothing to download
        jobs.append((it, []))
        late = slot(it) - now_sl() < MIN_LEAD
        log(f'{it["id"]}: made on this PC; {"publish now (slot " + when_text(slot(it)) + " has passed)" if late else "schedule for " + when_text(slot(it))}: {it["title"]}')
    for it in items:
        paths = item_paths(it)
        missing = [p for p in paths if p not in files]
        if not paths or missing:
            msg = f'{it["id"]}: video file not on the media branch ({", ".join(missing) or "no video in plan.json"}); skipped'
            log(msg)
            if now_sl() - slot(it) < dt.timedelta(days=2):  # older ones were dropped from the media branch on purpose
                problems.append(msg)
            continue
        jobs.append((it, paths))
        late = slot(it) - now_sl() < MIN_LEAD
        log(f'{it["id"]}: {"publish now (slot " + when_text(slot(it)) + " has passed)" if late else "schedule for " + when_text(slot(it))}: {it["title"]}')
    if dry:
        log('Dry run: nothing downloaded or uploaded.')
        return 0
    if not jobs:
        notify(cfg, 'Techsplained uploader: problem', '; '.join(problems)[:900], key='missing:' + ','.join(sorted(problems))[:80])
        return 1

    try:
        yt = (yt_factory or youtube)()
        ch = yt.channel()
    except NeedsConnect as e:
        log(str(e))
        notify(cfg, 'Techsplained: YouTube needs connecting',
               f'{len(jobs)} video(s) are waiting, but the uploader is not connected to YouTube. {e}', key='connect')
        return 2
    if not ch or ch['id'] != CHANNEL:
        msg = (f'The YouTube connection is for "{ch["title"] if ch else "no channel"}", not {CHANNEL_NAME}; '
               'nothing uploaded. Run "Connect YouTube" again and pick Techsplained.')
        log(msg)
        notify(cfg, 'Techsplained: wrong channel connected', msg, key='wrongchannel')
        return 2
    clear_notice('connect')

    done = []
    VIDEOS.mkdir(parents=True, exist_ok=True)
    for it, paths in jobs:
        try:
            local = [Path(it['local_file'])] if it.get('local_file') else []
            for p in paths:
                dest = VIDEOS / Path(p).name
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
            path = local[0]
            late = slot(it) - now_sl() < MIN_LEAD  # decide now: downloads can take minutes
            publish_at = None if late else slot(it).astimezone(dt.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
            log(f'{it["id"]}: uploading {path.name} ({path.stat().st_size / 1e6:.0f} MB) ...')
            t0 = time.time()
            vid = upload_item(yt, it, path, publish_at)
        except YouTubeError as e:
            log(f'{it["id"]}: YouTube refused the upload: {e}')
            if e.reason in ('uploadLimitExceeded', 'quotaExceeded', 'rateLimitExceeded', 'userRateLimitExceeded'):
                log("YouTube's upload limit was reached; the next runs carry on when it resets. Nothing is lost.")
                notify(cfg, 'Techsplained: YouTube upload limit', "YouTube's daily upload limit was reached; the uploader "
                       'carries on when it resets.', key='limit', every_hours=12)
                break
            problems.append(f'{it["id"]}: {short(e, 160)}')
            continue
        except Exception as e:
            log(f'{it["id"]}: {short(e, 300)}')
            problems.append(f'{it["id"]}: {short(e, 160)}')
            continue
        status = 'published' if publish_at is None else 'scheduled'
        t = now_sl()
        upload = {'status': status, 'video_id': vid,
                  'scheduled_for': f'{t:%Y-%m-%d %H:%M} +05:30' if publish_at is None else f'{it["date"]} {it["time"]} +05:30',
                  'note': f'Uploaded {t:%Y-%m-%d %H:%M} by the PC uploader with the YouTube API.'
                          + (f' Its slot ({when_text(slot(it))}) had passed, so it was published at once.' if publish_at is None else '')}
        rec = {'id': it['id'], 'video_id': vid, 'url': f'https://youtu.be/{vid}', 'title': it['title'],
               'kind': it.get('kind'), 'slot': f'{it["date"]} {it["time"]} +05:30', 'publish_at': publish_at or 'now',
               'uploaded_at': dt.datetime.now(dt.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'),
               'status': status, 'upload': upload}
        published.append(rec)
        save_json(PUBLISHED, published)  # first thing after the upload: never upload it twice
        log(f'{it["id"]}: uploaded in {time.time() - t0:.0f}s: https://youtu.be/{vid} '
            f'({"public now" if publish_at is None else "goes public " + when_text(slot(it)) + " Sri Lanka time"})')
        try:
            wrong = check_status(yt.status(vid), publish_at)
        except Exception as e:
            wrong = ''
            log(f'  could not read its status back ({short(e)})')
        if wrong:
            log(f'  ! {wrong}')
            problems.append(f'{it["id"]} ({vid}): {wrong}')
        if gh.token:
            try:
                other = record(gh, it['id'], status, upload)
                if other:
                    msg = f'{it["id"]} was already uploaded by another run as {other}; {vid} is a duplicate: delete one in Studio.'
                    log(msg)
                    problems.append(msg)
            except Exception as e:
                log(f'  plan.json not updated yet ({short(e)}); the next run does it.')
        done.append((it, vid, publish_at))
        if it.get('local_file'):  # made here: ts_make.py deletes it a few days after the upload
            continue
        for f in set(local) | {VIDEOS / Path(p).name for p in paths}:
            try:
                f.unlink()
            except OSError:
                pass

    lines = []
    if done:
        sched = [f'{it["id"]} {vid} ({when_text(slot(it))})' for it, vid, pa in done if pa]
        now_ = [f'{it["id"]} {vid} (slot {when_text(slot(it))} had passed)' for it, vid, pa in done if not pa]
        if sched:
            lines.append('Scheduled: ' + '; '.join(sched) + '.')
        if now_:
            lines.append('Published at once: ' + '; '.join(now_) + '.')
        log(' '.join(lines))
    if gh.token:
        if done:
            try:
                lines.append('Media branch: ' + rebuild_media(gh, json.loads(gh.get_text('content/plan.json')[0])) + '.')
            except Exception as e:
                lines.append(f'Media branch not rebuilt ({short(e)}).')
        if lines or problems:
            try:
                add_log(gh, lines + [f'Problem: {p}' for p in problems])
            except Exception as e:
                log(f'Could not write the GitHub run log: {short(e)}')
    if done:
        msg = '\n'.join(f'{"Scheduled " + when_text(slot(it)) if pa else "Published now"}: {it["title"]} https://youtu.be/{vid}'
                        for it, vid, pa in done)
        if problems:
            msg += '\nProblems: ' + '; '.join(problems)
        notify(cfg, f'Techsplained: {len(done)} video(s) uploaded', msg)
    elif problems:
        notify(cfg, 'Techsplained uploader: problem', '; '.join(problems)[:900], key='fail:' + ','.join(sorted(problems))[:80])
    return 0 if not problems else 1


def check(cfg, yt_factory=None):
    ok = True
    secret = client_secret_path()
    log(f'Google API key (client_secret.json): {secret or "MISSING (copy it from the Guess It in 3 folder)"}')
    ok &= bool(secret)
    try:
        ch = (yt_factory or youtube)().channel()
        if ch and ch['id'] == CHANNEL:
            log(f'YouTube: connected to {ch["title"]} ({ch["id"]}).')
        else:
            log(f'YouTube: connected to "{ch["title"] if ch else "no channel"}", not {CHANNEL_NAME}. Run "Connect YouTube" again.')
            ok = False
    except NeedsConnect as e:
        log(f'YouTube: {e}')
        ok = False
    except Exception as e:
        log(f'YouTube: {short(e, 300)}')
        ok = False
    gh = GitHub(cfg.get('github_token'))
    try:
        plan = json.loads(gh.get_text('content/plan.json')[0])
        mine = {r['id'] for r in load_published()}
        waiting_now = [it['id'] for it in waiting(plan) if it['id'] not in mine]
        waiting_now += [r['id'] + ' (made on this PC)' for r in local_waiting(plan, mine)]
        log(f'GitHub: plan.json read; waiting to upload: {", ".join(waiting_now) or "nothing"}.')
    except Exception as e:
        log(f'GitHub: cannot read plan.json: {short(e)}')
        ok = False
    log('GitHub token: ' + ('set (uploads are also recorded in plan.json)' if gh.token else
                            'none (uploads are recorded on this PC in content/published.json)'))
    log('All good.' if ok else 'Something needs fixing (see above).')
    return 0 if ok else 1


def connect(claude_browser=False):
    secret = client_secret_path()
    if not secret:
        log('client_secret.json not found. Copy it from F:\\CosmosByNumbers\\GuessItIn3 into this folder.')
        return 1
    from google_auth_oauthlib.flow import InstalledAppFlow
    from googleapiclient.discovery import build
    if claude_browser:  # save the link instead of opening a browser, so it can be finished in the Claude app
        import webbrowser
        url_file = LOGS / 'connect-url.txt'
        LOGS.mkdir(parents=True, exist_ok=True)
        url_file.unlink(missing_ok=True)

        class _Save:
            def open(self, url, *a, **k):
                url_file.write_text(url, encoding='utf-8')
                if os.name == 'nt':  # also on the clipboard, so Claude can pick it up without folder access
                    try:
                        subprocess.run(['clip'], input=url.encode('ascii', 'ignore'), timeout=10, check=False)
                    except Exception:
                        pass
                log('The Google sign-in link is in logs\\connect-url.txt and on the clipboard. '
                    'Finish it in the Claude app\'s browser panel.')
                return True
            open_new = open_new_tab = open

        saver = _Save()
        webbrowser.get = lambda *a, **k: saver
        webbrowser.open = webbrowser.open_new = webbrowser.open_new_tab = saver.open
    log('Waiting for the YouTube sign-in: pick the TECHSPLAINED channel and allow access.')
    flow = InstalledAppFlow.from_client_secrets_file(str(secret), SCOPES)
    creds = flow.run_local_server(port=0, prompt='consent', open_browser=True, timeout_seconds=1800,
                                  authorization_prompt_message='',
                                  success_message='Techsplained is connected to the uploader. You can close this tab.')
    ch = YouTube(build('youtube', 'v3', credentials=creds, cache_discovery=False)).channel()
    if not ch or ch['id'] != CHANNEL:
        log(f'That was "{ch["title"] if ch else "no channel"}", not {CHANNEL_NAME}. Nothing was saved; '
            'run Connect YouTube again and pick Techsplained.')
        return 1
    SECRETS.mkdir(parents=True, exist_ok=True)
    tmp = TOKEN.with_name('token.new.json')
    tmp.write_text(creds.to_json(), encoding='utf-8')
    os.replace(tmp, TOKEN)
    clear_notice('connect')
    log(f'Connected to {ch["title"]}. Uploads now run by themselves.')
    return 0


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


STARTUP_PS = r'''
$me = "$env:USERDOMAIN\$env:USERNAME"
$out = @()
foreach ($pair in @(@('Techsplained - upload', 'PT1M'), @('Guess It in 3 - daily', 'PT2M'))) {
  $name = $pair[0]
  try {
    $t = Get-ScheduledTask -TaskName $name -ErrorAction Stop
    if ($t.Triggers | Where-Object { $_.CimClass.CimClassName -eq 'MSFT_TaskLogonTrigger' }) { $out += "${name}: already starts when the PC is turned on"; continue }
    $logon = New-ScheduledTaskTrigger -AtLogOn -User $me
    $logon.Delay = $pair[1]
    Set-ScheduledTask -TaskName $name -Trigger (@($t.Triggers) + $logon) -ErrorAction Stop | Out-Null
    $out += "${name}: now also starts when the PC is turned on"
  } catch { $out += "${name}: FAILED $($_.Exception.Message)" }
}
$out -join "`n"
'''


def ensure_startup_triggers():
    """The owner wants Techsplained and Guess It in 3 to run together as soon as the PC is turned on:
    give both scheduled tasks a log-on trigger (1 and 2 minutes after signing in). Done once."""
    if os.name != 'nt':
        return
    state = load_json(STATE, {})
    if state.get('startup_triggers'):
        return
    try:
        enc = base64.b64encode(STARTUP_PS.encode('utf-16-le')).decode('ascii')  # no quoting trouble
        r = subprocess.run(['powershell.exe', '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-EncodedCommand', enc],
                           capture_output=True, text=True, timeout=120, creationflags=0x08000000)
        out = norm((r.stdout or '') + ' ' + (r.stderr or ''))
    except Exception as e:
        out = f'FAILED {short(e)}'
    log(f'Start with the PC: {out}')
    if 'FAILED' not in out and 'Techsplained - upload' in out:
        state['startup_triggers'] = time.time()
        save_json(STATE, state)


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


def main(argv=None, yt_factory=None):
    global INTERACTIVE
    argv = sys.argv[1:] if argv is None else list(argv)
    ap = argparse.ArgumentParser(description='Techsplained uploader (YouTube Data API, no browser, no Claude)')
    ap.add_argument('command', nargs='?', default='run', choices=['run', 'daily', 'upload', 'connect', 'check'])
    ap.add_argument('--claude-browser', action='store_true', help='connect: save the sign-in link instead of opening a browser')
    ap.add_argument('--dry-run', action='store_true', help='show what would be uploaded; change nothing')
    ap.add_argument('--pause', action='store_true', help='wait for Enter before closing (for double-click use)')
    args = ap.parse_args(argv)
    if sys.stdout is None or sys.stderr is None:  # pythonw: give libraries somewhere to write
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
    child = bool(os.environ.get('TS_UPDATED'))  # started by self_update, which holds the lock
    if not child and not take_lock():
        log('Another uploader run is still going; leaving it alone.')
        return 0
    code = 1
    try:
        if args.command in ('run', 'daily', 'upload') and not args.dry_run and cfg.get('auto_update', True):
            updated = self_update(GitHub(cfg.get('github_token')), argv)
            if updated is not None:
                code = updated
                return code
        if args.command in ('run', 'daily', 'upload') and not args.dry_run:
            ensure_startup_triggers()
        if args.command == 'connect':
            code = connect(args.claude_browser)
        elif args.command == 'check':
            code = check(cfg, yt_factory)
        else:
            code = run(cfg, dry=args.dry_run, yt_factory=yt_factory)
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

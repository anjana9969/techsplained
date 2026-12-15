"""Tests for the Techsplained uploader (publish/pc/ts_publish.py), all offline.

  python3 publish/pc/test/test_flow.py

1. The real YouTube Data API calls (channels.list, the resumable videos.insert, videos.list),
   made with google-api-python-client against canned HTTP responses: checks what is sent.
2. Whole runs against a local mock of the GitHub API (mock_servers.py) and a fake YouTube:
   not connected, dry run, uploads (publish now and scheduled), no second upload, the upload
   limit, a video YouTube keeps private, the wrong channel, the containsSyntheticMedia fallback,
   and the optional GitHub write-back (plan.json and the media branch).
Needs: pip install google-api-python-client google-auth-oauthlib google-auth-httplib2"""
import datetime as dt
import importlib
import json
import os
import shutil
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(ROOT / 'publish/pc'))
from mock_servers import Mock, TOKEN  # noqa: E402

SL = dt.timezone(dt.timedelta(hours=5, minutes=30))
fails = []


def check(cond, what):
    print(('  ok   ' if cond else '  FAIL ') + what)
    if not cond:
        fails.append(what)


# ---------- 1. the real API calls ----------

def test_api_calls(tp):
    from googleapiclient.discovery import build
    from googleapiclient.http import HttpMockSequence

    class Recorder(HttpMockSequence):
        def __init__(self, seq):
            super().__init__(seq)
            self.sent = []

        def request(self, uri, method='GET', body=None, headers=None, **kw):
            data = body.read() if hasattr(body, 'read') else body  # the upload body is a stream slice
            self.sent.append((method, uri, data, headers or {}))
            return super().request(uri, method=method, body=body, headers=headers, **kw)

    print('1. Real YouTube Data API calls (canned responses)')
    http = Recorder([({'status': '200'}, json.dumps({'items': [{'id': tp.CHANNEL, 'snippet': {'title': 'Techsplained'}}]}))])
    yt = tp.YouTube(build('youtube', 'v3', http=http, developerKey='x', cache_discovery=False, static_discovery=True))
    ch = yt.channel()
    check(ch == {'id': tp.CHANNEL, 'title': 'Techsplained'}, 'channels.list(mine=True) gives the channel')
    check('channels' in http.sent[0][1] and 'mine=true' in http.sent[0][1], 'channels.list request')

    video = Path(tempfile.mkdtemp()) / 'v.mp4'
    video.write_bytes(os.urandom(300_000))
    item = {'title': 'On an induction stove, the pan IS the heater 🍳 #shorts', 'description': 'Line 1.\n\nLine 2.',
            'tags': ['induction stove', 'how it works']}
    http = Recorder([({'status': '200', 'location': 'https://upload.example/resumable?upload_id=1'}, ''),
                     ({'status': '200'}, json.dumps({'id': 'cEX4VTdInjI'}))])
    yt = tp.YouTube(build('youtube', 'v3', http=http, developerKey='x', cache_discovery=False, static_discovery=True))
    vid = tp.upload_item(yt, item, video, '2026-12-13T01:30:00Z')
    check(vid == 'cEX4VTdInjI', 'resumable videos.insert returns the video id')
    method, uri, body, headers = http.sent[0]
    sent = json.loads(body)
    check(method == 'POST' and '/upload/youtube/v3/videos' in uri and 'uploadType=resumable' in uri, 'insert goes to the upload endpoint, resumable')
    check('part=snippet%2Cstatus' in uri or 'part=snippet,status' in uri, 'part=snippet,status')
    check('notifySubscribers=true' in uri, 'subscribers are notified')
    check(sent['snippet']['title'] == item['title'] and sent['snippet']['description'] == item['description'], 'title and description sent as they are')
    check(sent['snippet']['tags'] == item['tags'] and sent['snippet']['categoryId'] == '28', 'tags and category 28 (Science & Technology)')
    check(sent['status'] == {'privacyStatus': 'private', 'selfDeclaredMadeForKids': False, 'embeddable': True,
                             'license': 'youtube', 'containsSyntheticMedia': False, 'publishAt': '2026-12-13T01:30:00Z'},
          f'scheduled: private + publishAt, not for kids, no synthetic media ({sent["status"]})')
    check(http.sent[1][0] == 'PUT' and len(http.sent[1][2]) == 300_000, 'the video bytes are sent in the upload PUT')

    http = Recorder([({'status': '200', 'location': 'https://upload.example/r'}, ''), ({'status': '200'}, json.dumps({'id': 'k-h4QQevIKc'}))])
    yt = tp.YouTube(build('youtube', 'v3', http=http, developerKey='x', cache_discovery=False, static_discovery=True))
    tp.upload_item(yt, item, video, None)
    st = json.loads(http.sent[0][2])['status']
    check(st['privacyStatus'] == 'public' and 'publishAt' not in st, 'slot passed: public at once, no publishAt')

    err = json.dumps({'error': {'code': 403, 'message': 'The user has exceeded the number of videos they may upload.',
                                'errors': [{'reason': 'uploadLimitExceeded', 'domain': 'youtube.video'}]}})
    http = Recorder([({'status': '403'}, err)])
    yt = tp.YouTube(build('youtube', 'v3', http=http, developerKey='x', cache_discovery=False, static_discovery=True))
    try:
        tp.upload_item(yt, item, video, None)
        check(False, 'upload limit raises YouTubeError')
    except tp.YouTubeError as e:
        check(e.reason == 'uploadLimitExceeded', f'upload limit gives reason uploadLimitExceeded ({e})')

    http = Recorder([({'status': '200'}, json.dumps({'items': [{'id': 'x', 'status': {'privacyStatus': 'private', 'publishAt': '2026-12-13T01:30:00Z', 'uploadStatus': 'uploaded'}}]}))])
    yt = tp.YouTube(build('youtube', 'v3', http=http, developerKey='x', cache_discovery=False, static_discovery=True))
    st = yt.status('x')
    check(tp.check_status(st, '2026-12-13T01:30:00Z') == '', 'videos.list status: scheduled is recognised')
    check(tp.check_status({'privacyStatus': 'private', 'uploadStatus': 'uploaded'}, '2026-12-13T01:30:00Z') != '', 'private without publish time is flagged')
    check(tp.check_status({'privacyStatus': 'public', 'uploadStatus': 'processed'}, None) == '', 'public now is recognised')


# ---------- 2. whole runs ----------

class FakeYT:
    def __init__(self):
        self.channel_id, self.uploads, self.limit_after, self.keep_private, self.reject_synthetic = None, [], None, False, False

    def channel(self):
        import ts_publish as tp
        return {'id': self.channel_id, 'title': 'Techsplained' if self.channel_id == tp.CHANNEL else 'Other channel'}

    def insert(self, path, body):
        import ts_publish as tp
        if self.limit_after is not None and len(self.uploads) >= self.limit_after:
            raise tp.YouTubeError('HTTP 400 uploadLimitExceeded: limit', 'uploadLimitExceeded')
        if self.reject_synthetic and 'containsSyntheticMedia' in body['status']:
            raise tp.YouTubeError("HTTP 400 invalidRequest: Unknown field 'containsSyntheticMedia'", 'invalid')
        vid = f'V{len(self.uploads):010d}'
        self.uploads.append({'id': vid, 'size': Path(path).stat().st_size, 'body': json.loads(json.dumps(body))})
        return vid

    def status(self, vid):
        b = next(u['body'] for u in self.uploads if u['id'] == vid)['status']
        if self.keep_private:
            return {'privacyStatus': 'private', 'uploadStatus': 'uploaded'}
        return {'privacyStatus': b['privacyStatus'], 'publishAt': b.get('publishAt'), 'uploadStatus': 'uploaded'}


def test_runs():
    now = dt.datetime.now(SL)
    real = json.loads((ROOT / 'content/plan.json').read_text(encoding='utf-8'))
    past1, past2 = now - dt.timedelta(hours=5), now - dt.timedelta(hours=3)
    tomorrow = (now + dt.timedelta(days=1)).replace(hour=7, minute=0, second=0, microsecond=0)
    items = []
    for i, when in enumerate([past1, past2, tomorrow]):
        it = json.loads(json.dumps(real['items'][i]))
        it.update(id=f'tst-{i}', date=f'{when:%Y-%m-%d}', time=f'{when:%H:%M}', status='made', video=f'videos/tst-{i}.mp4',
                  title=f'Test video {i} 🍳 #shorts', description=f'Line one {i}.\n\nLine two.', tags=['test', f'tag{i}'],
                  upload={'status': 'pending', 'video_id': None, 'scheduled_for': None, 'note': None})
        items.append(it)
    later = json.loads(json.dumps(items[2]))
    later.update(id='tst-3', time='19:30', status='planned', video='videos/tst-3.mp4', title='Test video 3')
    plan = {'channel': real['channel'], 'items': [it for it in real['items'] if it['status'] == 'scheduled'] + items + [later]}
    media = {f'videos/tst-{i}.mp4': os.urandom(120_000 + 1000 * i) for i in range(4)}
    media['README.md'] = b'# Videos waiting to be uploaded\n'
    mock = Mock({'content/plan.json': json.dumps(plan, indent=1, ensure_ascii=False).encode(),
                 'logs/runs.md': (ROOT / 'logs/runs.md').read_bytes(),
                 'publish/pc/ts_publish.py': (ROOT / 'publish/pc/ts_publish.py').read_bytes()}, media)
    repo = mock.repo
    home = Path(tempfile.mkdtemp(prefix='ts-home-'))
    os.environ.update(TS_HOME=str(home), **mock.env())
    os.environ.pop('TS_GITHUB_TOKEN', None)
    import ts_publish
    tp = importlib.reload(ts_publish)
    (home / 'config.json').write_text(json.dumps({'ntfy_topic': 'tst', 'auto_update': False}))
    (home / 'client_secret.json').write_text('{"installed": {}}')  # stands in for the Google API key
    fake = FakeYT()
    fake.channel_id = tp.CHANNEL

    def run(*args, yt='fake'):
        factory = (lambda: fake) if yt == 'fake' else yt
        return tp.main(list(args), yt_factory=factory)

    def plan_now():
        return {it['id']: it for it in json.loads(repo.text('content/plan.json'))['items']}

    def published():
        return json.loads((home / 'content/published.json').read_text(encoding='utf-8')) if (home / 'content/published.json').exists() else []

    try:
        test_api_calls(tp)

        print('2. Not connected yet')

        def not_connected():
            raise tp.NeedsConnect('YouTube is not connected yet: run "Connect YouTube".')
        code = run(yt=not_connected)
        check(code == 2 and not fake.uploads and not published(), 'exit 2, nothing uploaded')
        check(any('needs connecting' in (t or '') for _, t, _ in mock.notifications), 'notification: YouTube needs connecting')

        print('3. Dry run')
        before = repo.text('content/plan.json')
        check(run('--dry-run') == 0 and not fake.uploads and repo.text('content/plan.json') == before, 'dry run changes nothing')

        print('4. Upload run (no GitHub token)')
        code = run()
        check(code == 0, 'exit 0')
        check([u['body']['snippet']['title'] for u in fake.uploads] == [f'Test video {i} 🍳 #shorts' for i in range(3)], 'three uploads, oldest slot first')
        if len(fake.uploads) == 3:
            check(all(fake.uploads[i]['size'] == len(media[f'videos/tst-{i}.mp4']) for i in range(3)), 'the right files were uploaded')
            s0, s2 = fake.uploads[0]['body']['status'], fake.uploads[2]['body']['status']
            check(s0['privacyStatus'] == 'public' and 'publishAt' not in s0, 'slot passed: public at once')
            want = tomorrow.astimezone(dt.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
            check(s2['privacyStatus'] == 'private' and s2['publishAt'] == want, f'tomorrow 07:00 Sri Lanka = {want} UTC')
            check(all(u['body']['status']['selfDeclaredMadeForKids'] is False and u['body']['status']['containsSyntheticMedia'] is False
                      for u in fake.uploads), 'not made for kids, no synthetic media')
        pub = published()
        check([r['id'] for r in pub] == ['tst-0', 'tst-1', 'tst-2'] and pub[2]['publish_at'] != 'now', 'content/published.json records all three')
        check(repo.text('content/plan.json') == before, 'no token: plan.json on GitHub untouched')
        check(set(repo.media_files()) == set(media), 'no token: media branch untouched')
        check(not list((home / 'videos').glob('*')), 'downloads deleted after upload')
        check(any('3 video(s) uploaded' in (t or '') for _, t, _ in mock.notifications), 'success notification')

        print('5. Nothing new')
        n = len(fake.uploads)
        check(run() == 0 and len(fake.uploads) == n, 'already uploaded items are never uploaded again')

        print('6. Upload limit, then carrying on')
        repo.set_text('content/plan.json', repo.text('content/plan.json').replace('"status": "planned"', '"status": "made"', 1))
        fake.limit_after = len(fake.uploads)
        check(run() == 0 and len(fake.uploads) == n and 'tst-3' not in {r['id'] for r in published()}, 'limit: stops quietly, tst-3 waits')
        check(any('upload limit' in (t or '') for _, t, _ in mock.notifications), 'limit notification')

        print('7. With a GitHub token: write-back')
        fake.limit_after = None
        cfg = json.loads((home / 'config.json').read_text())
        cfg['github_token'] = TOKEN
        (home / 'config.json').write_text(json.dumps(cfg))
        code = run()
        check(code == 0 and published()[-1]['id'] == 'tst-3', 'tst-3 uploaded once the limit cleared')
        p = plan_now()
        check(all(p[f'tst-{i}']['upload']['video_id'] == fake.uploads[i]['id'] for i in range(4)), 'plan.json now has all four video ids (earlier ones too)')
        check(p['tst-2']['status'] == 'scheduled' and p['tst-0']['status'] == 'published', 'statuses scheduled / published')
        check(set(repo.media_files()) == {'README.md'}, 'media branch emptied (fresh commit)')
        check('(PC uploader' in repo.text('logs/runs.md'), 'run log written to GitHub')

        print('8. YouTube keeps a scheduled video private')
        p = json.loads(repo.text('content/plan.json'))
        extra = json.loads(json.dumps(items[2]))
        extra.update(id='tst-5', video='videos/tst-5.mp4', title='Test video 5')
        p['items'].append(extra)
        repo.set_text('content/plan.json', json.dumps(p, indent=1, ensure_ascii=False))
        files = repo.media_files()
        files['videos/tst-5.mp4'] = os.urandom(10_000)
        tree = repo.make_tree([{'path': k, 'mode': '100644', 'type': 'blob', 'sha': repo.put_blob(v)} for k, v in files.items()])
        repo.refs['media'] = repo.make_commit(tree, 'add tst-5', [])
        fake.keep_private = True
        code = run()
        check(code == 1 and published()[-1]['id'] == 'tst-5', 'uploaded and recorded, exit 1')
        check(any('problem' in (t or '').lower() or 'uploaded' in (t or '') for _, t, _ in mock.notifications[-1:]), 'problem reported')
        check('without a publish time' in (home / 'logs/uploader.log').read_text(encoding='utf-8'), 'the private video is named in the log')
        fake.keep_private = False

        print('9. Wrong channel, and the containsSyntheticMedia fallback')
        p = json.loads(repo.text('content/plan.json'))
        extra = json.loads(json.dumps(items[2]))
        extra.update(id='tst-6', video='videos/tst-6.mp4', title='Test video 6')
        p['items'].append(extra)
        repo.set_text('content/plan.json', json.dumps(p, indent=1, ensure_ascii=False))
        files = repo.media_files()
        files['videos/tst-6.mp4'] = os.urandom(10_000)
        tree = repo.make_tree([{'path': k, 'mode': '100644', 'type': 'blob', 'sha': repo.put_blob(v)} for k, v in files.items()])
        repo.refs['media'] = repo.make_commit(tree, 'add tst-6', [])
        fake.channel_id = 'UCsomeoneelse'
        n = len(fake.uploads)
        check(run() == 2 and len(fake.uploads) == n, 'wrong channel: nothing uploaded, exit 2')
        fake.channel_id = tp.CHANNEL
        fake.reject_synthetic = True
        check(run() == 0 and published()[-1]['id'] == 'tst-6' and 'containsSyntheticMedia' not in fake.uploads[-1]['body']['status'],
              'API without containsSyntheticMedia: uploaded without that field')

        print('10. check')
        check(run('check') == 0, 'check passes with a connection')
        check(run('check', yt=not_connected) == 1, 'check fails without a connection')

        print('11. Videos made on this PC (ts_make.py: content/made.json)')
        p = json.loads(repo.text('content/plan.json'))
        extra = json.loads(json.dumps(items[2]))
        extra.update(id='tst-7', status='planned', video=None, title=None, upload={'status': 'pending', 'video_id': None, 'scheduled_for': None, 'note': None})
        p['items'].append(extra)
        repo.set_text('content/plan.json', json.dumps(p, indent=1, ensure_ascii=False))
        (home / 'made').mkdir(exist_ok=True)
        (home / 'made/tst-7.mp4').write_bytes(os.urandom(54_321))
        (home / 'made/tst-0.mp4').write_bytes(os.urandom(1_000))
        rows = [{'id': 'tst-7', 'kind': 'short', 'date': extra['date'], 'time': extra['time'], 'title': 'Made on the PC 🛰️ #shorts',
                 'description': 'From the plan topic.', 'tags': ['pc'], 'file': 'made/tst-7.mp4'},
                {'id': 'tst-0', 'kind': 'short', 'date': items[0]['date'], 'time': items[0]['time'], 'title': 'Duplicate of an uploaded one',
                 'description': '', 'tags': [], 'file': 'made/tst-0.mp4'},
                {'id': 'x20990101-s1', 'kind': 'short', 'date': '2099-01-01', 'time': '07:00', 'title': 'Missing file', 'description': '',
                 'tags': [], 'file': 'made/missing.mp4'}]
        (home / 'content/made.json').write_text(json.dumps(rows), encoding='utf-8')
        n = len(fake.uploads)
        check(run('check') == 0 and 'tst-7 (made on this PC)' in (home / 'logs/uploader.log').read_text(encoding='utf-8'), 'check lists the PC-made video')
        code = run()
        check(code == 0 and len(fake.uploads) == n + 1, 'one upload: the PC-made video only (not an uploaded id, not a missing file)')
        if len(fake.uploads) == n + 1:
            u = fake.uploads[-1]
            check(u['size'] == 54_321 and u['body']['snippet']['title'] == 'Made on the PC 🛰️ #shorts', 'its own file and title from made.json')
            check(u['body']['status'].get('publishAt'), 'scheduled for its slot')
        check(published()[-1]['id'] == 'tst-7' and (home / 'made/tst-7.mp4').exists(), 'recorded in published.json; the file stays for ts_make.py to tidy')
        check(plan_now()['tst-7']['status'] == 'scheduled', 'with a token: plan.json shows it scheduled')
        n = len(fake.uploads)
        check(run() == 0 and len(fake.uploads) == n, 'never uploaded twice')
    finally:
        mock.stop()
        shutil.rmtree(home, ignore_errors=True)


if __name__ == '__main__':
    test_runs()
    print(f'\n{"ALL PASSED" if not fails else str(len(fails)) + " FAILED: " + "; ".join(fails)}')
    sys.exit(1 if fails else 0)

"""End-to-end test of the PC uploader against local mocks (GitHub API, YouTube Studio, ntfy).

  python3 publish/pc/test/test_flow.py

Runs ts_publish.py as a separate process, like Task Scheduler does, with Playwright's Chromium in
headless mode. Checks: sign-in detection, dry run, uploads (publish now and scheduled, with the right
date and time in Sri Lanka time), plan.json write-back with a concurrent push in between, the media
branch rebuild, the run log, notifications, recovery when GitHub fails after an upload, and a failed
schedule that must leave its item pending."""
import datetime as dt
import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(HERE))
from mock_servers import Mock, TOKEN  # noqa: E402

SL = dt.timezone(dt.timedelta(hours=5, minutes=30))
SCRIPT = ROOT / 'publish/pc/ts_publish.py'
fails = []


def check(cond, what):
    print(('  ok   ' if cond else '  FAIL ') + what)
    if not cond:
        fails.append(what)


def main():
    now = dt.datetime.now(SL)
    plan = json.loads((ROOT / 'content/plan.json').read_text(encoding='utf-8'))
    items = plan['items']
    # Three waiting items relative to now: two whose slot has passed, one tomorrow at 07:00.
    past1, past2 = now - dt.timedelta(hours=5), now - dt.timedelta(hours=3)
    tomorrow = (now + dt.timedelta(days=1)).replace(hour=7, minute=0)
    test_items = []
    for i, (when, kind) in enumerate([(past1, 'long'), (past2, 'short'), (tomorrow, 'short')]):
        it = json.loads(json.dumps(items[i]))
        it.update(id=f'tst-{i}', date=f'{when:%Y-%m-%d}', time=f'{when:%H:%M}', kind=kind, status='made',
                  video=f'videos/tst-{i}.mp4', title=f'Test video {i} 🍳 #shorts', description=f'Line one {i}.\n\nLine two.',
                  tags=['test', f'tag{i}'], upload={'status': 'pending', 'video_id': None, 'scheduled_for': None, 'note': None})
        test_items.append(it)
    later = json.loads(json.dumps(items[3]))  # made later in the test (write-back failure case)
    later.update(id='tst-3', date=f'{tomorrow:%Y-%m-%d}', time='19:30', status='planned', video='videos/tst-3.mp4',
                 title='Test video 3', description='Three.', tags=['t3'],
                 upload={'status': 'pending', 'video_id': None, 'scheduled_for': None, 'note': None})
    plan['items'] = [it for it in items if it['status'] == 'scheduled'] + test_items + [later]
    main_files = {
        'content/plan.json': json.dumps(plan, indent=1, ensure_ascii=False).encode(),
        'logs/runs.md': (ROOT / 'logs/runs.md').read_bytes(),
        'publish/studio_upload.js': (ROOT / 'publish/studio_upload.js').read_bytes(),
        'publish/pc/ts_publish.py': SCRIPT.read_bytes(),
    }
    media = {f'videos/tst-{i}.mp4': os.urandom(150_000 + 1000 * i) for i in range(3)}
    media['videos/tst-3.mp4'] = os.urandom(90_000)
    media['README.md'] = b'# Videos waiting to be uploaded\n'
    mock = Mock(main_files, media)
    repo = mock.repo
    home = Path(tempfile.mkdtemp(prefix='ts-home-'))
    (home / 'config.json').write_text(json.dumps({'github_token': TOKEN, 'ntfy_topic': 'tst-topic', 'headless': True,
                                                  'auto_update': False}))
    env = dict(os.environ, TS_HOME=str(home), TS_BUNDLED_BROWSER='1', **mock.env())
    env.pop('TS_GITHUB_TOKEN', None)

    def run(*args):
        r = subprocess.run([sys.executable, str(SCRIPT), *args], env=env, capture_output=True, text=True, timeout=600)
        out = r.stdout + r.stderr
        print('    | ' + '\n    | '.join(out.strip().splitlines()[-14:]))
        return r.returncode, out

    def plan_now():
        return {it['id']: it for it in json.loads(repo.text('content/plan.json'))['items']}

    try:
        print('1. Sign-in needed')
        mock.signin_required = True
        code, out = run()
        check(code == 2, 'exit code 2 when YouTube asks to sign in')
        check(not mock.uploaded, 'nothing uploaded')
        check(any('sign-in needed' in (t or '') for _, t, _ in mock.notifications), 'sign-in notification sent')
        check('asked the PC uploader to sign in' in repo.text('logs/runs.md'), 'sign-in noted in logs/runs.md')
        n = len(mock.notifications)
        code, out = run()
        check(code == 2 and len(mock.notifications) == n, 'second sign-in failure within 6 h: no repeat notification')
        mock.signin_required = False

        print('2. Dry run')
        before = repo.text('content/plan.json')
        code, out = run('--dry-run')
        check(code == 0 and 'publish now' in out and 'schedule for' in out, 'dry run lists publish-now and scheduled items')
        check(repo.text('content/plan.json') == before and not mock.uploaded, 'dry run changes nothing')

        print('3. Upload run (with a concurrent push to plan.json in between)')

        def concurrent(text):  # the make run marks another item made while we upload
            p = json.loads(text)
            for it in p['items']:
                if it['id'] == 'tst-3':
                    it['note_from_make_run'] = 'kept'
            return json.dumps(p, indent=1, ensure_ascii=False)
        repo.conflict_once['content/plan.json'] = concurrent
        code, out = run()
        check(code == 0, 'exit code 0')
        up = {u['title']: u for u in mock.uploaded}
        check(len(mock.uploaded) == 3, f'3 videos uploaded (got {len(mock.uploaded)})')
        for i in range(3):
            u = up.get(f'Test video {i} 🍳 #shorts')
            check(bool(u), f'tst-{i}: uploaded with the exact title')
            if not u:
                continue
            check(u['file'] and u['file']['size'] == len(media[f'videos/tst-{i}.mp4']), f'tst-{i}: the right file was attached')
            check(u['description'].startswith(f'Line one {i}.') and 'Line two.' in u['description'], f'tst-{i}: description')
            check(u['kidsNo'] and u['alteredNo'], f'tst-{i}: not made for kids, altered content No')
            check(f'tag{i}' in u['tags'], f'tst-{i}: tags typed')
            check(u['tz'] == 'Asia/Colombo', f'tst-{i}: browser time zone is Sri Lanka')
        if up.get('Test video 0 🍳 #shorts'):
            check(up['Test video 0 🍳 #shorts']['visibility'] == 'PUBLIC', 'tst-0 (slot passed): published now')
        u2 = up.get('Test video 2 🍳 #shorts')
        if u2:
            want_date = f'{tomorrow:%b} {tomorrow.day}, {tomorrow.year}'
            check(u2['visibility'] == 'SCHEDULE' and u2['date'] == want_date and ' '.join(u2['time'].split()) == '7:00 AM',
                  f'tst-2: scheduled for {want_date} 7:00 AM (got {u2["visibility"]} {u2["date"]} {u2["time"]!r})')
        p = plan_now()
        ids = {u['title']: u['id'] for u in mock.uploaded}
        check(p['tst-0']['status'] == 'published' and p['tst-0']['upload']['status'] == 'published', 'plan: tst-0 published')
        check(p['tst-2']['status'] == 'scheduled' and p['tst-2']['upload']['scheduled_for'] == f'{tomorrow:%Y-%m-%d} 07:00 +05:30',
              'plan: tst-2 scheduled for tomorrow 07:00 +05:30')
        check(all(p[f'tst-{i}']['upload']['video_id'] == ids.get(f'Test video {i} 🍳 #shorts') for i in range(3)), 'plan: video ids recorded')
        check(p['tst-3'].get('note_from_make_run') == 'kept', 'plan: the concurrent push was kept (retry after 409)')
        check(set(repo.media_files()) == {'README.md', 'videos/tst-3.mp4'}, f'media branch keeps only the not-yet-uploaded video ({sorted(repo.media_files())})')
        check(repo.commits[repo.refs['media']]['parents'] == [], 'media branch is one fresh orphan commit')
        log = repo.text('logs/runs.md')
        check('(PC uploader' in log and 'Scheduled: tst-2' in log and 'Published at once: tst-0' in log, 'run log entry written')
        check(any('3 video(s) uploaded' in (t or '') for _, t, _ in mock.notifications), 'success notification sent')
        state = json.loads((home / 'state.json').read_text(encoding='utf-8'))
        check(state.get('uploaded') == {}, 'local state is clear after recording')
        check(not list((home / 'videos').glob('*.mp4')), 'downloaded files removed after upload')

        print('4. Nothing waiting')
        n_up = len(mock.uploaded)
        code, out = run()
        check(code == 0 and 'Nothing waiting' in out and len(mock.uploaded) == n_up, 'second run does nothing')

        print('5. GitHub fails after an upload; the next run records it without uploading again')
        repo.set_text('content/plan.json', repo.text('content/plan.json').replace('"status": "planned"', '"status": "made"', 1))
        check(plan_now()['tst-3']['status'] == 'made', 'tst-3 is now made')
        repo.fail_put['content/plan.json'] = 99
        repo.fail_api_raw.add('videos/tst-3.mp4')
        code, out = run()
        check('download from' in out and 'failed' in out and '0.1 MB in' in out, 'API download failed, the raw fallback worked')
        vid3 = next((u['id'] for u in mock.uploaded if u['title'] == 'Test video 3'), None)
        check(vid3 is not None, 'tst-3 uploaded')
        check(plan_now()['tst-3']['upload']['status'] == 'pending', 'plan.json could not be updated (simulated)')
        state = json.loads((home / 'state.json').read_text(encoding='utf-8'))
        check(state['uploaded'].get('tst-3', {}).get('upload', {}).get('video_id') == vid3, 'upload kept in the local state')
        repo.fail_put['content/plan.json'] = 0
        n_up = len(mock.uploaded)
        code, out = run()
        check(len(mock.uploaded) == n_up, 'no second upload of tst-3')
        check(plan_now()['tst-3']['upload']['video_id'] == vid3, 'next run recorded the earlier upload')
        check(set(repo.media_files()) == {'README.md'}, 'media branch tidied after recording')

        print('6. A schedule that cannot be set leaves the item pending')
        p = json.loads(repo.text('content/plan.json'))
        bad = json.loads(json.dumps(test_items[2]))
        far = now + dt.timedelta(days=120)  # outside the mock calendar
        bad.update(id='tst-4', date=f'{far:%Y-%m-%d}', time='07:00', title='Test video 4', video='videos/tst-4.mp4')
        p['items'].append(bad)
        repo.set_text('content/plan.json', json.dumps(p, indent=1, ensure_ascii=False))
        files = repo.media_files()
        files['videos/tst-4.mp4'] = os.urandom(50_000)
        tree = repo.make_tree([{'path': k, 'mode': '100644', 'type': 'blob', 'sha': repo.put_blob(v)} for k, v in files.items()])
        repo.refs['media'] = repo.make_commit(tree, 'add tst-4', [])
        n_up = len(mock.uploaded)
        code, out = run()
        check(code == 1, 'exit code 1')
        check(len(mock.uploaded) == n_up, 'Schedule was never pressed')
        check(plan_now()['tst-4']['upload']['status'] == 'pending', 'tst-4 still pending')
        check('day not found in calendar' in out or 'schedule did not stick' in out, 'the reason is logged')
        check(list((home / 'logs').glob('*tst-4.png')), 'screenshot saved')
        check('draft' in repo.text('logs/runs.md').split('(PC uploader')[-1], 'the left-over draft is named in the run log')
        check(any('upload failed' in (t or '') for _, t, _ in mock.notifications), 'failure notification sent')

        print('7. --check')
        code, out = run('--check')
        check(code == 0 and 'can write to the repo' in out and 'signed in' in out, '--check passes')
    finally:
        mock.stop()
        shutil.rmtree(home, ignore_errors=True)
    print(f'\n{"ALL PASSED" if not fails else str(len(fails)) + " FAILED: " + "; ".join(fails)}')
    return 1 if fails else 0


if __name__ == '__main__':
    sys.exit(main())

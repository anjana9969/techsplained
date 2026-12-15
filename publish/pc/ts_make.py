#!/usr/bin/env python3
"""Techsplained maker: makes the coming days' videos on the owner's PC, with no Claude.
Like Guess It in 3, Task Scheduler runs it. It lives next to ts_publish.py (the uploader) in
F:\\CosmosByNumbers\\Techsplained.

  python ts_make.py                  make what the next 2 days still need (the scheduled task)
  python ts_make.py --only d07-s2    make one item now (--force: make it again)
  python ts_make.py check            check the voice model, the browser, ffmpeg and GitHub
  python ts_make.py --dry-run        show what would be made; change nothing

A run:
 1. Reads content/plan.json from GitHub (public, no sign-in) and gets the latest video kit
    (pipeline/) from the repo.
 2. Picks the items with status "planned" from yesterday to 2 days ahead (Sri Lanka time) that this
    PC has not made yet, oldest first: up to 4 Shorts and 1 long video a run.
 3. A Short: the narration comes from the plan topic (hook, answer, fun fact), or from a hand-written
    pipeline/shorts/<id>/script.py when the repo has one. Kokoro voices it, the kit's templates
    animate it in Chrome or Edge (pipeline/kit/auto_scenes.js), music and sound effects are mixed in
    and ffmpeg makes the MP4 (1080 x 1920, -14 LUFS).
    A long video (odd days): a compilation of recent Shorts with chapters, a title card and an outro.
 4. Checks it (no page errors, length, loudness) and saves made/<id>.mp4 with its title, description
    and tags in content/made.json. The hourly uploader (ts_publish.py) uploads and schedules it.
Nothing is written to GitHub. Files: logs/maker.log, content/made.json, made/, pipeline/ (the kit and
the projects), bin/ (ffmpeg), config.json (optional: make_shorts_per_run, make_longs_per_run,
ntfy_topic, auto_update).
"""
import argparse
import datetime as dt
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import time
import traceback
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

REPO = 'anjana9969/techsplained'
API = os.environ.get('TS_API', 'https://api.github.com').rstrip('/')
RAW = os.environ.get('TS_RAW', 'https://raw.githubusercontent.com').rstrip('/') + f'/{REPO}'
NTFY = os.environ.get('TS_NTFY', 'https://ntfy.sh').rstrip('/')
SL = dt.timezone(dt.timedelta(hours=5, minutes=30))  # Sri Lanka time
HERE = Path(__file__).resolve().parent
HOME = Path(os.environ.get('TS_HOME') or HERE)
PIPE = HOME / 'pipeline'
MADE_DIR = HOME / 'made'
MADE = HOME / 'content' / 'made.json'
PUBLISHED = HOME / 'content' / 'published.json'
LOGS = HOME / 'logs'
BIN = HOME / 'bin'
CONFIG = HOME / 'config.json'
STATE = HOME / 'state_make.json'
LOCK = HOME / 'make.lock'
WORK = HOME / 'work'
INTERACTIVE = sys.stdout is not None
NOWIN = 0x08000000 if os.name == 'nt' else 0  # CREATE_NO_WINDOW: no console windows popping up
MODELS = {'kokoro-v1.0.onnx': 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx',
          'voices-v1.0.bin': 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin'}
KIT_FILES = ('pipeline/build_tts.py', 'pipeline/mix_short.py', 'pipeline/render_short.py', 'pipeline/finish_short.py',
             'pipeline/preview_short.py', 'pipeline/compile_long.py')
PROJECT_FILES = ('script.py', 'scenes.js', 'auto.js', 'sfx.py', 'index.html', 'timeline.json', 'timeline.js', 'voice.wav', 'meta.json')
CTA = 'Like and subscribe for more hidden tech like this!'
CHANNEL_TAGS = ['how it works', 'everyday tech', 'technology explained', 'science explained', 'techsplained', 'tech facts']
FOOTER = ('\n\nNew Shorts every day. Subscribe for more hidden tech!\nNarration: AI voice. Animation: made by Techsplained.'
          '\n\n#techsplained #howitworks #everydaytech #science')


# ---------- small helpers (the same style as ts_publish.py) ----------

def now_sl():
    return dt.datetime.now(SL)


def log(msg):
    line = f'{now_sl():%Y-%m-%d %H:%M:%S} {msg}'
    try:
        LOGS.mkdir(parents=True, exist_ok=True)
        with open(LOGS / 'maker.log', 'a', encoding='utf-8') as f:
            f.write(line + '\n')
    except OSError:
        pass
    if INTERACTIVE:
        try:
            print(line, flush=True)
        except Exception:
            pass


def load_json(path, default):
    try:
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


def short(e, n=200):
    s = norm(str(e))
    return s if len(s) <= n else s[:n - 1] + '…'


def git_blob_sha(path):
    p = Path(path)
    h = hashlib.sha1(b'blob %d\0' % p.stat().st_size)
    with open(p, 'rb') as f:
        for chunk in iter(lambda: f.read(1 << 20), b''):
            h.update(chunk)
    return h.hexdigest()


def in_git_checkout(p):
    return any((d / '.git').exists() for d in [p, *p.parents])


def load_config():
    cfg = load_json(CONFIG, {})
    cfg.setdefault('ntfy_topic', '')
    cfg.setdefault('auto_update', True)
    cfg.setdefault('make_shorts_per_run', 4)
    cfg.setdefault('make_longs_per_run', 1)
    return cfg


def notify(cfg, title, message):
    topic = (cfg.get('ntfy_topic') or '').strip()
    if not topic:
        return
    try:
        req = urllib.request.Request(NTFY + '/' + urllib.parse.quote(topic, safe=''), data=message.encode('utf-8'), method='POST')
        req.add_header('Title', title.encode('ascii', 'replace').decode('ascii'))
        req.add_header('Tags', 'clapper')
        urllib.request.urlopen(req, timeout=20).read()
    except Exception as e:
        log(f'Phone notification failed: {short(e)}')


# ---------- where the plan and the kit come from: GitHub, or a local checkout (for testing) ----------

class Source:
    """GitHub's main branch (default) or a local copy of the repo (--source DIR)."""

    def __init__(self, local=None):
        self.local = Path(local).resolve() if local else None
        self._tree = None

    def _open(self, url, accept='application/vnd.github+json', timeout=60):
        req = urllib.request.Request(url)
        req.add_header('Accept', accept)
        req.add_header('User-Agent', 'techsplained-maker')
        if url.startswith(API):
            req.add_header('X-GitHub-Api-Version', '2022-11-28')
        return urllib.request.urlopen(req, timeout=timeout)

    def tree(self):
        """{path: (blob sha, size)} of every file on main."""
        if self._tree is None:
            if self.local:
                self._tree = {}
                for p in self.local.rglob('*'):
                    if p.is_file() and '.git' not in p.parts and '__pycache__' not in p.parts:
                        rel = p.relative_to(self.local).as_posix()
                        self._tree[rel] = (git_blob_sha(p), p.stat().st_size)
            else:
                with self._open(f'{API}/repos/{REPO}/git/trees/main?recursive=1') as r:
                    j = json.loads(r.read())
                self._tree = {e['path']: (e['sha'], e.get('size', 0)) for e in j.get('tree', []) if e.get('type') == 'blob'}
        return self._tree

    def text(self, path):
        if self.local:
            return (self.local / path).read_text(encoding='utf-8')
        with self._open(f'{RAW}/main/{path}', accept='*/*') as r:
            return r.read().decode('utf-8')

    def fetch(self, path, dest):
        """Copy one file to dest unless dest already matches (git blob sha)."""
        sha, size = self.tree()[path]
        dest = Path(dest)
        if dest.exists() and dest.stat().st_size == size and git_blob_sha(dest) == sha:
            return False
        dest.parent.mkdir(parents=True, exist_ok=True)
        tmp = dest.with_name(dest.name + '.part')
        if self.local:
            shutil.copyfile(self.local / path, tmp)
        else:
            urls = [(f'{RAW}/main/{path}', '*/*'), (f'{API}/repos/{REPO}/contents/{path}?ref=main', 'application/vnd.github.raw')]
            if size > 1_000_000:  # big files: the contents API is faster from the owner's PC
                urls.reverse()
            last = None
            for url, accept in urls:
                try:
                    with self._open(url, accept=accept, timeout=120) as r, open(tmp, 'wb') as f:
                        for chunk in iter(lambda: r.read(1 << 20), b''):
                            f.write(chunk)
                    if git_blob_sha(tmp) != sha:
                        raise ValueError('checksum does not match GitHub')
                    last = None
                    break
                except Exception as e:
                    last = e
            if last:
                raise RuntimeError(f'could not download {path}: {short(last)}')
        os.replace(tmp, dest)
        return True


def sync_kit(src, projects=()):
    """Bring PIPE up to date with the repo: the scripts, kit/, fonts/ and the given hand-made projects."""
    tree = src.tree()
    want = [p for p in tree if p.startswith(('pipeline/kit/', 'pipeline/fonts/'))] + [p for p in KIT_FILES if p in tree]
    for proj in projects:
        want += [f'pipeline/shorts/{proj}/{f}' for f in PROJECT_FILES if f'pipeline/shorts/{proj}/{f}' in tree]
    changed = [p for p in want if src.fetch(p, HOME / p)]
    (PIPE / 'tts').mkdir(parents=True, exist_ok=True)
    patch_compile_long()
    return changed


def patch_compile_long():
    """ffmpeg's concat lists need forward slashes on Windows."""
    p = PIPE / 'compile_long.py'
    if p.exists():
        s = p.read_text(encoding='utf-8')
        s2 = s.replace("fh.write(f\"file '{f}'\\n\")", "fh.write(f\"file '{f.replace(os.sep, '/')}'\\n\")")
        if s2 != s:
            p.write_text(s2, encoding='utf-8')


# ---------- tools: voice model, ffmpeg, browser ----------

def ensure_models():
    md = PIPE / 'models'
    md.mkdir(parents=True, exist_ok=True)
    for name, url in MODELS.items():
        dest = md / name
        if dest.exists() and dest.stat().st_size > 1_000_000:
            continue
        log(f'Downloading the voice model {name} (once) ...')
        tmp = dest.with_name(name + '.part')
        req = urllib.request.Request(url, headers={'User-Agent': 'techsplained-maker'})
        with urllib.request.urlopen(req, timeout=300) as r, open(tmp, 'wb') as f:
            for chunk in iter(lambda: r.read(1 << 20), b''):
                f.write(chunk)
        os.replace(tmp, dest)


def ffmpeg_bin():
    """A folder holding ffmpeg(.exe), or None when ffmpeg is already on PATH."""
    if shutil.which('ffmpeg'):
        return None
    exe = BIN / ('ffmpeg.exe' if os.name == 'nt' else 'ffmpeg')
    if exe.exists():
        return BIN
    try:
        import imageio_ffmpeg  # pip package that brings its own ffmpeg
        BIN.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(imageio_ffmpeg.get_ffmpeg_exe(), exe)
        if os.name != 'nt':
            exe.chmod(0o755)
        return BIN
    except Exception as e:
        raise RuntimeError(f'ffmpeg not found ({short(e)}); run the installer again') from None


def browser_path():
    cands = [os.environ.get('CHROME_PATH', '')]
    if os.name == 'nt':
        pf, pf86, la = os.environ.get('ProgramFiles', r'C:\Program Files'), os.environ.get('ProgramFiles(x86)', r'C:\Program Files (x86)'), os.environ.get('LOCALAPPDATA', '')
        cands += [rf'{pf}\Google\Chrome\Application\chrome.exe', rf'{pf86}\Google\Chrome\Application\chrome.exe', rf'{la}\Google\Chrome\Application\chrome.exe',
                  rf'{pf86}\Microsoft\Edge\Application\msedge.exe', rf'{pf}\Microsoft\Edge\Application\msedge.exe']
    else:
        cands += ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser']
    for c in cands:
        if c and Path(c).exists():
            return c
    return ''  # Playwright's own Chromium, if it was installed


def tool_env():
    env = dict(os.environ, PYTHONUTF8='1', PYTHONIOENCODING='utf-8')
    b = ffmpeg_bin()
    if b:
        env['PATH'] = str(b) + os.pathsep + env.get('PATH', '')
    br = browser_path()
    if br:
        env['CHROME_PATH'] = br
    return env


def py_exe():
    """python.exe, also when this runs under pythonw.exe (the pipeline scripts print)."""
    exe = Path(sys.executable)
    if exe.name.lower() == 'pythonw.exe' and (exe.parent / 'python.exe').exists():
        return str(exe.parent / 'python.exe')
    return str(exe)


def step(args, env, timeout=3600):
    """Run one pipeline script from PIPE; returns its output. Raises with the end of the output on failure."""
    r = subprocess.run([py_exe(), *args], cwd=PIPE, env=env, capture_output=True, text=True, encoding='utf-8', errors='replace',
                       timeout=timeout, creationflags=NOWIN)
    out = (r.stdout or '') + (r.stderr or '')
    if r.returncode != 0:
        raise RuntimeError(f'{args[0]} failed: {short(out[-600:], 600)}')
    return out


def ffmpeg_stats(path, env):
    """(duration s, integrated loudness LUFS) of a video."""
    exe = shutil.which('ffmpeg', path=env.get('PATH')) or 'ffmpeg'
    r = subprocess.run([exe, '-nostats', '-i', str(path), '-af', 'ebur128', '-f', 'null', '-'], env=env, capture_output=True, text=True,
                       encoding='utf-8', errors='replace', timeout=600, creationflags=NOWIN)
    out = r.stderr or ''
    m = re.search(r'Duration: (\d+):(\d+):([\d.]+)', out)
    dur = int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3)) if m else 0.0
    m = re.findall(r'I:\s+(-?[\d.]+) LUFS', out)
    return dur, float(m[-1]) if m else 0.0


# ---------- words: numbers for the voice, key words, emoji ----------

ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = 'zero ten twenty thirty forty fifty sixty seventy eighty ninety'.split()
UNITS = {'km': 'kilometres', 'cm': 'centimetres', 'mm': 'millimetres', 'kg': 'kilograms', 'mph': 'miles per hour', 'km/h': 'kilometres per hour',
         'v': 'volts', 'ma': 'milliamps', 'w': 'watts', 'kw': 'kilowatts', 'hz': 'hertz', 'khz': 'kilohertz', 'mhz': 'megahertz',
         'ghz': 'gigahertz', 'ms': 'milliseconds', 'mb': 'megabytes', 'gb': 'gigabytes', 'tb': 'terabytes', 'mah': 'milliamp hours'}


def say_int(n):
    if n < 20:
        return ONES[n]
    if n < 100:
        return TENS[n // 10] + ('' if n % 10 == 0 else '-' + ONES[n % 10])
    if n < 1000:
        return ONES[n // 100] + ' hundred' + ('' if n % 100 == 0 else ' ' + say_int(n % 100))
    for big, name in ((10 ** 12, 'trillion'), (10 ** 9, 'billion'), (10 ** 6, 'million'), (1000, 'thousand')):
        if n >= big:
            return say_int(n // big) + ' ' + name + ('' if n % big == 0 else ' ' + say_int(n % big))
    return str(n)


def say_number(tok):
    """'20,000' -> 'twenty thousand', '1.5' -> 'one point five', '1969' -> 'nineteen sixty-nine'."""
    raw = tok.replace(',', '')
    if '.' in raw:
        a, b = raw.split('.', 1)
        return say_int(int(a or 0)) + ' point ' + ' '.join(ONES[int(c)] for c in b if c.isdigit())
    n = int(raw)
    if ',' not in tok and len(raw) == 4 and 1100 <= n <= 2099:  # a year
        if 2000 <= n <= 2009:
            return 'two thousand' + ('' if n == 2000 else ' ' + ONES[n - 2000])
        hi, lo = divmod(n, 100)
        return say_int(hi) + (' hundred' if lo == 0 else (' oh ' + ONES[lo] if lo < 10 else ' ' + say_int(lo)))
    return say_int(n)


NUM = r'\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?'


def spoken(text):
    """The text the voice reads: numbers, units and symbols as words (captions keep the digits)."""
    s = text.replace('&', ' and ').replace('×', ' times ').replace('~', 'about ')
    s = re.sub(rf'({NUM})\s?%', lambda m: say_number(m.group(1)) + ' percent', s)
    s = re.sub(rf'({NUM})\s?°\s?C\b', lambda m: say_number(m.group(1)) + ' degrees Celsius', s)
    s = re.sub(rf'({NUM})\s?°\s?F\b', lambda m: say_number(m.group(1)) + ' degrees Fahrenheit', s)
    s = re.sub(rf'({NUM})\s?(km/h|mAh|[kKmMgGT]?Hz|km|cm|mm|kg|mph|mA|kW|ms|MB|GB|TB|V|W)\b',
               lambda m: say_number(m.group(1)) + ' ' + UNITS.get(m.group(2).lower(), m.group(2)), s)
    s = re.sub(r'\b(\d+)(st|nd|rd|th)\b', lambda m: ordinal(int(m.group(1))), s)
    s = re.sub(NUM, lambda m: say_number(m.group(0)), s)
    return norm(s)


def ordinal(n):
    w = say_int(n)
    irregular = {'one': 'first', 'two': 'second', 'three': 'third', 'five': 'fifth', 'eight': 'eighth', 'nine': 'ninth', 'twelve': 'twelfth'}
    last = re.split(r'[ -]', w)[-1]
    if last in irregular:
        return w[: len(w) - len(last)] + irregular[last]
    return (w[:-1] + 'ieth') if w.endswith('y') else w + 'th'


def syllables(word):
    w = re.sub(r'[^a-z]', '', word.lower())
    if not w:
        return 0
    n = len(re.findall(r'[aeiouy]+', w))
    if w.endswith('e') and n > 1 and not w.endswith(('le', 'ee')):
        n -= 1
    return max(1, n)


STOP = set('''a an the and or but so if then than that this these those it its it's is are was were be been being am do does did done
have has had having of to in on at by for from with without into onto over under up down out off about above below between through
your you you're we our us they their them he she his her i me my not no yes all any some many most more much very just only also too
can can't could would should will won't may might must what what's when where which who whom why how here there now ever even still
like each every one other others same such own both few lots lot get gets got make makes made way ways thing things inside outside
let's let lets really almost about around that's here's there's what's who's we're they're i'm you'll we'll you've it'll'''.split())

EMO = {
    'phone': '📱', 'smartphone': '📱', 'screen': '📱', 'touchscreen': '📱', 'app': '📱', 'apps': '📱', 'card': '💳', 'bank': '🏦', 'money': '💰',
    'banknote': '💵', 'cash': '💵', 'coin': '🪙', 'gps': '🛰️', 'satellite': '🛰️', 'satellites': '🛰️', 'map': '🗺️', 'maps': '🗺️', 'space': '🌌',
    'earth': '🌍', 'einstein': '🧑‍🔬', 'clock': '⏰', 'clocks': '⏰', 'time': '⏱️', 'second': '⏱️', 'seconds': '⏱️', 'watch': '⌚', 'smartwatch': '⌚',
    'wifi': '📶', 'wi-fi': '📶', 'internet': '🌐', 'signal': '📡', 'signals': '📡', 'radio': '📡', 'radar': '📡', 'tower': '🗼', 'antenna': '📡',
    'bluetooth': '🎧', 'headphones': '🎧', 'earbuds': '🎧', 'sound': '🔊', 'sounds': '🔊', 'noise': '🔊', 'speaker': '🔊', 'music': '🎵',
    'song': '🎵', 'microphone': '🎤', 'microphones': '🎤', 'ear': '👂', 'ears': '👂', 'voice': '🗣️', 'wave': '🌊', 'waves': '🌊',
    'door': '🚪', 'doors': '🚪', 'shop': '🏪', 'light': '💡', 'lights': '💡', 'led': '💡', 'leds': '💡', 'bulb': '💡', 'bulbs': '💡', 'lamp': '💡',
    'infrared': '🔴', 'laser': '🔦', 'camera': '📷', 'cameras': '📷', 'photo': '📸', 'photos': '📸', 'picture': '🖼️', 'night': '🌙', 'dark': '🌙',
    'star': '⭐', 'stars': '⭐', 'sun': '☀️', 'sunlight': '☀️', 'solar': '☀️', 'battery': '🔋', 'batteries': '🔋', 'charger': '🔌',
    'charging': '🔌', 'charge': '⚡', 'plug': '🔌', 'cable': '🔌', 'cables': '🔌', 'electricity': '⚡', 'electric': '⚡', 'voltage': '⚡',
    'current': '⚡', 'spark': '⚡', 'power': '⚡', 'electrons': '⚛️', 'magnet': '🧲', 'magnetic': '🧲', 'magnets': '🧲', 'compass': '🧭',
    'north': '🧭', 'fingerprint': '👆', 'finger': '👆', 'fingers': '👆', 'touch': '👆', 'tap': '👆', 'hand': '✋', 'hands': '✋', 'face': '🙂',
    'eye': '👁️', 'eyes': '👀', 'brain': '🧠', 'heart': '❤️', 'heartbeat': '💓', 'blood': '🩸', 'skin': '✋', 'body': '🧍',
    'fridge': '🧊', 'cold': '🧊', 'ice': '🧊', 'freezer': '🧊', 'cool': '❄️', 'heat': '🔥', 'hot': '🔥', 'warm': '🔥', 'fire': '🔥', 'flame': '🔥',
    'temperature': '🌡️', 'thermometer': '🌡️', 'water': '💧', 'drop': '💧', 'drops': '💧', 'rain': '🌧️', 'steam': '♨️', 'boil': '♨️',
    'boils': '♨️', 'boiling': '♨️', 'kettle': '🫖', 'tea': '🍵', 'flask': '🥤', 'coffee': '☕', 'cooker': '🍲', 'cooking': '🍳', 'cook': '🍳',
    'cooks': '🍳', 'pot': '🍲', 'pan': '🍳', 'stove': '🍳', 'oven': '🔥', 'microwave': '🍲', 'food': '🍲', 'rice': '🍚', 'beans': '🫘',
    'bread': '🍞', 'toaster': '🍞', 'kitchen': '🍳', 'pressure': '🫧', 'air': '💨', 'gas': '💨', 'wind': '💨', 'fan': '🌀', 'smoke': '💨',
    'alarm': '🚨', 'siren': '🚨', 'car': '🚗', 'cars': '🚗', 'airbag': '🎈', 'crash': '💥', 'key': '🔑', 'keys': '🔑', 'lock': '🔒',
    'locks': '🔒', 'unlock': '🔓', 'code': '🔢', 'codes': '🔢', 'password': '🔑', 'traffic': '🚦', 'road': '🛣️', 'plane': '✈️', 'engine': '⚙️',
    'motor': '⚙️', 'machine': '⚙️', 'machines': '⚙️', 'robot': '🤖', 'computer': '💻', 'laptop': '💻', 'chip': '🔲', 'chips': '🔲',
    'mouse': '🖱️', 'keyboard': '⌨️', 'printer': '🖨️', 'ink': '🖋️', 'usb': '💾', 'memory': '💾', 'files': '📁', 'data': '📊', 'video': '🎬',
    'videos': '🎬', 'tv': '📺', 'remote': '📺', 'glass': '🔍', 'mirror': '🪞', 'colour': '🎨', 'colours': '🎨', 'color': '🎨', 'colors': '🎨',
    'red': '🔴', 'green': '🟢', 'blue': '🔵', 'yellow': '🟡', 'pixel': '🟥', 'pixels': '🟥', 'qr': '🔳', 'barcode': '🏷️', 'logo': '🏷️',
    'mosquito': '🦟', 'insect': '🦟', 'lift': '🛗', 'elevator': '🛗', 'floor': '🏢', 'building': '🏢', 'ocean': '🌊', 'sea': '🌊',
    'ship': '🚢', 'gloves': '🧤', 'sticker': '⭐', 'stickers': '⭐', 'glow': '✨', 'radioactive': '☢️', 'crystal': '💎', 'lighter': '🔥',
    'hammer': '🔨', 'switch': '🎚️', 'button': '🔘', 'mesh': '🕸️', 'net': '🕸️', 'grid': '🕸️', 'metal': '🔩', 'wire': '➰', 'wires': '➰',
    'coil': '🌀', 'coils': '🌀', 'pump': '⛽', 'pipes': '🔧', 'liquid': '💧', 'shazam': '🎵', 'cafe': '☕', 'café': '☕', 'fall': '🤕',
    'help': '🆘', 'pin': '📍', 'pins': '📍', 'egypt': '🏺', 'silicon': '🔲', 'panel': '☀️', 'panels': '☀️', 'nobel': '🏅', 'prize': '🏆',
    'distance': '📏', 'speed': '🏎️', 'fast': '⚡', 'quick': '⚡', 'slow': '🐢', 'everest': '🏔️', 'mountain': '🏔️', 'secret': '🤫',
    'surprise': '🤯', 'ups': '📈', 'downs': '📉', 'dna': '🧬', 'sensor': '📡', 'sensors': '📡', 'tripod': '📷', 'portrait': '🤳',
    'background': '🖼️', 'blur': '🌫️', 'dust': '🌫️', 'dirt': '🌫️', 'sky': '☁️', 'cloud': '☁️', 'moon': '🌙',
}
CATEGORY_EMO = {'phone': '📱', 'kitchen': '🍳', 'home': '🏠', 'money': '💳', 'travel': '✈️', 'health': '🩺', 'gadgets': '🎧', 'car': '🚗',
                'computer': '💻', 'internet': '🌐', 'energy': '☀️', 'wearables': '⌚', 'out and about': '🏙️', 'everyday objects': '🔍'}


def core(word):
    return re.sub(r"^[^\w°%]+|[^\w°%]+$", '', word).lower()


def emojis_for(text, extra=()):
    out = []
    for w in re.findall(r"[\w'’-]+", text.lower()):
        for cand in (w, w.rstrip('s'), w.replace('’', "'")):
            if cand in EMO and EMO[cand] not in out:
                out.append(EMO[cand])
                break
    for e in extra:
        if e and e not in out:
            out.append(e)
    return out


def sentences(text):
    parts = re.split(r'(?<=[.!?])\s+(?=[A-Z0-9"“‘\'(])', norm(text))
    return [p for p in (x.strip() for x in parts) if p]


def merge_short(lines, min_words=4):
    out = []
    for ln in lines:
        if out and len(out[-1].split()) < min_words:
            out[-1] = out[-1] + ' ' + ln
        else:
            out.append(ln)
    if len(out) > 1 and len(out[-1].split()) < min_words:
        out[-2] = out[-2] + ' ' + out.pop()
    return out


def keys_for(caption, beat_words, limit=3, prefer=()):
    """Pick up to `limit` key words of one line: numbers first, then long or topic words. Returns caption tokens."""
    toks = caption.split()
    scored = []
    for i, tok in enumerate(toks):
        c = core(tok)
        if not c or c in STOP or not re.search(r'[a-z0-9]', c):
            continue
        if any(ch in tok for ch in '/:;()[]') or re.search(r'\w[.!?]\w', tok):
            continue
        is_num = bool(re.match(r'^\d', c))
        if not is_num and len(c) < 4:
            continue
        score = (100 if is_num else 0) + len(c) + (6 if c in prefer else 0)
        scored.append((score, i, tok))
    best = sorted(scored, reverse=True)[:limit]
    return [tok for _, i, tok in sorted(best, key=lambda x: x[1])]


def js_form(tok):
    return re.sub(r'[.,!?“”]', '', tok).lower()


def py_form(tok):
    return tok.strip('.,!?“”').lower()


def sticker_text(tok):
    c = re.sub(r"^[^\w°%]+|[^\w°%]+$", '', tok)
    return c.upper()


# ---------- a Short's narration ----------

def topic_lines(it):
    """[(beat, role, caption text)] for a Short made from its plan topic."""
    tp = it.get('topic') or {}
    hook = sentences(tp.get('hook') or tp.get('title') or '')
    ans = merge_short(sentences(tp.get('answer') or ''))
    wow = sentences(tp.get('wow') or '')
    if not hook or not ans:
        raise ValueError('the plan topic has no hook or answer')
    if len(hook) > 2:
        hook = [' '.join(hook[:-1]), hook[-1]]
    while len(ans) > 4:
        ans = [ans[0] + ' ' + ans[1]] + ans[2:]
    intro = ["Let's find out!", "Here's the secret.", "Let's look closer."][sum(map(ord, it['id'])) % 3]
    rows, b = [], 1
    rows += [(b, 'hook', h) for h in hook]
    b += 1
    rows.append((b, 'intro', intro))
    for a in ans:
        b += 1
        rows.append((b, 'answer', a))
    if wow:
        b += 1
        rows.append((b, 'wow', 'And one more thing!'))
        rows.append((b, 'wow', ' '.join(wow)))
    b += 1
    rows.append((b, 'cta', CTA))
    b += 1
    rows.append((b, 'closer', 'So next time someone asks you...' if hook[-1].endswith('?') else 'So remember...'))
    return rows


def script_rows_from_file(path):
    """[(beat, role, caption text, tts, keys)] from a hand-written script.py (roles guessed from position)."""
    ns = {}
    exec(compile(Path(path).read_text(encoding='utf-8'), str(path), 'exec'), ns)
    script = ns['SCRIPT']
    nb = max(s[0] for s in script)
    rows = []
    for beat, spk, tts, cap, keys in script:
        role = 'hook' if beat == 1 else 'cta' if beat == nb - 1 else 'closer' if beat == nb else 'answer'
        rows.append((beat, role, cap, tts, list(keys)))
    return rows, ns


def write_script(pdir, rows, it):
    """script.py for build_tts.py from [(beat, role, caption)]; returns the per-beat key words."""
    tp = it.get('topic') or {}
    prefer = {core(w) for w in (tp.get('title') or '').split()}
    cols = 'ycpgor'
    script, keycol, syl, beat_keys = [], {}, {}, {}
    for k, (beat, role, cap) in enumerate(rows):
        tts = spoken(cap)
        keys = [] if role == 'cta' else keys_for(cap, None, 1 if role == 'intro' else 3, prefer)
        for j, tok in enumerate(keys):
            keycol.setdefault(tok, cols[(k + j) % len(cols)])
        for tok in cap.split():
            if re.search(r'\d', tok):
                syl[tok] = max(1, sum(syllables(w) for w in spoken(tok).split()))
        script.append((beat, 'F', tts, cap, keys))
        beat_keys.setdefault(beat, []).extend(keys)
    body = ['# Made on the PC by ts_make.py from the plan topic (no Claude).',
            'VOICES = {"F": ("af_heart", 0.9)}', '', 'SCRIPT = [']
    body += [f'    {tuple(s)!r},' for s in script]
    body += [']', f'KEYCOL = {keycol!r}', f'SPOKEN_SYLLABLES = {syl!r}', '']
    (pdir / 'script.py').write_text('\n'.join(body), encoding='utf-8')
    return script


# ---------- the auto animation spec (kit/auto_scenes.js) and sound effects ----------

def unique_keys(script):
    """Per beat: the key words with their occurrence number inside the beat (the same count in JS and Python)."""
    out = {}
    for beat in sorted({s[0] for s in script}):
        words, keys = [], []
        for s in (x for x in script if x[0] == beat):
            want = list(dict.fromkeys(s[4]))
            for tok in s[3].split():
                if tok in want:
                    want.remove(tok)
                    nj = sum(1 for w in words if js_form(w) == js_form(tok))
                    npy = sum(1 for w in words if py_form(w) == py_form(tok))
                    if nj == npy and js_form(tok):
                        keys.append({'w': js_form(tok), 'wp': py_form(tok), 'n': nj, 'text': sticker_text(tok), 'tok': tok})
                words.append(tok)
        out[beat] = keys
    return out


def write_auto(pdir, script, roles, it, seed, topic_props, extra_beats=None):
    """auto.js + index.html (+ sfx.py) for a project animated by kit/auto_scenes.js."""
    keys = unique_keys(script)
    beats = []
    for beat in sorted({s[0] for s in script}):
        lines = [s for s in script if s[0] == beat]
        text = ' '.join(s[3] for s in lines)
        role = roles[beat]
        props = emojis_for(text)
        if role == 'title':
            props = list(topic_props)[:8]
        elif role in ('hook', 'closer'):
            props = ([p for p in topic_props] + [p for p in props if p not in topic_props])[:2]
        else:
            props = (props + [p for p in topic_props if p not in props])[:3]
        own = len(emojis_for(text))
        good = [k for k in keys[beat] if re.match(r'^\d', k['wp']) or (len(core(k['tok'])) >= 4 and core(k['tok']) not in STOP)]
        b = {'beat': beat, 'role': role, 'props': props or ['💡'], 'own': own,
             'keys': [{'w': k['w'], 'wp': k['wp'], 'n': k['n'], 'text': k['text']} for k in good][:6]}
        if role == 'hook' and text.rstrip().endswith('?'):
            last = lines[-1][3].split()[-1]
            n = sum(1 for s in lines for w in s[3].split() if js_form(w) == js_form(last)) - 1
            b['q'] = {'w': js_form(last), 'wp': py_form(last), 'n': n}
        if role in ('answer', 'wow'):
            for k in keys[beat]:
                m = re.match(r'^(\d[\d,]*(?:\.\d+)?)', k['tok'].strip('“"'))
                if not m:
                    continue
                val = m.group(1).replace(',', '')
                if len(val) == 4 and ',' not in m.group(1) and 1100 <= float(val) <= 2099:
                    continue  # a year: no counter
                toks = [w for s in lines for w in s[3].split()]
                i = toks.index(k['tok'])
                unit = k['tok'][len(m.group(1)):].strip('.,!?”"')
                nxt = core(toks[i + 1]) if i + 1 < len(toks) else ''
                if not unit and nxt and nxt not in STOP and nxt.isalpha():
                    unit = nxt
                b['num'] = {'w': k['w'], 'wp': k['wp'], 'n': k['n'], 'value': float(val), 'dec': len(val.split('.')[1]) if '.' in val else 0, 'unit': unit.upper()}
                break
        if role == 'intro':
            words = text.upper().split()
            half = (len(words) + 1) // 2
            b['lines'] = [' '.join(words[:half]), ' '.join(words[half:])] if len(text) > 12 else [text.upper()]
        beats.append(b)
    for b in beats:
        if extra_beats and b['beat'] in extra_beats:
            b.update(extra_beats[b['beat']])
    spec = {'seed': seed, 'id': it['id'], 'beats': beats}
    (pdir / 'auto.js').write_text('window.AUTO = ' + json.dumps(spec, ensure_ascii=False) + ';\n', encoding='utf-8')
    tpl = (PIPE / 'kit' / 'template.html').read_text(encoding='utf-8')
    html = tpl.replace('<script src="scenes.js"></script>', '<script src="auto.js"></script>\n<script src="../../kit/auto_scenes.js"></script>')
    (pdir / 'index.html').write_text(html, encoding='utf-8')
    return spec


def write_sfx(pdir, spec, seed, cta_beat):
    music = 'ABCD'[seed % 4]
    cue = []
    for b in spec['beats']:
        for j, k in enumerate(b.get('keys') or []):
            cue.append((b['beat'], k.get('wp', k['w']), k['n'], 'pop' if j % 2 == 0 else 'ding'))
        if b.get('num'):
            cue.append((b['beat'], b['num'].get('wp', b['num']['w']), b['num']['n'], 'boom'))
        if b.get('q'):
            cue.append((b['beat'], b['q'].get('wp', b['q']['w']), b['q']['n'], 'pop'))
        if b['role'] == 'wow' and b.get('keys'):
            cue.append((b['beat'], b['keys'][0].get('wp', b['keys'][0]['w']), b['keys'][0]['n'], 'sparkle'))
    src = f'''# Sound effects for a Short made on the PC by ts_make.py
MUSIC = {music!r}
ARP = {[[0, 2, 1, 3], [0, 1, 3, 2], [0, 2, 3, 1], [0, 1, 2, 3]][seed % 4]!r}
CTA_BEAT = {cta_beat!r}
CUTS = []
CUE = {cue!r}


def cues(wt, TL):
    c = []
    for beat, word, nth, kind in CUE:
        try:
            t = wt(beat, word, nth)
        except KeyError:
            continue
        if kind == 'pop':
            c.append(("pop", t - 0.1, -15, 0, {{}}))
        elif kind == 'ding':
            c.append(("ding", t - 0.05, -17, 0.3, {{"f": 1568.0, "d": 0.6}}))
        elif kind == 'boom':
            c.append(("riser", t - 0.45, -21, 0, {{"d": 0.5}}))
            c.append(("boom", t + 0.45, -13, 0, {{}}))
            c.append(("sparkle", t + 0.5, -18, 0, {{"d": 0.9, "count": 9, "seed": 7}}))
        elif kind == 'sparkle':
            c.append(("sparkle", t, -18, -0.2, {{"d": 0.9, "count": 9, "seed": 8}}))
            c.append(("chime", t - 0.05, -16, 0, {{}}))
    return c
'''
    (pdir / 'sfx.py').write_text(src, encoding='utf-8')


# ---------- titles, descriptions, tags ----------

def first_emoji(props):
    for p in props:
        if p:
            return p
    return '💡'


def short_meta(it, props):
    tp = it.get('topic') or {}
    title = norm(tp.get('title') or it['id'])
    emo = first_emoji(props)
    full = f'{title} {emo} #shorts'
    if len(full) > 70:
        full = f'{title[: 70 - len(emo) - 10].rstrip()}… {emo} #shorts'
    desc = ' '.join(x for x in [norm(tp.get('answer')), norm(tp.get('wow'))] if x)
    words = [core(w) for w in title.split()]
    topic_tags = [' '.join(w for w in words if w and w not in STOP)]
    topic_tags += [w for w in words if w and w not in STOP and len(w) > 3][:4]
    if tp.get('category'):
        topic_tags.append(tp['category'].lower())
    tags = []
    for t in topic_tags + CHANNEL_TAGS:
        if t and t not in tags:
            tags.append(t)
    return {'title': full, 'description': desc + FOOTER + ' #shorts', 'tags': tags}


# ---------- making one Short ----------

def make_short(src, it, env, force=False):
    pid = it['id']
    pdir = PIPE / 'shorts' / pid
    tree = src.tree()
    hand = f'pipeline/shorts/{pid}/script.py' in tree
    hand_scenes = f'pipeline/shorts/{pid}/scenes.js' in tree
    shutil.rmtree(pdir, ignore_errors=True)
    pdir.mkdir(parents=True, exist_ok=True)
    if hand:
        sync_kit(src, [pid])
    tp = it.get('topic') or {}
    topic_props = list(tp.get('props') or []) or emojis_for(tp.get('title') or '', [CATEGORY_EMO.get((tp.get('category') or '').lower(), '')])[:2] or ['💡']
    seed = int(hashlib.md5(pid.encode()).hexdigest(), 16) % 97
    if hand:
        rows5, ns = script_rows_from_file(pdir / 'script.py')
        script = [(b, 'F', tts, cap, keys) for b, role, cap, tts, keys in rows5]
        roles = {b: role for b, role, *_ in rows5}
        log(f'{pid}: hand-written script.py from the repo ({len(script)} lines){", with its own scenes" if hand_scenes else ""}')
    else:
        rows = topic_lines(it)
        script = write_script(pdir, rows, it)
        roles = {b: role for b, role, _ in rows}
        log(f'{pid}: narration made from the plan topic ({len(script)} lines)')
    cta_beat = next((b for b, r in roles.items() if r == 'cta'), None)
    if not hand_scenes:
        spec = write_auto(pdir, script, roles, it, seed, topic_props)
        if not (hand and (pdir / 'sfx.py').exists()):
            write_sfx(pdir, spec, seed, cta_beat)
    elif not (pdir / 'index.html').exists():
        shutil.copyfile(PIPE / 'kit' / 'template.html', pdir / 'index.html')
    log(f'{pid}: voice ...')
    step(['build_tts.py', pid], env)
    prev = WORK / f'prev_{pid}'
    prev.parent.mkdir(parents=True, exist_ok=True)
    tl = load_json(pdir / 'timeline.json', {})
    dur = float(tl.get('duration') or 0)
    times = ','.join(f'{dur * f:.2f}' for f in (0.05, 0.3, 0.55, 0.8, 0.97))
    out = step(['preview_short.py', pid, times, str(prev)], env, timeout=600)
    m = re.search(r'errors: (\[.*\])', out)
    if m and m.group(1) != '[]':
        raise RuntimeError(f'the animation has errors: {short(m.group(1), 300)}')
    log(f'{pid}: music and sound effects ...')
    step(['mix_short.py', pid], env)
    rd = WORK / f'r_{pid}'
    if rd.exists():
        shutil.rmtree(rd)
    log(f'{pid}: rendering {dur:.0f} s of animation ...')
    out = step(['render_short.py', pid, str(rd)], env, timeout=4 * 3600)
    if 'PAGE ERRORS' in out:
        raise RuntimeError('the animation had page errors: ' + short(out[out.index('PAGE ERRORS'):], 300))
    MADE_DIR.mkdir(parents=True, exist_ok=True)
    tmp = MADE_DIR / f'{pid}.tmp.mp4'
    step(['finish_short.py', pid, str(rd), str(tmp)], env)
    vdur, lufs = ffmpeg_stats(tmp, env)
    size = tmp.stat().st_size
    if not (12 <= vdur <= 90):
        raise RuntimeError(f'the video is {vdur:.0f} s long (expected 12 to 90 s)')
    if abs(lufs + 14) > 2:
        raise RuntimeError(f'the loudness is {lufs:.1f} LUFS (expected about -14)')
    final = MADE_DIR / f'{pid}.mp4'
    os.replace(tmp, final)
    shutil.rmtree(rd, ignore_errors=True)
    meta = short_meta(it, topic_props)
    hm = load_json(pdir / 'meta.json', {})
    meta.update({k: hm[k] for k in ('title', 'description', 'tags') if hm.get(k)})
    for f in ('mix_pre.wav', 'mix_final.wav'):  # big; compile_long.py mixes again when it needs them
        (pdir / f).unlink(missing_ok=True)
    return {'id': pid, 'kind': 'short', 'date': it['date'], 'time': it['time'], 'title': meta['title'], 'description': meta['description'],
            'tags': meta['tags'], 'file': f'made/{pid}.mp4', 'duration': round(vdur, 1), 'lufs': lufs, 'size': size,
            'source': 'script.py' if hand else 'plan topic', 'made_at': now_sl().isoformat(timespec='seconds')}


# ---------- a long video: a compilation of recent Shorts ----------

def compile_counts(src, state):
    """How many long videos each Short is already in (the cloud-made long videos count too)."""
    counts = dict(state.get('compiled_counts') or {})
    for proj in state.get('compiled', []):  # older state files
        counts.setdefault(proj, 1)
    for p in src.tree():
        if p.startswith('pipeline/longs/') and p.endswith('.json') and not p.endswith(tuple(f'{k}.json' for k in state.get('my_longs', []))):
            try:
                for seg in json.loads(src.text(p)).get('segments', []):
                    counts[seg.get('project')] = max(counts.get(seg.get('project'), 0), 1)
            except Exception:
                pass
    return counts


def compile_candidates(src, plan, made_rows, state):
    """Shorts whose project can be rendered here and that are in fewer than 2 long videos: the ones in none
    first, newest first. (A long video every 2 days needs about 8 Shorts, and 4 new ones come in that time.)"""
    tree = src.tree()
    counts = compile_counts(src, state)
    out = []
    for r in made_rows:  # made on this PC
        if r.get('kind') == 'short' and (PIPE / 'shorts' / r['id'] / 'timeline.json').exists():
            out.append((r['date'] + ' ' + r['time'], r['id'], r['title'], 'local'))
    for it in plan.get('items', []):  # made by the cloud runs (their projects are in the repo)
        proj = (it.get('project') or '').split('/')[-1]
        if it.get('kind') != 'short' or it.get('status') not in ('made', 'scheduled', 'published') or not proj:
            continue
        has_scenes = f'pipeline/shorts/{proj}/scenes.js' in tree or f'pipeline/shorts/{proj}/auto.js' in tree
        if has_scenes and f'pipeline/shorts/{proj}/voice.wav' in tree and it.get('title'):
            out.append((it['date'] + ' ' + it['time'], proj, it['title'], 'repo'))
    seen, uniq = set(), []
    for row in sorted(out, reverse=True):
        if row[1] not in seen and counts.get(row[1], 0) < 2:
            seen.add(row[1])
            uniq.append(row)
    uniq.sort(key=lambda r: counts.get(r[1], 0))  # stable: newest first within each count
    return uniq


def clean_title(t):
    t = re.sub(r'\s*#shorts\s*$', '', t or '')
    t = ''.join(ch for ch in t if ord(ch) < 0x2190 or ch in '’‘“”—–…')
    return norm(t).rstrip(' -')


def make_aux(pid, rows, it, extra, env):
    """A small auto project (the long video's title card or outro)."""
    pdir = PIPE / 'shorts' / pid
    shutil.rmtree(pdir, ignore_errors=True)
    pdir.mkdir(parents=True, exist_ok=True)
    script = write_script(pdir, rows, it)
    roles = {b: r for b, r, _ in rows}
    seed = int(hashlib.md5(pid.encode()).hexdigest(), 16) % 97
    spec = write_auto(pdir, script, roles, it, seed, extra.get('props', ['💡']), extra.get('beats'))
    write_sfx(pdir, spec, seed, next((b for b, r in roles.items() if r == 'cta'), None))
    step(['build_tts.py', pid], env)


def make_long(src, it, plan, made_rows, state, env):
    pid = it['id']
    cands = compile_candidates(src, plan, made_rows, state)
    sync_kit(src, [c[1] for c in cands if c[3] == 'repo'][:10])
    picked, total = [], 0.0
    for when, proj, title, where in cands:
        tl = load_json(PIPE / 'shorts' / proj / 'timeline.json', {})
        beats = tl.get('beats') or []
        if len(beats) < 4:
            continue
        body = beats[-3]['scene_end'] - beats[0]['scene_start']  # without the subscribe line and the closer
        picked.append((proj, clean_title(title), len(beats)))
        total += body
        if total >= 230 and len(picked) >= 5:
            break
    if total < 200:
        raise RuntimeError(f'not enough Shorts for a long video yet ({len(picked)} Shorts, {total:.0f} s; it needs about 3.5 minutes)')
    order = {c[1]: c[0] for c in cands}
    picked.sort(key=lambda x: order.get(x[0], ''))  # oldest first
    n = len(picked)
    props = []
    for proj, title, _ in picked:
        e = emojis_for(title)
        if e and e[0] not in props:
            props.append(e[0])
    names = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'][n] if n <= 12 else str(n)
    part = state.get('compilation_count', 0) + 1
    log(f'{pid}: a compilation of {n} Shorts ({total / 60:.1f} min): {", ".join(p for p, _, _ in picked)}')
    intro_rows = [(1, 'title', f'Here are {names} hidden tech secrets, inside things you use every day!'), (1, 'title', "Let's go!")]
    make_aux(f'{pid}-intro', intro_rows, it, {'props': props[:8], 'beats': {1: {'count': n, 'lines': ['HIDDEN TECH', 'SECRETS']}}}, env)
    outro_rows = [(1, 'answer', f"That's {names} hidden tech secrets!"), (2, 'cta', CTA),
                  (3, 'ask', 'Which one surprised you the most? Tell me in the comments!')]
    make_aux(f'{pid}-outro', outro_rows, it, {'props': ['🤯', '💬']}, env)
    spec = {'segments': [{'project': f'{pid}-intro', 'chapter': 'Intro'}]
            + [{'project': proj, 'beats': [1, nb - 2], 'chapter': title} for proj, title, nb in picked]
            + [{'project': f'{pid}-outro', 'chapter': 'Which one surprised you?'}]}
    (PIPE / 'longs').mkdir(parents=True, exist_ok=True)
    spec_path = PIPE / 'longs' / f'{pid}.json'
    save_json(spec_path, spec)
    MADE_DIR.mkdir(parents=True, exist_ok=True)
    tmp = MADE_DIR / f'{pid}.tmp.mp4'
    log(f'{pid}: rendering the compilation ...')
    step(['compile_long.py', str(spec_path), str(tmp)], env, timeout=6 * 3600)
    chapters = (MADE_DIR / f'{pid}.tmp.chapters.txt')
    chap = chapters.read_text(encoding='utf-8').strip() if chapters.exists() else ''
    chapters.unlink(missing_ok=True)
    vdur, lufs = ffmpeg_stats(tmp, env)
    if vdur < 185:
        raise RuntimeError(f'the long video is only {vdur:.0f} s (it must be over 3 minutes)')
    final = MADE_DIR / f'{pid}.mp4'
    os.replace(tmp, final)
    shutil.rmtree(PIPE / 'build_long' / f'{pid}.tmp', ignore_errors=True)
    shutil.rmtree(PIPE / 'build_long' / pid, ignore_errors=True)
    title = f'{n} hidden tech secrets in everyday things (part {part}) 🔍'
    desc = (f'{n} quick explainers in one video: the hidden tech inside things you use every day, from our Shorts.'
            + (f'\n\nChapters:\n{chap}' if chap else '') + FOOTER)
    tags = ['hidden tech', 'everyday tech compilation', 'how things work'] + CHANNEL_TAGS
    counts = state.setdefault('compiled_counts', compile_counts(src, state))
    for p, _, _ in picked:
        counts[p] = counts.get(p, 0) + 1
    state.setdefault('my_longs', []).append(pid)
    state['compilation_count'] = part
    return {'id': pid, 'kind': 'long', 'date': it['date'], 'time': it['time'], 'title': title, 'description': desc, 'tags': tags,
            'file': f'made/{pid}.mp4', 'duration': round(vdur, 1), 'lufs': lufs, 'size': final.stat().st_size, 'source': 'compilation',
            'compiled_from': [p for p, _, _ in picked], 'made_at': now_sl().isoformat(timespec='seconds')}


# ---------- what to make ----------

def slot(it):
    return dt.datetime.strptime(f"{it['date']} {it['time']}", '%Y-%m-%d %H:%M').replace(tzinfo=SL)


def extend_plan(plan, state, days_ahead):
    """When plan.json runs out, add Shorts (07:00 and 19:30) from its backlog, on this PC only."""
    items = plan.get('items', [])
    last = max((dt.date.fromisoformat(it['date']) for it in items), default=now_sl().date())
    want_until = now_sl().date() + dt.timedelta(days=days_ahead)
    used = state.setdefault('backlog_used', {})
    backlog = plan.get('backlog') or []
    d = last + dt.timedelta(days=1)
    added = []
    while d <= want_until:
        for s, tm in (('s1', '07:00'), ('s2', '19:30')):
            iid = f'x{d:%Y%m%d}-{s}'
            k = used.get(iid)
            if k is None:
                free = [i for i in range(len(backlog)) if i not in used.values()]
                if not free:
                    return added
                k = used[iid] = free[0]
            bl = backlog[k]
            items.append({'id': iid, 'date': d.isoformat(), 'time': tm, 'kind': 'short', 'status': 'planned', 'extra': True,
                          'topic': {'title': bl.get('title'), 'hook': bl.get('title'), 'answer': bl.get('answer'),
                                    'wow': bl.get('wow'), 'category': bl.get('category'), 'props': bl.get('props')}})
            added.append(iid)
        d += dt.timedelta(days=1)
    return added


def to_make(plan, made_rows, published, cfg, only=None, force=False):
    done = {r['id'] for r in made_rows if (HOME / r['file']).exists()} | {r['id'] for r in published}
    if only:
        its = [it for it in plan.get('items', []) if it['id'] in only]
        return [it for it in its if force or it['id'] not in done]
    today = now_sl().date()
    lo, hi = now_sl() - dt.timedelta(hours=18), dt.datetime.combine(today + dt.timedelta(days=2), dt.time(23, 59), SL)
    picks, ns, nl = [], 0, 0
    for it in sorted(plan.get('items', []), key=slot):
        if it.get('status') != 'planned' or it['id'] in done or not (lo <= slot(it) <= hi):
            continue
        if it.get('kind') == 'long':
            if nl < int(cfg['make_longs_per_run']):
                picks.append(it)
                nl += 1
        elif ns < int(cfg['make_shorts_per_run']):
            picks.append(it)
            ns += 1
    return picks


def prune(made_rows, published):
    """Delete videos that were uploaded more than 3 days ago, and old preview frames."""
    up = {r['id']: r for r in published}
    keep = []
    for r in made_rows:
        p = HOME / r['file']
        u = up.get(r['id'])
        if u and p.exists():
            try:
                when = dt.datetime.fromisoformat(u.get('uploaded_at', '').replace('Z', '+00:00'))
                if dt.datetime.now(dt.timezone.utc) - when > dt.timedelta(days=3):
                    p.unlink()
                    r['file_deleted'] = True
            except Exception:
                pass
        keep.append(r)
    for d in WORK.glob('prev_*'):
        try:
            if time.time() - d.stat().st_mtime > 3 * 86400:
                d.unlink() if d.is_file() else shutil.rmtree(d, ignore_errors=True)
        except OSError:
            pass
    return keep


# ---------- the runs ----------

def run(cfg, src, only=None, force=False, dry=False):
    plan = json.loads(src.text('content/plan.json'))
    state = load_json(STATE, {})
    made_rows = load_json(MADE, [])
    published = load_json(PUBLISHED, [])
    added = extend_plan(plan, state, 2)
    if added:
        log(f'plan.json has no more days; this PC added Shorts from the backlog: {", ".join(added)}')
    picks = to_make(plan, made_rows, published, cfg, only, force)
    if not picks:
        log('Nothing to make: the next 2 days are ready.' if not only else f'Nothing to make for {", ".join(only)}.')
        return 0
    log('To make: ' + ', '.join(f'{it["id"]} ({it["date"]} {it["time"]})' for it in picks))
    if dry:
        return 0
    changed = sync_kit(src)
    if changed:
        log(f'Video kit updated from GitHub: {len(changed)} file(s).')
    ensure_models()
    env = tool_env()
    ok, problems = [], []
    for it in picks:
        t0 = time.time()
        try:
            row = make_long(src, it, plan, made_rows, state, env) if it.get('kind') == 'long' else make_short(src, it, env, force)
        except Exception as e:
            msg = f'{it["id"]}: {short(e, 400)}'
            log('  FAILED ' + msg)
            log(traceback.format_exc())
            problems.append(msg)
            continue
        made_rows = [r for r in made_rows if r['id'] != row['id']] + [row]
        save_json(MADE, made_rows)
        save_json(STATE, state)
        ok.append(row)
        log(f'{row["id"]}: made in {(time.time() - t0) / 60:.1f} min: {row["duration"]:.0f} s, {row["lufs"]:.1f} LUFS, '
            f'{row["size"] / 1e6:.0f} MB: "{row["title"]}". The uploader schedules it for {row["date"]} {row["time"]}.')
    save_json(MADE, prune(made_rows, published))
    save_json(STATE, state)
    if problems:
        notify(cfg, 'Techsplained maker: problem', '; '.join(problems)[:900])
    return 0 if not problems else 1


def check(cfg, src):
    good = True
    try:
        import kokoro_onnx, soundfile, scipy, playwright  # noqa: F401
        log('Python packages: OK')
    except Exception as e:
        log(f'Python packages: MISSING ({short(e)}). Run the installer again.')
        good = False
    try:
        b = ffmpeg_bin()
        log(f'ffmpeg: {"on PATH" if b is None else b}')
    except Exception as e:
        log(f'ffmpeg: {e}')
        good = False
    br = browser_path()
    log(f'Browser for the animation: {br or "Playwright Chromium (none of Chrome/Edge found)"}')
    md = PIPE / 'models'
    log('Voice model: ' + ('OK' if all((md / n).exists() for n in MODELS) else 'not downloaded yet (the first run gets it, about 350 MB)'))
    try:
        plan = json.loads(src.text('content/plan.json'))
        picks = to_make(plan, load_json(MADE, []), load_json(PUBLISHED, []), cfg)
        log(f'GitHub: plan.json read; to make next: {", ".join(it["id"] for it in picks) or "nothing"}.')
    except Exception as e:
        log(f'GitHub: cannot read plan.json: {short(e)}')
        good = False
    log('All good.' if good else 'Something needs fixing (see above).')
    return 0 if good else 1


def self_update(src, argv):
    me = Path(__file__).resolve()
    if os.environ.get('TS_UPDATED') or in_git_checkout(me.parent) or src.local:
        return None
    try:
        latest = src.text('publish/pc/ts_make.py')
        if latest == me.read_text(encoding='utf-8'):
            return None
        compile(latest, 'ts_make.py', 'exec')
    except Exception as e:
        log(f'Update check skipped: {short(e)}')
        return None
    me.write_text(latest, encoding='utf-8')
    log('Updated ts_make.py from GitHub; running the new version.')
    return subprocess.call([sys.executable, str(me), *argv], env=dict(os.environ, TS_UPDATED='1'), creationflags=NOWIN)


def take_lock():
    HOME.mkdir(parents=True, exist_ok=True)
    try:
        if LOCK.exists() and time.time() - LOCK.stat().st_mtime > 8 * 3600:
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
    ap = argparse.ArgumentParser(description='Techsplained maker (makes the videos on this PC, no Claude)')
    ap.add_argument('command', nargs='?', default='run', choices=['run', 'check'])
    ap.add_argument('--only', help='comma-separated item ids to make now')
    ap.add_argument('--force', action='store_true', help='make the --only items again even if already made')
    ap.add_argument('--dry-run', action='store_true', help='show what would be made')
    ap.add_argument('--source', help='use a local copy of the repo instead of GitHub (for testing)')
    ap.add_argument('--pause', action='store_true', help='wait for Enter before closing (double-click use)')
    args = ap.parse_args(argv)
    if sys.stdout is None or sys.stderr is None:  # pythonw
        LOGS.mkdir(parents=True, exist_ok=True)
        sys.stdout = sys.stderr = open(LOGS / 'maker-console.log', 'a', encoding='utf-8', buffering=1)
        INTERACTIVE = False
    cfg = load_config()
    src = Source(args.source)
    child = bool(os.environ.get('TS_UPDATED'))
    if not child and not take_lock():
        log('Another maker run is still going; leaving it alone.')
        return 0
    code = 1
    try:
        if args.command == 'run' and not args.dry_run and cfg.get('auto_update', True):
            updated = self_update(src, argv)
            if updated is not None:
                return updated
        if args.command == 'check':
            code = check(cfg, src)
        else:
            only = [x.strip() for x in args.only.split(',')] if args.only else None
            code = run(cfg, src, only, args.force, args.dry_run)
    except Exception as e:
        log('ERROR: ' + short(e, 500))
        log(traceback.format_exc())
        notify(cfg, 'Techsplained maker failed', short(e, 600))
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

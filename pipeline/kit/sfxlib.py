"""Synth building blocks for music and sound effects (48 kHz)."""
import numpy as np
from scipy.signal import butter, sosfilt

SR = 48000
rng = np.random.default_rng(11)


def db(x):
    return 10 ** (x / 20)


def lp(x, fc, order=2):
    return sosfilt(butter(order, fc, "low", fs=SR, output="sos"), x).astype(np.float32)


def hp(x, fc, order=2):
    return sosfilt(butter(order, fc, "high", fs=SR, output="sos"), x).astype(np.float32)


def bp(x, lo, hi):
    return sosfilt(butter(2, [lo, hi], "band", fs=SR, output="sos"), x).astype(np.float32)


def env_ar(n, a, r):
    e = np.ones(n, np.float32)
    na, nr = int(a * SR), int(r * SR)
    if na:
        e[:na] = np.linspace(0, 1, na)
    if nr:
        e[-nr:] *= np.linspace(1, 0, nr)
    return e


def place(buf, sig, t, gain_db, pan=0.0):
    s0 = int(round(t * SR))
    if s0 >= len(buf) or s0 + len(sig) <= 0:
        return
    if s0 < 0:
        sig = sig[-s0:]
        s0 = 0
    sig = sig[: len(buf) - s0]
    l, r = np.cos((pan + 1) * np.pi / 4) * 1.414, np.sin((pan + 1) * np.pi / 4) * 1.414
    buf[s0: s0 + len(sig), 0] += sig * db(gain_db) * l
    buf[s0: s0 + len(sig), 1] += sig * db(gain_db) * r


# ---------------- drum + synth voices ----------------
def kick():
    n = int(0.32 * SR); tt = np.arange(n) / SR
    f = 45 + 110 * np.exp(-tt / 0.035)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.16)
    y += 0.25 * hp(rng.standard_normal(n).astype(np.float32), 3000) * np.exp(-tt / 0.004)
    return np.tanh(1.6 * y).astype(np.float32)


def clap():
    n = int(0.22 * SR); tt = np.arange(n) / SR
    nz = bp(rng.standard_normal(n).astype(np.float32), 900, 4500)
    e = np.exp(-tt / 0.06) * (1 + 0.6 * (np.sin(2 * np.pi * 90 * tt) > 0) * (tt < 0.03))
    y = nz * e + 0.3 * np.sin(2 * np.pi * 190 * tt) * np.exp(-tt / 0.05)
    return (y / np.max(np.abs(y))).astype(np.float32)


def hat(open_=False):
    n = int((0.16 if open_ else 0.045) * SR); tt = np.arange(n) / SR
    y = hp(rng.standard_normal(n).astype(np.float32), 7000) * np.exp(-tt / (0.05 if open_ else 0.012))
    return (y / np.max(np.abs(y))).astype(np.float32)


def saw(f, n):
    tt = np.arange(n) / SR
    return (2 * ((f * tt) % 1) - 1).astype(np.float32)


def pluck(f, d=0.22):
    n = int(d * SR); tt = np.arange(n) / SR
    y = 0.6 * np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(4 * np.pi * f * tt) + 0.15 * saw(f, n)
    y = lp(y * np.exp(-tt / 0.08), 3500)
    return (y * np.minimum(1, tt / 0.003)).astype(np.float32)


def midi(m):
    return 440 * 2 ** ((m - 69) / 12)


# ---------------- sound effects ----------------
def whoosh(d=0.45):
    n = int(d * SR)
    x = rng.standard_normal(n).astype(np.float32)
    k = 6
    y = np.zeros(n, np.float32)
    for i in range(k):
        a, b2 = i * n // k, (i + 1) * n // k
        fc = 400 + 3800 * (i / k) ** 1.5
        y[a:b2] = bp(x, fc * 0.6, min(fc * 1.6, 20000))[a:b2]
    e = np.concatenate([np.linspace(0, 1, int(n * 0.7)) ** 2, np.linspace(1, 0, n - int(n * 0.7))])
    return (y * e / (np.max(np.abs(y * e)) + 1e-9)).astype(np.float32)


def boom():
    n = int(0.8 * SR); tt = np.arange(n) / SR
    f = 38 + 70 * np.exp(-tt / 0.08)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.35)
    y += 0.5 * lp(rng.standard_normal(n).astype(np.float32), 900) * np.exp(-tt / 0.08)
    return (np.tanh(1.8 * y) / 1.0).astype(np.float32)


def pop():
    n = int(0.12 * SR); tt = np.arange(n) / SR
    f = 500 + 1100 * np.minimum(1, tt / 0.035)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.035) * np.minimum(1, tt / 0.002)
    return (y / np.max(np.abs(y))).astype(np.float32)


def ding(f=1318.5, d=1.1):
    n = int(d * SR); tt = np.arange(n) / SR
    y = np.sin(2 * np.pi * f * tt) + 0.4 * np.sin(2 * np.pi * 2.01 * f * tt) * np.exp(-tt / 0.2)
    y *= np.exp(-tt / 0.4) * np.minimum(1, tt / 0.003)
    return (y / np.max(np.abs(y))).astype(np.float32)


def chime():
    a, b2, c = ding(1046.5), ding(1318.5), ding(1568.0)
    out = np.zeros(len(a) + int(0.16 * SR), np.float32)
    out[: len(a)] += a; out[int(0.08 * SR): int(0.08 * SR) + len(b2)] += b2; out[int(0.16 * SR):] += c
    return out / np.max(np.abs(out))


def buzzer():
    n = int(0.45 * SR); tt = np.arange(n) / SR
    y = np.sign(np.sin(2 * np.pi * 150 * tt)) * 0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 157 * tt))
    return (lp(y.astype(np.float32), 1800) * env_ar(n, 0.005, 0.08)).astype(np.float32)


def glitch():
    n = int(0.35 * SR); y = np.zeros(n, np.float32)
    for i in range(10):
        s0 = int(i * n / 10); m = int(n / 10)
        f = 300 + 2400 * rng.random()
        y[s0: s0 + m] = np.sign(np.sin(2 * np.pi * f * np.arange(m) / SR)) * rng.uniform(0.3, 1)
    return lp(y, 6000) * env_ar(n, 0.002, 0.05)


def shutter():
    n = int(0.12 * SR); tt = np.arange(n) / SR
    y = hp(rng.standard_normal(n).astype(np.float32), 1500) * (np.exp(-tt / 0.008) + 0.7 * np.exp(-np.maximum(0, tt - 0.05) / 0.01) * (tt > 0.05))
    return (y / np.max(np.abs(y))).astype(np.float32)


def sparkle(d=1.0, count=10, seed=3):
    r2 = np.random.default_rng(seed); n = int(d * SR); y = np.zeros(n, np.float32)
    for _ in range(count):
        f = r2.uniform(2600, 5600); s0 = int(r2.uniform(0, d * 0.7) * SR); m = int(0.22 * SR); tt = np.arange(m) / SR
        y[s0: s0 + m] += (np.sin(2 * np.pi * f * tt) * np.exp(-tt / 0.05) * r2.uniform(0.4, 1))[: n - s0]
    return y / (np.max(np.abs(y)) + 1e-9)


def blip(f=1900, d=0.05):
    n = int(d * SR); tt = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * tt) * env_ar(n, 0.003, 0.01)).astype(np.float32)


def riser(d=0.6):
    n = int(d * SR); tt = np.arange(n) / SR
    f = 300 + 1500 * (tt / d) ** 2
    y = 0.5 * np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.5 * hp(rng.standard_normal(n).astype(np.float32), 2000)
    return (y * (tt / d) ** 2).astype(np.float32)



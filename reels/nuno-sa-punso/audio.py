import numpy as np, soundfile as sf, json
from scipy import signal
SR = 44100
import json as _j, os as _os
WARP = _j.load(open('audio/warp.json')) if _os.path.exists('audio/warp.json') else None
def toNew(x):
    if not WARP: return x
    A = WARP['anchors']
    if x <= A[0][0]: return x - A[0][0] + A[0][1]
    for i in range(len(A) - 1):
        if x <= A[i + 1][0]: k = (x - A[i][0]) / (A[i + 1][0] - A[i][0]); return A[i][1] + k * (A[i + 1][1] - A[i][1])
    return x - A[-1][0] + A[-1][1]
DUR = (WARP['new_end'] + 0.6 if WARP else 40.8) + 0.6
N = int(DUR * SR)
rng = np.random.default_rng(3)
def T(n): return np.arange(n) / SR
def env(n, a=.005, d=.2, curve=4):
    t = T(n); e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) * curve / max(d, 1e-4)); return e
def place(buf, x, at, g=1.0):
    i = int(toNew(at) * SR); j = min(len(buf), i + len(x))
    if i < 0 or i >= len(buf): return
    buf[i:j] += x[:j - i] * g
def bp(x, lo, hi, order=2):
    b, a = signal.butter(order, [lo / (SR / 2), min(hi / (SR / 2), .99)], 'band'); return signal.lfilter(b, a, x)
def lp(x, f, order=2):
    b, a = signal.butter(order, f / (SR / 2), 'low'); return signal.lfilter(b, a, x)
def hp(x, f, order=2):
    b, a = signal.butter(order, f / (SR / 2), 'high'); return signal.lfilter(b, a, x)

# ---------------- SFX ----------------
def whoosh(dur=.35, up=True):
    n = int(dur * SR); x = rng.standard_normal(n); t = T(n)
    lo, hi = bp(x, 250, 1200), bp(x, 1500, 6000); k = np.linspace(0, 1, n) if up else np.linspace(1, 0, n)
    e = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.5
    return (lo * (1 - k) + hi * k) * e * 1.6
def thud(f0=70, dur=.35, g=1):
    n = int(dur * SR); t = T(n); f = f0 * (1 + 1.5 * np.exp(-t * 30))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 12)
    x += lp(rng.standard_normal(n), 900) * np.exp(-t * 40) * .6
    return x * g
def clang(f0=520, dur=1.0):
    n = int(dur * SR); t = T(n); x = np.zeros(n)
    for k, (r, a, d) in enumerate([(1, 1, 5), (2.76, .6, 7), (5.4, .4, 10), (8.9, .25, 14), (1.5, .5, 6)]):
        x += a * np.sin(2 * np.pi * f0 * r * t + k) * np.exp(-t * d)
    x += hp(rng.standard_normal(n), 2000) * np.exp(-t * 60) * .8
    return x * .5 + thud(90, dur, .7)[:n]
def pluck(f, dur=.5, bright=.5):
    n = int(dur * SR); p = int(SR / f); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = bright * buf[i % p] + (1 - bright) * .5 * (buf[i % p] + buf[(i + 1) % p]) * .996 if False else .5 * (buf[i % p] + buf[(i + 1) % p]) * .995
    return out
def chime(f=1760, dur=.8):
    n = int(dur * SR); t = T(n)
    return (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 2.01 * t) + .3 * np.sin(2 * np.pi * f * 3 * t)) * np.exp(-t * 6) * np.minimum(1, t / .003) * .5
def sparkle_sfx():
    out = np.zeros(int(.7 * SR))
    for i, f in enumerate([2093, 2637, 3136, 4186]): place(out, chime(f, .5) * .5, i * .05)
    return out
def tick(): n = int(.04 * SR); t = T(n); return hp(rng.standard_normal(n), 3000) * np.exp(-t * 200) * .8 + np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 150) * .4
def pop(f=600):
    n = int(.12 * SR); t = T(n); fr = f * (1 + 2 * t * 10); return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 40)
def boing(f=220, dur=.5):
    n = int(dur * SR); t = T(n); fr = f * (1 + .35 * np.sin(2 * np.pi * 9 * t) * np.exp(-t * 3)) * (1 + t)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 5) * .6
def tweet():
    out = np.zeros(int(1.2 * SR))
    for i in range(4):
        n = int(.1 * SR); t = T(n); fr = 3200 + 900 * np.sin(2 * np.pi * 30 * t)
        place(out, np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.sin(np.pi * t / .1) * .25, i * .25)
    return out
def scribble(dur=.18):
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 1500, 6000) * (0.5 + .5 * np.sin(2 * np.pi * 30 * t)) * np.sin(np.pi * t / dur) * .5
def riser(dur=2.8):
    n = int(dur * SR); t = T(n); f = 200 * (2 ** (t / dur * 2.5))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * .3 + bp(rng.standard_normal(n), 800, 5000) * .3 * (t / dur)
    return x * (t / dur) ** 2
def waves(dur):
    n = int(dur * SR); t = T(n); x = lp(rng.standard_normal(n), 700, 2)
    return x * (0.5 + .5 * np.sin(2 * np.pi * t / 4.5) ** 2) * .5
def heartbeat():
    out = np.zeros(int(.8 * SR)); place(out, thud(55, .3, .8), 0); place(out, thud(50, .3, .6), .22); return out


def midi(m): return 440 * 2 ** ((m - 69) / 12)
plk_cache = {}

def crickets(dur, seed=1):
    r = np.random.default_rng(seed); out = np.zeros(int(dur * SR)); t0 = 0.0
    while t0 < dur - .3:
        n = int(.05 * SR); tt = T(n); f = 4300 + r.uniform(-300, 300)
        chirp = np.sin(2 * np.pi * f * tt) * (0.5 + .5 * np.sign(np.sin(2 * np.pi * 45 * tt))) * np.sin(np.pi * tt / .05)
        for k in range(3): place_raw(out, chirp * .12, t0 + k * .07)
        t0 += r.uniform(.35, .8)
    return out
def place_raw(buf, x, at):
    i = int(at * SR); j = min(len(buf), i + len(x))
    if 0 <= i < len(buf): buf[i:j] += x[:j - i]
def engine(dur, f0=48):
    n = int(dur * SR); t = T(n); f = f0 * (1 + .25 * np.linspace(0, 1, n))
    ph = np.cumsum(f) / SR; x = lp(2 * (ph % 1) - 1, 400) + lp(rng.standard_normal(n), 300) * .4
    return x * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .4) * .6
def screech(dur=.55):
    n = int(dur * SR); t = T(n); f = 2300 - 600 * t / dur
    x = np.sin(2 * np.pi * np.cumsum(f * (1 + .02 * np.sin(2 * np.pi * 40 * t))) / SR) * .4 + bp(rng.standard_normal(n), 1800, 4000) * .6
    return x * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** .5
def shimmer(dur=1.4, up=True):
    out = np.zeros(int(dur * SR)); notes = [86, 89, 93, 98] if up else [98, 93, 89, 86]
    for i, m in enumerate(notes): place_raw(out, chime(midi(m), .9) * .35, i * .09)
    n = len(out); tt = T(n); out += hp(rng.standard_normal(n), 5000) * .05 * np.sin(np.pi * tt / dur)
    return out
def flutter(dur, rate=18):
    n = int(dur * SR); t = T(n); x = bp(rng.standard_normal(n), 600, 3500)
    return x * (0.4 + .6 * np.abs(np.sin(2 * np.pi * rate * t / 2))) * np.minimum(1, t / .2) * np.minimum(1, (dur - t) / .3) * .5
def psst():
    n = int(.45 * SR); t = T(n); x = bp(rng.standard_normal(n), 2500, 7000)
    e = np.where(t < .07, t / .07, 1) * np.exp(-np.maximum(0, t - .07) * 2.5); e[int(.06 * SR):int(.1 * SR)] *= .25
    return x * e * .8
def slide(dur=.35):
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 300, 2000) * np.sin(np.pi * t / dur) * .6 + thud(80, dur, .3)[:n]
def creak(dur=.8):
    n = int(dur * SR); t = T(n); f = 140 + 220 * t / dur
    x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * (0.5 + .5 * np.sin(2 * np.pi * 23 * t)); return lp(x, 1800) * np.minimum(1, t / .1) * .35
def ding(): return chime(2093, 1.2) * .9 + chime(2637, 1.2) * .4
def click(): n = int(.03 * SR); t = T(n); return hp(rng.standard_normal(n), 2500) * np.exp(-t * 300) + np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 200) * .5
def flash_zing():
    n = int(.6 * SR); t = T(n); f = 3000 + 4000 * t / .6; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 6) * .3
def poof():
    n = int(.7 * SR); t = T(n); return lp(rng.standard_normal(n), 1200) * np.exp(-t * 6) * 1.2 + np.pad(thud(70, .5, .5), (0, n - int(.5 * SR)))

def growl(dur=.7):
    n = int(dur * SR); t = T(n); x = lp(rng.standard_normal(n), 500) * (0.6 + .4 * np.sin(2 * np.pi * 28 * t)) + np.sin(2 * np.pi * np.cumsum(70 + 20 * np.sin(2 * np.pi * 3 * t)) / SR) * .5
    return x * np.minimum(1, t / .05) * np.minimum(1, (dur - t) / .2) * .8
def rustle(dur=.3):
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 1500, 6000) * (0.5 + .5 * np.abs(np.sin(2 * np.pi * 18 * t))) * np.sin(np.pi * t / dur) * .7
def buzzer(dur=.4):
    n = int(dur * SR); t = T(n); return lp(np.sign(np.sin(2 * np.pi * 140 * t)) + np.sign(np.sin(2 * np.pi * 147 * t)), 2500) * .25 * np.minimum(1, (dur - t) / .05)
def flap(n_=3, gap=.14):
    out = np.zeros(int((n_ * gap + .3) * SR))
    for i in range(n_): place_raw(out, lp(rng.standard_normal(int(.12 * SR)), 900) * np.sin(np.pi * T(int(.12 * SR)) / .12) * .9, i * gap)
    return out
def steps(t0, t1, gap=.1, f=130, g=.28):
    tt = t0; i = 0
    while tt < t1: place(sfx, thud(f + (i % 2) * 25, .07, g), tt); tt += gap; i += 1
def gong(f=180, dur=2.0):
    n = int(dur * SR); t = T(n); x = np.zeros(n)
    for r, a, d in [(1, 1, 1.2), (1.48, .6, 1.6), (2.1, .45, 2.2), (2.76, .3, 3), (3.9, .2, 4)]: x += a * np.sin(2 * np.pi * f * r * t * (1 + .002 * np.sin(2 * np.pi * 3 * t))) * np.exp(-t * d)
    return x * np.minimum(1, t / .004) * .45 + thud(60, dur, .4)[:n]
def potclang(f=900): return clang(f, .5) * .7
def rainloop(dur):
    n = int(dur * SR); t = T(n); x = bp(rng.standard_normal(n), 1200, 7000) * .25
    r2 = np.random.default_rng(5); 
    for k in range(int(dur * 30)): i = r2.integers(0, max(1, n - 400)); x[i:i + 400] += hp(r2.standard_normal(400), 3000) * np.exp(-np.arange(400) / 60) * .4
    return x * np.minimum(1, t / .4) * np.minimum(1, (dur - t) / .4)
def splash(): n = int(.5 * SR); t = T(n); return bp(rng.standard_normal(n), 400, 5000) * np.exp(-t * 7) + thud(55, .5, .6)[:n]
def snore(): n = int(1.0 * SR); t = T(n); return lp(rng.standard_normal(n), 400) * np.sin(np.pi * t) ** 2 * (0.6 + .4 * np.sin(2 * np.pi * 30 * t)) * .7
def swell_sfx(): n = int(.6 * SR); t = T(n); f = 200 + 600 * (t / .6) ** 2; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / .05) * np.exp(-np.maximum(0, t - .5) * 30) * .5
def neigh(dur=.9):
    n = int(dur * SR); t = T(n); k = t / dur
    f = 520 + 380 * np.sin(np.pi * np.clip(k * 1.3, 0, 1)) - 200 * k; f = f * (1 + .06 * np.sin(2 * np.pi * 24 * t))
    ph = np.cumsum(f) / SR; x = np.sin(2 * np.pi * ph) + .5 * np.sin(4 * np.pi * ph) + .25 * np.sin(6 * np.pi * ph)
    return lp(x, 3000) * np.minimum(1, t / .03) * np.minimum(1, (dur - t) / .2) * .4
def giggle(n_=5):
    out = np.zeros(int((n_ * .12 + .2) * SR))
    for i in range(n_): m = int(.09 * SR); tt = T(m); place_raw(out, np.sin(2 * np.pi * (700 - i * 30) * tt * (1 + .05 * np.sin(2 * np.pi * 30 * tt))) * np.sin(np.pi * tt / .09) * .4, i * .12)
    return out
def bells(t0, notes=(84, 88, 91, 96, 91, 88), gap=.16, g=.35):
    for i, m in enumerate(notes): place(sfx, chime(midi(m), 1.0) * .6, t0 + i * gap, g)
def plink(): n = int(.15 * SR); t = T(n); return np.sin(2 * np.pi * 2400 * (1 + 2 * t) * t) * np.exp(-t * 40) * .5

sfx = np.zeros(N)
for w in [2.7, 8.05, 15.4, 17.05, 22.45, 28.4]: place(sfx, whoosh(.36), w - .22, .35)
place(sfx, tweet(), .2, .3); place(sfx, tweet(), 12.0, .25); place(sfx, tweet(), 32.4, .25)
# A bow
place(sfx, pop(500), 1.0, .4); place(sfx, pop(650), 1.9, .35)
# B walk, whisper
steps(2.75, 5.25, .22, 160, .2)
place(sfx, psst(), 5.45, .35); place(sfx, psst(), 6.0, .3); place(sfx, pop(520), 5.45, .3)
# C card, ants
place(sfx, pop(480), 8.35, .4); place(sfx, whoosh(.3), 9.85, .3); place(sfx, pop(900), 10.25, .3); place(sfx, pop(950), 10.35, .3)
# D door creak, tiny steps, ruler, circle
place(sfx, creak(.5), 11.5, .5)
for i in range(4): place(sfx, tick() * .5, 12.1 + i * .16, .35)
place(sfx, pop(700), 13.4, .35); place(sfx, ding(), 15.1, .25)
# D2 cozy: a little kettle
place(sfx, chime(1046, .8) * .5, 15.6, .25)
# E rude, angry, zap
place(sfx, boing(380, .4), 17.3, .35); place(sfx, growl(.4) * .5, 18.1, .3)
place(sfx, buzzer(.3), 19.45, .35); place(sfx, shimmer(1.0, False), 19.45, .4); place(sfx, thud(70, .3, .5), 19.65)
# F kick, swell
place(sfx, thud(80, .25, .8), 20.7); place(sfx, swell_sfx(), 21.8, .6); place(sfx, boing(120, .6), 22.1, .4)
# G swell, censor
place(sfx, swell_sfx(), 23.95, .6); place(sfx, buzzer(.25), 24.0, .35); place(sfx, pop(800), 24.1, .35)
# H bottles crossed, door, healer
place(sfx, buzzer(.3), 25.25, .35); place(sfx, creak(.4), 26.65, .4); place(sfx, sparkle_sfx(), 27.0, .25)
# I wax drips, reading
for i in range(8): place(sfx, plink(), 29.4 + i * .22, .35)
place(sfx, shimmer(1.0), 31.25, .35)
# J sorry po
place(sfx, pop(500), 34.25, .35)
# K plate, door, nuno happy, heal sparkle
place(sfx, thud(120, .15, .3), 35.8); place(sfx, creak(.3), 36.15, .35); place(sfx, giggle(4), 36.45, .35); place(sfx, sparkle_sfx(), 36.75, .45); place(sfx, ding(), 36.9, .3)

# ---- whimsical comedic underscore (replaces jig) ----
music = np.zeros(N)
BEAT = 60 / 104
def pizz(m, dur=.45, g=1.0):
    k = ('pz', m, round(dur, 2))
    if k not in plk_cache:
        x = pluck(midi(m), dur); n = len(x); t = T(n)
        x = bp(x, 180, 3500) * np.exp(-t * 7) + bp(rng.standard_normal(n), 1500, 5000) * np.exp(-t * 300) * .15
        plk_cache[k] = x / (np.max(np.abs(x)) + 1e-9)
    return plk_cache[k] * g
def glock(m, dur=1.2, g=1.0):
    n = int(dur * SR); t = T(n); f = midi(m)
    x = (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 6) + .15 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 12))
    return x * np.exp(-t * 3.5) * np.minimum(1, t / .002) * .5 * g
def reed(m, dur=.22, g=1.0):
    n = int(dur * SR); t = T(n); f = midi(m); ph = (f * t) % 1
    x = lp(np.sign(np.sin(2 * np.pi * ph)) * .6 + (2 * ph - 1) * .4, 900)
    return x * np.minimum(1, t / .015) * np.exp(-t * 6) * np.minimum(1, (dur - t) / .03) * .5 * g
def strings(ms, dur, g=1.0):
    n = int(dur * SR); t = T(n); x = np.zeros(n)
    for m in ms:
        for d in (-.004, 0, .005):
            ph = np.cumsum(midi(m) * (1 + d) * (1 + .003 * np.sin(2 * np.pi * 5 * t))) / SR; x += 2 * (ph % 1) - 1
    x = lp(x / (len(ms) * 3), 1100); e = np.minimum(1, t / .5) * np.minimum(1, (dur - t) / .5)
    return x * e * g
# progressions (root, chord tones) in midi
DM = [(38, (62, 65, 69)), (43, (62, 67, 71)), (38, (62, 65, 69)), (45, (61, 64, 67))]   # Dm G Dm A7
DMAJ = [(38, (62, 66, 69)), (43, (62, 67, 71)), (45, (61, 64, 69)), (38, (62, 66, 69))]  # D G A D
motif = [(0, 74), (.5, 77), (1, 81), (2, 79), (2.5, 77), (3, 76)]  # glock line over 1 bar
def playful(t0, t1, prog, g=1.0, glock_on=True, stabs=True):
    t = t0; bar = 0
    while t < t1 - .05:
        root, ch = prog[bar % 4]
        place(music, pizz(root, .5, .9), t, g); place(music, pizz(root + 7, .5, .7), t + 2 * BEAT, g)
        if stabs:
            for bt in (1, 3): 
                for m in ch: place(music, pizz(m - 12, .3, .28), t + bt * BEAT, g)
        if glock_on and bar % 2 == 0:
            for (bt, m) in motif:
                mm = m if prog is DM else m + (1 if m % 12 in (5,) else 0)
                if t + bt * BEAT < t1: place(music, glock(mm, 1.0, .35), t + bt * BEAT, g)
        t += 4 * BEAT; bar += 1
def sneak(t0, t1, g=1.0):
    steps = [38, 38, 41, 40, 39, 38, 36, 37]
    t = t0; i = 0
    while t < t1 - .05:
        place(music, reed(steps[i % 8] + 12, .2, .8), t, g); place(music, pizz(steps[i % 8], .35, .6), t, g)
        t += BEAT * (1 if i % 2 == 0 else 1); i += 1

music = np.zeros(N)
playful(0, 8.0, DMAJ, .7, glock_on=False)
for (bt, m) in motif: place(music, glock(m, 1.0, .3), 5.45 + bt * BEAT * .5)
playful(8.05, 11.05, DM, .6, glock_on=False, stabs=False)
place(music, strings((50, 57, 62, 66), 4.3, .3), 11.1)
for k, m in enumerate([74, 78, 81, 86]): place(music, glock(m, 1.0, .25), 11.6 + k * .2)
playful(15.4, 17.0, DMAJ, .55, glock_on=False)
sneak(17.05, 20.35, .85)
playful(20.4, 24.6, DM, .75, glock_on=False)
place(music, strings((50, 56, 62), 3.7, .3), 24.65)
place(music, strings((50, 57, 62, 65), 3.8, .4), 28.4)
for k, m in enumerate([81, 77, 74, 69]): place(music, glock(m, 1.2, .22), 29.4 + k * .5)
playful(32.2, 36.6, DMAJ, .75)
place(music, strings((50, 57, 62, 66), 1.0, .45), 36.6)
for m in (50, 57, 62, 66): place(music, pizz(m - 12, .8, .5), 36.6); place(music, glock(m + 24, 1.3, .25), 36.6)
music = lp(music, 6000)

music = lp(music, 6000)

# ---------------- VO + mix ----------------
vo, vsr = sf.read('audio/vo.wav')
if vo.ndim > 1: vo = vo.mean(1)
vo = signal.resample_poly(vo, SR, vsr)
vo = hp(vo, 90)
# gentle compression
envv = np.abs(signal.hilbert(vo)); envv = lp(envv, 20)
gain = np.where(envv > .15, (.15 / np.maximum(envv, 1e-6)) ** .4, 1.0); vo = vo * gain
vo = vo / np.max(np.abs(vo)) * .9
VO = np.zeros(N); VO[:min(N, len(vo))] = vo[:N]
# duck music under VO
venv = lp(np.abs(VO), 6); vtrack = np.clip(venv / .05, 0, 1)
duck = 1 - .55 * vtrack
mixL = VO * 1.0 + music * .22 * duck + sfx * .7
mixR = mixL.copy()
out = np.stack([mixL, mixR], 1)
fade = np.ones(N); fl = int(.5 * SR); fade[-fl:] = np.linspace(1, 0, fl); out *= fade[:, None]
pk = np.max(np.abs(out)); out = out / pk * .89
sf.write('audio/mix.wav', out, SR)
print('done', out.shape, 'rms dB', 20 * np.log10(np.sqrt(np.mean(out ** 2))))

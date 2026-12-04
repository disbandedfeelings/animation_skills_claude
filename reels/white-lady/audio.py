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

sfx = np.zeros(N)
whips = [4.0, 10.05, 16.45, 20.45, 26.95, 33.9, 35.8]
for w in whips: place(sfx, whoosh(.36), w - .22, .35)
# night ambience under the street shots
for a, b in [(4.0, 10.05), (18.9, 20.45), (25.55, 33.9), (35.8, 41)]: place(sfx, crickets(b - a, int(a)), a, .5)
# A: typing, ding, the ghost pops out
r2 = np.random.default_rng(7); tt = .02
while tt < 2.2: place(sfx, click(), tt, .55 + r2.uniform(0, .25)); tt += r2.uniform(.05, .1)
place(sfx, ding(), 2.05, .35)
place(sfx, pop(520), 2.3, .5); place(sfx, sparkle_sfx(), 2.35, .35); place(sfx, boing(330, .35), 2.55, .25)
place(sfx, chime(1568, .6) * .5, 3.12, .25)
# B: sign drop + plate flip
place(sfx, whoosh(.3, False), 4.25, .3); place(sfx, clang(620, .7) * .6, 4.6, .45); place(sfx, thud(70, .3, .6), 4.6)
place(sfx, pop(700), 5.8, .35); place(sfx, clang(900, .4) * .3, 5.82, .25)
# C: taxi, ghost shimmer, screech, "!"
place(sfx, engine(2.9), 6.4, .45)
place(sfx, shimmer(1.4), 7.75, .45)
place(sfx, screech(.6), 8.5, .35); place(sfx, thud(60, .3, .5), 9.0)
place(sfx, pop(800), 9.2, .4)
# D: torch clicks, bubble pops
place(sfx, click(), 10.1, .5); place(sfx, pop(600), 10.35, .4); place(sfx, whoosh(.3, False), 12.0, .25); place(sfx, pop(750), 12.37, .4); place(sfx, click(), 12.2, .5)
# E: drawer, folder, moth, shrug
place(sfx, slide(.35), 14.15, .55); place(sfx, whoosh(.25), 15.2, .3); place(sfx, flutter(.9, 30), 15.3, .5)
place(sfx, boing(180, .45), 15.8, .4); place(sfx, pop(500), 15.82, .35); place(sfx, pop(650), 15.97, .35)
# F: banner, salute, dash
place(sfx, pop(450), 16.7, .45); place(sfx, thud(80, .25, .4), 16.72)
place(sfx, click(), 17.85, .45)
place(sfx, whoosh(.4), 18.45, .4)
for i in range(6): place(sfx, thud(150, .07, .3), 18.5 + i * .07)
# F2: footsteps + camera flash
for i in range(14): place(sfx, thud(130 + (i % 2) * 25, .07, .28), 18.92 + i * .1)
place(sfx, click(), 19.9, .7); place(sfx, flash_zing(), 19.9, .35)
# G: psst, flashback, idea, ghost
place(sfx, psst(), 22.4, .5); place(sfx, pop(500), 22.8, .35)
place(sfx, ding(), 24.0, .4); place(sfx, pop(560), 24.88, .45); place(sfx, sparkle_sfx(), 24.92, .3)
# H: stretch, snap, fall
place(sfx, creak(.75), 25.65, .5); place(sfx, clang(220, .4) * .4, 26.4, .5); place(sfx, thud(60, .35, .7), 26.42); place(sfx, boing(260, .5), 26.45, .4); place(sfx, pop(700), 26.55, .3)
# I1/I2: the tree, spirits
place(sfx, whoosh(.4), 27.7, .25); place(sfx, thud(38, 1.0, .9), 28.25); place(sfx, riser(1.2) * .5, 28.8, .25)
place(sfx, shimmer(1.6, False), 32.3, .5); place(sfx, heartbeat(), 32.6, .45); place(sfx, pop(800), 32.75, .3)
# J: bubble pops climbing
for i in range(4): place(sfx, pop(480 + i * 140), 33.95 + i * .38, .45)
# K: worry, poof
place(sfx, tick() * .5, 36.9, .4); place(sfx, poof(), 37.84, .6); place(sfx, sparkle_sfx(), 37.9, .35)
# L: paper flutter + wink
place(sfx, flutter(2.0, 14), 38.45, .5); place(sfx, sparkle_sfx(), 40.2, .35)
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
# hook: light playful
playful(0, 4.0, DM, .75, glock_on=False)
for (bt, m) in motif: place(music, glock(m, 1.0, .3), 2.3 + bt * BEAT * .5)
# night street: tiptoe reed + low pad
sneak(4.0, 10.0, .75); place(music, strings((50, 57, 62), 6.1, .3), 4.0)
# two versions + records room
playful(10.05, 16.4, DM, .6, glock_on=False, stabs=False); place(music, strings((50, 56, 62), 2.4, .25), 14.05)
# the fifties: brighter bustle
playful(16.45, 20.4, DM, .8, glock_on=True)
# the confession: sneaky, then the idea
sneak(20.45, 23.9, .8)
for k, m in enumerate([62, 65, 69, 72, 74, 77, 81]): place(music, glock(m, .9, .3 + k * .02), 24.0 + k * .2)
place(music, strings((50, 57, 62, 65), 1.6, .35), 24.0)
# stick: comic hits
for k, m in enumerate([50, 49, 48]): place(music, pizz(m, .4, .8), 25.6 + k * .25)
# the balete: mysterious pad, sparse pizz, eerie bells
place(music, strings((50, 57, 62, 65), 3.2, .35), 26.95); place(music, strings((50, 56, 62, 65), 3.9, .4), 30.1)
for k in range(9): place(music, pizz([38, 45, 44, 45][k % 4], .6, .55), 27.0 + k * BEAT * 1.5)
for k, m in enumerate([81, 80, 77, 74]): place(music, glock(m, 1.2, .3), 32.3 + k * .35)
# retelling: quick playful
playful(33.9, 35.75, DM, .75, glock_on=False)
# payoff: playful, resolves on a final sting
playful(35.8, 40.1, DM, .7, glock_on=True)
place(music, strings((50, 57, 62, 65), 1.4, .45), 40.1)
for m in (50, 57, 62, 65): place(music, pizz(m - 12, .8, .5), 40.15); place(music, glock(m + 24, 1.3, .25), 40.15)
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

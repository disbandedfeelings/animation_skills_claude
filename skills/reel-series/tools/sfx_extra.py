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

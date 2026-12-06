def rumble(dur, f0=38):
    n = int(dur * SR); t = T(n); x = lp(rng.standard_normal(n), 140) * 1.6 + np.sin(2 * np.pi * f0 * t) * 0.4 * (0.6 + 0.4 * np.sin(2 * np.pi * 3 * t))
    return x * np.minimum(1, t / 0.3) * np.minimum(1, (dur - t) / 0.6)
def boom(): n = int(2.4 * SR); t = T(n); return (lp(rng.standard_normal(n), 220) * 2.2 * np.exp(-t * 1.6) + np.sin(2 * np.pi * np.cumsum(55 * (1 + 2 * np.exp(-t * 6))) / SR) * np.exp(-t * 2.2) * 1.2)
def hiss(dur=0.6): n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 1800, 7000) * np.sin(np.pi * t / dur) * 0.6
def wind(dur): n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 250, 1200) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.35 * t) ** 2) * np.minimum(1, t / 0.5) * np.minimum(1, (dur - t) / 0.5)
def claps(n_=10):
    out = np.zeros(int((n_ * 0.11 + 0.3) * SR)); r2 = np.random.default_rng(3)
    for i in range(n_): m = int(0.05 * SR); place_raw(out, bp(r2.standard_normal(m), 900, 4000) * np.exp(-T(m) * 70) * 0.8, i * 0.11 + r2.uniform(0, 0.03))
    return out
def paddle(): n = int(0.35 * SR); t = T(n); return bp(rng.standard_normal(n), 300, 2500) * np.exp(-t * 9) * 0.6
cuts = [2.5, 10.5, 12.77, 14.83, 16.9, 21.9, 25.9, 28.33, 30.2, 33.77, 37.2, 42.6, 46.4, 49.2, 51.8, 56.0, 59.9]
for w in cuts: place(sfx, whoosh(.36), w - .22, .35)
# hook: eruption rumble, globe shimmer, thermometer drop
place(sfx, rumble(2.6), 0, .8); place(sfx, boom() * .5, 0.0, .5)
place(sfx, shimmer(1.2), 2.55, .3)
for i, m in enumerate([84, 81, 77, 74]): place(sfx, chime(midi(m), .5) * .5, 3.4 + i * .1, .35)
place(sfx, whoosh(.6), 5.0, .5); place(sfx, pop(700), 5.23, .3)
# calm village, zzz
place(sfx, tweet(), 5.6, .35); place(sfx, tweet(), 8.4, .3); place(sfx, snore(), 7.2, .4); place(sfx, snore(), 8.6, .35)
# steam, shaking, seismograph, evacuation
for k in range(6): place(sfx, hiss(.7), 11.55 + k * .5, .4)
place(sfx, rumble(3.0, 30) * .6, 13.9, .7)
for k in range(14): place(sfx, tick() * .5, 14.1 + k * .14, .3)
place(sfx, scribble(1.6), 13.0, .3)
steps(14.9, 16.85, .22, 150, .2)
# the eruption
place(sfx, boom(), 18.3, 1.0); place(sfx, rumble(3.6), 18.3, .8); place(sfx, riser(2.2) * .6, 18.6, .35)
place(sfx, whoosh(.8), 20.2, .25)
# typhoon, wet ash, roof
place(sfx, rainloop(4.0), 21.9, .45); place(sfx, wind(4.0), 21.9, .5)
place(sfx, creak(.6), 24.3, .5); place(sfx, thud(60, .5, 1.0), 24.95); place(sfx, clang(160, .4) * .3, 24.97, .5); place(sfx, poof() * .5, 25.0, .4)
# summit collapse
place(sfx, rumble(2.6, 28), 27.1, .9); place(sfx, boom() * .6, 27.15, .6)
for k in range(8): place(sfx, thud(90 + k * 7, .2, .25), 27.3 + k * .18)
place(sfx, ding(), 28.95, .3)
# camp cheers
place(sfx, claps(14), 31.4, .55); place(sfx, sparkle_sfx(), 31.5, .3)
# unluckily: plume rises
place(sfx, boing(160, .6), 33.8, .35); place(sfx, riser(3.0) * .6, 34.0, .3)
# stratosphere: wind, rain patter below
place(sfx, wind(5.4), 37.2, .4); place(sfx, rainloop(2.0) * .5, 40.6, .3)
# haze wraps the globe
place(sfx, shimmer(1.6), 43.0, .35); place(sfx, shimmer(1.6, False), 44.6, .3)
# beach: waves, rays hit the umbrella, globe bounces
place(sfx, waves(2.8), 46.4, .4); place(sfx, tweet(), 46.6, .2)
for k in range(4): place(sfx, pop(900 + k * 80), 47.3 + k * .2, .25)
for k in range(3): place(sfx, plink(), 50.2 + k * .4, .35)
# cooling
for i, m in enumerate([84, 81, 77, 74, 72]): place(sfx, chime(midi(m), .5) * .5, 54.3 + i * .1, .35)
place(sfx, pop(500), 54.75, .35)
# NASA chart, got it right
place(sfx, scribble(2.4), 56.3, .35); place(sfx, ding(), 59.44, .45); place(sfx, sparkle_sfx(), 59.5, .35)
# crater lake
place(sfx, waves(7.2), 59.9, .35)
for k in range(10): place(sfx, paddle(), 60.2 + k * .7, .35)
place(sfx, giggle(4), 61.0, .25)

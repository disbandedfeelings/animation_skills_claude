def rumble(dur, f0=38):
    n = int(dur * SR); t = T(n); x = lp(rng.standard_normal(n), 140) * 1.6 + np.sin(2 * np.pi * f0 * t) * 0.4
    return x * np.minimum(1, t / 0.3) * np.minimum(1, (dur - t) / 0.6)
def keys(t0, t1, out_g=.4):
    r2 = np.random.default_rng(11); tt = t0
    while tt < t1: place(sfx, click(), tt, out_g * (0.7 + 0.4 * r2.random())); tt += r2.uniform(0.06, 0.12)
cuts = [3.67, 5.6, 9.6, 13.0, 14.8, 15.4, 15.87, 16.83, 17.5, 18.87, 21.23, 22.83, 25.6, 29.33, 35.33, 43.67, 46.67, 52.17]
for w in cuts: place(sfx, whoosh(.36), w - .22, .35)
# hook: the eruption Claude built
place(sfx, rumble(3.6), 0, .7); place(sfx, thud(45, 1.2, 1.0), 0.0)
keys(3.7, 5.5, .35); place(sfx, pop(700), 5.6, .3)
# typing the prompt, send
keys(7.45, 9.3, .45); place(sfx, pop(900), 9.45, .45); place(sfx, whoosh(.3), 9.5, .25)
# script, facts, voice
place(sfx, pop(520), 10.0, .4); place(sfx, ding(), 11.2, .3)
for k in range(4): place(sfx, pop(700 + k * 90), 11.2 + k * .18, .25)
place(sfx, chime(midi(79), .5) * .5, 11.85, .3)
# montage: world pops
for tt in [13.3, 14.8, 15.4, 15.9]: place(sfx, pop(500 + tt * 10), tt, .35)
place(sfx, rainloop(0.8), 16.83, .4); place(sfx, whoosh(1.2), 17.5, .35)
# timeline + music
for k in range(10): place(sfx, tick() * .5, 18.9 + k * .12, .3)
for i, m in enumerate([74, 78, 81, 86]): place(sfx, chime(midi(m), .6) * .5, 20.1 + i * .15, .3)
# render
for k in range(10): place(sfx, tick() * .4, 21.4 + k * .11, .3)
place(sfx, ding(), 22.5, .45); place(sfx, sparkle_sfx(), 22.55, .35)
# card + ticks
place(sfx, pop(600), 30.2, .45); place(sfx, flutter(.5, 16), 31.6, .4)
for i, tt in enumerate([33.9, 34.3, 34.55, 34.8, 35.0]): place(sfx, pop(600 + i * 120), tt, .4)
# gallery stops
for i, tt in enumerate([36.2, 37.98, 39.26, 40.54, 41.58, 42.54]): place(sfx, pop(520 + i * 60), tt, .35); place(sfx, whoosh(.3), tt - .35, .2)
# board + CTA
place(sfx, ding(), 44.2, .35); place(sfx, pop(800), 45.5, .35)
place(sfx, ding(), 46.8, .5); place(sfx, sparkle_sfx(), 46.85, .45)
place(sfx, pop(700), 47.84, .5); place(sfx, chime(midi(84), .5) * .6, 47.9, .3)
place(sfx, pop(800), 48.4, .5); place(sfx, ding(), 48.45, .4)
for k in range(8): place(sfx, chime(midi(86 + (k % 4) * 2), .4) * .4, 49.0 + k * .25, .25)
place(sfx, shimmer(1.4), 50.6, .35)
# wink
place(sfx, giggle(4), 53.0, .35); place(sfx, sparkle_sfx(), 53.4, .3)

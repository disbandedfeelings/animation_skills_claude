for w in [3.15, 10.2, 15.05, 24.15, 33.9]: place(sfx, whoosh(.36), w - .22, .35)
place(sfx, waves(39), 0, .16)
for a, b in [(0, 3.15), (24.15, 27.3), (33.9, 39.6)]: place(sfx, crickets(b - a, int(a) + 3), a, .4)
# A pot hits + chomps
for h in [.35, .9, 2.1, 2.45]: place(sfx, potclang(900 + h * 100), h, .45)
for k in range(3): place(sfx, thud(60, .2, .4), .6 + k * .8)
# B Bathala, seven moons
place(sfx, shimmer(1.4), 3.3, .3); place(sfx, pop(450), 3.35, .4)
for i in range(7): place(sfx, chime(midi(74 + [0, 2, 4, 5, 7, 9, 11][i]), .6) * .6, 6.2 + i * .09, .35)
# C rises
place(sfx, splash(), 7.9, .6); place(sfx, riser(1.4) * .6, 7.9, .3); place(sfx, growl(.9), 9.4, .5)
# D swallows (gulps)
for e in [1.24, 1.8, 2.36, 2.6, 2.84, 3.0]: place(sfx, thud(90, .2, .7), 10.2 + e); place(sfx, pop(300), 10.2 + e, .35)
# E1/E2
place(sfx, heartbeat(), 13.4, .5); place(sfx, growl(.8), 14.0, .45)
for k in range(3): place(sfx, hp(rng.standard_normal(int(.5 * SR)), 2500) * np.exp(-T(int(.5 * SR)) * 4) * .3, 15.65 + k * .1, .4)
# F pots, drums, gongs, shouts
for h in [.85, 1.1]: place(sfx, potclang(950), 16.45 + h, .5)
for h in [1.72, 1.92]: place(sfx, thud(85, .35, .9), 16.45 + h); place(sfx, thud(140, .15, .4), 16.45 + h)
place(sfx, gong(170, 2.2), 16.45 + 2.35, .55)
for h in [3.1, 3.4, 3.7, 4.0]: place(sfx, potclang(1000 + h * 50), 16.45 + h, .35); place(sfx, thud(90, .2, .5), 16.45 + h)
place(sfx, pop(600), 19.5, .4)
# G startled, spit, sink
place(sfx, boing(400, .5), 21.05, .45); place(sfx, pop(900), 21.1, .4)
place(sfx, whoosh(.5), 22.4, .45); place(sfx, sparkle_sfx(), 22.6, .45); place(sfx, splash(), 23.7, .6)
# H cheers, "1"
place(sfx, ding(), 26.55, .35)
# I quill, J gongs + 1700s
place(sfx, scribble(1.2), 28.2, .35); place(sfx, pop(500), 27.4, .35); place(sfx, pop(560), 29.5, .35)
place(sfx, gong(160, 1.6), 32.2, .5); place(sfx, gong(200, 1.6), 33.0, .45); place(sfx, pop(500), 32.75, .35)
# K modern pot banging
for i in range(10): place(sfx, potclang(900 + (i % 3) * 120), 35.85 + i * .18, .3)
# L just in case
place(sfx, potclang(1050), 38.3, .55); place(sfx, splash() * .5, 39.3, .4); place(sfx, sparkle_sfx(), 38.9, .2)

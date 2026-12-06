for w in [4.65, 10.3, 15.2, 19.6, 26.4]: place(sfx, whoosh(.36), w - .22, .35)
for a, b in [(8.05, 19.6), (19.6, 26.4)]: place(sfx, crickets(b - a, int(a)), a, .4)
# A swoop, salt, yelp
place(sfx, flap(6, .2), 0.0, .5); place(sfx, whoosh(.6), .2, .35)
place(sfx, pop(500), 2.55, .4)
for i in range(8): place(sfx, hp(rng.standard_normal(int(.08 * SR)), 3000) * np.exp(-T(int(.08 * SR)) * 40) * .6, 2.85 + i * .12, .35)
place(sfx, boing(500, .5), 3.9, .45); place(sfx, pop(900), 3.92, .4)
# B market, glint
place(sfx, tweet(), 4.8, .3); place(sfx, chime(1568, .5) * .6, 7.65, .3)
# C split
place(sfx, poof() * .7, 9.0, .55); place(sfx, riser(1.0) * .6, 9.05, .3)
# D wings unfurl
place(sfx, flutter(.9, 10), 10.5, .6); place(sfx, whoosh(.5), 10.6, .4); place(sfx, flap(3, .3), 11.3, .5)
# E flies off, legs tap
place(sfx, flap(5, .15), 12.25, .5); place(sfx, whoosh(.8), 12.3, .3)
for i in range(6): place(sfx, tick() * .6, 13.85 + i * .26, .4)
place(sfx, pop(400), 14.4, .3)
# F dictionary
place(sfx, thud(70, .3, .5), 15.3); place(sfx, scribble(.4), 16.7, .45); place(sfx, pop(550), 16.9, .35); place(sfx, pop(650), 17.8, .35)
# G target lock
place(sfx, swell_sfx(), 18.6, .45); place(sfx, ding(), 18.95, .3)
# H flashlight, salt, garlic, ash
place(sfx, click(), 20.65, .6)
for i in range(10): place(sfx, hp(rng.standard_normal(int(.08 * SR)), 3000) * np.exp(-T(int(.08 * SR)) * 40) * .6, 22.6 + i * .12, .35)
for i in range(3): place(sfx, thud(150, .12, .4), 23.25 + i * .07)
place(sfx, poof() * .5, 23.8, .45)
for tt in [22.6, 23.1, 23.8]: place(sfx, pop(600), tt, .3)
# I zaps
for z in [25.15, 25.75]: place(sfx, buzzer(.25), z, .45); place(sfx, sparkle_sfx(), z, .25); place(sfx, thud(70, .2, .5), z)
# J dawn race, poof
place(sfx, tweet(), 27.5, .3)
for i in range(18): place(sfx, tick() * .5, 26.6 + i * .2, .3)
place(sfx, flap(10, .1), 27.0, .4); place(sfx, poof(), 30.15, .55); place(sfx, sparkle_sfx(), 30.2, .45)
# K cross outs, hero
place(sfx, buzzer(.3), 31.2, .4); place(sfx, buzzer(.3), 32.3, .4); place(sfx, shimmer(1.4), 33.25, .45); place(sfx, ding(), 33.4, .35)
# L chef
for i in range(10): place(sfx, hp(rng.standard_normal(int(.08 * SR)), 3000) * np.exp(-T(int(.08 * SR)) * 40) * .6, 36.75 + i * .12, .3)
place(sfx, pop(500), 35.35, .35); place(sfx, sparkle_sfx(), 37.5, .35)

for w in [3.75, 9.2, 15.85, 26.1, 29.9, 35.55]: place(sfx, whoosh(.36), w - .22, .35)
for a, b in [(12.0, 15.85), (15.85, 23.05)]: place(sfx, crickets(b - a, int(a)), a, .5)
# A briefcase
place(sfx, click(), 2.2, .6); place(sfx, click(), 2.27, .6); place(sfx, whoosh(.3), 2.25, .3)
place(sfx, growl(.8), 2.38, .55); place(sfx, thud(60, .3, .6), 2.4); place(sfx, boing(240, .4), 2.5, .25)
# B1 march + pennant
steps(3.85, 7.0, .33, 110, .3); place(sfx, pop(450), 4.3, .45)
# B2 bushes
for k in [7.3, 7.45, 7.6]: place(sfx, rustle(.3), k, .5)
for k in [8.6, 8.7, 8.8]: place(sfx, pop(380), k, .25)
# C1
place(sfx, pop(600), 10.45, .4); place(sfx, scribble(.4), 10.8, .45)
# C2 aswang
place(sfx, shimmer(1.2, False), 12.9, .35); place(sfx, growl(.6), 13.1, .45); place(sfx, heartbeat(), 12.75, .4)
for k in [14.6, 15.0, 15.4]: place(sfx, poof() * .5, k, .5)
place(sfx, flap(3), 15.0, .5)
# D rumors
place(sfx, psst(), 16.45, .5)
for i in range(4): place(sfx, pop(500 + i * 80), 16.65 + i * .45, .3)
place(sfx, boing(300, .4), 18.85, .35)
# E1 patrol, grab
steps(19.65, 21.9, .32, 120, .2)
place(sfx, whoosh(.3), 21.85, .5); place(sfx, rustle(.5), 21.9, .7); place(sfx, pop(800), 22.25, .4); place(sfx, pop(900), 22.32, .35)
# E2 morning, photo
place(sfx, tweet(), 23.15, .35); place(sfx, pop(500), 24.9, .45); place(sfx, click(), 24.95, .5); place(sfx, scribble(.35), 25.35, .45)
# F1 book, F2 flee
place(sfx, thud(70, .35, .7), 26.3); place(sfx, sparkle_sfx(), 26.35, .2)
steps(27.95, 29.85, .07, 140, .22); place(sfx, whoosh(.5), 28.0, .3)
# G1 doubt, G2 cards
place(sfx, boing(160, .5), 31.1, .35); place(sfx, pop(650), 31.2, .35)
for i in range(3): place(sfx, pop(500 + i * 120), 32.45 + i * .3, .4)
place(sfx, scribble(.2), 33.2, .45); place(sfx, scribble(.2), 33.5, .45); place(sfx, buzzer(.4), 34.85, .5)
# H tank
place(sfx, engine(1.6, 40), 35.6, .5); place(sfx, whoosh(.3), 37.15, .3); place(sfx, growl(.7), 37.3, .45); place(sfx, pop(700), 38.15, .4); place(sfx, ding(), 38.4, .25)

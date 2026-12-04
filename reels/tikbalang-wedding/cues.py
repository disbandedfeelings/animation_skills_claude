for w in [3.45, 9.0, 16.95, 23.65, 24.8, 33.2, 35.05]: place(sfx, whoosh(.36), w - .22, .35)
place(sfx, rainloop(9.0), 0, .35); place(sfx, rainloop(11.8), 27.95, .25)
# A bells
bells(2.9); place(sfx, sparkle_sfx(), 3.0, .3)
# B drops on the palm, ?
for k in [4.1, 4.4, 4.75]: place(sfx, plink(), k, .45)
place(sfx, pop(650), 5.45, .4)
# C bubble, ring
place(sfx, pop(520), 7.55, .4); place(sfx, ding(), 8.55, .35)
# D hooves, neigh
for i in range(4): place(sfx, thud(70, .25, .6), 9.05 + i * .3); place(sfx, click(), 9.05 + i * .3, .3)
place(sfx, neigh(1.0), 12.05, .55); place(sfx, pop(600), 12.15, .3)
# E squat
place(sfx, creak(.5), 14.4, .45); place(sfx, boing(150, .5), 14.75, .35); place(sfx, scribble(.4), 15.0, .4); place(sfx, pop(700), 15.5, .35)
# F1 map + giggle
for i in range(22): place(sfx, tick() * .4, 17.0 + i * .14, .3)
place(sfx, giggle(6), 17.45, .5)
# F2 walk off, come back
steps(20.3, 21.8, .2, 150, .22); steps(21.8, 22.8, .2, 150, .22)
place(sfx, boing(240, .4), 22.8, .35); place(sfx, tweet(), 22.9, .45); place(sfx, giggle(4), 23.0, .45)
# G idea
place(sfx, ding(), 23.95, .4)
# H shirt flip, spell break, facepalm
place(sfx, flutter(.7, 22), 25.25, .6); place(sfx, whoosh(.3), 25.3, .3)
place(sfx, shimmer(1.2), 27.5, .5); place(sfx, sparkle_sfx(), 27.55, .4); place(sfx, thud(80, .2, .4), 27.75); place(sfx, boing(130, .4), 27.8, .3)
# I other grooms
place(sfx, pop(560), 29.9, .4); place(sfx, pop(700), 30.05, .4)
# J Japan
place(sfx, pop(500), 30.65, .45); place(sfx, sparkle_sfx(), 32.25, .25)
# K Korea
place(sfx, pop(520), 33.35, .45); place(sfx, growl(.35), 33.5, .3); place(sfx, sparkle_sfx(), 34.3, .3)
# L globe
place(sfx, shimmer(1.4), 36.05, .45)
for i in range(3): place(sfx, pop(500 + i * 150), 36.65 + i * .2, .4)
bells(38.6, (84, 88, 91, 96), .14, .4); place(sfx, pop(800), 38.62, .4)

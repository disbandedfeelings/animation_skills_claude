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

# mkaudio.py <reel dir>: audio.py = base with shared SFX helpers, cues.py and music.py spliced in
import sys
SP = 'C:/Users/eunso/Documents/roblox_niche/reels/_tools'
d = sys.argv[1]
base = open(f'{SP}/audio_base.py', encoding='utf-8').read()
cues = open(f'{SP}/sfx_extra.py', encoding='utf-8').read() + '\nsfx = np.zeros(N)\n' + open(f'{d}/cues.py', encoding='utf-8').read()
music = open(f'{d}/music.py', encoding='utf-8').read()
open(f'{d}/audio.py', 'w', encoding='utf-8').write(base.replace('#@@CUES@@', cues).replace('#@@MUSIC@@', music))

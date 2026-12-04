# mkaudio.py <reel dir>: writes <reel>/audio.py = audio_base.py + sfx_extra.py + <reel>/cues.py + <reel>/music.py
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
d = sys.argv[1]
base = open(os.path.join(HERE, "audio_base.py"), encoding="utf-8").read()
cues = open(os.path.join(HERE, "sfx_extra.py"), encoding="utf-8").read() + "
sfx = np.zeros(N)
" + open(os.path.join(d, "cues.py"), encoding="utf-8").read()
music = open(os.path.join(d, "music.py"), encoding="utf-8").read()
open(os.path.join(d, "audio.py"), "w", encoding="utf-8").write(base.replace("#@@CUES@@", cues).replace("#@@MUSIC@@", music))
print("wrote", os.path.join(d, "audio.py"))

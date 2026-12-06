---
name: kinetic-type
description: Makes a kinetic typography animation for a reel. Big bold words slam in one at a time on a hard beat — scale punches, colour inversions, a final phrase that shakes the frame. Pure typography, no 3D, maximum impact per word. Use when the user runs /kinetic-type or asks for a kinetic typography, bold text, word-animation, hype-reel or "words on screen" animation.
---

# /kinetic-type

```
┌──────────────────────┐
│                      │
│      STOP.           │  word slams in, screen inverts
│      WAIT.           │  next word, harder
│   for the part       │  phrase builds
│      nobody.         │  final word shakes the frame
│                      │
└──────────────────────┘
```

## First use
```bash
SKILL_DIR="<base directory of this skill>"
KIT=$(python3 -c 'import os,sys;print(os.path.realpath(os.path.join(sys.argv[1],"..","..","kit")))' "$SKILL_DIR")
[ -s "$KIT/vendor/gsap.min.js" ] || bash "$KIT/setup.sh"
```
Needs ffmpeg and Node. No three.js needed — pure DOM/CSS.

## Steps
1. **Words.** Give it 3–5 words or a short phrase; the spec's `words` array drives the sequence.
2. **Spec.** `{"words": ["wait.", "for", "it."], "bg": "#111", "fg": "#fff"}`
3. **Build.** `python3 "$SKILL_DIR/build.py" <spec.json>` (~1 min — no WebGL). `--snap 2.5` for a word mid-slam.
4. **Check** the sheet: each word lands inside the safe frame, inversions readable.
5. **Hand over** the mp4 path.

## Spec
- **`words`**: 2–6 strings; each gets ~1.1 s on screen, last one holds.
- **`bg`/`fg`**: hex colours (default near-black bg, off-white text). Every other word inverts them.
- **`hold`**, **`out`**, **`template`**: standard.

## How it works
`template.html` is DOM-only: one absolutely-positioned word element whose
text, scale, rotation and colours are pure functions of t. Each word enters
with a hard scale-punch (overshoot ease), holds with a subtle jitter, and
the final word triggers a decaying frame shake via a CSS transform on the
root. Beat grid is fixed at ~0.55 s — change `BEAT` in the template to retime.

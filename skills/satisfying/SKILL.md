---
name: satisfying
description: Makes a satisfying ASMR-style animation for a reel. A big matte cube of kinetic sand sits on a plinth while a hydraulic press descends in dead silence, squashes it flat with a particle burst and a screen shake, holds, then the sand slowly reinflates. Three pastel colours cycle. No faces, no words in the scene — just texture, timing and physics. Use when the user runs /satisfying or asks for a satisfying, ASMR, kinetic sand, hydraulic press or "oddly satisfying" animation.
---

# /satisfying

```
┌──────────────────────┐
│        ▔▔▔▔           │  press head, descending slow
│      ┌──────┐        │  matte pastel cube on a plinth
│      │▓▓▓▓▓▓│        │  (the good kind of silence)
│      └──────┘        │
│   ▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬   │  studio sweep, soft shadow
│   "one more."        │  quiet caption
└──────────────────────┘
```

## First use
```bash
SKILL_DIR="<base directory of this skill>"
KIT=$(python3 -c 'import os,sys;print(os.path.realpath(os.path.join(sys.argv[1],"..","..","kit")))' "$SKILL_DIR")
[ -s "$KIT/vendor/gsap.min.js" ] && [ -d "$KIT/node_modules/three" ] || bash "$KIT/setup.sh"
```
Needs ffmpeg and Node.

## Steps
1. **Words.** Optional quiet captions ("one more." / "it never gets old."). Can be omitted.
2. **Spec.** Write `<name>.satisfying.json`: `{"lines": ["one more.", "it never gets old."]}` — or `{"lines": []}` for no captions.
3. **Build.** `python3 "$SKILL_DIR/build.py" <spec.json>` (~1.5 min). `--snap 3.1` for the money shot.
4. **Check** the sheet: the slam lands at ~3.0 s and the cube reinflates by ~5.4 s.
5. **Hand over** the mp4 path.

## Spec
- **`lines`**: 0–2 short lines (lowercase, quiet tone). Shown late in the reel.
- **`hold`**, **`out`**, **`template`**: standard.

## How it works
`template.html` is one deterministic `renderAt(t)`: press position is a slow
ease-in curve, cube squash is `1/sqrt(scale)` volume-preserving, the slam at
t=3.0 triggers a burst of ~140 instanced grit particles plus a decaying
camera shake. The cube's colour lerps through three pastel stops across the
reel so loops feel fresh.

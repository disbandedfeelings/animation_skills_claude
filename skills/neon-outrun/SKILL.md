---
name: neon-outrun
description: Makes a synthwave/outrun animation for a reel. A perspective neon grid rushes toward the viewer under a striped setting sun, palm silhouettes on both sides, twinkling stars, scanlines and a final speed surge. Deep magenta/cyan palette, pure vibe. Use when the user runs /neon-outrun or asks for a synthwave, outrun, retrowave, vaporwave, neon grid, 80s sunset or "drive into the sunset" animation.
---

# /neon-outrun

```
┌──────────────────────┐
│  ✦    ✦      ✦       │  starfield
│      ▓▓▓▓▓▓           │  striped synthwave sun
│   🌴        🌴       │  palm silhouettes
│ ╱╱╱╱╱╱╱╱╱╱╱╱╱╱╱╱╱╱   │  neon grid rushing at you
│ "outrun."            │  chrome caption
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
1. **Words.** Two captions ("chasing the neon sunset" / "outrun."). Chrome/synthwave tone.
2. **Spec.** `{"lines": ["chasing the neon sunset", "outrun."]}`
3. **Build.** `python3 "$SKILL_DIR/build.py" <spec.json>` (~1.5 min). `--snap 5.6` for the surge.
4. **Check** the sheet: sun stripes read, grid converges to center, palms framed.
5. **Hand over** the mp4 path.

## Spec
- **`lines`**: 1–2 short lines. **`hold`**, **`out`**, **`template`**: standard.

## How it works
`template.html` scrolls a canvas-drawn neon grid texture for the road,
draws the striped sun and palm silhouettes as canvas textures on planes,
scatters a THREE.Points starfield, and overlays a CSS scanline layer. Grid
speed is a pure function of t with two ease pulses and a final surge that
ends in a white flash.

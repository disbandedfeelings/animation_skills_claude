---
name: obby
description: Makes a Roblox-style obby animation for a reel. A blocky noob avatar sprints across floating pastel platforms, jumps a deadly gap, nearly slips, sticks the landing and a confetti burst goes off. Classic yellow-head/blue-torso/green-legs character, chunky voxel world, bouncy squash-and-stretch, bold captions. Use when the user runs /obby or asks for a Roblox obby, parkour, or "every jump is a coin flip" animation.
---

# /obby

```
┌──────────────────────┐
│      ⛅    ⛅          │  pastel sky, floating voxel platforms
│  ▄▄▄▄▄▄   ▄▄▄▄▄▄      │
│  ██████   ██████  🎉  │  noob avatar mid-leap over the gap
│  ██████░░░██████      │  (the gap is where dreams go)
│  ▀▀▀▀▀▀   ▀▀▀▀▀▀      │
│  "gg."               │  bold caption, lower third
└──────────────────────┘
```

## First use
This skill's folder is the "Base directory" Claude Code shows when it loads it.
```bash
SKILL_DIR="<base directory of this skill>"
KIT=$(python3 -c 'import os,sys;print(os.path.realpath(os.path.join(sys.argv[1],"..","..","kit")))' "$SKILL_DIR")
[ -s "$KIT/vendor/gsap.min.js" ] && [ -d "$KIT/node_modules/three" ] || bash "$KIT/setup.sh"
```
Needs ffmpeg and Node.

## Steps
1. **Words.** Two captions: the setup and the payoff ("every jump is a coin flip" / "gg."). Lowercase punchy.
2. **Spec.** Write `<name>.obby.json` (below).
3. **Build.** Run `python3 "$SKILL_DIR/build.py" <spec.json>`. ~1.5 min (headless Chrome WebGL). `--snap 3.0` for a quick PNG.
4. **Check** the sheet: avatar stays inside the red safe-area frame, landing reads clearly.
5. **Hand over** the mp4 path.

## Spec
```json
{"lines": ["every jump is a coin flip", "gg."]}
```
- **`lines`**: 1 or 2 short lines. Line one shows 0.4–3.2 s, line two from 4.6 s.
- **`hold`** (optional): extra seconds at the end. **`out`** (optional): output path.
- **`template`** (optional): path to a customised copy of `template.html`.

## How it works
`template.html` builds the whole scene once (platforms, avatar rig, confetti
pool) and `renderAt(t)` is a pure function of time — deterministic, so
snapshots and seeks always match. The avatar is ~10 boxes with procedural
run-cycle leg/arm swing, jump arcs with squash on landing, and a wobble when
it nearly slips. Camera dollies alongside with a subtle handheld drift.

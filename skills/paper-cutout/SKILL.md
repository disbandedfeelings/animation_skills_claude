---
name: paper-cutout
description: Makes a paper-cutout diorama animation for a reel. Layered pastel paper shapes — sky, sun, drifting clouds, rolling hills, a tree that grows from a falling seed — with handcrafted drop shadows, gentle parallax and a blooming finish. Calm, tactile, storybook. Use when the user runs /paper-cutout or asks for a paper cutout, paper diorama, stop-motion paper, collage or storybook animation.
---

# /paper-cutout

```
┌──────────────────────┐
│   ☀  ☁    ☁           │  flat paper sun + clouds, slight tilt
│  ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒   │  layered hills (each casts a paper shadow)
│      🌱→🌳            │  seed falls, sprout grows, tree blooms
│  "small things."      │  quiet caption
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
1. **Words.** Two quiet captions ("it started as a seed." / "small things.").
2. **Spec.** `{"lines": ["it started as a seed.", "small things."]}`
3. **Build.** `python3 "$SKILL_DIR/build.py" <spec.json>` (~1.5 min). `--snap 4.6` for the bloom.
4. **Check** the sheet: layers read as paper (shadows visible), nothing clipped.
5. **Hand over** the mp4 path.

## Spec
- **`lines`**: 1–2 short lines. **`hold`**, **`out`**, **`template`**: standard.

## How it works
`template.html` builds every element as flat THREE planes at staggered z
depths for parallax. Each piece is a `[shadow copy + art copy]` pair — the
shadow is the same shape in dark paper, offset down-right, which is what
makes it read as cut paper rather than flat vector. The story is a pure
time function: layers drop in, seed falls, growth uses elastic eases, and a
petal burst fires at bloom time.

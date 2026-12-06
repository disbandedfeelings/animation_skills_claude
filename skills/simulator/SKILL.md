---
name: simulator
description: Makes a Roblox-style simulator animation for a reel. A giant button on a neon stage gets tapped over and over, "+points" numbers burst upward, the score counter spins into the thousands, milestone popups hit (x10!, MAX!) and the button goes rainbow at max speed. Hypnotic, loud, extremely tappable. Use when the user runs /simulator or asks for a Roblox simulator, clicker, "tap to win", or points-counter animation.
---

# /simulator

```
┌──────────────────────┐
│      SCORE 12,480    │  big rolling counter, top
│                      │
│      ┌────────┐      │  giant red button, pulsing
│      │  TAP!  │ +50  │  numbers pop off each tap
│      └────────┘      │
│   ▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬   │  neon grid floor
│      x10!  MAX!      │  milestone popups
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
1. **Words.** Optional captions ("one more tap." / "okay now we're talking.").
2. **Spec.** `{"lines": ["one more tap.", "okay now we're talking."]}`
3. **Build.** `python3 "$SKILL_DIR/build.py" <spec.json>` (~1.5 min). `--snap 4.9` for MAX.
4. **Check** the sheet: score readable, popups inside safe frame.
5. **Hand over** the mp4 path.

## Spec
- **`lines`**: 0–2 short lines. **`hold`**, **`out`**, **`template`**: standard.

## How it works
`template.html` runs a deterministic tap scheduler: tap times follow an
accelerating curve, each tap squashes the button, spawns a pooled "+N" DOM
popup and adds to the score. Score milestones (100 / 1k / 10k) trigger
popup banners and a confetti burst; past 10k the button cycles hue and the
floor grid pulses. Pure function of t — seeks are exact.

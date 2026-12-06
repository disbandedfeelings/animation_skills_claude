---
name: tycoon
description: Makes a Roblox-style idle tycoon animation for a reel. A dispenser machine spits cash bills onto a conveyor that feeds a register, the dollar counter spins up, an x2 UPGRADE button slams in, bills turn gold and the machine goes brrr. Bright toy-like factory floor, chunky props, satisfying counting. Use when the user runs /tycoon or asks for a Roblox tycoon, idle game, money counter or "brrr" animation.
---

# /tycoon

```
┌──────────────────────┐
│  [MACHINE]→→→→→→→ $  │  dispenser spits bills, register counts
│        $$$ 1,337     │  big rolling counter, top right
│   ┌──────────┐       │
│   │ x2 UPG!  │       │  upgrade button slams in at ~3 s
│   └──────────┘       │
│  ▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬   │  checkered factory floor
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
1. **Words.** Two captions ("the machine never sleeps" / "brrr.").
2. **Spec.** `{"lines": ["the machine never sleeps", "brrr."]}`
3. **Build.** `python3 "$SKILL_DIR/build.py" <spec.json>` (~1.5 min). `--snap 3.6` for the upgrade moment.
4. **Check** the sheet: counter is readable, upgrade button inside the safe frame.
5. **Hand over** the mp4 path.

## Spec
- **`lines`**: 1–2 short lines. **`hold`**, **`out`**, **`template`**: standard.

## How it works
`template.html` keeps a deterministic bill schedule: each bill is spawned at
a fixed time, follows a ballistic arc onto the register, and increments the
DOM counter. At t=3.2 the upgrade button drops in with a squash, the bill
spawn rate doubles and bill colour flips green→gold. Everything is a pure
function of t, so seeks/snapshots are exact.

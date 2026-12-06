# Changelog

## Unreleased

### Added — reel skills (7 new styles)

- `obby` — Roblox obby runner: blocky noob avatar sprints floating platforms,
  jumps gaps, near-slip wobble, confetti landing
- `satisfying` — ASMR kinetic-sand press: slow descent, slam, particle
  burst, volume-preserving reinflate, pastel colour cycle
- `tycoon` — idle tycoon: bill-spitting machine, rolling cash counter,
  x2 upgrade drop-in, green→gold bills
- `simulator` — tap-for-points simulator: accelerating taps, flying +N
  popups, milestone banners, MAX rainbow mode
- `paper-cutout` — layered paper diorama: seed→sprout→tree story, paper
  drop-shadows, parallax, petal bloom
- `neon-outrun` — synthwave drive: scrolling neon grid, striped sun,
  palm silhouettes, starfield, scanlines, speed surge + flash
- `kinetic-type` — DOM-only kinetic typography: word slams, fg/bg
  inversions, final-word frame shake (no three.js needed)

All new reel skills render through the shared `kit/` runtime
(`kit/anim.py` + HyperFrames), ship `example.spec.json` files, and keep
`renderAt(t)` deterministic so `--snap` screenshots match full renders.

### Fixed

- Added the missing `kit/` runtime — `minecraft`/`low-poly` `build.py`
  resolve `kit/` at repo root but it was never committed, so those skills
  could not render. `kit/` is now tracked (anim.py, fonts, setup.sh).

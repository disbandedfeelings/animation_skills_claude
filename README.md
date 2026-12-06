# roblox_niche — agent skills for animated video & Roblox

**64 Claude Code skills for animated shorts, Blender and Roblox, curated, upgraded and extended by [disbandedfeelings](https://github.com/disbandedfeelings).**

Each skill is a folder that Claude Code loads when your request matches it. Inside is a playbook plus the scripts, templates and assets it needs to do real work: write a script, fact-check it, voice it, build the scenes in code, time every caption, synthesize the sound and render the MP4.

![stick-figure: six reels from a Filipino mythology series](docs/stick-figure-series.jpg)

Everything here was built and battle-tested on a Windows machine driving Blender 5.3, Roblox Studio, and a three.js/HyperFrames rendering pipeline (`kit/`).

⭐ **Star the repo** if it helps you. More skills are on the way.

---

## What's new here (by disbandedfeelings)

| | |
|---|---|
| `reel-series` **(new)** | Make a themed batch of stick-figure reels in one go: a shared shot header, a sound splicer, contact sheets, a Windows-safe parallel build and a complete example reel. Proven on a 6-reel Filipino mythology series. |
| `skill-promo` **(new)** | A 45-60 s promo for a repo or skill pack in the inked 3D cartoon style, ending on the repo link with Star / Follow / Subscribe that light up on cue. |
| `skill-creator` **(rewritten)** | Turn a workflow into a skill: capture, lay out, write, prove, ship. |
| `cartoon-3d-short` **(upgraded)** | Captions and labels, storm and space lighting, new hats, a reusable character core, a fix for black frames in Remotion, the exact 2K scale, and **two complete rendered starter templates** (`pinatubo`, `promo`). |
| `stick-figure` **(upgraded)** | A bigger rig (horse heads, long legs, split bodies, beards, veils, hats), two new prop libraries, a Windows-safe build, and pronunciation and caption fixes. |
| `obby`, `satisfying`, `tycoon`, `simulator`, `paper-cutout`, `neon-outrun`, `kinetic-type` **(new)** | Seven new reel styles: Roblox parkour, ASMR press, idle tycoon, tap-for-points, paper diorama, synthwave drive, kinetic typography. All deterministic — `--snap` matches full renders. |

## Repo layout

```
repo/
├── kit/                shared render runtime (anim.py, fonts, setup.sh) — run once
├── skills/
│   ├── blender-*/      28 Blender skills (see below)
│   ├── roblox-*/       13 Roblox game-dev skills
│   ├── <reel skills>/  ~20 motion-graphics skills for animated shorts
│   └── reel-series, skill-promo, skill-creator   workflow & utility skills
└── nocodehack-engine/, reels/, ideas/   local-only (gitignored)
```

## The reel skills

Every one makes a complete vertical (9:16) short: story, scenes in code (three.js / Remotion / Blender), captions, sound and the final MP4.

**`stick-figure` + `reel-series`**: cartoon "what if" explainers, shown above as a series.

**`cartoon-3d-short`**: flat cartoon characters in an inked 3D world. *The Volcano That Cooled the World*, about Mount Pinatubo in 1991:

![cartoon-3d-short: frames from the Mount Pinatubo short](docs/cartoon-3d-short-pinatubo.jpg)

**`zach-d-films`, `stick-figure`, `minimalistic-graphics`, `map-route`, `breakdown`, `graph`**

![one frame from each of six reel skills](docs/reel-skills.jpg)

**`low-poly`, `minecraft`, `zach-3d-films`, `kurzgesagt`, `dan-koe`**

![one frame from each of five reel styles](docs/reel-styles.jpg)

<sub>The last two images are sample renders from the original claude-animation-skills project (MIT).</sub>

Also: `lowpoly-lyric-video` (blocky low-poly lyric and story videos with karaoke captions) and `skill-promo`.

## The Blender suite (`blender-*`)

End-to-end 3D asset production for game engines. `blender-core` is the foundation — it teaches the agent how to drive `bpy` (via MCP for live sessions or headless CLI), Blender 5.x API changes, context overrides, and verification — and routes to the specialized skills:

| Skill | What it does |
|---|---|
| `blender-core` | Foundation: run bpy via MCP or headless, API changes, verification |
| `blender-scene-setup` | Scene audit: units, collections, naming, origins, libraries |
| `blender-hardsurface-modeling` | Weapons, vehicles, props — modifier stacks, booleans, normals |
| `blender-sculpting` | Organic modeling: voxel remesh, dyntopo, multires, masks |
| `blender-retopology-uv` | Retopo, unwraps, seams, texel density, lightmap UVs |
| `blender-pbr-materials` | Principled BSDF, color spaces, texture sets, ORM packing |
| `blender-texturing` / `blender-texture-baking` | Wear/dirt/rust layers, decals, trim sheets; baking normal/AO/curvature maps |
| `blender-character-rigging` | Rigify metarigs, bone naming, IK/FK, skinning, engine skeletons (incl. Roblox R15) |
| `blender-clothing` | Garments: ease, thickness, cloth-sim draping, poke-through checks |
| `blender-facial-shapekeys` | ARKit 52 blendshapes, visemes, lip-sync, corrective shapes |
| `blender-hair-grooming` | Hair curves, guides, clumps, game hair cards, groom export |
| `blender-animation` | Slotted/layered actions, keyframing, NLA, mocap/BVH/Mixamo retargeting |
| `blender-export-pipelines` | Verified export presets: Roblox, Unity, Unreal, Godot/web, USD |
| `blender-game-optimization` | Triangle/bone budgets, LODs, draw calls, collision proxies |
| `blender-environment-kits` | Terrain, biomes, scatter, modular kits, level metrics |
| `blender-lighting-lookdev` | Studio 3-point, HDRI, product lighting, cameras, DOF |
| `blender-time-of-day` / `blender-weather-fx` | Sky/sun presets, moods, fog; rain, snow, dust, storms, lightning |
| `blender-stylized-npr` | Toon/cel shading, outlines, anime faces, Grease Pencil |
| `blender-rendering` | Cycles/EEVEE presets, GPU setup, denoising, color management |
| `blender-simulation` | Rigid bodies, cloth, fluids, hair dynamics, node-based sim |
| `blender-geometry-nodes` | Procedural assets, scattering, simulation zones, node tools |
| `blender-asset-qa` | **Mandatory review gate** — z-fighting, normals, UVs, renders review sheets |
| `blender-video-editing` | Video Sequencer edits, titles, fades, motion tracking |
| `blender-pipeline-automation` | Headless batch jobs, format conversion, render farms, CI |
| `blender-addon-development` | Write Blender 5.x extensions (operators, panels, packaging) |
| `blender-workflow-recipes` | End-to-end playbooks chaining the above with QA gates |

## The Roblox suite (`roblox-*`)

Game creation for Roblox, from code to published assets. Most of these come from **SyphoDev Roblox Skills** ([SyphoDev on YouTube](https://www.youtube.com/results?search_query=SyphoDev), [source](https://github.com/SyphoDev-yt/roblox-ai-skills)): free to share with that credit, **not for sale**. `roblox-engine` is by [NoCodeHack](https://www.youtube.com/@nocodehack) (Apache 2.0).

| Skill | What it does |
|---|---|
| `roblox-code` | Server-authoritative Luau, Knit services, Rojo/Wally/Lune/Selene/StyLua gates |
| `roblox-animation` | Author R15/R6 animations headlessly in Blender from JSON pose specs, verified by renders |
| `roblox-vfx` | Pro-standard VFX: anime moves, slashes, auras — authored as effect definitions, exported as Studio kits |
| `roblox-sfx` | Source/verify/wire Creator Store audio by asset id, proven in Studio before use |
| `roblox-ui` | HUDs, shops, inventories from JSON specs → PNG mockup + Rojo model + Luau builder |
| `roblox-texture-gen` | AI textures/skins for game assets via the Roblox Studio MCP |
| `roblox-engine` | The "nocodehack" engine — animated Roblox-style YouTube Shorts from one line |
| `roblox-build-orchestrator` | Timed, logged multi-agent build pipeline with stall/debt gates |
| `roblox-short-ideas` | 10-beat story generator for ~60s Roblox-style animated Shorts (original) |
| `roblox-skills-setup` | One-time setup: checks tools, writes each skill's `LOCAL.md` config |
| `roblox-3d-model`, `roblox-map`, `create-roblox-game` | Modeling, maps, and full game scaffolding helpers |

## Reel skills by genre

Each one produces a complete vertical (9:16) animated short in a distinct style — the agent writes the story, builds the scenes in code (three.js via `kit/`, or pure DOM for `kinetic-type`), and renders the MP4. Every template is a pure function of time `t`, so `--snap` screenshots and seeks are deterministic.

**Story & character styles:**
`kurzgesagt` · `minecraft` · `zach-d-films` / `zach-3d-films` · `dan-koe` · `minimalistic-graphics` · `stick-figure` · `cartoon-3d-short` · `lowpoly-lyric-video` · `low-poly` · `paper-cutout`

**Data & motion graphics:**
`graph` · `map-route` · `breakdown` · `kinetic-type`

**Roblox-native genres:**
`obby` (parkour runner) · `tycoon` (idle money machine) · `simulator` (tap-for-points)

**Mood & aesthetic:**
`satisfying` (ASMR press) · `neon-outrun` (synthwave drive)

Each reel skill ships an `example.spec.json` — copy it, edit the `lines`/`words`, and run `python3 build.py example.spec.json`.

## Utility skills

- `skill-creator`: create and improve skills.

---

## How skills work

Each skill is a self-contained folder:

```
some-skill/
├── SKILL.md          # YAML frontmatter (name, description, license, compatibility)
│                     # + the playbook the agent follows
├── scripts/          # executable helpers (Python, Luau, shell)
├── references/       # deep docs loaded only when needed
└── assets/           # templates, fonts, libraries the skill ships
```

The agent reads `SKILL.md` when a request matches the skill's `description`, then follows the playbook — running the bundled scripts, consulting references, and using shipped assets.

## Using these skills

Skills are plain folders — no build step. To use them with Claude Code (or a compatible agent):

```bash
# User-level (available in every project)
cp -r skills/* ~/.claude/skills/

# Or project-level
cp -r skills/* .claude/skills/
```

Then just ask naturally — e.g. *"make 5 stick-figure reels about Filipino mythology"*, *"make a 3D cartoon short about Mount Pinatubo"*, *"make a promo for my repo"*, or *"make a Roblox obby short"* — and the matching skill activates.

## Requirements

Requirements are per-skill (each `SKILL.md` declares `compatibility`), but broadly:

- **Blender suite**: Blender 5.2+ (developed on 5.3). Optional `blender-mcp` server for live sessions; headless CLI works without it. Python 3.11+.
- **Roblox suite**: Rojo, Wally, Lune, Selene, StyLua for the code gates; Roblox Studio + Studio MCP for in-Studio work; Blender for `roblox-animation`.
- **Reel skills**: Node.js, ffmpeg, Python 3.9+. Run `bash kit/setup.sh` once — it installs GSAP, three.js and fonts into `kit/vendor` + `kit/node_modules`. `kinetic-type` needs no three.js. Some skills need a TTS voice (Kokoro) — see each skill's docs.
- Run `roblox-skills-setup` first on a new machine — it detects what's installed and writes each skill's `LOCAL.md`.

## License and credits

- My work in this repository (the new skills, upgrades and templates) is MIT licensed, © 2026 disbandedfeelings. See [`LICENSE`](LICENSE).
- Several skills started from other open projects. Their authors keep the copyright on their originals, and their licenses travel with them. See [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) and [`LICENSES/`](LICENSES):
  - EL4CTEO (Blender, MIT)
  - Artem Novitckii (reel skills, MIT)
  - Mr omi (cartoon-3d-short base, MIT)
  - NoCodeHack (roblox-engine, Apache 2.0)
  - SyphoDev (Roblox skills, free licence with credit, not for sale)

If this collection helps you, **star it, follow, and subscribe** so I keep releasing more skills.

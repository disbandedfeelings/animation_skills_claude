# animation_skills_claude

A collection of **agent skills** for Claude-compatible coding agents — packaged workflows that turn a one-line request into a finished 3D asset, Roblox game system, or animated short-form video. Each skill is a folder containing a `SKILL.md` playbook plus scripts, references, and assets the agent uses to do real work instead of guessing.

Everything here was built and battle-tested on a Windows machine driving Blender 5.3, Roblox Studio, and a Remotion/Blender rendering pipeline.

---

## What's inside

```
skills/
├── blender-*/          27 Blender skills (see below)
├── roblox-*/           14 Roblox game-dev skills
├── <reel skills>/      14 motion-graphics skills for animated shorts
├── browser-automation, game-development, skill-creator
└── synced/             synced plugin skills (docx, xlsx, pdf, browser tools)
```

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

Game creation for Roblox, from code to published assets:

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
| `roblox-short-ideas` | 10-beat story generator for ~60s Roblox-style animated Shorts |
| `roblox-skills-setup` | One-time setup: checks tools, writes each skill's `LOCAL.md` config |
| `roblox-3d-model`, `roblox-map`, `create-roblox-game` | Modeling, maps, and full game scaffolding helpers |

## The reel skills

Each one produces a complete vertical (9:16) animated short in a distinct style — the agent writes the story, builds the scenes in code (three.js / Blender / Remotion), and renders the MP4:

`kurzgesagt` · `minecraft` · `zach-d-films` / `zach-3d-films` · `dan-koe` · `minimalistic-graphics` · `stick-figure` · `graph` · `map-route` · `breakdown` · `cartoon-3d-short` · `lowpoly-lyric-video` · `low-poly`

### What the renders look like

Every image below is a real frame from a video the skill rendered: one frame per video, captions included.

**`stick-figure`**: cartoon "what if" explainers. A six-part Filipino mythology series: the White Lady of Balete Drive, the aswang the CIA used, the tikbalang's wedding, the Bakunawa and the seven moons, the manananggal's weakness, and the nuno sa punso.

![stick-figure: six reels from a Filipino mythology series](docs/stick-figure-series.jpg)

**`cartoon-3d-short`**: flat cartoon characters in an inked 3D world (three.js + Remotion). *The Volcano That Cooled the World*, a 67 s short about Mount Pinatubo in 1991: the eruption, the typhoon, the collapsed summit, the sulfur haze that cooled the planet, and today's crater lake.

![cartoon-3d-short: frames from the Mount Pinatubo short](docs/cartoon-3d-short-pinatubo.jpg)

**`zach-d-films`, `stick-figure`, `minimalistic-graphics`, `map-route`, `breakdown`, `graph`**

![one frame from each of six reel skills](docs/reel-skills.jpg)

**`low-poly`, `minecraft`, `zach-3d-films`, `kurzgesagt`, `dan-koe`**

![one frame from each of five reel styles](docs/reel-styles.jpg)

<sub>The last two images come from the original [claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills) project by Artem Novitckii (MIT).</sub>

## Utility skills

- `browser-automation` — headless browser checks: console errors, failed requests, screenshots
- `game-development` — run a game, read its logs, look at actual frames instead of guessing
- `skill-creator` — create and improve skills
- `synced/` — plugin-synced skills (docx, xlsx, pdf, chrome browser, computer use, etc.)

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

Then just ask naturally — e.g. *"make a Roblox punch animation"* or *"build a low-poly cottage scene"* — and the matching skill activates.

## Requirements

Requirements are per-skill (each `SKILL.md` declares `compatibility`), but broadly:

- **Blender suite**: Blender 5.2+ (developed on 5.3). Optional `blender-mcp` server for live sessions; headless CLI works without it. Python 3.11+.
- **Roblox suite**: Rojo, Wally, Lune, Selene, StyLua for the code gates; Roblox Studio + Studio MCP for in-Studio work; Blender for `roblox-animation`.
- **Reel skills**: Node.js, Remotion or three.js toolchains, ffmpeg. Some need a TTS voice (Kokoro) — see each skill's docs.
- Run `roblox-skills-setup` first on a new machine — it detects what's installed and writes each skill's `LOCAL.md`.

## License

MIT — see individual `SKILL.md` files for per-skill license metadata. Bundled third-party assets keep their own licenses (e.g. `NOTICE` files, `OFL-*.txt` font licenses inside skill folders).

---

*Built with Devin.*

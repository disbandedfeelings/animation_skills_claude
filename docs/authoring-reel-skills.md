# Authoring a reel skill

How the `skills/<name>/` reel skills are put together, and the contract a new
one must satisfy. Read an existing skill first — `minecraft` and `kinetic-type`
are the two simplest complete examples.

## Folder layout

```
skills/<name>/
├── SKILL.md            # YAML frontmatter (name + description) + the playbook
├── build.py            # thin CLI: spec.json -> mp4, wraps kit/anim.py
├── template.html       # the whole animation: HTML + CSS + inline <script type="module">
└── example.spec.json   # a working spec the user can copy and edit
```

## The contract

1. **`template.html` must contain `__SPEC__` and `__DURATION__`.**
   `kit/anim.py` replaces them: `__SPEC__` with `JSON.stringify(spec)` and
   `__DURATION__` with the duration in seconds. Read the spec as
   `const SPEC = __SPEC__;`.

2. **`renderAt(t)` must be (nearly) a pure function of `t`.**
   HyperFrames drives the page by dispatching `hf-seek` events with
   `{detail: {time}}`; the template listens and re-renders that instant:

   ```js
   window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
   renderAt(window.__hfThreeTime || 0);
   ```

   Do **not** accumulate state per frame (positions, velocities, `+=` on
   shared objects). Compute everything from `t`: particle positions should be
   analytic ballistics (`x0 + vx*tau`, `y0 + vy*tau - g*tau²`), not
   integration. Seeks and `--snap` screenshots jump to arbitrary times.

3. **Scene is built once at load; `renderAt` only mutates transforms,
   materials, visibility and DOM.** Building geometry inside `renderAt`
   leaks GPU memory over a render.

4. **three.js skills** use the importmap
   `{"imports":{"three":"./vendor/three/three.module.js","three/addons/":"./vendor/three/addons/"}}`
   and `build.py` calls `anim.build(..., three=True)`. Only
   `RoomEnvironment` is vendored under `addons/` — no OrbitControls etc.
   Non-3D skills (like `kinetic-type`) pass `three=False` and skip the
   importmap entirely.

5. **Captions/UI are DOM.** Absolutely-positioned `.cap` divs inside
   `#root`, styled in the `<style>` block, toggled in `renderAt`. Keep text
   inside the Instagram safe area (roughly y 220–1500 of 1920, x 100–980).

6. **Fonts** come from `kit/fonts` — `prepare()` links every `.woff2` into
   the render folder. Available: Inter 500/600/700, Inter Tight 700/800,
   JetBrains Mono 500, Poppins 400/500/600, Pixelify Sans 700. Declare with
   `@font-face` pointing at `fonts/<file>`.

7. **`build.py` shape** — copy `minecraft/build.py`:

   ```python
   HERE = Path(__file__).resolve().parent
   sys.path.insert(0, str(HERE.parents[1] / 'kit'))
   import anim
   anim.build(HERE / 'template.html', DEFAULTS, duration=lambda s: 4.0,
              three=True, check=check)
   ```

   `duration` decides video length (seconds); `check(spec)` validates the
   spec and prints friendly warnings instead of failing.

8. **SKILL.md frontmatter** needs `name` (kebab-case, matches folder) and a
   `description` that says *when* to use it — that description is what the
   agent matches requests against. Include the `/name` invocation, the
   visual style in one sentence, and "Use when the user runs /name or asks
   for ...".

## Checklist for a new skill

- [ ] `python3 build.py example.spec.json --snap 2.5` produces a sane PNG
- [ ] Full `python3 build.py example.spec.json` produces an mp4 + `.sheet.jpg`
- [ ] Scrub `--snap` at 3+ different times — frames must match a continuous render
- [ ] Captions inside the red safe-area frame on the contact sheet
- [ ] `example.spec.json` uses only documented spec fields

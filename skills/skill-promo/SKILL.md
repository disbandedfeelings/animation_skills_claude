---
name: skill-promo
description: Make a 45-60 s vertical promo video for a GitHub repo, a skill pack or any developer project, in the inked 3D cartoon style. A creator types one prompt, the laptop screen shows the work, a recipe card explains the idea, a gallery shows real outputs, and a board ends on the repo link with Star / Follow / Subscribe buttons that light up on their words. Use when the user asks for a promo, ad, trailer or "make people star my repo".
license: MIT
---

# /skill-promo

A repo promo built on the `cartoon-3d-short` engine. The `templates/promo/` folder in that skill is the full, rendered example (54 s, 1440x2560): a promo for a Claude skill collection.

## Script shape (about 160 words, about 54 s)
1. **Proof hook:** say what was made, and show the most spectacular real output on frame 1.
2. **The ask:** one typed sentence, shown typing on a laptop screen.
3. **The work:** three to five beats the tool does (script, facts, voice, world, cameras, captions, music), each on a word.
4. **The done moment:** a render bar reaching 100 %.
5. **Deadpan double:** "Luckily you don't need to know how… Unluckily for your free time…".
6. **The idea in one analogy:** the recipe card (a SKILL.md with steps that tick off).
7. **The range:** a gallery stop for every kind of output, with each one named as it appears.
8. **The call to action:** "free on GitHub, link on screen", then Star, Follow and Subscribe, each on its own word.
9. **Callback:** "and yes, this ad was made with them too."

## Honesty rules
- If parts of the repo come from other authors, say "a collection of" or "free", never "I built all of this". Credit them in the README and notices (`THIRD_PARTY_NOTICES.md`).
- Buttons change state, but show **no** fake star, follower or download counts.
- Gallery images must be real renders from the skills. A style with no render gets a plain painted icon, not a fake screenshot.
- Show the exact repo URL on a board, and keep a small link strip under the captions to the end. If GitHub reports the repo has moved, use the new location.

## Build (with cartoon-3d-short)
1. Copy `templates/promo/` to `src/videos/<name>/`, then add images to `public/promo/`: `stick.jpg`, `cartoon3d.jpg`, `minecraft.jpg`, `space.jpg`, or your own (edit `IMG_NAMES` and `arts` in `world.ts`).
2. Change `REPO` in `story.ts` and the board text in `world.ts` `drawBoard()`.
3. Voice: run stick-figure's `tts_kokoro.py`, trim, then `align.py`. Copy `words_new.json` to `words.json`.
4. Re-time `SHOTS` and the `T_*` constants in `story.ts` to the new word times. Each shot names its `scene`.
5. Stills: `COMP=PromoShort node scripts/stills.mjs out/x_ 140,600,1000,1460 0.5`, then `bash scripts/sheet.sh`.
6. Sound: `templates/promo/sound/cues.py` + `music.py`, run through `reel-series/tools/mkaudio.py`, mixed with music +3 dB and SFX −6 dB.
7. Final: `npx remotion render src/index.ts PromoShort out/v.mp4 --codec h264 --crf 16 --scale 1.3333333333333333`, then mux with `-map 0:v:0 -map 1:a:0`.

## Lessons from the first one
- Turn the lens blur **off** for laptop-screen close-ups (DOF `cInf: 0`). Even a mild blur makes the screen text unreadable.
- A 0.5 m screen needs the lens about 1.8 m away in a 9:16 frame. Closer than that, the push-in crops it.
- Keep the board's buttons above the caption band. Move them up on the board and pull the camera back, never the other way round.
- The creator next to the board must stay inside x 100-980. Pull back until they're fully in frame.

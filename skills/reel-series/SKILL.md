---
name: reel-series
description: Make a whole SERIES of stick-figure reels (3 to 10 shorts on one theme, e.g. Filipino mythology) fast and consistently. Shared shot helpers, a per-reel body.js, a sound splicer (cues.py + music.py), contact sheets for checks and a one-call Windows-safe build. Use when the user asks for several reels at once, a series, "make 5 more", or a themed batch of /stick-figure explainers.
license: MIT
---

# /reel-series

Make several `stick-figure` reels in one go, with a shared look and shared tools. This skill was built and proven on a six-part Filipino mythology series: the White Lady, the aswang, the tikbalang, the Bakunawa, the manananggal and the nuno sa punso.

It needs the `stick-figure` skill (its engine, kit and rig) installed next to it.

## Layout of one reel
```
<series>/<reel>/
  script.json  captions.json        # voice lines; respellings mapped back for the captions
  web/          (copied from the first reel of the series, which has chars.js + env2/env3 props)
    body.js     # THIS reel's shots: SHOTS.push({start, end, tr, draw(ctx, lt, t)}), no helpers
    shots.js    # generated: tools/header.js + body.js
  cues.py  music.py                 # THIS reel's sound events and score sections
  audio/        vo.wav, words_new.json, warp.json, mix.wav
  <reel>.mp4
```

## Steps
1. **Pick topics and check the facts first.** Give one line per reel with a "what if" hook. Show all the scripts (about 115-125 words each, 38-42 s) together, with sources, and get them approved before animating.
2. **Pronunciation pass:** phonemize every non-English word (`k.tokenizer.phonemize(w, "en-us")`).
   - Respell the words it gets wrong in `script.json` (`tikbalang` → `tick ba-lahng`, `manananggal` → `mana-nahng-gahl`, `Bathala` → `Ba-tahla`).
   - Map them back in `captions.json`. Map possessives there too (`"fox's": "fox"`).
3. **Voice + timing for every reel:**
   - Run stick-figure's `tts_kokoro.py`.
   - Trim the silence (`ffmpeg silenceremove` both ends).
   - Run `align.py`.
   - Print the word times per line, then plan the shots against them.
4. **Shots:** write only `web/body.js` per reel, then run `bash tools/assemble.sh <reel>`.
   - `header.js` gives: `C`, `walkLegs`, `walkArms`, `handheld`, `popK`, `scaled`, `flashOver`, `tintOver`, `speedLines`, `impact`, `shakeAmt`, `nightSky`, `daySky`, `torchProp`, `upLight`, `glow` and `pennant`.
   - About 12 setups per reel, mostly 2-4 s each. The hook is already in action on frame 1, and a new idea gets a new setup.
   - Keep faces and key props out of the caption band (y 1250-1420) and inside x 100-980.
5. **Look:** run `bash tools/sheet.sh sheet.jpg 1.0 4.2 ...` from the reel folder for 8 stills on one sheet. Fix anything cut off, hidden or overlapping before the full render.
6. **Sound:** write `cues.py` (`place(sfx, whoosh(.36), t, gain)` and similar) and `music.py` (`playful`, `sneak`, `strings`, `glock`, `pizz`).
   - Then run `python tools/mkaudio.py <reel>`.
   - `sfx_extra.py` adds: `growl`, `rustle`, `buzzer`, `flap`, `steps`, `gong`, `potclang`, `rainloop`, `splash`, `snore`, `swell_sfx`, `neigh`, `giggle`, `bells` and `plink`.
7. **Build:** run `bash tools/build.sh <reel> 5`. It mixes the sound, renders the shots in parallel, joins them (Windows-safe) and muxes to `<reel>/<reel>.mp4`.
   - Run it in the background while you write the next reel's `body.js`.
8. **Check every final file:** pull 8 frames with ffmpeg, check the loudness (`volumedetect`, about -17 dB mean), and hand over the list of MP4s.

## Rig and props you will reach for
The rig and props are described in stick-figure's SKILL.md:
- `TIK` (a horse-headed trickster), `part: 'upper'|'lower'` (a split body), `beard`, `veil`, `salakot`, `helmet`.
- `drawSerpent()` with an opening jaw, `drawMoonCute()` with faces, `drawNipaHut()`, `drawGong()`, `drawBatWings()`, `drawMound()` with a door, `drawSaltShaker()`, `drawBasin()` with wax.

## Lessons from the first series
- Show a body that's been attacked as evidence (a photo with two dots), never gore. Keep scary things cartoon-funny (a censor bar, balloon feet, a poof of mist).
- Keep the sky in every shot: a big creature standing on the ground needs the camera low, or it fills the frame like a wall.
- A thick object flipped upside down (a serpent head facing left) needs `scale(1, -1)` when `cos(angle) < 0`.
- A colour built with `mix()` returns `rgb()`, not hex. Don't feed it back into `mix()`, or you get black.
- Write labels on screen as short tags ("1700s", "2.5 km"). Captions carry the words.

`examples/manananggal/` is one complete reel: body.js, cues, music, script and captions.

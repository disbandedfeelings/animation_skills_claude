---
name: roblox-short-ideas
description: Generates story ideas for 9:16 Roblox-style animated Shorts (~60s) using a fixed 10-beat "worst power saves everyone" beat sheet - world rule, three examples, the one rule, the twist, main kid with the worst power, bully with the best power, the disaster, every strong kid fails, worst power saves everyone, the ending - with timed voiceover lines and a 9:16 shot per beat. Use when the user runs /roblox-short-ideas, asks for Roblox Short / TikTok / Reels story ideas, hooks, scripts or beat sheets for the Roblox niche, or wants ideas to feed into the roblox-engine (nocodehack) skill.
---

# /roblox-short-ideas

Ideas for Roblox-style vertical Shorts, all built on ONE proven beat sheet. The structure is fixed; only the world,
the powers and the disaster change. The output is ready to hand to the `roblox-engine` (nocodehack) skill to animate.

Arguments (all optional, any order): a count (default 5), a theme or setting seed ("school", "obby", "winter"),
a twist on "powers" (pets, gamepasses, tools, stats, first words...).

## The beat sheet (never reorder, never skip)

| # | Beat | Starts | Length | VO words | Job of the beat |
|---|------|--------|--------|----------|-----------------|
| 1 | World rule about powers | 0:00 | 4s | ~10 | State how powers work here, through one concrete image. This is the hook. |
| 2 | Three quick examples | 0:04 | 5s | ~12 | Three fast, punchy power examples. Rule of three, rhythm, a laugh on the third. |
| 3 | The one rule | 0:09 | 4s | ~10 | One law of this world. It MUST come back in beat 7, 8 or 9. |
| 4 | The twist | 0:13 | 5s | ~12 | Something that bends the rule or the world and raises the stakes. |
| 5 | Main kid, worst power | 0:18 | 6s | ~15 | The hero and a power so lame it is funny. Show it failing at something small. |
| 6 | Bully with the best power | 0:24 | 7s | ~17 | The flashiest power, used to pick on the hero. Plant a detail that pays off later. |
| 7 | The disaster hits | 0:31 | 7s | ~17 | A threat whose nature makes strong powers useless (or worse than useless). |
| 8 | Every strong kid fails | 0:38 | 7s | ~17 | Two or three of the beat-2 powers fail on screen, then the bully fails hardest. |
| 9 | Worst power saves everyone | 0:45 | 7s | ~17 | The lame power is exactly the key. It must feel inevitable, not convenient. |
| 10 | The ending | 0:52 | 6-8s | ~15 | Status flip + one sting line (callback, cliffhanger or comment bait). Ends by 1:00. |

Total voiceover: ~145-155 words at a fast storytime pace (~2.6 words/sec). Count them.

## Banned openers

Every beat starts on a specific, concrete line. These template phrases (and close cousins) are struck out:

- "In this world..." / "Imagine a world where..." / "In a world where..."
- "And there's only one rule." / "There's just one rule."
- "But here's the weird part." / "But here's the thing." / "Here's the twist."
- "My name is..." / "Meet ___." / "Hi, I'm..."
- Also avoid: "What if I told you", "Little did they know", "Everything changed when", "Nobody expected".

State the world rule, the rule and the twist as plain facts inside a scene ("On Sunspire Island, the brighter you glow,
the stronger your power.") instead of announcing that a rule or twist is coming.

## How to generate

1. **Seed wide.** Privately list ~20 triads: *world rule* / *worst power* / *disaster that only the worst power beats*.
   Start from the disaster backwards: pick a threat, ask which useless-sounding power is exactly its counter.
   Good lame powers are small, specific and funny: "makes things 1% heavier", "never gets dizzy",
   "teleports one stud, only when he hiccups", "can mute one sound per day", "glows like a nightlight".
2. **Score each triad 1-5** on:
   - *Contrast* - is the power instantly laughable, and the bully's instantly enviable?
   - *Payoff* - does the lame power solve the disaster for a reason the viewer could have guessed? (setup in 3/5/6, payoff in 9)
   - *Strong fails* - does the disaster's nature specifically beat strength, speed, flight, fire?
   - *Visual* - can every beat be shown with blocky Roblox avatars, simple props and VFX in one 9:16 shot?
   - *Sting* - does the ending give a reason to comment or rewatch?
   Keep the top N (the count asked for). Make them different from each other: different worlds, disasters and hero powers.
3. **Write the full beat sheet** for each kept idea (format below). Then run the checks.

## Checks (fix before showing, do not just report)

- The one rule (beat 3) is used again in beat 7, 8 or 9.
- Beat 5 shows the lame power once in a small way, so beat 9 is a payoff, not a new ability.
- Beat 8 fails at least two of the beat-2 example powers by name or image, and the bully fails last and hardest.
- The bully is defeated by the situation, not hurt by the hero; humiliation, losing the power, or a redemption beat is fine.
- No line opens with a banned phrase. Each beat is within ~3 words of its budget; total is 145-155 words.
- Every shot is one clear subject, framed vertically (close-up, medium or a tall wide), buildable in Roblox style.
- Settings and characters are original: generic Roblox look (blocky avatars, obbies, lobbies, school, island, town),
  never a named existing game, its characters, maps or branding.
- Kid-safe: no gore, no real-world tragedies, no real people.

## Output format

Write the ideas to `./ideas/<YYYY-MM-DD>-<slug>.md` in the current project (create the folder), then show the user a
short summary table (title, worst power, disaster, score) and point them at the file. Per idea:

```markdown
## <n>. <Upload title, max ~50 chars>
**Logline:** <one sentence: worst power vs disaster>
**Hero:** <name> - <worst power> · **Bully:** <name> - <best power> · **Rule:** <beat-3 rule> · **Score:** <x>/25

| # | Beat | Time | Voiceover | Shot (9:16) |
|---|------|------|-----------|-------------|
| 1 | World rule | 0:00 | ... | ... |
| ... | | | | |
| 10 | Ending | 0:52 | ... | ... |

**Payoff chain:** rule (3) -> plant (5/6) -> payoff (9) in one line.
**First frame / thumbnail:** <the single image that stops the scroll>
**On-screen caption hooks:** <2-3 bold 1-4 word captions for key moments>
**Comment bait:** <the question the ending makes people answer>
```

## Hand-off

When the user picks an idea, offer to make it with the `roblox-engine` (nocodehack) skill: pass the chosen beat sheet's
voiceover lines and shots as the story, and keep the beat timings as scene lengths.

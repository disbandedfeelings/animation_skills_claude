---
name: skill-creator
description: Create a new Claude Code skill or improve an existing one. Turns a repeated workflow into a folder with a trigger-ready SKILL.md, bundled scripts and references, then tests it on a real request and tightens it. Use when the user wants to make, edit, package or review a skill, or says "turn this into a skill".
license: MIT
---

# /skill-creator

A skill is a folder that Claude loads when a request matches its `description`. Good skills are small, specific and proven on a real task.

## 1. Capture the workflow
- Ask, or infer from the conversation: what the skill makes, what triggers it, what it needs (tools, APIs, files), and what "done" looks like.
- If a task was just done by hand in this session, mine it: the steps that worked, the dead ends, and every fix found along the way. Those fixes are the most valuable part of the skill.

## 2. Lay out the folder
```
<skill-name>/            kebab-case, matches the `name:` field
  SKILL.md               frontmatter + the playbook (keep it under ~300 lines)
  scripts/ or tools/     runnable helpers; no absolute paths, resolve them from the script's own folder
  references/            long docs loaded only when needed
  templates/ examples/   one complete, working example beats pages of prose
  LICENSE                if the skill is shared
```

## 3. Write SKILL.md
- **Frontmatter:** `name`, `description`, `license`. The description decides triggering: say what it makes, then "Use when …" with the phrases a user would actually type.
- **Body, in order:** a one-line promise, prerequisites, numbered steps, rules that must not be broken, a gotchas list (symptom, cause, fix), and where the example lives.
- Write steps as commands to run and files to edit, not as advice. Name the exact numbers that worked (sizes, timings, distances).
- Credit any source the skill builds on, and keep its license notice.

## 4. Prove it
- Run the skill on a fresh real request, not the one it came from. Fix whatever needed guesswork, then run it again.
- Check outputs by looking at them (renders, stills, logs), not by reading code.

## 5. Ship it
- Install it by copying or linking the folder into `~/.claude/skills/`. On Windows, use a directory junction if symlinks need admin rights.
- In a shared repo, give each change its own commit, then update the README table and `THIRD_PARTY_NOTICES.md` if a source changed.

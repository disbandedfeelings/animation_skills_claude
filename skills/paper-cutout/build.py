#!/usr/bin/env python3
"""/paper-cutout: spec.json -> layered paper diorama, seed-to-tree story (1080x1920, ~6 s).

    python3 build.py <spec.json> [--snap 4.6]
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / 'kit'))
import anim  # noqa: E402

DEFAULTS = {'lines': ['it started as a seed.', 'small things.']}


def check(spec):
    lines = spec.get('lines', [])
    if not isinstance(lines, list) or not 1 <= len(lines) <= 2:
        sys.exit('spec: "lines" takes 1 or 2 short lines of text')
    if len(lines[0]) > 24:
        print('note: line one is long; over ~24 characters may crowd the frame')


if __name__ == '__main__':
    anim.build(HERE / 'template.html', DEFAULTS, duration=lambda s: 6.0, three=True, check=check)

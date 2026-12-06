#!/usr/bin/env python3
"""/tycoon: spec.json -> idle tycoon money machine with rolling counter and x2 upgrade (1080x1920, ~6 s).

    python3 build.py <spec.json> [--snap 3.6]
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / 'kit'))
import anim  # noqa: E402

DEFAULTS = {'lines': ['the machine never sleeps', 'brrr.']}


def check(spec):
    lines = spec.get('lines', [])
    if not isinstance(lines, list) or not 1 <= len(lines) <= 2:
        sys.exit('spec: "lines" takes 1 or 2 short lines of text')
    if len(lines[0]) > 26:
        print('note: line one is long; over ~26 characters may crowd the frame')


if __name__ == '__main__':
    anim.build(HERE / 'template.html', DEFAULTS, duration=lambda s: 6.0, three=True, check=check)

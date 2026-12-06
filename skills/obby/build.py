#!/usr/bin/env python3
"""/obby: spec.json -> a blocky noob avatar sprints, leaps a gap and sticks the landing (1080x1920, ~6 s).

    python3 build.py <spec.json> [--snap 3.0]
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / 'kit'))
import anim  # noqa: E402

DEFAULTS = {'lines': ['every jump is a coin flip', 'gg.']}


def check(spec):
    if not isinstance(spec['lines'], list) or not 1 <= len(spec['lines']) <= 2:
        sys.exit('spec: "lines" takes 1 or 2 short lines of text')
    if len(spec['lines'][0]) > 26:
        print('note: line one is long; over ~26 characters may crowd the frame')
    if len(spec['lines']) > 1 and len(spec['lines'][1]) > 12:
        print('note: line two is big; over ~12 characters it runs off the frame')


if __name__ == '__main__':
    anim.build(HERE / 'template.html', DEFAULTS, duration=lambda s: 6.0, three=True, check=check)

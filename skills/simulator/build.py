#!/usr/bin/env python3
"""/simulator: spec.json -> giant TAP button, accelerating taps, flying +N numbers, MAX mode (1080x1920, ~6 s).

    python3 build.py <spec.json> [--snap 4.9]
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / 'kit'))
import anim  # noqa: E402

DEFAULTS = {'lines': ['one more tap.', "okay now we're talking."]}


def check(spec):
    lines = spec.get('lines', [])
    if not isinstance(lines, list) or len(lines) > 2:
        sys.exit('spec: "lines" takes 0, 1 or 2 short lines of text')


if __name__ == '__main__':
    anim.build(HERE / 'template.html', DEFAULTS, duration=lambda s: 6.0, three=True, check=check)

#!/usr/bin/env python3
"""/kinetic-type: spec.json -> kinetic typography word slams (1080x1920, ~4-7 s by word count).

    python3 build.py <spec.json> [--snap 2.5]
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / 'kit'))
import anim  # noqa: E402

DEFAULTS = {'words': ['wait.', 'for', 'it.'], 'bg': '#101014', 'fg': '#f2efe9'}


def check(spec):
    words = spec.get('words', [])
    if not isinstance(words, list) or not 2 <= len(words) <= 6:
        sys.exit('spec: "words" takes 2 to 6 strings')
    for w in words:
        if len(str(w)) > 14:
            print(f'note: "{w}" is long; over ~14 characters may overflow — shorten or split')


if __name__ == '__main__':
    anim.build(HERE / 'template.html', DEFAULTS, duration=lambda s: 1.0 + len(s['words']) * 1.05, three=False, check=check)

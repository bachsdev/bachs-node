"""Timing for the three discount teasers (src/tease*/edit.json), square for X. All three
share one bed, Mixkit 161 'Minimal Techno 02', unedited from 21.48 s: its kick drops out
for a second at 28.9 s and comes back at 29.88 s, so the silence sits just before the
reveal and the kick returns on the end card at 8.4 s (frame 252)."""

import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
FPS, TOTAL, END = 30, 360, 252
MUSIC = dict(id=161, start=21.48, fade=1.2, lufs=-18)
NOTE = "Discount teaser, square. Bed: Mixkit 161 'Minimal Techno 02', unedited from 21.48 s; the kick returns on the end card."

# 1. The code: LAUNCH20 typed into nothing, a check, one line.
letters = [36 + i * 8 for i in range(8)]
code = dict(fps=FPS, total=TOTAL, endAt=END, music=MUSIC, _note=NOTE, letters=letters, check=104, line=132,
            sfx=dict(key=dict(id=2532, peak=-24, pool=True), check=dict(id=2863, peak=-22)),
            events=[dict(sfx="key", at=f) for f in letters] + [dict(sfx="check", at=104)])

# 2. The glimpses: six tight looks at the real screens, a shutter on each.
shots = [6 + i * 40 for i in range(6)]
glimpse = dict(fps=FPS, total=TOTAL, endAt=END, music=MUSIC, _note=NOTE, shots=shots,
               sfx=dict(shutter=dict(id=1133, peak=-22)),
               events=[dict(sfx="shutter", at=f) for f in shots])

# 3. The price: keystrokes off screen, then the total rolls down.
keys = [40 + i * 7 for i in range(8)]
price = dict(fps=FPS, total=TOTAL, endAt=END, music=MUSIC, _note=NOTE, keys=keys, roll=[112, 150], settle=152,
             sfx=dict(key=dict(id=2532, peak=-24, pool=True), tick=dict(id=2531, peak=-36, pool=True), check=dict(id=2863, peak=-23)),
             events=[dict(sfx="key", at=f) for f in keys] + [dict(sfx="tick", at=f) for f in range(112, 150, 4)] + [dict(sfx="check", at=152)])

for name, e in (("teasecode", code), ("teaseglimpse", glimpse), ("teaseprice", price)):
    (ROOT / f"src/{name}/edit.json").write_text(json.dumps(e, indent=1))
print("ok")

"""Timing for "The briefing" (src/briefing/edit.json): Bachs announces discount codes as
if it were declassifying a state secret. Square, for X. The bed is Mixkit 677 'Epical
Drums 02', unedited from 43 s and faded in: its drums empty out by themselves over
video 13-15 s (the beat after "We heard you."), the hit at track 58.0 s lands on
"Discount codes are now on Bachs." at 15.0 s, and its swell at 66 s lands on the final card."""

import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
FPS, TOTAL = 30, 825

LINE = "For months, you have asked us for one thing."
type_from = 100
typed = [type_from + i * 2 for i in range(len(LINE))]
flashes = []
f = 216
for d in (22, 20, 18, 16, 14, 13):
    flashes.append(f)
    f += d
plan = dict(
    notify=24, typeFrom=type_from, typed=typed, bell=typed[-1] + 6,
    flashes=flashes, flashEnd=f,
    heard=330, stampHeard=372, beat=[405, 450],
    reveal=450, stampReveal=478,
    exhibits=[520, 578, 636], final=692,
)
events = [dict(sfx="heart", at=6), dict(sfx="heart", at=40), dict(sfx="ping", at=plan["notify"])]
events += [dict(sfx="key", at=x) for i, x in enumerate(typed) if LINE[i] != " "]
events += [dict(sfx="bell", at=plan["bell"])]
events += [dict(sfx="whoosh", at=x - 2) for x in flashes]
events += [dict(sfx="stamp", at=plan["stampHeard"]), dict(sfx="stamp", at=plan["stampReveal"])]
events += [dict(sfx="whoosh", at=x - 2) for x in plan["exhibits"]]
events += [dict(sfx="logo", at=plan["final"])]

edit = dict(
    _note=__doc__.strip().split("\n\n")[0].replace("\n", " "),
    fps=FPS, total=TOTAL, endAt=plan["final"], line=LINE, **plan,
    music=dict(id=677, start=43.0, fade=1.0, fadeIn=2.6, lufs=-16),
    sfx=dict(
        key=dict(id=1372, peak=-20, pool=True), bell=dict(id=1368, peak=-17),
        heart=dict(id=498, peak=-14), ping=dict(id=2357, peak=-16),
        whoosh=dict(id=772, peak=-18), stamp=dict(id=2182, peak=-12), logo=dict(id=2900, peak=-15),
    ),
    events=events,
)
(ROOT / "src/briefing/edit.json").write_text(json.dumps(edit, indent=1))
print(plan)

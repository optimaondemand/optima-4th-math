# G4 Math VR kit (`tools/vr/`) — one weekly VR page (the Commission, with the unit's classical guide)

Goes with the **last teaching lesson of the week** (skill `g4-math-vr-activity`). Ported 9 Nov 2026 from the G3 math
kit (`optima-3rd-math/tools/vr/`); the G3 kits are untouched.

```
python3 check_vr.py weeks/WW/week.json                                   # rules (0 FAIL)
python3 build_vr.py weeks/WW/week.json out/G4-Math-Week-WW-VR-mockup.html
python3 check_vr.py weeks/WW/week.json out/G4-Math-Week-WW-VR-mockup.html   # + reading load per path
node playtest_vr.js out/G4-Math-Week-WW-VR-mockup.html 1150 out/pt       # needs playwright (cloud container)
node playtest_vr.js out/G4-Math-Week-WW-VR-mockup.html 420 out/pt
python3 build_vr.py weeks/WW/week.json ../../vr-WW.html --repo           # live page (assets referenced)
```
playtest prints one line: errors [], steps 7, seal true, help 14/14, gameDone, 4 equation tries (no plus / not true /
wrong parts / right), PDF gate (early, short, open), checks 5/5, stamp, pdf ok, sideways false.

- `engine/vr.css`, `engine/vr.js`: no week words. Repo copies: `assets/vr/vr.css`, `assets/vr/vr.js`;
  `shared/wf-lesson.css` → `assets/vr/base.css`; `shared/optima-logo.png` → `assets/vr/optima-logo.png`;
  `shared/guides/<key>.png` → `assets/vr/guides/<key>.png` (the unit guide's pixel portrait, drawn from cw-art.js).
- `weeks/WW/`: week.json, credits.json, img/<key>.jpg (≤1280 px, q≈62–70), audio/<guide>-<clip>.mp3
  (3 clips only: brief, build, sketchbook; one take each). Repo copies: `assets/vr-WW/`.
- VR path: 7 steps, step 5 (index 4) is the optional VR-only Extra. Turn-in: ONE photo or ONE video (≤30 s).
  The answer is written with Number + sign models.
- Sketchbook Day game type `floor`: tile Part A, tile Part B (tap or drag), then build the equation with tiles
  (accepted: a true equation whose + terms are the two part areas and whose total is the floor). Then the math
  paragraph with live checks (week.json `sketchbook.write.checks`); the PDF stays locked until all are met.
- `pacing-g4.json`: G4 weeks (4 days, CC/SA count) + `pilotException` (week 20 → 4.11.03, Bethany's call).
- `bannedNumbers` + `facts` in week.json: no used fact may be a banned IP/CC/SA/lesson fact.
- Help drawer images: `images/vr-canvas-help-*.jpg` at the repo root (copied from optima-4th-science).
- Pilot: week 20, 4.11.03 VR · The Castle Floor (Medieval Castle (Day), Leonardo).

## v2 (weeks 1 to 19 and 21 to 32) · built 2 Dec 2026 · Parts 2 to 7 rules
Week 20 stays on v1 (above). The other weeks use v2, ported from the G3 v2 kit (`optima-3rd-math/tools/vr`, commit cd15b20)
and re-skinned as the Commission (VR) and Sketchbook Day (no headset). v2 has its own engine files, so `vr-20.html` keeps working.

```
python3 build_vr2.py weeks/WW/week.json out/G4-Math-Week-WW-VR.html        # preview, everything inline
LESSON_TXT=<lesson text dir> python3 check_vr2.py weeks/WW/week.json out/G4-Math-Week-WW-VR.html   # must print 0 FAIL
python3 -m http.server 8765 --bind 127.0.0.1                               # playtest needs http (clipboard)
node playtest_vr2.js http://127.0.0.1:8765/out/G4-Math-Week-WW-VR.html 1150 out/pt   # also 420 and 375
python3 build_vr2.py weeks/WW/week.json ../../vr-WW.html --repo            # live page
```
- `engine/vr2.js`, `engine/vr2.css` → repo copies `assets/vr/vr2.js`, `assets/vr/vr2.css`. They load after `assets/vr/base.css`
  and `assets/vr/vr.css`. In preview mode the build reads the repo copies of base.css and vr.css when they are there (they win).
- `calc_vr.py`: every answer key comes from code (`calc` expressions, plus `Rm(a, b)` for remainders and the `dec`, `mixed`,
  `deg`, `ftin`, `hmin`, `cents` formats). week.json never holds an answer; the checker recomputes every key against the page.
- Guides: weeks 1 to 18 (Units 1 to 10 have no classical guide) use a Math Crew member (Porter, 2 Dec 2026). Units 11 to 17 use
  the unit's guide (Leonardo, Stevin, al-Biruni, Abu'l-Wafa, Dürer). Portraits: `shared/guides/<key>.png` → `assets/vr/guides/`,
  drawn with `CWART.portrait` at 30 px, scaled 8× (the Crew: the full Pixel Quest sprite in a 40 px frame).
- Game types: `odd`, `sort` (two-way plus why, 3 reasons), `order` (clean run), `flip` (memory pairs, then every pair rechecked).
  Deck is not used: tap-the-answer checks are in every week's lessons. `lessonMechanics` in week.json lists what the
  week's lessons already use; the checker refuses that type. All share one Recheck round; choices reshuffle every time.
- Sketchbook Day: game, a note per model, 2 sentences, Explain your evidence, a 2-sentence reflection. The guide's seal and the
  **Copy my sketchbook page** button stay locked until all 5 are done. If the clipboard is blocked, the page selects the text
  and says "Press Ctrl+C (Cmd+C on a Mac)."
- `bannedNumbers` (written from the lesson's IP and the unit's CC and SA): improper fractions, non-round numbers and
  specific decimals that may not appear on the page.
- Pacing: Units 6 and 9 have more lessons in the repo than in `pacing-g4.json`. Porter (2 Dec 2026): follow the titles.
  Week 11 = repo page 4.06.06 (Fractions and Division), week 16 = 4.09.06 (Drawing Line Graphs). See `BY_TITLE` in check_vr2.py.
- No photos and no audio (audio budget 0). Every model picture is a drawing made in build_vr2.py.
- `"allowVideo": false` in each week's `vr` block. Set it to true to turn on the "or ONE video of 30 seconds or less" line,
  once the headset check confirms video works.
- **Builds are models, not number sentences** (Porter, 3 Dec 2026). 3 to 8 kinds of models in 2 or 3 groups, up to 24 pieces
  (the checker warns above 20), and numerals plus signs are a label of 3 pieces at most. Themed objects from vr-assets.csv
  (crates, baskets, jars, plates, trucks, eggs, a telescope) are welcome as counting units. The model itself shows the answer.

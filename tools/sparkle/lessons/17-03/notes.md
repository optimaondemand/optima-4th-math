# 4.17.03 Faces and Edges of Cuboids — notes (the year's finale; classical layer, Albrecht Dürer, Nuremberg, 1525)

The last lesson of 4th grade math. Guide: Albrecht Dürer; helper Hans (made up). Page thread: the class toy drive (Cora
leads the Crew). Standard MA.5.GR.1.2 (Grade 5 preview, the October tag). Week 32 = Q4: **voiced 17 Dec 2026**.
Built without the Dimensions Ch 17 Teacher's Guide notes (Porter, 1 Dec 2026).

## The finale (Porter's decisions, bible §8–9)
- **Capstone: the year's display box** (50 × 30 × 20 cm), Job 4 on the Show What You Know tab, one part from each guide:
  Leonardo (area, Unit 11: the glass, 1,500 and 1,000 square centimeters), Simon Stevin (decimals, Units 12–14: gold
  trim 4 × 0.5 + 4 × 0.3 + 4 × 0.2 = 4 m), al-Biruni (measurement, Unit 10: the wooden frame 400 cm = 4 m, "measure it
  twice": it matches Stevin's trim), Abu'l-Wafa (dividing a decimal, Unit 14: 0.8 m of cord into 4 pieces = 0.2 m = 20 cm,
  the box's height). Measurement, area and decimals only (Porter: not angles or lines).
- **Send-off: one window per guide in their own room** (`room` and `t1` per window, new in cw-engine.js): Leonardo's
  workshop (Milan 1495), Stevin's print shop (Leiden 1585), al-Biruni's hill (near Nandana, about 1020), Abu'l-Wafa's
  workshop (Baghdad, about 990); each opens with "Picture …". Then **`together`**: all of them with Dürer and Hans in the
  Nuremberg workshop, opening with a card: "Imagined. These guides lived hundreds of years apart and never met."
- **Cinematic opening** (`intro`, `card:false`, pictures only): Opti with a ruler, Leonardo with a grid, Stevin with a
  strip of tenths, al-Biruni with an angle, Abu'l-Wafa with two parallel lines, Dürer with a net; a box frame draws
  itself edge by edge above them. No sentences, no answer.
- **Keepsake**: `boxBoard` size (goal `any`) → `OAOKit.boxNet`: the student's own box laid flat as a net, faces colored by
  dragging crayons, their name on the top, the guides on the other faces, 🖨️ printed at real centimeters (scaled down
  only if it must fit the page).
- **Certificate**: My Math Map's new "Grade 4 Complete" certificate, unlocked when 4.17.03 is done (all four jobs),
  listing every level and its guide (`guide` in map-data.js). The page links to it.

## Tool
- `OAOKit.boxBoard` mode `frame` (new): a see-through box marked every centimeter; a cup of straws (one of each length the
  box needs, never runs out) lying on a centimeter ruler. Drag a straw onto an edge: it stays only if it is that edge's
  length ("too long / too short for this edge"). Drag the table to turn. When all 12 edges have straws, the asks come one
  by one. Colors: one per length. Static twin: `u17.svg_box`.

## IP / CC / SA wall-off (the IP wins)
- **IP Q1** (Cora's 6 × 4 × 3 straw frame), **IP Q3** (5 cm cube; 72 cm wire), **IP Q4** (Kai: 9 + 5 + 2 = 16 on the
  9 × 5 × 2 box), **IP Q5** (48 cm, 5 × 4, find the height), **SA Q4** (9 × 5 × 2), **SA Q5** (96 cm cube), CC boxes:
  walled in `u17-walls.txt` (boxes and the totals 52, 60, 72, 48, 16, 64, 96, 56 cm). Page boxes and totals: kite box
  7 × 2 × 1; toy chest 6 × 2 × 3 → 44; pencil case 6 × 2 × 1 → 36; bead cube 2 → 24; tall box 3 × 1 × 6 → 40; dice
  tower cube 7 → 84; robot box 8 × 6 × 3 → 68; flute box 7 × 2 × 2 → 44 (Leo's 84); SWYK 10 × 6 × 3 → 76 and a 9 cm cube
  → 108 (+12); the display box 50 × 30 × 20 → 400 cm / 4 m; hint ladders 3 × 1 × 1 → 20 and 2 cm straws → 24.
- **Taught on purpose** (Porter, 1 Dec 2026): 12 edges in 3 groups of 4, the edge total (the IP's own directions state
  it), a cube is 12 × one edge.
- **IP Q2** (parallel / perpendicular edges and faces on its figure): **not taught**. Its counts (3 parallel, 4
  perpendicular, 4 faces) are true of every box, so teaching them would solve Q2 (as with 16.05's walled facts); the
  capstone skills are measurement, area and decimals. The October objectives on parallel and perpendicular are gone, and
  the bible's "frame finder" tool was not built.
- **IP Q4 / the key mix-up** "one straw of each length": taught on purpose with Felix's kite box (straws, not a sum).
  Leo's Fix is a different mistake (12 × the longest edge).
- **IP Q5** (work backward from a total): no backward job.

## IP coverage
| IP section | taught on the page | hands-on job |
|---|---|---|
| Q1 a straw frame | Key, video, Study It | Think, Your Turn, Job 2 |
| Q2 parallel / perpendicular | — (see above) | — |
| Q3 cube frames | Key, Study It (bead cube) | Job 2 (dice tower) |
| Q4 find the mistake | Key Watch out, the `long` window | Think, Fix |
| Q5 work backward | — | — |

## Audio
Q4 (week 32): voiced 17 Dec 2026 (Bethany asked for the Unit 15-17 audio).

- Windows: one take each for durer and hans (plus Leonardo, Simon Stevin, al-Biruni and Abu'l-Wafa in the send-off, and Dürer with Hans) (eleven_multilingual_v2, with-timestamps endpoint), split with voice.py; every window line has its clip. Text sent in spoken form (numbers, degrees, units and angle letters written out).
- Learn video: Claire narration + Dürer open/close (one take each). Word times come from the take's own character alignment, not a transcription; the same data was compared with the text sent (no differences). The year-end window is the heaviest of the year (six voices, 36 lines, 3,172 characters), so the Learn film script was shortened to fit the 3,800 budget (open, two ideas, close; about 44 s). No window line was changed. Rendered with tools/sparkle/video (assets/video/teacher/g4math-17-03-learn.mp4).

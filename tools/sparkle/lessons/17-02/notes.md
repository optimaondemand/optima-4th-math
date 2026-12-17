# 4.17.02 Nets of Cuboids — notes (classical layer, Albrecht Dürer, pictured in his workshop in Nuremberg, 1525)

Second lesson of Unit 17. Guide: Albrecht Dürer (1471–1528); helper Hans, an apprentice (made up). Setting: Dürer's
workshop in Nuremberg in 1525, the year he printed *Instruction in Measurement* with solids drawn flat as nets (a
pictured scene). Beat: Hans wants to cut every edge of a paper box to send it flat to Venice; Hans pins six squares that
won't close; the printed nets of the book, and a hint of the old friends who come in 17.03. Page thread: the class toy
drive (Cora leads the Crew). Standard MA.5.GR.1.2 (Grade 5 preview, as the October page tags it). Week 32 = Q4:
**voiced 17 Dec 2026**. Built without the Dimensions Ch 17 Teacher's Guide notes (Porter, 1 Dec 2026).

## Tool
- `OAOKit.boxBoard` mode `net` (new), the real cardboard, by hand (no Fold it / Unfold buttons):
  - `cut`: a closed box on the table, marked every centimeter. Press on an edge and drag the scissors along it, end to
    end. A cut that would cut a face right off is refused (a net stays in one piece). After 7 cuts the box comes open in
    one piece; drag each face down on its hinge until it lies flat. `refold`: then fold it back up into the box.
  - fold: a flat net (`net` squares, or `box` + `keep` hinges for a box of rectangles marked every cm). Drag a face up
    on its hinge; let go and it stays folded or flat. Faces that land in the same spot turn red with "overlap!". Drag
    the table to turn the board. `verdict`: once every face is folded, answer buttons "It closes: a cube" / "Faces
    overlap: not a cube net". `opp`: a red star sits on a face; drag the blue sticker onto a face, fold to check that
    the two end up opposite.
  - Then a typed question. The board never names a count.
- Static twin: `u17.svg_net` (squares, red for faces that land in the same spot; no letters, no labels).

## IP / CC / SA wall-off (the IP wins)
Every net figure in IP 17.02, the CC and the SA was looked at (2 Dec 2026). Of the 11 cube nets, they use 7: the T
(IP Q1 A), the 3–3 (IP Q1 C), the lettered 2-3-1 (IP Q2), the cross (IP Q3's box net), the 1-4-1 "Z" (CC Q3 B = SA Q3
B), the 2-2-2 staircase (CC Q3 C), the lettered 1-4-1 (CC Q4). Not-nets: IP Q1 B and D, Mia's 2-by-3 block (IP Q4),
CC Q3 A, SA Q3 A (5 in a row). **Porter's decision (2 Dec 2026): the page shows only the 4 cube nets no item uses, plus
the student's own cut-open nets; no job asks for "a cube net that is not the cross" and no face is marked "top".**
- Page cube nets (all checked by hand, none on the IP/CC/SA): Your Turn `#... / #### / .#..` and `.#. / ##. / .## / .#.`
  (the sticker round); Job 2 `#.. / ### / .#. / .#.`; Study It the zigzag `#.. / ##. / .## / .#.`. Study It also shows
  the cross (the shape everyone knows; IP Q5 names it).
- Page not-nets: Job 2 the U `## / #. / #. / ##`; Leo's `#.# / ### / .#.`; Study It the backward S `## / #. / ## / .#`;
  Hans's window `#.# / ### / #..`. None is a 2-by-2 block, a row of 5 or 6, or an IP/CC/SA shape. The October Think
  (two nets, one Mia's 2-by-3 block) is gone with the October panels.
- No rule that answers an item is written: no "a 2-by-2 block never works" (IP Q4), no "5 in a row" (SA Q3), no "two flaps
  on the same side" (IP Q1 D, CC Q3 A). The page teaches the fold test and "every face needs its own spot".
- **IP Q2 / CC Q4** (opposite faces on a lettered net): no letters anywhere; "opposite faces never touch in the net" is
  taught (the IP's own Q2 states it). The sticker round uses a free net and the word "opposite", never "top".
- **IP Q3** (the 5 × 3 × 2 box net) and **CC Q5** (6 × 3 × 2): walled in `u17-walls.txt`. Page boxes: 5 × 4 × 2 (the
  Think), 6 × 4 × 1 (Job 2, not the cross layout), 4 × 2 × 1 (SWYK 2), a 7 cm cube (Prove); the hint ladder uses
  8 × 2 × 1. The IP Q3 asks (rectangles, how many 5 by 3, the shaded side) are taught as "one rectangle for every face,
  in matching pairs" on other boxes.
- **IP Q4** (Mia: six squares, so a cube net): the key mix-up is taught on purpose (Porter's plan) with a different shape
  and different words: Leo's "one square for every face, so it is ready to fold".
- **IP Q5 / SA Q6** (draw a non-cross cube net; draw a cube net and mark the top): no drawing job; the Prove cuts the
  student's own net from a cube and folds it back up.

## IP coverage
| IP section | taught on the page | hands-on job |
|---|---|---|
| Q1 which nets fold into a cube | Key, video, Study It | Your Turn, Job 2, Fix |
| Q2 opposite faces | Key, video | Your Turn (stickers) |
| Q3 a net for a box | Key (one rectangle for each face), Think | Think, Job 2 (book box), SWYK 2 |
| Q4 find the mistake | Key Watch out, Study It | Fix, the `sixsq` window |
| Q5 draw your own | — | Prove (the student's own net) |

## Audio
Q4 (week 32): voiced 17 Dec 2026 (Bethany asked for the Unit 15-17 audio).

- Windows: one take each for durer and hans (eleven_multilingual_v2, with-timestamps endpoint), split with voice.py; every window line has its clip. Text sent in spoken form (numbers, degrees, units and angle letters written out).
- Learn video: Claire narration + Dürer open/close (one take each). Word times come from the take's own character alignment, not a transcription; the same data was compared with the text sent (no differences). One hans clip was re-cut from the take's word times (no new generation). Rendered with tools/sparkle/video (assets/video/teacher/g4math-17-02-learn.mp4).

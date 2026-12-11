# Math Manipulatives Library (Pre-K to Grade 5)

Open `index.html` on GitHub Pages. Teachers hand students an open, on-screen manipulative as a link, a QR code, a Canvas embed or on the big screen. Every item in the Dimensions Math classroom kits for Pre-K, K and Grades 1–5 is here, plus the book models (bar model, number bond, number line, decimal grid). Grade 3–5 OAO lessons are tagged with the tools that fit them.

## Files

- `index.html`: the library. Hero with lesson lookup, then tabs: All tools · By lesson (Gr 3–5) · My setups (saved setups + problem-set builder) · Number talks · Games · Puzzles · Fact check · Hands-on kit list · How to use this. A folded "How to use it with students" section sits under the tabs.
- `tool.html`: runs one tool (`?t=discs`) or every tool tagged for a lesson as tabs (`?lesson=4.06.02`).
  - `&st=1` student link (added to every shared link): no way back to the library, **Turn in my work** instead of Share, no teacher items.
  - `&embed=1` for Canvas iframes (how-to box folded, Full screen button).
  - `&board=1` big screen (dark mode, full screen, setup behind Set up).
  - `&plain=1` no how-to box; `&lang=es` Spanish how-to steps and directions.
  - `#s=` the setup/state. Plain base64url JSON, or `~`-prefixed when compressed (long states: pen ink, whiteboard, sets). Old links keep working.
- `core.js`, `lib.css`: the shared runner. Tool API, share box (student link, big-screen link, Canvas embed with directions, QR, "say it first", Spanish), Turn in my work, Picture (clean PNG/JPEG), Save setup, undo/redo, pen, Surprise me, Flash it, Read to me, hide totals, quick setups / More options, print, the More ▾ menu, offline registration.
  - Shared helpers every tool uses: `O.tap`, `O.keys` (arrow-key sliders with spoken values), `O.dragTap`, `O.ghostDrag`, `O.lasso`, `O.rootDrag`, `O.hit` (≥44 px touch areas). `api.redraw()` keeps keyboard focus on the same piece (`data-k`). `api.onResize` / `api.onCleanup` are owned by core, so nothing leaks between mounts. `api.teacherOnly(field)` hides a setup field that holds an answer on student links.
- `tools/discs.js`, `number.js`, `fraction-measure.js`, `geometry.js`, `trade.js`, `early.js`: the 39 tools.
- `data.js`: the tool catalog (kit item, at-home stand-in, student `HOW` steps and Spanish `HOW_ES`), lesson tags for all 275 Grade 3–5 lessons, `CONFIG` (the only setup keys a tag may set), teacher `QUESTIONS`, and `SURPRISE` generators. This is the only file to edit when you add or change tags.
- `set.html`: problem sets (`?x=<enc([{t,s,n}])>`), Back/Next, state kept per problem, one Turn in for the whole set.
- `duo.html`: two tools side by side (`?a=&b=`).
- `fluency.html` + `fluency.js`: Fact check. Timer optional; "fast" = 3 s plus 0.4 s per extra digit; strategy hints; self-reported score card and read-only score link `?r=`.
- `talks.js`: 84 number talks (Pre-K–2 and Gr 3–5: dot talks, fraction talks, unit chats, same and different, counterexamples, broken calculator, choral counting, guess my number, strings) with teacher notes.
- `games.js` + `games.html`: 24 games that run on the tools (Nim, Pig, Fill the Stairs, Blockout, Fraction War, Close to 1…), each a rules card with the tool under it; `?g=<id>`, `&st=1`, `&print=1`.
- `puzzles.js` + `puzzle.html`: 38 puzzles with two written hints each; teacher view has Fill one box and the answer key; `&print=1` worksheets and party packs.
- `lesson-tools.js`: one line in a lesson page (`<script src="manipulatives/lesson-tools.js" defer></script>`) adds a "Math tools for this lesson" bar above the footer, read from the tags. Every Grade 4 lesson page has it.
- `vr3d.js` + `vr3d/`: the **3D for VR** tab. 94 `.glb` pieces in 14 sets (`vr3d/<set>/`), one `.zip` per set (`vr3d/zips/`) and a picture per set (`vr3d/thumbs/`). Each set's `grades` is empty by default and uses the grades of the matching 2D tool. List grades there (like `[3, 4]`) to set your own. The Blender source and build scripts are in `C:\repos\Claude outputs\vr-3d-manipulatives`.
- `live.html`, `live.js`, `live.css`, `live-config.js`, `database.rules.json`: **live sessions** (see below).
- `sw.js`: offline support (network first, cache fallback).
- `vendor/qrcode.js`: QR code generator (MIT, Kazuhiko Arase).

## The 39 tools

Place value: discs, pvcards, blocks. Models: bond, bar, numberline. Operations: counters, hundred, dice. Fractions and decimals: fbars, fcircles, decgrid, money. Measurement: ruler, scale, beaker, clock, trademat, barstrip, bucket. Geometry: tiles, geoboard, whiteboard, tangram, pattern, protractor, setsquare, compass, cubes, attrblocks, solids. Counting and early number: tenframe, bears, linkcubes, dotcards, dominoes, sticks, cuisenaire, beads.

## Making a preset

1. Open the tool and set it up.
2. Tap Share and copy the student link. The part after `#s=` is the setup.
3. To store a setup in a lesson tag, write the same settings as a plain object in `data.js`. Only keys listed in `CONFIG` are kept.

Lesson links for Grade 3 and Grade 5 point to `optimaondemand.github.io/optima-3rd-math/` and `.../optima-5th-math/`. Change `base` in `data.js` if those sites move.

## How it's meant to be used

These are **open manipulatives**: a way to hand students a tool outside a Canvas assignment, or to drop one onto a Canvas page. A tool opens clean and works for any problem. Lesson tags only say which tools fit a lesson and set them up sensibly (places, units, fraction rows); they never set a problem, a goal or a starting amount. Teachers can still set a tool up their own way and share that link.

## Model rules (from the sparkle work, Oct 2026)

- **Hands on:** every operation is done by dragging the pieces (add, trade, break, take away, stretch, pour, swing). Buttons and keys are the keyboard path, and every drag has one.
- **Models:** plain pieces, to scale, labels on the model, fixed place-value colors (1,000 violet, 100 blue, 10 green, 1 orange; navy text on orange and gold), a live number sentence, motion you can see when a trade happens (none under reduced motion), stacked fractions only, no letter variables in student text.
- **Student links:** no names, no way back to the library, nothing teacher-only. Hide totals, once set by the teacher, stays hidden (students get Check my answer).
- **Student text:** short, plain, grade-level, never machine-sounding. Pre-K–2 tools get the 🔊 button that reads the directions line and the total.

## Testing

Playwright: serve the folder over http (`python3 -m http.server`), abort font requests (`context.route(/fonts\./, r => r.abort())`) or pages hang offline. The Nov 2026 audit sweep (every tool × teacher/student/embed/board/dark × 1280/390, lesson bundles, flows, axe-core, keyboard walks) is the bar: no page errors, no sideways scroll, every stage piece reachable by Tab with focus kept after Enter.

## Workflow

Commit locally; push only when Bethany says so.

## Live sessions (see every student's screen)

Like Nearpod's live mode, for the tools. Library → Activities → **Live session**, or open `live.html`.

1. The teacher picks a tool, a lesson's tools, or a pasted tool link with a setup, and taps **Start the session**. A 5-letter code shows.
2. Students go to `live.html?join` (or scan the QR code), type the code and their first name, and land in the tool (a student link, `&st=1&live=CODE`). A green "Live with your teacher" bar sits under the header with **✋ I need help**.
3. The teacher sees a tile for every student that updates as they work (under a second). Students asking for help move to the front with a yellow border. Tap a tile for the big view, then **Back / Next** through students and **Helped** to clear the hand.
3b. **Writing on the work (like Classkick).** Students draw with ✏️ Pen and add typed notes with 🔤 Type (tap the tool where the note goes; tap a note to change it, empty removes it). Notes are kept in the tool state as `S._lvn`. Students have two hands: **✋ I need help** (yellow tile) and **✅ Check my work** (green tile).
3c. **Teacher help in the big view.** 🖐 Move pieces: the teacher works the student's tool and the student's screen changes too (`live/<code>/fix/<uid>`). ✏️ Draw, 🔤 Type a note and stickers (⭐ 👍 ✔️ 💯 ❓ 👀) go on a teacher layer (`live/<code>/mark/<uid>`), drawn over the student's tool in red and yellow "TEACHER" notes. Students see it but can't erase it: it isn't part of their work, so Undo, Clear ink and Start over leave it alone. **Clear my marks** removes them. Marks belong to the tool that was sent; sending a new tool starts clean.
3d. **Private chat.** Students tap 💬 Chat (a drawer at the bottom right; a red number shows new messages). The teacher chats in the big view beside the student's tool, and tiles show 💬 with the number of unread messages. Teachers can also send a 🎙 voice note (up to 30 seconds; students can't record). Messages live in `live/<code>/chat/<uid>`: only that student and the teacher can read them, and End session deletes them.
3e. **Activities.** Start or send **An activity**: Fact Check (paste the student link from Fact Check's Share box), any game (it opens the game's first tool with its rules on top, `tool.html?…&game=<id>`, so drawing, notes, marks and moving pieces all work), or any puzzle. Fact Check tiles show the fact they're on, right/wrong dots and fast facts; the big view lists every answer with its time and the facts to practice (fluency.js sends `oaom:progress` events). Puzzle tiles show the student's puzzle as they fill it in (their HTML, cleaned of anything that could run, in a shadow root). Chat and hands work on activities too.
4. Teacher buttons: **Send a new tool** (every screen switches), **Eyes on me** (covers every screen; work is kept), **Hide names** (before you project a student's work), **Smaller tiles**, **End session** (closes every student screen and deletes everything).

How the tiles are drawn: a student sends only the tool id and its state (the same `#s=` setup a share link holds), never a picture. The teacher page draws each tile itself in one hidden `tool.html?lvrender=1` frame, so 30 students cost almost no data. Core hooks: `OAOM.watch(fn)` (called after every saved change and every mount), `OAOM.current()`, `OAOM.mount`, `OAOM.workPicture`.

**Practice mode.** With `firebase: null` in `live-config.js`, sessions run between tabs on one computer (localStorage + BroadcastChannel). Good for trying it out; it does not reach students' computers.

**Turning it on for real (one time, about 10 minutes):**
1. In the Firebase console, add a project (for example `oao-math-live`). No Google Analytics needed.
2. Build → **Authentication** → Get started → Sign-in method → turn on **Anonymous**. Students and teachers never type a password.
3. Build → **Realtime Database** → Create database (United States) → Start in **locked mode**. Then on the **Rules** tab paste `database.rules.json` and Publish (or `firebase deploy --only database`).
4. Project settings → Your apps → add a **Web** app. Copy its config into `live-config.js` (`apiKey`, `authDomain`, `databaseURL`, `projectId`, `appId`). Commit and push.
5. Authentication → Settings → **Authorized domains**: add `optimaondemand.github.io`.

The rules let only the teacher who started a session read its students' work, let each student write only their own tile, and cap names at 20 letters and states at 60,000 characters. Nothing is kept after **End session**. A session the teacher never ends stays until someone deletes it in the console (the data is just first names and tool setups).

The free Spark plan covers this: each change is a few hundred bytes, so a class of 30 for 45 minutes is roughly 20–50 MB of the 10 GB a month.

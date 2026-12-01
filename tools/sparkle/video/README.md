# Unit 13 Learn videos (produced: Claire + Stevin)

Deterministic renderer: every change on screen sits on a word time from the ElevenLabs transcript.

1. Takes (one generation each, eleven_multilingual_v2): Claire narration (the script's middle paragraphs), Stevin's
   open + close lines in ONE take joined by `<break time="1.5s" />`. Transcribe the narration (eleven_scribe_v1) and keep
   `words.json`. Put them in `takes/<UU-LL>/` (narration.mp3, ends.mp3, words.json) beside these files.
2. `python3 audio.py 13-01` → `build/13-01/audio.wav` + `times.json` (open card, narration, close card).
3. `node render.js 13-01 25` → `build/13-01/learn.mp4` + `poster.jpg` (Playwright, 1280×720, 25 fps, Inter font).
   `node render.js 13-01 25 0 200 shots 6` writes stills every 6 s for checking.
4. Copy to `assets/video/teacher/g4math-13-01-learn.mp4` / `.jpg`.

`lessons/<UU-LL>.js` is the board timeline: `at(T('phrase'), fn)` fires when the narrator starts that phrase.
Pictures: `pitchers()`, `tray()` (liters or coins), `column()` (carries, crossed-out tops, 0 boxes), `chip()`, `eq()`.

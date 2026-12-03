#!/usr/bin/env python3
"""Build one sparkled lesson in place.

    python3 tools/sparkle/build_lesson.py 10-01

Reads   tools/sparkle/lessons/<UU-LL>/  original.html (saved the first time) · make.py · lesson.js · video.json
Writes  math-lesson-4-<UU>-<LL>-*.html                  (the live page, rebuilt from original.html every time)
        assets/sparkle/lessons/lesson-4-<UU>-<LL>.js    (PQ_VIDEO + PQ_DATA + PQ_LESSON)
        data/videos/lesson-<UU>-<LL>.json               (the video plan the Video Studio reads)
The shared layer (assets/sparkle/*.js, pq.css) is linked with a ?v= stamp so browsers pick up changes.
"""
import glob, hashlib, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
import sparkle_lib as L  # noqa: E402

SHARED_JS = ['pq-art.js', 'pq-engine.js', 'oao-kit.js', 'pq-music.js', 'pq-layer.js', 'pq-intro.js']
# the classical-guide layer (Nov 2026): a lesson whose lesson.js defines CW_DATA gets the workshop windows instead of the game
CW_JS = ['pq-art.js', 'oao-kit.js', 'cw-art.js', 'cw-engine.js', 'cw-layer.js', 'cw-guide.js', 'pq-intro.js']   # pq-art.js: the Math Crew's Pixel Quest sprites


def fix_page_wrap(s):
    """Some October pages (4.11.x, 4.12.x) close .page-wrap one </div> too early, in the intro, so the progress bar's
    sticky box ends with the header (it scrolls away and leaves a gap above the tabs) and the tabs and panels run the full
    width of the window (Porter, 1 Dec 2026). Drop that stray </div>; the page's last </div> then closes .page-wrap."""
    if '<div class="page-wrap"' not in s or 'class="tab-bar"' not in s:
        return s
    i = s.index('<div class="page-wrap"'); depth = 0; j = None
    for m in re.finditer(r'<(/?)div\b[^>]*>', s[i:]):
        depth += -1 if m.group(1) else 1
        if depth == 0:
            j = i + m.start(); break
    if j is None or j > s.index('class="tab-bar"'):
        return s
    return s[:j] + s[j + len('</div>'):]


# "You will / Why" (Porter, Dec 2026: "clearly state what they are doing before each task"): every task on the page opens
# with a box that says the moves in order and why they matter. The words live in tools/sparkle/lessons/<code>/aims.json:
# {"mk-think": {"you": "…", "why": "…"}, …}. check_lesson.py FAILs a task without one (only "What's Next" is exempt).
AIM_BOX = ('<div class="cw-aim" role="note" aria-label="What you will do, and why">'
           '<p class="cw-aim-you"><span class="cw-aim-h">🎯 You will</span> %s</p><p class="cw-aim-why"><b>Why:</b> %s</p></div>')


def add_aims(s, d):
    p = os.path.join(d, 'aims.json')
    if not os.path.exists(p):
        return s
    for tid, a in json.load(open(p, encoding='utf8')).items():
        m = re.search(r'<div class="activity[^"]*" id="%s"[^>]*>' % re.escape(tid), s)
        if not m:
            raise SystemExit('aims.json: no task "%s" on the page' % tid)
        body = '<div class="activity-body">'
        j = s.index(body, m.end()) + len(body)
        s = s[:j] + AIM_BOX % (a['you'], a['why']) + s[j:]
    return s


def main(code):
    uu, ll = code.split('-')
    d = os.path.join(HERE, 'lessons', code)
    # renamed pages leave a small forwarding page at the old name (Dec 2026, Canvas link names): skip it
    pages = [f for f in glob.glob(os.path.join(REPO, 'math-lesson-4-%s-%s-*.html' % (uu, ll))) if 'This page has moved' not in open(f, encoding='utf8').read(3000)]
    assert len(pages) == 1, 'need exactly one page for %s, found %s' % (code, pages)
    page = pages[0]
    orig = os.path.join(d, 'original.html')
    if not os.path.exists(orig):
        src = open(page, encoding='utf8').read()
        assert 'assets/sparkle/' not in src, 'page is already sparkled but original.html is missing'
        open(orig, 'w', encoding='utf8').write(src)
        print('saved original.html')
    s = open(orig, encoding='utf8').read()

    # 1. the lesson's own page edits
    G = {'s': s, 're': re, 'block_end': L.block_end, 'game': L.game, 'slot': L.slot, 'win': L.win, 'video': L.video, 'tip': L.tip,
         'model': L.model, 'BOARD': L.BOARD, 'TOWN': L.TOWN, 'box': L.box, 'part': L.part, 'problem': L.problem}
    G.update(L.helpers(G))
    exec(compile(open(os.path.join(d, 'make.py'), encoding='utf8').read(), 'make.py', 'exec'), G)
    s = G['s']
    s = fix_page_wrap(s)
    s = add_aims(s, d)

    # 2. the lesson data file
    video = json.load(open(os.path.join(d, 'video.json'), encoding='utf8'))
    # video boards (tools/sparkle/boards.js) travel to the Video Studio as pictures; the drawing spec stays in video.json
    for sl in video['slots'].values():
        for p in sl.get('parts', []):
            if p.get('kind') == 'live':   # a live board: this lesson page in board mode (?board=<model>)
                p['page'] = os.path.basename(page)
            if p.get('kind') == 'board':
                p.pop('board', None)
                video.setdefault('pics', {})[p['pic']] = {'src': 'assets/video/boards/%s/%s.png' % (code, p['pic']), 'cap': p.get('label', '')}
    lesson_js = open(os.path.join(d, 'lesson.js'), encoding='utf8').read()
    data_rel = 'assets/sparkle/lessons/lesson-4-%s-%s.js' % (uu, ll)
    data = '/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/%s — edit there, not here */\n' % code
    data += 'window.PQ_VIDEO=' + json.dumps(video, ensure_ascii=False) + ';\n' + lesson_js
    vpath = os.path.join(d, 'voice.json')   # written by tools/sparkle/voice/voice.py once the character clips exist
    if os.path.exists(vpath):
        V = json.load(open(vpath, encoding='utf8'))
        # a version tag per clip, so a re-recorded clip is never served from the browser cache
        for k, f in V['clips'].items():
            fp = os.path.join(REPO, V['dir'], f)
            if os.path.exists(fp): V['clips'][k] = f + '?v=' + hashlib.md5(open(fp, 'rb').read()).hexdigest()[:8]
        data += '\n' + ('CW_DATA' if 'var CW_DATA' in lesson_js else 'PQ_DATA') + '.voice=' + json.dumps(V, ensure_ascii=False) + ';\n'
    open(os.path.join(REPO, data_rel), 'w', encoding='utf8').write(data)
    os.makedirs(os.path.join(REPO, 'data', 'videos'), exist_ok=True)
    json.dump(video, open(os.path.join(REPO, 'data', 'videos', 'lesson-%s-%s.json' % (uu, ll)), 'w', encoding='utf8'),
              ensure_ascii=False, indent=1)

    # 3. inject the shared layer (stamp = hash of every file the page loads)
    classical = 'var CW_DATA' in lesson_js
    js = CW_JS if classical else SHARED_JS
    if classical and not re.search(r'^\s*intro:\{', lesson_js, re.M):   # no opening animation on this lesson: don't load its script (audit)
        js = [f for f in js if f != 'pq-intro.js']
    css = ['pq.css', 'cw.css'] if classical else ['pq.css']
    h = hashlib.sha1()
    for f in css + js:
        h.update(open(os.path.join(REPO, 'assets', 'sparkle', f), 'rb').read())
    h.update(data.encode('utf8'))
    v = h.hexdigest()[:8]
    s = re.sub(r'<title>\[GAME MOCKUP\] ', '<title>', s)
    s = s.replace('</head>', ''.join('<link rel="stylesheet" href="assets/sparkle/%s?v=%s">\n' % (c, v) for c in css) + '</head>', 1)
    tags = ''.join('<script src="assets/sparkle/%s?v=%s"></script>\n' % (f, v) for f in js)
    tags += '<script src="%s?v=%s"></script>\n' % (data_rel, v)
    if classical:
        tags += '<script>document.body.classList.add("cw-page");try{CW.init(CW_DATA);}catch(e){(window.PQ_FAILED=window.PQ_FAILED||[]).push("windows: "+e.message);}PQM.init();try{if(CW_DATA.guide)CWGUIDE.init(CW_DATA.guide);}catch(e){(window.PQ_FAILED=window.PQ_FAILED||[]).push("guide: "+e.message);}try{if(window.PQIntro)PQIntro.init();}catch(e){(window.PQ_FAILED=window.PQ_FAILED||[]).push("intro: "+e.message);}</script>\n'
    else:
      tags += '<script>try{PQ.init(PQ_DATA);}catch(e){(window.PQ_FAILED=window.PQ_FAILED||[]).push("game: "+e.message);}PQM.init();try{PQIntro.init();}catch(e){(window.PQ_FAILED=window.PQ_FAILED||[]).push("intro: "+e.message);}</script>\n'
    i = s.rindex('</body>')
    s = s[:i] + tags + s[i:]
    # the "Math tools for this lesson" bar (manipulatives/lesson-tools.js, added to every G4 page on 2 Nov 2026) lives after
    # the sparkle scripts; keep it on every rebuild even when original.html predates it
    TOOLS = '<!-- OAO math tools for this lesson (manipulatives library) -->\n<script src="manipulatives/lesson-tools.js" defer></script>\n'
    if 'manipulatives/lesson-tools.js' not in s:
        i = s.rindex('</body>')
        s = s[:i] + TOOLS + s[i:]
    open(page, 'w', encoding='utf8').write(s)
    print('built', os.path.relpath(page, REPO), 'v=' + v, '%d KB' % (len(s) // 1024))


if __name__ == '__main__':
    main(sys.argv[1])

#!/usr/bin/env python3
"""Check one sparkled lesson before Bethany sees it.   python3 tools/sparkle/check_lesson.py 10-01

FAIL = must fix before showing her. WARN = look at it and decide. Exit code 1 if any FAIL.

 1. JS syntax (page scripts, the lesson file, the shared layer)
 2. Math: answer keys, wrong arithmetic, false unit claims anywhere (page, game, tips, models, video scripts)
 3. "What's Next" names the real next lesson (the 4.10.06 "next unit" bug)
 4. Student words: jargon, slash fractions, "notebook" / "go back", leftover placeholders
 5. Independent Practice overlap: numbers from the IP must not be solved anywhere students are taught
 6. Show What You Know: one answer box per part (a big text box only for a short-answer question)
 7. Videos: think / learn / do (+ optional wrap), each script under 2 minutes, every [ON SCREEN] cue matches a card
 8. Wiring: every model, game window, tip, job target and quest exists
 9. Duplicates across the unit (Math Crew quotes, worked examples) and the lean budget
"""
import glob as _glob, html, json, os, re, subprocess, sys, tempfile


class glob:   # lesson pages only: a renamed page leaves a small forwarding page at its old name (Dec 2026)
    @staticmethod
    def glob(pat):
        return [f for f in _glob.glob(pat) if not (f.endswith('.html') and 'This page has moved' in open(f, encoding='utf8').read(3000))]

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
import unit_check  # noqa: E402

JARGON = ['socratic', 'maintenance', 'fluency', 'reasonableness', 'powers of 10', 'power of 10', 'scaffold', 'cpa',
          'concrete-pictorial', 'pictorial', 'abstract', 'metacognit', 'manipulative', 'benchmark', 'formative',
          'summative', 'mastery', 'rigor', 'dok', 'readiness', 'differentiat', 'remediat', 'enrichment', 'i do, we do',
          'gradual release', 'productive struggle', 'heuristic', 'systematic variation', 'connection forward', 'worked example']
PLACEHOLDERS = ['message from your teacher', 'video-placeholder', '[game mockup]', 'recording script', 'lorem', 'todo', 'tbd',
                'in your notebook', 'go back to', 'click here to']
MAX_WORDS = 230      # a 2-minute script at a calm pace
MAX_PRODUCED = 330   # a produced main video (Learn slot, voiced by ElevenLabs): about 2½ minutes
WANT_WORDS = 160     # most scripts should be shorter
VISIBLE_BUDGET = 2600

res = {'FAIL': [], 'WARN': [], 'ok': []}


def out(kind, msg):
    res[kind].append(msg)


def strip(x):
    x = re.sub(r'<(script|style|svg)\b.*?</\1>', ' ', x, flags=re.S)
    x = re.sub(r'<[^>]+>', ' ', x)
    return re.sub(r'\s+', ' ', html.unescape(x))


def tab(s, name):
    m = re.search(r'<div class="tab-panel[^"]*" id="tab-%s">' % name, s)
    if not m:
        return ''
    nxt = re.search(r'<div class="tab-panel[^"]*" id="tab-', s[m.end():])
    return s[m.start(): m.end() + (nxt.start() if nxt else len(s))]


def main(code):
    uu, ll = code.split('-')
    d = os.path.join(HERE, 'lessons', code)
    page_path = glob.glob(os.path.join(REPO, 'math-lesson-4-%s-%s-*.html' % (uu, ll)))[0]
    s = open(page_path, encoding='utf8').read()
    lesson_js = open(os.path.join(d, 'lesson.js'), encoding='utf8').read()
    video = json.load(open(os.path.join(d, 'video.json'), encoding='utf8'))
    vis = strip(s)

    # 1 JS syntax
    js = '\n;\n'.join(re.findall(r'<script(?![^>]*src)[^>]*>(.*?)</script>', s, re.S))
    for name, src in [('page scripts', js), ('lesson.js', lesson_js)] + [
            (f, open(os.path.join(REPO, 'assets/sparkle', f), encoding='utf8').read()) for f in
            ['pq-art.js', 'pq-engine.js', 'oao-kit.js', 'pq-music.js', 'pq-layer.js']]:
        with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False) as f:
            f.write(src)
        r = subprocess.run(['node', '--check', f.name], capture_output=True, text=True)
        os.unlink(f.name)
        if r.returncode:
            out('FAIL', 'JS syntax error in %s: %s' % (name, next((l for l in r.stderr.splitlines() if 'Error' in l), '?')))
    out('ok', 'JS syntax')

    # 2 math everywhere
    intended = re.findall(r"intendedWrong:\[(.*?)\]", lesson_js)
    intended = re.findall(r"'([^']+)'", intended[0]) if intended else []
    extras = [('lesson.js', lesson_js)] + [('video:' + k, v.get('script', '') + ' ' + json.dumps(v.get('parts', []), ensure_ascii=False))
                                           for k, v in video['slots'].items()]
    n = 0
    for where, kind, claim, ctx in unit_check.scan(s, extras, intended):
        if kind.startswith('INTENDED'):
            out('WARN', 'Wrong on purpose (the story mistake students fix): "%s" [%s]' % (claim, where))
        else:
            n += 1; out('FAIL', '%s [%s]: "%s" …%s…' % (kind, where, claim, ctx.strip()[:120]))
    # answer-key cards (from the lesson checker)
    OPS = {'×': lambda a, b: a * b, '÷': lambda a, b: a / b if b else None, '+': lambda a, b: a + b, '−': lambda a, b: a - b, '-': lambda a, b: a - b}
    N = r'(\d{1,3}(?:,\d{3})+|\d+)'
    for m in re.finditer(r'>\s*(?:<span class="q-num">\w</span>)?[^<>]{0,60}?' + N + r'\s*([×÷+−-])\s*' + N + r'\s*=\s*\?\s*</p>(.{0,1500}?)(?:inline-feedback|</p>|$)', s, re.S):
        a, op, b, rest = m.groups(); tv = re.findall(r'\(this,\s*true[^)]*\)"[^>]*>\s*<div class="big"[^>]*>([^<]*)<', rest)
        if tv:
            want = OPS[op](int(a.replace(',', '')), int(b.replace(',', '')))
            try:
                if float(tv[0].replace(',', '')) != want:
                    out('FAIL', 'ANSWER KEY: "%s %s %s = ?" is keyed to %s (should be %g)' % (a, op, b, tv[0], want))
            except ValueError:
                pass
    if not n:
        out('ok', 'math: every equation and unit claim checks out')

    # 3 What's Next names the real next lesson
    codes = sorted(re.search(r'math-lesson-4-(\d\d)-(\d\d)', p).groups() for p in glob.glob(os.path.join(REPO, 'math-lesson-4-*.html')))
    i = codes.index((uu, ll)); nxt = codes[i + 1] if i + 1 < len(codes) else None
    m = re.search(r"(What's Next|Connection Forward)(.{0,600})", vis)
    if not m:
        out('WARN', 'no What\'s Next section')
    else:
        t = m.group(2).lower()
        if nxt and nxt[0] == uu and re.search(r'next unit', t) and 'unit %d' % int(uu) not in t:
            out('FAIL', "What's Next says \"next unit\" but the next lesson is %s.%s in this unit" % nxt)
        elif nxt and nxt[0] != uu and 'next lesson' in t and 'assessment' not in t and 'test' not in t:
            out('WARN', "What's Next says \"next lesson\"; the unit test comes next, then Unit %d" % int(nxt[0]))
        else:
            out('ok', "What's Next points the right way")

    # 4 student words
    low = vis.lower()
    for w in JARGON:
        if re.search(r'(?<![a-z])' + re.escape(w), low):
            out('FAIL', 'jargon a 4th grader sees: "%s" …%s…' % (w, vis[max(0, low.index(w) - 40): low.index(w) + 40]))
    for w in PLACEHOLDERS:
        body_html = re.sub(r'<(style|script)\b.*?</\1>', ' ', s, flags=re.S).lower()
        if w in low or (w in ('video-placeholder', '[game mockup]') and w in body_html):
            out('FAIL', 'leftover / not allowed: "%s"' % w)
    sl = set(re.findall(r'(?<![\d/])\d{1,2}/\d{1,3}(?![\d/])', vis))
    if sl:
        out('FAIL', 'slash fractions (use the stacked .frac): ' + ', '.join(sorted(sl)[:8]))
    if not any(r.startswith('jargon') or r.startswith('slash') for r in res['FAIL']):
        out('ok', 'student words: no jargon, no slash fractions')

    # 5 IP overlap
    ips = glob.glob(os.path.join(REPO, 'Grade 4', 'Independent Practice Drafts', 'Unit %d' % int(uu), 'math-lesson-4-%s-%s-*.pdf' % (uu, ll)))
    if not ips:
        out('WARN', 'no Independent Practice PDF found to compare against')
    else:
        ip = subprocess.run(['pdftotext', '-enc', 'UTF-8', '-layout', ips[0], '-'], capture_output=True, text=True, encoding='utf8', errors='replace').stdout
        U = r'(?:mm|cm|km|kg|mL|m|g|L|ft|in|yd|mi|lb|oz|gal|qt|pt|c|h|min|s)\b'
        ip_items = set()
        for m in re.finditer(r'\d[\d,]*\s?%s(?:\s?[−\-+×÷]\s?\d[\d,]*\s?%s)?' % (U, U), ip):
            t = re.sub(r'\s+', ' ', m.group(0)).replace('-', '−')
            digits = re.sub(r'\D', '', t)
            if re.search(r'[−+×÷]', t) or (len(digits) >= 3 and digits not in ('100', '1000', '5280')):
                ip_items.add(t)
        teach = strip(s.replace(tab(s, 'assignment'), '')) + ' ' + ' '.join(v.get('script', '') for v in video['slots'].values()) + ' ' + lesson_js
        teach = teach.replace('-', '−')
        hits = sorted(t for t in ip_items if re.search(r'(?<![\d,])' + re.escape(t).replace(r'\ ', r'\s?') + r'(?![\d,])', teach))
        swyk = strip(tab(s, 'assignment'))
        swyk_hits = sorted(t for t in ip_items if t in swyk)
        if hits:
            out('FAIL', 'Independent Practice numbers taught on the page / in the game or videos (gives away the IP): ' + '; '.join(hits[:10]))
        else:
            out('ok', 'no Independent Practice problem is solved where students are taught')
        if swyk_hits:
            out('WARN', 'Show What You Know repeats IP numbers (%s). The IP is the practice; SWYK can use new numbers.' % '; '.join(swyk_hits[:6]))

    # 5b the lesson's own wall-off list (notes.md: lines "wall: 1.3 + 2.4 · 2.6 − 1.4 · …" for the IP and "wall-cc: …"
    #    for the Concept Check and the summative). Unit 13 on: decimal problems the unit-number scan above can't see.
    notes_p = os.path.join(d, 'notes.md')
    if os.path.exists(notes_p):
        nt = open(notes_p, encoding='utf8').read()
        page_js = ' '.join(re.findall(r'<script(?![^>]*src)[^>]*>(.*?)</script>', s, re.S))   # old widget data a student can still open
        teach5 = (strip(s.replace(tab(s, 'assignment'), '')) + ' ' + ' '.join(v.get('script', '') for v in video['slots'].values()) + ' ' + lesson_js + ' ' + page_js).replace('−', '-')
        swyk5 = strip(tab(s, 'assignment')).replace('−', '-')
        def pat(item):
            dm = re.match(r'\s*(\d+)°\s*$', item)       # Unit 15: an angle read or drawn (55°, also "55 degrees")
            if dm: return re.compile(r'(?<![\d.])' + dm.group(1) + r'\s*(?:°|degrees?\b)')
            sm = re.match(r'\s*over (\d+), (up|down) (\d+)\s*$', item)   # Unit 16: a dot-paper step pair
            if sm: return re.compile(r'over\s*' + sm.group(1) + r'\b[,\s]*(?:and\s*)?' + sm.group(2) + r'\s*' + sm.group(3) + r'\b', re.I)
            bm = re.match(r'\s*box\s+(\d+)\s*×\s*(\d+)\s*×\s*(\d+)\s*$', item)   # Unit 17: a box's size, its three edges in any order
            if bm:
                import itertools
                u = r'\s*(?:cm|m|in)?\s*'
                alts = [r'(?<![\d.])' + (u + r'(?:×|x|by|,|and)\s*').join(pm) + r'(?![\d.])' for pm in set(itertools.permutations(bm.groups()))]
                return re.compile('|'.join(alts))
            lm = re.match(r'\s*(\d+) cm\s*$', item)   # Unit 17: an edge total or a wire length (52 cm)
            if lm: return re.compile(r'(?<![\d.])' + lm.group(1) + r'\s*(?:cm|centimeters)\b')
            cm = re.match(r'\s*(\d{1,2}):(\d\d)\s*$', item)   # a clock time
            if cm: return re.compile(r'(?<![\d:])' + cm.group(1) + ':' + cm.group(2) + r'(?!\d)')
            m = re.match(r'\s*([\d.]+)\s*([+−\-×÷])\s*([\d.]+)', item)
            if not m: return None
            a, o, b = m.groups()
            def one(x, y, op):
                return r'(?<![\d.])' + re.escape(x) + r'\s*(?:L|m|kg|dollars|°)?\s*' + op + r'\s*\$?' + re.escape(y) + r'(?![\d]|\.\d)'
            if o in '×÷':   # Unit 14: × and ÷ (a product is walled off in either order: 6 × 0.4 and 0.4 × 6)
                rx = one(a, b, o)
                if o == '×': rx += '|' + one(b, a, '×')
                return re.compile(rx)
            if o == '+' and int(uu) >= 15:   # Unit 15: angle sums are walled in either order (35 + 50 and 50 + 35)
                return re.compile(one(a, b, '\\+') + '|' + one(b, a, '\\+'))
            return re.compile(one(a, b, '\\+' if o == '+' else '-'))
        nwall = 0
        # the whole unit's IP list (tools/sparkle/u<UU>-walls.txt, Unit 14 on): the IP wins on every page, not only its own
        up = os.path.join(HERE, 'u%d-walls.txt' % int(uu))
        if os.path.exists(up):   # sections '# 14.05' apply to that lesson and the ones before it (an earlier IP is done by then)
            sec = None
            for line in open(up, encoding='utf8').read().split('\n'):
                hm = re.match(r'#\s*(\d+)\.(\d+)\s*$', line)
                if hm: sec = (int(hm.group(1)), int(hm.group(2))); continue
                if sec and sec >= (int(uu), int(ll)) and line.startswith('wall'):
                    nt += '\n' + line
                    # a division's check by multiplying gives it away too (7 ÷ 4 = 1.75 is walled with 1.75 × 4)
                    from fractions import Fraction as Fr
                    rev = []
                    for it in line.split(':', 1)[1].split('·'):
                        dm = re.match(r'\s*([\d.]+)\s*÷\s*([\d.]+)\s*$', it)
                        if dm:
                            qv = Fr(dm.group(1)) / Fr(dm.group(2))
                            if (qv * 100).denominator == 1:
                                qs = ('%.2f' % float(qv)).rstrip('0').rstrip('.')
                                rev.append('%s × %s' % (qs, dm.group(2)))
                        # Unit 15: a sum or difference is walled with its check too (120 − 45 = 75: 120 − 75, 45 + 75)
                        am = re.match(r'\s*(\d+)\s*([+−])\s*(\d+)\s*$', it)
                        if am and int(uu) >= 15:
                            x, y = int(am.group(1)), int(am.group(3))
                            if am.group(2) == '+': rev += ['%d − %d' % (x + y, x), '%d − %d' % (x + y, y)]
                            else: rev += ['%d − %d' % (x, x - y), '%d + %d' % (y, x - y)]
                    if rev:
                        nt += '\n' + line.split(':', 1)[0] + ': ' + ' · '.join(rev)
        for kind in ('wall', 'wall-cc'):
            for line in re.findall(r'^%s:(.*)$' % kind, nt, re.M):
                for item in re.split(r'\s[·;]\s', line):
                    rx = pat(item.replace('$', ''))
                    if not rx: continue
                    nwall += 1
                    if rx.search(teach5):
                        out('FAIL', 'wall-off (%s) problem appears where students are taught: %s' % (kind, item.strip()))
                    elif rx.search(swyk5):
                        out('FAIL' if kind == 'wall-cc' else 'WARN', 'wall-off (%s) problem appears in Show What You Know: %s' % (kind, item.strip()))
        if nwall:
            out('ok', 'wall-off list: %d IP / CC / SA problems kept off the page' % nwall)

    # 6 SWYK answer boxes
    a = tab(s, 'assignment')
    for qb in re.findall(r'<div class="q-block">.*?(?=<div class="q-block">|<div class="activity|<div class="gathered-box|$)', a, re.S):
        if '<textarea' in qb and 'short-answer' not in qb:
            out('FAIL', 'Show What You Know uses a big text box (give each part its own answer box, or mark a real short answer with class "short-answer"): ' + strip(qb)[:80])
        parts = re.findall(r'\(([a-h])\)', strip(qb))
        if len(parts) > 1 and qb.count('class="ans-box"') < len(set(parts)):
            out('FAIL', 'a problem has parts %s but fewer answer boxes' % ','.join(sorted(set(parts))))
    out('ok', 'Show What You Know answer boxes checked')

    # 7 videos
    slots = video['slots']
    names = list(slots)
    # From 4.11.04 on a classical lesson has ONE video, the produced Learn video (Bethany, 9 + 27 Nov 2026): the first
    # voiced window is the Warm-Up's media and the wrap window closes the lesson. 4.11.01-03 keep the four they already have.
    classical = 'var CW_DATA' in lesson_js
    if [n for n in names if n not in ('think', 'learn', 'do', 'wrap')]:
        out('FAIL', 'video slots must be think, learn, do (+ optional wrap); found ' + ', '.join(names))
    elif classical and names == ['learn']:
        out('ok', 'one produced video: the Learn video (no Think, Do or Wrap video)')
    elif not all(k in names for k in ('think', 'learn', 'do')):
        out('FAIL', 'video slots must be think, learn, do (+ optional wrap); found ' + ', '.join(names))
    # math videos teach on boards (tools/sparkle/boards.js): Learn and Do each show and draw on at least one
    for n in ('learn', 'do'):
        if n in slots and not slots[n].get('produced') and not any(p.get('kind') in ('board', 'live') for p in slots[n].get('parts', [])) and not (n == 'do' and slots[n].get('screen')):
            out('FAIL', 'the "%s" video has no board to draw on (add "kind":"board" parts and run node tools/sparkle/boards.js %s)' % (n, code))
    for n, v in slots.items():
        bds = [p for p in v.get('parts', []) if p.get('kind') == 'board']
        for p in bds:
            if not os.path.exists(os.path.join(REPO, 'assets', 'video', 'boards', code, p.get('pic', '') + '.png')):
                out('FAIL', 'video "%s": board "%s" has no picture yet (node tools/sparkle/boards.js %s)' % (n, p.get('label'), code))
        sc = v.get('script', '')
        for p in bds:
            m = re.search(r'\[ON SCREEN:[^\]]*' + re.escape(p.get('label', '')) + r'[^\]]*\]\s*((?:[^\[\n]*\n\s*){0,2})(\S.{0,8})', sc)
            if m and not m.group(2).startswith('[DRAW'):  # one spoken "you try" line between the cue and the DRAW is fine
                out('WARN', 'video "%s": board "%s" has no [DRAW: …] direction right after its cue' % (n, p.get('label')))
        for p in [p for p in v.get('parts', []) if p.get('kind') == 'live']:
            if not re.search(r"\b%s\s*:\s*bind\(" % re.escape(p.get('model', '')), lesson_js):
                out('FAIL', 'video "%s": live board "%s" names model "%s", which this lesson does not have' % (n, p.get('label'), p.get('model')))
            m = re.search(r'\[ON SCREEN:[^\]]*' + re.escape(p.get('label', '')) + r'[^\]]*\]\s*(\S.{0,6})', sc)
            if m and not m.group(1).startswith('[DO'):
                out('WARN', 'video "%s": live board "%s" has no [DO: …] direction right after its cue' % (n, p.get('label')))
    page_slots = re.findall(r'class="pq-vslot" data-slot="([a-z]+)"', s)
    for n in names:
        if n not in page_slots:
            out('FAIL', 'video slot "%s" is in video.json but not on the page' % n)
    for n in page_slots:
        if n not in slots:
            out('FAIL', 'page has a video slot "%s" with no script' % n)
    for n, v in slots.items():
        sc = v.get('script', '')
        w = len(re.sub(r'\[(?:ON SCREEN|DRAW|DO):[^\]]*\]', '', sc).split())  # pen and hands-on directions aren't spoken
        moves = sum(len([x for x in re.split(r'[.;]\s+', d) if x.strip()]) for d in re.findall(r'\[DO:([^\]]*)\]', sc))
        w += 8 * moves  # each live-board move costs about 4 s of silence: budget it as 8 words
        if moves and w > MAX_WORDS:
            out('FAIL', 'video "%s" is over 2 minutes once its %d live-board moves are counted (about 4 s each)' % (n, moves))
        if v.get('produced'):   # the produced main video (Learn slot, classical skill § 8): up to about 2½ minutes, narrated by voices
            if w > MAX_PRODUCED:
                out('FAIL', 'produced video "%s" is %d words (over about 2½ minutes; keep it under %d)' % (n, w, MAX_PRODUCED))
            continue
        if w > MAX_WORDS:
            out('FAIL', 'video "%s" is %d words (over 2 minutes; keep it under %d)' % (n, w, MAX_WORDS))
        elif w > WANT_WORDS:
            out('WARN', 'video "%s" is %d words (about %d s); shorter is better' % (n, w, w * 60 // 120))
        labels = {re.sub(r'[^\w\s]', '', p.get('label', '')).strip().lower() for p in v.get('parts', [])}
        for cue in re.findall(r'\[ON SCREEN:\s*([^\]]+)\]', sc):
            for c in cue.split('·'):
                c2 = re.sub(r'[^\w\s]', '', c).strip().lower()
                if c2 and c2 not in labels and c2 != 'confetti':
                    out('FAIL', 'video "%s": [ON SCREEN: %s] matches no card label (%s)' % (n, c.strip(), ', '.join(sorted(labels))))
    out('ok', 'video plan: %s · %s words' % (', '.join(names), ', '.join(str(len(re.sub(r'\[(?:ON SCREEN|DRAW|DO):[^\]]*\]', '', v.get('script', '')).split())) for v in slots.values())))

    # 8a voiced windows: once a character speaks in a window, every line of theirs has a clip, explore spots included.
    # A silent line reads as "the sound broke" (pilot-week feedback, 10 Nov 2026: Leonardo went quiet after the first scene).
    if 'var CW_DATA' in lesson_js:
        sys.path.insert(0, os.path.join(HERE, 'voice'))
        import voice  # noqa: E402
        have = voice.have(code); voiced = {re.sub(r'-[0-9a-f]{8}\.mp3.*$', '', f) for f in have.values()}
        for l in voice.lines(code):
            if l['who'] in voiced and l['key'] not in have:
                out('FAIL', 'silent window line (%s has a voice, this line has no clip; voice.py lines %s --missing): %s' % (l['who'], code, l['t'][:70]))
            elif l['who'] in voiced:
                f = os.path.join(REPO, 'assets/audio/lessons', code, have[l['key']].split('?')[0])
                if not os.path.exists(f): out('FAIL', 'voice clip missing on disk: %s' % f)
    # 8 wiring
    # every task opens with its "You will / Why" box (aims.json, Dec 2026); only "What's Next" is not a task
    for tid, body in re.findall(r'<div class="activity[^"]*" id="(mk-[\w-]+)"[^>]*>.*?<div class="activity-body">(.{0,40})', s, re.S):
        if tid != 'mk-next' and not body.startswith('<div class="cw-aim"'):
            out('FAIL', 'task %s has no "You will / Why" box (add it to aims.json)' % tid)
    mounted = set(re.findall(r'data-mk-model="(\w+)"', s))
    defined = set(re.findall(r'(\w+):bind\(', lesson_js)) | set(re.findall(r'models:\{([^}]*)\}', lesson_js) and re.findall(r'(\w+):', re.findall(r'models:\{([^}]*)\}', lesson_js)[0]))
    for m in sorted(mounted - defined):
        out('FAIL', 'model "%s" is on the page but not in PQ_LESSON.models' % m)
    for m in sorted(defined - mounted):
        out('WARN', 'model "%s" is defined but not on the page' % m)
    quests = set(re.findall(r'data-quest="(\w+)"', s))
    qdef = set(re.findall(r"D\.quests\.(\w+)\s*=", lesson_js)) | set(re.findall(r"quests\[['\"](\w+)['\"]\]\s*=", lesson_js))
    for q in sorted(quests - qdef):
        out('FAIL', 'game window "%s" has no quest in PQ_DATA.quests' % q)
    classical = 'var CW_DATA' in lesson_js   # the classical-guide layer: the guide's cast lives in cw-art.js
    cast = set(re.findall(r"names:\{([^}]*)\}", open(os.path.join(REPO, 'assets', 'sparkle', 'cw-art.js'), encoding='utf8').read())[0].replace("'", '').replace(' ', '').split(',')) if classical else set()
    cast = {c.split(':')[0] for c in cast}
    wins = set(re.findall(r'class="cw-slot" data-win="(\w+)"', s))
    for w in sorted(wins):
        if not re.search(r"\b%s:\{title:" % w, lesson_js):
            out('FAIL', 'workshop window "%s" has no entry in CW_DATA.windows' % w)
    for who in set(re.findall(r'class="mk-tip" data-who="(\w+)"', s)):
        if classical and who in cast:
            continue
        if who != 'opti' and not re.search(r"id:'%s'[^}]*look:" % who, lesson_js):
            out('FAIL', 'tip-giver "%s" has no pixel character (needs an npc with a look)' % who)
    for go in re.findall(r"go:'([^']+)'", lesson_js):
        sel = go.replace("\\'", "'")
        idm = re.match(r'#([\w-]+)$', sel)
        if idm and 'id="%s"' % idm.group(1) not in s:
            out('FAIL', 'job target %s is not on the page' % sel)
    if len(quests) > 6:
        out('WARN', '%d game windows; 3–5 keeps the page calm' % len(quests))
    out('ok', 'wiring: %d models, %d game windows%s' % (len(mounted), len(quests), (', %d workshop windows' % len(wins)) if classical else ''))


    # 8b helpers (the social studies set): hint ladders, writing help, defined words
    boxes = [i for i in re.findall(r'<textarea class="journal-box"[^>]*id="([\w-]+)"', s) if 'readonly' not in re.search(r'<textarea[^>]*id="%s"[^>]*>' % i, s).group(0)]
    wr = set(re.findall(r"'(journal-[\w-]+)':\{min:", lesson_js))
    for b in boxes:
        if b not in wr:
            out('WARN', 'writing box #%s has no word counter / "Your answer needs" chips (PQ_LESSON.writing)' % b)
    nq = len(re.findall(r'<div class="q-block">', tab(s, 'assignment')))
    nh = len(re.findall(r"sel:'#tab-assignment \.q-block'", lesson_js))
    if nh < nq:
        out('WARN', '%d Show What You Know problems but %d hint ladders (PQ_LESSON.hints)' % (nq, nh))
    for rung_set in re.findall(r"rungs:\[(.*?)\]\}", lesson_js, re.S):
        if len(re.findall(r"'(?:[^'\\]|\\.)*'", rung_set)) != 3:
            out('WARN', 'a hint ladder without exactly 3 rungs')
    if not re.search(r"words:\[\{w:", lesson_js):
        out('WARN', 'no new words defined in the sentence (PQ_LESSON.words)')
    # 9b readiness: the Warm-Up must not need today's new skill (Bethany, 27 Oct 2026)
    think = re.search(r"function modelThink\(m\)\{(.*?)\n\}", lesson_js, re.S)
    if think and re.search(r"question:'[^']*\bin (centimeters|meters|grams|kilograms|milliliters|liters|inches|feet|ounces|pounds|cups|minutes|seconds)\?'", think.group(1)):
        out('WARN', 'READINESS: the Think question asks for one unit only ("in centimeters?"), which pushes every student into one method before Learn. Ask "How long…?" with a box per unit (units:[...]).')
    mm = re.search(r"OAOKit\.mentalMath\(m,\{[^}]*?name:'([^']*)'", lesson_js)
    if mm and re.search(r'next|regroup|trade', mm.group(1), re.I) and code.endswith('-01'):
        out('WARN', 'READINESS: the first lesson of a unit warms up with "%s", which uses the unit\'s new skill. Warm up with something students already know (check the chapter notes).' % mm.group(1))
    # Mental Math: 3 problems max; a number-bond strategy gives every problem a blank bond (Bethany, 3 Nov 2026)
    mmb = re.search(r"OAOKit\.mentalMath\(m,\{(.*?)\}\);", lesson_js, re.S)
    if mmb:
        nprob = len(re.findall(r"\{q:'", mmb.group(1).split('problems:', 1)[-1]))
        if nprob > 3:
            out('WARN', 'Mental Math has %d problems; 3 at most' % nprob)
        if 'bond:' in mmb.group(1).split('problems:', 1)[0] and "work:'bond'" not in mmb.group(1):
            out('WARN', "Mental Math teaches a number bond but the problems have no blank bonds (add work:'bond')")
    if re.search(r"(in|from) (third|3rd|second|2nd) grade", strip(tab(s, 'warmup')), re.I):
        out('WARN', 'READINESS: the Warm-Up says students learned something in an earlier grade. Check it against the chapter notes (4.10.01 said this about millimeters, which are new in Lesson 1).')
    out('ok', 'readiness checks run (Think answer format, warm-up strategy, prior-grade claims)')
    if re.search(r"var IDLE=\{", lesson_js) and not (re.search(r"var HELLO=\{", lesson_js) and re.search(r"var CREW_TAUGHT='j\d'", lesson_js)):
        out('FAIL', 'READINESS: the Math Crew\'s method lines (IDLE) play before the page teaches them. Add HELLO (hello + today\'s place, no math) and CREW_TAUGHT (the Learn job that teaches the methods).')
    out('ok', 'helpers: %d writing boxes with chips, %d hint ladders, %d defined words' % (len(wr), len(re.findall(r'rungs:\[', lesson_js)), len(re.findall(r"\{w:'", lesson_js))))
    # 9 duplicates across the unit + lean budget
    words = len(vis.split())
    (out('WARN', 'about %d words on the page (budget ~%d)' % (words, VISIBLE_BUDGET)) if words > VISIBLE_BUDGET
     else out('ok', 'about %d words on the page' % words))
    mine = set(re.findall(r'class="bubble-text">\s*"?([^<]{30,})<', s))
    for p in glob.glob(os.path.join(REPO, 'math-lesson-4-%s-*.html' % uu)):
        if p == page_path:
            continue
        other = open(p, encoding='utf8').read()
        for q in mine:
            if q in other:
                out('FAIL', 'Math Crew quote copied from %s: "%s…"' % (os.path.basename(p), q[:60]))

    for k in ('FAIL', 'WARN', 'ok'):
        for m in res[k]:
            print('%-4s %s' % (k, m))
    print('\n%d FAIL · %d WARN' % (len(res['FAIL']), len(res['WARN'])))
    sys.exit(1 if res['FAIL'] else 0)


if __name__ == '__main__':
    main(sys.argv[1])

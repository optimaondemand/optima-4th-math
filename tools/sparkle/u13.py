"""Shared helpers for the Unit 13 (adding and subtracting decimals) classical lessons — 4.13.01 .. 4.13.07.
Guide: Simon Stevin in Christoffel Plantijn's print shop, Leiden 1585 (De Thiende). The page thread is Mia's class party.

A lesson's make.py does:

    import u13
    U = u13.start(globals(), dict(eq_title=..., eq_art=..., eq_note=..., objectives=[...],
                                  facts=[('0.6 = ? tenths','6'), ...], facts_title='...', turnin=[...3 lines...]))
    ... build the three panels with U.act / U.job / U.jbox / U.bub / U.station / U.crew ...

The page surgery is Unit 12's (u12.U12), plus what every October Unit 13 page needs: its one-minute timed check becomes
the ordinary fact warm-up, its turn-in lines are replaced whatever they said, and "What's Next" speaks of Unit 13.
The pictures here are static twins of the Unit 13 tools, drawn with Unit 12's pieces (a tenth is a sky-blue part,
a whole is the deep-blue rod, a hundredth is a small square).
"""
import re
import u12

NAVY = u12.NAVY; BLUE = u12.BLUE; SKY = u12.SKY; EDGE = u12.EDGE; RED = u12.RED
frac = u12.frac
svg_board = u12.svg_board
svg_line = u12.svg_line


def svg_pitchers(whole, t, alt=''):
    """`whole` full 1-liter pitchers and one pitcher with `t` of ten bands (twin of the Punch Pitcher)."""
    band = 12; jw = 34; pad = 6; gap = 10; H = band * 10
    n = whole + 1; W = pad * 2 + n * jw + (n - 1) * gap; g = ''
    for k in range(n):
        x = pad + k * (jw + gap); full = k < whole; fill = 10 if full else t
        g += '<rect x="%d" y="%d" width="%d" height="%d" fill="#fff" stroke="%s" stroke-width="2"/>' % (x, pad + 10, jw, H, NAVY)
        for b in range(fill):
            y = pad + 10 + H - (b + 1) * band
            g += '<rect x="%d" y="%d" width="%d" height="%d" fill="%s"/>' % (x + 1, y, jw - 2, band, BLUE if full else SKY)
        for b in range(1, 10):
            g += '<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="%s" stroke-width="1"/>' % (x, pad + 10 + b * band, x + jw, pad + 10 + b * band, EDGE)
        g += '<text x="%d" y="%d" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="9" fill="%s">1 L</text>' % (x + jw / 2, pad + 7, NAVY)
    return '<svg viewBox="0 0 %d %d" class="mk-svg" role="img" aria-label="%s">%s</svg>' % (W, H + pad * 2 + 10, alt or 'Pitchers marked in ten bands', g)


def svg_tray(w, t, h=None, alt='', coins=False):
    """A counting tray: `w` wholes, `t` loose tenths and (optional) `h` loose hundredths (twin of OAOKit.placeTray)."""
    pad = 6; cell = 14; colw = cell * 10 + 10; ncol = 3 if h is not None else 2; W = pad * 2 + 70 + (ncol - 1) * (colw + 8); Ht = 64
    g = ''
    names = ['dollars', 'dimes', 'pennies'] if coins else ['wholes', 'tenths', 'hundredths']
    x = pad
    g += '<rect x="%d" y="%d" width="62" height="%d" fill="#fff" stroke="%s" stroke-width="2" rx="6"/>' % (x, pad, Ht, NAVY)
    for k in range(w):
        yy = pad + 18 + k * 12
        if coins:
            g += '<rect x="%d" y="%d" width="40" height="10" fill="#cfe3c6" stroke="#5c8a55"/>' % (x + 10, yy)
        else:
            for c in range(10):
                g += '<rect x="%d" y="%d" width="4" height="10" fill="%s"/>' % (x + 8 + c * 5, yy, BLUE)
    g += '<text x="%d" y="%d" font-family="Nunito" font-weight="800" font-size="9" fill="%s">%s</text>' % (x + 6, pad + 11, NAVY, names[0])
    for ci, (n, tall) in enumerate([(t, 30), (h, 14)][:ncol - 1]):
        x = pad + 70 + ci * (colw + 8)
        g += '<rect x="%d" y="%d" width="%d" height="%d" fill="#fff" stroke="%s" stroke-width="2" rx="6"/>' % (x, pad, colw, Ht, NAVY)
        g += '<text x="%d" y="%d" font-family="Nunito" font-weight="800" font-size="9" fill="%s">%s</text>' % (x + 6, pad + 11, NAVY, names[ci + 1])
        for k in range(10):
            g += '<rect x="%d" y="%d" width="%d" height="%d" fill="%s" stroke="%s" stroke-width="0.6"/>' % (x + 5 + k * cell, pad + 18, cell, tall, SKY if k < n else '#fff', EDGE)
    return '<svg viewBox="0 0 %d %d" class="mk-svg" role="img" aria-label="%s">%s</svg>' % (W, Ht + pad * 2, alt or 'A counting tray', g)


def svg_column(a, b, op, ans=None, carry=(), tops=None, alt='', pad_zero=False):
    """A static column problem (twin of OAOKit.columnForm): `a` over `b`, the point lined up, carries or regrouped
    digits written above (carry = positions from the right that get a small 1; tops = {pos: 'n'} new top digits)."""
    da = a; db = b
    pa = len(a.split('.')[1]) if '.' in a else 0; pb = len(b.split('.')[1]) if '.' in b else 0; P = max(pa, pb)
    def cols(x, p):
        w, _, f = x.partition('.'); f = f + ('_' * (P - len(f)))
        return list(w), list(f)
    wa, fa = cols(a, pa); wb, fb = cols(b, pb)
    wr, fr = (cols(ans, P) if ans else ([], []))
    nw = max(len(wa), len(wb), len(wr))
    cw = 22; x0 = 26; Wd = x0 + (nw + P) * cw + 14 + 10
    def row(wl, fl, y, col=NAVY):
        g = ''
        for i, d in enumerate(wl):
            x = x0 + (nw - len(wl) + i) * cw
            g += '<text x="%d" y="%d" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="20" fill="%s">%s</text>' % (x + cw / 2, y, col, d)
        xp = x0 + nw * cw
        g += '<text x="%d" y="%d" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="20" fill="%s">.</text>' % (xp + 7, y, col)
        for i, d in enumerate(fl):
            x = xp + 14 + i * cw
            if d == '_':
                g += '<text x="%d" y="%d" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="20" fill="%s">%s</text>' % (x + cw / 2, y, '#C2415B', '0' if pad_zero else '')
            else:
                g += '<text x="%d" y="%d" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="20" fill="%s">%s</text>' % (x + cw / 2, y, col, d)
        return g
    def xpos(pos):   # pos counted from the right: 0 = last decimal place
        idx = (nw + P - 1) - pos
        return x0 + idx * cw + (14 if idx >= nw else 0) + cw / 2
    g = ''
    for pos in carry:
        g += '<text x="%d" y="16" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="13" fill="#B5541F">1</text>' % xpos(pos)
    for pos, v in (tops or {}).items():
        g += '<text x="%d" y="16" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="12" fill="#B5541F">%s</text>' % (xpos(pos), v)
        g += '<line x1="%d" y1="34" x2="%d" y2="22" stroke="%s" stroke-width="2"/>' % (xpos(pos) - 7, xpos(pos) + 7, RED)
    g += row(wa, fa, 40) + row(wb, fb, 66)
    g += '<text x="10" y="66" font-family="Nunito" font-weight="900" font-size="20" fill="%s">%s</text>' % (NAVY, '+' if op == '+' else '−')
    g += '<line x1="6" y1="74" x2="%d" y2="74" stroke="%s" stroke-width="2.5"/>' % (Wd - 4, NAVY)
    if ans:
        g += row(wr, fr, 98, BLUE)
    return '<svg viewBox="0 0 %d %d" class="mk-svg" role="img" aria-label="%s" style="max-width:%dpx">%s</svg>' % (Wd, 106 if ans else 80, alt or ('%s %s %s in columns' % (a, op, b)), Wd * 2, g)


class U13(u12.U12):
    def answer_boxes(self):
        """The October Unit 13 pages write restore + gather with function(){}: make both include the per-part answer boxes."""
        import sparkle_lib as L
        G = self.G
        a1 = "function restoreJournals(){document.querySelectorAll('textarea.journal-box').forEach(function(t){"
        assert G['s'].count(a1) == 1, 'restore anchor'
        G['s'] = G['s'].replace(a1, "function restoreJournals(){document.querySelectorAll('textarea.journal-box, input.ans-box').forEach(function(t){")
        a2 = "document.querySelectorAll('textarea.journal-box').forEach(function(t){ out += t.dataset.label + '\\n' + (t.value.trim() || '[No answer yet]') + '\\n\\n'; });"
        assert G['s'].count(a2) == 1, 'gather anchor'
        G['s'] = G['s'].replace(a2, L.GATHER_FIX)
        # The October gatherExtra reads its own answer inputs (#sw1, #sw2 …); the classical panels replace them, so it threw and
        # Gather My Answers, Copy and Download all stopped on every 13.x–15.x page (Dec 2026 audit). Empty it when an id it
        # reads is no longer on the page (the per-part answer boxes above are gathered instead).
        import re as _re
        m = _re.search(r'function gatherExtra\(\)\s*\{', G['s'])
        if m:
            j = m.end(); depth = 1
            while depth and j < len(G['s']):
                depth += {'{': 1, '}': -1}.get(G['s'][j], 0); j += 1
            ids = _re.findall(r'getElementById\(["\']([\w-]+)["\']\)', G['s'][m.start():j])
            if any(('id="%s"' % i) not in G['s'] and ("id='%s'" % i) not in G['s'] for i in ids):
                G['s'] = G['s'][:m.start()] + "function gatherExtra(){return '';}" + G['s'][j:]

    def whats_next(self, text, sub='Coming up in Unit 13'):
        return ('<div class="activity bl-slate" id="mk-next" style="margin-top:18px;border-left-color:#0E8A8C;"><div class="activity-head">'
                '<div class="activity-num" style="background:#0E8A8C;color:#fff;">🗺️</div><div><div class="activity-title">What\'s Next</div>'
                '<div class="activity-sub">%s</div></div></div><div class="activity-body"><p>%s</p></div></div>') % (sub, text)


def start(G, C):
    """The shared page surgery for an October Unit 13 page. Call once, at the top of a make.py."""
    U = U13(G, C)
    rep = G['rep']; replace_block = G['replace_block']; sub = G['sub']; re_ = G['re']

    for mk in ['<div class="quote-strip">', '<div class="standards-toggle-bar"', '<div class="info-strip">',
               '<div class="explorer-strip">', '<div class="need-strip">']:
        replace_block(mk, '')

    s = G['s']; m = re_.search(r'<div class="intro-2col">', s); i = m.start(); j = G['block_end'](s, i)
    objs = ''.join('<div class="obj-line"><span class="obj-icon">%s</span><span>%s</span></div>' % (ic, tx) for ic, tx in C['objectives'])
    INTRO = ('<div class="intro-2col"><div class="intro-card theme-question"><div class="intro-card-head"><div class="intro-card-head-icon">❓</div>'
             '<div><div class="intro-card-head-label">Essential Question</div><div class="intro-card-head-title">%s</div></div></div>'
             '<div class="intro-card-body cw-eq-body">%s<p class="pq-eq-note" style="margin-top:6px;">%s</p></div></div>'
             '<div class="intro-card theme-objectives"><div class="intro-card-head"><div class="intro-card-head-icon">🎯</div>'
             '<div><div class="intro-card-head-label">Today\'s Objectives</div><div class="intro-card-head-title">You will…</div></div></div>'
             '<div class="intro-card-body">%s</div></div></div>') % (C['eq_title'], C['eq_art'], C['eq_note'], objs)
    G['s'] = s[:i] + '<details class="pq-intro" open><summary>❓ Essential Question &amp; 🎯 Objectives</summary>' + INTRO + '</details>' + s[j:]

    # the one-minute timed check becomes the ordinary fact warm-up (answers save, a blank does not score, fix and check again)
    rep('data-timed="true"', 'data-timed="false"')
    rep('<button class="fluency-check-btn" disabled="" id="fluencyCheckBtn"', '<button class="fluency-check-btn" id="fluencyCheckBtn"')
    rep('<div class="fluency-head-icon">⏳</div>', '<div class="fluency-head-icon">✍️</div>')
    replace_block('<div class="fluency-timer-ui">', '')
    sub(r'<p class="fluency-instructions">[^<]*</p>',
        lambda mm: '<p class="fluency-instructions">A quick warm-up. Type each answer, then press Check. '
                   'You can fix and check again.</p>')
    s = G['s']; i = s.index('<div class="fluency-grid" id="fluencyGrid">'); j = G['block_end'](s, i)
    def item(q, a):
        lab = q if '?' in q else q + ' ='
        return ('<div class="fluency-item"><span class="fluency-q">%s</span><input autocomplete="off" class="fluency-input" '
                'data-answer="%s" inputmode="numeric" type="text" aria-label="%s"/></div>\n') % (lab, a, q.replace('?', 'what number'))
    G['s'] = s[:i] + '<div class="fluency-grid" id="fluencyGrid">' + ''.join(item(q, a) for q, a in C['facts']) + '</div>' + s[j:]
    sub(r'<div class="fluency-head-label">[^<]*</div><div class="fluency-head-title">[^<]*</div>',
        lambda mm: '<div class="fluency-head-label">FACT WARM-UP</div><div class="fluency-head-title">%s</div>' % C['facts_title'])
    sub(r'var FLUENCY_TITLE = "[^"]*";', lambda mm: 'var FLUENCY_TITLE = "%s";' % C['facts_title'])
    # drift 1 + 8: the journal label still named the October one-minute check; the save note said the tools don't save
    sub(r'data-label="Fluency Warm-Up \([^)"]*\)"', lambda mm: 'data-label="Fluency Warm-Up (%s)"' % C['facts_title'])
    sub(r'<p class="practice-note">[^<]*</p>',
        lambda mm: '<p class="practice-note">Your work on this page saves on this computer as you go: the tools, the jobs and your written answers.</p>')
    rep('onclick="switchTab(\'learn\')">📐 Learn ', 'onclick="switchTab(\'learn\')">📐 Lesson ')

    # the turn-in checklist: whatever three lines the October page had, in this lesson's words
    TURNIN = U.grab('<div class="turn-in-card">')
    old = re_.findall(r'<span class="turn-in-check"></span><span>([^<]*)</span>', TURNIN)
    assert len(old) == 3, 'expected three turn-in lines, found %d' % len(old)
    for a, b in zip(old, C['turnin']):
        TURNIN = TURNIN.replace('<span>%s</span>' % a, '<span>%s</span>' % b, 1)
    U.GATHER = U.grab('<div class="gathered-box">')
    U.TURNIN = TURNIN
    U.FL = U.grab('<div class="fluency-box"')
    # the October widget (ppRender, ttRender …) is replaced by the kit tool: its render call goes from initLesson
    sub(r'function initLesson\(\)\{ restoreJournals\(\); updateProgress\(\); \w+Render\(\); \}',
        lambda mm: 'function initLesson(){ restoreJournals(); updateProgress(); }')
    G['s'] = G['s'].replace('© 2025 Optima Academy Online', '© 2026 Optima Academy Online')
    return U

"""Shared helpers for the Unit 12 (decimals) classical lessons — 4.12.02 .. 4.12.08.

A lesson's make.py does:

    import u12
    U = u12.start(globals(), dict(eq_title=..., eq_art=..., eq_note=..., objectives=[...],
                                  facts=[('2 x 3','6'), ...], facts_title='The Twos',
                                  turnin=[...3 lines...]))
    ... build the three panels with U.act / U.job / U.jbox / U.bub / U.station ...
    U.panel('warmup', ...)

Everything here is lesson-agnostic: the page surgery that is identical on all seven pages, plus the three
Unit 12 pictures (rod, board, line) drawn to the same scale as the kit tools a student actually uses.
"""
import re

NAVY = '#0E2A4A'; BLUE = '#1A6B8E'; SKY = '#55C8E8'; EDGE = '#9fb9c8'; RED = '#9e4552'


# ── the unit's three pictures (static twins of the kit tools; a tenth is 20 px wide in every one) ──
def svg_strip(whole, t, alt='', q=False):
    """`whole` full rods + a 1x10 strip with `t` of ten parts shaded (twin of OAOKit.tenthsStrip)."""
    cell = 20; H = 40; pad = 6; wcell = 11
    ww = whole * (wcell + 2); sw = cell * 10
    W = pad * 2 + ww + (14 if whole > 0 else 0) + sw
    x0 = pad; g = ''
    for i in range(whole):
        g += '<rect x="%d" y="%d" width="%d" height="%d" fill="%s" stroke="%s" stroke-width="2"/>' % (x0 + i * (wcell + 2), pad, wcell, H, BLUE, NAVY)
    if whole > 0:
        g += '<text x="%d" y="%d" font-family="Nunito" font-weight="900" font-size="18" fill="%s">+</text>' % (x0 + ww + 5, pad + H // 2 + 6, BLUE); x0 += ww + 14
    g += '<rect x="%d" y="%d" width="%d" height="%d" fill="#fff" stroke="%s" stroke-width="2"/>' % (x0, pad, sw, H, NAVY)
    for c in range(10):
        if c < t:
            g += '<rect x="%d" y="%d" width="%d" height="%d" fill="%s"/>' % (x0 + c * cell, pad, cell, H, SKY)
        g += '<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="%s" stroke-width="1"/>' % (x0 + c * cell, pad, x0 + c * cell, pad + H, EDGE)
    if q:
        g += '<text x="%d" y="%d" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="20" fill="%s">?</text>' % (x0 + sw / 2, pad + H / 2 + 7, BLUE)
    return '<svg viewBox="0 0 %d %d" class="mk-svg" role="img" aria-label="%s">%s</svg>' % (W, H + pad * 2, alt or 'One rod in ten equal parts', g)


def svg_board(whole, h, alt='', q=False):
    """`whole` small full boards + a 10x10 board with `h` of a hundred squares shaded, column by column
    (twin of OAOKit.hundredthsBoard: a full column is a whole tenth and takes the deeper rod blue)."""
    cell = 20; pad = 6; side = cell * 10; wside = 40
    ww = whole * (wside + 4)
    W = pad * 2 + ww + (14 if whole > 0 else 0) + side
    x0 = pad; g = ''
    for i in range(whole):
        g += '<rect x="%d" y="%d" width="%d" height="%d" fill="%s" stroke="%s" stroke-width="2"/>' % (x0 + i * (wside + 4), pad + (side - wside) / 2, wside, wside, BLUE, NAVY)
    if whole > 0:
        g += '<text x="%d" y="%d" font-family="Nunito" font-weight="900" font-size="18" fill="%s">+</text>' % (x0 + ww + 3, pad + side / 2 + 6, BLUE); x0 += ww + 14
    g += '<rect x="%d" y="%d" width="%d" height="%d" fill="#fff" stroke="%s" stroke-width="2"/>' % (x0, pad, side, side, NAVY)
    for c in range(10):
        full = h >= (c + 1) * 10
        for r in range(10):
            if c * 10 + r < h:
                g += '<rect x="%d" y="%d" width="%d" height="%d" fill="%s"/>' % (x0 + c * cell, pad + r * cell, cell, cell, BLUE if full else SKY)
    for k in range(11):
        g += '<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="%s" stroke-width="1"/>' % (x0 + k * cell, pad, x0 + k * cell, pad + side, EDGE)
        g += '<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="%s" stroke-width="1"/>' % (x0, pad + k * cell, x0 + side, pad + k * cell, EDGE)
    if q:
        g += '<text x="%d" y="%d" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="26" fill="%s">?</text>' % (x0 + side / 2, pad + side / 2 + 9, BLUE)
    return '<svg viewBox="0 0 %d %d" class="mk-svg" role="img" aria-label="%s">%s</svg>' % (W, side + pad * 2, alt or 'One whole in one hundred equal squares', g)


def svg_line(left, right, at=None, alt='', stake=(), half=None):
    """A measuring line cut into ten equal steps, ends labelled `left` and `right`
    (twin of OAOKit.tenthsLine). `at` = steps from the left end for the red mark."""
    seg = 20; pad = 26; H = 56; W = pad * 2 + seg * 10; y = 30
    g = '<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="%s" stroke-width="3"/>' % (pad, y, pad + seg * 10, y, NAVY)
    for i in range(11):
        x = pad + i * seg
        end = (i == 0 or i == 10)
        col = BLUE if i in stake else (RED if half == i else (NAVY if end else EDGE))
        g += '<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="%s" stroke-width="%d"/>' % (x, y - (12 if end else 8), x, y + (12 if end else 8), col, 3 if end or i in stake or half == i else 2)
    for i, lab in ((0, left), (10, right)):
        g += '<text x="%d" y="%d" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="12" fill="%s">%s</text>' % (pad + i * seg, y + 26, NAVY, lab)
    if at is not None:
        x = pad + at * seg
        g += '<polygon points="%d,%d %d,%d %d,%d" fill="%s"/>' % (x, y - 14, x - 5, y - 24, x + 5, y - 24, RED)
    return '<svg viewBox="0 0 %d %d" class="mk-svg" role="img" aria-label="%s">%s</svg>' % (W, H, alt or 'A measuring line cut into ten equal steps', g)


def frac(n, d):
    return '<span class="frac"><span class="num">%s</span><span class="den">%s</span></span>' % (n, d)


# ── the page surgery every Unit 12 lesson shares ──
class U12(object):
    def __init__(self, G, C):
        self.G = G; self.C = C

    # small HTML builders (same shapes as 4.12.01)
    def job(self, story, steps):
        return ('<div class="task-box"><div class="task-label">Your job</div><p>%s</p></div>' % story
                + '<div class="mk-todo"><b>What to do</b><ol>' + ''.join('<li>%s</li>' % x for x in steps) + '</ol></div>')

    def act(self, id, color, icon, title, sub, body, cls='bl-slate', extra=''):
        return ('<div class="activity %s" id="%s"%s><div class="activity-head"><div class="activity-num" style="background:%s;">%s</div><div><div class="activity-title">%s</div>'
                '<div class="activity-sub">%s</div></div></div><div class="activity-body">%s</div></div>') % (cls, id, extra, color, icon, title, sub, body)

    def jbox(self, id, prompt, data, ph=''):
        data = data.replace(' - ', ' · ')
        return ('<div class="journal-label">%s <span class="saved-dot" id="dot-%s"></span></div>'
                '<textarea class="journal-box" data-label="%s" id="journal-%s" oninput="autoSave(this,\'dot-%s\')" placeholder="%s"></textarea>') % (prompt, id, data, id, id, ph)

    def bub(self, who, name, text):
        return ('<div class="bubble %s"><div class="bubble-avatar">%s</div><div class="bubble-body"><div class="bubble-name">%s</div>'
                '<div class="bubble-text">"%s"</div></div></div>') % (who, who[0].upper(), name, text)

    def nextbtn(self, text, tab, label):
        return ('<div class="tab-next-wrap"><p class="tab-transition-voice">%s</p>'
                '<button class="tab-next-btn" onclick="switchTab(\'%s\')">%s</button></div>') % (text, tab, label)

    def station(self, n, title, sub, inner):
        return '<div class="cw-station" data-st="%d" data-title="%s" data-sub="%s">%s</div>' % (n, title, sub, inner)

    def crew(self, intro, rows, jid='compare'):
        """The Math Crew card: four one-line ways, then 'which is most like yours?'."""
        out = ('<div class="activity bl-violet" id="mk-ways"><div class="activity-head"><div class="activity-num" style="background:#6B3FA0;">👋</div>'
               '<div><div class="activity-title">The Math Crew: Four Ways</div><div class="activity-sub">%s</div></div></div><div class="activity-body">'
               '<p>Here is how the Math Crew worked it out. Which way is most like yours?</p>') % intro
        for i in range(0, 4, 2):
            out += '<div class="bubble-row">' + ''.join(self.bub(w, n, t) for w, n, t in rows[i:i + 2]) + '</div>'
        return out + self.jbox(jid, '✏️ Which Crew way is most like yours? Why?', 'Lesson - My way and the Crew\'s ways') + '</div></div>'

    def grab(self, marker):
        s = self.G['s']; i = s.index(marker)
        return s[i:self.G['block_end'](s, i)]

    def panel(self, tab, inner):
        G = self.G; s = G['s']
        k = s.index('<div class="tab-panel%s" id="tab-%s">' % (' active' if tab == 'warmup' else '', tab))
        e = s.index('<div class="footer">') if tab == 'assignment' else G['block_end'](s, k)
        head = s[k:s.index('>', k) + 1]
        G['s'] = s[:k] + head + inner + '</div>' + s[e:]

    def howto(self, items):
        return ('<div class="cw-howto" id="mk-howto"><h4>📮 How to turn in your work</h4><ol>'
                '<li>Check the list at the bottom: %s.</li>'
                '<li>Press <b>Gather My Answers</b>, then <b>Copy All Answers</b>. (Or print it or save it as a PDF.)</li>'
                '<li>Open this lesson\'s assignment in Canvas.</li>'
                '<li>Paste your answers (or upload the PDF), then press <b>Submit</b>.</li></ol></div>') % items

    def whats_next(self, text):
        return ('<div class="activity bl-slate" id="mk-next" style="margin-top:18px;border-left-color:#0E8A8C;"><div class="activity-head">'
                '<div class="activity-num" style="background:#0E8A8C;color:#fff;">🗺️</div><div><div class="activity-title">What\'s Next</div>'
                '<div class="activity-sub">Coming up in Unit 12</div></div></div><div class="activity-body"><p>%s</p></div></div>') % text


def start(G, C):
    """Do the shared page surgery, then hand back the builder. Call once, at the top of a make.py."""
    U = U12(G, C)
    rep = G['rep']; replace_block = G['replace_block']; sub = G['sub']; re_ = G['re']

    # clean top: the layer adds Standards, Read aloud and the windows switch
    for mk in ['<div class="quote-strip">', '<div class="standards-toggle-bar"', '<div class="info-strip">',
               '<div class="explorer-strip">', '<div class="need-strip">']:
        replace_block(mk, '')

    # Essential Question + objectives, in a fold
    s = G['s']; m = re_.search(r'<div class="intro-2col">', s); i = m.start(); j = G['block_end'](s, i)
    objs = ''.join('<div class="obj-line"><span class="obj-icon">%s</span><span>%s</span></div>' % (ic, tx) for ic, tx in C['objectives'])
    INTRO = ('<div class="intro-2col"><div class="intro-card theme-question"><div class="intro-card-head"><div class="intro-card-head-icon">❓</div>'
             '<div><div class="intro-card-head-label">Essential Question</div><div class="intro-card-head-title">%s</div></div></div>'
             '<div class="intro-card-body cw-eq-body">%s<p class="pq-eq-note" style="margin-top:6px;">%s</p></div></div>'
             '<div class="intro-card theme-objectives"><div class="intro-card-head"><div class="intro-card-head-icon">🎯</div>'
             '<div><div class="intro-card-head-label">Today\'s Objectives</div><div class="intro-card-head-title">You will…</div></div></div>'
             '<div class="intro-card-body">%s</div></div></div>') % (C['eq_title'], C['eq_art'], C['eq_note'], objs)
    G['s'] = s[:i] + '<details class="pq-intro" open><summary>❓ Essential Question &amp; 🎯 Objectives</summary>' + INTRO + '</details>' + s[j:]

    # the fact warm-up: one family, answers save, blank does not score
    s = G['s']; i = s.index('<div class="fluency-grid" id="fluencyGrid">'); j = G['block_end'](s, i)
    G['s'] = s[:i] + '<div class="fluency-grid" id="fluencyGrid">' + ''.join(
        '<div class="fluency-item"><span class="fluency-q">%s =</span><input autocomplete="off" class="fluency-input" '
        'data-answer="%s" inputmode="numeric" type="text" aria-label="%s"/></div>\n' % (q, a, q) for q, a in C['facts']) + '</div>' + s[j:]
    sub(r'<div class="fluency-head-label">[^<]*</div><div class="fluency-head-title">[^<]*</div>',
        lambda mm: '<div class="fluency-head-label">FACT WARM-UP</div><div class="fluency-head-title">%s</div>' % C['facts_title'])
    sub(r'var FLUENCY_TITLE = "[^"]*";', lambda mm: 'var FLUENCY_TITLE = "%s";' % C['facts_title'])
    # the intro sentence above the facts is worded differently on every page: replace whatever is there
    G['s'] = re_.sub(r'Warm up[^<]{0,160}check your answers\.',
                     'A quick warm-up for your facts. Type each answer, then press Check. You can fix and check again.',
                     G['s'], count=1)
    rep('onclick="switchTab(\'learn\')">📐 Learn ', 'onclick="switchTab(\'learn\')">📐 Lesson ')

    # the turn-in checklist, in this lesson's words
    TURNIN = U.grab('<div class="turn-in-card">')
    for a, b in zip(['<span>I completed both quick-check problems above.</span>',
                     '<span>I wrote each amount as a fraction AND as a decimal.</span>',
                     '<span>I can read 0.3 aloud as "three tenths" or "zero point three."</span>'],
                    ['<span>%s</span>' % x for x in C['turnin']]):
        assert a in TURNIN, 'turn-in anchor missing: ' + a
        TURNIN = TURNIN.replace(a, b)
    U.GATHER = U.grab('<div class="gathered-box">')
    U.TURNIN = TURNIN
    U.FL = U.grab('<div class="fluency-box"')
    G['s'] = G['s'].replace('© 2025 Optima Academy Online', '© 2026 Optima Academy Online')
    return U

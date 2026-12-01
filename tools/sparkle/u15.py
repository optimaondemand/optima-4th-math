"""Shared helpers for the Unit 15 (angles) classical lessons — 4.15.01 .. 4.15.05.
Guide: al-Biruni (973-1048) and his astrolabe, pictured on the hill near Nandana fort in the Punjab, about 1020, where
he measured the Earth with angles (the scenes are imagined; the windows say "picture him"). Helper: Nasir (made up for
the windows, like Joost). The page thread is the class skate park (Hazel leads the Crew).

A lesson's make.py does:

    import u15
    U = u15.start(globals(), dict(eq_title=..., eq_art=..., eq_note=..., objectives=[...],
                                  facts=[('2 × 4','8'), ...], facts_title='...', turnin=[...3 lines...]))
    ... build the three panels with U.act / U.job / U.jbox / U.bub / U.station / U.crew ...

The page surgery is Unit 13's (u13.start), plus what the October Unit 15 pages need: their own widget start-up
(tmDraw, plDraw, dr.init, swDraw …) leaves initLesson, and their round lists, which worked out IP problems, are emptied.
The pictures here are static twins of OAOKit.angleBoard: a dark first ray, an orange second ray, an arc at the vertex.
Words (Porter, 1 Dec 2026): 15.01 has no degrees (turns and the square corner only); degrees start in 15.02.
"""
import math
import u12
import u13

NAVY = u12.NAVY; BLUE = u12.BLUE; SKY = u12.SKY; EDGE = u12.EDGE; RED = u12.RED
ORANGE = '#E0703A'; DARK = '#2b2118'


def _pt(cx, cy, d, r):
    return cx + r * math.cos(math.radians(d)), cy - r * math.sin(math.radians(d))


def svg_angle(r1, r2, alt='', names=None, sq=False, length=110, label=None, corner=False, w=260, h=None, q=False):
    """A static angle (twin of OAOKit.angleBoard): the first ray at direction r1 (0 = right, 90 = up), the second at r2,
    an arc (or the square-corner mark when sq=True), optional letters names=('A','B','C') and an optional label inside.
    corner=True lays a dashed paper corner on the vertex, along the first ray."""
    h = h or 170
    lo, hi = min(r1, r2), max(r1, r2)
    if hi - lo > 180:
        lo, hi = hi, lo + 360
    xs = [_pt(0, 0, d, length)[0] for d in (r1, r2)] + [0]
    ys = [_pt(0, 0, d, length)[1] for d in (r1, r2)] + [0]
    cx = (w - (max(xs) - min(xs))) / 2 - min(xs)
    cy = (h - (max(ys) - min(ys))) / 2 - min(ys)
    g = ''
    if corner:
        c = 64
        g += '<rect x="%.1f" y="%.1f" width="%d" height="%d" fill="rgba(255,255,255,.6)" stroke="#8a94a8" stroke-dasharray="4 3"/>' % (cx, cy - c, c, c)
    if sq:
        a = _pt(cx, cy, r1, 14); b = _pt(cx, cy, r2, 14); m = (a[0] + b[0] - cx, a[1] + b[1] - cy)
        g += '<path d="M%.1f %.1f L%.1f %.1f L%.1f %.1f" fill="none" stroke="%s" stroke-width="2.5"/>' % (a[0], a[1], m[0], m[1], b[0], b[1], RED)
    else:
        rr = 26; p = _pt(cx, cy, lo, rr); q2 = _pt(cx, cy, hi, rr)
        g += '<path d="M%.1f %.1f A%d %d 0 %d 0 %.1f %.1f" fill="none" stroke="%s" stroke-width="3"/>' % (p[0], p[1], rr, rr, 1 if hi - lo > 180 else 0, q2[0], q2[1], ORANGE)
    for d, col in ((r1, DARK), (r2, ORANGE)):
        e = _pt(cx, cy, d, length)
        g += '<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="%s" stroke-width="5" stroke-linecap="round"/>' % (cx, cy, e[0], e[1], col)
    g += '<circle cx="%.1f" cy="%.1f" r="5" fill="%s"/>' % (cx, cy, DARK)
    if names:
        for d, n in ((r1, names[0]), (r2, names[2])):
            e = _pt(cx, cy, d, length + 14)
            g += '<text x="%.1f" y="%.1f" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="16" fill="%s">%s</text>' % (e[0], e[1] + 6, NAVY, n)
        g += '<text x="%.1f" y="%.1f" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="16" fill="%s">%s</text>' % (cx - 8, cy + 22, NAVY, names[1])
    if label or q:
        e = _pt(cx, cy, (lo + hi) / 2, 46)
        g += '<text x="%.1f" y="%.1f" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="17" fill="%s">%s</text>' % (e[0], e[1] + 6, BLUE, label or '?')
    return '<svg viewBox="0 0 %d %d" class="mk-svg" role="img" aria-label="%s" style="max-width:%dpx">%s</svg>' % (
        w, h, alt or 'An angle: two rays from one point', w * 2, g)


def svg_kinds():
    """The four kinds of angles side by side, each with the paper corner laid on it (15.01's One Picture)."""
    cells = [('acute', 32, False), ('right', 90, True), ('obtuse', 140, False), ('straight', 180, False)]
    out = ''
    for name, d, sq in cells:
        out += ('<div style="text-align:center">' + svg_angle(0, d, alt='A %s angle' % name, sq=sq, length=70, corner=d < 180, w=170, h=120)
                + '<p style="margin:2px 0;font-weight:900;">%s</p></div>' % name)
    return '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:6px;">' + out + '</div>'


class U15(u13.U13):
    def whats_next(self, text, sub='Coming up in Unit 15'):
        return u13.U13.whats_next(self, text, sub)


def start(G, C):
    """The shared page surgery for an October Unit 15 page. Call once, at the top of a make.py."""
    re_ = G['re']
    # the October widgets leave the page: their start-up calls (tmDraw, plDraw, dr.init …, written in any shape) are put in
    # the one-line shape Unit 13's surgery removes
    G['s'] = re_.sub(r'function initLesson\(\)\{.*?\}\s*\n(?=if\(document\.readyState)',
                     'function initLesson(){ restoreJournals(); updateProgress(); octRender(); }\n', G['s'], count=1, flags=re_.S)
    U = u13.start(G, C)
    U.__class__ = U15
    # their round lists worked out IP problems (4.15.02's Protractor Lab read 120° and 65°; 4.15.03's drawer drew the
    # IP's 45°, 75°, 160° and the SA's 110°): empty every one of them
    for name in ('TM', 'PL', 'SP', 'SB', 'DR'):
        G['s'] = re_.sub(r'var %s = \[.*?\n\];' % name, 'var %s = [];' % name, G['s'], flags=re_.S)
    # 4.15.03's Drawer rounds (the IP's 45°, 120°, 160° and 75°, the SA's 110°)
    G['s'] = re_.sub(r'new Drawer\("(\w+)", \[.*?\]\);', r'new Drawer("\1", []);', G['s'], flags=re_.S)
    # the October widgets' own functions (Turn Maker tm…, stacker stk…, Protractor Lab pl…, wedges ws…, Angle Splitter
    # sp…, Spin Board sb…) still spelled out IP answers in their feedback (4.15.04: "50 + 35"): emptied, by brace count
    s = G['s']; out = []; i = 0
    for m in re_.finditer(r'function ((?:tm|stk|pl|ws|sp|sb)[A-Z]\w*)\(([^)]*)\)\s*\{', s):
        if m.start() < i: continue
        j = m.end(); depth = 1
        while depth and j < len(s):
            depth += {'{': 1, '}': -1}.get(s[j], 0); j += 1
        out.append(s[i:m.start()] + 'function %s(%s){}' % (m.group(1), m.group(2))); i = j
    G['s'] = ''.join(out) + s[i:]
    # the October Show What You Know checks (their boxes are gone) explained IP answers (the clocks at 3:00 and 6:00)
    G['s'] = re_.sub(r'function (checkSwyk\d)\((\w*)\)\{.*?\n\}', r'function \1(\2){}', G['s'], flags=re_.S)
    return U


def svg_protractor(r1, r2, alt='', mark=None, w=360, h=220):
    """A static protractor laid on an angle (twin of OAOKit.angleBoard's protractor, flat edge along the floor): the
    first ray at r1 (0 or 180), the second at r2. The inner row starts at 0 on the right, the outer at 0 on the left.
    mark=True rings the number the second ray crosses on the row that starts at 0 on the first ray."""
    R = 142; cx = w / 2; cy = h - 30; g = ''
    g += '<path d="M%.1f %.1f A%d %d 0 0 1 %.1f %.1f Z" fill="#EAF3FA" stroke="#3A6B9A" stroke-width="2"/>' % (cx - R, cy, R, R, cx + R, cy)
    for k in range(0, 181):
        ln = 12 if k % 10 == 0 else (7 if k % 5 == 0 else 3)
        a = _pt(cx, cy, k, R); b = _pt(cx, cy, k, R - ln)
        g += '<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="#3A6B9A" stroke-width="%s"/>' % (a[0], a[1], b[0], b[1], '1.3' if k % 10 == 0 else '0.7')
        if k % 10 == 0:
            o = _pt(cx, cy, k, R - 22); i = _pt(cx, cy, k, R - 40)
            g += '<text x="%.1f" y="%.1f" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="10" fill="%s">%d</text>' % (o[0], o[1] + 4, NAVY, 180 - k)
            g += '<text x="%.1f" y="%.1f" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="10" fill="#B5541F">%d</text>' % (i[0], i[1] + 4, k)
    for d, col in ((r1, DARK), (r2, ORANGE)):
        e = _pt(cx, cy, d, R + 16)
        g += '<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="%s" stroke-width="4" stroke-linecap="round"/>' % (cx, cy, e[0], e[1], col)
    g += '<circle cx="%.1f" cy="%.1f" r="4" fill="none" stroke="#C2415B" stroke-width="2"/>' % (cx, cy)
    if mark:
        e = _pt(cx, cy, r2, R + 28)
        val = r2 if r1 == 0 else 180 - r2
        g += '<text x="%.1f" y="%.1f" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="15" fill="%s">%d°</text>' % (e[0], e[1] + 5, BLUE, val)
    return '<svg viewBox="0 0 %d %d" class="mk-svg" role="img" aria-label="%s" style="max-width:%dpx">%s</svg>' % (
        w, h, alt or 'A protractor laid on an angle', w * 2, g)


def svg_reflex(d2, alt='', extend=False, label=None, w=300, h=250):
    """A static reflex angle (twin of OAOKit.angleBoard mode 'reflex'): the dark ray to the right, the orange ray at d2,
    the long way round shaded. extend=True draws the dark ray on through the vertex (dashed) and marks the extra part
    past the straight line with its measure; label writes the reflex measure on the shaded part."""
    cx, cy, L = w / 2, h / 2, 110
    ccw = d2 > 180
    lo, hi = (0, d2) if ccw else (d2, 360)
    p = _pt(cx, cy, lo, 62); q = _pt(cx, cy, hi, 62)
    g = '<path d="M%.1f %.1f L%.1f %.1f A62 62 0 1 0 %.1f %.1f Z" fill="rgba(224,112,58,.28)" stroke="%s" stroke-width="2"/>' % (cx, cy, p[0], p[1], q[0], q[1], ORANGE)
    if extend:
        e = _pt(cx, cy, 180, L)
        g += '<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="%s" stroke-width="3" stroke-dasharray="8 6"/>' % (cx, cy, e[0], e[1], DARK)
        a, b = (180, d2) if ccw else (d2, 180)
        m = _pt(cx, cy, (a + b) / 2, 84)
        g += '<text x="%.1f" y="%.1f" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="15" fill="%s">%d°</text>' % (m[0], m[1] + 5, BLUE, abs(b - a))
        s = _pt(cx, cy, 90 if ccw else 270, 36)
        g += '<text x="%.1f" y="%.1f" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="13" fill="#5a6478">180°</text>' % (s[0], s[1] + 5)
    for d, col in ((0, DARK), (d2, ORANGE)):
        e = _pt(cx, cy, d, L)
        g += '<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="%s" stroke-width="5" stroke-linecap="round"/>' % (cx, cy, e[0], e[1], col)
    g += '<circle cx="%.1f" cy="%.1f" r="5" fill="%s"/>' % (cx, cy, DARK)
    if label:
        m = _pt(cx, cy, (lo + hi) / 2 + (30 if extend else 0), 40)
        g += '<text x="%.1f" y="%.1f" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="15" fill="%s">%s</text>' % (m[0], m[1] + 5, ORANGE, label)
    return '<svg viewBox="0 0 %d %d" class="mk-svg" role="img" aria-label="%s" style="max-width:%dpx">%s</svg>' % (
        w, h, alt or 'A reflex angle, shaded the long way round', w * 2, g)

"""Shared helpers for the Unit 14 (multiplying and dividing decimals) classical lessons — 4.14.01 .. 4.14.07.
Guide: Simon Stevin, pictured at the mint of Holland in Dordrecht (De Thiende, 1585, was written for people like
mint-masters; no record says he visited, and the pages say "picture him"). Helper: Joost. The page thread is the class
bake sale (Felix leads the Crew).

A lesson's make.py does:

    import u14
    U = u14.start(globals(), dict(eq_title=..., eq_art=..., eq_note=..., objectives=[...],
                                  facts=[('6 × 3','18'), ...], facts_title='...', turnin=[...3 lines...]))
    ... build the three panels with U.act / U.job / U.jbox / U.bub / U.station / U.crew ...

The page surgery is Unit 13's (u13.start: the October one-minute check becomes the fact warm-up, the turn-in lines,
the save note), with "What's Next" speaking of Unit 14. The pictures here are static twins of the Unit 14 tools, drawn
with the Unit 12-13 pieces (a whole is the deep-blue rod, a tenth a sky-blue part, a hundredth a small square).
Factor order (Porter, 1 Dec 2026): say both inline ("5 × 0.3, or 0.3 × 5: 5 groups of 0.3"); in columns the decimal
is always on top and the whole number below.
"""
import u12
import u13

NAVY = u12.NAVY; BLUE = u12.BLUE; SKY = u12.SKY; EDGE = u12.EDGE; RED = u12.RED
frac = u12.frac
svg_column = u13.svg_column
svg_tray = u13.svg_tray


def _parts(x):
    h = round(float(x) * 100)
    return h // 100, (h % 100) // 10, h % 10


def svg_plates(n, each, alt='', q=False, word='plate'):
    """`n` equal plates, each holding the pieces of `each` (a decimal string), twin of OAOKit.groupTray's plates."""
    w, t, h = _parts(each)
    pw = 22 + w * 26 + t * 13 + h * 13; pw = max(pw, 60); ph = 58; gap = 10; pad = 6
    W = pad * 2 + n * pw + (n - 1) * gap; g = ''
    for k in range(n):
        x = pad + k * (pw + gap)
        g += '<rect x="%d" y="%d" width="%d" height="%d" rx="14" fill="#f6eedb" stroke="#c9b48a" stroke-width="3"/>' % (x, pad + 12, pw, ph - 12)
        g += '<text x="%d" y="%d" font-family="Nunito" font-weight="900" font-size="10" fill="%s">%s %d</text>' % (x + 4, pad + 8, NAVY, word.capitalize(), k + 1)
        cx = x + 11
        for _ in range(w):
            for c in range(10):
                g += '<rect x="%d" y="%d" width="2" height="28" fill="%s"/>' % (cx + c * 2.4, pad + 22, BLUE)
            cx += 26
        for _ in range(t):
            g += '<rect x="%d" y="%d" width="11" height="28" fill="%s" stroke="%s"/>' % (cx, pad + 22, SKY, EDGE); cx += 13
        for _ in range(h):
            g += '<rect x="%d" y="%d" width="11" height="11" fill="%s" stroke="%s"/>' % (cx, pad + 39, SKY, EDGE); cx += 13
    if q:
        g += '<text x="%d" y="%d" font-family="Nunito" font-weight="900" font-size="18" fill="%s">?</text>' % (W - 14, pad + 12, BLUE)
    return '<svg viewBox="0 0 %d %d" class="mk-svg" role="img" aria-label="%s" style="max-width:%dpx">%s</svg>' % (
        W, ph + pad * 2, alt or '%d plates with the same pieces on each' % n, min(W * 2, 720), g)


def svg_times(a, b, ans=None, carry=None, alt=''):
    """A static vertical multiplication (twin of OAOKit.columnForm op '×'): the decimal `a` on top, the whole number
    `b` below in the last place, carries written small above (carry = {pos from the right: 'n'}), the product."""
    pa = len(a.split('.')[1]) if '.' in a else 0
    A = int(a.replace('.', '')); R = A * int(b)
    nd = max(len(str(A)), len(str(R)), pa + 1)
    da = str(A).rjust(nd, ' '); dr = str(R).rjust(nd, '0')
    ones = nd - pa - 1; wa = len(a.split('.')[0])
    cw = 22; x0 = 26; Wd = x0 + nd * cw + 14 + 10
    def x(i): return x0 + i * cw + (14 if i > ones else 0) + cw / 2
    def txt(i, y, d, col=NAVY, size=20):
        return '<text x="%d" y="%d" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="%d" fill="%s">%s</text>' % (x(i), y, size, col, d)
    g = ''
    for pos, v in (carry or {}).items():
        g += txt(nd - 1 - pos, 16, v, '#B5541F', 13)
    for i in range(nd):
        if i >= ones or ones - i < wa:
            g += txt(i, 40, da[i] if da[i] != ' ' else '0')
    g += '<text x="%d" y="40" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="20" fill="%s">.</text>' % (x0 + (ones + 1) * cw + 7, NAVY)
    g += txt(nd - 1, 66, str(b), '#B5541F')
    g += '<text x="10" y="66" font-family="Nunito" font-weight="900" font-size="20" fill="%s">×</text>' % NAVY
    g += '<line x1="6" y1="74" x2="%d" y2="74" stroke="%s" stroke-width="2.5"/>' % (Wd - 4, NAVY)
    if ans:
        lead = True
        for i in range(nd):
            if i < ones and lead and dr[i] == '0':
                continue
            lead = False
            g += txt(i, 98, dr[i], BLUE)
        g += '<text x="%d" y="98" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="20" fill="%s">.</text>' % (x0 + (ones + 1) * cw + 7, BLUE)
    return '<svg viewBox="0 0 %d %d" class="mk-svg" role="img" aria-label="%s" style="max-width:%dpx">%s</svg>' % (
        Wd, 106 if ans else 80, alt or ('%s times %s in columns' % (a, b)), Wd * 2, g)


class U14(u13.U13):
    def whats_next(self, text, sub='Coming up in Unit 14'):
        return u13.U13.whats_next(self, text, sub)


def start(G, C):
    """The shared page surgery for an October Unit 14 page. Call once, at the top of a make.py."""
    U = u13.start(G, C)
    U.__class__ = U14
    # the October widget's data is never run now (the kit tools replaced it), but some of it worked out IP problems
    # (4.14.03's DM_PASS solved 3 × 1.25, 4.14.06's SH_PASS solved 5.16 ÷ 4): empty every round list and its feedback
    for name in ('GP', 'GP_PASS', 'DM', 'DM_PASS', 'SH', 'SH_PASS'):
        G['s'] = G['re'].sub(r'var %s = \[.*?\n\];' % name, 'var %s = [];' % name, G['s'], flags=G['re'].S)
    return U


def svg_longdiv(a, b, solved=True, alt=''):
    """A static long division (twin of OAOKit.longDiv): `b` ) `a`, the greatest place first. solved=False shows only the
    bracket and the amount (for a problem); solved=True shows the quotient, every step and every brought-down digit."""
    whole, _, fr = a.partition('.')
    D = [int(c) for c in whole + fr]; n = len(D); o = len(whole) - 1
    q, prod, diff, part = [], [], [], []; r = 0
    for d in D:
        p = r * 10 + d; part.append(p); q.append(p // b); prod.append(p // b * b); diff.append(p - p // b * b); r = diff[-1]
    cw = 22; x0 = 40; top = 26
    def x(j): return x0 + j * cw + (12 if j > o else 0) + cw / 2
    def t(j, y, s, col=NAVY, size=19):
        return '<text x="%d" y="%d" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="%d" fill="%s">%s</text>' % (x(j), y, size, col, s)
    W = x0 + n * cw + 12 + 10
    g = '<text x="%d" y="%d" text-anchor="end" font-family="Nunito" font-weight="900" font-size="19" fill="#B5541F">%d</text>' % (x0 - 8, top + 30, b)
    g += '<path d="M%d %d Q%d %d %d %d L%d %d" fill="none" stroke="%s" stroke-width="2.5"/>' % (x0 - 4, top + 38, x0 + 2, top + 22, x0 - 2, top + 12, W - 4, top + 12, NAVY)
    for j, d in enumerate(D):
        g += t(j, top + 32, d)
    g += '<text x="%d" y="%d" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="19" fill="%s">.</text>' % (x0 + (o + 1) * cw + 6, top + 32, NAVY)
    H = top + 44
    if solved:
        for j in range(n):
            g += t(j, top + 4, q[j], BLUE)
        g += '<text x="%d" y="%d" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="19" fill="%s">.</text>' % (x0 + (o + 1) * cw + 6, top + 4, BLUE)
        y = top + 32
        for j in range(n):
            w = len(str(part[j])); s = str(prod[j]).rjust(w)
            y += 24
            g += '<text x="%d" y="%d" font-family="Nunito" font-weight="900" font-size="16" fill="%s">−</text>' % (x(j - w + 1) - cw / 2 - 10, y, NAVY)
            for k, c in enumerate(s):
                if c != ' ':
                    g += t(j - w + 1 + k, y, c)
            g += '<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="%s" stroke-width="1.5"/>' % (x(j - w + 1) - cw / 2, y + 5, x(j) + cw / 2, y + 5, NAVY)
            y += 24
            s2 = str(diff[j]).rjust(w)
            for k, c in enumerate(s2):
                if c != ' ':
                    g += t(j - w + 1 + k, y, c)
            if j < n - 1:
                g += t(j + 1, y, D[j + 1], '#8A6400')
        H = y + 10
    return '<svg viewBox="0 0 %d %d" class="mk-svg" role="img" aria-label="%s" style="max-width:%dpx">%s</svg>' % (
        W, H, alt or ('%s divided by %d, written as long division' % (a, b)), W * 2, g)

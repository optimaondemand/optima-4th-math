"""Shared helpers for the Unit 16 (lines and shapes) classical lessons — 4.16.01 .. 4.16.06.
Guide: Abu'l-Wafa al-Buzjani (940-998), pictured at a meeting with the craftsmen of Baghdad, about 990 (his book of the
geometric constructions craftsmen need was written after 990, and his meetings with artisans are recorded; the scenes
are imagined and the windows say "picture him"). Helper: Layla, a tile-maker's apprentice (made up, like Joost and
Nasir). The page thread is the class model town (Atlas leads the Crew). A Grade 3 review (MA.3.GR.1.1-1.3).
Decisions (Porter, 1 Dec 2026): a trapezoid has AT LEAST one pair of parallel sides (Florida's glossary, Dimensions);
the tools are the real things, click and drag; 16.03 leads with dot-paper steps, the set square is the second way.

A lesson's make.py does:

    import u16
    U = u16.start(globals(), dict(eq_title=..., eq_art=..., eq_note=..., objectives=[...],
                                  facts=[('2 × 4','8'), ...], facts_title='...', turnin=[...3 lines...]))

The page surgery is Unit 13's (u13.start), plus what the October Unit 16 pages need: their widget start-up (stDraw,
tlDraw, dpDraw, gbDraw, ftDraw, mg.draw …) leaves initLesson, and their round lists and functions are emptied.
"""
import math
import u12
import u13

NAVY = u12.NAVY; BLUE = u12.BLUE; RED = u12.RED
ORANGE = '#E0703A'; DARK = '#2b2118'


class U16(u13.U13):
    def whats_next(self, text, sub='Coming up in Unit 16'):
        return u13.U13.whats_next(self, text, sub)


def start(G, C):
    """The shared page surgery for an October Unit 16 page. Call once, at the top of a make.py."""
    re_ = G['re']
    G['s'] = re_.sub(r'function initLesson\(\)\{.*?\}\s*\n(?=if\(document\.readyState)',
                     'function initLesson(){ restoreJournals(); updateProgress(); octRender(); }\n', G['s'], count=1, flags=re_.S)
    U = u13.start(G, C)
    U.__class__ = U16
    for name in ('ST', 'STC', 'TL', 'TLC', 'DP', 'GB', 'FT'):
        G['s'] = re_.sub(r'var %s = \[.*?\n\];' % name, 'var %s = [];' % name, G['s'], flags=re_.S)
    # the October widgets' own functions (st…, tl…, dp…, gb…, ft…) and Show What You Know checks: emptied by brace count
    s = G['s']; out = []; i = 0
    for m in re_.finditer(r'function ((?:st|tl|dp|gb|ft)[A-Z]\w*|checkSwyk\d)\(([^)]*)\)\s*\{', s):
        if m.start() < i: continue
        j = m.end(); depth = 1
        while depth and j < len(s):
            depth += {'{': 1, '}': -1}.get(s[j], 0); j += 1
        out.append(s[i:m.start()] + 'function %s(%s){}' % (m.group(1), m.group(2))); i = j
    G['s'] = ''.join(out) + s[i:]
    return U


def svg_lines(segs, alt='', w=260, h=170, sq=None, names=None, arrows=None):
    """Static line segments (twin of OAOKit.lineBoard): segs = [(x1,y1,x2,y2,'dark'|'orange'), …]; sq = (x, y, d1, d2)
    draws a small square mark at (x, y) between directions d1 and d2 (degrees, 0 = right); names = [(text, x, y)];
    arrows = [(x, y, deg, n)] draws n small parallel arrowheads at (x, y) pointing along deg."""
    g = ''
    for s in segs:
        col = ORANGE if (len(s) > 4 and s[4] == 'orange') else DARK
        g += '<line x1="%s" y1="%s" x2="%s" y2="%s" stroke="%s" stroke-width="4.5" stroke-linecap="round"/>' % (s[0], s[1], s[2], s[3], col)
    if sq:
        x, y, d1, d2 = sq; k = 11
        a = (x + k * math.cos(math.radians(d1)), y - k * math.sin(math.radians(d1)))
        b = (x + k * math.cos(math.radians(d2)), y - k * math.sin(math.radians(d2)))
        g += '<path d="M%.1f %.1f L%.1f %.1f L%.1f %.1f" fill="none" stroke="%s" stroke-width="2.5"/>' % (a[0], a[1], a[0] + b[0] - x, a[1] + b[1] - y, b[0], b[1], RED)
    for (x, y, deg, n) in (arrows or []):
        for k in range(n):
            cx = x + 7 * k * math.cos(math.radians(deg)); cy = y - 7 * k * math.sin(math.radians(deg))
            l = (cx - 7 * math.cos(math.radians(deg - 35)), cy + 7 * math.sin(math.radians(deg - 35)))
            r = (cx - 7 * math.cos(math.radians(deg + 35)), cy + 7 * math.sin(math.radians(deg + 35)))
            g += '<path d="M%.1f %.1f L%.1f %.1f L%.1f %.1f" fill="none" stroke="%s" stroke-width="2.5"/>' % (l[0], l[1], cx, cy, r[0], r[1], BLUE)
    for (t, x, y) in (names or []):
        g += '<text x="%s" y="%s" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="15" fill="%s">%s</text>' % (x, y, NAVY, t)
    return '<svg viewBox="0 0 %d %d" class="mk-svg" role="img" aria-label="%s" style="max-width:%dpx">%s</svg>' % (w, h, alt or 'Line segments', w * 2, g)

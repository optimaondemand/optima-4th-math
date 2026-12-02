"""Shared helpers for the Unit 17 (cuboids) classical lessons — 4.17.01 .. 4.17.03, the last unit of the year.
Guide: Albrecht Dürer (1471-1528), pictured in his workshop in Nuremberg, 1525, the year he printed "Instruction in
Measurement" (Underweysung der Messung), with the first published nets of solids to cut out and fold. Helper: Hans, an
apprentice in the print shop (made up). The page thread is the class toy drive (Cora leads the Crew).
Decisions (Porter, 1 Dec 2026): the facts every box shares are taught (6 faces, 12 edges, 8 vertices; a cube has every
edge equal; the edge total); the tools are the real things, by hand; 4.17.03 is the year's finale (the guides' send-off,
a capstone of measurement, area and decimals, a year certificate, the guides' opening and a printable box net).

A lesson's make.py does:

    import u17
    U = u17.start(globals(), dict(eq_title=..., eq_art=..., eq_note=..., objectives=[...], facts=[...], facts_title=...,
                                  turnin=[...3 lines...]))

The page surgery is Unit 13's (u13.start), plus what the October Unit 17 pages need: their widget start-up (biDraw, nfDraw,
opDraw, sfDraw, edDraw and the box dragging) leaves initLesson, their round lists (BI, NF, OP, SF, ED) are emptied, and
their bi…/nf…/op…/sf…/ed… functions, Show What You Know checks and gatherExtra are emptied.
"""
import math
import u12
import u13

NAVY = u12.NAVY; BLUE = u12.BLUE; RED = u12.RED
ORANGE = '#E0703A'; DARK = '#2b2118'


class U17(u13.U13):
    def whats_next(self, text, sub='Coming up in Unit 17'):
        return u13.U13.whats_next(self, text, sub)


def start(G, C):
    """The shared page surgery for an October Unit 17 page. Call once, at the top of a make.py."""
    re_ = G['re']
    G['s'] = re_.sub(r'function initLesson\(\)\{.*?\}\s*\n(?=if\(document\.readyState)',
                     'function initLesson(){ restoreJournals(); updateProgress(); octRender(); }\n', G['s'], count=1, flags=re_.S)
    U = u13.start(G, C)
    U.__class__ = U17
    for name in ('BI', 'NF', 'OP', 'SF', 'ED'):
        G['s'] = re_.sub(r'var %s = \[.*?\n\];' % name, 'var %s = [];' % name, G['s'], flags=re_.S)
    s = G['s']; out = []; i = 0
    for m in re_.finditer(r'function ((?:bi|nf|op|sf|ed)[A-Z]\w*|checkSwyk\d|gatherExtra)\(([^)]*)\)\s*\{', s):
        if m.start() < i: continue
        j = m.end(); depth = 1
        while depth and j < len(s):
            depth += {'{': 1, '}': -1}.get(s[j], 0); j += 1
        body = "return '';" if m.group(1) == 'gatherExtra' else ''
        out.append(s[i:m.start()] + 'function %s(%s){%s}' % (m.group(1), m.group(2), body)); i = j
    G['s'] = ''.join(out) + s[i:]
    # dead October widget models (4.17.03's Edge Detective built a 6 × 3 × 4 box = IP 17.03 Q1's box): emptied too
    G['s'] = re_.sub(r'bxModel\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)', 'bxModel(1, 1, 1)', G['s'])
    return U


def svg_box(L, W, H, alt='', labels=True, unit='cm', s=16, cube_mark=False, hidden=True, fill='#F4E6C3'):
    """A box drawn on a slant (twin of OAOKit.boxBoard): L along the front, H up, W going back. Hidden edges dashed.
    labels writes each edge's length once (the student reads it, as on a ruler)."""
    dx, dy = 0.55 * s, -0.38 * s     # one unit going back
    ox = 14 + 0; oy = 14 + H * s + (-dy) * W
    def P(x, y, z): return (ox + x * s + z * dx, oy - y * s + z * dy)
    V = {k: P(*k) for k in [(x, y, z) for x in (0, L) for y in (0, H) for z in (0, W)]}
    seg = lambda a, b, dash='': '<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="%s" stroke-width="2.5"%s/>' % (V[a] + V[b] + (DARK, dash))
    g = ''
    for poly in ([(0, 0, 0), (L, 0, 0), (L, H, 0), (0, H, 0)], [(0, H, 0), (L, H, 0), (L, H, W), (0, H, W)], [(L, 0, 0), (L, 0, W), (L, H, W), (L, H, 0)]):
        g += '<polygon points="%s" fill="%s"/>' % (' '.join('%.1f,%.1f' % V[q] for q in poly), fill)
    hid = [((0, 0, W), (L, 0, W)), ((0, 0, W), (0, H, W)), ((0, 0, W), (0, 0, 0))]
    vis = [((0, 0, 0), (L, 0, 0)), ((L, 0, 0), (L, H, 0)), ((L, H, 0), (0, H, 0)), ((0, H, 0), (0, 0, 0)),
           ((0, H, 0), (0, H, W)), ((L, H, 0), (L, H, W)), ((L, 0, 0), (L, 0, W)), ((0, H, W), (L, H, W)), ((L, 0, W), (L, H, W))]
    if hidden:
        g += ''.join(seg(a, b, ' stroke-dasharray="5 4" opacity=".7"') for a, b in hid)
    g += ''.join(seg(a, b) for a, b in vis)
    if labels:
        t = '<text x="%.1f" y="%.1f" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="13" fill="%s">%s</text>'
        a, b = V[(0, 0, 0)], V[(L, 0, 0)]; g += t % ((a[0] + b[0]) / 2, a[1] + 16, NAVY, '%g %s' % (L, unit))
        a, b = V[(L, 0, 0)], V[(L, 0, W)]; g += t % ((a[0] + b[0]) / 2 + 22, (a[1] + b[1]) / 2 + 8, NAVY, '%g %s' % (W, unit))
        a, b = V[(0, 0, 0)], V[(0, H, 0)]; g += t % (a[0] - 22, (a[1] + b[1]) / 2 + 4, NAVY, '%g %s' % (H, unit))
    w = 28 + L * s + dx * W + (34 if labels else 0); h = 28 + H * s - dy * W + (20 if labels else 0)
    return ('<svg viewBox="%d 0 %d %d" class="mk-svg" role="img" aria-label="%s" style="max-width:%dpx">%s</svg>'
            % (-(30 if labels else 0), w + (30 if labels else 0), h, alt or 'A box', (w + 30) * 2, g))


def svg_net(cells, alt='', s=26, red=(), dims=None, fill='#F4E6C3'):
    """A flat net of squares (cells = [(col, row), …]) drawn on the page, the twin of OAOKit.boxBoard's 'net' mode.
    red = the cells to tint red (faces that land in the same spot). dims = (w, h) to draw rectangles of a box instead:
    a list of (x, y, w, h) in cm is passed as cells then. Nothing is lettered or labeled: the student reads the picture."""
    rects = [(c[0], c[1], 1, 1) for c in cells] if dims is None else list(cells)
    x1 = max(r[0] + r[2] for r in rects); y1 = max(r[1] + r[3] for r in rects)
    g = ''
    for i, (x, y, w, h) in enumerate(rects):
        f = '#E9A0A0' if i in red else fill
        g += '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="%s" stroke="%s" stroke-width="2.5"/>' % (4 + x * s, 4 + y * s, w * s, h * s, f, DARK)
    return ('<svg viewBox="0 0 %d %d" class="mk-svg" role="img" aria-label="%s" style="max-width:%dpx">%s</svg>'
            % (8 + x1 * s, 8 + y1 * s, alt or 'A flat net', (8 + x1 * s) * 2, g))

#!/usr/bin/env python3
"""G4 Math VR v2 (the Commission with the week's guide, Sketchbook Day): weeks/<WW>/week.json -> one page.

  python3 build_vr2.py weeks/17/week.json out/G4-Math-Week-17-VR.html            (preview: everything inline)
  python3 build_vr2.py weeks/17/week.json ../../vr-17.html --repo                 (repo page: assets referenced)

Ported 2 Dec 2026 from the G3 math v2 kit (optima-3rd-math/tools/vr, commit cd15b20) and re-skinned as the Commission
(the pilot's letter and guide) and Sketchbook Day. Week 20 stays on v1 (build_vr.py, assets/vr/vr.js).
Repo mode expects, from the repo root: assets/vr/base.css, assets/vr/vr.css (v1, unchanged), assets/vr/vr2.css,
assets/vr/vr2.js, assets/vr/optima-logo.png, assets/vr/guides/<key>.png, images/vr-canvas-help-*.jpg.
Every model picture is drawn here. No photos, no audio (audio budget 0). Answer keys come from calc_vr.py.
"""
import base64, html, json, math, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import calc_vr

KIT = os.path.dirname(os.path.abspath(__file__))
E = html.escape
VIDEO = 'https://www.youtube-nocookie.com/embed/slDH-WN4scY?rel=0'   # newest submission-flow video (same as the pilots)
COPY_LABEL = 'Copy my sketchbook page'

UI = {
    'of': 'of', 'stepsDone': 'steps done', 'pile': 'Recheck pile', 'next': 'Next', 'ok': 'Yes!',
    'notYet': 'Not yet.', 'backOfPile': 'Next card', 'recheck': 'Recheck round', 'card': 'Card',
    'okSort': 'Yes! Now pick why.', 'why': 'Why does', 'goesIn': 'go in', 'sortStep1': 'Pick the side.',
    'sortStep2': 'Pick why.', 'cleanRun': 'Start again.', 'tryAgain': 'Start again',
    'flipMeta': 'Find the pairs', 'okPair': 'A pair!', 'noPair': 'Not a pair.',
    'startRecheck': 'Start Recheck', 'gameDoneMeta': 'Game done', 'gameDone': 'Your Recheck pile is empty!',
    'lW8': '8 words', 'lMath': 'math word', 'lWhy': 'because or shows', 'lOwn': 'own words', 'lW6': '6 words',
    'lCap': 'capital', 'lEnd': 'end mark', 'wordsWord': 'words', 'lPick': 'picked', 'lW10': '10 words', 'lNum': 'number',
    'lBoth': 'both', 'lW14': '14 words', 'lBecause': 'because', 'pickOne': 'Pick one',
    'unlocked': 'Unlocked!', 'locked': 'Locked until every checklist item is done:',
    'pcLine': 'Sketchbook Day', 'weekWord': 'Week', 'hGame': 'Game', 'hNotes': 'Build it in words', 'hSent': 'My 2 sentences',
    'hEv': 'Explain my evidence', 'hRf': 'Reflection', 'evAnswer': 'Answer', 'evHow': 'How I know',
    'rf1': 'Something I noticed', 'rf2': 'Next time I will', 'pressCopy': 'Press Ctrl+C (Cmd+C on a Mac).',
    'copied': 'Copied! Now paste it into Canvas.',
}
UI_COPY_ONLY = {'pcLine', 'weekWord', 'hGame', 'hNotes', 'hSent', 'hEv', 'hRf', 'evAnswer', 'evHow', 'rf1', 'rf2'}
UI_BY_GAME = {'sort': {'okSort', 'why', 'goesIn', 'sortStep1', 'sortStep2'}, 'order': {'cleanRun', 'tryAgain'},
              'flip': {'flipMeta', 'okPair', 'noPair', 'startRecheck'}}


def ui_post(game_type):
    allg = set().union(*UI_BY_GAME.values())
    return [v for k, v in UI.items() if k not in UI_COPY_ONLY and k not in ('stepsDone',)
            and (k not in allg or k in UI_BY_GAME.get(game_type, set()))]


MATH_WORDS = ('row rows column columns group groups equal equals times multiply multiplied product total sum add adds added plus minus subtract '
              'subtracted take away left difference fraction fractions numerator denominator whole wholes part parts piece pieces '
              'half halves third thirds fourth fourths fifth fifths sixth sixths eighth eighths tenth tenths hundredth hundredths '
              'more less greater compare same size simplest area perimeter unit units square side sides length long longer short shorter wide '
              'angle angles corner corners vertex ray rays degree degrees reflex right acute obtuse straight turn line lines segment parallel '
              'perpendicular symmetry symmetrical fold mirror match matching meter meters centimeter centimeters inch inches foot feet yard '
              'minute minutes hour hours second seconds clock dollar dollars cent cents change price quarter quarters dime dimes penny pennies '
              'count digit digits place value ones tens hundreds thousand thousands disc discs decimal decimals point round rounded rounding '
              'nearest estimate estimated about factor factors pair pairs multiple multiples divide divided division share shared quotient '
              'remainder leftover mixed improper bar model number graph data point points mode range face faces edge edges cuboid box net '
              'prism frame twice double half array chart').split()


def kitfile(*cands):
    for c in cands:
        p = os.path.join(KIT, c)
        if os.path.exists(p):
            return p
    raise FileNotFoundError(cands[0])


def b64(path, mime):
    with open(path, 'rb') as f:
        return 'data:%s;base64,%s' % (mime, base64.b64encode(f.read()).decode())


# ---------------------------------------------------------------- model drawings (all drawn, in the pilot's style)
BG, INK, SEP = '#F7F0E1', '#2B1D12', '#9e4552'
CUIS = {'White': ('#F4F1EA', 1), 'Red': ('#C0392B', 2), 'Light Green': ('#8BC34A', 3), 'Purple': ('#7B3FA0', 4), 'Yellow': ('#F2C230', 5),
        'Green': ('#2E7D32', 6), 'Black': ('#2B2B2B', 7), 'Brown': ('#7A4A22', 8), 'Blue': ('#2F6FDE', 9), 'Orange': ('#E8892B', 10)}
DISC = {'1000000': '#6B46C1', '100000': '#2F6FDE', '10000': '#2E7D6B', '1000': '#C0392B', '100': '#E8892B', '10': '#2F6FDE',
        '1': '#4E7A1A', '0.1': '#A23B8C', '0.01': '#117E7E', '0.001': '#5B6478'}
COL = {'Blue': '#2F6FDE', 'Red': '#C0392B', 'Green': '#2E7D32', 'Yellow': '#E0B000', 'Orange': '#E8892B', 'Pink': '#D9609A'}


def wedge(cx, cy, r, a0, a1):
    x0, y0 = cx + r * math.sin(a0), cy - r * math.cos(a0)
    x1, y1 = cx + r * math.sin(a1), cy - r * math.cos(a1)
    return 'M%.1f %.1f L%.1f %.1f A%d %d 0 %d 1 %.1f %.1f Z' % (cx, cy, x0, y0, r, r, 1 if a1 - a0 > math.pi else 0, x1, y1)


def txt(x, y, s, size=56, col=SEP, fam='Georgia,serif'):
    return '<text x="%g" y="%g" text-anchor="middle" font-family="%s" font-weight="700" font-size="%d" fill="%s">%s</text>' % (x, y, fam, size, col, E(s))


def draw(s, alt):
    o = '<svg viewBox="0 0 160 120" role="img" aria-label="%s"><rect width="160" height="120" fill="%s"/>' % (E(alt), BG)
    if 'num' in s:
        o += txt(80, 94, s['num'], 84)
    elif 'sign' in s:
        g = s['sign']
        P = {'+': 'M80 32v56M52 60h56', '−': 'M50 60h60', '=': 'M50 48h60M50 72h60', '×': 'M58 38l44 44M102 38l-44 44',
             '>': 'M58 34l46 26l-46 26', '<': 'M102 34l-46 26l46 26'}
        if g in P:
            o += '<path d="%s" stroke="%s" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' % (P[g], SEP)
        elif g == '÷':
            o += '<path d="M50 60h60" stroke="%s" stroke-width="12" stroke-linecap="round"/><circle cx="80" cy="36" r="8" fill="%s"/><circle cx="80" cy="84" r="8" fill="%s"/>' % (SEP, SEP, SEP)
        elif g == 'bar':
            o += '<rect x="34" y="55" width="92" height="10" rx="5" fill="%s"/>' % SEP
        elif g == '≈':
            o += '<path d="M50 50q15 -14 30 0t30 0M50 74q15 -14 30 0t30 0" stroke="%s" stroke-width="10" fill="none" stroke-linecap="round"/>' % SEP
        elif g == '°':
            o += '<circle cx="80" cy="54" r="20" fill="none" stroke="%s" stroke-width="10"/>' % SEP
    elif 'disc' in s:
        v = s['disc']
        o += '<circle cx="80" cy="60" r="42" fill="%s" stroke="#00000044" stroke-width="3"/>' % DISC.get(v, '#5B6478') + txt(80, 60 + (11 if len(v) < 5 else 8), v, 34 if len(v) < 4 else (24 if len(v) < 6 else 18), '#fff', 'Nunito,Arial')
    elif 'fc' in s:
        d = s['fc']
        if d == 1:
            o += '<circle cx="80" cy="60" r="46" fill="#C0392B" stroke="#7a1d16" stroke-width="2"/>'
        else:
            o += '<circle cx="80" cy="60" r="46" fill="#fff" stroke="#cdbf9e" stroke-dasharray="4 4"/><path d="%s" fill="#2F6FDE" stroke="#1d3f7a" stroke-width="2"/>' % wedge(80, 60, 46, -math.pi / d, math.pi / d)
    elif 'cuis' in s:
        col, n = CUIS[s['cuis']]
        w = 12 * n
        o += '<rect x="%d" y="48" width="%d" height="24" rx="2" fill="%s" stroke="#00000055" stroke-width="2"/>' % (80 - w // 2, w, col)
    elif 'marble' in s:
        c = COL[s['marble']]
        o += '<circle cx="80" cy="60" r="30" fill="%s"/><circle cx="70" cy="50" r="9" fill="#ffffff88"/>' % c
    elif 'b10' in s:
        k = s['b10']
        if k == 'rod':
            o += '<rect x="20" y="51" width="120" height="16" fill="#C0392B" stroke="#7a1d16"/>' + ''.join('<line x1="%d" y1="51" x2="%d" y2="67" stroke="#ffffff88"/>' % (20 + 12 * i, 20 + 12 * i) for i in range(1, 10))
        else:
            o += '<rect x="66" y="46" width="28" height="28" fill="#9AA0A6" stroke="#555"/>'
    elif 'ruler' in s:
        o += '<rect x="10" y="44" width="140" height="30" fill="#E8C46A" stroke="#8a6a00" stroke-width="2"/>' + ''.join(
            '<line x1="%g" y1="44" x2="%g" y2="%d" stroke="#5a4500" stroke-width="1.5"/>' % (10 + 140 * i / 12, 10 + 140 * i / 12, 60 if i % 6 else 66) for i in range(1, 12))
    elif 'clock' in s:
        o += '<circle cx="80" cy="60" r="46" fill="#fff" stroke="%s" stroke-width="5"/>' % INK + ''.join(
            '<circle cx="%.1f" cy="%.1f" r="2.6" fill="%s"/>' % (80 + 38 * math.sin(i * math.pi / 6), 60 - 38 * math.cos(i * math.pi / 6), INK) for i in range(12)) + \
            '<line x1="80" y1="60" x2="80" y2="28" stroke="%s" stroke-width="5"/><line x1="80" y1="60" x2="102" y2="60" stroke="%s" stroke-width="4"/>' % (INK, INK)
    elif 'protractor' in s:
        o += '<path d="M20 96 A60 60 0 0 1 140 96 Z" fill="#D7ECF7" stroke="#2c5a78" stroke-width="3"/>' + ''.join(
            '<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="#2c5a78" stroke-width="1.4"/>' % (80 + 60 * math.cos(math.pi * i / 18), 96 - 60 * math.sin(math.pi * i / 18), 80 + 52 * math.cos(math.pi * i / 18), 96 - 52 * math.sin(math.pi * i / 18)) for i in range(1, 18))
    elif 'ray' in s:
        c = COL[s['ray']]
        o += '<circle cx="24" cy="60" r="6" fill="%s"/><line x1="24" y1="60" x2="128" y2="60" stroke="%s" stroke-width="6"/><path d="M126 46l18 14l-18 14z" fill="%s"/>' % (c, c, c)
    elif 'line' in s:
        c = COL.get(s['line'], INK)
        dash = ' stroke-dasharray="12 9"' if s.get('dashed') else ''
        o += '<line x1="30" y1="60" x2="130" y2="60" stroke="%s" stroke-width="6"%s/><path d="M30 48l-16 12l16 12z" fill="%s"/><path d="M130 48l16 12l-16 12z" fill="%s"/>' % (c, dash, c, c)
    elif 'pb' in s:
        k = s['pb']
        shapes = {'hex': ('<polygon points="58,22 102,22 124,60 102,98 58,98 36,60" fill="#F2C230" stroke="#8a6a00" stroke-width="3"/>'),
                  'tri': ('<polygon points="80,22 124,98 36,98" fill="#2E7D32" stroke="#14451a" stroke-width="3"/>'),
                  'rhom': ('<polygon points="40,90 62,30 120,30 98,90" fill="#2F6FDE" stroke="#1d3f7a" stroke-width="3"/>'),
                  'trap': ('<polygon points="36,90 58,52 102,52 124,90" fill="#C0392B" stroke="#7a1d16" stroke-width="3"/>')}
        o += shapes[k]
    elif 'cube' in s:
        o += '<rect x="62" y="48" width="30" height="30" fill="#7FB3E6" stroke="#2c5a78" stroke-width="2"/><path d="M62 48 L72 38 L102 38 L92 48 Z M92 48 L102 38 L102 68 L92 78 Z" fill="#A9CDEF" stroke="#2c5a78" stroke-width="2"/>'
    elif 'prism' in s:
        fill = 'none' if s['prism'] == 'empty' else '#E9D8B4'
        o += ('<path d="M34 50 L104 50 L104 96 L34 96 Z" fill="%s" stroke="%s" stroke-width="4"/><path d="M34 50 L58 28 L128 28 L104 50 M104 96 L128 74 L128 28" fill="none" stroke="%s" stroke-width="4"/>'
              '<path d="M34 96 L58 74 L128 74 M58 74 L58 28" fill="none" stroke="%s" stroke-width="2" stroke-dasharray="6 5"/>' % (fill, INK, INK, INK))
    elif 'net' in s:
        r = lambda x, y, w, h: '<rect x="%d" y="%d" width="%d" height="%d" fill="#E9D8B4" stroke="%s" stroke-width="2"/>' % (x, y, w, h, INK)
        o += r(30, 46, 20, 28) + r(50, 46, 40, 28) + r(90, 46, 20, 28) + r(110, 46, 40, 28) + r(50, 30, 40, 16) + r(50, 74, 40, 16)
    elif 'graph' in s:
        o += '<path d="M28 18 V98 H146" fill="none" stroke="%s" stroke-width="4"/>' % INK + ''.join(
            '<line x1="28" y1="%d" x2="146" y2="%d" stroke="#cdbf9e"/>' % (98 - 16 * i, 98 - 16 * i) for i in range(1, 5)) + ''.join(
            '<line x1="%d" y1="18" x2="%d" y2="98" stroke="#cdbf9e"/>' % (28 + 24 * i, 28 + 24 * i) for i in range(1, 5))
    elif 'nline' in s:
        n = s['nline']
        o += '<line x1="14" y1="64" x2="146" y2="64" stroke="%s" stroke-width="4"/>' % INK + ''.join(
            '<line x1="%.1f" y1="54" x2="%.1f" y2="74" stroke="%s" stroke-width="3"/>' % (20 + 120 * i / n, 20 + 120 * i / n, INK) for i in range(n + 1))
    elif 'chart' in s:
        o += '<rect x="12" y="24" width="136" height="72" fill="#fff" stroke="%s" stroke-width="3"/><line x1="12" y1="46" x2="148" y2="46" stroke="%s" stroke-width="2"/>' % (INK, INK)
        o += ''.join('<line x1="%d" y1="24" x2="%d" y2="96" stroke="%s" stroke-width="2"/>' % (x, x, INK) for x in (57, 103))
        o += txt(34, 41, 'ones', 14, INK, 'Nunito,Arial') + txt(80, 41, 'tenths', 14, INK, 'Nunito,Arial') + txt(126, 41, 'hundredths', 12, INK, 'Nunito,Arial') + '<circle cx="57" cy="82" r="5" fill="%s"/>' % SEP
    elif 'bill' in s:
        o += '<rect x="20" y="32" width="120" height="58" rx="4" fill="#CFE8C9" stroke="#3d7a3a" stroke-width="3"/>' + txt(80, 72, '$' + s['bill'], 30 if len(s['bill']) < 3 else 26, '#1E5B1B', 'Nunito,Arial')
    elif 'obj' in s:
        k = s['obj']
        O = {
            'crate': '<rect x="38" y="38" width="84" height="56" fill="#B9874B" stroke="#6b4a22" stroke-width="3"/><path d="M38 56h84M38 76h84M50 38v56M110 38v56" stroke="#6b4a22" stroke-width="3"/>',
            'basket': '<path d="M32 56h96l-12 40H44z" fill="#C99A55" stroke="#6b4a22" stroke-width="3"/><path d="M50 56q30 -40 60 0" fill="none" stroke="#6b4a22" stroke-width="5"/><path d="M40 72h80M44 86h72" stroke="#6b4a22" stroke-width="2"/>',
            'jar': '<rect x="54" y="26" width="52" height="12" rx="3" fill="#8a6a3a"/><rect x="46" y="38" width="68" height="62" rx="12" fill="#D7ECF7" stroke="#2c5a78" stroke-width="3"/>',
            'plate': '<ellipse cx="80" cy="66" rx="58" ry="24" fill="#fff" stroke="#9aa" stroke-width="3"/><ellipse cx="80" cy="64" rx="38" ry="14" fill="none" stroke="#cdd" stroke-width="2"/>',
            'egg': '<ellipse cx="80" cy="62" rx="26" ry="34" fill="#C98B5A" stroke="#7a4f2a" stroke-width="3"/><ellipse cx="72" cy="50" rx="7" ry="10" fill="#ffffff55"/>',
            'flask': '<path d="M70 22h20v30l26 44H44l26-44z" fill="#D7ECF7" stroke="#2c5a78" stroke-width="3"/><path d="M52 82h56l8 14H44z" fill="#7FB3E6"/>',
            'truck': '<rect x="20" y="40" width="80" height="40" fill="#C0392B" stroke="#7a1d16" stroke-width="3"/><path d="M100 52h24l14 16v12h-38z" fill="#2F6FDE" stroke="#1d3f7a" stroke-width="3"/><circle cx="44" cy="86" r="10" fill="#333"/><circle cx="118" cy="86" r="10" fill="#333"/>',
            'stadium': '<ellipse cx="80" cy="70" rx="60" ry="26" fill="#C9B79C" stroke="#6b5a40" stroke-width="3"/><ellipse cx="80" cy="66" rx="40" ry="14" fill="#7FA34A" stroke="#6b5a40" stroke-width="2"/><path d="M20 70v-16M140 70v-16" stroke="#6b5a40" stroke-width="3"/>',
            'stadium2': '<ellipse cx="80" cy="70" rx="60" ry="26" fill="#D8B45A" stroke="#7a5a10" stroke-width="3"/><ellipse cx="80" cy="66" rx="40" ry="14" fill="#7FA34A" stroke="#7a5a10" stroke-width="2"/><path d="M20 70v-16M140 70v-16" stroke="#7a5a10" stroke-width="3"/>',
            'telescope': '<path d="M30 84L118 36" stroke="#8a6a3a" stroke-width="16" stroke-linecap="round"/><path d="M70 64l-18 38M70 64l14 38" stroke="#4a3a22" stroke-width="4"/>',
            'rope': '<path d="M16 60c20 -20 30 20 50 0s30 20 50 0s20 20 30 0" fill="none" stroke="#B9874B" stroke-width="9" stroke-linecap="round"/>',
            'table': '<rect x="24" y="44" width="112" height="14" fill="#9a6a3a" stroke="#5a3a1a" stroke-width="2"/><path d="M36 58v40M124 58v40" stroke="#5a3a1a" stroke-width="7"/>',
            'sack': '<path d="M52 36h56l12 62H40z" fill="#E6D3A8" stroke="#8a6a3a" stroke-width="3"/><path d="M56 36q24 -14 48 0" fill="none" stroke="#8a6a3a" stroke-width="4"/>',
        }
        o += O[k]
    elif 'coin' in s:
        o += '<circle cx="80" cy="60" r="38" fill="#C9CED6" stroke="#7b818a" stroke-width="4"/>' + txt(80, 71, s['coin'] + '¢', 30, '#1E1A2E', 'Nunito,Arial')
    return o + '</svg>'


# ---------------------------------------------------------------- page
def help_drawer(W, help_img):
    def s(n, img, title, text):
        return '<div class="vr-hs"><img src="%s" alt="%s" loading="lazy"><div class="t"><b class="k">%s</b><b>%s</b><br>%s</div></div>' % (help_img(img), E(title), n, E(title), text)
    return ('<details class="vr-help" id="vr-help"><summary><span>🛟 Having trouble in VR?<small>Steps with pictures, and a how-to video</small></span></summary><div class="in">'
            '<div class="vid"><iframe data-src="%s" title="How-to video: Optima On-Demand and Canvas" allowfullscreen></iframe></div>'
            '<p style="font-size:15px">These pictures come from other maps. Your map is <b>%s</b>. The buttons are the same.</p>'
            '<h5>🖥️ First time only: connect Canvas (on your computer)</h5>'
            % (VIDEO, E(W['map']))
            + s(1, 'vr-canvas-help-01-login.jpg', 'Log in', 'Go to <b>xr.optimaed.com</b>. Log in with your VR login.')
            + s(2, 'vr-canvas-help-02-authorize.jpg', 'Connect to Canvas', 'Click <b>Connect to Canvas</b>. Log in to Canvas, then click <b>Authorize</b>. You will see <b>Canvas connection completed</b>.')
            + s(3, 'vr-canvas-help-03-connected.jpg', 'Find our class', 'Click <b>Canvas</b> on the left and pick our class. You only do this one time.')
            + '<h5>🥽 In the headset</h5>'
            + s(4, 'vr-canvas-help-05-explore.jpg', 'Explore tab', 'Click <b>Explore</b>. Type the map name in <b>Filter environments</b>.')
            + s(5, 'vr-canvas-help-06-begin-solo.jpg', 'Begin Solo', 'Click the map, then click <b>Begin Solo</b>.')
            + s(6, 'vr-canvas-help-07-canvas.jpg', 'Read the assignment', 'Press the <b>top button on your right controller</b>. Click the <b>Canvas</b> tab and pick our assignment.')
            + s(7, 'vr-canvas-help-08-models.jpg', 'Bring out the models', 'Click <b>Models</b>. Type the gray word in <b>Filter models</b>. Click a model to bring it out.')
            + s(8, 'vr-canvas-help-08b-move.jpg', 'Move and resize', 'Grab a model with the <b>palm trigger</b>. Use <b>both</b> palm triggers to make it bigger or smaller.')
            + s(9, 'vr-canvas-help-10-camera.jpg', 'Take a photo', 'Click <b>Library</b>, then <b>Camera</b>. Move the tablet until your build fits. Click <b>Take photo</b>.')
            + s(10, 'vr-canvas-help-11-choose.jpg', 'Pick your photo', 'Click the <b>Canvas</b> tab and pick our assignment. Click <b>Choose from My Files</b>. Pick your newest photo, then click <b>Use this file</b>.')
            + s(11, 'vr-canvas-help-12-submitted.jpg', 'Submit to Canvas', 'Click <b>Submit to Canvas</b>. Look for the green <b>Submitted</b> tag. To leave, press the <b>Meta button</b>, then click <b>Quit</b>.')
            + '<h5>🔁 Didn’t work in VR? Use the website</h5>'
            + s(12, 'vr-canvas-help-13-portal-submit.jpg', 'Use the website', 'Go to <b>xr.optimaed.com</b> and click <b>Canvas</b>. Pick our assignment. Click <b>Choose from My Files</b>, pick your photo and submit it.')
            + '<p style="font-size:15px">Your photos save to <b>My Files</b> at xr.optimaed.com.</p>'
            '</div></details>')


def lines(ls):
    return '<ol class="vr-lines">%s</ol>' % ''.join('<li>%s</li>' % l for l in ls)


def turn_in(W):
    return 'ONE photo, or ONE video of 30 seconds or less where you say 1 or 2 sentences.' if W['vr'].get('allowVideo') else 'ONE photo of your build.'


def build(week_path, out_path, repo=False):
    W = json.load(open(week_path, encoding='utf-8'))
    wk, GD = W['week'], W['guide']
    canvas = W['canvasName']
    P = W['sketchbook']
    cards = calc_vr.build_cards(P['game'])
    models = [m for g in W['vr']['groups'] for m in g['models']]
    extra = W['vr'].get('extra')
    note_models = [m['name'] for m in models] + ([extra['model']['name']] if extra else [])

    def help_img(name):
        return 'images/' + name if repo else b64(kitfile('../../images/' + name, 'images/' + name), 'image/jpeg')
    gimg = 'assets/vr/guides/%s.png' % GD['key'] if repo else b64(kitfile('../../assets/vr/guides/%s.png' % GD['key'], 'shared/guides/%s.png' % GD['key']), 'image/png')

    def guide(text):
        return '<div class="wl-opti vr-guide"><img src="%s" alt="%s"><div class="bub"><b class="who">%s · %s</b>%s</div></div>' % (gimg, E(GD['alt']), E(GD['short']), E(GD['role']), E(text))

    def card(m):
        say = '' if m['say'].lower() == m['word'].lower() else '<b>%s</b>' % E(m['say'])
        return ('<div class="vr-model"><div class="vr-pic">%s<span class="vr-cnt">× %d</span></div><div>%s<span class="vr-word">%s</span></div></div>'
                % (draw(m['draw'], 'A drawing of ' + m['say']), m['count'], say, E(m['word'])))
    models_html = ''.join('<div class="vr-group"><h4>%s</h4><div class="vr-models">%s</div></div>' % (E(g['title']), ''.join(card(m) for m in g['models'])) for g in W['vr']['groups'])

    # ---------- VR steps (goal titles, one action per line)
    S = []
    S.append(('🖥️ Before your headset', 'Learn your models',
              lines(['Learn the gray search word on each card.', 'Count how many of each model you need.']) + models_html))
    S.append(('🥽 In VR', 'Start the commission',
              '<div class="vr-how">🔗 <b>First time?</b> <a href="https://xr.optimaed.com" target="_blank" rel="noopener">Connect Canvas</a> first.</div>'
              + lines(['Open the <b>On-Demand</b> app.', 'Click <b>Explore</b>.', 'Type <b>%s</b> in <b>Filter environments</b>.' % E(W['mapWord']),
                       'Click <b>%s</b>.' % E(W['map']), 'Click <b>Begin Solo</b>.'])))
    for i, b in enumerate(W['vr']['build']):
        pre = ['Find an open, flat spot.', 'Press the top button on your right controller.', 'Click <b>Models</b>.'] if i == 0 else []
        tip = '<div class="vr-how">✋ Grab a model with the <b>palm trigger</b>.</div>' if i == 0 else ''
        S.append(('', b['title'], lines(pre + b['lines']) + tip))
    S.append(('', 'Take the photo and send it', lines([
        'Step back until you see %s.' % W['vr']['photoFit'], 'Click <b>Library</b>, then <b>Camera</b>.', 'Click <b>Take photo</b>.',
        'Click the <b>Canvas</b> tab. Pick <b>%s</b>.' % E(canvas), 'Click <b>Choose from My Files</b>, then <b>Use this file</b>.',
        'Click <b>Submit to Canvas</b>.'])))
    S.append(('✅ After', 'Leave and check', lines(['Press the <b>Meta button</b>, then click <b>Quit</b>.', 'Find your photo in Canvas.'])))
    n = len(S)
    steps = []
    for i, (where, title, body) in enumerate(S):
        if where:
            steps.append('<div class="vr-where">%s</div>' % E(where))
        steps.append('<div class="vr-step" data-step="%d"><button class="vr-chk" type="button" aria-label="Mark step %d done" aria-pressed="false"></button>'
                     '<div><div class="sn">Step %d · %s</div><div class="st">%s</div></div></div>' % (i, i + 1, i + 1, E(title), body))
        if extra and i == 1 + len(W['vr']['build']):
            steps.append('<div class="vr-extra"><span class="vr-tag">VR only</span><b>Extra stop, if you have time</b><div class="st">%s<div class="vr-models" style="max-width:300px">%s</div></div></div>'
                         % (lines(extra['lines']), card(extra['model'])))

    vr = ('<section class="vr-pane on" id="vr-trip" aria-label="Commission in VR">'
          '<div class="wl-card"><div class="vr-kick">Commission in VR · about 12 to 15 minutes</div><h3 class="vr-h3">%s</h3>'
          '<div class="vr-today" id="vr-today">%s</div>'
          '<div class="vr-turn"><div id="vr-turnin"><span class="lab">Turn in:</span> %s</div><div id="vr-donewhen"><span class="lab">Done when:</span><ul class="vr-dw">%s</ul></div></div>'
          '<div class="wl-look"><b>👀 What am I looking at?</b> %s</div>'
          '<div class="vr-prog" aria-live="polite"><span id="vr-prog-t">0 of %d steps done</span><div class="bar"><i id="vr-prog-b"></i></div></div>'
          '%s'
          '<label class="vr-done"><input type="checkbox" id="vr-sent"> I sent my photo.</label>'
          '<div class="vr-sent-msg" id="vr-sent-msg">Commission done! %s</div>'
          '%s</div></section>'
          % (E(W['title']), W['vr']['today'], turn_in(W), ''.join('<li>%s</li>' % x for x in W['vr']['doneWhen']), W['vr']['look'], n, ''.join(steps),
             E(W['sealLine']), help_drawer(W, help_img)))

    # ---------- Sketchbook Day
    G = P['game']
    checklist = ['Game, Recheck pile empty', 'Notes', '2 sentences', 'Evidence', 'Reflection']
    notes = ''.join('<div class="pc-note"><label for="pc-n-%d">%s</label><textarea id="pc-n-%d" data-model="%s"></textarea><div class="pc-lights" id="pc-nl-%d" aria-live="polite"></div></div>'
                    % (i, E(nm), i, E(nm), i) for i, nm in enumerate(note_models))
    sents = ''.join('<div class="pc-note"><label for="pc-s-%d">%d. %s</label><textarea id="pc-s-%d" data-sent="%d"></textarea><div class="pc-lights" id="pc-sl-%d"></div></div>'
                    % (i, i + 1, E(f['lead']), i, i, i) for i, f in enumerate(P['sentences']))
    s_start = '<br>'.join(E(f['starter']) for f in P['sentences'])
    post = ('<section class="vr-pane" id="vr-post" aria-label="Sketchbook Day">'
            '<div class="wl-card"><div class="vr-kick">Sketchbook Day · about 15 to 18 minutes</div><h3 class="vr-h3">%s</h3>'
            '<div class="wl-look"><b>👀 What am I looking at?</b> %s</div>'
            '<div class="pc-check" id="pc-check"><h4>My list: <span id="pc-count">0 of 5</span></h4><ul>%s</ul></div>'
            '<div class="pc-sec" id="pc-game"><h4>1. Play: %s</h4><div class="pc-legend">%s</div><div id="vr-game"></div></div>'
            '<div class="pc-sec" id="pc-notes"><h4>2. Build it in words</h4><div class="pc-legend">Write one note for each model. Tell where it goes and what it shows.</div>%s</div>'
            '<div class="pc-sec" id="pc-sent"><h4>3. Write 2 sentences</h4>%s'
            '<div class="pc-legend" id="pc-stot">0 of 14 words</div>'
            '<button type="button" class="pc-help" aria-controls="pc-s-help" aria-expanded="false">Need help starting?</button><div class="pc-starters" id="pc-s-help" hidden>%s</div></div>'
            '<div class="pc-sec" id="pc-ev"><h4>4. Explain your evidence</h4><div class="pc-legend">Pick one game answer. Tell how you know it is right.</div>'
            '<select id="pc-ev-pick" aria-label="Pick one game answer"><option value="">Pick one</option></select>'
            '<textarea id="pc-ev-text" aria-label="How I know it is right"></textarea><div class="pc-lights" id="pc-evl"></div></div>'
            '<div class="pc-sec" id="pc-rf"><h4>5. Reflection</h4><div class="pc-legend">Use <b>because</b> in one sentence.</div>'
            '<div class="pc-note"><label for="pc-r-0">Something I noticed…</label><textarea id="pc-r-0" data-rf="0"></textarea></div>'
            '<div class="pc-note"><label for="pc-r-1">Next time I will…</label><textarea id="pc-r-1" data-rf="1"></textarea></div><div class="pc-lights" id="pc-rfl"></div>'
            '<button type="button" class="pc-help" aria-controls="pc-r-help" aria-expanded="false">Need help starting?</button>'
            '<div class="pc-starters" id="pc-r-help" hidden>Something I noticed is that ___ because ___.<br>Next time I will ___.</div></div>'
            '<div class="pc-sec" id="pc-send"><h4>Send your sketchbook page</h4><div class="vr-stamp2" id="pc-stamp">✔ %s</div>'
            '<button type="button" class="pc-copy" id="pc-copy" disabled>📋 %s</button>'
            '<div class="pc-lock" id="pc-lock" aria-live="polite">Locked until every checklist item is done: 0 of 5</div>'
            '<textarea class="pc-fallback" id="pc-fallback" hidden aria-label="Your sketchbook page text"></textarea><div class="pc-fbmsg" id="pc-fbmsg" aria-live="polite"></div>'
            '<ol class="pc-steps"><li>Press <b>%s</b>.</li><li>Open the Canvas assignment. Press <b>Start Assignment</b>.</li>'
            '<li>Press <b>Text Entry</b>. Paste your page.</li><li>Press <b>Submit Assignment</b>.</li></ol></div>'
            '</div></section>'
            % (E(P['title']), P['look'], ''.join('<li><i></i>%s</li>' % E(c) for c in checklist),
               E(G['title']), G['do'], notes, sents, s_start, E(W['stamp']), COPY_LABEL, COPY_LABEL))

    game_cfg = {'type': G['type'], 'cards': cards}
    if G['type'] == 'flip':
        game_cfg['pairs'] = [{'a': p['a'], 'b': p['b']} for p in G['pairs']]
        game_cfg['flipQ'] = G['flipQ']
    cfg = {'pre': 'g4math-vr2-%s' % wk, 'gameVersion': '%s-%d' % (wk, len(cards)), 'canvas': canvas, 'title': W['title'], 'week': wk,
           'ui': UI, 'game': game_cfg, 'models': note_models, 'mathWords': MATH_WORDS + W.get('mathWords', [])}

    paths = ('<div class="vr-paths" role="group" aria-label="Pick your path">'
             '<button class="vr-path" type="button" data-path="vr-trip" aria-pressed="true"><span class="ic">🥽</span><span><b>Commission in VR</b></span></button>'
             '<button class="vr-path" type="button" data-path="vr-post" aria-pressed="false"><span class="ic">📓</span><span><b>No headset today? Sketchbook Day</b></span></button></div>')
    h = W['hook']
    rows = ''.join('<tr><td>%s</td><td>%s</td></tr>' % (E(a), E(b)) for a, b in h['rows'])
    hook = ('<div class="wl-card"><div class="wl-look"><b>👀 What am I looking at?</b> A <b>commission</b> is a job someone asks you to do. This letter is your job from %s.</div>'
            '<div class="vr-letter"><div class="seal" aria-hidden="true">%s</div><div class="hd"><b>%s</b><span>%s</span></div>'
            '<table>%s</table><div class="vr-note"><small>A note from %s</small>%s</div></div></div>'
            % (E(GD['short']), W['emoji'], E(h['head']), E(h['sub']), rows, E(GD['short']), E(h['note'])))
    logo = 'assets/vr/optima-logo.png' if repo else b64(kitfile('../../assets/vr/optima-logo.png', 'shared/optima-logo.png'), 'image/png')
    header = ('<div class="header"><div class="header-brand"><div class="header-logo"><img src="%s" alt="Optima Academy"></div>'
              '<div><div class="header-org">Optima Academy Online</div><div class="header-sub">An Education Experience Company</div></div></div>'
              '<div class="header-title">%s VR: %s</div><div class="header-badge"><span>%s</span><span>Week %s · VR Commission</span></div></div>'
              % (logo, E(W['lesson']), E(W['title']), W['emoji'], wk))
    details = ''.join('<span>%s</span>' % E(d) for d in W['details'])
    top = ('<div class="wl-top"><div class="wl-hdr"><button class="wl-pill" id="wl-details-btn" aria-expanded="false">Activity details ▾</button></div>'
           '<div class="wl-details" id="wl-details">%s</div></div>' % details)
    credits = ('<footer class="vr-credits">All model pictures on this page are drawings, not photos of the VR models. '
               'Guide portraits are pixel drawings © Optima Academy Online.</footer>')
    if repo:
        css = '<link rel="stylesheet" href="assets/vr/base.css"><link rel="stylesheet" href="assets/vr/vr.css"><link rel="stylesheet" href="assets/vr/vr2.css">'
        js = '<script src="assets/vr/vr2.js"></script>'
    else:
        css = ''.join('<style>%s</style>' % open(p, encoding='utf-8').read() for p in (kitfile('../../assets/vr/base.css', 'shared/wf-lesson.css'), kitfile('../../assets/vr/vr.css', 'engine/vr.css'), os.path.join(KIT, 'engine', 'vr2.css')))
        js = '<script>%s</script>' % open(os.path.join(KIT, 'engine', 'vr2.js'), encoding='utf-8').read()
    page = ('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
            '<!-- G4 Math VR v2 · Week %s · built by tools/vr/build_vr2.py from weeks/%s/week.json. Edit the JSON, not this file. -->'
            '<title>%s VR · %s</title>%s</head><body class="g4m-vr g4m-vr2"><div class="page-wrap">%s%s<main class="vr">%s%s%s%s</main>%s</div>'
            '<script>window.VR=%s;</script>%s</body></html>'
            % (wk, wk, E(W['lesson']), E(W['title']), css, header, top, hook, guide(W['say']['brief']), paths, vr + post, credits,
               json.dumps(cfg, ensure_ascii=False).replace('</', '<\\/'), js))
    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
    open(out_path, 'w', encoding='utf-8').write(page)
    return W, cards


def canvas_text(W):
    """The Canvas assignment description (plain words, same control names as the page)."""
    models = [m for g in W['vr']['groups'] for m in g['models']]
    strip = lambda s: re.sub(r'<[^>]+>', '', s)
    L = [W['canvasName'], '', 'Commission %s from %s. Pick ONE path.' % (W['week'], W['guide']['name']), '',
         'PATH 1: COMMISSION IN VR, about 12 to 15 minutes', strip(W['vr']['today']), 'Turn in: ' + turn_in(W),
         'Done when: ' + '; '.join(strip(x) for x in W['vr']['doneWhen']) + '.',
         'Map: %s (type %s in Filter environments, then click Begin Solo).' % (W['map'], W['mapWord']),
         'Models (type the search word in Filter models):']
    for m in models:
        L.append('  %s × %d: search "%s"' % (m['name'], m['count'], m['word']))
    for b in W['vr']['build']:
        L.append(b['title'] + ': ' + ' '.join(strip(x) for x in b['lines']))
    L += ['Send it: Library, Camera, Take photo. Then the Canvas tab, pick this assignment, Choose from My Files, Use this file, Submit to Canvas.', '',
          'PATH 2: SKETCHBOOK DAY (no headset), about 15 to 18 minutes',
          'Open the VR page for week %s and press "No headset today? Sketchbook Day". Do all 5 jobs on the list:' % W['week'],
          '  1. Play the game until the Recheck pile is empty.', '  2. Build it in words: one note for every model.', '  3. Write 2 sentences.',
          '  4. Explain your evidence.', '  5. Reflection.',
          'Then press %s. Here, press Start Assignment, then Text Entry. Paste your page and press Submit Assignment.' % COPY_LABEL, '',
          'Canvas settings: Submission type Online. File Uploads ON (the VR photo). Text Entry ON (Sketchbook Day). File types: not restricted. Media Recording: off.']
    return '\n'.join(L)


if __name__ == '__main__':
    a = [x for x in sys.argv[1:] if not x.startswith('--')]
    W, cards = build(a[0], a[1], repo='--repo' in sys.argv)
    print('built', a[1], len(cards), 'cards')

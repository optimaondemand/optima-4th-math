# Lesson 4.11.05 · Perimeter Part 2 (composite figures) · the classical-guide layer (Leonardo da Vinci, Milan 1495)
# Dimensions 4B Chapter 11 Lesson 5 (perimeter of composite figures: M1 find each missing side then add all; M2 slide the
# cut sides out to the bounding rectangle, area changes but perimeter does not) + the IP.
# The IP leans on M2 (Q2, Q4 compare to the bounding rectangle; Q5 area vs perimeter; Q6 the area-for-perimeter mistake).
# Every taught spot has its own numbers; no IP problem or single IP fact is solved where students are taught (see notes.md).
# Run: python3 tools/sparkle/build_lesson.py 11-05
import re

def job(story, steps):
    return ('<div class="task-box"><div class="task-label">Your job</div><p>%s</p></div>' % story
            + '<div class="mk-todo"><b>What to do</b><ol>' + ''.join('<li>%s</li>' % x for x in steps) + '</ol></div>')

def act(id, color, icon, title, sub, body, cls='bl-slate', extra=''):
    return ('<div class="activity %s" id="%s"%s><div class="activity-head"><div class="activity-num" style="background:%s;">%s</div><div><div class="activity-title">%s</div>'
            '<div class="activity-sub">%s</div></div></div><div class="activity-body">%s</div></div>') % (cls, id, extra, color, icon, title, sub, body)

def jbox(id, prompt, data, ph=''):
    data = data.replace(' — ', ' · ')
    return ('<div class="journal-label">%s <span class="saved-dot" id="dot-%s"></span></div>'
            '<textarea class="journal-box" data-label="%s" id="journal-%s" oninput="autoSave(this,\'dot-%s\')" placeholder="%s"></textarea>') % (prompt, id, data, id, id, ph)

RUST = '#9e4552'; SLATE = '#3A6B9A'; GREEN = '#2DB87A'; NAVY = '#0E1C42'; WELL = '#5B7BA6'; Z = 16

# ── composite-figure pictures, to scale, labelled sides, "?" on a missing side ───────────────────────────────
def _t(px, py, s, col=NAVY, size=12):
    return '<text x="%d" y="%d" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="%d" fill="%s">%s</text>' % (round(px), round(py), size, col, s)
def Lsvg(bw, bh, nw, nh, well=False, hideTop=False, hideRight=False, u='ft'):
    PAD = 28; W = PAD * 2 + bw * Z; H = PAD * 2 + bh * Z; topP = bw - nw; rightP = bh - nh
    X = lambda v: round(PAD + v * Z); Y = lambda v: round(PAD + v * Z)
    pts = [(0, 0), (topP, 0), (topP, nh), (bw, nh), (bw, bh), (0, bh)]
    d = 'M' + ' L'.join('%d %d' % (X(a), Y(b)) for a, b in pts) + ' Z'
    g = '<path d="%s" fill="#EAF6EC" stroke="%s" stroke-width="3"/>' % (d, NAVY)
    g += _t(X(topP / 2), Y(0) - 10, '?' if hideTop else '%d %s' % (topP, u), RUST if hideTop else NAVY)
    g += _t(X(topP + nw / 2), Y(0) - 10, '%d %s' % (nw, u), WELL)
    g += _t(X(0) - 12, Y(bh / 2) + 4, '%d %s' % (bh, u))
    g += _t(X(bw / 2), Y(bh) + 18, '%d %s' % (bw, u))
    g += _t(X(bw) + 14, Y(nh / 2) + 4, '%d %s' % (nh, u), WELL)
    g += _t(X(bw) + 14, Y(nh + rightP / 2) + 4, '?' if hideRight else '%d %s' % (rightP, u), RUST if hideRight else NAVY)
    if well:
        g += '<circle cx="%d" cy="%d" r="%d" fill="#DCE7F3" stroke="%s" stroke-width="1.5"/>' % (X(topP + nw / 2), Y(nh / 2), min(nw, nh) * Z / 2 - 3, WELL)
    return '<svg viewBox="0 0 %d %d" class="mk-svg" role="img" aria-label="An L shape %d by %d with a %d by %d corner cut out">%s</svg>' % (W, H, bw, bh, nw, nh, g)
def Tsvg(bw, bh, sw, sh, hideShoulder=False, u='ft'):
    PAD = 28; W = PAD * 2 + bw * Z; H = PAD * 2 + (bh + sh) * Z; sh0 = (bw - sw) / 2
    X = lambda v: round(PAD + v * Z); Y = lambda v: round(PAD + v * Z)
    pts = [(0, 0), (bw, 0), (bw, bh), (sh0 + sw, bh), (sh0 + sw, bh + sh), (sh0, bh + sh), (sh0, bh), (0, bh)]
    d = 'M' + ' L'.join('%d %d' % (X(a), Y(b)) for a, b in pts) + ' Z'
    g = '<path d="%s" fill="#EAF6EC" stroke="%s" stroke-width="3"/>' % (d, NAVY)
    g += _t(X(bw / 2), Y(0) - 10, '%d %s' % (bw, u))
    g += _t(X(0) - 12, Y(bh / 2) + 4, '%d %s' % (bh, u)); g += _t(X(bw) + 14, Y(bh / 2) + 4, '%d %s' % (bh, u))
    g += _t(X(sh0 / 2), Y(bh) + 14, '?' if hideShoulder else '%d %s' % (sh0, u), RUST if hideShoulder else NAVY)
    g += _t(X(sh0 + sw + sh0 / 2), Y(bh) + 14, '?' if hideShoulder else '%d %s' % (sh0, u), RUST if hideShoulder else NAVY)
    g += _t(X(sh0) - 12, Y(bh + sh / 2) + 4, '%d %s' % (sh, u)); g += _t(X(sh0 + sw) + 12, Y(bh + sh / 2) + 4, '%d %s' % (sh, u))
    g += _t(X(bw / 2), Y(bh + sh) + 18, '%d %s' % (sw, u))
    return '<svg viewBox="0 0 %d %d" class="mk-svg" role="img" aria-label="A T shape, a bar %d by %d with a stem %d by %d">%s</svg>' % (W, H, bw, bh, sw, sh, g)

# ── header: clean top (the layer adds Standards, Read aloud and the windows switch)
for mk in ['<div class="quote-strip">', '<div class="standards-toggle-bar"', '<div class="info-strip">', '<div class="explorer-strip">', '<div class="need-strip">']:
    replace_block(mk, '')
m = re.search(r'<div class="intro-2col">', s); i = m.start(); j = block_end(s, i)
# the EQ card: a plain labelled L-shape with "?" on the two missing sides. No story names (students haven't met anyone yet).
INTRO = ('<div class="intro-2col"><div class="intro-card theme-question"><div class="intro-card-head"><div class="intro-card-head-icon">❓</div><div><div class="intro-card-head-label">Essential Question</div>'
  '<div class="intro-card-head-title">How far is it around a shape that bends?</div></div></div>'
  '<div class="intro-card-body cw-eq-body">'
  + Lsvg(9, 5, 3, 2, hideTop=True, hideRight=True)
  + '<p class="pq-eq-note" style="margin-top:6px;">Some sides carry <strong>no number</strong>. Find each missing side, then walk every side once. That distance is the <strong>perimeter</strong>.</p></div></div>'
  '<div class="intro-card theme-objectives"><div class="intro-card-head"><div class="intro-card-head-icon">🎯</div><div><div class="intro-card-head-label">Today\'s Objectives</div><div class="intro-card-head-title">You will…</div></div></div><div class="intro-card-body">'
  '<div class="obj-line"><span class="obj-icon">🧩</span><span><strong>Find a missing side</strong> by taking the cut away from the whole side.</span></div>'
  '<div class="obj-line"><span class="obj-icon">🚶</span><span><strong>Find the perimeter</strong> of a shape that bends by adding every side once.</span></div>'
  '<div class="obj-line"><span class="obj-icon">⬜</span><span><strong>Slide the sides out</strong> to the bounding rectangle: the area changes, but the perimeter does not.</span></div></div></div></div>')
s = s[:i] + '<details class="pq-intro" open><summary>❓ Essential Question &amp; 🎯 Objectives</summary>' + INTRO + '</details>' + s[j:]

# ── the fact warm-up: the sevens (so the 2-minute fact check has a family) + take-aways (finding a missing side is a subtraction).
# No fact the IP needs (24, 28, 40, 42) and no taught side-computation (10-4, 6-2, 8-2, etc.) and no job answer.
FACTS = [('7 × 3', '21'), ('7 × 9', '63'), ('7 × 8', '56'), ('7 × 5', '35'), ('7 × 7', '49'),
         ('15 − 7', '8'), ('14 − 6', '8'), ('16 − 9', '7'), ('13 − 8', '5'), ('11 − 6', '5')]
i = s.index('<div class="fluency-box" data-timed="true">'); j = block_end(s, i); FL = s[i:j]
gi = FL.index('<div class="fluency-grid" id="fluencyGrid">'); gj = block_end(FL, gi)
FL = FL[:gi] + '<div class="fluency-grid" id="fluencyGrid">' + ''.join(
    '<div class="fluency-item"><span class="fluency-q">%s =</span><input autocomplete="off" class="fluency-input" data-answer="%s" inputmode="numeric" type="text" aria-label="%s"/></div>\n'
    % (q, a, q) for q, a in FACTS) + '</div>' + FL[gj:]
# this page shipped as a Q4 TIMED check; make it the untimed classical fact warm-up (answers save, fix and check again)
def _swap(old, new):
    global FL
    assert old in FL, 'fluency anchor missing: ' + old[:40]
    FL = FL.replace(old, new)
_swap('data-timed="true"', 'data-timed="false"')
_swap('<div class="fluency-timer-ui"><span class="fluency-timer-display" id="fluencyTimerDisplay">60s</span><button class="fluency-start-btn" id="fluencyStartBtn" onclick="fluencyStart()">Start 1-Minute Check</button></div>', '')
_swap('<button class="fluency-check-btn" disabled="" id="fluencyCheckBtn" onclick="fluencyCheck()">', '<button class="fluency-check-btn" id="fluencyCheckBtn" onclick="fluencyCheck()">')
_swap('<div class="fluency-head-icon">⏳</div>', '<div class="fluency-head-icon">✖️</div>')
_swap('<div class="fluency-head-label">TIMED FLUENCY CHECK</div><div class="fluency-head-title">Mixed All-Operations — One-Minute Check</div>',
      '<div class="fluency-head-label">FACT WARM-UP</div><div class="fluency-head-title">The Sevens, and Take-Aways</div>')
_swap('Unit check — Quarter 4 timed fluency. Click Start, then answer as many as you can in 60 seconds. Answers lock in automatically when time is up.',
      'To find a side with no number, you take the cut away. Type each answer, then press Check. You can fix and check again.')
_swap('data-label="Fluency Warm-Up (Mixed All-Operations — One-Minute Check)"', 'data-label="Fact Warm-Up (The Sevens, and Take-Aways)"')
assert 'var FLUENCY_TIMED = true;' in s; s = s.replace('var FLUENCY_TIMED = true;', 'var FLUENCY_TIMED = false;')
assert 'var FLUENCY_TITLE = "Mixed All-Operations — One-Minute Check";' in s
s = s.replace('var FLUENCY_TITLE = "Mixed All-Operations — One-Minute Check";', 'var FLUENCY_TITLE = "The Sevens, and Take-Aways";')
s = s.replace('onclick="switchTab(\'learn\')">📐 Learn ', 'onclick="switchTab(\'learn\')">📐 Lesson ')

def grab(marker):
    i = s.index(marker); return s[i:block_end(s, i)]
GATHER = grab('<div class="gathered-box">')
TURNIN = grab('<div class="turn-in-card">')
for a, b in [('<span>I completed both quick-check problems above.</span>', '<span>I finished all five pen jobs.</span>'),
             ('<span>I labeled every side of each composite figure clockwise (A, B, C, D, E, F).</span>', '<span>I answered every Show What You Know question and the Prove It. (The bonus is optional.)</span>'),
             ('<span>I showed the subtraction for each missing side and the full sum.</span>', '<span>Every fence answer is in plain units (ft), not square units.</span>')]:
    assert a in TURNIN, 'turn-in anchor missing: ' + a; TURNIN = TURNIN.replace(a, b)

def panel(tab, inner):
    global s
    k = s.index('<div class="tab-panel%s" id="tab-%s">' % (' active' if tab == 'warmup' else '', tab)); e = block_end(s, k)
    if tab == 'assignment':
        e = s.index('<div class="footer">')
    head = s[k:s.index('>', k) + 1]
    s = s[:k] + head + inner + '</div>' + s[e:]

def nextbtn(text, tab, label):
    return '<div class="tab-next-wrap"><p class="tab-transition-voice">%s</p><button class="tab-next-btn" onclick="switchTab(\'%s\')">%s</button></div>' % (text, tab, label)

def nudge(tool, name, text):
    return ('<div class="cw-nudge"><a class="cw-tool" href="manipulatives/tool.html?t=%s&amp;st=1" target="_blank" rel="noopener" title="%s">'
            '<span aria-hidden="true">🧮</span> Try the <b>%s</b> ↗</a></div>' % (tool, text.replace('"', '&quot;'), name))

# ═════════ WARM-UP (Dimensions Think) ═════════
# The guide's Think: a pen that bends around the old well. 10 ft by 6 ft, a 4 by 2 corner cut → the Perimeter Walker.
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: The Hounds\' Pen', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🐾</span><p>The Duke\'s hounds need a pen. It is <strong>10 feet</strong> along the bottom and <strong>6 feet</strong> up the side, '
  'but the <strong>old well</strong> sits in one corner, so a <strong>4 foot by 2 foot</strong> square is cut out for it. The fence has to go all the way around, even the little sides by the well. '
  '<strong>How much fence is needed?</strong></p></div>'
  + jbox('notice', '👀 What do you notice about the pen and the well? What do you wonder?', 'Warm-Up — I notice, I wonder', 'I notice… I wonder…')
  + tip('leo', 'Make a guess before you start. Then find the two missing sides, and walk every side once.')
  + model('think'), cls='bl-yellow')
MENTAL = ('<div class="activity bl-yellow" id="mk-mental" style="margin-top:16px;"><div class="activity-head"><div class="activity-num" style="background:#F2B705;color:#0E1C42;">🧠</div>'
  '<div><div class="activity-title">Mental Math</div><div class="activity-sub">One strategy, three quick problems</div></div></div><div class="activity-body">'
  + tip('felix', 'A pen can have five or six sides to add. Look for two sides that make ten, add those first, then put the tens together.') + model('mental') + '</div></div>')
panel('warmup', FL + MENTAL + BOARD + win('well') + THINK
      + nextbtn('Next: on the Lesson tab, you watch how to find the fence around a shape that bends, then take on the pen jobs.', 'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
def bub(who, name, text):
    return '<div class="bubble %s"><div class="bubble-avatar">%s</div><div class="bubble-body"><div class="bubble-name">%s</div><div class="bubble-text">"%s"</div></div></div>' % (who, who[0].upper(), name, text)

WAYS = ('<div class="activity bl-violet" id="mk-ways"><div class="activity-head"><div class="activity-num" style="background:#6B3FA0;">👋</div><div><div class="activity-title">The Math Crew: Four Ways</div>'
     '<div class="activity-sub">The hounds\' pen: 10 ft by 6 ft, a 4 by 2 corner for the well</div></div></div><div class="activity-body">'
     '<p>Here is how the Math Crew found the fence. Which way is most like yours?</p>'
     '<div class="bubble-row">' + bub('atlas', 'Atlas: find the missing sides', 'The top is 10 − 4 = 6. The side by the well is 6 − 2 = 4. Then 10 + 6 + 6 + 2 + 4 + 4 = 32 feet.')
     + bub('felix', 'Felix: slide the sides out', 'Slide the cut sides out and it is a 10 by 6 rectangle. 10 + 6 = 16, doubled is 32. The same fence.') + '</div>'
     '<div class="bubble-row">' + bub('hazel', 'Hazel: walk every side', 'I walked all the way around, one side at a time, and added them as I went: 32 feet.')
     + bub('cora', 'Cora: check the units', 'The answer is 32 feet, not 32 square feet. Fence is a length. The ground inside is a different question.') + '</div>'
     + jbox('compare', '✏️ Which Crew way is most like yours? Why?', 'Lesson — My way and the Crew\'s ways')
     + '</div></div>')

GUIDED = act('mk-guided', GREEN, '🌳', 'Your Turn', 'A pen 8 ft by 5 ft, a 2 by 2 corner for a tree',
  '<p style="font-weight:700;">Now a pen with a tree in one corner. It is <strong>8 feet</strong> by <strong>5 feet</strong>, with a <strong>2 foot by 2 foot</strong> corner cut out for the tree. '
  '<strong>How much fence goes around it?</strong> Each step opens when you finish the one before it.</p>'
  + tip('cora', 'Find the two sides with no number first. Then walk every side, even the little ones by the tree.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 Leonardo\'s Measuring Rules</div>'
  '<p>The <strong>perimeter</strong> is the distance all the way around a shape, even one that bends. Here is how I find it.</p>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;"><li><b>Find the missing sides:</b> a cut corner makes a side shorter. Take the cut away from the whole side.</li>'
  '<li><b>Walk every side once:</b> add them all, even the two little sides by the cut.</li>'
  '<li><b>Or slide the sides out:</b> move the cut sides out to make one big rectangle, its <b>bounding rectangle</b>. The ground inside changes, but the fence is the same. So the perimeter equals the rectangle around it.</li></ol>'
  '<p>Perimeter is a <strong>length</strong>, so the answer is in plain units: feet, meters, centimeters. Never square units.</p>'
  '<div class="cw-aside"><b>Watch out.</b> Do not multiply the two outside sides. <b>Length × width</b> gives the <em>ground inside</em>, in square units, not the fence around the edge.</div>'
  + tip('leo', 'The sliding trick is my favourite. A bent pen and the rectangle that boxes it always use the same fence.')
  + '</div>')

# Study It: a T-shaped kennel roof, solved two ways (add every side; slide out to the bounding rectangle). New numbers.
STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head"><div class="activity-num" style="background:%s;">🔍</div><div><div class="activity-title">Study It: The Kennel Roof</div>'
 '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
 '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. This T-shaped roof is solved two ways. Both ways get the same answer. Read the one that makes more sense to you.</p>'
 '<div class="task-box"><div class="task-label">Problem</div><p>The kennel roof is a <strong>T</strong>. The top bar is <strong>10 ft</strong> wide and <strong>2 ft</strong> tall. The stem hangs down the middle, <strong>4 ft</strong> wide and <strong>4 ft</strong> tall. How much trim goes around the edge?</p></div>'
 + Tsvg(10, 2, 4, 4)
 + '<div class="we-two"><div class="we-way"><h5>Way 1: find the missing sides, add every side</h5><ol><li>Each shoulder of the bar has no number: (10 − 4) ÷ 2 = <b>3 ft</b> each.</li>'
 '<li>Now walk all 8 sides: 10 + 2 + 3 + 4 + 4 + 4 + 3 + 2.</li><li>That is <b>32 feet</b> of trim.</li></ol></div>'
 '<div class="we-way"><h5>Way 2: slide the sides out</h5><ol><li>Slide the two bottom corners out to fill the rectangle.</li><li>It becomes a <b>10 ft by 6 ft</b> rectangle (the stem is 4 tall, the bar 2 tall).</li>'
 '<li>10 + 6 = 16, doubled is <b>32 feet</b>. The same answer.</li></ol></div></div>'
 '<p style="margin:8px 0;font-weight:700;color:#3A4A6B;">Both ways: 32 feet. ✓ Which way has fewer steps for you?</p></div></div>') % SLATE

WALK = act('mk-walk', SLATE, '🚶', 'Walk and Slide', 'Job 2 · Walk every side, then slide the sides out',
  job('A hound pen bends around the well. First find the fence by walking every side. Then slide the cut sides out and check it against the rectangle around it. <strong>Does the fence change?</strong>',
      ['Round 1: a pen 11 ft by 6 ft, a 3 by 2 corner. Find the two missing sides, then tap every side to walk it.',
       'Round 2: the same pen. Drag the two cut sides out to the corner, then find the fence around the whole rectangle.'])
  + tip('hazel', 'Watch what happens to the fence when the sides slide out. The ground gets bigger, but the walk around stays the same.') + model('walk'),
  cls='bl-slate', extra=' style="margin-top:16px;"')

SHAPES = act('mk-shapes', RUST, '🪜', 'A T and a Staircase', 'Job 3 · Count every side, even the little ones',
  job('Two more shapes that bend: a T-shaped kennel roof and a staircase ramp. <strong>How far is it around each one?</strong>',
      ['Round 1: the T roof. Find each missing shoulder, then add all 8 sides.',
       'Round 2: the staircase. Count how many sides it has, add them, and compare it with the square around it.'])
  + tip('atlas', 'A T has 8 sides and a 2-step staircase has 6. Count every straight piece, even the short ones.')
  + model('shapes'), cls='bl-violet', extra=' style="margin-top:16px;"')

MIX = act('mk-mix', SLATE, '⚖️', 'Around It and Inside It', 'Job 4 · Perimeter and area in the same pen',
  job('An L-shaped pen bends around the well. The kennel boy wants to know two things: how much fence goes around it, and how much ground it holds. '
      '<strong>Find what goes around the pen and what it holds inside.</strong>',
      ['The pen is 9 ft by 4 ft, with a 3 by 2 corner cut for the well.',
       'Find the ground inside (take the well corner away), then the fence around the edge.',
       'Then say how much ribbon would go along the whole edge.'])
  + tip('cora', 'Watch your units. Area is in square feet. Perimeter and ribbon are in plain feet.') + model('mix'),
  cls='bl-slate', extra=' style="margin-top:16px;"')

FIX = act('mk-fix', RUST, '📝', 'Bernardo\'s Note: 70 Feet of Fence?', 'Job 5 · Find and fix the mistake',
  job('Bernardo\'s L-pen is <strong>10 ft</strong> by <strong>7 ft</strong>, with a <strong>3 by 2</strong> corner cut for the well. '
      'His note says the fence is <strong>10 × 7 = 70 feet</strong>. '
      '<strong>What did he do wrong? How much fence is really needed?</strong>',
      ['Find the two missing sides of the bent pen.',
       'Find the real fence by adding all six sides.',
       'Then write what Bernardo did wrong.'])
  + tip('felix', 'Length × width gives the ground inside, in square feet. The fence walks the edge.') + model('fix')
  + jbox('fix', '✏️ What was Bernardo\'s mistake? How do you fix it?', 'Lesson — Bernardo\'s mistake'), cls='bl-violet', extra=' style="margin-top:16px;"')

BIG = ('The perimeter of a shape that bends is the distance all the way around it. Some sides carry no number, so find each '
       'missing side first by taking the cut away from the whole side, then add every side once. You can also slide the cut '
       'sides out to the rectangle that boxes the shape: the ground inside changes, but the fence is the same. Perimeter is a '
       'length, so the answer is in plain units, never square units.')
PIC = ('<div class="cw-two" style="align-items:center;"><div>' + Lsvg(9, 5, 3, 2, well=True)
 + '<p style="text-align:center;font-weight:800;">Walk every side: 9 + 5 + 6 + 2 + 3 + 3 = 28</p></div>'
 + '<div>' + Lsvg(9, 5, 0, 0) + '<p style="text-align:center;font-weight:800;">Slide the sides out: 9 + 5, doubled = 28</p></div></div>')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
 '<p class="op-big"><strong>' + BIG + '</strong></p>' + PIC
 + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson — The big idea in my own words') + '</div>')

def station(n, title, sub, inner):
    return '<div class="cw-station" data-st="%d" data-title="%s" data-sub="%s">%s</div>' % (n, title, sub, inner)
panel('learn', station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
      + station(2, 'Practice together', 'Study a solved one, walk and slide, and two more shapes', STUDY + WALK + SHAPES)
      + station(3, 'On your own', 'Around it and inside it, Bernardo\'s note, the big idea', MIX + win('note') + FIX + ONEPIC)
      + nextbtn('Five pen jobs. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div><div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
 + tip('leo', 'Before each problem, ask yourself: am I walking around the edge, or covering the inside?')
 + problem(1, 'Two missing sides, then around.',
        '<p>A pen is <strong>12 ft</strong> along the bottom and <strong>5 ft</strong> up the side, with a <strong>4 by 2</strong> corner cut for a post.</p>' + Lsvg(12, 5, 4, 2, hideTop=True, hideRight=True)
        + part('Problem 1 (a)', '(a) The missing top side: 12 − 4 = ' + box('1a', 'Problem 1 a, feet', 'ft'))
        + part('Problem 1 (b)', '(b) The missing side by the post: 5 − 2 = ' + box('1b', 'Problem 1 b, feet', 'ft'))
        + part('Problem 1 (c)', '(c) Add all six sides: 12 + 5 + 8 + 2 + 4 + 3 = ' + box('1c', 'Problem 1 c, feet', 'ft')))
 + problem(2, 'Around it and inside it.',
        '<p>An L-shaped rug is <strong>7 ft</strong> by <strong>4 ft</strong>, with a <strong>2 by 2</strong> corner cut out.</p>' + Lsvg(7, 4, 2, 2, well=False)
        + part('Problem 2 (a)', '(a) The ground inside: 7 × 4 − 2 × 2 = ' + box('2a', 'Problem 2 a, square feet', 'sq ft'))
        + part('Problem 2 (b)', '(b) The ribbon all the way around the edge: ' + box('2b', 'Problem 2 b, feet', 'ft')))
 + nudge('whiteboard', 'Grid Whiteboard', 'Stuck? Draw the shape on the Grid Whiteboard and write a length on every side.')
 + problem(3, 'A T-shaped sign.',
        '<p>A sign is a <strong>T</strong>: the top bar is <strong>6 ft</strong> wide and <strong>2 ft</strong> tall, the stem <strong>2 ft</strong> wide and <strong>2 ft</strong> tall.</p>' + Tsvg(6, 2, 2, 2, hideShoulder=True)
        + part('Problem 3 (a)', '(a) Each missing shoulder: (6 − 2) ÷ 2 = ' + box('3a', 'Problem 3 a, feet', 'ft'))
        + part('Problem 3 (b)', '(b) Add all 8 sides: ' + box('3b', 'Problem 3 b, feet', 'ft')))
 + model('bonus')
 + act('mk-prove', RUST, '🧾', 'Prove It: Does a Bent Pen Save Fence?', 'Answer the Essential Question',
     job('Bernardo says, "A pen that bends around the well needs <strong>less fence</strong> than a full rectangle pen, because it holds less ground." '
         'Leonardo stakes a bent pen <strong>9 ft by 6 ft</strong> with a <strong>3 by 3</strong> corner for the well, next to a full rectangle pen <strong>9 ft by 6 ft</strong>. '
         '<strong>Prove whether Bernardo is right.</strong>',
         ['Find the bent pen\'s fence, the rectangle pen\'s fence, and the bent pen\'s ground.',
          'Compare the two fences.',
          'Write your proof: both fences, the ground, and what it shows.'])
     + model('prove')
     + jbox('prove', '✏️ My proof', 'Show What You Know — Prove it: does a bent pen save fence'), cls='bl-violet', extra=' style="margin-top:16px;"')
 + win('wrap')
 + ('<div class="cw-howto" id="mk-howto"><h4>📮 How to turn in your work</h4><ol>'
    '<li>Check the list at the bottom: all five jobs, every Show What You Know question and the Prove It.</li>'
    '<li>Press <b>Gather My Answers</b>, then <b>Copy All Answers</b>. (Or print it or save it as a PDF.)</li>'
    '<li>Open this lesson\'s assignment in Canvas.</li>'
    '<li>Paste your answers (or upload the PDF), then press <b>Submit</b>.</li></ol></div>')
 + GATHER
 + '<div class="activity bl-slate" id="mk-next" style="margin-top:18px;border-left-color:#0E8A8C;"><div class="activity-head"><div class="activity-num" style="background:#0E8A8C;color:#fff;">🗺️</div><div><div class="activity-title">What\'s Next</div><div class="activity-sub">Coming up in Unit 11</div></div></div>'
   '<div class="activity-body"><p>That was the last new lesson in Unit 11. Next, you bring <strong>area and perimeter together</strong> to practice: paths and borders, pens that bend, and choosing whether a question is about the edge or the ground inside. Then you show it all on the Unit 11 check.</p></div></div>'
 + TURNIN + '</div></div>')
panel('assignment', SW)
answer_boxes_save()

# no em dash in the gathered journal's first line; footer year
s = re.sub(r"(let out='Lesson 4\.\d\d\.\d\d) — ([^']*?)(\\n\\n')", lambda m: m.group(1) + ' · ' + m.group(2).replace(' — ', ', ') + m.group(3), s)
s = s.replace('© 2025 Optima Academy Online', '© 2026 Optima Academy Online')

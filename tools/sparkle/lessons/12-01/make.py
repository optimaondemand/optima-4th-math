# Lesson 4.12.01 · Tenths, Part 1 · the classical-guide layer (Simon Stevin, Leiden water-works, ~1585)
# Read a tenth off a scale split into ten: one whole split into ten equal parts; write it as a fraction over ten and a
# decimal. Centerpiece: OAOKit.tenthsStrip (the canal water-gauge). The IP wins; no IP problem or single IP fact is solved
# where students are taught (free pure tenths 0.2 and 0.6; every other taught value is whole+tenths with a 2 or 6). See notes.md.
# Run: python3 tools/sparkle/build_lesson.py 12-01
import re

def job(story, steps):
    return ('<div class="task-box"><div class="task-label">Your job</div><p>%s</p></div>' % story
            + '<div class="mk-todo"><b>What to do</b><ol>' + ''.join('<li>%s</li>' % x for x in steps) + '</ol></div>')

def act(id, color, icon, title, sub, body, cls='bl-slate', extra=''):
    return ('<div class="activity %s" id="%s"%s><div class="activity-head"><div class="activity-num" style="background:%s;">%s</div><div><div class="activity-title">%s</div>'
            '<div class="activity-sub">%s</div></div></div><div class="activity-body">%s</div></div>') % (cls, id, extra, color, icon, title, sub, body)

def jbox(id, prompt, data, ph=''):
    data = data.replace(' - ', ' · ')
    return ('<div class="journal-label">%s <span class="saved-dot" id="dot-%s"></span></div>'
            '<textarea class="journal-box" data-label="%s" id="journal-%s" oninput="autoSave(this,\'dot-%s\')" placeholder="%s"></textarea>') % (prompt, id, data, id, id, ph)

NAVY='#0E2A4A'; BLUE='#1A6B8E'; SKY='#55C8E8'; EDGE='#9fb9c8'

# ── a tenths picture, to scale: `whole` full rods + a 1x10 strip with `t` parts shaded ──
def strip_svg(whole, t, alt='', q=False):
    cell=20; H=40; pad=6; wcell=11
    ww = whole*(wcell+2)
    sw = cell*10
    W = pad*2 + ww + (14 if whole>0 else 0) + sw
    x0 = pad; g=''
    for i in range(whole):
        g += '<rect x="%d" y="%d" width="%d" height="%d" fill="%s" stroke="%s" stroke-width="2"/>' % (x0+i*(wcell+2), pad, wcell, H, BLUE, NAVY)
    if whole>0:
        g += '<text x="%d" y="%d" font-family="Nunito" font-weight="900" font-size="18" fill="%s">+</text>' % (x0+ww+5, pad+H//2+6, BLUE); x0 += ww+14
    g += '<rect x="%d" y="%d" width="%d" height="%d" fill="#fff" stroke="%s" stroke-width="2"/>' % (x0, pad, sw, H, NAVY)
    for c in range(10):
        if c < t:
            g += '<rect x="%d" y="%d" width="%d" height="%d" fill="%s"/>' % (x0+c*cell, pad, cell, H, SKY)
        g += '<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="%s" stroke-width="1"/>' % (x0+c*cell, pad, x0+c*cell, pad+H, EDGE)
    if q:
        g += '<text x="%d" y="%d" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="20" fill="%s">?</text>' % (x0+sw/2, pad+H/2+7, BLUE)
    return '<svg viewBox="0 0 %d %d" class="mk-svg" role="img" aria-label="%s">%s</svg>' % (W, H+pad*2, alt or 'A strip of one rod in ten equal parts', g)

# ── header: clean top (the layer adds Standards, Read aloud and the windows switch)
for mk in ['<div class="quote-strip">', '<div class="standards-toggle-bar"', '<div class="info-strip">', '<div class="explorer-strip">', '<div class="need-strip">']:
    replace_block(mk, '')
m = re.search(r'<div class="intro-2col">', s); i = m.start(); j = block_end(s, i)
INTRO = ('<div class="intro-2col"><div class="intro-card theme-question"><div class="intro-card-head"><div class="intro-card-head-icon">❓</div><div><div class="intro-card-head-label">Essential Question</div>'
  '<div class="intro-card-head-title">How do you read a scale split into ten?</div></div></div>'
  '<div class="intro-card-body cw-eq-body">'
  + strip_svg(0, 0, 'One whole split into ten equal parts', q=True)
  + '<p class="pq-eq-note" style="margin-top:6px;">One whole, split into <strong>ten equal parts</strong>. Each part is one <strong>tenth</strong>. Count the parts that are filled, then write the amount as a <strong>fraction over ten</strong> and as a <strong>decimal</strong>.</p></div></div>'
  '<div class="intro-card theme-objectives"><div class="intro-card-head"><div class="intro-card-head-icon">🎯</div><div><div class="intro-card-head-label">Today\'s Objectives</div><div class="intro-card-head-title">You will…</div></div></div><div class="intro-card-body">'
  '<div class="obj-line"><span class="obj-icon">🔟</span><span><strong>Split one whole into ten</strong> equal parts and name one part a tenth.</span></div>'
  '<div class="obj-line"><span class="obj-icon">✏️</span><span><strong>Write a tenth two ways:</strong> as a fraction over ten and as a decimal.</span></div>'
  '<div class="obj-line"><span class="obj-icon">📏</span><span><strong>Read a scale</strong> split into ten, even when it passes one whole.</span></div></div></div></div>')
s = s[:i] + '<details class="pq-intro" open><summary>❓ Essential Question &amp; 🎯 Objectives</summary>' + INTRO + '</details>' + s[j:]

# ── the fact warm-up: the twos (so the 2-minute fact check has a family). No fact the lesson or IP needs.
FACTS = [('2 × 3', '6'), ('2 × 6', '12'), ('2 × 9', '18'), ('2 × 4', '8'), ('2 × 7', '14'),
         ('10 ÷ 2', '5'), ('16 ÷ 2', '8'), ('18 ÷ 2', '9'), ('8 ÷ 2', '4'), ('14 ÷ 2', '7')]
i = s.index('<div class="fluency-grid" id="fluencyGrid">'); j = block_end(s, i)
s = s[:i] + '<div class="fluency-grid" id="fluencyGrid">' + ''.join(
    '<div class="fluency-item"><span class="fluency-q">%s =</span><input autocomplete="off" class="fluency-input" data-answer="%s" inputmode="numeric" type="text" aria-label="%s"/></div>\n'
    % (q, a, q) for q, a in FACTS) + '</div>' + s[j:]
s = s.replace('<div class="fluency-head-label">FLUENCY WARM-UP</div><div class="fluency-head-title">Mixed Division Facts — Maintenance</div>',
              '<div class="fluency-head-label">FACT WARM-UP</div><div class="fluency-head-title">The Twos</div>')
s = s.replace('var FLUENCY_TITLE = "Mixed Division Facts — Maintenance";', 'var FLUENCY_TITLE = "The Twos";')
s = s.replace('Warm up your fact fluency before today’s lesson. Work through these, then check your answers.',
              'A quick warm-up for your facts. Type each answer, then press Check. You can fix and check again.')
s = s.replace('onclick="switchTab(\'learn\')">📐 Learn ', 'onclick="switchTab(\'learn\')">📐 Lesson ')

def grab(marker):
    i = s.index(marker); return s[i:block_end(s, i)]
GATHER = grab('<div class="gathered-box">')
TURNIN = grab('<div class="turn-in-card">')
for a, b in [('<span>I completed both quick-check problems above.</span>', '<span>I finished all three gauge jobs.</span>'),
             ('<span>I wrote each amount as a fraction AND as a decimal.</span>', '<span>I answered both Show What You Know questions and the Prove It. (The bonus is optional.)</span>'),
             ('<span>I can read 0.3 aloud as "three tenths" or "zero point three."</span>', '<span>I wrote each water level as a fraction over ten AND as a decimal.</span>')]:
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

def bub(who, name, text):
    return '<div class="bubble %s"><div class="bubble-avatar">%s</div><div class="bubble-body"><div class="bubble-name">%s</div><div class="bubble-text">"%s"</div></div></div>' % (who, who[0].upper(), name, text)

# ═════════ WARM-UP (the guide's Think: read the gauge at the sixth mark) ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: The Rising Water', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">💧</span><p>The canal rose in the night. The measuring staff in the lock is <strong>one rod</strong>, split into <strong>ten equal parts</strong> from the bed to the full mark. '
  'This morning the water stands at the <strong>sixth mark</strong>. <strong>How high is the water? Write it two ways: as a fraction of a rod, and as a decimal.</strong></p></div>'
  + jbox('notice', '👀 What do you notice about the staff and the water? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('sim', 'Guess first: above half, or below? Then tap the strip to raise the water to the sixth mark.')
  + model('think'), cls='bl-yellow')
MENTAL = ('<div class="activity bl-yellow" id="mk-mental" style="margin-top:16px;"><div class="activity-head"><div class="activity-num" style="background:#F2B705;color:#0E1C42;">🧠</div>'
  '<div><div class="activity-title">Mental Math</div><div class="activity-sub">One strategy, three quick problems</div></div></div><div class="activity-body">'
  + tip('felix', 'Ten tenths fill one whole rod. If some parts are under water, count on to ten to find how many more reach the top.') + model('mental') + '</div></div>')
FL = grab('<div class="fluency-box"')
panel('warmup', FL + MENTAL + BOARD + win('gauge', 'A window at the Leiden water-works') + THINK
      + nextbtn('Next: on the Lesson tab, you watch how to read a tenth off the gauge, then take on the gauge jobs.', 'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = ('<div class="activity bl-violet" id="mk-ways"><div class="activity-head"><div class="activity-num" style="background:#6B3FA0;">👋</div><div><div class="activity-title">The Math Crew: Four Ways</div>'
     '<div class="activity-sub">The gauge reads the sixth mark of ten</div></div></div><div class="activity-body">'
     '<p>Here is how the Math Crew read the gauge. Which way is most like yours?</p>'
     '<div class="bubble-row">' + bub('atlas', 'Atlas: count the parts', 'Six of the ten parts are under water. I write that as a fraction: six over ten.')
     + bub('felix', 'Felix: write the decimal', 'Tenths go just after the dot. Six tenths is 0.6.') + '</div>'
     '<div class="bubble-row">' + bub('hazel', 'Hazel: compare to half', 'Five of ten would be half. Six is one part past half, so the water is a little over halfway.')
     + bub('cora', 'Cora: it is part of one', 'It is still one rod. The water filled six of its ten parts, not six whole rods.') + '</div>'
     + jbox('compare', '✏️ Which Crew way is most like yours? Why?', 'Lesson - My way and the Crew\'s ways')
     + '</div></div>')

GUIDED = act('mk-guided', '#2DB87A', '📈', 'Your Turn', 'The water tops the staff: one rod and six more parts',
  '<p style="font-weight:700;">Now the water climbed <strong>past the top</strong> of the staff and started a second rod. It covers <strong>one whole rod and six more parts</strong> of the next. '
  '<strong>Write the whole rods, the tenths, and the decimal.</strong></p>'
  + tip('cora', 'Count the whole rods first, then the extra tenths. The whole rods go before the dot, the tenths after it.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 Simon Stevin\'s Rules for Reading a Tenth</div>'
  '<p>A <strong>tenth</strong> is one part of a whole that is split into <strong>ten equal parts</strong>. Here is how I read one.</p>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;"><li><b>Count the parts filled, out of ten.</b> That is the fraction: the parts over ten, like <span class="frac"><span class="num">6</span><span class="den">10</span></span>.</li>'
  '<li><b>Write the same number of tenths after the dot.</b> That is the <strong>decimal</strong>: <span class="frac"><span class="num">6</span><span class="den">10</span></span> is <strong>0.6</strong>. The dot is the <strong>decimal point</strong>.</li>'
  '<li><b>Past one whole?</b> The whole units go <strong>before</strong> the dot, the tenths <strong>after</strong> it. One whole rod and two tenths is <strong>1.2</strong>.</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> Six marks on a scale that is one whole is <b>not</b> six wholes. It is six tenths of that one whole.</div>'
  + tip('sim', 'Any length, split into ten, can be read this way. That is the whole idea of my little book, The Tenth.')
  + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head"><div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: Reading Past One Whole</div>'
 '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
 '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. The water covers two whole rods and two more parts. It is written two ways. Read the one that makes more sense to you.</p>'
 + strip_svg(2, 2, 'Two whole rods and two of ten parts shaded')
 + '<div class="we-two"><div class="we-way"><h5>Way 1: count wholes, then tenths</h5><ol><li>Two whole rods are full.</li><li>Two more parts of the next rod are under water: two tenths.</li>'
 '<li>Two wholes and two tenths: write the wholes, the dot, then the tenths. <b>2.2</b>.</li></ol></div>'
 '<div class="we-way"><h5>Way 2: a mixed number</h5><ol><li>Two whole rods and <span class="frac"><span class="num">2</span><span class="den">10</span></span> of another.</li><li>Two and two-tenths.</li>'
 '<li>As a decimal, <b>2.2</b>. The same amount.</li></ol></div></div>'
 '<p style="margin:8px 0;font-weight:700;color:#3A4A6B;">Both ways: 2.2 rods. ✓ The whole rods before the dot, the tenths after it.</p></div></div>')

READS = act('mk-reads', '#3A6B9A', '📏', 'Read the Gauge', 'Job 2 · Read two water levels, two ways each',
  job('Two more readings from the lock. Read each one, then write it as a fraction over ten and as a decimal. <strong>One is low; one is past the top.</strong>',
      ['Round 1: the water is low, below one whole rod. Write the parts over ten and the decimal.',
       'Round 2: the water is past the top. Count the whole rods, then the extra tenths.'])
  + tip('hazel', 'Count the shaded parts out of ten. If there are whole rods too, count those first.') + model('reads'),
  cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('A tenth is one part of a whole that has been split into ten equal parts. To read a scale split into ten, count how '
       'many of the ten parts are filled. Write that over ten for the fraction, and write the same number of tenths just '
       'after the dot for the decimal. Six of ten parts is <span class="frac"><span class="num">6</span><span class="den">10</span></span>, and as a decimal it is 0.6. When a measure passes one whole, '
       'the whole units go before the dot and the tenths go after it: one whole rod and two tenths is 1.2.')
PIC = ('<div class="cw-two" style="align-items:center;"><div style="text-align:center">' + strip_svg(0, 6, 'Six of ten parts shaded')
 + '<p style="text-align:center;font-weight:800;">6 of 10 parts: <span class="frac"><span class="num">6</span><span class="den">10</span></span> = 0.6</p></div>'
 + '<div style="text-align:center">' + strip_svg(1, 2, 'One whole rod and two of ten parts shaded') + '<p style="text-align:center;font-weight:800;">1 whole and <span class="frac"><span class="num">2</span><span class="den">10</span></span>: 1.2</p></div></div>')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
 '<p class="op-big"><strong>' + BIG + '</strong></p>' + PIC
 + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Joost\'s Log: Six Rods of Water?', 'Job 3 · Find and fix the mistake',
  job('Joost read the <strong>sixth mark</strong> on the staff and wrote <strong>"Water level: 6 rods"</strong> in the log. '
      'The staff is <strong>one rod</strong>, split into ten. <strong>What did he do wrong? What is the real water level?</strong>',
      ['Find Joost\'s mistake: is the staff one rod, or six?',
       'Write the real level: the parts over ten, and the decimal.',
       'Then write what Joost did wrong.'])
  + tip('felix', 'Six marks on a one-rod staff is not six rods. Each mark is one tenth of that single rod.') + model('fix')
  + jbox('fix', '✏️ What was Joost\'s mistake? How do you fix it?', 'Lesson - Joost\'s mistake'), cls='bl-violet', extra=' style="margin-top:16px;"')

def station(n, title, sub, inner):
    return '<div class="cw-station" data-st="%d" data-title="%s" data-sub="%s">%s</div>' % (n, title, sub, inner)
panel('learn', station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
      + station(2, 'Practice together', 'Study a reading past one whole, then read two gauges', STUDY + READS)
      + station(3, 'On your own', 'Fix the log, then the big idea', win('note', 'A window at the Leiden water-works') + FIX + ONEPIC)
      + nextbtn('Three gauge jobs. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div><div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
 + tip('sim', 'Each time, ask yourself: how many of the ten parts are filled? Then write it over ten, and after the dot.')
 + problem(1, 'Read the low water.',
        '<p>The water on the gauge is shaded below. Count the parts out of ten, then write the fraction and the decimal.</p>' + strip_svg(0, 2, 'Two of ten parts shaded')
        + part('Problem 1 (a)', '(a) The fraction, parts over ten: ' + box('1a', 'Problem 1 a, over ten', '/ 10'))
        + part('Problem 1 (b)', '(b) The same amount as a decimal: ' + box('1b', 'Problem 1 b, rods', 'rods')))
 + problem(2, 'Read past one whole.',
        '<p>Now the water is past the top: two whole rods and six more parts.</p>' + strip_svg(2, 6, 'Two whole rods and six of ten parts shaded')
        + part('Problem 2 (a)', '(a) The extra parts as a fraction over ten: ' + box('2a', 'Problem 2 a, over ten', '/ 10'))
        + part('Problem 2 (b)', '(b) The whole water level as a decimal: ' + box('2b', 'Problem 2 b, rods', 'rods')))
 + model('bonus')
 + act('mk-prove', '#9e4552', '🧾', 'Prove It: Is Six Tenths the Same as 0.6?', 'Answer the Essential Question',
     job('Joost says six tenths and 0.6 are two different amounts. '
         '<strong>Prove whether he is right,</strong> using the same staff.',
         ['Read the shaded staff as a fraction over ten.',
          'Write the same reading as a decimal.',
          'Write your proof: both forms, and what they show.'])
     + model('prove')
     + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: is six tenths the same as 0.6'), cls='bl-violet', extra=' style="margin-top:16px;"')
 + win('wrap', 'A window at the Leiden water-works')
 + ('<div class="cw-howto" id="mk-howto"><h4>📮 How to turn in your work</h4><ol>'
    '<li>Check the list at the bottom: all three gauge jobs, both Show What You Know questions and the Prove It.</li>'
    '<li>Press <b>Gather My Answers</b>, then <b>Copy All Answers</b>. (Or print it or save it as a PDF.)</li>'
    '<li>Open this lesson\'s assignment in Canvas.</li>'
    '<li>Paste your answers (or upload the PDF), then press <b>Submit</b>.</li></ol></div>')
 + GATHER
 + '<div class="activity bl-slate" id="mk-next" style="margin-top:18px;border-left-color:#0E8A8C;"><div class="activity-head"><div class="activity-num" style="background:#0E8A8C;color:#fff;">🗺️</div><div><div class="activity-title">What\'s Next</div><div class="activity-sub">Coming up in Unit 12</div></div></div>'
   '<div class="activity-body"><p>You read tenths off a scale split into ten, and wrote each one as a fraction and a decimal. Next, in <strong>Tenths, Part 2</strong>, you keep going past ten tenths and place tenths on a number line.</p></div></div>'
 + TURNIN + '</div></div>')
panel('assignment', SW)
answer_boxes_save()

s = s.replace('© 2025 Optima Academy Online', '© 2026 Optima Academy Online')

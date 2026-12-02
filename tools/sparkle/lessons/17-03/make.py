# Lesson 4.17.03 · Faces and Edges of Cuboids · the year's finale · the classical-guide layer (Albrecht Dürer, Nuremberg, 1525)
# A box frame is its 12 edges, in 3 groups of 4 matching edges: 4 lengths, 4 widths and 4 heights. The straw a frame needs is
# 4 × length + 4 × width + 4 × height; a cube's 12 edges all match. Key mix-up: one straw of each length is only 3 edges.
# Centerpiece: OAOKit.boxBoard mode 'frame' (a cup of straws on a centimeter ruler; a straw stays on an edge only if it is
# that edge's length). The finale (Porter, 1 Dec 2026): the toy drive's display box for the year, one part handed over by
# each guide of the year in their own room (area, decimals, measurement, sharing), a closing window with all of them
# (imagined), the guides' cinematic opening, a printable net of the student's own box, and the Grade 4 certificate on
# My Math Map. The IP wins — see notes.md. Grade 5 preview (MA.5.GR.1.2). Run: python3 tools/sparkle/build_lesson.py 17-03
import u17

EQ_ART = u17.svg_box(6, 2, 3, 'A box drawn as a frame of straws, its hidden edges dashed', labels=False, s=20, fill='#FFFDF6')
DISPLAY = u17.svg_box(50, 30, 20, 'The display box: 50 cm long, 30 cm wide and 20 cm tall', s=3)
U = u17.start(globals(), dict(
  eq_title='How much straw does a box frame need?',
  eq_art=EQ_ART,
  eq_note='The toy drive\'s last job is a display box for the whole year. Its frame is made of straws and wood, one piece '
          'on every edge. How can you find how much the frame needs without measuring every edge?',
  objectives=[('🥤', '<strong>Build</strong> a straw frame with a straw on every edge.'),
              ('📏', '<strong>Find</strong> the total length of all 12 edges of a box.'),
              ('🏆', '<strong>Finish</strong> the year\'s display box with a guide from every unit.')],
  facts=[('4 × 6', '24'), ('4 × 7', '28'), ('4 × 2', '8'), ('12 × 2', '24'), ('24 + 8 + 12', '44'),
         ('4 × 5', '20'), ('12 × 3', '36'), ('4 × 9', '36'), ('20 + 12 + 4', '36'), ('12 × 7', '84')],
  facts_title='Frame Facts',
  turnin=['I finished all four toy drive jobs, the display box too.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I put a straw on every edge, all 12 of them.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: Felix\'s Straws', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🥤</span><p>Felix is making a straw frame for the toy drive\'s kite box. '
  'He says, "The box has a length, a width and a height, so I need one straw of each length: 3 straws." <strong>Is Felix right?</strong></p></div>'
  + jbox('notice', '👀 What do you notice about the box? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('durer', 'A frame is a box with nothing but its edges. Give every edge its straw.')
  + model('think'), cls='bl-yellow')

U.panel('warmup', U.FL + BOARD + win('straws', 'A window into Dürer\'s workshop in Nuremberg') + THINK
  + U.nextbtn('Next: on the Lesson tab, you build straw frames and find how much straw they need.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('Felix\'s kite box', [
  ('cora', 'Cora: a straw on every edge', 'I put a straw on each edge as I went, and counted them: 12 straws, not 3.'),
  ('atlas', 'Atlas: 3 groups of 4', 'Four straws go along the length, four across the width, and four stand up. 3 groups of 4 is 12.'),
  ('felix', 'Felix: one of each', 'I tried one straw of each length. I got three sticks lying on the table, not a frame!'),
  ('hazel', 'Hazel: two rings and four legs', 'I pictured a ring of 4 straws on the bottom, a ring of 4 on top, and 4 legs standing between them.')])

GUIDED = act('mk-guided', '#2DB87A', '📍', 'Your Turn', 'Build a frame for the toy chest',
  '<p style="font-weight:700;">Measure each straw on the ruler, put a straw on every edge, then find how much straw the frame uses.</p>'
  + tip('hazel', 'Same color, same length: the straws come in groups.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">🥤 Dürer\'s Frames</div>'
  '<p style="font-weight:700;margin:4px 0;">A box frame is the box\'s 12 edges and nothing else. The edges come in 3 groups of 4 matching edges.</p>'
  '<ul style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li>4 edges are as long as the box, 4 are as wide as the box, and 4 are as tall as the box.</li>'
  '<li>The <b>total edge length</b> is the length of all 12 edges together: 4 × length + 4 × width + 4 × height.</li>'
  '<li>A cube\'s 12 edges all match, so its total edge length is 12 × one edge.</li></ul>'
  '<div class="cw-aside"><b>Watch out.</b> One straw of each length is only 3 edges. Every edge needs its own straw: 4 of each length.</div>'
  + tip('durer', 'Count the groups, not just the lengths.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: Three Frames, Already Measured</div>'
  '<div class="activity-sub">Already worked out for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. Look for the 3 groups of 4 in each frame.</p>'
  '<table class="cw-table" style="width:100%;border-collapse:collapse;font-weight:800;text-align:center;">'
  '<tr style="background:#EEF4FA;"><th style="padding:6px;">Frame</th><th>The 3 groups of 4</th><th>Total edge length</th></tr>'
  '<tr><td style="padding:6px;">' + u17.svg_box(6, 2, 1, 'A pencil case frame: 6 cm long, 2 cm wide, 1 cm tall', s=14, fill='#FFFDF6') + '<br>pencil case</td>'
  '<td>4 × 6 cm = 24 cm<br>4 × 2 cm = 8 cm<br>4 × 1 cm = 4 cm</td><td>24 + 8 + 4 = 36 cm</td></tr>'
  '<tr><td style="padding:6px;">' + u17.svg_box(2, 2, 2, 'A bead cube frame: every edge 2 cm', s=18, fill='#FFFDF6') + '<br>bead cube</td>'
  '<td>12 edges, all 2 cm</td><td>12 × 2 = 24 cm</td></tr>'
  '<tr><td style="padding:6px;">' + u17.svg_box(3, 1, 6, 'A tall box frame: 3 cm long, 1 cm wide, 6 cm tall', s=12, fill='#FFFDF6') + '<br>tall box</td>'
  '<td>4 × 3 cm = 12 cm<br>4 × 1 cm = 4 cm<br>4 × 6 cm = 24 cm</td><td>12 + 4 + 24 = 40 cm</td></tr></table></div></div>')

TABLE = act('mk-table', '#3A6B9A', '🎁', 'Frames for the Toy Drive', 'Job 2 · Two frames to build',
  job('The toy drive needs two straw frames. <strong>Build each one, a straw on every edge, then find how much straw it uses.</strong>',
      ['Measure the straws on the ruler and the edges by their centimeter marks.',
       'Drag a straw onto every edge.',
       'Type how much straw the frame uses.'])
  + tip('cora', 'Add the 3 groups of 4. Then check: did you use 12 straws?')
  + model('table'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('A box frame has 12 edges in 3 groups of 4: 4 lengths, 4 widths and 4 heights. To find the straw it needs, add '
       '4 × length + 4 × width + 4 × height. One straw of each length is only 3 edges.')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p><div style="text-align:center">' + EQ_ART + '</div>'
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Leo\'s Note: "12 Long Straws"', 'Job 3 · Find and fix the mistake',
  job('Leo is making a frame for the flute box: 7 cm long, 2 cm wide and 2 cm tall. He wrote: <strong>"A frame has 12 edges, and the box is 7 cm long. 12 × 7 = 84, so the frame needs 84 cm of straw."</strong> '
      '<strong>Build the frame and say what Leo got wrong.</strong>',
      ['Measure each edge by its centimeter marks, and put its straw on it.',
       'Type how much straw the frame really uses.',
       'Write what Leo got wrong.'])
  + tip('hazel', 'Are all 12 edges of the flute box 7 cm long?')
  + model('fix')
  + jbox('fix', '✏️ What did Leo get wrong? How do you fix it?', 'Lesson - Leo\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study three frames, then build two more', STUDY + TABLE)
  + U.station(3, 'On your own', 'Fix Leo\'s note, then the big idea', win('long', 'A window into Dürer\'s workshop in Nuremberg') + FIX + ONEPIC)
  + U.nextbtn('Three toy drive jobs done. Now show what you know, and finish the year\'s display box.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
def part_head(n, t, sub):
    return ('<div class="cw-aside" style="margin:14px 0 6px"><b>Part ' + str(n) + ' of 4 · ' + t + '</b> ' + sub + '</div>')

CAP = ('<div class="activity bl-navy" id="mk-display" style="margin-top:18px;"><div class="activity-head"><div class="activity-num" style="background:#C2601F;">🏆</div>'
  '<div><div class="activity-title">The Year\'s Display Box</div><div class="activity-sub">Job 4 · Every guide of the year hands you one part</div></div></div><div class="activity-body">'
  + job('The toy drive\'s last job: a glass display box for the whole year, 50 cm long, 30 cm wide and 20 cm tall, with a wooden frame on every edge. '
        '<strong>Watch each guide\'s window, then do that guide\'s part.</strong>',
        ['Watch a guide\'s window.', 'Do that guide\'s part of the box.', 'Do all four parts, then meet everyone together.'])
  + '<div style="text-align:center">' + DISPLAY + '</div>'
  + win('leonardo', 'A window into Leonardo\'s workshop in Milan') + part_head(1, 'Leonardo: the glass', 'Area, from Unit 11.') + model('cap1')
  + win('stevin', 'A window into Simon Stevin\'s print shop in Leiden') + part_head(2, 'Simon Stevin: the trim', 'Decimals, from Units 12 to 14.') + model('cap2')
  + win('biruni', 'A window onto al-Biruni\'s hill') + part_head(3, 'al-Biruni: measure it again', 'Measurement, from Unit 10.') + model('cap3')
  + win('wafa', 'A window into Abu\'l-Wafa\'s workshop in Baghdad') + part_head(4, 'Abu\'l-Wafa: share it fairly', 'Decimals, from Unit 14.') + model('cap4')
  + '</div></div>')

KEEP = ('<div class="key-concept" id="mk-keep" style="margin-top:18px;"><div class="key-concept-label">🎁 Your Keepsake: A Box of Your Own</div>'
  '<p style="font-weight:700;margin:4px 0;">Stretch a box to the size you like. Then color its faces, put your name on it and print its net to cut, fold and keep.</p>'
  + model('keep') + '</div>')
CERT = ('<div class="key-concept pq-bonus" id="mk-cert" style="margin-top:18px;"><div class="key-concept-label">🎓 Grade 4 Complete</div>'
  '<p style="font-weight:700;margin:4px 0;">When all four toy drive jobs are done, your <b>Grade 4 Complete</b> certificate is waiting on '
  '<a href="my-math-map.html">My Math Map</a>, with every level of the year and the guide who led it.</p></div>')

SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('durer', 'Three groups of four. Every time.')
  + problem(1, 'A game box is 10 cm long, 6 cm wide and 3 cm tall.',
      part('Problem 1 (a)', '(a) How many of its edges are 10 cm long? ' + box('1a', 'Problem 1 a, edges 10 cm long'))
      + part('Problem 1 (b)', '(b) What is its total edge length, in cm? ' + box('1b', 'Problem 1 b, the total edge length', 'cm')))
  + problem(2, 'A cube frame is made of 12 straws, each 9 cm long.',
      part('Problem 2 (a)', '(a) How much straw does the frame use, in cm? ' + box('2a', 'Problem 2 a, the straw for the cube frame', 'cm'))
      + part('Problem 2 (b)', '(b) If every straw were 1 cm longer, how many more centimeters of straw would the frame use? ' + box('2b', 'Problem 2 b, the extra straw', 'cm')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: A Box of Your Own', 'Answer the Essential Question',
      job('Make a box any size you like, up to 8 cm on each edge. <strong>Stretch it, find how much straw its frame needs, and explain</strong> how you know.',
          ['Drag the round handles to make your box.',
           'Press Check, then type how much straw its frame needs.',
           'Write your proof: the 3 groups of 4, and how you added them.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: how much straw does a box frame need'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + CAP
  + win('together', 'A window into Dürer\'s workshop in Nuremberg: everyone together')
  + KEEP + CERT
  + U.howto('all four toy drive jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You finished the last lesson of 4th grade math. Next comes the <strong>Unit 17 assessment</strong>, and then a well-earned summer. Well done!', 'Coming up next')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

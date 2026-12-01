# Lesson 4.15.03 · Drawing Angles · the classical-guide layer (al-Biruni, pictured on the hill near Nandana fort)
# Measuring reads the number; drawing starts with it. Draw one ray, lay the protractor's center on its end point and the
# flat edge along it, find the 0 on that ray, count up that row to the number, mark a pencil dot, and draw the ray from
# the vertex through the dot. Mark the angle with an arc and check with an estimate. Counting on the other row draws the
# partner angle (the two add to 180).
# Centerpiece: OAOKit.angleBoard mode 'draw' (lay the protractor on, drag the pencil dot along the rim, draw the ray).
# Page thread: the skate park plans. The IP wins — see notes.md. Run: python3 tools/sparkle/build_lesson.py 15-03
import u15

U = u15.start(globals(), dict(
  eq_title='How do you draw an angle with an exact measure?',
  eq_art=u15.svg_angle(0, 47, alt='A dark ray and a dashed orange ray waiting to be drawn', length=120),
  eq_note='The skate park plans are going to the builders, and every angle on a plan has to be drawn <strong>exactly</strong>. '
          'Yesterday you read a number off a protractor. Today you <strong>start with the number</strong>.',
  objectives=[('✏️', '<strong>Draw</strong> an angle of a given measure with a protractor and a pencil dot.'),
              ('↔️', '<strong>Draw it any way round</strong>: the vertex on the left, on the right, or tilted.'),
              ('🎯', '<strong>Check</strong> with an estimate, so the other row can\'t fool you.')],
  facts=[('180 − 100', '80'), ('180 − 92', '88'), ('180 − 81', '99'), ('180 − 37', '143'), ('180 − 156', '24'),
         ('90 + 90', '180'), ('2 × 90', '180'), ('100 + 80', '180'), ('63 + ? = 180', '117'), ('24 + ? = 180', '156')],
  facts_title='Partners of 180',
  turnin=['I finished all three skate park jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I estimated before I drew, and I counted from the 0 on my ray.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: Kai\'s Long Run', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🛹</span><p>Kai was asked to draw a <strong>138°</strong> angle for the long run. '
  'His angle came out much <strong>narrower</strong> than a square corner. <strong>What went wrong? Draw the 138° angle yourself.</strong></p></div>'
  + jbox('notice', '👀 What do you notice about Kai\'s angle? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('bir', 'Before you draw, picture it. 138° is more than 90°: wider than a square corner.')
  + model('think'), cls='bl-yellow')

U.panel('warmup', U.FL + BOARD + win('arm', 'A window onto the hill near Nandana') + THINK
  + U.nextbtn('Next: on the Lesson tab, you draw angles yourself, any way round, then take on the skate park jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('Kai\'s 138° angle', [
  ('hazel', 'Hazel: picture it first', '138° is a lot more than a square corner. If my drawing looks narrow, something went wrong before I even check.'),
  ('felix', 'Felix: same steps, new order', 'Center on the end point, flat edge along the ray, find the 0, count to the number, dot, draw the ray.'),
  ('cora', 'Cora: start at the 0', 'Kai counted on the row whose 0 was at the other end. Start at the 0 that sits on your own ray.'),
  ('atlas', 'Atlas: the partner', 'The other row at Kai\'s mark says 42. 138 + 42 = 180. The wrong row always gives the partner angle.')])

GUIDED = act('mk-guided', '#2DB87A', '✏️', 'Your Turn', 'Draw two ramps',
  '<p style="font-weight:700;">Draw each angle on the dark ray. <strong>Lay the protractor on, drag the pencil dot to the number, then draw the ray through it.</strong></p>'
  + tip('cora', 'The pencil dot slides along the protractor\'s edge. Count up from the 0 on the dark ray and stop at your number.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 al-Biruni\'s Rules for Drawing an Angle</div>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>Draw one ray.</b> Its end point is the vertex.</li>'
  '<li><b>Lay the protractor on.</b> The center mark on the vertex, the flat edge along the ray, the curve on the side the angle opens.</li>'
  '<li><b>Count from the 0 on your ray</b> up to the number, and make a pencil dot at the edge.</li>'
  '<li><b>Draw the ray</b> from the vertex through the dot. Mark the angle with an arc and write its measure.</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> Counting on the other row draws the partner angle (the two add to 180). '
  'Estimate first: is your angle smaller or bigger than a square corner?</div>'
  + tip('bir', 'Setting my astrolabe\'s arm to a number before I look is the same as drawing: the number comes first.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: The Vertex on the Right</div>'
  '<div class="activity-sub">Already drawn for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. Hazel draws a 58° handrail. Her ray points left from the vertex.</p>'
  '<div class="cw-two" style="align-items:center;"><div style="text-align:center">'
  + u15.svg_protractor(180, 122, mark=True, alt='A protractor on a ray that points left; a ray drawn through the 58 on the outer row')
  + '</div><ol style="font-weight:700;">'
  '<li><b>Estimate.</b> 58° is less than a square corner.</li>'
  '<li><b>Lay it on.</b> The center mark on the vertex (on the right), the flat edge along the ray.</li>'
  '<li><b>Find the 0.</b> The ray points left. The outer row has its 0 on the left.</li>'
  '<li><b>Count and dot.</b> Up the outer row: 10, 20 … 50, then 8 small marks: 58. Dot.</li>'
  '<li><b>Draw and check.</b> The ray through the dot: smaller than a square corner, like the estimate. ✓ The inner row says 122 there: the partner.</li></ol></div></div></div>')

TABLE = act('mk-table', '#3A6B9A', '📏', 'Draw the Plan\'s Angles', 'Job 2 · The builders\' plan',
  job('The builders need three angles on the plan, drawn exactly. One has its vertex on the right, and one starts from a tilted ray. '
      '<strong>Draw each one.</strong>',
      ['Estimate: less or more than 90°?',
       'Lay the protractor on the dark ray, its curve on the side the angle opens. Turn it with the knob if you need to.',
       'Count from the 0 on the dark ray, dot, and draw the ray through the dot.'])
  + tip('felix', 'Turned or flipped, the steps don\'t change: center, edge, zero, count, dot, draw.')
  + model('table'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('To draw an angle, draw one ray, put the protractor\'s center on its end point and the flat edge along it, '
       'count from the 0 on that ray to the number, make a pencil dot, and draw the ray through the dot. '
       'Mark it with an arc. Estimate first: counting on the other row draws the partner angle, and the two add to 180.')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p><div style="text-align:center">'
  + u15.svg_protractor(0, 72, mark=True, alt='A protractor on a ray that points right; a ray drawn through the 72 on the inner row') + '</div>'
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Leo\'s Bowl Rail', 'Job 3 · Find and fix the mistake',
  job('Leo had to draw a <strong>128°</strong> angle for the bowl rail. The angle he drew measures <strong>52°</strong>. '
      '<strong>Draw the 128° angle correctly, then say what Leo did wrong.</strong>',
      ['Estimate first: 128° is less or more than a square corner?',
       'Lay the protractor on, count from the 0 on the dark ray, dot, and draw.',
       'Then write what Leo did wrong, and how an estimate catches it.'])
  + tip('hazel', '128 and 52 sit at the same spot on a protractor. Which row did Leo count on?')
  + model('fix')
  + jbox('fix', '✏️ What was Leo\'s mistake? How do you fix it?', 'Lesson - Leo\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study the vertex on the right, then the builders\' plan', STUDY + TABLE)
  + U.station(3, 'On your own', 'Fix Leo\'s rail, then the big idea', win('proof', 'A window onto the hill near Nandana') + FIX + ONEPIC)
  + U.nextbtn('Three skate park jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('bir', 'Each time, estimate first: smaller or bigger than a square corner?')
  + problem(1, 'Theo\'s ray points right. He wants a 64° angle, but he makes his dot where the row that starts at 0 on the <b>left</b> says 64. What angle does he draw?',
      part('Problem 1 (a)', '(a) The angle he draws: ' + box('1a', 'Problem 1 a, the angle he draws', '°'))
      + part('Problem 1 (b)', '(b) How you know: ' + box('1b', 'Problem 1 b, how you know')))
  + problem(2, 'Kai\'s ray points left from the vertex. Should he count on the row with its 0 on the left, or on the right?',
      part('Problem 2 (a)', '(a) The row with its 0 on the: ' + box('2a', 'Problem 2 a, left or right')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: How Do You Draw an Angle With an Exact Measure?', 'Answer the Essential Question',
      job('Draw a <strong>33°</strong> angle on a tilted ray for the half-pipe plan, then <strong>explain every step</strong> so a friend could do it without you.',
          ['Estimate: less or more than 90°?',
           'Lay the protractor on the tilted ray (turn it with the knob), dot at 33, and draw the ray.',
           'Write your proof: each step, and how you knew you used the right row.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: how to draw an angle with an exact measure'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window onto the hill near Nandana')
  + U.howto('all three skate park jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You drew angles with a protractor. After the Concept Check comes <strong>Adding and Subtracting Angles</strong>: '
                 'angles that sit side by side add up, so some angles can be found without measuring at all.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

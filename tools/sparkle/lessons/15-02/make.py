# Lesson 4.15.02 · Measuring Angles · the classical-guide layer (al-Biruni, pictured on the hill near Nandana fort)
# A degree is one tiny equal turn: a full turn is 360 of them, a right angle 90, a straight angle 180. To measure: estimate
# (less or more than 90°), put the protractor's center on the vertex, lay the flat edge along one ray, start at the 0 on
# that ray, and read where the other ray crosses. The two rows at any spot add to 180; the estimate says which is right.
# Centerpiece: OAOKit.angleBoard mode 'measure' (drag the protractor on, turn it by its knob, it snaps; type the reading).
# Page thread: the skate park. The IP wins — see notes.md. Run: python3 tools/sparkle/build_lesson.py 15-02
import u15

U = u15.start(globals(), dict(
  eq_title='How do you find exactly how big an angle is?',
  eq_art=u15.svg_angle(0, 80, alt='An angle with a question mark inside it', q=True, length=120),
  eq_note='The skate park builders need exact numbers. "Kind of steep" won\'t work for a ramp real skaters will ride. '
          'Today the turns get numbers: <strong>degrees</strong>, read on a <strong>protractor</strong>.',
  objectives=[('°', '<strong>Use degrees:</strong> a right angle is 90°, a straight angle 180°, a full turn 360°.'),
              ('📐', '<strong>Measure</strong> an angle with a protractor: center on the vertex, start at the 0 on one ray.'),
              ('🎯', '<strong>Estimate first</strong> (less or more than 90°) to pick the right row of numbers.')],
  facts=[('9 tens', '90'), ('18 tens', '180'), ('36 tens', '360'), ('90 + 90', '180'), ('180 − 90', '90'),
         ('100 + 80', '180'), ('180 − 5', '175'), ('170 + 10', '180'), ('180 − 172', '8'), ('4 × 90', '360')],
  facts_title='Tens and 180',
  turnin=['I finished all three skate park jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I estimated before every reading, and I started at the 0 on a ray.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: Two Readings', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🛹</span><p>Kai and Wren measured the beginners\' ramp with the same protractor. '
  'Kai says <strong>155°</strong>. Wren says <strong>25°</strong>. <strong>Who is right?</strong></p></div>'
  + jbox('notice', '👀 What do you notice about the two numbers? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('bir', 'Before you read any number, look at the angle. Is it smaller or bigger than a square corner?')
  + model('think'), cls='bl-yellow')

U.panel('warmup', U.FL + BOARD + win('rim', 'A window onto the hill near Nandana') + THINK
  + U.nextbtn('Next: on the Lesson tab, you put the protractor on angles yourself, then take on the skate park jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('Kai\'s 155° and Wren\'s 25°', [
  ('hazel', 'Hazel: picture it first', 'The ramp is much smaller than a square corner. So its measure is less than 90°. 155° can\'t be right.'),
  ('felix', 'Felix: five steps', 'Estimate, center on the vertex, flat edge on a ray, find the 0 on that ray, read. Same steps, every time.'),
  ('cora', 'Cora: two rows', 'Every spot has two numbers. One row starts at 0 on the right, the other at 0 on the left. Start from the 0 on your ray.'),
  ('atlas', 'Atlas: they add to 180', 'At every spot the two rows add to 180: 25 and 155 sit at the same spot. That is why Kai and Wren got different numbers.')])

GUIDED = act('mk-guided', '#2DB87A', '📐', 'Your Turn', 'Measure two ramps',
  '<p style="font-weight:700;">Put the protractor on each angle yourself. <strong>Estimate first, then read and type the measure.</strong></p>'
  + tip('cora', 'Drag the protractor so the little circle sits on the vertex. If the flat edge isn\'t along a ray, turn it with the yellow knob.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 al-Biruni\'s Rules for Measuring an Angle</div>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>A degree is one tiny equal turn.</b> A full turn is 360°. A right angle is 90°. A straight angle is 180°.</li>'
  '<li><b>Estimate first.</b> Smaller than a square corner: less than 90°. Bigger: more than 90°.</li>'
  '<li><b>Center, edge, zero, read.</b> The center mark on the vertex, the flat edge along one ray, start at the 0 on that ray, and read where the other ray crosses.</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> Every spot on a protractor has two numbers that add to 180. Your estimate tells you which one is the measure.</div>'
  + tip('bir', 'My astrolabe\'s rim is marked all the way around: 360 marks. A protractor is half of it: 180.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: A Ray That Points Left</div>'
  '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. Hazel measures the bowl\'s edge.</p>'
  '<div class="cw-two" style="align-items:center;"><div style="text-align:center">'
  + u15.svg_protractor(180, 48, mark=True, alt='A protractor on an angle whose first ray points left; the second ray crosses at 132 on the outer row and 48 on the inner row')
  + '</div><ol style="font-weight:700;">'
  '<li><b>Estimate.</b> It opens wider than a square corner: more than 90°.</li>'
  '<li><b>Center and edge.</b> The center mark is on the vertex; the flat edge lies along the dark ray.</li>'
  '<li><b>Find the 0.</b> The dark ray points left. The outer row has its 0 on the left.</li>'
  '<li><b>Read.</b> Follow the outer row up to the orange ray: <b>132°</b>.</li>'
  '<li><b>Check.</b> The inner row says 48 there. 132 + 48 = 180, and 132 is more than 90, like the estimate. ✓</li></ol></div></div></div>')

TABLE = act('mk-table', '#3A6B9A', '🔺', 'Measure the Named Angles', 'Job 2 · The rail plan',
  job('The rail plan names each angle with three letters. The middle letter is the vertex: in ∠DEF, the vertex is E. '
      '<strong>Measure each angle.</strong> Some are tilted, so turn the protractor to lay its flat edge along a ray.',
      ['Estimate: less or more than 90°?',
       'Put the center on the vertex. Turn the protractor with its knob until the flat edge lies along one ray.',
       'Start at the 0 on that ray, read, and type the measure.'])
  + tip('felix', 'Tilted angles are measured the same way. The protractor turns with them.')
  + model('table'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('A degree is one tiny equal turn: a full turn is 360°, a right angle 90°, a straight angle 180°. To measure an angle, '
       'estimate first, put the protractor\'s center on the vertex and its flat edge along one ray, start at the 0 on that ray, '
       'and read where the other ray crosses. The two rows add to 180; the estimate tells you which is right.')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p><div style="text-align:center">'
  + u15.svg_protractor(0, 80, mark=True, alt='A protractor on an angle whose first ray points right; the second ray crosses at 80 on the inner row') + '</div>'
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Leo\'s Rail: 85°?', 'Job 3 · Find and fix the mistake',
  job('Leo measured the angle where the stair rail meets the post and wrote <strong>85°</strong>. '
      '<strong>Measure it yourself. What is the measure, and what did Leo do wrong?</strong>',
      ['Estimate first: less or more than 90°?',
       'Put the protractor on, start at the 0 on a ray, and read.',
       'Then write what Leo did wrong, and how an estimate catches it.'])
  + tip('hazel', 'Look closely: is the orange ray inside a square corner or just outside it?')
  + model('fix')
  + jbox('fix', '✏️ What was Leo\'s mistake? How do you fix it?', 'Lesson - Leo\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study a left-pointing ray, then the rail plan', STUDY + TABLE)
  + U.station(3, 'On your own', 'Fix Leo\'s reading, then the big idea', win('proof', 'A window onto the hill near Nandana') + FIX + ONEPIC)
  + U.nextbtn('Three skate park jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('bir', 'Each time, estimate first: less or more than 90°?')
  + problem(1, 'Where the orange ray crosses a protractor, one row says 74 and the other row says 106. The angle is wider than a square corner. What does it measure?',
      part('Problem 1 (a)', '(a) The measure: ' + box('1a', 'Problem 1 a, the measure', '°'))
      + part('Problem 1 (b)', '(b) How you chose: ' + box('1b', 'Problem 1 b, how you chose')))
  + problem(2, 'Which letter names the vertex of ∠KLM?',
      part('Problem 2 (a)', '(a) The vertex: ' + box('2a', 'Problem 2 a, the vertex')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: How Do You Find Exactly How Big an Angle Is?', 'Answer the Essential Question',
      job('Measure ∠RST on the half-pipe plan, then <strong>explain every step</strong> so a friend could do it without you.',
          ['Estimate: less or more than 90°?',
           'Put the protractor on (turn it if you need to), read, and type the measure.',
           'Write your proof: each step, and how you knew which row to read.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: how to find exactly how big an angle is'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window onto the hill near Nandana')
  + U.howto('all three skate park jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You measured angles with a protractor. Next, in <strong>Drawing Angles</strong>, you start with a number and draw the angle yourself.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

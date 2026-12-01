# Lesson 4.15.01 · The Size of Angles · the classical-guide layer (al-Biruni, pictured on the hill near Nandana fort)
# An angle is a turn from one ray to the other, around the vertex. Its size is how far it turns, not how long its rays
# are. Compare any angle to a square corner: smaller is acute, the same is right, bigger (not a line) is obtuse, a
# straight line is a straight angle. No degrees here (Porter, 1 Dec 2026): they start in 4.15.02.
# Centerpiece: OAOKit.angleBoard (turn the ray by hand, lay the paper corner on the vertex, stack two angles).
# Page thread: the class skate park. The IP wins — see notes.md. Run: python3 tools/sparkle/build_lesson.py 15-01
import u15

U = u15.start(globals(), dict(
  eq_title='What makes one angle bigger than another?',
  eq_art=u15.svg_angle(0, 62, alt='An angle: a dark ray and an orange ray from one point, with a paper corner laid on it', corner=True, length=120),
  eq_note='Hazel\'s class is designing a skate park. Every ramp, rail and bowl starts with an <strong>angle</strong>: '
          'two rays from one point. Is an angle bigger when its rays are longer, or when it <strong>turns</strong> farther?',
  objectives=[('↻', '<strong>See an angle as a turn</strong> from one ray to the other, around the vertex.'),
              ('📄', '<strong>Compare</strong> an angle to a square corner: smaller, the same, or bigger?'),
              ('🏷️', '<strong>Name</strong> acute, right, obtuse and straight angles.')],
  facts=[('2 + 2', '4'), ('4 × 2', '8'), ('8 ÷ 2', '4'), ('2 × 2 × 2', '8'), ('4 − 1', '3'),
         ('quarter turns in a half turn: ?', '2'), ('quarter turns in a full turn: ?', '4'), ('half turns in a full turn: ?', '2'),
         ('square corners on a sheet of paper: ?', '4'), ('quarter turns to face the back wall: ?', '2')],
  facts_title='Turns and Corners',
  turnin=['I finished all three skate park jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I compared each angle to a square corner before I named it.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: Two Rails', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🛹</span><p>Wren drew two grind rails for the skate park. '
  'Rail <strong>K</strong> has long rays. Rail <strong>M</strong> has short rays. Wren says K makes the bigger angle '
  'because its rays are so long. <strong>Which angle opens wider?</strong></p></div>'
  + jbox('notice', '👀 What do you notice about the two angles? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('bir', 'Do not trust the length of the rays. Put one angle on top of the other, vertex on vertex, and look at the openings.')
  + model('think'), cls='bl-yellow')

U.panel('warmup', U.FL + BOARD + win('sky', 'A window onto the hill near Nandana') + THINK
  + U.nextbtn('Next: on the Lesson tab, you turn angles by hand and compare them to a square corner, then take on the skate park jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('Wren\'s two rails, K and M', [
  ('hazel', 'Hazel: a door opening', 'An angle is like a door. The hinge is the vertex. The farther the door swings, the bigger the angle. A taller door doesn\'t swing any farther.'),
  ('felix', 'Felix: the paper corner', 'I hold the corner of a sheet of paper on the vertex. M pokes out past the corner\'s edge. K stays inside it.'),
  ('cora', 'Cora: two rays, one vertex', 'An angle is two rays from the same point, the vertex. The size is the turn between the rays, near the vertex.'),
  ('atlas', 'Atlas: stack them', 'Vertex on vertex, bottom rays together. The top ray of M sticks out past the top ray of K. So M is bigger.')])

GUIDED = act('mk-guided', '#2DB87A', '↻', 'Your Turn', 'Four angles for the skate park',
  '<p style="font-weight:700;">Hazel needs four kinds of angles for the plan. <strong>Turn the orange ray, lay the paper corner on the vertex, '
  'and make each angle she asks for.</strong></p>'
  + tip('cora', 'The paper corner is a right angle. Smaller than it is acute. Bigger than it, but not a straight line, is obtuse.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 al-Biruni\'s Rules for the Size of an Angle</div>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>An angle is a turn.</b> One ray turns away from the other, around the vertex.</li>'
  '<li><b>Its size is how far it turns.</b> Long rays or short rays, the size stays the same.</li>'
  '<li><b>Compare it to a square corner.</b> Smaller is an <b>acute angle</b>. The same is a <b>right angle</b>. Bigger, but not a straight line, is an <b>obtuse angle</b>. '
  'A straight line is a <b>straight angle</b>: two square corners side by side.</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> A tiny drawing can hold a wide angle, and a huge drawing can hold a narrow one. '
  'Look only at the opening near the vertex.</div>'
  + tip('bir', 'On my astrolabe the arm is long, but that does not make the turn bigger. Only how far it turns matters.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: Four Kinds of Angles</div>'
  '<div class="activity-sub">Already sorted for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. Each angle has the paper corner laid on it.</p>'
  + u15.svg_kinds() +
  '<table class="cw-table" style="width:100%;border-collapse:collapse;font-weight:800;text-align:center;margin-top:8px;">'
  '<tr style="background:#EEF4FA;"><th style="padding:6px;">Name</th><th>Compared to a square corner</th><th>As a turn</th><th>At the skate park</th></tr>'
  '<tr><td style="padding:6px;">acute</td><td>smaller</td><td>less than a quarter turn</td><td>a gentle kicker ramp</td></tr>'
  '<tr><td style="padding:6px;">right</td><td>exactly the same</td><td>a quarter turn</td><td>a rail post on flat ground</td></tr>'
  '<tr><td style="padding:6px;">obtuse</td><td>bigger, not a straight line</td><td>between a quarter turn and a half turn</td><td>the wide bend of the bowl</td></tr>'
  '<tr><td style="padding:6px;">straight</td><td>two square corners side by side</td><td>a half turn</td><td>the flat deck</td></tr></table></div></div>')

TABLE = act('mk-table', '#3A6B9A', '🏷️', 'Name Every Angle', 'Job 2 · The plan\'s angle labels',
  job('Felix is labeling the angles on the skate park plan. <strong>Name each angle.</strong>',
      ['Look at the opening near the vertex, not at the length of the rays.',
       'Smaller than a square corner, the same, bigger, or a straight line?'])
  + tip('felix', 'Picture the paper corner on each vertex before you choose.')
  + model('table'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('An angle is a turn from one ray to the other, around the vertex. Its size is how far it turns: long or short rays '
       'do not change it. Compare it to a square corner: smaller is acute, the same is right, bigger but not a straight line '
       'is obtuse, and a straight line is a straight angle.')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p>' + u15.svg_kinds()
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Kai\'s Label: "Acute, It\'s Tiny"', 'Job 3 · Find and fix the mistake',
  job('Kai drew the bowl\'s wall very small on the plan and labeled it <strong>"acute, because it\'s tiny."</strong> '
      '<strong>Lay the paper corner on it. What kind of angle is it really, and what did Kai do wrong?</strong>',
      ['Drag the paper corner onto the vertex, one edge along the dark ray.',
       'Is the orange ray inside the corner, on its edge, or outside it? Choose the name.',
       'Then write what Kai did wrong.'])
  + tip('hazel', 'A small drawing is not a small turn. Look at the opening.')
  + model('fix')
  + jbox('fix', '✏️ What was Kai\'s mistake? How do you fix it?', 'Lesson - Kai\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study the four kinds, then label the plan', STUDY + TABLE)
  + U.station(3, 'On your own', 'Fix Kai\'s label, then the big idea', win('proof', 'A window onto the hill near Nandana') + FIX + ONEPIC)
  + U.nextbtn('Three skate park jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('bir', 'Each time, ask: smaller than a square corner, the same, bigger, or a straight line?')
  + problem(1, 'The drop-in ramp opens wider than a square corner, but its rays do not make a straight line. What kind of angle is it?',
      part('Problem 1 (a)', '(a) The name: ' + box('1a', 'Problem 1 a, the name of the angle'))
      + part('Problem 1 (b)', '(b) How you know: ' + box('1b', 'Problem 1 b, how you know')))
  + problem(2, 'How many square corners fit around one point, all the way around, with no gaps?',
      part('Problem 2 (a)', '(a) Square corners: ' + box('2a', 'Problem 2 a, how many square corners')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: What Makes One Angle Bigger Than Another?', 'Answer the Essential Question',
      job('Hazel drew two ramps: <strong>N</strong> with long rays and <strong>T</strong> with short rays. Leo says N is bigger, because its rays are longer. '
          '<strong>Prove whether he is right,</strong> by stacking the angles.',
          ['Drag angle T by its vertex onto the vertex of angle N.',
           'Compare the openings, and choose.',
           'Write your proof: what you did, what you saw, and what makes an angle bigger.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: what makes one angle bigger than another'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window onto the hill near Nandana')
  + U.howto('all three skate park jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You compared angles to a square corner. Next, in <strong>Measuring Angles</strong>, you measure exactly how big an angle is, '
                 'in tiny equal turns called degrees, with a protractor.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

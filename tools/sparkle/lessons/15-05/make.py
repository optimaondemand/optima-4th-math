# Lesson 4.15.05 · Reflex Angles · the classical-guide layer (al-Biruni, pictured on the hill near Nandana fort)
# A full turn is 360°. An angle that turns more than 180° but less than 360° is a reflex angle. Two rays always make two
# angles, the short way round and the long way round, and together they make 360°: reflex = 360° − the inside angle.
# Or extend one ray into a straight line: reflex = 180° + the extra part past the line (Dimensions' second method).
# Centerpiece: OAOKit.angleBoard mode 'reflex' (trace the long way round with the pencil by hand; the full-circle
# protractor, dragged on and turned; the straight edge, dragged onto the vertex). Last lesson of Unit 15.
# The IP wins — see notes.md. Run: python3 tools/sparkle/build_lesson.py 15-05
import u15

U = u15.start(globals(), dict(
  eq_title='What happens when an angle turns past a straight line?',
  eq_art=u15.svg_reflex(214, alt='Two rays with the long way round between them shaded', label='?'),
  eq_note='So far every angle has been a straight angle or less. But a skater can keep turning: a "180", then on and on, '
          'all the way round to a "360". What do we call the angles in between?',
  objectives=[('🔄', '<strong>Use the full turn:</strong> 360°, four square corners round one point.'),
              ('↪️', '<strong>Name and find reflex angles</strong>: more than 180°, less than 360°.'),
              ('➖', '<strong>Two ways:</strong> 360° − the inside angle, or 180° + the extra part past a straight line.')],
  facts=[('4 × 90', '360'), ('2 × 180', '360'), ('360 − 10', '350'), ('360 − 20', '340'), ('180 + 33', '213'),
         ('360 − 150', '210'), ('350 + ? = 360', '10'), ('180 + 180', '360'), ('340 + 20', '360'), ('180 + 9', '189')],
  facts_title='Full-Turn Facts',
  turnin=['I finished all three skate park jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I traced the long way round before I found each reflex angle.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: Two Angles, One Pair of Rays', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🛹</span><p>Kai and Wren look at the same two rays on the skate park plan. '
  'Kai says the angle is <strong>80°</strong>. Wren says it is <strong>280°</strong>. They both measured carefully. <strong>Who is right?</strong></p></div>'
  + jbox('notice', '👀 What do you notice about 80 and 280? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('bir', 'Trace it with your finger: the short way round, and then the long way round. Are those the same angle?')
  + model('think'), cls='bl-yellow')

U.panel('warmup', U.FL + BOARD + win('full', 'A window onto the hill near Nandana') + THINK
  + U.nextbtn('Next: on the Lesson tab, you trace angles past the straight line and find reflex angles two ways, then take on the skate park jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('Kai\'s 80° and Wren\'s 280°', [
  ('hazel', 'Hazel: two ways round', 'Two rays always make two angles: a small one inside and a big one going the long way round. Kai traced one, Wren the other.'),
  ('felix', 'Felix: the full turn', 'Both angles together go all the way round: 80 + 280 = 360. So the long way is 360 − the short way.'),
  ('cora', 'Cora: the name', 'More than 180° and less than 360° is a reflex angle. 280° is reflex. 80° is acute.'),
  ('atlas', 'Atlas: past the straight line', 'Extend the dark ray into a straight line: that is 180°. The long way goes 100° more. 180 + 100 = 280.')])

GUIDED = act('mk-guided', '#2DB87A', '🔄', 'Your Turn', 'Two spins, the long way round',
  '<p style="font-weight:700;">Each inside angle is marked. <strong>Trace the long way round with the pencil, then type the reflex angle.</strong></p>'
  + tip('cora', 'Grab the red pencil and drag it around the vertex, past the straight line, until you reach the orange ray.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 al-Biruni\'s Rules for the Full Turn</div>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>A full turn is 360°.</b> Four square corners fit round one point.</li>'
  '<li><b>A reflex angle</b> turns more than 180° and less than 360°: past the straight line, not all the way round.</li>'
  '<li><b>Two rays, two angles.</b> The inside angle and the reflex angle make a full turn: reflex = 360° − inside.</li>'
  '<li><b>Or extend a ray.</b> The straight line is 180°: reflex = 180° + the extra part past it.</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> For the reflex angle, take the inside angle away from <b>360</b>, not 180. '
  '180 − the inside angle gives the angle beside it on a straight line, not the long way round.</div>'
  + tip('bir', 'My astrolabe\'s rim goes all the way round: 360 marks. The arm can stop anywhere on it.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: Past the Straight Line</div>'
  '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. Hazel finds the reflex angle of the bowl\'s lip without a full-circle protractor.</p>'
  '<div class="cw-two" style="align-items:center;"><div style="text-align:center">'
  + u15.svg_reflex(233, extend=True, alt='A reflex angle; the dark ray is extended through the vertex into a straight line, and the extra part past it measures 53 degrees')
  + '</div><ol style="font-weight:700;">'
  '<li><b>Extend a ray.</b> Draw the dark ray on through the vertex: now there is a straight line, 180°.</li>'
  '<li><b>Measure the extra part</b> past the straight line with an ordinary protractor: 53°.</li>'
  '<li><b>Add.</b> 180 + 53 = 233. The reflex angle is <b>233°</b>.</li>'
  '<li><b>Check the other way.</b> The inside angle is 180 − 53 = 127°, and 233 + 127 = 360. ✓</li></ol></div></div></div>')

TABLE = act('mk-table', '#3A6B9A', '🛹', 'The Spin Plan', 'Job 2 · Three reflex angles',
  job('The plan for the spin ramp has three reflex angles. <strong>Trace each one the long way round, then find it</strong>: '
      'one with the full-circle protractor, one with the straight edge, one from its inside angle.',
      ['Trace the long way round with the pencil.',
       'Use the tool the angle gives you: the protractor, the straight edge, or the inside angle.',
       'Type the reflex angle, and check: is it more than 180° and less than 360°?'])
  + tip('felix', 'Three tools, one idea: the long way round past the straight line.')
  + model('table'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('A full turn is 360°. A reflex angle turns more than 180° but less than 360°. Two rays make two angles, the short way '
       'and the long way round, and together they make 360°: reflex = 360° − inside. Or extend one ray into a straight line: '
       'reflex = 180° + the extra part past it.')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p><div style="text-align:center">'
  + u15.svg_reflex(233, extend=True, label='233°', alt='A 233 degree reflex angle: a straight line of 180 degrees plus 53 degrees') + '</div>'
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Leo\'s Spin: 108°?', 'Job 3 · Find and fix the mistake',
  job('The inside angle on Leo\'s spin plan is <strong>72°</strong>. He wrote that the reflex angle is <strong>108°</strong>. '
      '<strong>Trace it, find the real reflex angle, and say what Leo did wrong.</strong>',
      ['Trace the long way round with the pencil.',
       'Find the reflex angle from the inside angle.',
       'Then write what Leo did wrong, and how you know 108° can\'t be a reflex angle.'])
  + tip('hazel', 'Is 108° more than 180°?')
  + model('fix')
  + jbox('fix', '✏️ What was Leo\'s mistake? How do you fix it?', 'Lesson - Leo\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study a ray extended past the straight line, then the spin plan', STUDY + TABLE)
  + U.station(3, 'On your own', 'Fix Leo\'s spin, then the big idea', win('proof', 'A window onto the hill near Nandana') + FIX + ONEPIC)
  + U.nextbtn('Three skate park jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('bir', 'Each time, ask: is the whole a half turn, 180°, or a full turn, 360°?')
  + problem(1, 'The inside angle is 87°. What is the reflex angle on the outside?',
      part('Problem 1 (a)', '(a) The reflex angle: ' + box('1a', 'Problem 1 a, the reflex angle', '°'))
      + part('Problem 1 (b)', '(b) Your equation: ' + box('1b', 'Problem 1 b, your equation')))
  + problem(2, 'Is a 182° angle a reflex angle? Explain.',
      part('Problem 2 (a)', '(a) Yes or no, and why: ' + box('2a', 'Problem 2 a, yes or no and why')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: What Happens When an Angle Turns Past a Straight Line?', 'Answer the Essential Question',
      job('The half-pipe plan has an angle that goes past a straight line. <strong>Trace it, extend the dark ray, and find it.</strong> '
          'Then <strong>check it the other way</strong>, with 360° − the inside angle.',
          ['Trace the long way round, and drag the straight edge onto the vertex.',
           'Type the reflex angle.',
           'Write your proof: what kind of angle it is, both ways of finding it, and why they agree.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: what happens when an angle turns past a straight line'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window onto the hill near Nandana')
  + U.howto('all three skate park jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('That is the last lesson on angles. After the Unit 15 review comes <strong>Unit 16: Lines and Shapes</strong>: '
                 'right angles where lines cross, lines that never meet, and shapes sorted by their angles and sides.', sub='Coming up in Unit 16')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

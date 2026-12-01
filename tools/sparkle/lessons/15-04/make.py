# Lesson 4.15.04 · Adding and Subtracting Angles · the classical-guide layer (al-Biruni, pictured on the hill near Nandana)
# Angles that share a vertex and sit side by side, with no gap and no overlap, add up: part + part = whole. If you know
# the whole and one part, subtract: whole − part = the other part. Landmarks give the whole when it isn't labeled: a
# right angle is 90°, a straight line 180°. A part is never bigger than the whole; check by adding the parts back up.
# Centerpiece: OAOKit.angleBoard mode 'split' (drag wedge pieces onto the vertex; type the missing part or the whole).
# Page thread: the skate park's support beams. The IP wins — see notes.md. Run: python3 tools/sparkle/build_lesson.py 15-04
import u15

U = u15.start(globals(), dict(
  eq_title='How can you find an angle without measuring it?',
  eq_art=u15.svg_angle(0, 125, alt='A big angle split by a beam into a known part and a part marked with a question mark', q=True, length=120),
  eq_note='The skate park builders are adding support beams. Each beam splits a big angle into two smaller ones. '
          'If you know the big angle and one part, do you need a protractor for the other part?',
  objectives=[('➕', '<strong>Add</strong> the parts of an angle to find the whole.'),
              ('➖', '<strong>Subtract</strong> a known part from the whole to find a missing part.'),
              ('📏', '<strong>Use landmarks:</strong> a right angle is 90°, a straight line is 180°.')],
  facts=[('60 + 20', '80'), ('90 − 10', '80'), ('100 + 80', '180'), ('180 − 100', '80'), ('48 + 2', '50'),
         ('70 + 20', '90'), ('180 − 170', '10'), ('16 + ? = 90', '74'), ('112 + ? = 180', '68'), ('90 + 90', '180')],
  facts_title='Parts and Wholes',
  turnin=['I finished all three skate park jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I found the whole first, and I checked by adding the parts back up.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: The Support Beam', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🛹</span><p>The quarter-pipe makes a <strong>125°</strong> angle. '
  'A support beam splits it, and the bottom part is <strong>48°</strong>. <strong>How big is the top part?</strong> No protractor this time.</p></div>'
  + jbox('notice', '👀 What do you notice about the whole and its parts? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('bir', 'The two parts fill the whole angle, with no gap and no overlap. What does that tell you?')
  + model('think'), cls='bl-yellow')

U.panel('warmup', U.FL + BOARD + win('two', 'A window onto the hill near Nandana') + THINK
  + U.nextbtn('Next: on the Lesson tab, you put angle pieces together and find missing angles, then take on the skate park jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('the quarter-pipe beam: 125° and 48°', [
  ('hazel', 'Hazel: a fan', 'The whole angle is a fan, and the parts are its blades. Take the 48° blade away and the other blade is left.'),
  ('felix', 'Felix: subtract, then check', '125 − 48 = 77. Check by adding: 48 + 77 = 125. ✓'),
  ('cora', 'Cora: side by side', 'The parts share the vertex and sit side by side, no gap and no overlap. That is why they add up to the whole.'),
  ('atlas', 'Atlas: the size makes sense', 'A part is never bigger than the whole. 77 is less than 125, so it can be a part. 173 could not.')])

GUIDED = act('mk-guided', '#2DB87A', '🪭', 'Your Turn', 'Two ramps, two missing angles',
  '<p style="font-weight:700;">Drag the pieces onto the vertex. <strong>Then type the angle marked with a ?</strong></p>'
  + tip('cora', 'When every known piece is in, look at the ?: is it the whole, or the part that is left?')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 al-Biruni\'s Rules for Parts and Wholes</div>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>Side by side, they add.</b> Angles that share a vertex, with no gap and no overlap: part + part = whole.</li>'
  '<li><b>Missing part? Subtract.</b> Whole − the part you know = the other part.</li>'
  '<li><b>Landmark angles.</b> A square corner is 90°. A straight line is 180°. Use them when the whole has no number on it.</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> A part is never bigger than the whole. If your missing part is bigger than the whole, you added when you should have subtracted. '
  'Check by adding the parts back up.</div>'
  + tip('bir', 'On this hill I found angles I could not sight directly, by adding and taking away angles I could.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: Three Angles on the Deck</div>'
  '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. Two rails lean up from the flat deck, making three angles along a straight line. '
  'Two of them are 36° and 82°. What is the third?</p>'
  '<ol style="font-weight:700;">'
  '<li><b>Find the whole.</b> The deck is a straight line: all three parts make 180°.</li>'
  '<li><b>Add the parts you know.</b> 36 + 82 = 118.</li>'
  '<li><b>Subtract.</b> 180 − 118 = 62. The third angle is <b>62°</b>.</li>'
  '<li><b>Check.</b> 36 + 82 + 62 = 180. ✓</li></ol>'
  + tip('atlas', 'I can also write it as one equation: 36 + 82 + ? = 180.') + '</div></div>')

TABLE = act('mk-table', '#3A6B9A', '🔩', 'Find the Missing Angles', 'Job 2 · The support beams',
  job('The builders need four angles they can\'t reach with a protractor. <strong>Put the pieces in, then find each angle marked ?</strong>',
      ['Find the whole: a number, a square corner (90°), or a straight line (180°)?',
       'Drag the known pieces onto the vertex.',
       'Add or subtract, type the answer, and check it makes sense.'])
  + tip('felix', 'Is the ? a part or the whole? That tells you to subtract or add.')
  + model('table'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('Angles that share a vertex and sit side by side, with no gap and no overlap, add up: part + part = whole. '
       'If you know the whole and one part, subtract to find the other part. A square corner is 90° and a straight line is 180°. '
       'A part is never bigger than the whole: check by adding the parts back up.')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p><div style="text-align:center">'
  + u15.svg_angle(0, 125, alt='A 125 degree angle split into 48 and 77 degrees', label='48° + 77°', length=120) + '</div>'
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Leo\'s Beam: 197°?', 'Job 3 · Find and fix the mistake',
  job('A <strong>140°</strong> angle is split by a beam. One part is <strong>57°</strong>. Leo wrote that the other part is <strong>197°</strong>. '
      '<strong>Find the real missing angle, and say what Leo did wrong.</strong>',
      ['Put the 57° piece in.',
       'Is the ? a part or the whole? Add or subtract?',
       'Then write what Leo did wrong, and how a check catches it.'])
  + tip('hazel', 'Can a part of a 140° angle be 197°?')
  + model('fix')
  + jbox('fix', '✏️ What was Leo\'s mistake? How do you fix it?', 'Lesson - Leo\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study three angles on a line, then the support beams', STUDY + TABLE)
  + U.station(3, 'On your own', 'Fix Leo\'s beam, then the big idea', win('proof', 'A window onto the hill near Nandana') + FIX + ONEPIC)
  + U.nextbtn('Three skate park jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('bir', 'Each time, ask: what is the whole? Which part do I know?')
  + problem(1, 'A right angle is split into two parts. One part is 41°. What is the other part?',
      part('Problem 1 (a)', '(a) The other part: ' + box('1a', 'Problem 1 a, the other part', '°'))
      + part('Problem 1 (b)', '(b) Your equation: ' + box('1b', 'Problem 1 b, your equation')))
  + problem(2, 'Two angles sit side by side on a straight line. One measures 124°. What does the other measure?',
      part('Problem 2 (a)', '(a) The other angle: ' + box('2a', 'Problem 2 a, the other angle', '°')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: How Can You Find an Angle Without Measuring It?', 'Answer the Essential Question',
      job('Three angles sit on the straight edge of the deck. Two are <strong>29°</strong> and <strong>94°</strong>. '
          '<strong>Find the third without a protractor,</strong> and explain why it works.',
          ['Drag the two pieces onto the vertex.',
           'Find the whole, then type the missing angle.',
           'Write your proof: your equation, your check, and why angles side by side add up.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: how to find an angle without measuring it'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window onto the hill near Nandana')
  + U.howto('all three skate park jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You found angles by adding and subtracting. Next, in <strong>Reflex Angles</strong>, you go past the straight line, '
                 'all the way around to a full turn of 360°.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

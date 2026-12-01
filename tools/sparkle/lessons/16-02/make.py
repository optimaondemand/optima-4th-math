# Lesson 4.16.02 · Parallel Lines · the classical-guide layer (Abu'l-Wafa, pictured with the craftsmen of Baghdad)
# Parallel lines never meet, however far they go: the gap between them, measured square to one line, is the same
# everywhere. Two lines that look like they never meet on the page can still meet off it: measure the gap at two places
# far apart. Two lines perpendicular to the same line are parallel. Arrow marks show parallel sides; AB ∥ CD.
# Centerpiece: OAOKit.lineBoard ('para': the centimeter ruler dragged onto a line, the gap read and typed at two places;
# 'arrows': arrow marks dragged onto every side that has a parallel partner). Page thread: the model town.
# A Grade 3 review (MA.3.GR.1.1). The IP wins — see notes.md. Run: python3 tools/sparkle/build_lesson.py 16-02
import u16

EQ_ART = u16.svg_lines([(30, 120, 230, 70), (40, 150, 240, 100, 'orange')], alt='Two tilted parallel lines with matching arrow marks',
                       arrows=[(130, 95, 14, 1), (140, 125, 14, 1)])
U = u16.start(globals(), dict(
  eq_title='How can you tell that two lines will never meet?',
  eq_art=EQ_ART,
  eq_note='The model town is getting a railway, and the two rails must never meet, or the train comes off the track. '
          'How can you be sure two lines will never meet, even far past the edge of the map?',
  objectives=[('📏', '<strong>Measure</strong> the gap between two lines at two places, far apart.'),
              ('🛤️', '<strong>Decide</strong>: the same gap everywhere means the lines are parallel and never meet.'),
              ('➡️', '<strong>Mark</strong> parallel sides of a shape with matching arrows.')],
  facts=[('8 − 8', '0'), ('6 + 0', '6'), ('9 − 6', '3'), ('7 − 7', '0'), ('4 + 4', '8'),
         ('pairs of parallel sides on a square: ?', '2'), ('times parallel lines cross: ?', '0'),
         ('12 − 7', '5'), ('6 − 6', '0'), ('right angles in a square: ?', '4')],
  facts_title='Gap Facts',
  turnin=['I finished all three model town jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I measured each gap at two places, far apart, before I decided.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: Will They Meet?', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🛤️</span><p>The planners drew two ideas for the railway. '
  'In both, the rails look like they run side by side. <strong>Which pair of rails will never meet?</strong></p></div>'
  + jbox('notice', '👀 What do you notice about the two pairs of rails? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('wafa', 'Do not trust your eyes. Measure the gap in two places, far apart.')
  + model('think'), cls='bl-yellow')

U.panel('warmup', U.FL + BOARD + win('strip', 'A window into a craftsmen\'s workshop in Baghdad') + THINK
  + U.nextbtn('Next: on the Lesson tab, you measure gaps to find parallel lines, mark parallel sides, then take on the model town jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('The two railway ideas', [
  ('atlas', 'Atlas: the pattern', 'The good rails look like an equals sign that got stretched out and tilted.'),
  ('hazel', 'Hazel: train tracks', 'Real train tracks stay the same distance apart the whole way, or the wheels fall off.'),
  ('cora', 'Cora: the same gap', 'Parallel lines never meet. The gap between them is the same everywhere.'),
  ('felix', 'Felix: measure twice', 'I measured both ends with the ruler square to the dark rail. 4 cm and 4 cm: parallel. 4 cm and 7 cm: not.')])

GUIDED = act('mk-guided', '#2DB87A', '📏', 'Your Turn', 'Three pairs of streets',
  '<p style="font-weight:700;">Measure the gap at two places, far apart, for each pair. <strong>Parallel or not?</strong></p>'
  + tip('cora', 'Drag the ruler by its body and drop its end on the dark line. It turns itself square to the line, with 0 on the line.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📏 Abu\'l-Wafa\'s Rules for Parallel Lines</div>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>Parallel lines never meet</b>, however far they go. They never intersect.</li>'
  '<li><b>Measure the gap twice.</b> Lay the ruler square to one line, at two places far apart. The same gap means parallel. '
  'A gap that shrinks means the lines will meet somewhere.</li>'
  '<li><b>Square to the same line means parallel.</b> Two lines that are both perpendicular to one line are parallel to each other.</li>'
  '<li><b>Mark it.</b> Matching arrow marks show parallel sides. We write AB ∥ CD: "AB is parallel to CD."</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> Not crossing on the page is not the same as parallel. '
  'A line segment stops, but a line keeps going.</div>'
  + tip('wafa', 'My book shows craftsmen how to draw a line parallel to another, so tiles sit in true rows.') + '</div>')

def shape(pts, arrows, alt):
    n = len(pts)
    segs = [(pts[i][0], pts[i][1], pts[(i + 1) % n][0], pts[(i + 1) % n][1]) for i in range(n)]
    return u16.svg_lines(segs, alt=alt, w=140, h=110, arrows=arrows)

OCT = [(45, 10), (95, 10), (130, 45), (130, 85), (95, 120), (45, 120), (10, 85), (10, 45)]
CHEV = [(20, 10), (70, 10), (120, 65), (70, 120), (20, 120), (70, 65)]
KITE = [(70, 8), (115, 45), (70, 122), (25, 45)]
STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: Shapes on the Town Signs</div>'
  '<div class="activity-sub">Already checked for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. How many pairs of parallel sides does each sign have?</p>'
  '<table class="cw-table" style="width:100%;border-collapse:collapse;font-weight:800;text-align:center;">'
  '<tr style="background:#EEF4FA;"><th style="padding:6px;">Sign</th><th>Sides that run the same way</th><th>Pairs of parallel sides</th></tr>'
  '<tr><td style="padding:6px;">' + shape(OCT, [], 'A stop sign: eight sides') + '<br>stop sign</td><td>top and bottom, left and right, and the two pairs of slanted sides</td><td>4</td></tr>'
  '<tr><td style="padding:6px;">' + shape(CHEV, [], 'A turn sign shaped like a chevron: six sides') + '<br>turn sign</td><td>top and bottom, and the two pairs of slanted sides</td><td>3</td></tr>'
  '<tr><td style="padding:6px;">' + shape(KITE, [], 'A kite-shaped sign: four sides') + '<br>kite sign</td><td>no two sides run the same way</td><td>0</td></tr></table></div></div>')

TABLE = act('mk-table', '#3A6B9A', '➡️', 'Mark the Parallel Sides', 'Job 2 · The town\'s tiles',
  job('The plaza will be paved with tiles in three shapes. <strong>Mark every side that has a parallel partner, then count the pairs.</strong>',
      ['Drag an arrow mark onto each side that runs the same way as another side.',
       'Check your arrows.',
       'Type how many pairs of parallel sides.'])
  + tip('felix', 'Opposite sides are a good place to start. But check: do they really run the same way?')
  + model('table'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('Parallel lines never meet, however far they go: the gap between them is the same everywhere. '
       'To check, measure the gap square to one line at two places far apart. Two lines perpendicular to the same line '
       'are parallel. Matching arrow marks show parallel sides.')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p><div style="text-align:center">' + EQ_ART + '</div>'
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Leo\'s Note: "They Don\'t Cross"', 'Job 3 · Find and fix the mistake',
  job('Two paths in the park don\'t cross on the map. Leo wrote: <strong>"These paths are parallel. They don\'t cross."</strong> '
      '<strong>Measure the gap at two places and say what Leo got wrong.</strong>',
      ['Drag the ruler onto the dark path near one end. Type the gap.',
       'Measure again near the other end.',
       'Decide, then write what Leo got wrong.'])
  + tip('hazel', 'The map stops. The paths don\'t have to.')
  + model('fix')
  + jbox('fix', '✏️ What did Leo get wrong? How do you fix it?', 'Lesson - Leo\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study the signs, then mark the tiles', STUDY + TABLE)
  + U.station(3, 'On your own', 'Fix Leo\'s note, then the big idea', win('proof', 'A window into a craftsmen\'s workshop in Baghdad') + FIX + ONEPIC)
  + U.nextbtn('Three model town jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('wafa', 'Each time, ask: is the gap the same everywhere?')
  + problem(1, 'The two rails of a ladder are parallel. At the bottom they are 35 cm apart. How far apart are they at the top?',
      part('Problem 1 (a)', '(a) At the top: ' + box('1a', 'Problem 1 a, centimeters apart at the top') + ' cm'))
  + problem(2, 'Ash Street and Maple Street are both perpendicular to Main Street. Are Ash Street and Maple Street parallel? Explain.',
      part('Problem 2 (a)', '(a) Yes or no, and why: ' + box('2a', 'Problem 2 a, yes or no and why')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: Will They Ever Meet?', 'Answer the Essential Question',
      job('Two new streets run on a slant across the edge of town. <strong>Measure, decide, and explain</strong> how you can tell two lines will never meet.',
          ['Measure the gap at two places, far apart.',
           'Decide: parallel or not.',
           'Write your proof: what you did, what you saw, and how you can tell lines never meet.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: how can you tell two lines will never meet'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window into a craftsmen\'s workshop in Baghdad')
  + U.howto('all three model town jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You found parallel lines. Next, in <strong>Drawing Perpendicular and Parallel Lines</strong>, you draw them yourself.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

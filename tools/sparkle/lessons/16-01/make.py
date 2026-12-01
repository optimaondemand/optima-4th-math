# Lesson 4.16.01 · Perpendicular Lines · the classical-guide layer (Abu'l-Wafa, pictured with the craftsmen of Baghdad)
# Perpendicular lines meet at a right angle: one square corner where they cross means all four corners are square. Tilted
# or straight up, it doesn't matter, only the corner. Lines that don't touch on the page can still be perpendicular:
# stretch them until they cross, then check the corner. A small square marks a right angle; AB ⊥ CD.
# Centerpiece: OAOKit.lineBoard ('perp': the set square dragged onto the crossing, ends dragged to stretch a line;
# 'marks': square marks dragged onto every right angle of a shape). Page thread: the model town's streets and lots.
# A Grade 3 review (MA.3.GR.1.1). The IP wins — see notes.md. Run: python3 tools/sparkle/build_lesson.py 16-01
import u16

U = u16.start(globals(), dict(
  eq_title='What makes two lines perpendicular?',
  eq_art=u16.svg_lines([(40, 130, 220, 64), (98, 22, 150, 162, 'orange')], alt='Two tilted lines crossing at a square corner', sq=(126.4, 98.3, 20, 110)),
  eq_note='Atlas\'s class is planning a model town, and the first job is laying out the streets. '
          'The town wants square corners where streets cross. How can you be sure a corner is square?',
  objectives=[('➕', '<strong>Find</strong> perpendicular lines: lines that cross at a right angle.'),
              ('📐', '<strong>Check</strong> a corner with a set square, any way the lines are turned.'),
              ('↔️', '<strong>Stretch</strong> lines that don\'t touch yet, then check where they would cross.')],
  facts=[('90 + 90', '180'), ('4 × 90', '360'), ('2 × 90', '180'), ('180 − 90', '90'), ('90 × 3', '270'),
         ('90 + 90 + 90', '270'), ('square corners round one point: ?', '4'), ('right angles in a square: ?', '4'),
         ('sides of a square: ?', '4'), ('90 + 0', '90')],
  facts_title='Right-Angle Facts',
  turnin=['I finished all three model town jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I checked every corner with the set square before I decided.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: Two Crossings', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🏙️</span><p>Cedar Street and Birch Street both cross Market Street, '
  'and Market Street runs on a slant. The town wants square corners where streets cross. <strong>Which crossing has square corners?</strong></p></div>'
  + jbox('notice', '👀 What do you notice about the two crossings? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('wafa', 'Do not trust your eyes on a slant. Lay a square corner on the crossing and look.')
  + model('think'), cls='bl-yellow')

U.panel('warmup', U.FL + BOARD + win('corner', 'A window into a craftsmen\'s workshop in Baghdad') + THINK
  + U.nextbtn('Next: on the Lesson tab, you check crossings with the set square and stretch lines that don\'t meet yet, then take on the model town jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('Cedar Street and Birch Street', [
  ('atlas', 'Atlas: the pattern', 'A perpendicular crossing looks like a plus sign, even when the whole plus sign is turned.'),
  ('hazel', 'Hazel: four square corners', 'Where Cedar crosses Market, all four corners are square, like a window frame turned on its side.'),
  ('cora', 'Cora: one is enough', 'Perpendicular lines meet at a right angle. If one corner is square, all four are.'),
  ('felix', 'Felix: test it', 'I put the set square\'s corner on the crossing. Cedar lies right along its edge. Birch leaves a gap.')])

GUIDED = act('mk-guided', '#2DB87A', '📐', 'Your Turn', 'Three pairs of streets',
  '<p style="font-weight:700;">Check each pair with the set square. <strong>Perpendicular or not?</strong> The last pair doesn\'t meet yet: stretch it first.</p>'
  + tip('cora', 'Drag the set square by its body and drop its red corner on the crossing. It turns itself to lie along the dark line.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 Abu\'l-Wafa\'s Rules for Square Corners</div>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>Perpendicular lines intersect at a right angle.</b> Where the lines (or where a line segment meets another) cross, one square corner means all four are square.</li>'
  '<li><b>Turned doesn\'t matter.</b> Lines on a slant can be perpendicular too. Check the corner, not the paper\'s edges.</li>'
  '<li><b>Not touching yet? Stretch them.</b> A line keeps going. Extend both, then check where they cross.</li>'
  '<li><b>Mark it.</b> A small square in the corner means a right angle. We write AB ⊥ CD: "AB is perpendicular to CD."</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> "Almost square" is not square. If the line leaves the set square\'s edge even a little, '
  'the lines are not perpendicular.</div>'
  + tip('wafa', 'In my book for craftsmen, the first thing I show is how to make a true square corner.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: Letters on the Shop Signs</div>'
  '<div class="activity-sub">Already checked for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. The shop signs use the letters F, L, Y and K. Which letters have perpendicular segments?</p>'
  '<table class="cw-table" style="width:100%;border-collapse:collapse;font-weight:800;text-align:center;">'
  '<tr style="background:#EEF4FA;"><th style="padding:6px;">Letter</th><th>Set square on each corner</th><th>Perpendicular segments?</th></tr>'
  '<tr><td style="padding:6px;font-size:22px;">F</td><td>the post and each bar meet at square corners</td><td>yes</td></tr>'
  '<tr><td style="padding:6px;font-size:22px;">L</td><td>the post and the foot meet at a square corner</td><td>yes</td></tr>'
  '<tr><td style="padding:6px;font-size:22px;">Y</td><td>the arms meet on a slant, narrower than a square corner</td><td>no</td></tr>'
  '<tr><td style="padding:6px;font-size:22px;">K</td><td>the slanted strokes leave the set square\'s edge</td><td>no</td></tr></table></div></div>')

TABLE = act('mk-table', '#3A6B9A', '🏠', 'Mark the Square Corners', 'Job 2 · The town\'s lots',
  job('The planners need to know how many square corners each building lot has. <strong>Mark every right angle, then count.</strong>',
      ['Test a corner with the set square: drag it onto the corner.',
       'Drag a square mark onto each corner that fits.',
       'Check your marks, then type how many right angles.'])
  + tip('felix', 'A corner that points inward still counts if it is square. Test them all.')
  + model('table'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('Perpendicular lines meet at a right angle: one square corner where they cross means all four are square. '
       'Lines on a slant can be perpendicular too, so check the corner with a set square. Lines that don\'t touch yet '
       'can be stretched until they cross. A small square marks a right angle.')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p><div style="text-align:center">'
  + u16.svg_lines([(40, 130, 220, 64), (98, 22, 150, 162, 'orange')], alt='Two tilted lines crossing at a square corner, marked with a small square', sq=(126.4, 98.3, 20, 110)) + '</div>'
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Leo\'s Note: "They Don\'t Touch"', 'Job 3 · Find and fix the mistake',
  job('On the town map, two streets stop before they reach each other. Leo wrote: <strong>"These can\'t be perpendicular. They don\'t even touch."</strong> '
      '<strong>Stretch them, check the corner, and say what Leo got wrong.</strong>',
      ['Drag a round end to stretch each street along its own line until they cross.',
       'Put the set square on the crossing.',
       'Then write what Leo got wrong.'])
  + tip('hazel', 'Streets keep going past the edge of the map. So do lines.')
  + model('fix')
  + jbox('fix', '✏️ What did Leo get wrong? How do you fix it?', 'Lesson - Leo\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study the shop signs, then mark the lots', STUDY + TABLE)
  + U.station(3, 'On your own', 'Fix Leo\'s note, then the big idea', win('proof', 'A window into a craftsmen\'s workshop in Baghdad') + FIX + ONEPIC)
  + U.nextbtn('Three model town jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('wafa', 'Each time, ask: is the corner where they cross a square corner?')
  + problem(1, 'Two streets cross, and one of the corners is a right angle. How many right angles are at that crossing?',
      part('Problem 1 (a)', '(a) Right angles: ' + box('1a', 'Problem 1 a, how many right angles')))
  + problem(2, 'Two lines cross, and one corner measures 80°. Are the lines perpendicular? Explain.',
      part('Problem 2 (a)', '(a) Yes or no, and why: ' + box('2a', 'Problem 2 a, yes or no and why')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: What Makes Two Lines Perpendicular?', 'Answer the Essential Question',
      job('Two streets cross on a slant at the edge of town. <strong>Check them, decide, and explain</strong> what makes two lines perpendicular.',
          ['Put the set square on the crossing.',
           'Decide: perpendicular or not.',
           'Write your proof: what you did, what you saw, and what makes lines perpendicular.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: what makes two lines perpendicular'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window into a craftsmen\'s workshop in Baghdad')
  + U.howto('all three model town jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You found perpendicular lines. Next, in <strong>Parallel Lines</strong>, you find lines that never meet at all, however far they go.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

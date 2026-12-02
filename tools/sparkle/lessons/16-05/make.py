# Lesson 4.16.05 · Lines of Symmetry · the classical-guide layer (Abu'l-Wafa, pictured with the craftsmen of Baghdad)
# A line of symmetry is a fold line that makes two halves match exactly: every edge and corner lands on the other half.
# Test every way: up and down, across, and on a slant. Two pieces the same size and shape are not enough (one may have to
# be turned to fit). A triangle with just 2 equal sides has 1 line; with no equal sides, none.
# Centerpiece: OAOKit.lineBoard ('fold': drag a fold line across a paper shape; let go and it folds; the student decides
# crease or unfold, then counts the creases). Page thread: the model town's flags and signs. The IP wins — see notes.md
# (no square, rectangle, triangle with 3 equal sides or parallelogram is folded or counted; no letter A H S M F O, and none
# of the Dimensions words' letters B O X C D E).
# A Grade 3 review (MA.3.GR.1.3). Run: python3 tools/sparkle/build_lesson.py 16-05
import u16

KITE = [(75, 8), (110, 48), (75, 112), (40, 48)]
EQ_ART = u16.svg_paper(KITE, [(75, 2, 75, 118)], 'A paper kite with a dashed fold line from its top point to its bottom point', w=150, h=120)
U = u16.start(globals(), dict(
  eq_title='How can you tell if a fold line is a line of symmetry?',
  eq_art=EQ_ART,
  eq_note='The model town is making its flags and signs, and Atlas wants every one of them balanced. Some shapes fold so the '
          'halves match, some never do, and some match more than one way. How can you tell?',
  objectives=[('📄', '<strong>Fold</strong> a shape along a line and see if the two halves match exactly.'),
              ('🔎', '<strong>Find</strong> every line of symmetry, the slanted ones too.'),
              ('🔢', '<strong>Count</strong> the lines of symmetry in a shape.')],
  facts=[('Half of 10', '5'), ('Double 6', '12'), ('Half of 18', '9'), ('Double 8', '16'), ('4 × 7', '28'),
         ('sides of a triangle: ?', '3'), ('sides of a hexagon: ?', '6'), ('Half of 14', '7'), ('2 × 9', '18'), ('Double 25', '50')],
  facts_title='Half and Double Facts',
  turnin=['I finished all three model town jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I tried every way to fold before I counted: up and down, across, and on a slant.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: Wren\'s Step Flag', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🚩</span><p>The town\'s new step flag has a pencil line down its middle. '
  'Wren says the pencil line is a line of symmetry: "It cuts the flag into two pieces exactly the same size and shape." '
  '<strong>Is Wren right?</strong></p></div>'
  + jbox('notice', '👀 What do you notice about the step flag? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('wafa', 'Don\'t only compare the two pieces. Fold, and see if one half lands on the other.')
  + model('think'), cls='bl-yellow')

U.panel('warmup', U.FL + BOARD + win('tile', 'A window into a craftsmen\'s workshop in Baghdad') + THINK
  + U.nextbtn('Next: on the Lesson tab, you fold paper shapes, crease the folds that match, then take on the model town jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('The step flag', [
  ('atlas', 'Atlas: fold, don\'t just compare', 'The two pieces are the same shape, but one is turned around. When I folded, paper stuck out on both ends.'),
  ('cora', 'Cora: match exactly', 'The two halves have to land on each other when you fold. The same size and shape isn\'t enough.'),
  ('felix', 'Felix: follow one corner', 'I followed the top corner over the fold line. It landed where there was no paper at all.'),
  ('hazel', 'Hazel: a mirror on the line', 'I pictured a mirror standing on the pencil line. One half in the mirror didn\'t look like the other half.')])

GUIDED = act('mk-guided', '#2DB87A', '📍', 'Your Turn', 'Fold three paper shapes',
  '<p style="font-weight:700;">Drag a fold line across each shape. Crease every fold that matches, then count the creases.</p>'
  + tip('cora', 'A fold can lean. After up and down and across, try a slant.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">🪞 Abu\'l-Wafa\'s Fold Test</div>'
  '<p style="font-weight:700;margin:4px 0;">A <b>line of symmetry</b> is a fold line that makes two halves match exactly: every edge and corner lands on the other half. Nothing sticks out.</p>'
  '<ul style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li>Try every way to fold: up and down, across, and on a slant, corner to corner or side to side. A <b>slanted</b> fold counts too.</li>'
  '<li>A shape can have many lines of symmetry, one, or none. A shape with at least one is <b>symmetrical</b>.</li>'
  '<li>A triangle with just 2 equal sides has 1 line of symmetry, through the corner between those sides. A triangle with no equal sides has none.</li></ul>'
  '<div class="cw-aside"><b>Watch out.</b> Two pieces the same size and shape are not enough. If you have to turn one piece around to fit it on the other, '
  'the cut is not a line of symmetry. A fold flips a half over; it never turns it.</div>'
  + tip('wafa', 'The tile-makers check a pattern by folding its paper drawing before they cut a single tile.') + '</div>')

# letters drawn as block shapes, so the folds are exact (no font). None of A H S M F O (the IP) or B O X C D E (Dimensions).
LT = [(15, 10), (85, 10), (85, 30), (60, 30), (60, 100), (40, 100), (40, 30), (15, 30)]
LV = [(12, 10), (34, 10), (50, 70), (66, 10), (88, 10), (60, 100), (40, 100)]
LN = [(15, 100), (15, 10), (35, 10), (65, 65), (65, 10), (85, 10), (85, 100), (65, 100), (35, 45), (35, 100)]
LI = [(20, 10), (80, 10), (80, 28), (60, 28), (60, 82), (80, 82), (80, 100), (20, 100), (20, 82), (40, 82), (40, 28), (20, 28)]
def letter(pts, cr, alt):
    return u16.svg_paper(pts, cr, alt, w=100, h=110)
STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: Letters on the Town Signs</div>'
  '<div class="activity-sub">Already folded for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. Which folds match, and why?</p>'
  '<table class="cw-table" style="width:100%;border-collapse:collapse;font-weight:800;text-align:center;">'
  '<tr style="background:#EEF4FA;"><th style="padding:6px;">Letter</th><th>Folds that match</th><th>Lines of symmetry</th></tr>'
  '<tr><td style="padding:6px;">' + letter(LT, [(50, 2, 50, 108)], 'The letter T with a dashed fold line straight down its middle') + '</td><td>up and down only</td><td>1</td></tr>'
  '<tr><td style="padding:6px;">' + letter(LV, [(50, 2, 50, 108)], 'The letter V with a dashed fold line straight down its middle') + '</td><td>up and down only</td><td>1</td></tr>'
  '<tr><td style="padding:6px;">' + letter(LI, [(50, 2, 50, 108), (8, 55, 92, 55)], 'The letter I with a bar at the top and the bottom, and two dashed fold lines: up and down, and across') + '</td><td>up and down, and across</td><td>2</td></tr>'
  '<tr><td style="padding:6px;">' + letter(LN, [], 'The letter N, with no fold line') + '</td><td>none: its halves fit only if you turn one around</td><td>0</td></tr></table></div></div>')

TABLE = act('mk-table', '#3A6B9A', '🚩', 'Fold the Town\'s Pieces', 'Job 2 · Three new pieces',
  job('The town has three new pieces: a tile for the plaza, a lot on the corner and a ramp. <strong>Fold each one every way, crease every fold that matches, and count the lines of symmetry.</strong>',
      ['Drag a fold line across the shape, up and down, across, and on a slant.',
       'Look at the folded paper: crease it if the halves match, unfold it if paper sticks out.',
       'Check your creases, then type how many.'])
  + tip('felix', 'Slanted folds hide. Try corner to corner on every piece.')
  + model('table'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('A line of symmetry is a fold line that makes two halves match exactly. Fold every way, up and down, across and on a '
       'slant, and count the folds that match. A shape can have many lines of symmetry, one, or none.')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p><div style="text-align:center">' + EQ_ART + '</div>'
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Leo\'s Note: "Two Lines"', 'Job 3 · Find and fix the mistake',
  job('Leo checked the six-sided tile for the fountain. He wrote: <strong>"I folded it up and down, and across. Both match, so it has 2 lines of symmetry."</strong> '
      '<strong>Fold the tile every way, count its lines of symmetry, and say what Leo got wrong.</strong>',
      ['Fold up and down and across, like Leo.',
       'Then fold on a slant: corner to corner, and side to side.',
       'Check your creases, type how many, then write what Leo got wrong.'])
  + tip('hazel', 'Leo stopped too soon. A fold that leans can match too.')
  + model('fix')
  + jbox('fix', '✏️ What did Leo get wrong? How do you fix it?', 'Lesson - Leo\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study the folded letters, then fold three more pieces', STUDY + TABLE)
  + U.station(3, 'On your own', 'Fix Leo\'s note, then the big idea', win('proof', 'A window into a craftsmen\'s workshop in Baghdad') + FIX + ONEPIC)
  + U.nextbtn('Three model town jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
TRAP = [(20, 95), (140, 95), (110, 25), (50, 25)]
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('wafa', 'Picture each fold. Do the halves land exactly on each other?')
  + problem(1, 'The town\'s bench sign is this shape. How many lines of symmetry does it have?'
      + '<div style="text-align:center">' + u16.svg_paper(TRAP, [], 'A four-sided sign: a long bottom side, a shorter top side, and two slanted sides of the same length', w=160, h=110) + '</div>',
      part('Problem 1 (a)', '(a) Lines of symmetry: ' + box('1a', 'Problem 1 a, the number of lines of symmetry')))
  + problem(2, 'Kai cuts a paper banner into two pieces exactly the same size and shape. He says the cut must be a line of symmetry. Is Kai right? Explain.',
      part('Problem 2 (a)', '(a) Yes or no, and why: ' + box('2a', 'Problem 2 a, yes or no and why')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: The Long Banner', 'Answer the Essential Question',
      job('The long banner will hang over Main Street. <strong>Fold it every way, count its lines of symmetry, and explain</strong> how you can tell if a fold line is a line of symmetry.',
          ['Fold the banner up and down, across, and corner to corner.',
           'Crease every fold that matches, then count.',
           'Write your proof: what you looked for after each fold, and why some folds failed.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: how can you tell if a fold line is a line of symmetry'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window into a craftsmen\'s workshop in Baghdad')
  + U.howto('all three model town jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You found lines of symmetry by folding. Next, in <strong>Symmetrical Figures and Patterns</strong>, you get half of a design and finish the other half so it matches.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

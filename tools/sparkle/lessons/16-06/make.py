# Lesson 4.16.06 · Symmetrical Figures and Patterns · the classical-guide layer (Abu'l-Wafa, pictured with the craftsmen of Baghdad)
# To finish a symmetrical figure, give every shaded square its partner: on the other side of the line, in the same row
# (or column), the same distance FROM THE LINE. A flip, not a slide. Lines go up and down, across, or on a slant.
# Centerpiece: OAOKit.lineBoard ('mirror': grid paper; click or drag to shade the open side; drag along the dashed line to
# fold the done half over, see-through, and check). Page thread: the model town's last windows, flags and tiles. The IP
# wins — see notes.md (IP Q1–Q3 and SA Q5 designs never used; no "design your own flag" job, IP Q5).
# A Grade 3 review (MA.3.GR.1.3). Run: python3 tools/sparkle/build_lesson.py 16-06
import u16

GATE = [(1, 3), (2, 2), (2, 3), (3, 1), (4, 0), (4, 3)]
GATE2 = [(r, 7 - c) for (r, c) in GATE]
EQ_ART = u16.svg_grid(8, 6, ('v', 4), GATE, 'Grid paper: half of a gate pattern shaded on the left of a dashed line, the right side still empty', cs=14)
U = u16.start(globals(), dict(
  eq_title='How do you finish the other half of a symmetrical figure?',
  eq_art=EQ_ART,
  eq_note='The model town is almost done. The last jobs are its windows, flags and tiles, and each one is only half '
          'finished. How do you finish the other half so it matches exactly?',
  objectives=[('📏', '<strong>Count</strong> from the line to find each square\'s partner.'),
              ('🖍️', '<strong>Shade</strong> the other half of a figure so it is symmetrical.'),
              ('📄', '<strong>Fold</strong> the paper on the line to check, and fix squares that don\'t match.')],
  facts=[('Double 7', '14'), ('Half of 16', '8'), ('Double 9', '18'), ('Half of 22', '11'), ('3 + 3', '6'),
         ('Double 12', '24'), ('Half of 30', '15'), ('2 × 8', '16'), ('Double 15', '30'), ('Half of 40', '20')],
  facts_title='Half and Double Facts',
  turnin=['I finished all three model town jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I counted from the line, not from the edge, and folded to check.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: Theo\'s Bakery Window', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🪟</span><p>The bakery\'s window pattern was half done. '
  'Theo finished it: he copied the left half and slid the copy over to the right. He says, "Both sides are the same now, so it\'s symmetrical." '
  '<strong>Is Theo right?</strong></p></div>'
  + jbox('notice', '👀 What do you notice about Theo\'s window? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('wafa', 'Fold the paper on the dashed line. A mirror image flips; a copy only slides.')
  + model('think'), cls='bl-yellow')

U.panel('warmup', U.FL + BOARD + win('panel', 'A window into a craftsmen\'s workshop in Baghdad') + THINK
  + U.nextbtn('Next: on the Lesson tab, you finish half-done figures square by square, fold to check, then take on the model town jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('Theo\'s window', [
  ('atlas', 'Atlas: the near ones stay near', 'The squares right next to the line should have partners right next to the line. Theo\'s were far away.'),
  ('cora', 'Cora: flip, don\'t slide', 'A slide keeps the left side on the left. A flip turns it over the line, like a page.'),
  ('felix', 'Felix: one square at a time', 'I picked one square, counted 2 to the line, then 2 past it. Theo\'s partner wasn\'t there.'),
  ('hazel', 'Hazel: fold and look', 'I folded the paper on the line. Lots of squares landed on empty paper.')])

GUIDED = act('mk-guided', '#2DB87A', '📍', 'Your Turn', 'Finish three figures',
  '<p style="font-weight:700;">Shade the open side of each figure so it is symmetrical. Fold on the dashed line to check, then press Check.</p>'
  + tip('felix', 'Touch a square, count to the line, then count the same number past it.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">🪞 Abu\'l-Wafa\'s Partner Rule</div>'
  '<p style="font-weight:700;margin:4px 0;">To finish a symmetrical figure, give every shaded square a <b>partner</b>: on the other side of the line of symmetry, the same distance from the line. The finished half is a <b>mirror image</b> of the first half.</p>'
  '<ul style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li>A line that goes up and down: the partner is in the same row, the same number of squares from the line.</li>'
  '<li>A line that goes across: the partner is in the same column, the same number of rows from the line.</li>'
  '<li>A slanted line: fold the paper. Each square lands on its partner.</li>'
  '<li>Count from the line, never from the edge of the paper. The line may not be in the middle.</li></ul>'
  '<div class="cw-aside"><b>Watch out.</b> A copy slid over is not a mirror image. Near squares must stay near the line and far squares far. '
  'The same number of squares on both sides is not enough: fold to check.</div>'
  + tip('wafa', 'The carvers finish a panel from its line outward, one partner at a time.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: The Garden Gate</div>'
  '<div class="activity-sub">Already finished for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. How was each partner found?</p>'
  '<div style="display:flex;gap:18px;justify-content:center;flex-wrap:wrap;text-align:center;font-weight:800;">'
  '<div>' + u16.svg_grid(8, 6, ('v', 4), GATE, 'The garden gate, half done: squares on the left of the dashed line', cs=18) + '<br>Before</div>'
  '<div>' + u16.svg_grid(8, 6, ('v', 4), GATE, 'The garden gate, finished: every square has a partner on the right', cs=18, done=GATE2) + '<br>After</div></div>'
  '<table class="cw-table" style="width:100%;border-collapse:collapse;font-weight:800;text-align:center;margin-top:10px;">'
  '<tr style="background:#EEF4FA;"><th style="padding:6px;">Row</th><th>Left of the line</th><th>Its partner, right of the line</th></tr>'
  '<tr><td style="padding:6px;">2</td><td>1 square away</td><td>1 square away</td></tr>'
  '<tr><td style="padding:6px;">3</td><td>1 and 2 squares away</td><td>1 and 2 squares away</td></tr>'
  '<tr><td style="padding:6px;">4</td><td>3 squares away</td><td>3 squares away</td></tr>'
  '<tr><td style="padding:6px;">5</td><td>1 and 4 squares away</td><td>1 and 4 squares away</td></tr></table>'
  '<p style="font-weight:700;margin:8px 0 0;">Fold check: every square lands on its partner. ✓</p></div></div>')

TABLE = act('mk-table', '#3A6B9A', '🚩', 'Finish the Town\'s Patterns', 'Job 2 · Three patterns',
  job('Three patterns for the town are half done: a fish sign, a window and a tile with a slanted line. <strong>Finish each one so it is symmetrical, and fold to check.</strong>',
      ['Find the dashed line. Does it go up and down, across, or on a slant?',
       'Shade each square\'s partner, counting from the line.',
       'Fold on the line to check, then press Check.'])
  + tip('hazel', 'For the slanted line, fold first. Then shade where the squares land.')
  + model('table'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('To finish a symmetrical figure, give every shaded square a partner on the other side of the line, the same distance '
       'from the line. Count from the line, not from the edge. Then fold on the line to check that every square lands on its partner.')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p><div style="text-align:center">'
  + u16.svg_grid(8, 6, ('v', 4), GATE, 'The garden gate, finished on both sides of the dashed line', cs=14, done=GATE2) + '</div>'
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Leo\'s Note: "From the Edges"', 'Job 3 · Find and fix the mistake',
  job('Leo finished the library\'s banner. He wrote: <strong>"I counted from the edges. Each square is as far from the right edge as its partner is from the left edge."</strong> '
      '<strong>Fold to check Leo\'s work, fix the banner, and say what Leo got wrong.</strong>',
      ['Fold on the dashed line. Do Leo\'s squares land on their partners?',
       'Erase the wrong squares and shade the right ones, counting from the line.',
       'Press Check, then write what Leo got wrong.'])
  + tip('atlas', 'Look where the line is. Is it in the middle of the paper?')
  + model('fix')
  + jbox('fix', '✏️ What did Leo get wrong? How do you fix it?', 'Lesson - Leo\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study the garden gate, then finish three patterns', STUDY + TABLE)
  + U.station(3, 'On your own', 'Fix Leo\'s note, then the big idea', win('proof', 'A window into a craftsmen\'s workshop in Baghdad') + FIX + ONEPIC)
  + U.nextbtn('Three model town jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('wafa', 'Count from the line each time.')
  + problem(1, 'A line of symmetry goes up and down. A shaded square is in row 2, 3 squares to the left of the line. Where is its partner?',
      part('Problem 1 (a)', '(a) Squares to the right of the line: ' + box('1a', 'Problem 1 a, squares to the right of the line'))
      + part('Problem 1 (b)', '(b) Row: ' + box('1b', 'Problem 1 b, the row of the partner')))
  + problem(2, 'One half of a symmetrical figure has 9 shaded squares, and none of them sit on the line. How many shaded squares does the whole figure have?',
      part('Problem 2 (a)', '(a) Shaded squares in all: ' + box('2a', 'Problem 2 a, shaded squares in the whole figure')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: The Clock Tower Window', 'Answer the Essential Question',
      job('The clock tower\'s window is half done, and its line goes across. <strong>Finish it so it is symmetrical, fold to check, and explain</strong> how you finish the other half of a symmetrical figure.',
          ['Find each shaded square\'s partner below the line, counting rows from the line.',
           'Fold on the line to check, then press Check.',
           'Write your proof: how you found each partner, and how the fold showed you were right.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: how do you finish the other half of a symmetrical figure'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window into a craftsmen\'s workshop in Baghdad')
  + U.howto('all three model town jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('That is the last lesson on lines and shapes. After the Unit 16 review comes <strong>Unit 17: Cuboids</strong>: '
                 'boxes, their faces and edges, and the flat nets that fold up into them.', sub='Coming up in Unit 17')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

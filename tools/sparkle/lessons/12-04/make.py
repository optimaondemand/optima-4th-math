# Lesson 4.12.04 · Hundredths, Part 2 · the classical-guide layer (Simon Stevin, Leiden water-works, ~1585)
# Every digit has its own value; wholes and hundredths in one number; one tenth more and one hundredth more, including
# the step that fills the board and rolls into a whole (MA.4.NSO.2.6, the gap the planning-table audit flagged).
# Centerpiece: OAOKit.hundredthsBoard in step mode. The IP wins — see notes.md.
# Run: python3 tools/sparkle/build_lesson.py 12-04
import u12

U = u12.start(globals(), dict(
  eq_title='What is each digit in a decimal worth?',
  eq_art=u12.svg_board(2, 8, 'Two whole boards and a third with eight squares shaded'),
  eq_note='A decimal can hold <strong>whole units</strong>, <strong>tenths</strong> and <strong>hundredths</strong> at once. '
          'Each digit counts a different sized piece, and ten of any piece make one of the next size up.',
  objectives=[('🔢', '<strong>Give each digit its value:</strong> wholes, tenths and hundredths.'),
              ('➕', '<strong>Add one tenth or one hundredth more</strong> and say the new number.'),
              ('🔁', '<strong>Count past a whole</strong>, when a hundred hundredths roll into one whole unit.')],
  facts=[('6 × 3', '18'), ('6 × 6', '36'), ('6 × 9', '54'), ('6 × 7', '42'), ('6 × 8', '48'),
         ('18 ÷ 6', '3'), ('36 ÷ 6', '6'), ('54 ÷ 6', '9'), ('30 ÷ 6', '5'), ('42 ÷ 6', '7')],
  facts_title='The Sixes',
  turnin=['I finished all three ledger jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I wrote each depth with its whole rods, its tenths and its hundredths.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: The Night Watch', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🌙</span><p>All night the watch writes the depth in the flood ledger, '
  'and the water creeps up <strong>one hundredth of a rod at a time</strong>. The last line reads <strong>3.98 rods</strong>. '
  '<strong>Add one hundredth, then another, then another. What does the ledger say each time?</strong></p></div>'
  + jbox('notice', '👀 What do you notice as the board fills? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('sim', 'Drag a square onto the board, then look at the board before you write. Something happens when the last square fills.')
  + model('think'), cls='bl-yellow')

MENTAL = ('<div class="activity bl-yellow" id="mk-mental" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#F2B705;color:#0E1C42;">🧠</div>'
  '<div><div class="activity-title">Mental Math</div><div class="activity-sub">One strategy, three quick problems</div></div></div><div class="activity-body">'
  + tip('felix', 'Ten of one place make one of the next place up. Watch what happens when a place is already full of nines.')
  + model('mental') + '</div></div>')

U.panel('warmup', U.FL + MENTAL + BOARD + win('watch', 'A window at the Leiden water-works') + THINK
  + U.nextbtn('Next: on the Lesson tab, you watch what each digit in a depth is worth, then take on the ledger jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('The ledger reads 3.99, and one more hundredth goes in', [
  ('atlas', 'Atlas: fill the board', 'The ninety-ninth square went in, then the hundredth. The board is full, so it is one whole rod.'),
  ('felix', 'Felix: trade up', 'A hundred hundredths make one whole. Three wholes and one more is four wholes: 4.'),
  ('hazel', 'Hazel: like whole numbers', 'It is the same as 399 and one more making 400. The full places roll over.'),
  ('cora', 'Cora: not 3.100', 'A place cannot hold a hundred. It fills up and passes one on, like ten ones making a ten.')])

GUIDED = act('mk-guided', '#2DB87A', '📈', 'Your Turn', 'A depth with whole rods and hundredths',
  '<p style="font-weight:700;">The morning depth is <strong>one whole rod and 52 hundredths</strong>. '
  '<strong>Shade the working board, then write the hundredths over a hundred and the whole depth as a decimal.</strong></p>'
  + tip('cora', 'The whole rod is already beside the board. You only shade the part that is left over.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 Simon Stevin\'s Rules for Reading Every Digit</div>'
  '<p>In a depth like <strong>7.25</strong>, every digit counts a different sized piece. What a digit is worth because of where it sits is called its <strong>place value</strong>.</p>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>Before the dot: whole units.</b> The 7 in 7.25 is seven whole rods.</li>'
  '<li><b>First place after the dot: tenths.</b> The 2 is two tenths, which is two whole columns of the board, 0.2.</li>'
  '<li><b>Second place after the dot: the hundredths place.</b> The 5 is five hundredths, five single squares, 0.05.</li>'
  '<li><b>One more of a place.</b> One hundredth more than 7.25 is 7.26. One tenth more is 7.35: the tenths digit goes up by one.</li>'
  '<li><b>When a place fills, it rolls over.</b> Ten hundredths make one tenth, and ten tenths make one whole. '
  'So one hundredth more than 3.99 is not 3.100 — it is 4.</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> Two wholes and six hundredths is <b>2.06</b>, not 2.6. '
  'A zero has to hold the tenths place, or the six slides in where the tenths belong.</div>'
  + tip('sim', 'Each place is ten times the one on its right. That is the whole plan of my little book.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: Seven Rods and a Little More</div>'
  '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. The ledger entry is <b>7.25 rods</b>, '
  'drawn as seven full boards and part of another. Read it two ways.</p>'
  + u12.svg_board(2, 25, 'Full boards and a working board with twenty-five squares shaded')
  + '<div class="we-two"><div class="we-way"><h5>Way 1: name each digit</h5><ol><li>The 7 is seven whole rods.</li>'
  '<li>The 2 is two tenths: two full columns, 0.2.</li><li>The 5 is five hundredths: five single squares, 0.05.</li></ol></div>'
  '<div class="we-way"><h5>Way 2: add the parts</h5><ol><li>7 + 0.2 + 0.05.</li>'
  '<li>The parts put back together make <b>7.25</b> rods.</li><li>The leftover part alone is ' + u12.frac(25, 100) + ' of a rod.</li></ol></div></div>'
  '<p style="margin:8px 0;font-weight:700;color:#3A4A6B;">Both ways: 7.25 rods. ✓ Wholes, then tenths, then hundredths.</p></div></div>')

READS = act('mk-reads', '#3A6B9A', '📖', 'Read the Flood Ledger', 'Job 2 · Two entries, every digit named',
  job('Two depths copied out of the flood ledger. Read each board, then write the hundredths over a hundred and the whole depth. '
      '<strong>Watch the tenths place in the first one.</strong>',
      ['Entry 1: whole rods, and a few single squares. Is there a full column anywhere?',
       'Entry 2: whole rods, full columns and squares left over.'])
  + tip('hazel', 'If there is no full column, there are no tenths, and a zero has to hold that place.')
  + model('reads'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('In a decimal, every digit counts a different sized piece. The digits before the dot count whole units; the first '
       'place after the dot counts tenths, which are whole columns of the board; the second place counts hundredths, '
       'which are single squares. So 7.25 is seven wholes, two tenths and five hundredths, and it can be taken apart as '
       '7 + 0.2 + 0.05. One hundredth more than 7.25 is 7.26, and one tenth more is 7.35. When a place fills up it rolls '
       'over to the next place up: one hundredth more than 3.99 is 4, not 3.100, because a hundred hundredths make one '
       'whole unit.')
PIC = ('<div class="cw-two" style="align-items:center;"><div style="text-align:center">'
  + u12.svg_board(2, 25, 'Full boards and a working board with twenty-five squares shaded')
  + '<p style="text-align:center;font-weight:800;">7.25 = 7 + 0.2 + 0.05</p></div>'
  '<div style="text-align:center">' + u12.svg_board(3, 0, 'Four full boards, the working board empty')
  + '<p style="text-align:center;font-weight:800;">3.99 + one hundredth = <b>4</b>, not 3.100</p></div></div>')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p>' + PIC
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Joost\'s Ledger Line: Two Point Six?', 'Job 3 · Find and fix the mistake',
  job('The watch called down <strong>"two whole rods and six hundredths"</strong>. Joost wrote <strong>"2.6 rods"</strong> in the ledger. '
      '<strong>What did he do wrong? What should the line say?</strong>',
      ['Look at the board: are there any full columns, that is, any tenths?',
       'Write the real depth: the hundredths over a hundred, and the decimal.',
       'Then write what Joost did wrong.'])
  + tip('felix', 'Ask what Joost\'s 6 is sitting in. The first place after the dot is tenths, not hundredths.')
  + model('fix')
  + jbox('fix', '✏️ What was Joost\'s mistake? How do you fix it?', 'Lesson - Joost\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study an entry, then read two more', STUDY + READS)
  + U.station(3, 'On your own', 'Fix the ledger line, then the big idea', win('line', 'A window at the Leiden water-works') + FIX + ONEPIC)
  + U.nextbtn('Three ledger jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('sim', 'Each time, ask: how many whole rods, how many full columns, how many single squares?')
  + problem(1, 'Read the ledger entry.',
      '<p>Four whole rods are full. On the working board, there is no full column — only three single squares.</p>'
      + u12.svg_board(3, 3, 'Four whole boards and a working board with three squares shaded')
      + part('Problem 1 (a)', '(a) The leftover part, squares over a hundred: ' + box('1a', 'Problem 1 a, over a hundred', '/ 100'))
      + part('Problem 1 (b)', '(b) The whole depth as a decimal: ' + box('1b', 'Problem 1 b, rods', 'rods')))
  + problem(2, 'Name the pieces.',
      '<p>This entry is one whole rod, two full columns and six single squares.</p>'
      + u12.svg_board(1, 26, 'One whole board and a working board with twenty-six squares shaded')
      + part('Problem 2 (a)', '(a) The whole depth as a decimal: ' + box('2a', 'Problem 2 a, rods', 'rods'))
      + part('Problem 2 (b)', '(b) One hundredth more than that depth is: ' + box('2b', 'Problem 2 b, rods', 'rods')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: Which Is Worth More, the 4 or the 7?', 'Answer the Essential Question',
      job('In the depth <strong>3.47 rods</strong>, Joost says the 7 must be worth more than the 4, because seven is bigger than four. '
          '<strong>Prove whether he is right,</strong> using the board.',
          ['Read the board: how many whole rods, and how many hundredths are left over?',
           'Find the 4 on the board. Find the 7. How big is each piece?',
           'Write your proof: what each digit is worth, and which is more.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: which digit is worth more in 3.47'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window at the Leiden water-works')
  + U.howto('all three ledger jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You gave every digit its own value and counted past a whole. Your <strong>Concept Check</strong> for '
                 'Unit 12 comes next, and after it you start turning decimals into fractions in simplest form.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
answer_boxes_save()

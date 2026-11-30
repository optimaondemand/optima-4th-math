# Lesson 4.12.05 · Expressing Decimals as a Fraction in Simplest Form · the classical-guide layer
# (Simon Stevin, Leiden water-works, ~1585). The carpenters' guild measures in halves, quarters and fifths; Stevin's
# ledger is in tenths and hundredths. Turn a decimal into a fraction, then cut the board into the biggest equal groups
# that still hold whole groups: that is simplest form. Centerpiece: OAOKit.hundredthsBoard in cut mode.
# Run: python3 tools/sparkle/build_lesson.py 12-05
import u12

U = u12.start(globals(), dict(
  eq_title='How do you tell a decimal as a fraction a carpenter can use?',
  eq_art=u12.svg_board(0, 45, 'A hundred-square board with forty-five squares shaded'),
  eq_note='A decimal is already a fraction: the squares over a hundred. To tell it in <strong>simplest form</strong>, '
          'cut the board into the <strong>biggest equal groups</strong> that still have whole groups shaded, then count '
          'the shaded groups and the groups in the whole.',
  objectives=[('✏️', '<strong>Write a decimal as a fraction</strong> over ten or over a hundred.'),
              ('✂️', '<strong>Cut into bigger equal groups</strong> to find the simplest form of that fraction.'),
              ('🪵', '<strong>Write a measure past one whole</strong> as a whole number and a fraction.')],
  facts=[('7 × 3', '21'), ('7 × 6', '42'), ('7 × 9', '63'), ('7 × 4', '28'), ('7 × 8', '56'),
         ('21 ÷ 7', '3'), ('42 ÷ 7', '6'), ('63 ÷ 7', '9'), ('35 ÷ 7', '5'), ('56 ÷ 7', '8')],
  facts_title='The Sevens',
  turnin=['I finished all three timber-yard jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I wrote each measure as a fraction in its simplest form.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: The Carpenter\'s Mark', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🪵</span><p>Stevin measures a beam for the new lock gate: '
  '<strong>0.45 of a rod</strong>. But the carpenters do not work in tenths and hundredths. They cut with halves, fifths '
  'and twentieths, and the master carpenter wants the length as a <strong>fraction</strong>. '
  '<strong>Shade 0.45 on the board, then cut it into equal groups the carpenter can use.</strong></p></div>'
  + jbox('notice', '👀 What do you notice when you cut the board? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('sim', 'Shade first. Then try a cut. If a cut slices through the shaded part, that group size will not do.')
  + model('think'), cls='bl-yellow')

MENTAL = ('<div class="activity bl-yellow" id="mk-mental" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#F2B705;color:#0E1C42;">🧠</div>'
  '<div><div class="activity-title">Mental Math</div><div class="activity-sub">One strategy, three quick problems</div></div></div><div class="activity-body">'
  + tip('felix', 'Divide by 5. If a number of squares splits into fives, the board can be cut into groups of five.')
  + model('mental') + '</div></div>')

U.panel('warmup', U.FL + MENTAL + BOARD + win('yard', 'A window at the Leiden water-works') + THINK
  + U.nextbtn('Next: on the Lesson tab, you watch how a decimal turns into a fraction in simplest form, then take on the timber-yard jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('The beam measures 0.45 of a rod', [
  ('atlas', 'Atlas: start with the squares', 'Forty-five squares out of a hundred. That is 45 over 100 straight away.'),
  ('felix', 'Felix: cut into fives', 'Five squares in a group. Nine groups are shaded out of twenty groups: 9 over 20.'),
  ('hazel', 'Hazel: divide top and bottom', 'Both 45 and 100 split into fives. 45 over 100 becomes 9 over 20.'),
  ('cora', 'Cora: why not halves', 'Half the board is fifty squares. Forty-five does not reach it, so halves are no use here.')])

GUIDED = act('mk-guided', '#2DB87A', '📈', 'Your Turn', 'A second beam for the same gate',
  '<p style="font-weight:700;">The next beam measures <strong>0.65 of a rod</strong>. '
  '<strong>Shade it, cut it into the biggest equal groups you can, and write the fraction in simplest form.</strong></p>'
  + tip('cora', 'Try the biggest groups first. If a cut slices the shaded part, try smaller groups.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 Simon Stevin\'s Rules for Telling a Decimal as a Fraction</div>'
  '<p>Every decimal is already a fraction. The places tell you the bottom number.</p>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>One place after the dot means tenths.</b> 0.9 is nine of the ten columns: ' + u12.frac(9, 10) + '.</li>'
  '<li><b>Two places means hundredths.</b> 0.45 is forty-five of the hundred squares: ' + u12.frac(45, 100) + '.</li>'
  '<li><b>Simplest form is the biggest equal groups.</b> Cut the board so that whole groups are shaded, then count '
  'the shaded groups (the <strong>numerator</strong>) over the groups in the whole board (the <strong>denominator</strong>). '
  'Groups of five turn ' + u12.frac(45, 100) + ' into ' + u12.frac(9, 20) + '. Nothing is added or taken away: the same squares are shaded.</li>'
  '<li><b>Past one whole,</b> write the whole units first and then the fraction, like 1 and ' + u12.frac(1, 5) + ' rods.</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> ' + u12.frac(30, 100) + ' is a true fraction, but it is not finished. '
  'Ten squares to a group makes ' + u12.frac(3, 10) + ', and that is the simplest form.</div>'
  + tip('sim', 'The carpenters never thanked me for hundredths. Tell a man his timber in the parts his saw can make.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: 0.15 of a Rod</div>'
  '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. A short peg measures 0.15 of a rod. '
  'It is told two ways. Read the one that makes more sense to you.</p>'
  + u12.svg_board(0, 15, 'A hundred-square board with fifteen squares shaded')
  + '<div class="we-two"><div class="we-way"><h5>Way 1: cut the board</h5><ol><li>Fifteen squares are shaded.</li>'
  '<li>Cut into groups of five: twenty groups on the board, three of them shaded.</li>'
  '<li>Three groups of the twenty: <b>' + u12.frac(3, 20) + '</b>.</li></ol></div>'
  '<div class="we-way"><h5>Way 2: start over a hundred</h5><ol><li>Two places after the dot, so ' + u12.frac(15, 100) + '.</li>'
  '<li>15 and 100 both split into fives: 15 is 3 fives, 100 is 20 fives.</li>'
  '<li><b>' + u12.frac(3, 20) + '</b>, the same fraction.</li></ol></div></div>'
  '<p style="margin:8px 0;font-weight:700;color:#3A4A6B;">Both ways: ' + u12.frac(3, 20) + ' of a rod. ✓ The same squares, counted in bigger groups.</p></div></div>')

READS = act('mk-reads', '#3A6B9A', '🪚', 'The Guild\'s Order', 'Job 2 · Two more lengths, in simplest form',
  job('Two more lengths for the guild. Shade each one, cut it into the biggest equal groups, and write the fraction. '
      '<strong>The second one runs past a whole rod.</strong>',
      ['Length 1: 0.95 of a rod. Which group size keeps whole groups shaded?',
       'Length 2: 1.2 rods. Count the whole rod first, then cut the part left over.'])
  + tip('hazel', 'If groups of ten slice the shaded part, try fives. If fives slice it, try smaller groups still.')
  + model('reads'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('Every decimal is already a fraction: one place after the dot is tenths and two places is hundredths, so 0.45 '
       'is 45 over 100. To tell it in simplest form, cut the board into the biggest equal groups that still have whole '
       'groups shaded, then count the shaded groups and the groups in the whole board. Groups of five turn 45 over 100 '
       'into 9 over 20. Nothing changes but the size of the groups: the same squares stay shaded. Past one whole, write '
       'the whole units and then the fraction, like 1 and 1 fifth rods.')
PIC = ('<div class="cw-two" style="align-items:center;"><div style="text-align:center">'
  + u12.svg_board(0, 45, 'A hundred-square board with forty-five squares shaded')
  + '<p style="text-align:center;font-weight:800;">0.45 = ' + u12.frac(45, 100) + ' = ' + u12.frac(9, 20) + '</p></div>'
  '<div style="text-align:center">' + u12.svg_board(0, 30, 'A hundred-square board with three full columns shaded')
  + '<p style="text-align:center;font-weight:800;">0.30 = ' + u12.frac(30, 100) + ' = ' + u12.frac(3, 10) + '</p></div></div>')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p>' + PIC
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Joost\'s Order Slip: Thirty Hundredths', 'Job 3 · Find and fix the mistake',
  job('A batten measures <strong>0.30 of a rod</strong>. Joost wrote <strong>' + u12.frac(30, 100) + '</strong> on the order slip and '
      'called it finished. The master carpenter sent it back. <strong>Why? What should the slip say?</strong>',
      ['Shade 0.30 on the board. Can the board be cut into bigger equal groups than hundredths?',
       'Write the fraction in simplest form: the shaded groups over the groups in the whole.',
       'Then write what Joost left undone.'])
  + tip('felix', 'Three whole columns are shaded. How many squares is one column? That is the group size to try.')
  + model('fix')
  + jbox('fix', '✏️ What did Joost leave undone? How do you finish it?', 'Lesson - Joost\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study a short peg, then fill the guild\'s order', STUDY + READS)
  + U.station(3, 'On your own', 'Finish the order slip, then the big idea', win('slip', 'A window at the Leiden water-works') + FIX + ONEPIC)
  + U.nextbtn('Three timber-yard jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('sim', 'Each time, ask: what are the biggest equal groups that keep whole groups shaded?')
  + problem(1, 'Tell this length as a fraction.',
      '<p>The board shows 0.55 of a rod. The cut lines show groups of five squares.</p>'
      + u12.svg_board(0, 55, 'A hundred-square board with fifty-five squares shaded')
      + part('Problem 1 (a)', '(a) The fraction over a hundred: ' + box('1a', 'Problem 1 a, over a hundred', '/ 100'))
      + part('Problem 1 (b)', '(b) In simplest form, with groups of five: ' + box('1b', 'Problem 1 b, simplest form', '(write it as a fraction)')))
  + problem(2, 'A length past one whole.',
      '<p>This beam measures 2.2 rods: two whole rods and two full columns of the next.</p>'
      + u12.svg_board(2, 20, 'Two whole boards and a working board with two full columns shaded')
      + part('Problem 2 (a)', '(a) The leftover part in simplest form: ' + box('2a', 'Problem 2 a, simplest form', '(write it as a fraction)'))
      + part('Problem 2 (b)', '(b) The whole measure, as a whole number and a fraction: ' + box('2b', 'Problem 2 b, whole and fraction', 'rods')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: Is 0.90 the Same as Nine Tenths?', 'Answer the Essential Question',
      job('Joost says 0.90 cannot be ' + u12.frac(9, 10) + ', because 0.90 has a nine and a zero in it and ' + u12.frac(9, 10) + ' has only a nine. '
          '<strong>Prove whether he is right,</strong> using the board.',
          ['Shade 0.90 on the board.',
           'Cut it into the biggest equal groups that keep whole groups shaded, and write the fraction.',
           'Write your proof: what you shaded, what you cut, and what the two names show.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: is 0.90 the same as nine tenths'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window at the Leiden water-works')
  + U.howto('all three timber-yard jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You told decimals as fractions in simplest form. Next, in <strong>Expressing Fractions as Decimals</strong>, '
                 'you go the other way: the guild\'s fractions become decimals for the ledger.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
answer_boxes_save()

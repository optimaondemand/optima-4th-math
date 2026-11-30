# Lesson 4.12.06 · Expressing Fractions as Decimals · the classical-guide layer (Simon Stevin, Leiden ~1585)
# The guild sends its fractions; the ledger needs decimals. Cut the board into the fraction's own groups, shade the
# numerator's groups, then read the board in tenths and hundredths. Centerpiece: OAOKit.hundredthsBoard in frac mode.
# Run: python3 tools/sparkle/build_lesson.py 12-06
import u12

U = u12.start(globals(), dict(
  eq_title='How do you put a fraction into a decimal ledger?',
  eq_art=u12.svg_board(0, 60, 'A hundred-square board with sixty squares shaded'),
  eq_note='Cut the whole into the fraction\'s own equal groups and shade the groups you have. Then read the same '
          'shaded part in <strong>columns and squares</strong>: columns are tenths, squares are hundredths.',
  objectives=[('✂️', '<strong>Cut the whole</strong> into the groups a fraction names, and shade its groups.'),
              ('✏️', '<strong>Read the same amount as a decimal</strong> in tenths and hundredths.'),
              ('🔁', '<strong>Rename a fraction</strong> with ten or a hundred underneath, then write the decimal.')],
  facts=[('8 × 3', '24'), ('8 × 6', '48'), ('8 × 9', '72'), ('8 × 4', '32'), ('8 × 7', '56'),
         ('24 ÷ 8', '3'), ('48 ÷ 8', '6'), ('72 ÷ 8', '9'), ('40 ÷ 8', '5'), ('56 ÷ 8', '7')],
  facts_title='The Eights',
  turnin=['I finished all three ledger jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I wrote each guild fraction as a decimal.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: The Guild\'s Slip', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">📜</span><p>The guild sends its own measurements back. '
  'The first reads <strong>' + u12.frac(3, 5) + ' of a rod</strong>. The ledger keeps no fifths: it keeps tenths and hundredths. '
  '<strong>Cut the board into fifths, shade three of them, and read the same amount as a decimal.</strong></p></div>'
  + jbox('notice', '👀 What do you notice when you shade three fifths? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('sim', 'Cut first, into as many groups as the bottom number says. Then shade as many groups as the top number says.')
  + model('think'), cls='bl-yellow')

MENTAL = ('<div class="activity bl-yellow" id="mk-mental" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#F2B705;color:#0E1C42;">🧠</div>'
  '<div><div class="activity-title">Mental Math</div><div class="activity-sub">One strategy, three quick problems</div></div></div><div class="activity-body">'
  + tip('felix', 'What do you multiply a number by to reach ten or a hundred? That is the number that renames a fraction.')
  + model('mental') + '</div></div>')

U.panel('warmup', U.FL + MENTAL + BOARD + win('guild', 'A window at the Leiden water-works') + THINK
  + U.nextbtn('Next: on the Lesson tab, you watch a fraction turn into a decimal, then take on the ledger jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('The guild\'s slip reads ' + u12.frac(3, 5) + ' of a rod', [
  ('atlas', 'Atlas: cut and count', 'Five groups, twenty squares each. Three groups shaded is sixty squares: 0.6.'),
  ('felix', 'Felix: count columns', 'Sixty squares is six whole columns, and a column is a tenth. Six tenths, 0.6.'),
  ('hazel', 'Hazel: rename the bottom', 'Five twos make ten. Three fifths is six tenths, and six tenths is 0.6.'),
  ('cora', 'Cora: not point three', 'The 3 counts fifths, not tenths. A fifth is twice as big as a tenth.')])

GUIDED = act('mk-guided', '#2DB87A', '📈', 'Your Turn', 'A guild slip in twentieths',
  '<p style="font-weight:700;">The next slip reads <strong>' + u12.frac(7, 20) + ' of a rod</strong>. '
  '<strong>Cut the board into twentieths, shade seven of them, and write the decimal.</strong></p>'
  + tip('cora', 'Twenty groups means five squares in each group. Seven groups is how many squares?')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 Simon Stevin\'s Rules for Writing a Fraction as a Decimal</div>'
  '<p>A fraction and a decimal can name the same shaded part. Here is how I move from one to the other.</p>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>Cut the whole into the bottom number of equal groups.</b> The bottom number is the <strong>denominator</strong>. For ' + u12.frac(3, 5) + ', cut the board into five groups.</li>'
  '<li><b>Shade the top number of groups.</b> The top number is the <strong>numerator</strong>. Three groups of twenty squares is sixty squares.</li>'
  '<li><b>Read it in columns and squares.</b> Six whole columns is six tenths: <strong>0.6</strong>. '
  'Single squares left over are hundredths.</li>'
  '<li><b>Or rename the fraction.</b> Five twos make ten, so ' + u12.frac(3, 5) + ' is ' + u12.frac(6, 10) + ', which is 0.6. '
  'Twenty fives make a hundred, so ' + u12.frac(7, 20) + ' is ' + u12.frac(35, 100) + ', which is 0.35.</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> ' + u12.frac(7, 20) + ' is <b>not</b> 0.7. The 7 counts twentieths, and a '
  'twentieth is much smaller than a tenth. Cut the board and you can see it.</div>'
  + tip('sim', 'The ledger will take any measure, as long as it is cut into tens.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: ' + u12.frac(11, 20) + ' of a Rod</div>'
  '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. A guild slip reads ' + u12.frac(11, 20) + ' of a rod. '
  'It is turned into a decimal two ways. Read the one that makes more sense to you.</p>'
  + u12.svg_board(0, 55, 'A hundred-square board with fifty-five squares shaded')
  + '<div class="we-two"><div class="we-way"><h5>Way 1: cut and shade</h5><ol><li>Twenty groups on the board, five squares in each.</li>'
  '<li>Shade eleven groups: 55 squares.</li><li>Five whole columns and five squares: five tenths and five hundredths, <b>0.55</b>.</li></ol></div>'
  '<div class="we-way"><h5>Way 2: rename the bottom</h5><ol><li>Twenty fives make a hundred.</li>'
  '<li>So multiply top and bottom by five: ' + u12.frac(11, 20) + ' becomes ' + u12.frac(55, 100) + '.</li>'
  '<li>Fifty-five hundredths is <b>0.55</b>.</li></ol></div></div>'
  '<p style="margin:8px 0;font-weight:700;color:#3A4A6B;">Both ways: 0.55 of a rod. ✓ The same shaded part, counted in tens.</p></div></div>')

READS = act('mk-reads', '#3A6B9A', '📖', 'Copy the Guild Slips', 'Job 2 · Two more fractions into the ledger',
  job('Two more slips from the guild. Cut the board into the groups each fraction names, shade them, and write the decimal. '
      '<strong>The second one runs past a whole rod.</strong>',
      ['Slip 1: ' + u12.frac(3, 50) + ' of a rod. Fifty groups means how many squares in a group?',
       'Slip 2: 1 and ' + u12.frac(3, 5) + ' rods. One whole rod, then the fraction.'])
  + tip('hazel', 'A tiny fraction can still have a decimal. Watch whether any full column is shaded.')
  + model('reads'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('A fraction and a decimal can name the same shaded part of one whole. To write a fraction as a decimal, cut the '
       'whole into the bottom number of equal groups, shade the top number of those groups, then read the same shaded '
       'part in columns and squares: whole columns are tenths and single squares are hundredths. Three fifths shades '
       'sixty squares, which is six whole columns, so it is 0.6. You can also rename the fraction with ten or a hundred '
       'underneath: five twos make ten, so 3 fifths is 6 tenths; twenty fives make a hundred, so 7 twentieths is 35 '
       'hundredths, which is 0.35.')
PIC = ('<div class="cw-two" style="align-items:center;"><div style="text-align:center">'
  + u12.svg_board(0, 60, 'A hundred-square board with six full columns shaded')
  + '<p style="text-align:center;font-weight:800;">' + u12.frac(3, 5) + ' = ' + u12.frac(6, 10) + ' = <b>0.6</b></p></div>'
  '<div style="text-align:center">' + u12.svg_board(0, 35, 'A hundred-square board with thirty-five squares shaded')
  + '<p style="text-align:center;font-weight:800;">' + u12.frac(7, 20) + ' = ' + u12.frac(35, 100) + ' = <b>0.35</b></p></div></div>')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p>' + PIC
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Joost\'s Ledger Copy: Nought Point Seven?', 'Job 3 · Find and fix the mistake',
  job('The guild slip read <strong>' + u12.frac(7, 20) + ' of a rod</strong>. Joost copied it into the ledger as '
      '<strong>0.7</strong>, because of the seven. <strong>What did he do wrong? What should the ledger say?</strong>',
      ['Cut the board into twentieths and shade seven groups.',
       'Write the squares over a hundred, and the decimal.',
       'Then write what Joost did wrong.'])
  + tip('felix', 'Shade 0.7 in your head: seven whole columns. Is seven twentieths that much?')
  + model('fix')
  + jbox('fix', '✏️ What was Joost\'s mistake? How do you fix it?', 'Lesson - Joost\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study a slip, then copy two more', STUDY + READS)
  + U.station(3, 'On your own', 'Fix the ledger copy, then the big idea', win('copy', 'A window at the Leiden water-works') + FIX + ONEPIC)
  + U.nextbtn('Three ledger jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('sim', 'Each time, ask: how many equal groups, how many shaded, and how many squares is that?')
  + problem(1, 'A guild slip in twentieths.',
      '<p>The slip reads ' + u12.frac(17, 20) + ' of a rod. The board is cut into twenty groups of five squares, with seventeen groups shaded.</p>'
      + u12.svg_board(0, 85, 'A hundred-square board with eighty-five squares shaded')
      + part('Problem 1 (a)', '(a) The squares shaded, over a hundred: ' + box('1a', 'Problem 1 a, over a hundred', '/ 100'))
      + part('Problem 1 (b)', '(b) The same amount as a decimal: ' + box('1b', 'Problem 1 b, of a rod')))
  + problem(2, 'A measure past one whole.',
      '<p>This slip reads 2 and ' + u12.frac(4, 5) + ' rods: two whole rods, and four of the five groups of the next one.</p>'
      + u12.svg_board(2, 80, 'Two whole boards and a working board with eight full columns shaded')
      + part('Problem 2 (a)', '(a) The leftover part as a decimal: ' + box('2a', 'Problem 2 a, of a rod'))
      + part('Problem 2 (b)', '(b) The whole measure as a decimal: ' + box('2b', 'Problem 2 b, rods', 'rods')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: Is ' + u12.frac(4, 5) + ' the Same as 0.8?', 'Answer the Essential Question',
      job('Joost says ' + u12.frac(4, 5) + ' cannot be 0.8, because there is no five anywhere in 0.8. '
          '<strong>Prove whether he is right,</strong> using the board.',
          ['Cut the board into fifths and shade four of them.',
           'Write the squares over a hundred, and the decimal.',
           'Write your proof: what you cut, what you shaded, and what the two names show.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: is four fifths the same as 0.8'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window at the Leiden water-works')
  + U.howto('all three ledger jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You turned the guild\'s fractions into decimals. Next, in <strong>Comparing and Ordering Decimals</strong>, '
                 'you line decimals up and say which is greater.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
answer_boxes_save()

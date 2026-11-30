# Lesson 4.12.03 · Hundredths, Part 1 · the classical-guide layer (Simon Stevin, Leiden water-works, ~1585)
# Cut one tenth into ten again: a hundredth. Write hundredths as a fraction over a hundred and as a decimal with two
# places, and see that ten hundredths fill one tenth. Centerpiece: OAOKit.hundredthsBoard (the rod stacked ten deep).
# The IP wins — see notes.md for the wall-off (Kai's 7 squares and the 0.3 = 0.30 pair belong to the IP).
# Run: python3 tools/sparkle/build_lesson.py 12-03
import u12

U = u12.start(globals(), dict(
  eq_title='What happens when one tenth is cut into ten?',
  eq_art=u12.svg_board(0, 0, 'One whole cut into a hundred equal squares', q=True),
  eq_note='One whole, cut into ten columns, and every column cut into ten again. Each small square is one '
          '<strong>hundredth</strong> of the whole. Count the squares, then write the amount as a '
          '<strong>fraction over a hundred</strong> and as a <strong>decimal</strong>.',
  objectives=[('✂️', '<strong>Cut one tenth into ten</strong> smaller parts and name one part a hundredth.'),
              ('✏️', '<strong>Write hundredths two ways:</strong> over a hundred, and as a decimal with two places.'),
              ('🔁', '<strong>See that ten hundredths fill one tenth</strong>, so a full column is one tenth.')],
  facts=[('4 × 3', '12'), ('4 × 6', '24'), ('4 × 9', '36'), ('4 × 7', '28'), ('4 × 8', '32'),
         ('16 ÷ 4', '4'), ('24 ÷ 4', '6'), ('36 ÷ 4', '9'), ('20 ÷ 4', '5'), ('28 ÷ 4', '7')],
  facts_title='The Fours',
  turnin=['I finished all three gate jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I wrote each amount over a hundred AND as a decimal with two places.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: The Gap in the Gate', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">💧</span><p>Water is slipping through a gap at the bottom of the sluice gate. '
  'The gap is far <strong>smaller than one tenth</strong> of a rod, so Stevin cuts each tenth into <strong>ten equal parts</strong>. '
  'On his board, one whole rod is now <strong>one hundred equal squares</strong>, and the gap covers <strong>26 of them</strong>. '
  '<strong>How wide is the gap? Write it as a fraction and as a decimal.</strong></p></div>'
  + jbox('notice', '👀 What do you notice about the board? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('sim', 'Shade the squares one at a time, or drag across them. Watch what happens when a whole column fills.')
  + model('think'), cls='bl-yellow')

MENTAL = ('<div class="activity bl-yellow" id="mk-mental" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#F2B705;color:#0E1C42;">🧠</div>'
  '<div><div class="activity-title">Mental Math</div><div class="activity-sub">One strategy, three quick problems</div></div></div><div class="activity-body">'
  + tip('felix', 'Make 100. A hundred squares fill the whole board, so count on from the squares you already have.')
  + model('mental') + '</div></div>')

U.panel('warmup', U.FL + MENTAL + BOARD + win('gate', 'A window at the Leiden water-works') + THINK
  + U.nextbtn('Next: on the Lesson tab, you watch how a hundredth is written, then take on the gate jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('The gap covers 26 of the hundred squares', [
  ('atlas', 'Atlas: count the squares', 'Twenty-six small squares are shaded. Each one is a hundredth, so that is 26 over 100.'),
  ('felix', 'Felix: write the decimal', 'Hundredths need two places after the dot. Twenty-six hundredths is 0.26.'),
  ('hazel', 'Hazel: columns first', 'Two whole columns are filled, and six squares more. Two tenths and six hundredths.'),
  ('cora', 'Cora: compare to a tenth', 'One column is one tenth. The gap fills two columns, so it is wider than one tenth.')])

GUIDED = act('mk-guided', '#2DB87A', '📈', 'Your Turn', 'A wider gap along the gate sill',
  '<p style="font-weight:700;">Further along the sill, the gap is wider: it covers <strong>52 of the hundred squares</strong>. '
  '<strong>Shade the board, then write the fraction over a hundred and the decimal.</strong></p>'
  + tip('cora', 'Fill the whole columns first and count them. Then the squares left over.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 Simon Stevin\'s Rules for Hundredths</div>'
  '<p>A <strong>hundredth</strong> is one part of a whole that has been cut into <strong>one hundred equal parts</strong>. '
  'It is what you get when one tenth is cut into ten again.</p>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>Count the small squares.</b> That is the fraction: the squares over a hundred, like ' + u12.frac(26, 100) + '.</li>'
  '<li><b>Hundredths need two places after the dot.</b> Twenty-six hundredths is <strong>0.26</strong>. The first place after the dot is the tenths place, and the second is the <strong>hundredths place</strong>.</li>'
  '<li><b>Ten hundredths fill one column,</b> and one column is one tenth. So two full columns is two tenths, written 0.20 — the same amount as 0.2.</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> Four shaded squares is <b>not</b> 0.4. Four squares is four hundredths, 0.04. '
  'Four tenths would be four whole columns, which is ten times as much.</div>'
  + tip('sim', 'Any whole can be cut into ten, and each tenth into ten again. The places keep going the same way.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: Six Columns and One Square</div>'
  '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. The wet mark on the gate covers six whole columns and one more square. '
  'It is written two ways. Read the one that makes more sense to you.</p>'
  + u12.svg_board(0, 61, 'A hundred-square board with sixty-one squares shaded')
  + '<div class="we-two"><div class="we-way"><h5>Way 1: count every square</h5><ol><li>Six full columns are ten squares each: 60 squares.</li>'
  '<li>One more square makes 61.</li><li>61 small squares out of a hundred: ' + u12.frac(61, 100) + ', written <b>0.61</b>.</li></ol></div>'
  '<div class="we-way"><h5>Way 2: columns, then squares</h5><ol><li>Six full columns is six tenths.</li>'
  '<li>One square left over is one hundredth.</li><li>Six tenths and one hundredth: <b>0.61</b>. The 6 is in the tenths place, the 1 in the hundredths place.</li></ol></div></div>'
  '<p style="margin:8px 0;font-weight:700;color:#3A4A6B;">Both ways: 0.61 of the gate. ✓ Tenths first after the dot, hundredths second.</p></div></div>')

READS = act('mk-reads', '#3A6B9A', '💧', 'Read the Gate Boards', 'Job 2 · Two more wet marks, two ways each',
  job('Two more marks measured on the gate. Read each board, then write the fraction over a hundred and the decimal. '
      '<strong>One is tiny; one fills whole columns and more.</strong>',
      ['Mark 1: a very small mark, not even one full column. Count the squares.',
       'Mark 2: count the full columns first, then the squares left over.'])
  + tip('hazel', 'A full column is ten squares. Counting the columns first saves you counting one square at a time.')
  + model('reads'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('A hundredth is one part of a whole that has been cut into one hundred equal parts, which is what happens when '
       'each tenth is cut into ten again. To read a board, count the small squares that are shaded and write them over '
       'a hundred; then write the same amount as a decimal with two places after the dot, because the second place is '
       'the hundredths place. Twenty-six squares is 26 over 100, which is 0.26. Ten hundredths fill one whole column, '
       'and one column is one tenth, so two full columns is 0.20, the same amount as 0.2.')
PIC = ('<div class="cw-two" style="align-items:center;"><div style="text-align:center">'
  + u12.svg_board(0, 26, 'A hundred-square board with twenty-six squares shaded')
  + '<p style="text-align:center;font-weight:800;">26 squares: ' + u12.frac(26, 100) + ' = <b>0.26</b></p></div>'
  '<div style="text-align:center">' + u12.svg_board(0, 20, 'A hundred-square board with two full columns shaded')
  + '<p style="text-align:center;font-weight:800;">2 full columns: ' + u12.frac(20, 100) + ' = <b>0.20</b> = 0.2</p></div></div>')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p>' + PIC
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Joost\'s Gate Note: Four Tenths?', 'Job 3 · Find and fix the mistake',
  job('Joost shaded <strong>four small squares</strong> on the board for a hairline gap and wrote <strong>"0.4 of a rod"</strong> in the gate book. '
      '<strong>What did he do wrong? What is the real width?</strong>',
      ['Look at the board: are four squares four columns, or four single squares?',
       'Write the real width: the squares over a hundred, and the decimal.',
       'Then write what Joost did wrong.'])
  + tip('felix', 'Count what 0.4 would look like on this board: four whole columns. Does that match four squares?')
  + model('fix')
  + jbox('fix', '✏️ What was Joost\'s mistake? How do you fix it?', 'Lesson - Joost\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study a board, then read two more', STUDY + READS)
  + U.station(3, 'On your own', 'Fix the gate book, then the big idea', win('note', 'A window at the Leiden water-works') + FIX + ONEPIC)
  + U.nextbtn('Three gate jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('sim', 'Each time, ask: how many full columns, and how many single squares?')
  + problem(1, 'Read the shaded board.',
      '<p>Each small square is one hundredth of the whole rod.</p>'
      + u12.svg_board(0, 28, 'A hundred-square board with twenty-eight squares shaded')
      + part('Problem 1 (a)', '(a) The fraction, squares over a hundred: ' + box('1a', 'Problem 1 a, over a hundred', '/ 100'))
      + part('Problem 1 (b)', '(b) The same amount as a decimal: ' + box('1b', 'Problem 1 b, of a rod')))
  + problem(2, 'Read a very small mark.',
      '<p>This mark does not even fill one column.</p>'
      + u12.svg_board(0, 6, 'A hundred-square board with six squares shaded')
      + part('Problem 2 (a)', '(a) The fraction, squares over a hundred: ' + box('2a', 'Problem 2 a, over a hundred', '/ 100'))
      + part('Problem 2 (b)', '(b) The same amount as a decimal: ' + box('2b', 'Problem 2 b, of a rod')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: Is 0.20 the Same as 0.2?', 'Answer the Essential Question',
      job('Joost says 0.20 must be bigger than 0.2, because it has more digits. '
          '<strong>Prove whether he is right,</strong> using the board.',
          ['Shade two whole columns on the board.',
           'Write what you shaded over a hundred, and as a decimal with two places.',
           'Write your proof: how many tenths is that, and what the two forms show.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: is 0.20 the same as 0.2'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window at the Leiden water-works')
  + U.howto('all three gate jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You cut a tenth into ten and wrote hundredths two ways. Next, in <strong>Hundredths, Part 2</strong>, '
                 'you give every digit in a decimal its own value and count past a whole one hundredth at a time.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
answer_boxes_save()

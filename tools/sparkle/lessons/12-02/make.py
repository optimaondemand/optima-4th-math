# Lesson 4.12.02 · Tenths, Part 2 · the classical-guide layer (Simon Stevin, Leiden water-works, ~1585)
# Ones and tenths in one number: read a measuring line that runs past the first whole, write the ones before the dot
# and the tenths after it, and read a count of tenths as wholes and tenths (26 tenths = 2.6).
# Tools: OAOKit.tenthsLine (new) + OAOKit.tenthsStrip. The IP wins — see notes.md for the wall-off.
# Run: python3 tools/sparkle/build_lesson.py 12-02
import u12

U = u12.start(globals(), dict(
  eq_title='How do you write ones and tenths as one number?',
  eq_art=u12.svg_line('2', '3', 6, 'A measuring line from 2 to 3 cut into ten equal steps, a mark six steps along'),
  eq_note='A measure can pass one whole and keep going. The <strong>whole units</strong> go before the dot and the '
          '<strong>tenths</strong> go after it. Count the wholes first, then the tenths.',
  objectives=[('📏', '<strong>Read a measuring line</strong> that runs past the first whole unit.'),
              ('✏️', '<strong>Write ones and tenths as one decimal</strong>, and as ones plus tenths.'),
              ('🔁', '<strong>Read a count of tenths</strong> as wholes and tenths: 26 tenths is 2 and 6 tenths.')],
  facts=[('3 × 4', '12'), ('3 × 7', '21'), ('3 × 9', '27'), ('3 × 6', '18'), ('3 × 8', '24'),
         ('12 ÷ 3', '4'), ('21 ÷ 3', '7'), ('27 ÷ 3', '9'), ('15 ÷ 3', '5'), ('24 ÷ 3', '8')],
  facts_title='The Threes',
  turnin=['I finished all three survey jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I wrote each measure as ones plus tenths AND as one decimal.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: The Stake on the Dike', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">📏</span><p>Stevin\'s measuring line runs along the top of the dike. '
  'The whole stretch between the <strong>2 mark</strong> and the <strong>3 mark</strong> is <strong>one rod</strong>, cut into <strong>ten equal steps</strong>. '
  'The survey stake stands at the <strong>sixth step</strong> past the 2 mark. <strong>How far along is the stake? Write it as one number.</strong></p></div>'
  + jbox('notice', '👀 What do you notice about the line and the stake? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('sim', 'The stake is past the 2 mark but not yet at 3. So the number starts with a 2. Now count the steps.')
  + model('think'), cls='bl-yellow')

MENTAL = ('<div class="activity bl-yellow" id="mk-mental" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#F2B705;color:#0E1C42;">🧠</div>'
  '<div><div class="activity-title">Mental Math</div><div class="activity-sub">One strategy, three quick problems</div></div></div><div class="activity-body">'
  + tip('felix', 'Ten tenths make one whole rod. So count by tens: 2 wholes is 10 and 10 more.') + model('mental') + '</div></div>')

U.panel('warmup', U.FL + MENTAL + BOARD + win('dike', 'A window at the Leiden water-works') + THINK
  + U.nextbtn('Next: on the Lesson tab, you watch how ones and tenths go together in one number, then take on the survey jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('The stake stands six steps past the 2 mark', [
  ('atlas', 'Atlas: name the parts', 'It is past 2 whole rods, and 6 steps more. Two ones and six tenths.'),
  ('felix', 'Felix: write the decimal', 'The whole rods go before the dot and the tenths after it. 2.6.'),
  ('hazel', 'Hazel: add the two pieces', 'Two rods is 2. Six steps is 0.6. Put them together: 2 + 0.6 = 2.6.'),
  ('cora', 'Cora: count every tenth', 'Each whole rod is ten tenths. Two rods is twenty tenths, and six more is 26 tenths.')])

GUIDED = act('mk-guided', '#2DB87A', '📈', 'Your Turn', 'A longer run of the line: six whole rods and two more steps',
  '<p style="font-weight:700;">The line is unrolled further down the dike. The stake is past <strong>six whole rods</strong> and <strong>two more steps</strong> '
  'of the next one. <strong>Write the whole rods, the tenths, and the decimal.</strong></p>'
  + tip('cora', 'Count the whole rods first. Then the extra steps. The dot goes between them.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 Simon Stevin\'s Rules for Ones and Tenths</div>'
  '<p>One number can hold <strong>whole units</strong> and <strong>tenths</strong> at the same time.</p>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>Count the whole units first.</b> They go <strong>before</strong> the dot. The dot itself is the <strong>decimal point</strong>.</li>'
  '<li><b>Count the tenths left over.</b> They go <strong>after</strong> the dot, in the tenths place.</li>'
  '<li><b>Ones plus tenths is the same number.</b> 2 + 0.6 is 2.6. Taking a number apart into its places like that is called '
  '<strong>expanded form</strong>, and you can put it back together again.</li>'
  '<li><b>A pile of tenths can pass ten.</b> Ten tenths make one whole, so 26 tenths is 2 wholes and 6 tenths: 2.6.</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> 3 ones and 8 tenths is <b>3.8</b>, not 3.08. The tenths place sits right after the dot, '
  'so nothing may stand between the dot and the tenths.</div>'
  + tip('sim', 'Whole units before the dot, tenths after it. That one rule holds for every measure I write.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: A Long Measure, Two Ways</div>'
  '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. The ditch measures twelve whole rods and six more steps. '
  'It is written two ways. Read the one that makes more sense to you.</p>'
  + u12.svg_strip(2, 6, 'Whole rods and six of ten parts shaded, standing for twelve rods and six tenths')
  + '<div class="we-two"><div class="we-way"><h5>Way 1: wholes, then tenths</h5><ol><li>Twelve whole rods are measured off.</li>'
  '<li>Six more steps of the next rod: six tenths.</li><li>Write the wholes, the dot, then the tenths: <b>12.6</b> rods.</li></ol></div>'
  '<div class="we-way"><h5>Way 2: count the tenths</h5><ol><li>Each whole rod is ten tenths.</li>'
  '<li>Twelve rods is 120 tenths, and 6 more is <b>126 tenths</b>.</li><li>126 tenths is 12 wholes and 6 tenths: <b>12.6</b> rods.</li></ol></div></div>'
  '<p style="margin:8px 0;font-weight:700;color:#3A4A6B;">Both ways: 12.6 rods. ✓ The whole rods before the dot, the tenths after it.</p></div></div>')

READS = act('mk-reads', '#3A6B9A', '📏', 'Read the Survey Line', 'Job 2 · Two more stakes, two ways each',
  job('Two more stakes along the dike. Read each one, then write the whole rods, the tenths and the decimal. '
      '<strong>One is on the line; one is on the rod strip.</strong>',
      ['Stake 1: on the measuring line, between the 8 mark and the 9 mark. Count the steps past 8.',
       'Stake 2: on the rod strip. Count the whole rods first, then the extra tenths.'])
  + tip('hazel', 'Both readings work the same way: whole units first, then the tenths that are left over.')
  + model('reads'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('One number can hold whole units and tenths together. Count the whole units and write them before the dot. '
       'Count the tenths that are left over and write them right after the dot, in the tenths place. Two whole rods '
       'and six tenths is 2.6, and you can take it apart again as 2 + 0.6. Because ten tenths make one whole, a count '
       'of tenths can be read the same way: 26 tenths is 2 wholes and 6 tenths, which is 2.6.')
PIC = ('<div class="cw-two" style="align-items:center;"><div style="text-align:center">'
  + u12.svg_line('2', '3', 6, 'A measuring line from 2 to 3, a mark six steps along')
  + '<p style="text-align:center;font-weight:800;">6 steps past 2: <b>2 + 0.6 = 2.6</b></p></div>'
  '<div style="text-align:center">' + u12.svg_strip(2, 6, 'Two whole rods and six of ten parts shaded')
  + '<p style="text-align:center;font-weight:800;">2 wholes and 6 tenths = <b>26 tenths</b> = 2.6</p></div></div>')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p>' + PIC
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Joost\'s Survey Slip: 3.08 Rods?', 'Job 3 · Find and fix the mistake',
  job('Joost measured <strong>3 whole rods and 8 tenths</strong> and wrote <strong>"3.08 rods"</strong> on the survey slip. '
      '<strong>What did he do wrong? What should the slip say?</strong>',
      ['Look at the strip: how many whole rods, and how many tenths?',
       'Write the real measure: the whole rods, the tenths, and the decimal.',
       'Then write what Joost did wrong.'])
  + tip('felix', 'Ask where the tenths place is. It is the very first place after the dot. Nothing stands in front of it.')
  + model('fix')
  + jbox('fix', '✏️ What was Joost\'s mistake? How do you fix it?', 'Lesson - Joost\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study a long measure, then read two stakes', STUDY + READS)
  + U.station(3, 'On your own', 'Fix the survey slip, then the big idea', win('slip', 'A window at the Leiden water-works') + FIX + ONEPIC)
  + U.nextbtn('Three survey jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('sim', 'Each time, ask: how many whole units, and how many tenths left over?')
  + problem(1, 'Read the stake on the line.',
      '<p>The whole stretch from the 2 mark to the 3 mark is one rod, cut into ten equal steps. The stake is at the second step.</p>'
      + u12.svg_line('2', '3', 2, 'A measuring line from 2 to 3, a mark two steps along')
      + part('Problem 1 (a)', '(a) Ones plus tenths: 2 + ' + box('1a', 'Problem 1 a, tenths as a decimal') + ' ')
      + part('Problem 1 (b)', '(b) The whole measure as one decimal: ' + box('1b', 'Problem 1 b, rods', 'rods')))
  + problem(2, 'Read the rod strip.',
      '<p>Six whole rods are measured off, and eight more steps of the next one.</p>'
      + u12.svg_strip(2, 8, 'Whole rods and eight of ten parts shaded, standing for six rods and eight tenths')
      + part('Problem 2 (a)', '(a) The leftover steps as a fraction over ten: ' + box('2a', 'Problem 2 a, over ten', '/ 10'))
      + part('Problem 2 (b)', '(b) The whole measure as one decimal: ' + box('2b', 'Problem 2 b, rods', 'rods')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: Is 53 Tenths the Same as 5.3?', 'Answer the Essential Question',
      job('Joost says a pile of <strong>53 tenths</strong> and the measure <strong>5.3 rods</strong> are two different amounts. '
          '<strong>Prove whether he is right,</strong> using the rod strip.',
          ['Read the strip: how many whole rods, and how many tenths left over?',
           'Work out how many tenths that is altogether. Each whole rod is ten tenths.',
           'Write your proof: both forms, and what they show.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: is 53 tenths the same as 5.3'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window at the Leiden water-works')
  + U.howto('all three survey jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You wrote whole units and tenths as one number. Next, in <strong>Hundredths, Part 1</strong>, one tenth is '
                 'cut into ten smaller parts again, and you meet a new place after the tenths.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
answer_boxes_save()

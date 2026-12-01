# Lesson 4.14.03 · Multiplying Decimals by a Whole Number, Part 2 · the classical-guide layer (Simon Stevin, pictured at the mint)
# Groups with ones, tenths and hundredths: estimate, hundredths first, trade into tenths, tenths, trade into ones, then the
# ones. Check by breaking the number apart. Zeros at the very end can go: 7.10 = 7.1, 3.00 = 3.
# Centerpiece: the Group Builder (three places) linked to the × column. Page thread: the bake sale (honey, ribbon, jam).
# The IP wins — see notes.md for the wall-off. Run: python3 tools/sparkle/build_lesson.py 14-03
import u14

U = u14.start(globals(), dict(
  eq_title='What changes when the groups have hundredths too?',
  eq_art=u14.svg_plates(3, '1.58', '3 plates, each with 1 whole, 5 tenths and 8 hundredths', q=True),
  eq_note='One jar of honey weighs <strong>1.58 kg</strong>: 1 whole, 5 tenths and 8 hundredths. Three jars make '
          '<strong>3 groups of 1.58</strong>. Now there are three places to multiply, and two places that can trade.',
  objectives=[('🔢', '<strong>Estimate first</strong>, so you know about how big the product is.'),
              ('🔁', '<strong>Hundredths first, then tenths, then ones</strong>: trade each time you get ten or more, and write the little number.'),
              ('🧩', '<strong>Check another way</strong>: break the number into ones, tenths and hundredths, multiply each, then add.')],
  facts=[('3 × 6', '18'), ('4 × 8', '32'), ('7 × 6', '42'), ('9 × 4', '36'), ('8 × 6', '48'),
         ('24 hundredths = 2 tenths and ? hundredths', '4'), ('11 tenths = 1 one and ? tenth', '1'), ('3 × 0.7', '2.1'),
         ('6 × 0.04', '0.24'), ('8 × 0.06', '0.48')],
  facts_title='Times Facts, Tenths and Hundredths',
  turnin=['I finished all three bake sale jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I estimated first, worked hundredths, then tenths, then ones, and wrote a little number every time I traded.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: Three Jars of Honey', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🍯</span><p>The bake sale has a honey table. '
  'One jar of honey weighs <strong>1.58 kg</strong>. Hazel sets out <strong>3 jars</strong>. '
  '<strong>How much do the three jars weigh?</strong></p></div>'
  '<p class="cw-aside">Each jar is 1 whole kilogram (the long rod), 5 tenths (sky-blue pieces) and 8 hundredths (small squares).</p>'
  + jbox('notice', '👀 What do you notice about the jars? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('sim', 'Build one jar on plate 1. Copy it, put every plate on the mat, and trade the smallest pieces first.')
  + model('think'), cls='bl-yellow')

MENTAL = ('<div class="activity bl-yellow" id="mk-mental" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#F2B705;color:#0E1C42;">🧠</div>'
  '<div><div class="activity-title">Mental Math</div><div class="activity-sub">One strategy, three quick problems</div></div></div><div class="activity-body">'
  + tip('atlas', 'Break the number into hundreds, tens and ones. Multiply each part, then add.')
  + model('mental') + '</div></div>')

U.panel('warmup', U.FL + MENTAL + BOARD + win('coins', 'A window into the mint') + THINK
  + U.nextbtn('Next: on the Lesson tab, you watch how hundredths are multiplied, then take on the bake sale jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('3 jars of 1.58 kg of honey', [
  ('cora', 'Cora: about how much?', '1.58 is between 1 and 2, so 3 jars are between 3 kg and 6 kg. 1.58 is a little past halfway, so the answer is a little past halfway too: a bit more than 4.5 kg.'),
  ('felix', 'Felix: smallest place first', '3 × 8 hundredths = 24 hundredths: 2 tenths and 4 hundredths. 3 × 5 tenths = 15 tenths, plus 2 = 17 tenths: 1 whole and 7 tenths. 3 × 1 = 3, plus 1 = 4. So 4.74.'),
  ('atlas', 'Atlas: break it apart', '1.58 = 1 + 0.5 + 0.08. 3 × 1 = 3, 3 × 0.5 = 1.5, 3 × 0.08 = 0.24. Then 3 + 1.5 + 0.24 = 4.74.'),
  ('hazel', 'Hazel: two trades on the mat', 'The mat had 24 small squares and 15 tenths. Twenty squares became 2 tenths. Then the tenths made 17, and ten of them became one more rod.')])

GUIDED = act('mk-guided', '#2DB87A', '🛍️', 'Your Turn', 'Trail mix for the bake sale',
  '<p style="font-weight:700;">One bag of trail mix weighs <strong>1.26 kg</strong>. The class fills <strong>4 bags</strong>. '
  '<strong>Build the groups, then write the multiplication in columns.</strong></p>'
  + tip('cora', 'Two trades this time, so two little numbers: one above the tenths, one above the ones.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 Simon Stevin\'s Rules for Hundredths</div>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>Estimate first.</b> 3 × 1.58 is between 3 × 1 = 3 and 3 × 2 = 6.</li>'
  '<li><b>Hundredths first.</b> 3 × 8 hundredths = 24 hundredths. Write 4, and a little 2 above the tenths.</li>'
  '<li><b>Then tenths.</b> 3 × 5 tenths = 15 tenths, plus the little 2 = 17 tenths. Write 7, and a little 1 above the ones.</li>'
  '<li><b>Then ones.</b> 3 × 1 = 3, plus the little 1 = 4. The point goes right under the point: <b>4.74</b>.</li>'
  '<li><b>Zeros at the very end can go.</b> 7.10 = 7.1 and 3.00 = 3. A zero in the middle stays: 5.04 needs its 0.</li></ol>'
  '<p style="margin:4px 0;font-weight:700;">In columns the decimal goes on top: 1.58 × 3, which is the same as 3 × 1.58.</p>'
  '<div class="cw-aside"><b>Watch out.</b> 3 × 1.58 is <b>not</b> 3.1524. That writes 3, then 15, then 24, with no trading. '
  'Only one digit fits in each place. Your estimate says between 3 and 6.</div>'
  + tip('sim', 'Same rule as yesterday, one more place: multiply as whole numbers, 158 × 3 = 474, then mark hundredths: 4.74.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: Two Ways, and Zeros at the End</div>'
  '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here.</p>'
  '<div class="cw-two" style="align-items:flex-start;"><div>'
  '<p style="font-weight:800;margin:0 0 6px;">Break it apart: 4 cake boxes of 2.13 kg</p>'
  '<ol style="margin:0 0 0 18px;font-weight:800;line-height:1.6;">'
  '<li>2.13 = 2 + 0.1 + 0.03</li><li>4 × 2 = 8</li><li>4 × 0.1 = 0.4</li><li>4 × 0.03 = 0.12</li>'
  '<li>8 + 0.4 + 0.12 = <b>8.52 kg</b></li></ol></div>'
  '<div style="text-align:center">' + u14.svg_times('1.42', 5, '7.10', {1: '1', 2: '2'}, alt='1.42 times 5 in columns makes 7.10')
  + '<p style="font-weight:800;">5 bags of 1.42 kg: 10 hundredths, write 0 and a little 1. 20 tenths and 1 more is 21: write 1, a little 2. '
  '5 + 2 = 7. The product is 7.10, and the zero at the end can go: <b>7.1 kg</b>.</p></div></div>'
  '<p style="margin:8px 0;font-weight:700;color:#3A4A6B;">Check: 8.52 is between 4 × 2 = 8 and 4 × 3 = 12. 7.1 is between 5 and 10. ✓</p></div></div>')

TABLE = act('mk-table', '#3A6B9A', '🧾', 'The Honey Table', 'Job 2 · Two orders, written in columns',
  job('Two more orders for the honey table. Write each one in columns, the decimal on top. '
      '<strong>Then answer the question under them.</strong>',
      ['Order 1: 3 bottles of syrup, 2.47 L each. Hundredths, tenths, then ones.',
       'Order 2: 4 jars of jam, 0.75 kg each. Then drop the zeros at the end.'])
  + tip('hazel', 'Every time a place makes ten or more, a little number goes above the next place to the left.')
  + model('table'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('To multiply a number with hundredths by a whole number, estimate first. Multiply the hundredths, then the tenths, '
       'then the ones. Each time a place makes ten or more, trade: write one digit, and a little number above the next place '
       'to the left. Line up the point. Check by breaking the number into ones, tenths and hundredths. Zeros at the very end can go.')
PIC = ('<div class="cw-two" style="align-items:center;"><div style="text-align:center">'
  + u14.svg_plates(3, '1.58', '3 plates, each with 1 whole, 5 tenths and 8 hundredths')
  + '<p style="text-align:center;font-weight:800;">3 wholes, 15 tenths, 24 hundredths: trade twice</p></div>'
  '<div style="text-align:center">' + u14.svg_times('1.58', 3, '4.74', {1: '2', 2: '1'}, alt='1.58 times 3 in columns makes 4.74')
  + '<p style="text-align:center;font-weight:800;">Two trades, two little numbers</p></div></div>')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p>' + PIC
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Ana\'s Ribbon Card: 6.812 m?', 'Job 3 · Find and fix the mistake',
  job('Ana cut 2 pieces of ribbon, 3.46 m each. She wrote: <strong>"2 × 3.46 = 6.812 m. 2 × 3 = 6, 2 × 4 = 8 and 2 × 6 = 12."</strong> '
      '<strong>What went wrong? How much ribbon did she really use?</strong>',
      ['Estimate: between which two whole numbers?',
       'Build 2 plates with 3.46 on each, put them on the mat and trade.',
       'Write the real length, then write what Ana did wrong.'])
  + tip('felix', 'How many places come after the point in 3.46? How many did Ana write?')
  + model('fix')
  + jbox('fix', '✏️ What was Ana\'s mistake? How do you fix it?', 'Lesson - Ana\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study two ways, then the honey table', STUDY + TABLE)
  + U.station(3, 'On your own', 'Fix the ribbon card, then the big idea', win('proof', 'A window into the mint') + FIX + ONEPIC)
  + U.nextbtn('Three bake sale jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('sim', 'Each time: estimate, hundredths first, trade, tenths, trade, then the ones.')
  + problem(1, 'Estimate, then multiply.',
      u14.svg_times('2.36', 3, alt='2.36 times 3 in columns')
      + part('Problem 1 (a)', '(a) The estimate: between 3 × 2 = 6 and ' + box('1a', 'Problem 1 a, the upper estimate'))
      + part('Problem 1 (b)', '(b) The product: ' + box('1b', 'Problem 1 b, the product')))
  + problem(2, 'One gift ribbon is 2.35 m long. How many meters of ribbon do 4 gift ribbons use?',
      part('Problem 2 (a)', '(a) Ribbon in all, with no zero at the end: ' + box('2a', 'Problem 2 a, meters in all', 'm'))
      + part('Problem 2 (b)', '(b) The number sentence you used: ' + box('2b', 'Problem 2 b, the number sentence')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: What Changes With Hundredths?', 'Answer the Essential Question',
      job('Leo says 4 × 1.18 = 4.432, because 4 × 1 = 4, 4 × 1 = 4 and 4 × 8 = 32. <strong>Prove whether he is right,</strong> using the plates and an estimate.',
          ['Estimate: between which two whole numbers is 4 × 1.18?',
           'Build 4 plates with 1.18 on each, put them on the mat and trade.',
           'Write your proof: your estimate, what the mat shows, and why 32 hundredths can\'t stay in one place.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: what changes with hundredths'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window into the mint')
  + U.howto('all three bake sale jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You multiplied numbers with hundredths and traded twice. Next, in <strong>Dividing Tenths and Hundredths</strong>, '
                 'it flips around: you start with the total and share it into equal groups.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

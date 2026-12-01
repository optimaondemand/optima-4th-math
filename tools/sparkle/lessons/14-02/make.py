# Lesson 4.14.02 · Multiplying Decimals by a Whole Number, Part 1 · the classical-guide layer (Simon Stevin, pictured at the mint)
# Groups of ones and tenths: estimate, multiply the tenths, trade ten tenths for a whole (the little number), multiply the
# ones and add it. In columns the decimal sits on top and the point lines up. A final zero can go: 7.0 = 7.
# Centerpiece: the Group Builder linked to the × column (OAOKit.groupColumn). Page thread: the bake sale (apples, lemonade).
# The IP wins — see notes.md for the wall-off. Run: python3 tools/sparkle/build_lesson.py 14-02
import u14

U = u14.start(globals(), dict(
  eq_title='How do you multiply a number that has ones and tenths?',
  eq_art=u14.svg_plates(3, '1.8', '3 plates, each with 1 whole and 8 tenths', q=True),
  eq_note='One bag of apples weighs <strong>1.8 kg</strong>: one whole kilogram and 8 tenths. Three bags make '
          '<strong>3 groups of 1.8</strong>. The tenths add up fast. What happens when there are ten or more of them?',
  objectives=[('🔢', '<strong>Estimate first</strong>: the product sits between two whole-number products.'),
              ('🔁', '<strong>Multiply the tenths, trade</strong> ten tenths for one whole, then multiply the ones and add the whole you traded.'),
              ('📝', '<strong>Write it in columns</strong>: the decimal on top, the point lined up. A zero at the very end can go: 7.0 = 7.')],
  facts=[('3 × 8', '24'), ('4 × 7', '28'), ('6 × 5', '30'), ('9 × 3', '27'), ('8 × 4', '32'),
         ('24 tenths = 2 ones and ? tenths', '4'), ('32 tenths = ? ones and 2 tenths', '3'), ('30 tenths = ? ones', '3'),
         ('2 × 0.9', '1.8'), ('3 × 0.6', '1.8')],
  facts_title='Times Facts and Tenths',
  turnin=['I finished all three bake sale jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I estimated first, multiplied the tenths before the ones, and wrote the little number when I traded.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: Three Bags of Apples', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🍎</span><p>The bake sale needs apples for pies. '
  'One bag of apples weighs <strong>1.8 kg</strong>. Leo carries in <strong>3 bags</strong>. '
  '<strong>How much do the apples weigh in all?</strong></p></div>'
  '<p class="cw-aside">Each bag is one whole kilogram (the long rod) and 8 tenths of a kilogram (8 sky-blue pieces).</p>'
  + jbox('notice', '👀 What do you notice about the bags? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('sim', 'Build one bag on plate 1. Copy it. Then put every plate on the mat and trade.')
  + model('think'), cls='bl-yellow')

MENTAL = ('<div class="activity bl-yellow" id="mk-mental" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#F2B705;color:#0E1C42;">🧠</div>'
  '<div><div class="activity-title">Mental Math</div><div class="activity-sub">One strategy, three quick problems</div></div></div><div class="activity-body">'
  + tip('atlas', 'Tens times the number, ones times the number, then add.')
  + model('mental') + '</div></div>')

U.panel('warmup', U.FL + MENTAL + BOARD + win('bars', 'A window into the mint') + THINK
  + U.nextbtn('Next: on the Lesson tab, you watch how ones and tenths are multiplied, then take on the bake sale jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('3 bags of 1.8 kg of apples', [
  ('cora', 'Cora: estimate first', '1.8 is between 1 and 2. 3 × 1 = 3 and 3 × 2 = 6, so the apples weigh between 3 kg and 6 kg, close to 6.'),
  ('felix', 'Felix: tenths first, then trade', '3 groups of 8 tenths is 24 tenths. That is 2 wholes and 4 tenths. Then 3 wholes, and the 2 I traded: 5 wholes and 4 tenths.'),
  ('atlas', 'Atlas: all in tenths', '1.8 is 18 tenths. 3 × 10 tenths = 30 tenths and 3 × 8 tenths = 24 tenths. 54 tenths in all, which is 5.4.'),
  ('hazel', 'Hazel: count the mat', 'Three rods and 24 sky-blue pieces. Two tens of pieces trade for two more rods. Five rods and 4 pieces left over.')])

GUIDED = act('mk-guided', '#2DB87A', '🍋', 'Your Turn', 'Lemonade for the bake sale',
  '<p style="font-weight:700;">One pitcher holds <strong>2.3 L</strong> of lemonade. The class fills <strong>4 pitchers</strong>. '
  '<strong>Build the groups, then write the multiplication in columns.</strong></p>'
  + tip('cora', 'Each time you trade ten tenths on the mat, a box opens above the ones. Write how many wholes you traded.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 Simon Stevin\'s Rules for Ones and Tenths</div>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>Estimate first.</b> 3 × 1.8 is between 3 × 1 = 3 and 3 × 2 = 6. Your answer must land in between.</li>'
  '<li><b>Tenths first.</b> 3 × 8 tenths = 24 tenths. Only one digit fits in the tenths place, so trade: 24 tenths = 2 wholes and 4 tenths. Write 4, and a little 2 above the ones.</li>'
  '<li><b>Then the ones.</b> 3 × 1 = 3, plus the little 2 = 5. Write the point right under the point: <b>5.4</b>.</li>'
  '<li><b>A zero at the very end can go.</b> 7.0 is 7 wholes and no tenths, so 7.0 = 7.</li></ol>'
  '<p style="margin:4px 0;font-weight:700;">In columns, the decimal goes on top and the whole number below: 1.8 × 3. It is the same as 3 × 1.8, 3 groups of 1.8.</p>'
  '<div class="cw-aside"><b>Watch out.</b> 3 × 1.8 is <b>not</b> 3.24. That puts 24 tenths in one place. Only one digit fits: trade first. '
  'Your estimate says between 3 and 6, and 3.24 is far from 6.</div>'
  + tip('sim', 'Multiply as with whole numbers, 18 × 3 = 54. Then the mark says tenths: 5.4.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: Five Trays of Cupcakes</div>'
  '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. One tray of cupcakes weighs 1.4 kg. Mia brings 5 trays. How much do they weigh?</p>'
  '<div class="cw-two" style="align-items:flex-start;"><div style="text-align:center">'
  + u14.svg_times('1.4', 5, '7.0', {1: '2'}, alt='1.4 times 5 in columns makes 7.0')
  + '</div><div><ol style="margin:0 0 0 18px;font-weight:800;line-height:1.6;">'
  '<li>Estimate: between 5 × 1 = 5 and 5 × 2 = 10.</li>'
  '<li>Tenths: 5 × 4 tenths = 20 tenths = 2 wholes and 0 tenths. Write 0, and a little 2 above the ones.</li>'
  '<li>Ones: 5 × 1 = 5, plus 2 = 7. The product is 7.0.</li>'
  '<li>A zero at the very end can go: <b>7.0 = 7</b>. The trays weigh <b>7 kg</b>.</li></ol></div></div>'
  '<p style="margin:8px 0;font-weight:700;color:#3A4A6B;">Check: 7 is between 5 and 10. ✓</p></div></div>')

TABLE = act('mk-table', '#3A6B9A', '🧾', 'The Weighing Table', 'Job 2 · Two orders, written in columns',
  job('Two more orders for the bake sale. Write each one in columns, the decimal on top. '
      '<strong>Then answer the questions under them.</strong>',
      ['Order 1: 3 bags of flour, 4.7 kg each. Tenths first, trade, then ones.',
       'Order 2: 6 jugs of milk, 2.5 L each. Then drop the zero at the end.'])
  + tip('hazel', 'When the ones make ten or more, the product gets a tens digit. That box is on the far left.')
  + model('table'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('To multiply a number with ones and tenths by a whole number, estimate first. Multiply the tenths, and trade ten '
       'tenths for one whole: write the tenths digit and a little number above the ones. Then multiply the ones and add '
       'the little number. In columns the decimal goes on top and the point stays lined up. A zero at the very end can go.')
PIC = ('<div class="cw-two" style="align-items:center;"><div style="text-align:center">'
  + u14.svg_plates(3, '1.8', '3 plates, each with 1 whole and 8 tenths')
  + '<p style="text-align:center;font-weight:800;">3 wholes and 24 tenths: trade 20 tenths for 2 wholes</p></div>'
  '<div style="text-align:center">' + u14.svg_times('1.8', 3, '5.4', {1: '2'}, alt='1.8 times 3 in columns makes 5.4')
  + '<p style="text-align:center;font-weight:800;">The little 2 is the 2 wholes you traded</p></div></div>')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p>' + PIC
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Ana\'s Price Card: 8.28 kg?', 'Job 3 · Find and fix the mistake',
  job('Ana weighed 4 pumpkin loaves, 2.7 kg each. She wrote: <strong>"4 × 2.7 = 8.28 kg. 4 × 2 = 8 and 4 × 7 = 28."</strong> '
      '<strong>What went wrong? How much do the loaves really weigh?</strong>',
      ['Estimate: between which two whole numbers?',
       'Build 4 plates with 2.7 on each, put them on the mat and trade.',
       'Write the real weight, then write what Ana did wrong.'])
  + tip('felix', 'Can 28 tenths fit in the tenths place? Only one digit fits there.')
  + model('fix')
  + jbox('fix', '✏️ What was Ana\'s mistake? How do you fix it?', 'Lesson - Ana\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study the cupcake trays, then the weighing table', STUDY + TABLE)
  + U.station(3, 'On your own', 'Fix the price card, then the big idea', win('proof', 'A window into the mint') + FIX + ONEPIC)
  + U.nextbtn('Three bake sale jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('sim', 'Each time: estimate, tenths first, trade, then the ones.')
  + problem(1, 'Estimate, then multiply.',
      u14.svg_times('2.8', 3, alt='2.8 times 3 in columns')
      + part('Problem 1 (a)', '(a) The estimate: between 3 × 2 and 3 × 3, so between 6 and ' + box('1a', 'Problem 1 a, the upper estimate'))
      + part('Problem 1 (b)', '(b) The product: ' + box('1b', 'Problem 1 b, the product')))
  + problem(2, 'One jug holds 1.5 L of iced tea. How many liters are in 6 jugs?',
      part('Problem 2 (a)', '(a) Iced tea in all, with no zero at the end: ' + box('2a', 'Problem 2 a, liters in all', 'L'))
      + part('Problem 2 (b)', '(b) The number sentence you used: ' + box('2b', 'Problem 2 b, the number sentence')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: How Do You Multiply Ones and Tenths?', 'Answer the Essential Question',
      job('Leo says 2 × 4.6 = 8.12, because 2 × 4 = 8 and 2 × 6 = 12. <strong>Prove whether he is right,</strong> using the plates and an estimate.',
          ['Estimate: between which two whole numbers is 2 × 4.6?',
           'Build 2 plates with 4.6 on each, put them on the mat and trade.',
           'Write your proof: your estimate, what the mat shows, and why 12 tenths can\'t stay in one place.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: how do you multiply ones and tenths'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window into the mint')
  + U.howto('all three bake sale jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You multiplied ones and tenths, and wrote it in columns. Next, in <strong>Multiplying Decimals by a Whole Number, Part 2</strong>, '
                 'each group has hundredths too: you start with the hundredths, trade into tenths, then trade into ones.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()
# the October Readiness Check (its card is gone) kept the Dimensions guide's 3 × 0.4 in its feedback strings: blank them
sub(r'"Check 3 × 0\.4\.[^"]*"', lambda mm: '""')
sub(r'"1\.4 has a 1 before the decimal point[^"]*"', lambda mm: '""')

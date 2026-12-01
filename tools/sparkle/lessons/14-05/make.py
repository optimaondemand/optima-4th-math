# Lesson 4.14.05 · Dividing Decimals by a Whole Number, Part 1 · the classical-guide layer (Simon Stevin, pictured at the mint)
# Ones and tenths shared: estimate, share the ones first, break the leftover ones into tenths, share the tenths, check by
# multiplying. Long division writes every step. If the ones can't go round, write 0 on top for the ones.
# Centerpiece: the Share Mat linked to the long division form (OAOKit.shareDiv). Page thread: the bake sale's leftovers.
# The IP wins — see notes.md for the wall-off. Run: python3 tools/sparkle/build_lesson.py 14-05
import u14

U = u14.start(globals(), dict(
  eq_title='What do you do with the ones that are left over?',
  eq_art=u14.svg_tray(5, 7, alt='A tray with 5 wholes and 7 tenths, to be shared into 3 bags'),
  eq_note='Share <strong>5.7 kg</strong> into <strong>3 bags</strong>: each bag gets 1 whole, and <strong>2 wholes are left over</strong>. '
          'You can\'t throw them away. What can you do with them so everything is shared?',
  objectives=[('🔢', '<strong>Estimate first</strong>: the answer sits between two whole numbers.'),
              ('🔁', '<strong>Share the ones, break the leftovers</strong> into tenths, then share the tenths.'),
              ('📝', '<strong>Write it as long division</strong>, with the point on top right above the point below. Check by multiplying.')],
  facts=[('17 ÷ 5 = 3 with ? left', '2'), ('22 ÷ 4 = 5 with ? left', '2'), ('20 ÷ 3 = 6 with ? left', '2'), ('2 ones = ? tenths', '20'),
         ('3 ones and 2 tenths = ? tenths', '32'), ('27 ÷ 3', '9'), ('32 ÷ 4', '8'), ('2 × 1.6', '3.2'), ('2 × 2.4', '4.8'), ('49 ÷ 7', '7')],
  facts_title='Facts with Leftovers',
  turnin=['I finished all three leftover jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I estimated first, shared the ones, broke the leftover ones into tenths, and checked by multiplying.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: The Last of the Apples', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🍎</span><p>The bake sale has leftovers. '
  'There is <strong>5.7 kg</strong> of apples left. Leo shares them equally into <strong>3 bags</strong>. '
  '<strong>How much goes in each bag?</strong></p></div>'
  '<p class="cw-aside">Five whole kilograms (the long rods) and 7 tenths (sky-blue pieces). Share the wholes first. What will you do with the ones that are left over?</p>'
  + jbox('notice', '👀 What do you notice? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('sim', 'Deal the wholes first. Then look at what is left on the mat.')
  + model('think'), cls='bl-yellow')

MENTAL = ('<div class="activity bl-yellow" id="mk-mental" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#F2B705;color:#0E1C42;">🧠</div>'
  '<div><div class="activity-title">Mental Math</div><div class="activity-sub">One strategy, three quick problems</div></div></div><div class="activity-body">'
  + tip('atlas', 'Split the number into two parts you can each divide, then add the answers.')
  + model('mental') + '</div></div>')

U.panel('warmup', U.FL + MENTAL + BOARD + win('ingot', 'A window into the mint') + THINK
  + U.nextbtn('Next: on the Lesson tab, you watch the leftovers get shared, then take on the leftover jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('5.7 kg of apples in 3 bags', [
  ('cora', 'Cora: estimate first', '3 × 1 = 3 and 3 × 2 = 6. 5.7 is between 3 and 6, so each bag gets between 1 kg and 2 kg.'),
  ('felix', 'Felix: ones first, then break', '5 ones ÷ 3 = 1 each, with 2 left. The 2 ones break into 20 tenths. With the 7 tenths, that is 27 tenths. 27 ÷ 3 = 9. So 1.9 kg.'),
  ('atlas', 'Atlas: all in tenths', '5.7 is 57 tenths. 57 = 30 + 27. 30 tenths ÷ 3 = 10 tenths and 27 tenths ÷ 3 = 9 tenths. 19 tenths, which is 1.9.'),
  ('hazel', 'Hazel: nothing gets thrown away', 'After each bag got a rod, two rods were left on the mat. I broke them into tenths and kept dealing. The mat ended empty.')])

GUIDED = act('mk-guided', '#2DB87A', '🥖', 'Your Turn', 'Bread dough in four bowls',
  '<p style="font-weight:700;">There is <strong>7.2 kg</strong> of bread dough left. Mia shares it equally into <strong>4 bowls</strong>. '
  '<strong>Share it on the mat, then write the same steps as long division.</strong></p>'
  + tip('cora', 'Each line of the long division is something you just did on the mat.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 Simon Stevin\'s Rules for Long Division</div>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>Estimate.</b> 5.7 ÷ 3 is between 1 and 2, because 3 × 1 = 3 and 3 × 2 = 6.</li>'
  '<li><b>Share the ones.</b> 5 ones shared by 3: 1 each. Write 1 on top, over the ones. 3 × 1 = 3 used, 2 left.</li>'
  '<li><b>Break the leftovers and bring down.</b> 2 ones are 20 tenths. Bring down the 7: 27 tenths.</li>'
  '<li><b>Share the tenths.</b> 27 ÷ 3 = 9. Write 9 over the tenths. The point on top goes right above the point below: <b>1.9</b>.</li>'
  '<li><b>Ones can\'t go round? Write 0 on top</b> for the ones, and break them all into tenths: 3.5 ÷ 5 = 0.7.</li>'
  '<li><b>Check by multiplying.</b> 3 × 1.9 = 5.7. ✓</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> 5.7 ÷ 3 is <b>not</b> 1.2 (5 ÷ 3 is 1, 7 ÷ 3 is 2). That forgets the 2 leftover ones. '
  'Check it: 3 × 1.2 = 3.6, not 5.7.</div>'
  + tip('sim', 'In my book you divide as with whole numbers, 57 ÷ 3 = 19, and the mark says tenths: 1.9.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: When the Ones Can\'t Go Round</div>'
  '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. Hazel shares 3.5 kg of oats into 5 jars. How much goes in each jar?</p>'
  '<div class="cw-two" style="align-items:flex-start;"><div style="text-align:center">'
  + u14.svg_longdiv('3.5', 5, alt='3.5 divided by 5 as long division: 0 on top for the ones, then 7')
  + '</div><div><ol style="margin:0 0 0 18px;font-weight:800;line-height:1.6;">'
  '<li>Estimate: less than 1, because 5 × 1 = 5 is more than 3.5.</li>'
  '<li>Ones: 3 ones can\'t go round 5 jars. Write <b>0</b> on top. 5 × 0 = 0 used, 3 left.</li>'
  '<li>Break the 3 ones into 30 tenths. Bring down the 5: 35 tenths.</li>'
  '<li>Tenths: 35 ÷ 5 = 7. Write 7 on top. 5 × 7 = 35 used, 0 left.</li>'
  '<li>Each jar gets <b>0.7 kg</b>. Check: 5 × 0.7 = 3.5. ✓</li></ol></div></div></div></div>')

TABLE = act('mk-table', '#3A6B9A', '🧾', 'The Leftover Table', 'Job 2 · Two shares, in long division',
  job('Two more leftovers to share. Write each one as long division. Drag each digit down when you bring it down. '
      '<strong>Check each one by multiplying.</strong>',
      ['Share 1: 9.6 kg of flour into 4 tubs.',
       'Share 2: 4.2 L of juice into 6 jugs. Can the ones go round?'])
  + tip('hazel', 'If the ones can\'t go round, the top digit over the ones is 0.')
  + model('table'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('To divide a number with ones and tenths, estimate first. Share the ones and write how many each group gets on top. '
       'Break the ones that are left over into tenths, bring down the tenths, and share them. If the ones can\'t go round, '
       'write 0 on top for the ones. The point on top goes right above the point below. Check by multiplying.')
PIC = ('<div class="cw-two" style="align-items:center;"><div style="text-align:center">'
  + u14.svg_plates(3, '1.9', '3 bags, each with 1 whole and 9 tenths', word='bag')
  + '<p style="text-align:center;font-weight:800;">5 wholes and 7 tenths, shared: 1.9 in each bag</p></div>'
  '<div style="text-align:center">' + u14.svg_longdiv('5.7', 3, alt='5.7 divided by 3 as long division makes 1.9')
  + '<p style="text-align:center;font-weight:800;">Every line is one thing you did on the mat</p></div></div>')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p>' + PIC
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Ana\'s Leftover Card: 2.1 kg?', 'Job 3 · Find and fix the mistake',
  job('Ana shares 8.4 kg of pretzels into 3 tins. She wrote: <strong>"8.4 ÷ 3 = 2.1. 8 ÷ 3 is 2, and 4 ÷ 3 is 1."</strong> '
      '<strong>What did she forget? How much really goes in each tin?</strong>',
      ['Share 8.4 on the mat into 3 tins.',
       'Write how much is in each tin, then check by multiplying.',
       'Then write what Ana forgot.'])
  + tip('felix', 'After each tin gets 2 wholes, how many wholes are still on the mat?')
  + model('fix')
  + jbox('fix', '✏️ What did Ana forget? How do you fix it?', 'Lesson - Ana\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study the oats, then the leftover table', STUDY + TABLE)
  + U.station(3, 'On your own', 'Fix the leftover card, then the big idea', win('proof', 'A window into the mint') + FIX + ONEPIC)
  + U.nextbtn('Three leftover jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('sim', 'Each time: estimate, share the ones, break the leftovers, share the tenths, check.')
  + problem(1, 'Divide. Then check by multiplying.',
      u14.svg_longdiv('6.3', 7, solved=False, alt='7 into 6.3, as long division')
      + part('Problem 1 (a)', '(a) The answer: ' + box('1a', 'Problem 1 a, the answer'))
      + part('Problem 1 (b)', '(b) Check: 7 × your answer = ' + box('1b', 'Problem 1 b, the check')))
  + problem(2, 'There is 9.8 m of streamer left. Kai cuts it into 7 equal pieces. How long is each piece?',
      part('Problem 2 (a)', '(a) Each piece: ' + box('2a', 'Problem 2 a, meters in each piece', 'm'))
      + part('Problem 2 (b)', '(b) The number sentence you used: ' + box('2b', 'Problem 2 b, the number sentence')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: What Do You Do With the Leftover Ones?', 'Answer the Essential Question',
      job('Leo says 6.4 ÷ 4 = 1.1, because 6 ÷ 4 is 1 and 4 ÷ 4 is 1. <strong>Prove whether he is right,</strong> using the mat and a check.',
          ['Share 6.4 on the mat into 4 bags.',
           'Write how much is in each bag, then check by multiplying.',
           'Write your proof: what happened to the leftover ones, and what Leo\'s check would show.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: what do you do with the leftover ones'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window into the mint')
  + U.howto('all three leftover jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You shared ones and tenths and wrote it as long division. Next, in <strong>Dividing Decimals by a Whole Number, Part 2</strong>, '
                 'the amounts have hundredths too: share the ones, break, share the tenths, break again, share the hundredths.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

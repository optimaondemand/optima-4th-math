# Lesson 4.14.06 · Dividing Decimals by a Whole Number, Part 2 · the classical-guide layer (Simon Stevin, pictured at the mint)
# Ones, tenths and hundredths shared: estimate, share the ones, break the leftovers into tenths, share the tenths, break
# again into hundredths, share the hundredths. Never stop with tenths left. A 0 on top when a place can't go round.
# Centerpiece: the Share Mat with three places linked to long division (OAOKit.shareDiv). Page thread: the bake sale's supplies.
# The IP wins — see notes.md for the wall-off. Run: python3 tools/sparkle/build_lesson.py 14-06
import u14

U = u14.start(globals(), dict(
  eq_title='What changes when there are hundredths to share?',
  eq_art=u14.svg_tray(6, 2, 4, alt='A tray with 6 wholes, 2 tenths and 4 hundredths, to be shared into 4 bags'),
  eq_note='Share <strong>6.24 kg</strong> into <strong>4 bags</strong>. After the wholes, some are left over. After the tenths, '
          'some are left over <strong>again</strong>. Is that where you stop?',
  objectives=[('🔢', '<strong>Estimate first</strong>: between which two whole numbers is the answer?'),
              ('🔁', '<strong>Share, break, share, break, share</strong>: ones, then tenths, then hundredths.'),
              ('📝', '<strong>Write it as long division</strong> to the hundredths, and check by multiplying.')],
  facts=[('3 tenths = ? hundredths', '30'), ('1 one = ? hundredths', '100'), ('2 tenths and 4 hundredths = ? hundredths', '24'),
         ('24 ÷ 4', '6'), ('36 ÷ 4', '9'), ('22 ÷ 4 = 5 with ? left', '2'), ('18 ÷ 2', '9'), ('2 × 0.7', '1.4'),
         ('3 × 0.08', '0.24'), ('49 ÷ 7', '7')],
  facts_title='Facts, Tenths and Hundredths',
  turnin=['I finished all three supply jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I shared every place down to the hundredths, broke every leftover, and checked by multiplying.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: Four Bags of Flour', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🌾</span><p>The bake sale is sharing its supplies. '
  'There is <strong>6.24 kg</strong> of flour left. Mia shares it equally into <strong>4 bags</strong>. '
  '<strong>How much goes in each bag?</strong></p></div>'
  '<p class="cw-aside">6 wholes (rods), 2 tenths (sky-blue pieces) and 4 hundredths (small squares). Share the biggest pieces first.</p>'
  + jbox('notice', '👀 What do you notice? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('sim', 'Share the wholes, then the tenths, then the hundredths. Break whatever can\'t go round.')
  + model('think'), cls='bl-yellow')

MENTAL = ('<div class="activity bl-yellow" id="mk-mental" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#F2B705;color:#0E1C42;">🧠</div>'
  '<div><div class="activity-title">Mental Math</div><div class="activity-sub">One strategy, three quick problems</div></div></div><div class="activity-body">'
  + tip('atlas', 'Split the big number into two parts you can each divide, then add.')
  + model('mental') + '</div></div>')

U.panel('warmup', U.FL + MENTAL + BOARD + win('fine', 'A window into the mint') + THINK
  + U.nextbtn('Next: on the Lesson tab, you watch all three places get shared, then take on the supply jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('6.24 kg of flour in 4 bags', [
  ('cora', 'Cora: about how much?', '4 × 1 = 4 and 4 × 2 = 8. 6.24 is between them, so each bag gets between 1 kg and 2 kg.'),
  ('felix', 'Felix: share, break, share', '6 ones ÷ 4: 1 each, 2 left. 2 ones and 2 tenths are 22 tenths: 5 each, 2 left. 2 tenths and 4 hundredths are 24 hundredths: 6 each. 1.56.'),
  ('atlas', 'Atlas: all in hundredths', '6.24 is 624 hundredths. 624 ÷ 4 = 156, so each bag gets 156 hundredths: 1.56.'),
  ('hazel', 'Hazel: two breaks on the mat', 'After the rods were dealt, 2 rods were left, so I broke them. After the tenths were dealt, 2 tenths were left, so I broke them too. The mat ended empty.')])

GUIDED = act('mk-guided', '#2DB87A', '🧂', 'Your Turn', 'Sugar in two tins',
  '<p style="font-weight:700;">There is <strong>7.38 kg</strong> of sugar left. Kai shares it equally into <strong>2 tins</strong>. '
  '<strong>Share it on the mat, then write the same steps as long division.</strong></p>'
  + tip('cora', 'Two breaks this time: a leftover whole, then a leftover tenth.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 Simon Stevin\'s Rules for Sharing Hundredths</div>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>Estimate.</b> 6.24 ÷ 4 is between 1 and 2.</li>'
  '<li><b>Ones.</b> 6 ones shared by 4: 1 each, 4 used, 2 left. Write 1 on top.</li>'
  '<li><b>Break and bring down. Tenths.</b> 2 ones and 2 tenths are 22 tenths: 5 each, 20 used, 2 left. Write 5 on top.</li>'
  '<li><b>Break and bring down again. Hundredths.</b> 2 tenths and 4 hundredths are 24 hundredths: 6 each, 0 left. Write 6 on top: <b>1.56</b>.</li>'
  '<li><b>A place can\'t go round? Write 0 on top</b> for that place, and break it all.</li>'
  '<li><b>Check by multiplying.</b> 4 × 1.56 = 6.24. ✓</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> Don\'t stop at 1.5 with 2 tenths and 4 hundredths still on the mat. '
  'Check it: 4 × 1.5 = 6, not 6.24. The leftover tenths break into hundredths, and the hundredths can be shared.</div>'
  + tip('sim', 'Every place breaks into ten of the next. Keep going until nothing is left.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: A 0 on Top, Then Two Shares</div>'
  '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. Hazel shares 2.16 kg of raisins into 4 boxes. How much goes in each box?</p>'
  '<div class="cw-two" style="align-items:flex-start;"><div style="text-align:center">'
  + u14.svg_longdiv('2.16', 4, alt='2.16 divided by 4 as long division: 0 on top for the ones, then 5, then 4')
  + '</div><div><ol style="margin:0 0 0 18px;font-weight:800;line-height:1.6;">'
  '<li>Estimate: less than 1, because 4 × 1 = 4 is more than 2.16.</li>'
  '<li>Ones: 2 ones can\'t go round 4 boxes. Write <b>0</b> on top. 0 used, 2 left.</li>'
  '<li>Break: 2 ones and 1 tenth are 21 tenths. 5 each, 20 used, 1 left. Write 5.</li>'
  '<li>Break again: 1 tenth and 6 hundredths are 16 hundredths. 4 each, 0 left. Write 4.</li>'
  '<li>Each box gets <b>0.54 kg</b>. Check: 4 × 0.54 = 2.16. ✓</li></ol></div></div></div></div>')

TABLE = act('mk-table', '#3A6B9A', '🧾', 'The Supply Table', 'Job 2 · Two shares, in long division',
  job('Two more supplies to share. Write each one as long division, all the way to the hundredths. '
      '<strong>Check each one by multiplying.</strong>',
      ['Share 1: 9.12 L of milk into 4 jugs.',
       'Share 2: 3.15 kg of nuts into 5 bags. Can the ones go round?'])
  + tip('hazel', 'If something is left after the tenths, break it and bring down the hundredths. Never stop with something left.')
  + model('table'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('To divide a number with hundredths, estimate first, then share one place at a time: ones, tenths, hundredths. '
       'Whatever is left after a place breaks into ten of the next place and is brought down with it. If a place can\'t go '
       'round, write 0 on top for it. Don\'t stop while anything is left. Check by multiplying.')
PIC = ('<div class="cw-two" style="align-items:center;"><div style="text-align:center">'
  + u14.svg_plates(4, '1.56', '4 bags, each with 1 whole, 5 tenths and 6 hundredths', word='bag')
  + '<p style="text-align:center;font-weight:800;">6.24 shared by 4: 1.56 in each bag</p></div>'
  '<div style="text-align:center">' + u14.svg_longdiv('6.24', 4, alt='6.24 divided by 4 as long division makes 1.56')
  + '<p style="text-align:center;font-weight:800;">Two breaks, two bring-downs</p></div></div>')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p>' + PIC
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Ana\'s Supply Card: 1.8 kg?', 'Job 3 · Find and fix the mistake',
  job('Ana shares 7.56 kg of rice into 4 bags. She wrote: <strong>"7.56 ÷ 4 = 1.8. After the tenths, only 3 tenths and 6 hundredths were left, '
      'and that is too small to share."</strong> <strong>What went wrong? How much really goes in each bag?</strong>',
      ['Share 7.56 on the mat into 4 bags, all the way to the hundredths.',
       'Write how much is in each bag, then check by multiplying.',
       'Then write what Ana should have done with the leftovers.'])
  + tip('felix', 'What can 3 tenths become? Break them and count the hundredths.')
  + model('fix')
  + jbox('fix', '✏️ What went wrong? How do you fix it?', 'Lesson - Ana\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study the raisins, then the supply table', STUDY + TABLE)
  + U.station(3, 'On your own', 'Fix the supply card, then the big idea', win('proof', 'A window into the mint') + FIX + ONEPIC)
  + U.nextbtn('Three supply jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('sim', 'Each time: estimate, then share, break, share, break, share. Check by multiplying.')
  + problem(1, 'Divide. Then check by multiplying.',
      u14.svg_longdiv('4.92', 6, solved=False, alt='6 into 4.92, as long division')
      + part('Problem 1 (a)', '(a) The answer: ' + box('1a', 'Problem 1 a, the answer'))
      + part('Problem 1 (b)', '(b) Check: 6 × your answer = ' + box('1b', 'Problem 1 b, the check')))
  + problem(2, 'There is 9.84 m of ribbon left. Felix cuts it into 4 equal pieces. How long is each piece?',
      part('Problem 2 (a)', '(a) Each piece: ' + box('2a', 'Problem 2 a, meters in each piece', 'm'))
      + part('Problem 2 (b)', '(b) The number sentence you used: ' + box('2b', 'Problem 2 b, the number sentence')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: What Changes With Hundredths?', 'Answer the Essential Question',
      job('Leo says 6.15 ÷ 5 = 1.2, <strong>"because after the tenths there are only 15 hundredths left, so you stop."</strong> '
          '<strong>Prove whether he is right,</strong> using the mat and a check.',
          ['Share 6.15 on the mat into 5 bags, all the way to the hundredths.',
           'Write how much is in each bag, then check by multiplying.',
           'Write your proof: what you did with the leftover hundredths, and what Leo\'s check would show.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: what changes with hundredths'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window into the mint')
  + U.howto('all three supply jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You shared ones, tenths and hundredths all the way down. Next, in <strong>Dividing Decimals by a Whole Number, Part 3</strong>, '
                 'something is still left after the last digit, and you write zeros so you can keep sharing.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

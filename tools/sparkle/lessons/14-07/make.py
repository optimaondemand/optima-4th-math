# Lesson 4.14.07 · Dividing Decimals by a Whole Number, Part 3 · the classical-guide layer (Simon Stevin, pictured at the mint)
# When something is left after the last digit, write a 0 after it (6.3 = 6.30) and keep sharing: the 0 changes nothing
# about the amount, it only gives the leftover a place to go. Whole numbers too: 7 = 7.0 = 7.00.
# Centerpiece: the Share Mat linked to long division with a written 0 (OAOKit.shareDiv, longDiv pad). Page thread: the
# bake sale's very last job. Last lesson of Unit 14: the wrap closes the four rules of De Thiende.
# The IP wins — see notes.md for the wall-off. Run: python3 tools/sparkle/build_lesson.py 14-07
import u14

U = u14.start(globals(), dict(
  eq_title='What do you do when something is left after the last digit?',
  eq_art=u14.svg_tray(6, 3, 0, alt='A tray with 6 wholes, 3 tenths and no hundredths, to be shared into 2 jugs'),
  eq_note='Share <strong>6.3 L</strong> into <strong>2 jugs</strong>. After the tenths, <strong>1 tenth is left</strong>, and 6.3 has no '
          'hundredths digit. Do you stop, with some lemonade left in the bowl?',
  objectives=[('0️⃣', '<strong>Write a 0</strong> after the last digit, so the leftover has a place to go: 6.3 = 6.30.'),
              ('🔁', '<strong>Keep sharing</strong> until nothing is left, even when the number "runs out" of digits.'),
              ('✅', '<strong>Check by multiplying</strong>, and say why the zeros don\'t change the amount.')],
  facts=[('3 = ? tenths', '30'), ('1 tenth = ? hundredths', '10'), ('0.6 = ? hundredths', '60'), ('0.4 = ? hundredths', '40'),
         ('20 ÷ 4', '5'), ('10 ÷ 2', '5'), ('30 ÷ 4 = 7 with ? left', '2'), ('18 ÷ 4 = 4 with ? left', '2'),
         ('40 ÷ 5', '8'), ('4 × 0.25', '1')],
  facts_title='Facts and Zeros',
  turnin=['I finished all three last-day jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I wrote zeros after the last digit when something was left, kept sharing, and checked by multiplying.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: The Last of the Lemonade', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🍋</span><p>The very last job of the bake sale. '
  'There is <strong>6.3 L</strong> of lemonade left. Ana pours it equally into <strong>2 jugs</strong>. '
  '<strong>How much goes in each jug?</strong></p></div>'
  '<p class="cw-aside">6 wholes and 3 tenths. The mat has a hundredths column too, even though 6.3 has no hundredths yet.</p>'
  + jbox('notice', '👀 What do you notice? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('sim', 'Share every place. If a tenth is left, what can it become?')
  + model('think'), cls='bl-yellow')

MENTAL = ('<div class="activity bl-yellow" id="mk-mental" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#F2B705;color:#0E1C42;">🧠</div>'
  '<div><div class="activity-title">Mental Math</div><div class="activity-sub">One strategy, three quick problems</div></div></div><div class="activity-body">'
  + tip('atlas', 'To share by 2, halve it: halve the tens, halve the ones, then add.')
  + model('mental') + '</div></div>')

U.panel('warmup', U.FL + MENTAL + BOARD + win('last', 'A window into the mint') + THINK
  + U.nextbtn('Next: on the Lesson tab, you watch a 0 written after the last digit, then take on the last-day jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('6.3 L of lemonade in 2 jugs', [
  ('cora', 'Cora: about how much?', '2 × 3 = 6 and 2 × 4 = 8. 6.3 is just past 6, so each jug gets a bit more than 3 L.'),
  ('felix', 'Felix: write the zero', '6 ones: 3 each. 3 tenths: 1 each, 1 left. 6.3 is the same as 6.30, so the 1 tenth is 10 hundredths: 5 each. 3.15.'),
  ('atlas', 'Atlas: all in hundredths', '6.3 = 6.30 = 630 hundredths. 630 ÷ 2 = 315, so each jug gets 315 hundredths: 3.15.'),
  ('hazel', 'Hazel: the mat never runs out', 'The last tenth looked stuck, but I dragged it onto the hundredths column and it became 10 small squares. Five for each jug.')])

GUIDED = act('mk-guided', '#2DB87A', '🥜', 'Your Turn', 'Peanuts in four bags',
  '<p style="font-weight:700;">There is <strong>5.8 kg</strong> of peanuts left. Kai shares them equally into <strong>4 bags</strong>. '
  '<strong>Share them on the mat, then write the same steps as long division, with a 0 after the 8.</strong></p>'
  + tip('cora', 'In the long division, type 0 in the dashed box after the 8, then drag it down like any other digit.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 Simon Stevin\'s Rules for the Last Leftover</div>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>Share as before.</b> 6.3 ÷ 2: 6 ones, 3 each. 3 tenths, 1 each, 1 tenth left.</li>'
  '<li><b>Something left after the last digit? Write a 0.</b> 6.3 = 6.30. A zero at the end does not change the amount.</li>'
  '<li><b>Bring the 0 down and keep sharing.</b> 1 tenth is 10 hundredths: 5 each. <b>3.15</b>.</li>'
  '<li><b>A whole number works the same way.</b> 7 = 7.0 = 7.00. Write the point and as many zeros as you need.</li>'
  '<li><b>Check by multiplying.</b> 2 × 3.15 = 6.30 = 6.3. ✓</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> 6.3 ÷ 2 is not "3.1 with 1 left over." Check it: 2 × 3.1 = 6.2, not 6.3. '
  'The leftover tenth can be shared once you write a 0 for it.</div>'
  + tip('sim', 'My book says the places never end: after tenths come hundredths, then thousandths. A 0 opens the next one.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: A Whole Number, Two Zeros</div>'
  '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. Felix shares 3 kg of cookie dough into 4 tubs. How much goes in each tub?</p>'
  '<div class="cw-two" style="align-items:flex-start;"><div style="text-align:center">'
  + u14.svg_longdiv('3.00', 4, alt='3.00 divided by 4 as long division makes 0.75')
  + '</div><div><ol style="margin:0 0 0 18px;font-weight:800;line-height:1.6;">'
  '<li>Write 3 as <b>3.00</b>: the same amount, with places to share into.</li>'
  '<li>Ones: 3 can\'t go round 4 tubs. Write 0 on top. 3 left.</li>'
  '<li>Bring down a 0: 30 tenths. 7 each, 28 used, 2 left.</li>'
  '<li>Bring down the next 0: 20 hundredths. 5 each, 0 left.</li>'
  '<li>Each tub gets <b>0.75 kg</b>. Check: 4 × 0.75 = 3.00 = 3. ✓</li></ol></div></div></div></div>')

TABLE = act('mk-table', '#3A6B9A', '🧾', 'The Last-Day Table', 'Job 2 · Two shares, with zeros',
  job('The last two things to share. Write each one as long division. When something is left after the last digit, '
      'type 0 in the dashed box and drag it down. <strong>Check each one by multiplying.</strong>',
      ['Share 1: 9.1 L of milk into 2 jugs.',
       'Share 2: 7 m of string into 2 equal pieces. 7 is 7.0.'])
  + tip('hazel', 'The dashed box is the 0 you write after the last digit. It is part of the amount, not extra.')
  + model('table'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('When something is left after the last digit, write a 0 after it and keep sharing: 6.3 = 6.30, and the leftover tenth '
       'becomes 10 hundredths that can be shared. A zero at the end never changes the amount; it only gives the leftover a '
       'place to go. A whole number works the same way: 7 = 7.0 = 7.00. Keep going until nothing is left, then check by multiplying.')
PIC = ('<div class="cw-two" style="align-items:center;"><div style="text-align:center">'
  + u14.svg_plates(2, '3.15', '2 jugs, each with 3 wholes, 1 tenth and 5 hundredths', word='jug')
  + '<p style="text-align:center;font-weight:800;">6.3 = 6.30 shared by 2: 3.15 in each jug</p></div>'
  '<div style="text-align:center">' + u14.svg_longdiv('6.30', 2, alt='6.30 divided by 2 as long division makes 3.15')
  + '<p style="text-align:center;font-weight:800;">The 0 written after the 3 opens the hundredths</p></div></div>')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p>' + PIC
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Ana\'s Last Card: 2.5 with 1 Left?', 'Job 3 · Find and fix the mistake',
  job('Ana shares 5.1 kg of granola into 2 bags. She wrote: <strong>"5.1 ÷ 2 = 2.5 with 1 left over. 5.1 has no hundredths, so I have to stop."</strong> '
      '<strong>What went wrong? How much really goes in each bag?</strong>',
      ['Share 5.1 on the mat into 2 bags, until the mat is empty.',
       'Write how much is in each bag, then check by multiplying.',
       'Then write what Ana could have written to keep going.'])
  + tip('felix', 'Is 5.1 the same amount as 5.10? Then where can the leftover tenth go?')
  + model('fix')
  + jbox('fix', '✏️ What went wrong? How do you fix it?', 'Lesson - Ana\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study a whole number, then the last-day table', STUDY + TABLE)
  + U.station(3, 'On your own', 'Fix the last card, then the big idea', win('proof', 'A window into the mint') + FIX + ONEPIC)
  + U.nextbtn('Three last-day jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('sim', 'Each time: share every place, write a 0 when something is left after the last digit, and check.')
  + problem(1, 'Divide. Then check by multiplying.',
      u14.svg_longdiv('3.8', 5, solved=False, alt='5 into 3.8, as long division')
      + part('Problem 1 (a)', '(a) The answer: ' + box('1a', 'Problem 1 a, the answer'))
      + part('Problem 1 (b)', '(b) Check: 5 × your answer = ' + box('1b', 'Problem 1 b, the check')))
  + problem(2, 'There is 13 m of ribbon left. Mia cuts it into 4 equal pieces. How long is each piece?',
      part('Problem 2 (a)', '(a) Each piece: ' + box('2a', 'Problem 2 a, meters in each piece', 'm'))
      + part('Problem 2 (b)', '(b) The number sentence you used: ' + box('2b', 'Problem 2 b, the number sentence')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: What Do You Do After the Last Digit?', 'Answer the Essential Question',
      job('Leo says <strong>"8.5 ÷ 2 can\'t be finished. It is 4.2 with 1 left over, and 8.5 has no more digits."</strong> '
          '<strong>Prove whether he is right,</strong> using the mat and a check.',
          ['Share 8.5 on the mat into 2 bags, until the mat is empty.',
           'Write how much is in each bag, then check by multiplying.',
           'Write your proof: what you did with the last tenth, and why a 0 after the 5 is allowed.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: what do you do after the last digit'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window into the mint')
  + U.howto('all three last-day jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You finished Unit 14: you multiplied and divided decimals, all the way to writing zeros so nothing is left over. '
                 'Next comes the Unit 14 test, then <strong>Unit 15: Angles</strong>, where you measure turns in degrees.',
                 sub='Coming up: the Unit 14 test, then Unit 15')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()
# the October Show What You Know checker (its boxes are gone) kept the Dimensions guide's 5 ÷ 4 in a feedback string
sub(r'"5 ÷ 4\. Write 5 as 5\.00[^"]*"', lambda mm: '""')

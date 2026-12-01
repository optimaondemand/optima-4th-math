# Lesson 4.13.06 · Subtracting Hundredths · the classical-guide layer (Simon Stevin, Plantijn's print shop, Leiden 1585)
# How much farther? Subtract hundredths two ways: hop up the Long Jump Tape (OAOKit.tenthsLine, hop mode) and subtract in
# columns (OAOKit.columnForm, breaking by dragging a top digit to the right), filling in zeros so both numbers have the same places. The October page
# was built on the IP's own numbers: every problem here is new. Q4 (week 25): scripts only. The IP wins — see notes.md.
# Run: python3 tools/sparkle/build_lesson.py 13-06
import u13

TAPE = ('<svg viewBox="0 0 300 74" class="mk-svg" role="img" aria-label="A measuring tape from 1 to 4 meters with a mark for Leo at 1.76 meters and a mark for Mia at 3.31 meters" style="max-width:320px">'
  '<rect x="15" y="26" width="270" height="18" fill="#FFF3C4" stroke="#0E1C42" stroke-width="2"/>'
  + ''.join('<line x1="%d" y1="26" x2="%d" y2="%d" stroke="#0E1C42" stroke-width="%s"/>' % (15 + k * 9, 15 + k * 9, 50 if k % 10 == 0 else 36, '2' if k % 10 == 0 else '0.8') for k in range(31))
  + ''.join('<text x="%d" y="64" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="12" fill="#0E1C42">%d m</text>' % (15 + k * 90, k + 1) for k in range(4))
  + '<line x1="83" y1="8" x2="83" y2="44" stroke="#6B3FA0" stroke-width="3"/><text x="83" y="8" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="11" fill="#6B3FA0">Leo</text>'
  '<line x1="223" y1="8" x2="223" y2="44" stroke="#C2415B" stroke-width="3"/><text x="223" y="8" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="11" fill="#C2415B">Mia</text></svg>')

U = u13.start(globals(), dict(
  eq_title='How much farther? How do you subtract hundredths?',
  eq_art=TAPE,
  eq_note='At Field Day the long jump is measured to the hundredth of a meter. Mia jumped <strong>3.31 m</strong> and Leo '
          'jumped <strong>1.76 m</strong>. "How much farther" asks for the <strong>difference</strong>: you can count up on the tape, '
          'or subtract in columns.',
  objectives=[('📏', '<strong>Count up on a measuring tape</strong> to find how far apart two numbers are.'),
              ('➖', '<strong>Subtract hundredths in columns</strong>, breaking a one or a tenth when the top digit is too small.'),
              ('0️⃣', '<strong>Fill in zeros</strong> so both numbers have the same places: 7.5 is 7.50.')],
  facts=[('12 − 8', '4'), ('13 − 6', '7'), ('15 − 7', '8'), ('14 − 9', '5'), ('11 − 5', '6'), ('16 − 7', '9'),
         ('1 tenth = ? hundredths', '10'), ('0.53 = 4 tenths and ? hundredths', '13'), ('2.6 = 1 one and ? tenths', '16'),
         ('2.40 to 2.50 is ? hundredths', '10')],
  facts_title='Take Away from Teens',
  turnin=['I finished all three Field Day jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I filled in zeros, broke a one or a tenth when I needed to, and checked by adding back.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: The Long Jump', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🏃</span><p>At Field Day, Mia jumped <strong>3.31 m</strong>. Leo jumped '
  '<strong>1.76 m</strong>. The coach marked both jumps on a measuring tape. <strong>How much farther did Mia jump?</strong></p></div>'
  + jbox('notice', '👀 What do you notice about the two jumps? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('sim', 'Way 1: hop from Leo\'s mark up to Mia\'s. Small hops to the next tenth, then bigger ones. Way 2: the column.')
  + model('think'), cls='bl-yellow')

MENTAL = ('<div class="activity bl-yellow" id="mk-mental" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#F2B705;color:#0E1C42;">🧠</div>'
  '<div><div class="activity-title">Mental Math</div><div class="activity-sub">One strategy, three quick problems</div></div></div><div class="activity-body">'
  + tip('felix', 'Count up: hop to the next ten, then on to the bigger number. Add your hops.')
  + model('mental') + '</div></div>')

U.panel('warmup', U.FL + MENTAL + BOARD + win('lengths', 'A window into Plantijn\'s print shop') + THINK
  + U.nextbtn('Next: on the Lesson tab, you watch the column way, then take on the Field Day jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('Mia\'s 3.31 m jump and Leo\'s 1.76 m jump', [
  ('cora', 'Cora: say what it asks', '"How much farther" is a subtraction question. It asks for the difference: 3.31 − 1.76.'),
  ('felix', 'Felix: count up on the tape', 'From 1.76, hop 0.04 to 1.80, then 0.2 to 2.00, then 1 to 3.00, then 0.31 to 3.31. The hops add up to 1.55.'),
  ('hazel', 'Hazel: fill in the zeros', 'When one number has fewer places, like 7.5, I write 7.50. Now both numbers have hundredths and I can line them up.'),
  ('atlas', 'Atlas: breaking is the same at every place', 'One becomes 10 tenths, and a tenth becomes 10 hundredths. Same move, smaller pieces.')])

GUIDED = act('mk-guided', '#2DB87A', '📏', 'Your Turn', 'The sack race',
  '<p style="font-weight:700;">In the sack race, Ana hopped <strong>3.26 m</strong> before she fell. Ben hopped <strong>1.49 m</strong>. '
  '<strong>How much farther did Ana hop?</strong> Subtract in columns. When a top digit is too small, drag the digit to its left onto it to break.</p>'
  + tip('cora', 'Hundredths first. Then the tenths. Then the ones.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 Simon Stevin\'s Rules for Subtracting Hundredths</div>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>Line up the decimal points.</b> If one number has fewer places, fill in zeros: 7.5 becomes 7.50, and 5 becomes 5.00.</li>'
  '<li><b>Hundredths first.</b> If the top digit is too small, break a tenth into 10 hundredths.</li>'
  '<li><b>Then the tenths, then the ones.</b> If a top digit is too small, break a one into 10 tenths.</li>'
  '<li><b>Check by adding</b> your answer to the number you took away, or by counting up on a tape.</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> An empty place is a 0, not a blank to skip. Don\'t copy the bottom digit down into the answer. '
  'In 7.50 − 3.26, the hundredths are 0 − 6: break a tenth.</div>'
  + tip('sim', 'Every measure split in tens. Then subtracting is the same work at every place.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: The Relay Rope</div>'
  '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. The tug-of-war rope is 6 m long. The class cuts off 2.35 m for the relay. How much rope is left?</p>'
  '<div class="cw-two" style="align-items:center;"><div style="text-align:center">' + u13.svg_column('6', '2.35', '-', '3.65', tops={2: '5', 1: '9', 0: '10'}, pad_zero=True, alt='6.00 minus 2.35 in columns: the 6 crossed out to 5, the tenths 0 to 9, the hundredths 0 to 10, leaves 3.65')
  + '</div><div><ol style="font-weight:700;"><li>Fill in zeros: 6 = 6.00.</li>'
  '<li>Hundredths: 0 − 5? Not enough, and there are no tenths to break. Break a one into 10 tenths, then a tenth into 10 hundredths: 5 ones, 9 tenths, 10 hundredths.</li>'
  '<li>Hundredths: 10 − 5 = 5. Tenths: 9 − 3 = 6. Ones: 5 − 2 = 3. <b>3.65 m</b> left.</li>'
  '<li>Check by adding: 3.65 + 2.35 = 6.00. ✓</li></ol></div></div></div></div>')

BAR = ('<svg viewBox="0 0 300 70" class="mk-svg" role="img" aria-label="A bar for 5 meters, split into 1.38 meters and an unknown part" style="max-width:320px">'
       '<rect x="10" y="22" width="280" height="24" fill="#fff" stroke="#0E2A4A" stroke-width="2"/><rect x="10" y="22" width="77" height="24" fill="#D6F2FB" stroke="#0E2A4A" stroke-width="2"/>'
       '<text x="150" y="15" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="13" fill="#0E2A4A">5 m</text>'
       '<text x="48" y="39" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="12" fill="#0E2A4A">1.38 m</text>'
       '<text x="188" y="39" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="15" fill="#C2415B">?</text></svg>')
BOARD2 = act('mk-field', '#3A6B9A', '🗂️', 'The Field Day Board', 'Job 2 · Fill in the zeros first',
  job('Two more Field Day results, in meters. <strong>Fill in the zeros so both numbers have the same places,</strong> '
      'then subtract in columns. Break only when the top digit is too small.',
      ['Ball throw: Ana threw 7.5 m and Ben threw 3.26 m. How much farther did Ana throw?',
       'Finish line tape: 5 m long, and 1.38 m is cut off. How much is left? The bar shows the parts.'])
  + tip('hazel', 'Type the 0 in each empty box first. Then look at the hundredths.')
  + model('field') + '<p style="font-weight:700;margin:6px 0 2px;">The finish line tape as a bar (optional, to help you see it):</p>' + BAR,
  cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('To subtract hundredths, line up the decimal points and fill in zeros so both numbers have the same places. Start '
       'with the hundredths. If a top digit is too small, break a tenth into 10 hundredths, or a one into 10 tenths. Then '
       'subtract each place. 3.31 − 1.76 = 1.55. Check by adding: 1.55 + 1.76 = 3.31, or count up on a tape.')
PIC = ('<div class="cw-two" style="align-items:center;"><div style="text-align:center">' + TAPE
  + '<p style="text-align:center;font-weight:800;">Count up: 0.04 + 0.2 + 1 + 0.31 = 1.55</p></div>'
  '<div style="text-align:center">' + u13.svg_column('3.31', '1.76', '-', '1.55', tops={2: '2', 1: '12', 0: '11'}, alt='3.31 minus 1.76 in columns: the 3 crossed out to 2, the tenths to 12, the hundredths to 11, leaves 1.55')
  + '<p style="text-align:center;font-weight:800;">Break, then subtract</p></div></div>')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p>' + PIC
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Nico\'s Score Card: 2.56 m?', 'Job 3 · Find and fix the mistake',
  job('Kai threw the beanbag 4.3 m. Nico threw it 1.86 m. Nico worked out how much farther Kai threw and wrote <strong>2.56 m</strong>. '
      'He saw no hundredths digit on top, so he copied the 6 down. <strong>What went wrong? What is the real difference?</strong>',
      ['Fill in the zero: 4.3 = 4.30.',
       'Subtract in columns, with the breaks.',
       'Then write what Nico did wrong.'])
  + tip('felix', 'Add back to check: 2.56 + 1.86. Does that give 4.30?')
  + model('fix')
  + jbox('fix', '✏️ What was Nico\'s mistake? How do you fix it?', 'Lesson - Nico\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study the relay rope, then the Field Day board', STUDY + BOARD2)
  + U.station(3, 'On your own', 'Fix the score card, then the big idea', win('note', 'A window into Plantijn\'s print shop') + FIX + ONEPIC)
  + U.nextbtn('Three Field Day jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('sim', 'Before each one, ask: do both numbers have the same places? Is each top digit big enough?')
  + problem(1, 'Subtract. Line up the decimal points first.',
      u13.svg_column('2.84', '1.57', '-', alt='2.84 minus 1.57 in columns')
      + part('Problem 1 (a)', '(a) The difference: ' + box('1a', 'Problem 1 a, the difference')))
  + problem(2, 'The class sunflower is 2.5 m tall. The bean plant beside it is 0.75 m tall. How much taller is the sunflower?',
      part('Problem 2 (a)', '(a) How much taller: ' + box('2a', 'Problem 2 a, meters', 'm'))
      + part('Problem 2 (b)', '(b) Your check by adding: ' + box('2b', 'Problem 2 b, the check')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: Why Fill In the Zero?', 'Answer the Essential Question',
      job('Max works out 3.5 − 1.28 and gets <strong>2.38</strong>. He says, "3.5 has no hundredths, so I just brought the 8 down." '
          '<strong>Prove what the real difference is, and why the zero matters,</strong> using the column.',
          ['Fill in the zero: 3.5 = 3.50.',
           'Break a tenth when the hundredths are too small. Write the difference.',
           'Write your proof: check Max\'s answer by adding back, and say what the 0 does.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: why fill in the zero'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window into Plantijn\'s print shop')
  + U.howto('all three Field Day jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You can now add and subtract decimals to hundredths. Next, in <strong>Money, Decimals, and Fractions</strong>, '
                 'you use real prices like $3.75 and see three ways to write the same amount.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

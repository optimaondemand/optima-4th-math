# Lesson 4.12.07 · Comparing and Ordering Decimals · the classical-guide layer (Simon Stevin, Leiden ~1585)
# Three dike sections, one log: which depth is greater? Walk the places from the left, and pad with a zero so both
# numbers have the same number of places. Centerpiece: OAOKit.tenthsLine (compare and place modes), zoomed into one
# tenth so hundredths are ticks you can count. Run: python3 tools/sparkle/build_lesson.py 12-07
import u12

U = u12.start(globals(), dict(
  eq_title='Which decimal is greater, and how can you be sure?',
  eq_art=u12.svg_line('2.5', '2.6', 1, 'A measuring line from 2.5 to 2.6 cut into ten equal steps, a mark one step along'),
  eq_note='More digits does not mean more water. Zoom in until both numbers sit on the same line, then look: the mark '
          'further to the <strong>right</strong> is the greater one. On paper, walk the places from the left and stop '
          'at the first place where the digits differ.',
  objectives=[('📏', '<strong>Place two decimals on one line</strong> and say which is greater.'),
              ('🔢', '<strong>Walk the places from the left</strong> and stop at the first place that differs.'),
              ('0️⃣', '<strong>Pad with a zero</strong> so both numbers have the same number of places.')],
  facts=[('9 × 3', '27'), ('9 × 6', '54'), ('9 × 8', '72'), ('9 × 4', '36'), ('9 × 7', '63'),
         ('27 ÷ 9', '3'), ('54 ÷ 9', '6'), ('72 ÷ 9', '8'), ('45 ÷ 9', '5'), ('63 ÷ 9', '7')],
  facts_title='The Nines',
  turnin=['I finished all three dike jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I said which depth was greater and gave a reason for each one.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: Two Dike Sections', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">💧</span><p>Two sections of the dike were measured this morning. '
  'The north section stands at <strong>2.6 rods</strong> of water. The east section stands at <strong>2.51 rods</strong>. '
  'Joost says the east section must be deeper, because 2.51 has more digits. '
  '<strong>Put both depths on the line and say which is really greater.</strong></p></div>'
  + jbox('notice', '👀 What do you notice about the two marks on the line? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('sim', 'The line runs from 2.5 to 2.6, cut into ten steps. Each step is one hundredth. Drag each mark to its place.')
  + model('think'), cls='bl-yellow')

MENTAL = ('<div class="activity bl-yellow" id="mk-mental" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#F2B705;color:#0E1C42;">🧠</div>'
  '<div><div class="activity-title">Mental Math</div><div class="activity-sub">One strategy, three quick problems</div></div></div><div class="activity-body">'
  + tip('felix', 'Walk the digits from the left. The first place where they differ decides it. Write the greater number.')
  + model('mental') + '</div></div>')

U.panel('warmup', U.FL + MENTAL + BOARD + win('dikes', 'A window at the Leiden water-works') + THINK
  + U.nextbtn('Next: on the Lesson tab, you watch how two depths are compared place by place, then take on the dike jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('2.6 rods against 2.51 rods', [
  ('atlas', 'Atlas: use the line', 'Both marks are between 2.5 and 2.6. The 2.6 mark sits further right, so it is deeper.'),
  ('felix', 'Felix: walk the places', 'Ones match, both 2. Tenths: 6 against 5. Six tenths beats five tenths. Stop there.'),
  ('hazel', 'Hazel: pad with a zero', 'Write 2.60 against 2.51. Now both have two places, and 60 hundredths beats 51.'),
  ('cora', 'Cora: more digits is a trap', 'A long number is not a big number. 2.51 only looks bigger because it is longer.')])

GUIDED = act('mk-guided', '#2DB87A', '📈', 'Your Turn', 'The west section against the south',
  '<p style="font-weight:700;">The west section reads <strong>4.3 rods</strong> and the south reads <strong>4.27 rods</strong>. '
  '<strong>Drag both marks onto the line, then pick the sign that makes the statement true.</strong></p>'
  + tip('cora', 'Both depths are between 4.2 and 4.3, so zoom in there. Each step is a hundredth.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 Simon Stevin\'s Rules for Comparing Depths</div>'
  '<p>Two depths, one question: which is greater? Here is how I settle it every time.</p>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>Start at the left and walk the places.</b> Whole units first, then tenths, then hundredths.</li>'
  '<li><b>Stop at the first place where the digits differ.</b> That place decides it, and nothing further right can change it.</li>'
  '<li><b>Pad with a zero to line them up.</b> 2.6 is the same as 2.60, so compare 2.60 with 2.51. Writing the zero changes '
  'nothing but makes both numbers the same length.</li>'
  '<li><b>On the line, further right is greater.</b> Zoom in until both marks sit between the same two whole marks.</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> More digits does <b>not</b> mean more. 5.16 is <b>less</b> than 5.2, because the '
  'tenths place says 1 against 2, and the tenths place is settled before the hundredths place is even read.</div>'
  + tip('sim', 'A long number flatters itself. Read the places, not the length.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: 1.6 Against 1.60</div>'
  '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. Two clerks wrote the same section '
  'two different ways. Read both ways of settling it.</p>'
  + u12.svg_line('1.5', '1.6', 10, 'A measuring line from 1.5 to 1.6, a mark at the right-hand end')
  + '<div class="we-two"><div class="we-way"><h5>Way 1: pad and walk</h5><ol><li>1.6 has one place, 1.60 has two. Pad the first: 1.60.</li>'
  '<li>Ones: 1 and 1, the same. Tenths: 6 and 6, the same. Hundredths: 0 and 0, the same.</li>'
  '<li>No place differs, so <b>1.6 = 1.60</b>.</li></ol></div>'
  '<div class="we-way"><h5>Way 2: use the line</h5><ol><li>Both marks land on the very same tick.</li>'
  '<li>There is no gap between them to measure.</li><li>Same point, same depth: <b>1.6 = 1.60</b>.</li></ol></div></div>'
  '<p style="margin:8px 0;font-weight:700;color:#3A4A6B;">A zero on the end does not add water. ✓</p></div></div>')

READS = act('mk-reads', '#3A6B9A', '📏', 'The Dike Log', 'Job 2 · One more pair, then three in order',
  job('The rest of the log. Settle one more pair, then put three readings in order. '
      '<strong>All three readings are between the same two marks.</strong>',
      ['Pair: the north cut reads 6.1 rods and the south cut reads 6.09 rods. Which is greater?',
       'Order: three readings between 2.0 and 2.1. Drag each mark to its place, then write them from least to greatest.'])
  + tip('hazel', 'Pad the shorter number with a zero so both have the same number of places. Then walk the places.')
  + model('reads'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('To compare two decimals, start at the left and walk the places: whole units, then tenths, then hundredths. The '
       'first place where the digits differ decides it, and nothing further to the right can change that. If one number '
       'has fewer places, pad it with a zero so both are the same length: 2.6 is the same as 2.60, so compare 2.60 with '
       '2.51 and the tenths place settles it. On the measuring line, zoom in until both marks lie between the same two '
       'ticks; the mark further to the right is the greater depth. More digits never means more.')
PIC = ('<div class="cw-two" style="align-items:center;"><div style="text-align:center">'
  + u12.svg_line('2.5', '2.6', 1, 'A measuring line from 2.5 to 2.6, a mark one step along')
  + '<p style="text-align:center;font-weight:800;">2.51 sits near the left end; 2.6 is the right end. <b>2.6 &gt; 2.51</b></p></div>'
  '<div style="text-align:center">' + u12.svg_line('5.1', '5.2', 6, 'A measuring line from 5.1 to 5.2, a mark six steps along')
  + '<p style="text-align:center;font-weight:800;">5.16 never reaches 5.2. <b>5.16 &lt; 5.2</b></p></div></div>')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p>' + PIC
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Joost\'s Dike Log: Sixteen Beats Two?', 'Job 3 · Find and fix the mistake',
  job('Joost ringed the deepest section in the log. He ringed <strong>5.16 rods</strong> over <strong>5.2 rods</strong>, '
      'because sixteen is more than two. <strong>What did he do wrong? Which section is really deeper?</strong>',
      ['Drag both marks onto the line between 5.1 and 5.2.',
       'Pick the sign that makes the statement true.',
       'Then write what Joost did wrong.'])
  + tip('felix', 'Pad the shorter number: 5.2 is 5.20. Now compare 5.16 with 5.20, place by place.')
  + model('fix')
  + jbox('fix', '✏️ What was Joost\'s mistake? How do you fix it?', 'Lesson - Joost\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study an equal pair, then finish the log', STUDY + READS)
  + U.station(3, 'On your own', 'Fix the ringed section, then the big idea', win('log', 'A window at the Leiden water-works') + FIX + ONEPIC)
  + U.nextbtn('Three dike jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('sim', 'Each time: pad to the same length, then walk the places from the left.')
  + problem(1, 'Which depth is greater?',
      '<p>The line runs from 7.3 to 7.4, cut into ten steps of one hundredth. One section reads 7.38 rods; the other reads 7.4 rods.</p>'
      + u12.svg_line('7.3', '7.4', 8, 'A measuring line from 7.3 to 7.4, a mark eight steps along')
      + part('Problem 1 (a)', '(a) Write 7.4 with two places, to match: ' + box('1a', 'Problem 1 a, padded'))
      + part('Problem 1 (b)', '(b) The greater depth is: ' + box('1b', 'Problem 1 b, greater depth', 'rods')))
  + problem(2, 'Put three readings in order.',
      '<p>Three readings between 3.0 and 3.1: <strong>3.07</strong>, <strong>3.1</strong> and <strong>3.02</strong>.</p>'
      + u12.svg_line('3.0', '3.1', 7, 'A measuring line from 3.0 to 3.1, a mark seven steps along')
      + part('Problem 2 (a)', '(a) The least of the three: ' + box('2a', 'Problem 2 a, least', 'rods'))
      + part('Problem 2 (b)', '(b) All three from least to greatest: ' + box('2b', 'Problem 2 b, in order', '(use commas)')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: Is 1.6 Less Than 1.60?', 'Answer the Essential Question',
      job('Joost says 1.60 must be deeper than 1.6, because it has an extra digit. '
          '<strong>Prove whether he is right,</strong> using the line.',
          ['Drag both marks onto the line.',
           'Pick the sign that makes the statement true.',
           'Write your proof: where each mark landed, and what the places say.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: is 1.6 less than 1.60'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window at the Leiden water-works')
  + U.howto('all three dike jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You compared depths place by place. Next, in <strong>Rounding Decimals</strong>, you say which mark a '
                 'depth is nearest to, so the city can be told in round numbers.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
answer_boxes_save()

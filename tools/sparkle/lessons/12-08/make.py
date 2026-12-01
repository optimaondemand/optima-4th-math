# Lesson 4.12.08 · Rounding Decimals · the classical-guide layer (Simon Stevin, Leiden ~1585)
# The city wants the depth in round numbers. Stake the two neighbors, mark the halfway tick, and see which neighbor
# the mark is nearer. Centerpiece: OAOKit.tenthsLine in round mode. Planning table v2: MA.5.NSO.1.5, Grade Fit
# "Preview" (rounding decimals is a Grade 5 standard). Run: python3 tools/sparkle/build_lesson.py 12-08
import u12

U = u12.start(globals(), dict(
  eq_title='Which mark is the depth nearest to?',
  eq_art=u12.svg_line('8.3', '8.4', 4, 'A measuring line from 8.3 to 8.4 with a mark four steps along', half=5),
  eq_note='To round, find the two marks the depth lies <strong>between</strong>, put a <strong>halfway</strong> tick '
          'between them, and see which side the depth falls on. Before halfway it goes down, halfway or past it goes up.',
  objectives=[('📏', '<strong>Find the two neighbors</strong> a depth lies between, and the halfway point.'),
              ('🎯', '<strong>Round to the nearest tenth</strong> and to the nearest whole unit.'),
              ('⬆️', '<strong>Use the halfway rule:</strong> exactly halfway rounds up.')],
  facts=[('12 × 3', '36'), ('12 × 6', '72'), ('12 × 9', '108'), ('12 × 4', '48'), ('12 × 7', '84'),
         ('36 ÷ 12', '3'), ('72 ÷ 12', '6'), ('48 ÷ 12', '4'), ('60 ÷ 12', '5'), ('84 ÷ 12', '7')],
  facts_title='The Twelves',
  turnin=['I finished all three report jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I named the two neighbors and the halfway point before I rounded.']))

# this page came with a one-minute timed check; make it the ordinary fact warm-up (answers save, a blank does not score)
rep('data-timed="true"', 'data-timed="false"')
rep('var FLUENCY_TIMED = true;', 'var FLUENCY_TIMED = false;')
rep('<button class="fluency-check-btn" disabled="" id="fluencyCheckBtn"', '<button class="fluency-check-btn" id="fluencyCheckBtn"')   # the timed page left Check disabled
rep('<div class="fluency-head-icon">⏳</div>', '<div class="fluency-head-icon">✍️</div>')
replace_block('<div class="fluency-timer-ui">', '')
sub(r'<p class="fluency-instructions">[^<]*</p>',
    lambda m: '<p class="fluency-instructions">A quick warm-up for your facts. Type each answer, then press Check. '
              'You can fix and check again.</p>')
U.FL = U.grab('<div class="fluency-box"')   # re-grab: the edits above changed the box u12.start had snapshotted

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: The City\'s Messenger', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">📜</span><p>A messenger has come from the city for the depth '
  'at the great sluice. The gauge reads <strong>8.34 rods</strong>, but the city keeps its books in <strong>tenths</strong>. '
  '<strong>Which tenth is the water nearest to? Stake the two neighbors, mark the halfway point, and decide.</strong></p></div>'
  + jbox('notice', '👀 What do you notice about where the mark sits? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('sim', 'First stake the tick below the mark and the tick above it. Then find the tick exactly between them.')
  + model('think'), cls='bl-yellow')

MENTAL = ('<div class="activity bl-yellow" id="mk-mental" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#F2B705;color:#0E1C42;">🧠</div>'
  '<div><div class="activity-title">Mental Math</div><div class="activity-sub">One strategy, three quick problems</div></div></div><div class="activity-body">'
  + tip('felix', 'Rounding whole numbers to the nearest ten works the same way: find the two tens it lies between, then see which is nearer.')
  + model('mental') + '</div></div>')

U.panel('warmup', U.FL + MENTAL + BOARD + win('city', 'A window at the Leiden water-works') + THINK
  + U.nextbtn('Next: on the Lesson tab, you watch how a depth is rounded to a tenth and to a whole rod, then take on the report jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('The gauge reads 8.34 rods and the city wants tenths', [
  ('atlas', 'Atlas: stake the neighbors', 'It is between 8.3 and 8.4. Those are the only two answers possible.'),
  ('felix', 'Felix: find halfway', 'Halfway is 8.35. The mark is before it, so it is nearer 8.3.'),
  ('hazel', 'Hazel: count the steps', 'Four steps past 8.3, six steps short of 8.4. Four is fewer, so 8.3.'),
  ('cora', 'Cora: look at the next place', 'The hundredths digit is 4, less than 5, so the tenths digit stays as it is.')])

GUIDED = act('mk-guided', '#2DB87A', '📈', 'Your Turn', 'The same question, but in whole rods',
  '<p style="font-weight:700;">The city clerk sends back word: for the ledger cover he wants <strong>whole rods</strong>, not tenths. '
  'The reading is <strong>5.6 rods</strong>. <strong>Stake the two whole rods it lies between, mark halfway, and round it.</strong></p>'
  + tip('cora', 'The neighbors are now whole rods, so the line runs from one whole mark to the next.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 Simon Stevin\'s Rules for Rounding a Depth</div>'
  '<p>To round is to give the <strong>nearest</strong> mark, not the exact one. Three steps, every time.</p>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>Stake the two neighbors.</b> The two marks the depth lies between. For 8.34 to the nearest tenth, those are 8.3 and 8.4.</li>'
  '<li><b>Mark halfway.</b> Halfway between 8.3 and 8.4 is 8.35. It is the fence between the two answers.</li>'
  '<li><b>See which side the depth falls on.</b> Before halfway, round down to the lower neighbor. Halfway or past it, round up.</li></ol>'
  '<p>The neighbors depend on what the city asks for. To the nearest <strong>tenth</strong>, 8.34 lies between 8.3 and 8.4. '
  'To the nearest <strong>whole rod</strong>, the same depth lies between 8 and 9.</p>'
  '<div class="cw-aside"><b>Watch out.</b> Rounding to a tenth and rounding to a whole are different questions about the '
  'same number. 4.72 to the nearest tenth is 4.7. To the nearest whole rod it is 5. Read which one is being asked for.</div>'
  + tip('sim', 'The city does not want my hundredths. It wants a number it can carry in its head.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: 9.48 to the Nearest Tenth</div>'
  '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. A reading of 9.48 rods has to go to the '
  'city in tenths. It is settled two ways. Read the one that makes more sense to you.</p>'
  + u12.svg_line('9.4', '9.5', 8, 'A measuring line from 9.4 to 9.5 with a mark eight steps along', half=5)
  + '<div class="we-two"><div class="we-way"><h5>Way 1: use the line</h5><ol><li>9.48 lies between 9.4 and 9.5.</li>'
  '<li>Halfway is 9.45, the red tick.</li><li>The mark is past halfway, so it is nearer 9.5. Round up: <b>9.5</b>.</li></ol></div>'
  '<div class="we-way"><h5>Way 2: count the steps</h5><ol><li>Eight steps past 9.4.</li>'
  '<li>Only two steps short of 9.5.</li><li>Two is fewer than eight, so 9.5 is nearer: <b>9.5</b>.</li></ol></div></div>'
  '<p style="margin:8px 0;font-weight:700;color:#3A4A6B;">Both ways: 9.5 rods. ✓ Past halfway, round up.</p></div></div>')

READS = act('mk-reads', '#3A6B9A', '📜', 'The City\'s Report', 'Job 2 · Two more readings, rounded to a tenth',
  job('Two more readings for the report, both to the nearest tenth. '
      '<strong>Watch the second one closely: it lands in an awkward place.</strong>',
      ['Reading 1: 1.83 rods. Stake the neighbors, mark halfway, then round.',
       'Reading 2: 15.25 rods. Where does this one fall, next to the halfway tick?'])
  + tip('hazel', 'If the depth lands exactly on the halfway tick, the rule still decides it: halfway rounds up.')
  + model('reads'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('To round a depth is to give the nearest mark instead of the exact reading. Stake the two neighbors the depth '
       'lies between, mark the halfway point, and see which side of halfway the depth falls on: before halfway it goes '
       'down to the lower neighbor, and halfway or past it goes up. The neighbors depend on what is asked for: to the '
       'nearest tenth, 8.34 lies between 8.3 and 8.4 and rounds to 8.3; to the nearest whole rod, that same depth lies '
       'between 8 and 9 and rounds to 8. A depth that lands exactly on the halfway tick always rounds up.')
PIC = ('<div class="cw-two" style="align-items:center;"><div style="text-align:center">'
  + u12.svg_line('8.3', '8.4', 4, 'A measuring line from 8.3 to 8.4 with a mark four steps along', half=5)
  + '<p style="text-align:center;font-weight:800;">8.34 is before halfway: <b>8.3</b> to the nearest tenth</p></div>'
  '<div style="text-align:center">' + u12.svg_line('15.2', '15.3', 5, 'A measuring line from 15.2 to 15.3 with a mark on the halfway tick', half=5)
  + '<p style="text-align:center;font-weight:800;">15.25 sits on halfway: <b>15.3</b>, because halfway rounds up</p></div></div>')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p>' + PIC
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Joost\'s Report: Five Rods?', 'Job 3 · Find and fix the mistake',
  job('The city asked for the depth <strong>to the nearest tenth</strong>. The gauge read <strong>4.72 rods</strong>, and '
      'Joost wrote <strong>5 rods</strong> in the report. <strong>What did he do wrong? What should the report say?</strong>',
      ['Stake the two tenths that 4.72 lies between, and mark halfway.',
       'Round it to the nearest tenth.',
       'Then write what Joost did wrong.'])
  + tip('felix', 'Joost rounded to the nearest whole rod. That is a different question from the one the city asked.')
  + model('fix')
  + jbox('fix', '✏️ What was Joost\'s mistake? How do you fix it?', 'Lesson - Joost\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study a reading, then finish the report', STUDY + READS)
  + U.station(3, 'On your own', 'Fix the report, then the big idea', win('report', 'A window at the Leiden water-works') + FIX + ONEPIC)
  + U.nextbtn('Three report jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('sim', 'Each time: name the two neighbors, find halfway, then decide.')
  + problem(1, 'Round to the nearest tenth.',
      '<p>The gauge reads <strong>3.16 rods</strong>. The line runs from 3.1 to 3.2, and the red tick is halfway.</p>'
      + u12.svg_line('3.1', '3.2', 6, 'A measuring line from 3.1 to 3.2 with a mark six steps along', half=5)
      + part('Problem 1 (a)', '(a) The halfway point between the two neighbors is: ' + box('1a', 'Problem 1 a, halfway', 'rods'))
      + part('Problem 1 (b)', '(b) 3.16 to the nearest tenth is: ' + box('1b', 'Problem 1 b, rounded', 'rods')))
  + problem(2, 'Round to the nearest whole rod.',
      '<p>Another gauge reads <strong>6.5 rods</strong>. This one lands exactly on the halfway tick between 6 and 7.</p>'
      + u12.svg_line('6', '7', 5, 'A measuring line from 6 to 7 with a mark on the halfway tick', half=5)
      + part('Problem 2 (a)', '(a) The two whole rods it lies between are 6 and: ' + box('2a', 'Problem 2 a, upper neighbor', 'rods'))
      + part('Problem 2 (b)', '(b) 6.5 to the nearest whole rod is: ' + box('2b', 'Problem 2 b, rounded', 'rods')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: Where Does 2.45 Go?', 'Answer the Essential Question',
      job('Joost says 2.45 rounds down to 2.4, because the 4 in the tenths place is less than 5. '
          '<strong>Prove whether he is right,</strong> using the line.',
          ['Stake the two tenths that 2.45 lies between, and mark halfway.',
           'Decide which side of halfway the depth falls on, and round it.',
           'Write your proof: the neighbors, the halfway point, and which rule settles it.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: where does 2.45 go'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window at the Leiden water-works')
  + U.howto('all three report jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('That is the last lesson of Unit 12. You can read, write, compare and round decimals. Next comes the '
                 '<strong>unit test</strong>, and after it you start adding and subtracting decimals.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
answer_boxes_save()

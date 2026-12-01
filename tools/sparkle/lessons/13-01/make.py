# Lesson 4.13.01 · Adding and Subtracting Tenths · the classical-guide layer (Simon Stevin, Plantijn's print shop, Leiden 1585)
# Tenths add and subtract like anything else: count them. Ones with ones, tenths with tenths, the points lined up.
# Centerpiece: the Punch Pitcher (OAOKit.tenthsStrip mode 'pour'). Page thread: Mia's class party (punch).
# The IP wins — see notes.md for the wall-off. Run: python3 tools/sparkle/build_lesson.py 13-01
import u13

U = u13.start(globals(), dict(
  eq_title='Do tenths add up like anything else?',
  eq_art=u13.svg_pitchers(0, 3, 'A one-liter pitcher marked in ten bands, three of them filled'),
  eq_note='Mia\'s pitchers are marked in <strong>tenths of a liter</strong>: ten equal bands make one liter. '
          'When you pour more in or pour some out, <strong>count the tenths</strong>, the same way you count anything else.',
  objectives=[('🧃', '<strong>Add tenths by counting them</strong>, like 3 tenths and 4 tenths.'),
              ('🥤', '<strong>Subtract tenths</strong> by taking some away.'),
              ('📐', '<strong>Line up the decimal points</strong> so ones go with ones and tenths go with tenths.')],
  facts=[('0.6 = ? tenths', '6'), ('0.9 = ? tenths', '9'), ('1.0 = ? tenths', '10'), ('1.8 = ? tenths', '18'), ('2.7 = ? tenths', '27'),
         ('5 + 2', '7'), ('8 − 5', '3'), ('9 − 2', '7'), ('10 tenths = ? one', '1'), ('30 tenths = ? ones', '3')],
  facts_title='Tenths and Small Facts',
  turnin=['I finished all three punch jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I lined up the decimal points and counted the tenths before I added or subtracted.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub
frac = u13.frac

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: Party Punch', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🍹</span><p>Our class is making punch for Mia\'s party. '
  'The pitcher already holds <strong>0.3 L</strong> of orange juice. Mia pours in <strong>0.4 L</strong> of cranberry juice. '
  '<strong>How much juice is in the pitcher now?</strong></p></div>'
  '<p class="cw-aside"><b>L</b> is short for <b>liter</b>, a unit for measuring liquid. Each pitcher holds one liter, marked in ten equal bands. '
  'Each band is one tenth of a liter.</p>'
  + jbox('notice', '👀 What do you notice about the pitcher? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('sim', 'Pour one tenth at a time and count the bands as they fill.')
  + model('think'), cls='bl-yellow')

MENTAL = ('<div class="activity bl-yellow" id="mk-mental" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#F2B705;color:#0E1C42;">🧠</div>'
  '<div><div class="activity-title">Mental Math</div><div class="activity-sub">One strategy, three quick problems</div></div></div><div class="activity-body">'
  + tip('atlas', 'Same places together: tens with tens, ones with ones.')
  + model('mental') + '</div></div>')

U.panel('warmup', U.FL + MENTAL + BOARD + win('casks', 'A window into Plantijn\'s print shop') + THINK
  + U.nextbtn('Next: on the Lesson tab, you watch how tenths add and subtract, then take on the punch jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('0.3 L of orange and 0.4 L of cranberry', [
  ('atlas', 'Atlas: same math, new name', '3 + 4 = 7, so 3 tenths and 4 tenths make 7 tenths. Only the name changed.'),
  ('felix', 'Felix: does it make sense?', 'Both amounts are less than half a liter, so together they are less than one liter. 7 liters can\'t be right.'),
  ('hazel', 'Hazel: count the bands', 'Three bands, then four more. Seven bands of one pitcher is seven tenths of a liter: 0.7 L.'),
  ('cora', 'Cora: say it out loud', 'I read 0.3 as "three tenths." Saying it tells me I am counting tenths, so the answer is tenths too.')])

GUIDED = act('mk-guided', '#2DB87A', '🍹', 'Your Turn', 'More pitchers on the punch table',
  '<p style="font-weight:700;">The punch table has <strong>4.1 L</strong> of lemonade in its pitchers. Leo pours in <strong>1.6 L</strong> more. '
  '<strong>Pour it in, then write how much lemonade there is.</strong></p>'
  + tip('cora', 'Pour the whole liter first, then the tenths. Count the full pitchers, then the bands.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 Simon Stevin\'s Rules for Adding and Subtracting Tenths</div>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>Count the tenths.</b> 3 tenths and 4 tenths make 7 tenths, just as 3 apples and 4 apples make 7 apples.</li>'
  '<li><b>Ones go with ones, tenths go with tenths.</b> Add (or subtract) the tenths, then the ones.</li>'
  '<li><b>Line up the decimal points.</b> Write each decimal point right under the one above it, so the ones sit over the ones and the tenths over the tenths.</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> 0.3 + 0.4 is <b>not</b> 0.07. That would be 7 hundredths, a tiny amount. '
  'You added tenths, so the answer is tenths too: 0.7.</div>'
  + tip('sim', 'I wrote a whole little book to say this: with tenths, you work just as you do with whole numbers.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: The Rest of the Party</div>'
  '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. Mia\'s pitcher has 0.7 L of juice. She adds 1.2 L of sparkling water. '
  'Then the guests drink 1.5 L. How much punch is left?</p>'
  '<div class="cw-two" style="align-items:flex-start;"><div style="text-align:center">' + u13.svg_column('0.7', '1.2', '+', '1.9', alt='0.7 plus 1.2 in columns makes 1.9')
  + '<p style="font-weight:800;">Step 1 · Add. Tenths: 7 + 2 = 9. Ones: 0 + 1 = 1. The pitcher has <b>1.9 L</b>.</p></div>'
  '<div style="text-align:center">' + u13.svg_column('1.9', '1.5', '-', '0.4', alt='1.9 minus 1.5 in columns leaves 0.4')
  + '<p style="font-weight:800;">Step 2 · Subtract. Tenths: 9 − 5 = 4. Ones: 1 − 1 = 0. There is <b>0.4 L</b> left.</p></div></div>'
  '<p style="margin:8px 0;font-weight:700;color:#3A4A6B;">Check: the guests drank most of it, so a small amount, less than half a liter, is left. ✓</p></div></div>')

TABLE = act('mk-table', '#3A6B9A', '🧾', 'The Punch Table', 'Job 2 · Two pitchers, written in columns',
  job('Two more pitchers on the punch table. Write each one in columns and work it out: <strong>one is poured together, one is poured out.</strong>',
      ['Pitcher 1: add. Tenths first, then ones.',
       'Pitcher 2: subtract. Tenths first, then ones.'])
  + tip('hazel', 'The decimal points line up in one straight row. That keeps the tenths over the tenths.')
  + model('table'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('Tenths add and subtract the same way as anything else you count: 3 tenths and 4 tenths make 7 tenths, so '
       '0.3 + 0.4 = 0.7. Put ones with ones and tenths with tenths, and line up the decimal points when you write the '
       'numbers in columns. Add or subtract the tenths, then the ones, and check that the answer makes sense.')
PIC = ('<div class="cw-two" style="align-items:center;"><div style="text-align:center">'
  + u13.svg_pitchers(0, 7, 'A pitcher with seven of ten bands filled')
  + '<p style="text-align:center;font-weight:800;">3 tenths + 4 tenths = 7 tenths: <b>0.7 L</b></p></div>'
  '<div style="text-align:center">' + u13.svg_column('0.3', '0.4', '+', '0.7', alt='0.3 plus 0.4 in columns makes 0.7')
  + '<p style="text-align:center;font-weight:800;">Points lined up: tenths over tenths</p></div></div>')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p>' + PIC
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Ana\'s Punch Card: 0.07 L?', 'Job 3 · Find and fix the mistake',
  job('Ana wrote the juice on the punch card: <strong>"0.2 L + 0.5 L = 0.07 L."</strong> '
      '<strong>What went wrong? How much juice is really in the pitcher?</strong>',
      ['Pour 0.2 L and then 0.5 L into the pitcher.',
       'Write how much juice there is.',
       'Then write what Ana did wrong.'])
  + tip('felix', 'Look at the pitcher. Is that a tiny bit of juice, or most of a liter?')
  + model('fix')
  + jbox('fix', '✏️ What was Ana\'s mistake? How do you fix it?', 'Lesson - Ana\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study the party, then the punch table', STUDY + TABLE)
  + U.station(3, 'On your own', 'Fix the punch card, then the big idea', win('proof', 'A window into Plantijn\'s print shop') + FIX + ONEPIC)
  + U.nextbtn('Three punch jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('sim', 'Each time, ask: how many ones, how many tenths, and does my answer make sense?')
  + problem(1, 'Add. Line up the decimal points first.',
      u13.svg_column('2.2', '4.5', '+', alt='2.2 plus 4.5 in columns')
      + part('Problem 1 (a)', '(a) The sum: ' + box('1a', 'Problem 1 a, the sum')))
  + problem(2, 'A water jug at the party holds 8.6 L. The class drinks 3.4 L of it. How much water is left?',
      part('Problem 2 (a)', '(a) Water left: ' + box('2a', 'Problem 2 a, liters left', 'L'))
      + part('Problem 2 (b)', '(b) The number sentence you used: ' + box('2b', 'Problem 2 b, the number sentence')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: Do Tenths Add Like Anything Else?', 'Answer the Essential Question',
      job('Leo says 0.2 L + 0.4 L = 0.06 L. <strong>Prove whether he is right,</strong> using the pitcher.',
          ['Pour 0.2 L, then 0.4 L.',
           'Write how much juice the pitcher holds.',
           'Write your proof: what you counted, and what Leo\'s answer would look like in the pitcher.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: do tenths add like anything else'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window into Plantijn\'s print shop')
  + U.howto('all three punch jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You added and subtracted tenths by counting them. Next, in <strong>Adding Tenths with Regrouping</strong>, '
                 'the tenths add up to ten or more, and you trade ten tenths for one whole liter.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

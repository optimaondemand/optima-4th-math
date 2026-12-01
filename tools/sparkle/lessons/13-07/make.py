# Lesson 4.13.07 · Money, Decimals, and Fractions · the classical-guide layer (Simon Stevin, Plantijn's print shop, Leiden 1585)
# One amount, three names: $3.75 = 375 cents = 3 and 75/100 dollars. Money is written with two digits after the point.
# Centerpieces: the Price Tag Builder (OAOKit.placeTray, coin skin, build mode: the fewest coins) with three typed names,
# and the Checkout (OAOKit.columnForm: add the cart, then subtract from the bill). The wrap closes the unit with the 1792
# half disme: the decimal coins Stevin asked for, about 200 years later. Q4 (week 25): scripts only. The IP wins — notes.md.
# Run: python3 tools/sparkle/build_lesson.py 13-07
import u13
from u12 import frac

U = u13.start(globals(), dict(
  eq_title='A price tag says $3.75. How else could you write that amount?',
  eq_art=u13.svg_tray(3, 7, 5, alt='A coin mat with three dollars, seven dimes and five pennies', coins=True),
  eq_note='A dollar is one whole, a dime is one tenth of a dollar, and a cent is one hundredth. So one amount has three '
          'names: <strong>$3.75</strong>, <strong>375 cents</strong> and <strong>3 ' + frac(75, 100) + ' dollars</strong>.',
  objectives=[('🏷️', '<strong>Write money three ways</strong>: with a dollar sign, in cents, and as a fraction of a dollar.'),
              ('🛒', '<strong>Add prices</strong> to find a total.'),
              ('💵', '<strong>Subtract to find change</strong> from a bill, and check by counting up.')],
  facts=[('$1 = ? cents', '100'), ('$3 = ? cents', '300'), ('$0.62 = ? cents', '62'), ('$0.04 = ? cents', '4'),
         ('$2.50 = ? cents', '250'), ('$4.06 = ? cents', '406'), ('1 cent = 1 over ? of a dollar', '100'),
         ('1 dime = 1 over ? of a dollar', '10'), ('75 + 25', '100'), ('100 − 35', '65')],
  facts_title='Cents and Dollars',
  turnin=['I finished all three shopping jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I wrote money with two digits after the decimal point and checked my change by counting up.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: Who Read the Tag Right?', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🎁</span><p>The party game costs <strong>$3.75</strong>. '
  'Leo says, "It costs 3 dollars and 75 cents." Ana says, "It costs 375 cents." Mia says, "It costs 3 ' + frac(75, 100) + ' dollars." '
  '<strong>Who read the price tag correctly?</strong> Build the price with the fewest coins, then write it all three ways.</p></div>'
  + jbox('notice', '👀 What do you notice about the three answers? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('sim', 'Dollars are wholes, dimes are tenths, pennies are hundredths. Build it, then read it three ways.')
  + model('think'), cls='bl-yellow')

MENTAL = ('<div class="activity bl-yellow" id="mk-mental" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#F2B705;color:#0E1C42;">🧠</div>'
  '<div><div class="activity-title">Mental Math</div><div class="activity-sub">One strategy, three quick problems</div></div></div><div class="activity-body">'
  + tip('felix', 'Count up in cents to the next whole dollar.')
  + model('mental') + '</div></div>')

U.panel('warmup', U.FL + MENTAL + BOARD + win('price', 'A window into Plantijn\'s print shop') + THINK
  + U.nextbtn('Next: on the Lesson tab, you watch the checkout, then take on the shopping jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('the $3.75 party game', [
  ('cora', 'Cora: two digits for cents', 'A cent is one hundredth of a dollar. That is why prices always have two digits after the decimal point.'),
  ('hazel', 'Hazel: picture the coins', 'When I see $3.75, I picture 3 dollar coins, 7 dimes and 5 pennies on the counter.'),
  ('atlas', 'Atlas: cents are hundredths', 'The cents part is always a number of hundredths. 75 cents is ' + frac(75, 100) + ' of a dollar.'),
  ('felix', 'Felix: count up for change', 'At the checkout I add the prices, then count up from the total to the bill I paid with. That is my change.')])

GUIDED = act('mk-guided', '#2DB87A', '🏷️', 'Your Turn', 'The balloon bundle',
  '<p style="font-weight:700;">A bundle of balloons costs <strong>4 dollars and 60 cents</strong>. '
  '<strong>Build it with the fewest coins, then write it three ways.</strong></p>'
  + tip('cora', 'Sixty cents is 6 dimes. Write two digits after the point, even when the pennies place is 0.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

TABLE = ('<table class="mk-table" style="width:100%;border-collapse:collapse;font-weight:700;margin:8px 0;text-align:center">'
  '<tr style="background:#EEF3FB"><th>Coins</th><th>Dollars</th><th>Cents</th><th>Fraction of a dollar</th></tr>'
  '<tr><td>7 dimes, 5 pennies</td><td>$0.75</td><td>75¢</td><td>' + frac(75, 100) + '</td></tr>'
  '<tr><td>3 dollars, 4 dimes</td><td>$3.40</td><td>340¢</td><td>3 ' + frac(40, 100) + ' = 3 ' + frac(4, 10) + '</td></tr>'
  '<tr><td>1 dollar, 8 pennies</td><td>$1.08</td><td>108¢</td><td>1 ' + frac(8, 100) + '</td></tr>'
  '<tr><td>5 dimes</td><td>$0.50</td><td>50¢</td><td>' + frac(50, 100) + ' = ' + frac(5, 10) + ', half a dollar</td></tr></table>')
KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 Simon Stevin\'s Rules for Money</div>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>Dollars are ones, dimes are tenths, pennies (cents) are hundredths.</b></li>'
  '<li><b>Write money with a dollar sign and two digits after the point:</b> $0.50, not $0.5. $4.07 has no dimes, so the tenths digit is 0.</li>'
  '<li><b>Cents are hundredths of a dollar:</b> 75 cents is ' + frac(75, 100) + ' of a dollar.</li>'
  '<li><b>Add and subtract money like any decimals:</b> line up the points, start with the pennies, and regroup when you need to. Check change by counting up.</li></ol>'
  '<p style="font-weight:800;margin:10px 0 2px">One amount, three names:</p>' + TABLE
  + '<div class="cw-aside"><b>Watch out.</b> 3 cents is ' + frac(3, 100) + ' of a dollar, not ' + frac(3, 10) + '. '
  + frac(3, 10) + ' of a dollar would be 30 cents.</div>'
  + tip('sim', 'I asked for coins split in tens. Your dimes and cents are exactly that.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: The Party Budget</div>'
  '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. Mia has $10.00. She buys the party game for $3.75 and a pack of cups for $2.48. How much money does she have left?</p>'
  '<div class="cw-two" style="align-items:center;"><div style="text-align:center">'
  + u13.svg_column('3.75', '2.48', '+', '6.23', carry=(1, 2), alt='3.75 plus 2.48 in columns with two carries makes 6.23')
  + u13.svg_column('10.00', '6.23', '-', '3.77', tops={3: '0', 2: '9', 1: '9', 0: '10'}, alt='10.00 minus 6.23 in columns: the 10 broken into 9 dollars, 9 dimes and 10 pennies, leaves 3.77')
  + '</div><div><ol style="font-weight:700;"><li>Add: $3.75 + $2.48. Pennies 13 (trade), dimes 12 (trade), dollars 6. Total <b>$6.23</b>.</li>'
  '<li>Write $10 as $10.00. Break it into 9 dollars and 10 dimes, then a dime into 10 pennies: 9 dollars, 9 dimes, 10 pennies.</li>'
  '<li>$10.00 − $6.23 = <b>$3.77</b> left: 377¢, or 3 ' + frac(77, 100) + ' dollars.</li>'
  '<li>Count up to check: $6.23 + $3.77 = $10.00. ✓</li></ol></div></div></div></div>')

CHECKOUT = act('mk-checkout', '#3A6B9A', '🧾', 'The Checkout', 'Job 2 · Add the cart, then make change',
  job('Mia buys a juice box for <strong>$0.75</strong> and a sandwich for <strong>$3.40</strong>. She pays with a <strong>$5 bill</strong>. '
      '<strong>Find the total, then her change.</strong>',
      ['Add the cart in columns: pennies first, and trade ten dimes for a dollar.',
       'Write $5 as $5.00, then subtract your total. Break a dollar, then a dime.'])
  + tip('felix', 'Count up from the total to $5.00 to check the change.')
  + model('checkout'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('Money is a decimal. Dollars are ones, dimes are tenths and cents are hundredths, so one amount has three names: '
       '$3.75 = 375 cents = 3 and 75 hundredths dollars. Money always has two digits after the point. Add and subtract '
       'money the same way you add and subtract any decimals: line up the points, start with the pennies, regroup when '
       'you need to, and check change by counting up.')
PIC = ('<div class="cw-two" style="align-items:center;"><div style="text-align:center">'
  + u13.svg_tray(3, 7, 5, alt='A coin mat: 3 dollars, 7 dimes, 5 pennies', coins=True)
  + '<p style="text-align:center;font-weight:800;">$3.75 = 375¢ = 3 ' + frac(75, 100) + ' dollars</p></div>'
  '<div style="text-align:center">' + u13.svg_column('5.00', '4.15', '-', '0.85', tops={2: '4', 1: '9', 0: '10'}, alt='5.00 minus 4.15 leaves 0.85')
  + '<p style="text-align:center;font-weight:800;">Change: subtract like any decimals</p></div></div>')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p>' + PIC
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Leo\'s Price Tag: $4.7?', 'Job 3 · Find and fix the mistake',
  job('The streamers cost <strong>4 dollars and 7 cents</strong>. Leo wrote the tag as <strong>$4.7</strong> and as '
      '<strong>4 ' + frac(7, 10) + ' dollars</strong>. <strong>What went wrong? Write the price correctly three ways.</strong>',
      ['Build the price with the fewest coins.',
       'Write it three ways.',
       'Then write what Leo did wrong.'])
  + tip('hazel', 'Look at the dimes on the mat. How many are there? What goes in the tenths place?')
  + model('fix')
  + jbox('fix', '✏️ What was Leo\'s mistake? How do you fix it?', 'Lesson - Leo\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study the party budget, then the checkout', STUDY + CHECKOUT)
  + U.station(3, 'On your own', 'Fix the price tag, then the big idea', win('note', 'A window into Plantijn\'s print shop') + FIX + ONEPIC)
  + U.nextbtn('Three shopping jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('sim', 'Before each one, ask: how many whole dollars? How many cents?')
  + problem(1, 'Write $2.06 as a mixed number of dollars.',
      part('Problem 1 (a)', '(a) Whole dollars: ' + box('1a', 'Problem 1 a, whole dollars'))
      + part('Problem 1 (b)', '(b) The fraction part: how many hundredths of a dollar? ' + box('1b', 'Problem 1 b, hundredths of a dollar', 'hundredths')))
  + problem(2, 'Ana buys a muffin for $1.65 and milk for $0.90. She pays with a $5 bill. How much change does she get?',
      part('Problem 2 (a)', '(a) The total: $' + box('2a', 'Problem 2 a, the total in dollars'))
      + part('Problem 2 (b)', '(b) Her change: $' + box('2b', 'Problem 2 b, the change in dollars')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: 50 Cents or 5 Cents?', 'Answer the Essential Question',
      job('Jo sees a tag that says <strong>$0.50</strong>. She says, "That is 5 cents. The 0 at the end doesn\'t count." '
          '<strong>Prove how much $0.50 really is,</strong> using the coin mat and three names.',
          ['Build $0.50 with the fewest coins.',
           'Write it in cents and as a fraction of a dollar.',
           'Write your proof: what the 5 stands for, and why money keeps the 0.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: 50 cents or 5 cents'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window into Plantijn\'s print shop')
  + U.howto('all three shopping jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You can add and subtract tenths and hundredths, regroup both ways, and work with money. Next comes the '
                 '<strong>Unit 13 assessment</strong>. Then Unit 14 opens with <strong>Multiplying Tenths and Hundredths</strong>: '
                 'what if you buy 4 juice boxes at $0.75 each?', sub='Unit 13 complete')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

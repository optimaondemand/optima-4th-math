# Lesson 4.13.04 · Adding Hundredths · the classical-guide layer (Simon Stevin, Plantijn's print shop, Leiden 1585)
# Add hundredths like pennies, tenths like dimes, ones like dollars: smallest place first, trade 10 for 1 in the next place.
# Centerpiece: the Coin Mat (OAOKit.placeTray, coin skin, add mode) linked to the column form. Gaps closed before the
# Concept Check: fill the zero (a tenths number plus a hundredths number) and tenths plus hundredths (MA.4.FR.2.3).
# The IP wins — see notes.md. Run: python3 tools/sparkle/build_lesson.py 13-04
import u13

U = u13.start(globals(), dict(
  eq_title='How do you add hundredths?',
  eq_art=u13.svg_tray(0, 3, 5, alt='A coin mat: three dimes and five pennies', coins=True),
  eq_note='Money shows the places: a <strong>dollar</strong> is one whole, a <strong>dime</strong> is one tenth of a dollar, '
          'a <strong>penny</strong> is one hundredth of a dollar. Add the pennies first, then the dimes, then the dollars, '
          'and trade ten for one whenever a place fills.',
  objectives=[('🪙', '<strong>Use coins to see the places:</strong> dollars are ones, dimes are tenths, pennies are hundredths.'),
              ('➕', '<strong>Add hundredths</strong>, starting with the smallest place.'),
              ('🔁', '<strong>Regroup</strong>: 10 hundredths make 1 tenth, and 10 tenths make 1 one.')],
  facts=[('3 dimes = ? cents', '30'), ('7 dimes = ? cents', '70'), ('10 pennies = ? dime', '1'), ('4 dimes 6 pennies = ? cents', '46'),
         ('0.54 = ? hundredths', '54'), ('0.3 = ? hundredths', '30'), ('25 + 32', '57'), ('38 + 41', '79'), ('52 + 29', '81'), ('66 + 17', '83')],
  facts_title='Coins and Hundredths',
  turnin=['I finished all three coin-jar jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I added the smallest place first and traded whenever a place made ten.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub
frac = u13.frac

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: The Party Jar', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🫙</span><p>The class is collecting coins for party supplies. '
  'Ana puts <strong>0.35</strong> dollars in the jar: 3 dimes and 5 pennies. Leo puts in <strong>0.42</strong> dollars. '
  '<strong>How much is in the jar now?</strong></p></div>'
  '<p class="cw-aside">A <b>dime</b> is one tenth of a dollar (0.1). A <b>penny</b> is one <b>hundredth</b> of a dollar (0.01), because 100 pennies make a dollar.</p>'
  + jbox('notice', '👀 What do you notice about the coins? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('sim', 'Put Leo\'s coins on the mat: pennies first, then dimes. Then read the mat.')
  + model('think'), cls='bl-yellow')

MENTAL = ('<div class="activity bl-yellow" id="mk-mental" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#F2B705;color:#0E1C42;">🧠</div>'
  '<div><div class="activity-title">Mental Math</div><div class="activity-sub">One strategy, three quick problems</div></div></div><div class="activity-body">'
  + tip('felix', 'Ones first. If they make ten or more, the ten joins the tens.')
  + model('mental') + '</div></div>')

U.panel('warmup', U.FL + MENTAL + BOARD + win('purse', 'A window into Plantijn\'s print shop') + THINK
  + U.nextbtn('Next: on the Lesson tab, you watch pennies and dimes trade up, then take on the coin-jar jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('0.35 dollars and 0.42 dollars', [
  ('atlas', 'Atlas: the same trade, one place over', '10 pennies make 1 dime, and 10 dimes make 1 dollar. Today no place reaches ten: 7 dimes and 7 pennies.'),
  ('felix', 'Felix: smallest place first', 'Pennies first: 5 and 2 make 7. Then dimes: 3 and 4 make 7. That is 0.77.'),
  ('hazel', 'Hazel: count it in cents', '35 cents and 42 cents make 77 cents. That is 77 hundredths of a dollar: 0.77.'),
  ('cora', 'Cora: two ways to say it', '0.77 is 7 tenths and 7 hundredths, or 77 hundredths. Both are right.')])

GUIDED = act('mk-guided', '#2DB87A', '🪙', 'Your Turn', 'Two jars together',
  '<p style="font-weight:700;">One jar has <strong>2.48</strong> dollars. The other has <strong>1.75</strong> dollars. '
  '<strong>Put the second jar\'s coins on the mat, trade when a place fills, and write it in the column.</strong></p>'
  + tip('cora', 'Two trades this time. Each trade opens a box above the next place: write the 1 you traded.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 Simon Stevin\'s Rules for Adding Hundredths</div>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>Line up the decimal points.</b> If one number has only tenths, <b>write a 0</b> in its hundredths place: 1.6 = 1.60.</li>'
  '<li><b>Add the smallest place first:</b> hundredths, then tenths, then ones.</li>'
  '<li><b>If a place makes ten or more, trade</b>: 10 hundredths → 1 tenth, 10 tenths → 1 one. Write the 1 above the next place.</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> 7 pennies is 0.07, not 0.7. 0.7 would be 7 dimes, which is 70 cents. '
  'The 0 holds the tenths place open so the 7 lands in the hundredths place.</div>'
  + tip('sim', 'Ten pennies make a dime, ten dimes a dollar. The same rule in every place, as my book says.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: Party Plates</div>'
  '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. The class spends 1.67 dollars on cups and 2.58 dollars on plates. How much is that together?</p>'
  '<div class="cw-two" style="align-items:center;"><div style="text-align:center">' + u13.svg_column('1.67', '2.58', '+', '4.25', carry=(1, 2), alt='1.67 plus 2.58 in columns with carried 1s above the tenths and the ones makes 4.25')
  + '</div><div><ol style="font-weight:700;"><li>Estimate: about 2 and about 3 make about 5, a little less.</li>'
  '<li>Hundredths: 7 + 8 = 15. Write 5, trade 10 hundredths for 1 tenth.</li>'
  '<li>Tenths: 6 + 5 + 1 = 12. Write 2, trade 10 tenths for 1 one.</li>'
  '<li>Ones: 1 + 2 + 1 = 4. Together: <b>4.25</b> dollars. ✓</li></ol></div></div></div></div>')

LEDGER = act('mk-ledger', '#3A6B9A', '📒', 'The Coin Jar Ledger', 'Job 2 · Tenths and hundredths together',
  job('Two lines for the party ledger. <strong>One adds tenths to hundredths; one adds a tenths number to a hundredths number.</strong>',
      ['Line 1: ' + frac(7, 10) + ' and ' + frac(2, 100) + '. Shade 7 columns (tenths) and 2 more squares (hundredths) on the board, then write the total.',
       'Line 2: 1.6 and 0.25 in columns. 1.6 has no hundredths: write a 0 in its hundredths place first.'])
  + tip('hazel', 'A column of the board is one tenth, like a dime. A single square is one hundredth, like a penny.')
  + model('ledger'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('Add hundredths the way you add coins: pennies are hundredths, dimes are tenths and dollars are ones. Line up the '
       'decimal points, and write a 0 in an empty hundredths place so both numbers have the same places. Add the smallest '
       'place first; if a place makes ten or more, trade ten for one in the next place to the left and write that 1 above it. '
       '0.35 + 0.42 is 7 dimes and 7 pennies: 0.77.')
PIC = ('<div class="cw-two" style="align-items:center;"><div style="text-align:center">'
  + u13.svg_tray(0, 7, 7, alt='A coin mat with seven dimes and seven pennies', coins=True)
  + '<p style="text-align:center;font-weight:800;">7 dimes and 7 pennies: <b>0.77</b></p></div>'
  '<div style="text-align:center">' + u13.svg_column('0.35', '0.42', '+', '0.77', alt='0.35 plus 0.42 in columns makes 0.77')
  + '<p style="text-align:center;font-weight:800;">Smallest place first</p></div></div>')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p>' + PIC
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Leo\'s Jar Count: 0.34?', 'Job 3 · Find and fix the mistake',
  job('The jar had 0.29 dollars. Mia added 0.5 dollars, and Leo wrote <strong>"0.29 + 0.5 = 0.34."</strong> '
      '<strong>What went wrong? How much is really in the jar?</strong>',
      ['Put 0.5 dollars on the mat: 0.5 is 5 dimes.',
       'Write the column. 0.5 has no hundredths: write the 0.',
       'Then write what Leo did wrong.'])
  + tip('felix', 'Think coins: 0.5 is 5 dimes. Did Leo add them to the dimes, or to the pennies?')
  + model('fix')
  + jbox('fix', '✏️ What was Leo\'s mistake? How do you fix it?', 'Lesson - Leo\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study the plates, then the ledger', STUDY + LEDGER)
  + U.station(3, 'On your own', 'Fix the jar count, then the big idea', win('note', 'A window into Plantijn\'s print shop') + FIX + ONEPIC)
  + U.nextbtn('Three coin-jar jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('sim', 'Each time, ask: did any place make ten or more?')
  + problem(1, 'Add. Line up the decimal points first.',
      u13.svg_column('0.56', '0.27', '+', alt='0.56 plus 0.27 in columns')
      + part('Problem 1 (a)', '(a) The sum: ' + box('1a', 'Problem 1 a, the sum')))
  + problem(2, 'A bean plant grew 0.65 m in May and 0.48 m in June. How much did it grow in all?',
      part('Problem 2 (a)', '(a) How much it grew: ' + box('2a', 'Problem 2 a, meters', 'm')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: Why Start with the Hundredths?', 'Answer the Essential Question',
      job('Ana adds 0.37 + 0.26 starting with the tenths. She writes 5 tenths first, then finds 13 hundredths and has to go back. '
          '<strong>Prove why it is easier to start with the hundredths,</strong> using the mat.',
          ['Put 0.26 on top of the 0.37 on the mat: pennies first.',
           'Write the column and the total.',
           'Write your proof: what the pennies did, and what that changed in the tenths.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: why start with the hundredths'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window into Plantijn\'s print shop')
  + U.howto('all three coin-jar jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You added hundredths, smallest place first. After the Concept Check, in <strong>Subtracting from 1 and 0.1</strong>, '
                 'you make change: break a dollar into dimes, and a dime into pennies.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

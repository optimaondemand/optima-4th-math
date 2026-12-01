# Lesson 4.13.05 · Subtracting from 1 and 0.1 · the classical-guide layer (Simon Stevin, Plantijn's print shop, Leiden 1585)
# Write 1 as 1.00 and 0.1 as 0.10; break a whole into tenths and a tenth into hundredths, then take away. Pairs that make 1
# have tenths that make 9 and hundredths that make 10. Centerpiece: Party Store make-change (OAOKit.placeTray, coin skin,
# take mode) linked to the column form. Q4 (week 25): scripts only. The IP wins — see notes.md.
# Run: python3 tools/sparkle/build_lesson.py 13-05
import u13

U = u13.start(globals(), dict(
  eq_title='How do you take some away from just one coin?',
  eq_art=u13.svg_tray(1, 0, 0, alt='A coin mat with one dollar and no dimes or pennies', coins=True),
  eq_note='One dollar is the same as 10 dimes, or 100 pennies. Write it as <strong>1.00</strong>, then '
          '<strong>break</strong> the dollar into dimes and a dime into pennies until you can take some away.',
  objectives=[('🔨', '<strong>Break 1 into 10 tenths</strong>, and break 1 tenth into 10 hundredths.'),
              ('➖', '<strong>Subtract from 1 and from 0.1</strong>, written as 1.00 and 0.10.'),
              ('🎯', '<strong>Spot the pattern</strong>: numbers that make 1 have tenths that make 9 and hundredths that make 10.')],
  facts=[('3 + ? = 10', '7'), ('6 + ? = 10', '4'), ('8 + ? = 10', '2'), ('1 + ? = 10', '9'), ('30 + ? = 100', '70'),
         ('80 + ? = 100', '20'), ('50 + ? = 100', '50'), ('1 dollar = ? dimes', '10'), ('1 dime = ? pennies', '10'), ('1 dollar = ? pennies', '100')],
  facts_title='Make 10 and Make 100',
  turnin=['I finished all three party-store jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I wrote 1 as 1.00 (or 0.1 as 0.10) and checked by counting up.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: One Coin', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🎈</span><p>Mia wants a balloon that costs <strong>35 cents</strong>, which is 0.35 dollars. '
  'All she has is <strong>one $1 coin</strong>. She pays with it, and the store gives her <strong>change</strong>: the money back. '
  '<strong>How much change should Mia get?</strong></p></div>'
  + jbox('notice', '👀 What do you notice about Mia\'s coin? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('sim', 'You can\'t pay 35 cents out of one coin until you break it. Break the dollar, then a dime.')
  + model('think'), cls='bl-yellow')

MENTAL = ('<div class="activity bl-yellow" id="mk-mental" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#F2B705;color:#0E1C42;">🧠</div>'
  '<div><div class="activity-title">Mental Math</div><div class="activity-sub">One strategy, three quick problems</div></div></div><div class="activity-body">'
  + tip('felix', 'Count up to the next ten, then on to 100.')
  + model('mental') + '</div></div>')

U.panel('warmup', U.FL + MENTAL + BOARD + win('coin', 'A window into Plantijn\'s print shop') + THINK
  + U.nextbtn('Next: on the Lesson tab, you watch one coin broken down, then take on the party-store jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('a 35-cent balloon, paid with one dollar', [
  ('atlas', 'Atlas: a pattern', '0.35 and 0.65 make 1. The tenths make 9 (3 + 6) and the hundredths make 10 (5 + 5).'),
  ('felix', 'Felix: count up', 'From 35 cents, 5 more is 40 cents, and 60 more is a dollar. 5 + 60 = 65 cents: 0.65.'),
  ('hazel', 'Hazel: the cashier\'s drawer', 'I picture swapping the dollar for 10 dimes, then one dime for 10 pennies. Same money, smaller pieces.'),
  ('cora', 'Cora: write the zeros', '1 is the same as 1.00. Writing the zeros gives me a tenths place and a hundredths place to work with.')])

GUIDED = act('mk-guided', '#2DB87A', '🛍️', 'Your Turn', 'Change for a party hat',
  '<p style="font-weight:700;">A party hat costs <strong>0.18</strong> dollars. Leo pays with one dollar. '
  '<strong>Break the dollar, pay the store, and write it in the column.</strong></p>'
  + tip('cora', 'Break the dollar into dimes. You need pennies too, so break one dime.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 Simon Stevin\'s Rules for Taking from One</div>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>To subtract from 1, write it as 1.00.</b> Break the 1 into 10 tenths. If you need hundredths, break 1 of those tenths into 10 hundredths: now 9 tenths and 10 hundredths.</li>'
  '<li><b>To subtract from 0.1, write it as 0.10</b> and break the tenth into 10 hundredths.</li>'
  '<li><b>Check by counting up</b> from the number you took away to 1.</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> Don\'t take each digit from 10. After you break one tenth into hundredths, only 9 tenths are left, '
  'so the tenths make 9 and the hundredths make 10.</div>'
  + tip('sim', 'One coin broken into ten, and one of those into ten again. The same coin, smaller pieces.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: Change for Napkins</div>'
  '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. Mia buys napkins for 0.54 dollars with a $1 coin. How much change does she get?</p>'
  '<div class="cw-two" style="align-items:center;"><div style="text-align:center">' + u13.svg_column('1.00', '0.54', '-', '0.46', tops={2: '0', 1: '9', 0: '10'}, alt='1.00 minus 0.54 in columns: 0 ones, 9 tenths, 10 hundredths, leaves 0.46')
  + '</div><div><ol style="font-weight:700;"><li>Write 1 as 1.00.</li>'
  '<li>Break the 1 into 10 tenths, and 1 tenth into 10 hundredths: 0 ones, 9 tenths, 10 hundredths.</li>'
  '<li>Hundredths: 10 − 4 = 6. Tenths: 9 − 5 = 4. Change: <b>0.46</b>.</li>'
  '<li>Count up to check: 0.54 + 0.46 = 1.00. ✓</li></ol></div></div></div></div>')

PATTERN = act('mk-pattern', '#3A6B9A', '🎯', 'Atlas\'s Pattern', 'Job 2 · Pairs that make 1 (and 0.1)',
  job('Find the missing number in each pair. Then look for Atlas\'s pattern in your answers.',
      ['Pairs that make 1: the tenths make 9 and the hundredths make 10. If there are no hundredths, the tenths make 10.',
       'The last pair makes 0.1: think of a dime as 10 pennies.'])
  + tip('atlas', 'Check each pair with the board in your head: 100 squares in all.')
  + model('pattern'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('To subtract from 1, write it as 1.00 and break it down: 1 whole is 10 tenths, and one of those tenths is 10 '
       'hundredths, so 1 is the same as 9 tenths and 10 hundredths. To subtract from 0.1, write it as 0.10: 10 hundredths. '
       'Then take away and check by counting up. That is why numbers that make 1, like 0.35 and 0.65, have tenths that '
       'make 9 and hundredths that make 10.')
PIC = ('<div class="cw-two" style="align-items:center;"><div style="text-align:center">'
  + u13.svg_tray(0, 9, 10, alt='A coin mat with nine dimes and ten pennies', coins=True)
  + '<p style="text-align:center;font-weight:800;">$1 = 9 dimes and 10 pennies</p></div>'
  '<div style="text-align:center">' + u13.svg_column('1.00', '0.35', '-', '0.65', tops={2: '0', 1: '9', 0: '10'}, alt='1.00 minus 0.35 leaves 0.65')
  + '<p style="text-align:center;font-weight:800;">Tenths make 9, hundredths make 10</p></div></div>')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p>' + PIC
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Ana\'s Change: 0.67?', 'Job 3 · Find and fix the mistake',
  job('Ana bought streamers for 0.43 dollars with a $1 coin. She says her change is <strong>0.67</strong>, because 10 − 3 = 7 and 10 − 4 = 6. '
      '<strong>What did she forget? How much change is right?</strong>',
      ['Break the dollar and a dime, and pay the store 0.43.',
       'Write the column with the new digits.',
       'Then write what Ana forgot.'])
  + tip('felix', 'Count up from 0.43 to 1. Do you get 0.67?')
  + model('fix')
  + jbox('fix', '✏️ What did Ana forget? How do you fix it?', 'Lesson - Ana\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study the change, then Atlas\'s pattern', STUDY + PATTERN)
  + U.station(3, 'On your own', 'Fix the change, then the big idea', win('note', 'A window into Plantijn\'s print shop') + FIX + ONEPIC)
  + U.nextbtn('Three party-store jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('sim', 'Each time, ask: what do I need to break so I can take this away?')
  + problem(1, '0.1 − 0.05 = ?',
      part('Problem 1 (a)', '(a) The difference: ' + box('1a', 'Problem 1 a, the difference')))
  + problem(2, 'Ana has a ribbon that is 1 m long. She cuts off 0.15 m to tie a balloon. How much ribbon is left?',
      part('Problem 2 (a)', '(a) Ribbon left: ' + box('2a', 'Problem 2 a, meters', 'm'))
      + part('Problem 2 (b)', '(b) Your check by counting up: ' + box('2b', 'Problem 2 b, the check')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: Why Do the Tenths Make 9?', 'Answer the Essential Question',
      job('Jo pays for a 0.24-dollar card with one dollar. She says the change is 0.86, because 10 − 2 = 8 and 10 − 4 = 6. '
          '<strong>Prove what the change really is, and why the tenths make 9,</strong> using the coin mat.',
          ['Break the dollar into dimes, and one dime into pennies.',
           'Pay 0.24 and write the change.',
           'Write your proof: how many dimes were left after you broke one into pennies.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: why do the tenths make 9'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window into Plantijn\'s print shop')
  + U.howto('all three party-store jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You took amounts away from 1 and from 0.1. Next, in <strong>Subtracting Hundredths</strong>, '
                 'you start with any amount and break a one or a tenth only when you run short.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

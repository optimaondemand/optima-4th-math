# Lesson 4.13.03 · Subtracting Tenths with Regrouping · the classical-guide layer (Simon Stevin, Plantijn's print shop, Leiden 1585)
# When there aren't enough tenths to take away, break one whole into ten tenths. Centerpiece: the Break-a-Liter Tray
# (OAOKit.placeTray, take mode) linked to the column form: pouring out stops when the loose tenths run out until the
# student breaks a liter, and the break strikes the digits in the column. The IP wins — see notes.md.
# Run: python3 tools/sparkle/build_lesson.py 13-03
import u13

U = u13.start(globals(), dict(
  eq_title='What do you do when there aren\'t enough tenths to take away?',
  eq_art=u13.svg_tray(1, 3, alt='A counting tray: one whole liter and three loose tenths'),
  eq_note='Breaking a whole into <strong>ten tenths</strong> doesn\'t change how much there is. It gives you '
          'enough tenths to take some away. 1.3 is 1 whole and 3 tenths, or 13 tenths.',
  objectives=[('🔨', '<strong>Break 1 whole into 10 tenths</strong> when there aren\'t enough tenths to take away.'),
              ('🥤', '<strong>Subtract tenths with regrouping</strong>, crossing out and writing the new digits.'),
              ('✅', '<strong>Check by adding</strong>: the answer plus what you took away gives back the start.')],
  facts=[('12 − 5', '7'), ('13 − 8', '5'), ('11 − 4', '7'), ('14 − 6', '8'), ('15 − 9', '6'),
         ('16 − 8', '8'), ('1 one = ? tenths', '10'), ('2 ones = ? tenths', '20'), ('1.6 = ? tenths', '16'), ('2.5 = ? tenths', '25')],
  facts_title='Take Away from Teens',
  turnin=['I finished all three short-cask jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'When there weren\'t enough tenths, I broke a whole and checked by adding back.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: Not Enough Tenths', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🍹</span><p>The pitcher has <strong>1.3 L</strong> of punch: one full liter '
  'and 3 tenths. Mia needs to pour out <strong>0.5 L</strong> for the first guests. There are only 3 loose tenths. '
  '<strong>How much punch will be left?</strong></p></div>'
  + jbox('notice', '👀 What do you notice about the tenths? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('sim', 'Pour out one tenth at a time. When the loose tenths run out, break a whole liter into ten.')
  + model('think'), cls='bl-yellow')

MENTAL = ('<div class="activity bl-yellow" id="mk-mental" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#F2B705;color:#0E1C42;">🧠</div>'
  '<div><div class="activity-title">Mental Math</div><div class="activity-sub">One strategy, three quick problems</div></div></div><div class="activity-body">'
  + tip('atlas', 'Take away down to ten, then take away the rest.')
  + model('mental') + '</div></div>')

U.panel('warmup', U.FL + MENTAL + BOARD + win('short', 'A window into Plantijn\'s print shop') + THINK
  + U.nextbtn('Next: on the Lesson tab, you watch a whole break into tenths, then take on the short-cask jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('1.3 L of punch, and 0.5 L poured out', [
  ('atlas', 'Atlas: like a ten into ones', 'For 13 − 5 I break a ten into ones. Here I break a whole into tenths: 13 tenths take away 5 tenths is 8 tenths.'),
  ('felix', 'Felix: add back to check', 'My answer, 0.8, plus the 0.5 poured out should give back 1.3. It does.'),
  ('hazel', 'Hazel: pour into small cups', 'I picture the full liter poured into ten little cups. Same punch, smaller pieces I can hand out.'),
  ('cora', 'Cora: same amount, new pieces', '1.3 is 1 whole and 3 tenths, or 13 tenths. Breaking the whole doesn\'t change how much punch there is.')])

GUIDED = act('mk-guided', '#2DB87A', '🔨', 'Your Turn', 'Pouring out for the guests',
  '<p style="font-weight:700;">The punch table has <strong>8.1 L</strong>. The guests drink <strong>3.4 L</strong>. '
  '<strong>Pour it out on the tray, break a liter when you run short, and write it in the column.</strong></p>'
  + tip('cora', 'When you break a liter on the tray, the column crosses out the ones and opens boxes for the new digits.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 Simon Stevin\'s Rules for Breaking a Whole</div>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>Look at the tenths first.</b> Are there enough on top to take away?</li>'
  '<li>If not, <b>regroup: break 1 whole into 10 tenths.</b> Cross out the ones digit and write one less; cross out the tenths digit and write ten more.</li>'
  '<li><b>Subtract the tenths, then the ones.</b> Check by adding your answer to what you took away.</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> Never flip the digits. In 1.3 − 0.5, the 5 tenths come out of the 3 tenths, not the other way. '
  'Flipping them gives 1.2 L left, almost all of it, after half a liter was poured out. That can\'t be right.</div>'
  + tip('sim', 'A whole cask poured into ten small jugs is still the same wine.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: The Big Punch Bowl</div>'
  '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. The punch bowl holds 6.2 L. The guests drink 3.7 L. How much is left?</p>'
  '<div class="cw-two" style="align-items:center;"><div style="text-align:center">' + u13.svg_column('6.2', '3.7', '-', '2.5', tops={1: '5', 0: '12'}, alt='6.2 minus 3.7 in columns: the 6 crossed out to 5, the 2 crossed out to 12, leaves 2.5')
  + '</div><div><ol style="font-weight:700;"><li>Tenths: 2 tenths, and 7 to take away. Not enough.</li>'
  '<li>Break 1 whole into 10 tenths: 5 ones and 12 tenths. Same amount.</li>'
  '<li>Tenths: 12 − 7 = 5. Ones: 5 − 3 = 2. <b>2.5 L</b> left.</li>'
  '<li>Check by adding: 2.5 + 3.7 = 6.2. ✓</li></ol></div></div></div></div>')

BAR = ('<svg viewBox="0 0 300 70" class="mk-svg" role="img" aria-label="A bar for 8 meters, split into 2.7 meters and an unknown part" style="max-width:320px">'
       '<rect x="10" y="22" width="280" height="24" fill="#fff" stroke="#0E2A4A" stroke-width="2"/><rect x="10" y="22" width="94" height="24" fill="#D6F2FB" stroke="#0E2A4A" stroke-width="2"/>'
       '<text x="150" y="15" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="13" fill="#0E2A4A">8 m</text>'
       '<text x="57" y="39" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="12" fill="#0E2A4A">2.7 m</text>'
       '<text x="197" y="39" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="15" fill="#C2415B">?</text></svg>')
TABLE = act('mk-table', '#3A6B9A', '🧾', 'The Streamer Table', 'Job 2 · Two streamers, in columns',
  job('The class is cutting party streamers, in meters. Work each one in columns. '
      '<strong>Break a whole only when there aren\'t enough tenths.</strong>',
      ['Streamer 1: 9.1 m, and 4.6 m cut off. Are there enough tenths on top?',
       'Streamer 2: 8 m, and 2.7 m cut off. 8 has no tenths: fill the empty place with a 0 first. The bar shows the parts.'])
  + tip('hazel', 'Drag the top ones digit onto the tenths to break it. The column crosses it out; you write the new numbers.')
  + model('table') + '<p style="font-weight:700;margin:6px 0 2px;">Streamer 2 as a bar (optional, to help you see it):</p>' + BAR,
  cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('When there aren\'t enough tenths on top to take away, regroup: break one whole into ten tenths. It is the same '
       'amount in smaller pieces, so 1.3 is also 13 tenths. Cross out the ones digit and write one less, cross out the '
       'tenths digit and write ten more, then subtract the tenths and the ones. 13 tenths take away 5 tenths is 8 tenths, '
       'so 1.3 − 0.5 = 0.8. Check by adding: 0.8 + 0.5 = 1.3.')
PIC = ('<div class="cw-two" style="align-items:center;"><div style="text-align:center">'
  + u13.svg_tray(0, 13, alt='A tray with thirteen loose tenths after one whole was broken')
  + '<p style="text-align:center;font-weight:800;">1 whole and 3 tenths = 13 tenths</p></div>'
  '<div style="text-align:center">' + u13.svg_column('1.3', '0.5', '-', '0.8', tops={1: '0', 0: '13'}, alt='1.3 minus 0.5 in columns: the 1 crossed out to 0, the 3 to 13, leaves 0.8')
  + '<p style="text-align:center;font-weight:800;">Break, then subtract</p></div></div>')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p>' + PIC
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Nora\'s Punch Card: 2.5 L?', 'Job 3 · Find and fix the mistake',
  job('The pitcher had 3.1 L, and 1.6 L was poured out. Nora wrote <strong>"2.5 L left."</strong> She did 6 − 1 in the tenths. '
      '<strong>What went wrong? How much is really left?</strong>',
      ['Pour out 1.6 L on the tray. Break a liter when you run short.',
       'Write the column, with the crossed-out digits.',
       'Then write what Nora did wrong.'])
  + tip('felix', 'Add back to check: 2.5 + 1.6. Does that give 3.1?')
  + model('fix')
  + jbox('fix', '✏️ What was Nora\'s mistake? How do you fix it?', 'Lesson - Nora\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study the punch bowl, then the streamer table', STUDY + TABLE)
  + U.station(3, 'On your own', 'Fix the punch card, then the big idea', win('note', 'A window into Plantijn\'s print shop') + FIX + ONEPIC)
  + U.nextbtn('Three short-cask jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('sim', 'Each time, ask: are there enough tenths on top? If not, break a whole.')
  + problem(1, 'Subtract. Line up the decimal points first.',
      u13.svg_column('5.3', '2.7', '-', alt='5.3 minus 2.7 in columns')
      + part('Problem 1 (a)', '(a) The difference: ' + box('1a', 'Problem 1 a, the difference')))
  + problem(2, 'Leo filled his water jug with 2.1 L before soccer. After practice, 0.4 L was left. How much water did he drink?',
      part('Problem 2 (a)', '(a) Water he drank: ' + box('2a', 'Problem 2 a, liters', 'L'))
      + part('Problem 2 (b)', '(b) Your check by adding: ' + box('2b', 'Problem 2 b, the check')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: Can Pouring Out Leave More?', 'Answer the Essential Question',
      job('Jack pours 0.6 L out of a 1.1 L pitcher and says <strong>1.5 L</strong> is left, because 6 − 1 = 5. '
          '<strong>Prove whether he is right,</strong> using the tray.',
          ['Pour out 0.6 L. Break the liter when the tenths run out.',
           'Write the amount left.',
           'Write your proof: what you broke, and why Jack\'s answer can\'t be right.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: can pouring out leave more'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window into Plantijn\'s print shop')
  + U.howto('all three short-cask jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You broke a whole into ten tenths to subtract. Next, in <strong>Adding Hundredths</strong>, '
                 'the pieces get ten times smaller: tenths are like dimes and hundredths are like pennies.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

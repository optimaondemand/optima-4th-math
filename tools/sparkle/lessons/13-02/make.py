# Lesson 4.13.02 · Adding Tenths with Regrouping · the classical-guide layer (Simon Stevin, Plantijn's print shop, Leiden 1585)
# When the tenths add up to ten or more, trade ten tenths for one whole. Centerpiece: the Trade Tray (OAOKit.placeTray,
# add mode) linked to the column form: pouring stops when the ten slots are full until the student trades, and the trade
# opens the carry box above the ones. The IP wins — see notes.md. Run: python3 tools/sparkle/build_lesson.py 13-02
import u13

U = u13.start(globals(), dict(
  eq_title='What happens when the tenths add up to ten or more?',
  eq_art=u13.svg_tray(1, 3, alt='A counting tray: one whole liter and three loose tenths'),
  eq_note='Ten tenths fill a whole liter. When the tenths add up to <strong>ten or more</strong>, '
          '<strong>trade ten tenths for one whole</strong> and keep the tenths that are left over.',
  objectives=[('🔁', '<strong>Trade 10 tenths for 1 whole</strong> when the tenths add up to ten or more.'),
              ('🧃', '<strong>Add tenths with regrouping</strong>, and write the traded 1 above the ones.'),
              ('🎯', '<strong>Estimate first</strong> to check that the answer is about the right size.')],
  facts=[('6 + ? = 10', '4'), ('7 + ? = 10', '3'), ('8 + ? = 10', '2'), ('9 + ? = 10', '1'), ('5 + ? = 10', '5'),
         ('8 + 5 is ten and ?', '3'), ('9 + 4 is ten and ?', '3'), ('7 + 7 is ten and ?', '4'), ('10 tenths = ? one', '1'), ('40 tenths = ? ones', '4')],
  facts_title='Make Ten',
  turnin=['I finished all three overflow jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'When the tenths made ten or more, I traded them and wrote the 1 above the ones.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: More Than a Liter?', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🍹</span><p>Mia pours <strong>0.6 L</strong> of apple juice and '
  '<strong>0.7 L</strong> of grape juice into the punch. Jack says that makes 0.13 L. Nora says 1.3 L. '
  '<strong>How much juice is there? Pour it on the tray and find out.</strong></p></div>'
  + jbox('notice', '👀 What do you notice about the two amounts? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('sim', 'Pour one tenth at a time. When the ten slots are full, you must trade before you pour any more.')
  + model('think'), cls='bl-yellow')

MENTAL = ('<div class="activity bl-yellow" id="mk-mental" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#F2B705;color:#0E1C42;">🧠</div>'
  '<div><div class="activity-title">Mental Math</div><div class="activity-sub">One strategy, three quick problems</div></div></div><div class="activity-body">'
  + tip('felix', 'Make ten first. Then add what is left over.')
  + model('mental') + '</div></div>')

U.panel('warmup', U.FL + MENTAL + BOARD + win('spill', 'A window into Plantijn\'s print shop') + THINK
  + U.nextbtn('Next: on the Lesson tab, you watch ten tenths become one whole, then take on the overflow jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('0.6 L of apple juice and 0.7 L of grape juice', [
  ('atlas', 'Atlas: the same trade as before', 'Ten ones make one ten. Ten tenths make one whole. 13 tenths is 1 whole and 3 tenths: 1.3.'),
  ('felix', 'Felix: estimate first', 'Both amounts are a little more than half a liter, so together they make a little more than one liter.'),
  ('hazel', 'Hazel: fill the slots', 'Ten tenths fill the tray\'s ten slots. I trade them for a whole liter, and 3 tenths are left over.'),
  ('cora', 'Cora: one digit per place', 'The tenths place holds one digit, 0 to 9. Thirteen tenths can\'t fit, so ten of them move over as a whole one.')])

GUIDED = act('mk-guided', '#2DB87A', '🔁', 'Your Turn', 'The lemonade overflows',
  '<p style="font-weight:700;">The punch table has <strong>5.8 L</strong> of lemonade. Leo pours in <strong>1.4 L</strong> more. '
  '<strong>Pour it on the tray, trade when the slots fill, and write it in the column.</strong></p>'
  + tip('cora', 'When you trade on the tray, a box opens above the ones. Write the 1 you traded there.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 Simon Stevin\'s Rules for Trading Tenths</div>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>Add the tenths first.</b> If they make ten or more, <b>regroup</b>: trade ten tenths for one whole.</li>'
  '<li><b>Write the tenths left over</b> in the tenths place, and a small 1 above the ones for the whole you traded.</li>'
  '<li><b>Add the ones</b>, the traded 1 too, and bring the decimal point straight down.</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> 0.6 + 0.7 is <b>not</b> 0.13. That means 13 hundredths, much less than a liter. '
  'The tenths place holds just one digit: 13 tenths is 1 whole and 3 tenths, 1.3.</div>'
  + tip('sim', 'No place can hold ten of itself. It fills, and passes one on to the place on its left.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: Filling the Punch Bowl</div>'
  '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. Mia\'s pitcher has 1.3 L of juice. She adds 2.9 L of sparkling water. How much punch is there?</p>'
  '<div class="cw-two" style="align-items:center;"><div style="text-align:center">' + u13.svg_column('1.3', '2.9', '+', '4.2', carry=(1,), alt='1.3 plus 2.9 in columns with a carried 1 above the ones makes 4.2')
  + '</div><div><ol style="font-weight:700;"><li>Estimate: about 1 + about 3 = about 4.</li>'
  '<li>Tenths: 3 + 9 = 12 tenths. That is more than 9, so trade: 1 whole and 2 tenths.</li>'
  '<li>Write 2 in the tenths place and a small 1 above the ones.</li>'
  '<li>Ones: 1 + 1 + 2 = 4. Mia has <b>4.2 L</b>. Close to the estimate. ✓</li></ol></div></div></div></div>')

TABLE = act('mk-table', '#3A6B9A', '🧾', 'The Ribbon Table', 'Job 2 · Two ribbon lengths, in columns',
  job('The class is measuring ribbon for the party, in meters. Work each one in columns. '
      '<strong>One has a whole number: give it a tenths place first.</strong>',
      ['Ribbon 1: 3.5 m and 2.8 m. Tenths first; trade if you need to.',
       'Ribbon 2: 4 m and 2.6 m. 4 has no tenths: fill the empty tenths place with a 0 (4 = 4.0).'])
  + tip('hazel', 'A whole number like 4 is 4.0. The zero holds the tenths place so the points line up.')
  + model('table'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('When you add tenths and they make ten or more, regroup: trade ten tenths for one whole, because the tenths place '
       'holds only one digit. Write the tenths left over in the tenths place, write a small 1 above the ones for the whole '
       'you traded, then add the ones. Six tenths and seven tenths make 13 tenths, which is 1 whole and 3 tenths: 1.3. '
       'Estimate first to check the answer is about the right size.')
PIC = ('<div class="cw-two" style="align-items:center;"><div style="text-align:center">'
  + u13.svg_tray(1, 3, alt='A tray with one whole liter and three loose tenths')
  + '<p style="text-align:center;font-weight:800;">13 tenths = 1 whole and 3 tenths</p></div>'
  '<div style="text-align:center">' + u13.svg_column('0.6', '0.7', '+', '1.3', carry=(1,), alt='0.6 plus 0.7 in columns with a carried 1 makes 1.3')
  + '<p style="text-align:center;font-weight:800;">The traded whole is the small 1</p></div></div>')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p>' + PIC
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Jack\'s Ribbon Card: 3.14 m?', 'Job 3 · Find and fix the mistake',
  job('Jack added two ribbons, 2.8 m and 1.6 m, and wrote <strong>"3.14 m."</strong> '
      '<strong>What went wrong? How long are the ribbons together?</strong>',
      ['Put the tenths on the tray. Trade when the slots fill.',
       'Write the column, with the 1 you traded above the ones.',
       'Then write what Jack did wrong.'])
  + tip('felix', 'Estimate: about 3 and about 2. Can the answer really be about 3?')
  + model('fix')
  + jbox('fix', '✏️ What was Jack\'s mistake? How do you fix it?', 'Lesson - Jack\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study the punch bowl, then the ribbon table', STUDY + TABLE)
  + U.station(3, 'On your own', 'Fix the ribbon card, then the big idea', win('note', 'A window into Plantijn\'s print shop') + FIX + ONEPIC)
  + U.nextbtn('Three overflow jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('sim', 'Each time, ask: do the tenths make ten or more? If so, trade.')
  + problem(1, 'Add. Line up the decimal points first.',
      u13.svg_column('3.7', '1.5', '+', alt='3.7 plus 1.5 in columns')
      + part('Problem 1 (a)', '(a) The sum: ' + box('1a', 'Problem 1 a, the sum')))
  + problem(2, 'A snail crawls 0.8 m in the morning and 0.9 m in the afternoon. How far does it crawl in all?',
      '<p><b>m</b> means meters. A meter is about the length of a big step.</p>'
      + part('Problem 2 (a)', '(a) Your estimate, in whole meters: ' + box('2a', 'Problem 2 a, the estimate', 'm'))
      + part('Problem 2 (b)', '(b) The exact distance: ' + box('2b', 'Problem 2 b, the distance', 'm')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: Can the Tenths Place Hold 14?', 'Answer the Essential Question',
      job('Leo adds 0.9 L and 0.5 L and writes <strong>0.14 L</strong>. <strong>Prove whether he is right,</strong> using the tray.',
          ['Put 0.9 L on the tray, then pour in 0.5 L. Trade when the slots fill.',
           'Write the amount on the tray.',
           'Write your proof: what you traded, and why 0.14 can\'t be right.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: can the tenths place hold 14'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window into Plantijn\'s print shop')
  + U.howto('all three overflow jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You traded ten tenths for one whole. Next, in <strong>Subtracting Tenths with Regrouping</strong>, '
                 'you trade the other way: break one whole into ten tenths when there aren\'t enough to take away.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

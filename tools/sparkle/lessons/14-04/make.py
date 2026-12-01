# Lesson 4.14.04 · Dividing Tenths and Hundredths · the classical-guide layer (Simon Stevin, pictured at the mint)
# Sharing tenths and hundredths: say it in tenths (0.6 ÷ 3 is 6 tenths ÷ 3), use the division fact, keep the place. If a
# piece can't go round, break it into ten smaller pieces. Check by multiplying.
# Centerpiece: the Share Mat (OAOKit.shareTray). Page thread: the bake sale packs up (nuts, granola, lemonade).
# The IP wins — see notes.md for the wall-off. Run: python3 tools/sparkle/build_lesson.py 14-04
import u14

U = u14.start(globals(), dict(
  eq_title='How do you share tenths when there aren\'t enough to go around?',
  eq_art=u14.svg_tray(1, 2, alt='A tray with 1 whole and 2 tenths, to be shared into 6 bags'),
  eq_note='Sharing tenths works like sharing anything: to <strong>share equally</strong>, deal them out until every bag has the same. '
          'But what if there is <strong>1 whole</strong> and <strong>6 bags</strong>? One whole can\'t go to six bags… or can it?',
  objectives=[('🤝', '<strong>Share tenths and hundredths</strong> equally: 6 tenths ÷ 3 = 2 tenths.'),
              ('🔨', '<strong>Break a piece</strong> into ten smaller pieces when there aren\'t enough to go around.'),
              ('✅', '<strong>Check by multiplying</strong>: the bags put back together make the amount you started with.')],
  facts=[('12 ÷ 4', '3'), ('15 ÷ 5', '3'), ('18 ÷ 3', '6'), ('24 ÷ 6', '4'), ('35 ÷ 7', '5'),
         ('1 one = ? tenths', '10'), ('1 tenth = ? hundredths', '10'), ('1.4 = ? tenths', '14'),
         ('0.36 = ? hundredths', '36'), ('42 ÷ 6', '7')],
  facts_title='Division Facts and Breaking Apart',
  turnin=['I finished all three packing jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I said each amount in tenths or hundredths, broke pieces when there weren\'t enough, and checked by multiplying.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: Bags of Nuts', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🥜</span><p>The bake sale is packing up. '
  'Leo has <strong>0.6 kg</strong> of nuts left. He shares them equally into <strong>3 bags</strong>. '
  '<strong>How much goes in each bag?</strong></p></div>'
  '<p class="cw-aside">On the mat, a tenth of a kilogram is one sky-blue piece. Deal the pieces into the bags until every bag has the same.</p>'
  + jbox('notice', '👀 What do you notice about the nuts and the bags? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('sim', 'Deal them out like cards: one to each bag, around and around.')
  + model('think'), cls='bl-yellow')

MENTAL = ('<div class="activity bl-yellow" id="mk-mental" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#F2B705;color:#0E1C42;">🧠</div>'
  '<div><div class="activity-title">Mental Math</div><div class="activity-sub">One strategy, three quick problems</div></div></div><div class="activity-body">'
  + tip('atlas', 'To divide, think of the times fact that goes with it.')
  + model('mental') + '</div></div>')

U.panel('warmup', U.FL + MENTAL + BOARD + win('bar', 'A window into the mint') + THINK
  + U.nextbtn('Next: on the Lesson tab, you watch how tenths are shared, then take on the packing jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('0.6 kg of nuts in 3 bags', [
  ('felix', 'Felix: say it in tenths', '0.6 is 6 tenths. 6 tenths ÷ 3 is 2 tenths, because 6 ÷ 3 = 2. Two tenths in each bag: 0.2 kg.'),
  ('hazel', 'Hazel: deal them out', 'I gave one piece to every bag, then another. After two rounds the mat was empty, and each bag had 2 tenths.'),
  ('atlas', 'Atlas: multiply backward', '3 × 0.2 = 0.6, so 0.6 ÷ 3 = 0.2. Division undoes multiplication.'),
  ('cora', 'Cora: does it make sense?', 'The whole bowl is less than 1 kg, so one bag can\'t hold 2 kg. 0.2 kg is a small amount, and three of them are 0.6.')])

GUIDED = act('mk-guided', '#2DB87A', '🥣', 'Your Turn', 'Granola for two bags',
  '<p style="font-weight:700;">There is <strong>1.4 kg</strong> of granola left. Mia shares it equally into <strong>2 bags</strong>. '
  '<strong>Share it on the mat, then write how much is in each bag.</strong></p>'
  + tip('cora', 'One whole can\'t go to two bags. Break it into 10 tenths first, then deal.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 Simon Stevin\'s Rules for Sharing Tenths</div>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>Say it in tenths or hundredths.</b> 0.6 ÷ 3 is 6 tenths ÷ 3.</li>'
  '<li><b>Divide like a fact, and keep the place.</b> 6 ÷ 3 = 2, so each bag gets 2 tenths: 0.2.</li>'
  '<li><b>Not enough to go around? Break.</b> 1.6 ÷ 2: one whole can\'t go to 2 bags, so break it into 10 tenths. Now there are 16 tenths. 16 ÷ 2 = 8: <b>0.8</b>.</li>'
  '<li><b>Check by multiplying.</b> The number of bags × one bag = what you started with: 2 × 0.8 = 1.6. ✓</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> 1.6 ÷ 2 is <b>not</b> 0.08. Check it: 2 × 0.08 = 0.16, not 1.6. '
  'You shared tenths, so each bag holds tenths.</div>'
  + tip('sim', 'A whole is never too big to share. Break it, and the pieces go round.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: One Fact, Three Places</div>'
  '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. The same fact, 6 ÷ 2 = 3, shows up three times. Only the place changes.</p>'
  '<table class="cw-table" style="width:100%;border-collapse:collapse;font-weight:800;text-align:center;">'
  '<tr style="background:#EEF4FA;"><th style="padding:6px;">share …</th><th>say it</th><th>the fact</th><th>each group</th><th>check</th></tr>'
  '<tr><td style="padding:6px;">6 ÷ 2</td><td>6 ones ÷ 2</td><td>2 × 3 = 6</td><td>3 ones</td><td>2 × 3 = 6</td></tr>'
  '<tr><td style="padding:6px;">0.6 ÷ 2</td><td>6 tenths ÷ 2</td><td>2 × 3 = 6</td><td>3 tenths: <b>0.3</b></td><td>2 × 0.3 = 0.6</td></tr>'
  '<tr><td style="padding:6px;">0.06 ÷ 2</td><td>6 hundredths ÷ 2</td><td>2 × 3 = 6</td><td>3 hundredths: <b>0.03</b></td><td>2 × 0.03 = 0.06</td></tr></table>'
  '<p style="margin:8px 0;font-weight:700;color:#3A4A6B;">Another way to see it: 2 groups of what make 6 tenths? 2 × 3 tenths = 6 tenths, so each group is 3 tenths. ✓</p></div></div>')

TABLE = act('mk-table', '#3A6B9A', '🧾', 'Same Fact, New Place', 'Job 2 · The packing list',
  job('Felix is writing the packing list. Each pair uses one division fact in two places. '
      '<strong>Write each answer.</strong>',
      ['Say each one in tenths or hundredths: 3.2 is 32 tenths, 0.32 is 32 hundredths.',
       'Use the fact, keep the place. Check by multiplying.'])
  + tip('atlas', 'Same digits in each pair. Only the place moves.')
  + model('table'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('To share tenths or hundredths, say the amount in tenths or hundredths: 0.6 ÷ 3 is 6 tenths ÷ 3. Use the division '
       'fact and keep the place: 2 tenths, 0.2. If a piece can\'t go around, break it into ten smaller pieces and keep sharing. '
       'Check by multiplying: the number of groups times one group is the amount you started with.')
PIC = ('<div class="cw-two" style="align-items:center;"><div style="text-align:center">'
  + u14.svg_tray(1, 6, alt='A tray with 1 whole and 6 tenths')
  + '<p style="text-align:center;font-weight:800;">1.6: break the whole, now 16 tenths</p></div>'
  '<div style="text-align:center">' + u14.svg_plates(2, '0.8', '2 bags, each with 8 tenths', word='bag')
  + '<p style="text-align:center;font-weight:800;">16 tenths ÷ 2 = 8 tenths: <b>0.8</b>. Check: 2 × 0.8 = 1.6</p></div></div>')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p>' + PIC
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Ana\'s Frosting Card: 0.06 kg?', 'Job 3 · Find and fix the mistake',
  job('Ana shares 4.8 kg of frosting equally among 8 cakes. She wrote: <strong>"4.8 ÷ 8 = 0.06 kg on each cake."</strong> '
      '<strong>What went wrong? How much frosting really goes on each cake?</strong>',
      ['Share 4.8 on the mat into 8 cakes. Break the wholes first.',
       'Write how much is on each cake, then check by multiplying.',
       'Then write what Ana did wrong.'])
  + tip('felix', 'Say it in tenths first: 4.8 is how many tenths?')
  + model('fix')
  + jbox('fix', '✏️ What was Ana\'s mistake? How do you fix it?', 'Lesson - Ana\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study one fact in three places, then the packing list', STUDY + TABLE)
  + U.station(3, 'On your own', 'Fix the frosting card, then the big idea', win('proof', 'A window into the mint') + FIX + ONEPIC)
  + U.nextbtn('Three packing jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('sim', 'Each time: say it in tenths or hundredths, use the fact, then check by multiplying.')
  + problem(1, 'Divide. Then check by multiplying.',
      '<p style="font-weight:800;font-size:18px;">0.36 ÷ 4 = ?</p>'
      + part('Problem 1 (a)', '(a) The answer: ' + box('1a', 'Problem 1 a, the answer'))
      + part('Problem 1 (b)', '(b) Check: 4 × your answer = ' + box('1b', 'Problem 1 b, the check')))
  + problem(2, 'There is 2.4 L of lemonade left. Kai pours it equally into 8 cups. How much lemonade is in each cup?',
      part('Problem 2 (a)', '(a) Lemonade in each cup: ' + box('2a', 'Problem 2 a, liters in each cup', 'L'))
      + part('Problem 2 (b)', '(b) The number sentence you used: ' + box('2b', 'Problem 2 b, the number sentence')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: How Do You Share When There Aren\'t Enough?', 'Answer the Essential Question',
      job('Leo says <strong>"1.2 ÷ 6 can\'t be done. One whole can\'t be shared into 6 bags."</strong> <strong>Prove whether he is right,</strong> using the mat.',
          ['Share 1.2 on the mat into 6 bags.',
           'Write how much is in each bag, then check by multiplying.',
           'Write your proof: what you did with the whole, and why it worked.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: how do you share when there are not enough'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window into the mint')
  + U.howto('all three packing jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You shared tenths and hundredths, and broke pieces when there weren\'t enough. Next, in <strong>Dividing Decimals by a Whole Number, Part 1</strong>, '
                 'there are whole ones to share too, and you write it as long division.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

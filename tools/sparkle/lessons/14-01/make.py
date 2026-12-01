# Lesson 4.14.01 · Multiplying Tenths and Hundredths · the classical-guide layer (Simon Stevin, pictured at the mint, Dordrecht)
# Equal groups of tenths work like equal groups of anything: 3 groups of 6 tenths is 18 tenths, 1.8. Same fact, new place.
# Centerpiece: the Group Builder (OAOKit.groupTray). Page thread: the class bake sale (batches of lemon bars, muffins).
# The IP wins — see notes.md for the wall-off. Run: python3 tools/sparkle/build_lesson.py 14-01
import u14

U = u14.start(globals(), dict(
  eq_title='Do groups of tenths work like groups of anything else?',
  eq_art=u14.svg_plates(3, '0.6', '3 plates, each with 6 tenths', q=True),
  eq_note='One batch of lemon bars needs <strong>0.6 kg</strong> of sugar. For 3 batches, put 0.6 kg on each of 3 plates. '
          'That is <strong>3 groups of 6 tenths</strong>: count them the way you count 3 groups of 6 apples.',
  objectives=[('🍽️', '<strong>Make equal groups</strong> of tenths and hundredths.'),
              ('✖️', '<strong>Multiply</strong> like a times-table fact, and keep the place: tenths stay tenths.'),
              ('🔁', '<strong>Trade</strong> 10 tenths for 1 whole, and 10 hundredths for 1 tenth.')],
  facts=[('6 × 3', '18'), ('7 × 4', '28'), ('8 × 5', '40'), ('9 × 2', '18'), ('7 × 3', '21'),
         ('0.4 = ? tenths', '4'), ('0.07 = ? hundredths', '7'), ('12 tenths = 1 one and ? tenths', '2'),
         ('15 hundredths = 1 tenth and ? hundredths', '5'), ('10 hundredths = ? tenth', '1')],
  facts_title='Times Facts and Trades',
  turnin=['I finished all three bake sale jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I said each problem as groups of tenths or hundredths, and I traded when I had ten of a kind.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: Three Batches', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🍋</span><p>The class is baking for the bake sale. '
  'One batch of lemon bars needs <strong>0.6 kg</strong> of sugar. Mia makes <strong>3 batches</strong>. '
  '<strong>How much sugar does she need in all?</strong></p></div>'
  '<p class="cw-aside"><b>kg</b> is short for <b>kilogram</b>, a unit for how heavy something is. A big bag of sugar is about 2 kg. '
  'Here a whole kilogram is the long rod, a tenth of a kilogram is one sky-blue piece, and a hundredth is a small square.</p>'
  + jbox('notice', '👀 What do you notice about the plates? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('sim', 'Build one plate. Copy it. Then put every plate on the mat and count.')
  + model('think'), cls='bl-yellow')

MENTAL = ('<div class="activity bl-yellow" id="mk-mental" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#F2B705;color:#0E1C42;">🧠</div>'
  '<div><div class="activity-title">Mental Math</div><div class="activity-sub">One strategy, three quick problems</div></div></div><div class="activity-body">'
  + tip('atlas', 'Split the big number into tens and ones. Multiply each part, then add.')
  + model('mental') + '</div></div>')

U.panel('warmup', U.FL + MENTAL + BOARD + win('weights', 'A window into the mint') + THINK
  + U.nextbtn('Next: on the Lesson tab, you watch how groups of tenths are counted, then take on the bake sale jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('3 batches of 0.6 kg of sugar', [
  ('felix', 'Felix: say it as groups', '3 × 0.6, or 0.6 × 3. Both mean 3 groups of 6 tenths. Then 3 × 6 = 18, and I keep the word tenths: 18 tenths.'),
  ('hazel', 'Hazel: see the plates', 'Three plates with six sky-blue pieces on each. Eighteen pieces. Ten of them trade for one whole rod, and eight are left.'),
  ('atlas', 'Atlas: same digits, new place', '3 × 6 = 18, so 3 × 0.6 = 1.8. The digits come from the times table. The place comes from the tenths.'),
  ('cora', 'Cora: does it make sense?', '0.6 kg is a bit more than half a kilogram. Three of them are more than 1.5 kg but less than 3 kg. 18 kg would be far too much.')])

GUIDED = act('mk-guided', '#2DB87A', '🧁', 'Your Turn', 'Muffins for the bake sale',
  '<p style="font-weight:700;">Each muffin gets <strong>0.03 kg</strong> of chopped nuts on top. Leo bakes <strong>8 muffins</strong>. '
  '<strong>Build the groups, then write how many kilograms of nuts he uses.</strong></p>'
  + tip('cora', 'Hundredths this time: each muffin cup gets small squares, not long pieces.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📐 Simon Stevin\'s Rules for Groups of Tenths and Hundredths</div>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>Say it as groups.</b> 3 × 0.6, or 0.6 × 3: either way it is 3 groups of 6 tenths.</li>'
  '<li><b>Multiply like a times-table fact, and keep the place.</b> 3 × 6 = 18, so 3 groups of 6 tenths is 18 tenths.</li>'
  '<li><b>Ten of a kind? Trade.</b> 10 tenths make 1 whole, and 10 hundredths make 1 tenth. 18 tenths = 1 whole and 8 tenths = 1.8.</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> 3 × 0.6 is <b>not</b> 0.18. That would be 18 hundredths, a tiny amount. '
  'You made groups of tenths, so you counted tenths: 18 tenths is 1.8.</div>'
  + tip('sim', 'My book says it plainly: multiply as with whole numbers, and keep the mark that says tenths.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: One Fact, Three Places</div>'
  '<div class="activity-sub">Already solved for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. The same times-table fact, 9 × 2, shows up three times. Only the place changes.</p>'
  '<table class="cw-table" style="width:100%;border-collapse:collapse;font-weight:800;text-align:center;">'
  '<tr style="background:#EEF4FA;"><th style="padding:6px;">9 groups of …</th><th>say it</th><th>multiply</th><th>trade</th><th>write it</th></tr>'
  '<tr><td style="padding:6px;">2 wholes</td><td>9 groups of 2 ones</td><td>18 ones</td><td>1 ten and 8 ones</td><td><b>9 × 2 = 18</b></td></tr>'
  '<tr><td style="padding:6px;">2 tenths</td><td>9 groups of 2 tenths</td><td>18 tenths</td><td>1 whole and 8 tenths</td><td><b>9 × 0.2 = 1.8</b></td></tr>'
  '<tr><td style="padding:6px;">2 hundredths</td><td>9 groups of 2 hundredths</td><td>18 hundredths</td><td>1 tenth and 8 hundredths</td><td><b>9 × 0.02 = 0.18</b></td></tr></table>'
  '<p style="margin:8px 0;font-weight:700;color:#3A4A6B;">Check: 0.2 is a small piece, and 9 of them make a bit less than 2. 1.8 is a bit less than 2. ✓</p></div></div>')

TABLE = act('mk-table', '#3A6B9A', '🧾', 'Same Fact, New Place', 'Job 2 · The bake sale price board',
  job('Felix is filling in the bake sale board. Each row is one times-table fact, moved to a new place. '
      '<strong>Write each product.</strong>',
      ['Say each one as groups: 6 groups of 6 tenths, 6 groups of 6 hundredths.',
       'Multiply like the times-table fact, keep the place, and trade if you have ten or more.'])
  + tip('atlas', 'Same digits every row. Only the place moves.')
  + model('table'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('To multiply tenths or hundredths by a whole number, say it as equal groups: 3 × 0.6 is 3 groups of 6 tenths. '
       'Multiply like a times-table fact and keep the place, so 3 groups of 6 tenths is 18 tenths. '
       'When you have ten of a kind, trade: 18 tenths is 1 whole and 8 tenths, 1.8. Check that the answer makes sense.')
PIC = ('<div class="cw-two" style="align-items:center;"><div style="text-align:center">'
  + u14.svg_plates(3, '0.6', '3 plates, each with 6 tenths')
  + '<p style="text-align:center;font-weight:800;">3 groups of 6 tenths = 18 tenths</p></div>'
  '<div style="text-align:center">' + u14.svg_tray(1, 8, alt='A tray with 1 whole and 8 tenths')
  + '<p style="text-align:center;font-weight:800;">Trade 10 tenths for 1 whole: <b>1.8</b></p></div></div>')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p>' + PIC
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Ana\'s Recipe Card: 0.12 kg?', 'Job 3 · Find and fix the mistake',
  job('Ana is making 6 batches of cookies. Each batch needs 0.2 kg of butter. She wrote on the recipe card: '
      '<strong>"6 × 0.2 = 0.12 kg."</strong> <strong>What went wrong? How much butter does she really need?</strong>',
      ['Build 6 plates with 0.2 kg on each, and put them on the mat.',
       'Write how much butter there is.',
       'Then write what Ana did wrong.'])
  + tip('felix', 'Say it as groups first: 6 groups of 2 tenths. Is that tenths or hundredths?')
  + model('fix')
  + jbox('fix', '✏️ What was Ana\'s mistake? How do you fix it?', 'Lesson - Ana\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study one fact in three places, then the price board', STUDY + TABLE)
  + U.station(3, 'On your own', 'Fix the recipe card, then the big idea', win('proof', 'A window into the mint') + FIX + ONEPIC)
  + U.nextbtn('Three bake sale jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('sim', 'Each time, ask: how many groups, and what is in each group, tenths or hundredths?')
  + problem(1, 'Multiply. Say it as groups first.',
      '<p style="font-weight:800;font-size:18px;">8 × 0.4 = ?</p>'
      + part('Problem 1 (a)', '(a) The product: ' + box('1a', 'Problem 1 a, the product')))
  + problem(2, 'Each cupcake gets 0.05 kg of frosting. How many kilograms of frosting go on 9 cupcakes?',
      part('Problem 2 (a)', '(a) Frosting in all: ' + box('2a', 'Problem 2 a, kilograms of frosting', 'kg'))
      + part('Problem 2 (b)', '(b) The number sentence you used: ' + box('2b', 'Problem 2 b, the number sentence')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: Do Groups of Tenths Work Like Groups of Anything?', 'Answer the Essential Question',
      job('Leo says 3 × 0.9 = 0.27, because 3 × 9 = 27. <strong>Prove whether he is right,</strong> using the plates.',
          ['Build 3 plates with 0.9 on each, and put them on the mat.',
           'Trade, then write the product.',
           'Write your proof: what you counted, and what Leo\'s answer would look like.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: do groups of tenths work like groups of anything'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window into the mint')
  + U.howto('all three bake sale jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You multiplied tenths and hundredths by making equal groups. Next, in <strong>Multiplying Decimals by a Whole Number</strong>, '
                 'each group has whole ones too, and you write the multiplication in columns.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

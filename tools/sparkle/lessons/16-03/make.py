# Lesson 4.16.03 · Drawing Perpendicular and Parallel Lines · the classical-guide layer (Abu'l-Wafa, pictured with the
# craftsmen of Baghdad). On dot paper a segment is described by its steps: from its left end, the dots over, then the dots
# up or down. The same steps (or the same steps doubled) make a parallel segment; swap the two numbers and flip one
# direction to make a perpendicular one. With no dots: slide the set square along a ruler.
# Centerpiece: OAOKit.lineBoard ('dots': press on a dot, drag the pencil to another dot, type both segments' steps, never
# shown; 'slide': the ruler, the set square slid along it, the pencil along its edge). Page thread: the model town's map.
# A Grade 3 review (MA.3.GR.1.1). The IP wins — see notes.md. Run: python3 tools/sparkle/build_lesson.py 16-03
import u16

EQ_ART = u16.svg_dots([(0, 3, 3, 0), (1, 0, 4, 3, 'orange'), (3, 4, 6, 1, 'orange')], cols=7, rows=5,
                      alt='Dot paper: a dark segment, an orange segment crossing it at a square corner, and an orange segment running the same way as the dark one',
                      sq=(2, 1, (-1, 1), (1, 1)))
U = u16.start(globals(), dict(
  eq_title='How can you draw lines that are exactly parallel or exactly perpendicular?',
  eq_art=EQ_ART,
  eq_note='Atlas\'s class is drawing the final town map on dot paper, so every street has to be exact. '
          'How can you draw a street that runs exactly the same way as another, or one that crosses it at a square corner?',
  objectives=[('👣', '<strong>Count</strong> a segment\'s steps on dot paper: the dots over, then the dots up or down.'),
              ('🛤️', '<strong>Draw</strong> a parallel segment with the same steps.'),
              ('➕', '<strong>Draw</strong> a perpendicular segment: swap the steps and flip one direction. No dots? Slide a set square along a ruler.')],
  facts=[('2 × 5', '10'), ('6 + 6', '12'), ('3 × 3', '9'), ('8 ÷ 2', '4'), ('5 + 5', '10'),
         ('square corners where perpendicular lines cross: ?', '4'), ('times parallel lines cross: ?', '0'),
         ('2 × 6', '12'), ('10 ÷ 2', '5'), ('right angles on a set square: ?', '1')],
  facts_title='Step Facts',
  turnin=['I finished all three model town jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I counted the steps of every segment from my own drawing before I checked.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: Elm Street\'s Neighbors', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🗺️</span><p>Elm Street is already drawn on the town\'s dot paper. '
  'Oak Street must run beside it and never meet it. Ash Street must cross it at a square corner. '
  '<strong>How will you draw them exactly?</strong></p></div>'
  + jbox('notice', '👀 What do you notice about Elm Street on the dots? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('wafa', 'Count the dots before you draw. The dots will not lie to you.')
  + model('think'), cls='bl-yellow')

U.panel('warmup', U.FL + BOARD + win('grid', 'A window into a craftsmen\'s workshop in Baghdad') + THINK
  + U.nextbtn('Next: on the Lesson tab, you draw with steps, slide a set square along a ruler, then take on the model town jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('Drawing Elm Street\'s neighbors', [
  ('atlas', 'Atlas: copy the steps', 'Elm Street goes over 5, up 2. I put my pencil on a new dot and did over 5, up 2 again. They never meet.'),
  ('felix', 'Felix: swap, then flip', 'I swapped to over 2, up 5 and it leaned the wrong way. Then I flipped one: over 2, down 5. Square!'),
  ('cora', 'Cora: the dots keep it exact', 'Every step between dots is the same size, so my counting is exact.'),
  ('hazel', 'Hazel: a little staircase', 'I picture a staircase under the street: across first, then up. I count the stairs.')])

GUIDED = act('mk-guided', '#2DB87A', '✏️', 'Your Turn', 'Three streets on the map',
  '<p style="font-weight:700;">Draw each new street with the pencil. Then count the steps of both streets and check.</p>'
  + tip('cora', 'Count from each segment\'s left end. A street straight up and down goes over 0.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">✏️ Abu\'l-Wafa\'s Rules for Drawing</div>'
  '<ol style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>Count the steps.</b> From the left end of a segment: the dots over, then the dots up or down.</li>'
  '<li><b>Same steps make parallel.</b> Start on a new dot and use the same steps (or the same steps doubled). AB ∥ CD.</li>'
  '<li><b>Swap and flip make perpendicular.</b> Swap the two numbers, then flip one direction: up becomes down. AB ⊥ CD.</li>'
  '<li><b>No dots? Slide the set square.</b> Hold a ruler still and slide the set square along it. Its edges stay square to the ruler.</li></ol>'
  '<div class="cw-aside"><b>Watch out.</b> Swapping is not enough. Over 2, up 5 swapped is over 5, up 2, and that is not perpendicular. '
  'Flip one direction too: over 5, down 2.</div>'
  + tip('wafa', 'My book shows craftsmen how to draw a line square to another, and a line parallel to it, with no guessing.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: The Map Maker\'s Steps Chart</div>'
  '<div class="activity-sub">Already worked for you. Read across each row, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. Check each row: same steps, or swap and flip?</p>'
  '<table class="cw-table" style="width:100%;border-collapse:collapse;font-weight:800;text-align:center;">'
  '<tr style="background:#EEF4FA;"><th style="padding:6px;">The segment goes</th><th>A parallel one goes</th><th>A perpendicular one goes</th></tr>'
  '<tr><td style="padding:6px;">over 1, up 1</td><td>over 1, up 1 (or over 3, up 3)</td><td>over 1, down 1</td></tr>'
  '<tr><td style="padding:6px;">over 2, up 5</td><td>over 2, up 5 (or over 4, up 10)</td><td>over 5, down 2</td></tr>'
  '<tr><td style="padding:6px;">over 0, up 3 (straight up)</td><td>over 0, up 3</td><td>over 3, up 0 (flat)</td></tr></table>'
  '<div class="cw-aside" style="margin-top:8px;">Straight up and flat need no flip: one number is 0, so there is nothing to turn around.</div></div></div>')

TABLE = act('mk-table', '#3A6B9A', '📐', 'No Dots? Slide the Set Square', 'Job 2 · The park\'s plain paper',
  job('The park plan is on plain paper, with no dots to count. <strong>Draw each new path through the red dot with a ruler and a set square.</strong>',
      ['Lay the first tool on the dark line.',
       'Set the second tool against it, then slide the set square along the ruler until its edge passes through the red dot.',
       'Draw along the edge with the pencil.'])
  + tip('felix', 'Hold the ruler still. Only the set square moves.')
  + model('table'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('To draw exactly, count steps: from a segment\'s left end, the dots over, then the dots up or down. The same steps '
       'make a parallel segment. Swap the numbers and flip one direction to make a perpendicular segment. With no dots, '
       'slide a set square along a ruler.')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p><div style="text-align:center">' + EQ_ART + '</div>'
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Leo\'s Note: "I Swapped the Steps"', 'Job 3 · Find and fix the mistake',
  job('Leo drew Hill Road on the map. He wrote: <strong>"Hill Road goes over 1, up 5. I swapped the steps to over 5, up 1, so my road is perpendicular to Hill Road."</strong> '
      '<strong>Draw the road that really is perpendicular, starting at B, and say what Leo got wrong.</strong>',
      ['Count Hill Road\'s steps on the dots.',
       'Draw a road from B with the pencil. Count its steps.',
       'Check, then write what Leo got wrong.'])
  + tip('hazel', 'Turn the paper a quarter turn in your head. Which way does the road go now?')
  + model('fix')
  + jbox('fix', '✏️ What did Leo get wrong? How do you fix it?', 'Lesson - Leo\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study the chart, then slide the set square', STUDY + win('slide', 'A window into a craftsmen\'s workshop in Baghdad') + TABLE)
  + U.station(3, 'On your own', 'Fix Leo\'s note, then the big idea', win('proof', 'A window into a craftsmen\'s workshop in Baghdad') + FIX + ONEPIC)
  + U.nextbtn('Three model town jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('wafa', 'Each time, ask: same steps, or swap and flip?')
  + problem(1, 'Segment EF goes over 4, up 5. A segment perpendicular to EF goes over 5 and down how many?',
      part('Problem 1 (a)', '(a) Over 5, down ' + box('1a', 'Problem 1 a, dots down')))
  + problem(2, 'Segment GH goes over 3, up 4. A segment parallel to GH is twice as long. It goes over 6 and up how many?',
      part('Problem 2 (a)', '(a) Over 6, up ' + box('2a', 'Problem 2 a, dots up')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: A Corner Lot', 'Answer the Essential Question',
      job('A new lot sits on the edge of town. <strong>Draw its sides on the dots and explain</strong> how you can draw lines that are exactly parallel or exactly perpendicular.',
          ['Draw a side perpendicular to AB, starting at B.',
           'Draw a side parallel to AB.',
           'Write your proof: the steps you counted, and the rule you used for each side.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: how can you draw lines that are exactly parallel or perpendicular'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window into a craftsmen\'s workshop in Baghdad')
  + U.howto('all three model town jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You drew perpendicular and parallel lines. After the Concept Check, in <strong>Quadrilaterals</strong>, you sort four-sided shapes by their parallel sides, right angles and equal sides.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

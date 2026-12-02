# Lesson 4.17.01 · Cuboids · the classical-guide layer (Albrecht Dürer, pictured in his workshop in Nuremberg, 1525)
# A cuboid (a box) has 6 faces (3 pairs of matching faces), 12 edges and 8 vertices, however long, wide or tall it is.
# A cube is a cuboid with every edge the same length, so every face is a square. Count the hidden parts too.
# Centerpiece: OAOKit.boxBoard ('parts': turn the box in your hand, stick notes on faces, trace edges, dot corners; 'size':
# stretch the box by its handles, a centimeter at a time). Page thread: the class toy drive. The IP wins — see notes.md.
# Grade 5 preview (MA.5.GR.1.2). Run: python3 tools/sparkle/build_lesson.py 17-01
import u17

EQ_ART = u17.svg_box(7, 3, 2, 'A box on a slant, its hidden edges dashed', labels=False, s=18)
U = u17.start(globals(), dict(
  eq_title='What are the parts of a box, and how many of each are there?',
  eq_art=EQ_ART,
  eq_note='The class is running a toy drive, and every toy goes into a box. Some parts of a box are always hiding: '
          'underneath, in back. How can you count every part, even the ones you can\'t see?',
  objectives=[('📦', '<strong>Name</strong> the faces, edges and vertices of a box.'),
              ('🔄', '<strong>Turn</strong> the box to count every part, even the hidden ones.'),
              ('🎲', '<strong>Tell</strong> a cube from other boxes by its edges.')],
  facts=[('4 + 4 + 4', '12'), ('2 × 3', '6'), ('4 × 2', '8'), ('3 × 4', '12'), ('sides of a rectangle: ?', '4'),
         ('corners of a square: ?', '4'), ('6 + 6', '12'), ('2 × 4', '8'), ('12 − 4', '8'), ('3 + 3', '6')],
  facts_title='Box Facts',
  turnin=['I finished all three toy drive jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I turned each box over to count the hidden parts too.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: Wren\'s Count', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">📦</span><p>Wren is labeling the toy drive\'s puzzle box. She looks at it on the table and says, '
  '"I can see 3 faces, so this box has 3 faces." <strong>Is Wren right?</strong></p></div>'
  + jbox('notice', '👀 What do you notice about the box? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('durer', 'A box on the table never shows you all of itself. Turn it over.')
  + model('think'), cls='bl-yellow')

U.panel('warmup', U.FL + BOARD + win('block', 'A window into Dürer\'s workshop in Nuremberg') + THINK
  + U.nextbtn('Next: on the Lesson tab, you turn a box in your hand and tag every part, then take on the toy drive jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('Wren\'s puzzle box', [
  ('cora', 'Cora: turn it over', 'I turned the box upside down and around. Three more faces were hiding: the bottom and two in back.'),
  ('atlas', 'Atlas: in pairs', 'Every face has a partner across from it: top and bottom, front and back, left and right. Three pairs.'),
  ('felix', 'Felix: one note each', 'I put a sticky note on each face as I counted, so I never counted one twice.'),
  ('hazel', 'Hazel: a room', 'I pictured standing inside the box: a floor, a ceiling and four walls.')])

GUIDED = act('mk-guided', '#2DB87A', '📍', 'Your Turn', 'Tag every part of a toy box',
  '<p style="font-weight:700;">Turn the box to find every face, then every edge, then every vertex. Tag each one, then count.</p>'
  + tip('felix', 'Tag as you count, so nothing gets counted twice.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">📦 Dürer\'s Box Parts</div>'
  '<p style="font-weight:700;margin:4px 0;">A box shape is a <b>cuboid</b>. It is a solid with 6 flat faces, and every face is a rectangle.</p>'
  '<ul style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li>A <b>face</b> is a flat side. A cuboid has 6 faces, in 3 pairs of matching faces across from each other.</li>'
  '<li>An <b>edge</b> is a straight line where two faces meet. A cuboid has 12 edges.</li>'
  '<li>A <b>vertex</b> is a corner where edges meet. A cuboid has 8 vertices.</li>'
  '<li>A <b>cube</b> is a cuboid with every edge the same length, so every face is a square.</li></ul>'
  '<div class="cw-aside"><b>Watch out.</b> A box on a table hides some of its parts. Turn it over, or picture the dashed edges in back. '
  'And faces, edges and vertices are three different things: count each one by itself.</div>'
  + tip('durer', 'In my book I draw a solid from every side before I trust a count.') + '</div>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: Three Toy Drive Boxes</div>'
  '<div class="activity-sub">Already counted for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. What stays the same, and what makes a cube?</p>'
  '<table class="cw-table" style="width:100%;border-collapse:collapse;font-weight:800;text-align:center;">'
  '<tr style="background:#EEF4FA;"><th style="padding:6px;">Box</th><th>Faces</th><th>Edges</th><th>Vertices</th><th>Every edge the same?</th></tr>'
  '<tr><td style="padding:6px;">' + u17.svg_box(6, 2, 1, 'A long, flat pencil box: 6 cm long, 2 cm wide, 1 cm tall', s=14) + '<br>pencil box</td><td>6</td><td>12</td><td>8</td><td>no</td></tr>'
  '<tr><td style="padding:6px;">' + u17.svg_box(5, 5, 1, 'A flat game box: 5 cm long, 5 cm wide, 1 cm tall', s=14) + '<br>game box</td><td>6</td><td>12</td><td>8</td><td>no: only its top and bottom are squares</td></tr>'
  '<tr><td style="padding:6px;">' + u17.svg_box(2, 2, 2, 'A small box with every edge 2 cm', s=18) + '<br>bead box</td><td>6</td><td>12</td><td>8</td><td>yes: a cube</td></tr></table></div></div>')

TABLE = act('mk-table', '#3A6B9A', '🎁', 'Make the Toy Boxes', 'Job 2 · Three boxes to order',
  job('The toy drive needs three boxes. <strong>Stretch each box by its handles until it fits the order, then answer its question.</strong>',
      ['Count the centimeter marks along each edge.',
       'Drag a round handle to make an edge longer or shorter.',
       'Press Check, then type your answer.'])
  + tip('cora', 'Count marks, not guesses. Each mark is one centimeter.')
  + model('table'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('Every cuboid has 6 faces, 12 edges and 8 vertices, however long, wide or tall it is. Some are always hiding, so '
       'turn the box or picture its back. A cube is a cuboid with every edge the same length.')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p><div style="text-align:center">' + EQ_ART + '</div>'
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Leo\'s Note: "24 Corners"', 'Job 3 · Find and fix the mistake',
  job('Leo counted the corners of the toy drive\'s shipping box. He wrote: <strong>"Each face has 4 corners, and there are 6 faces. 6 × 4 = 24, so the box has 24 vertices."</strong> '
      '<strong>Put a dot on every corner, count them, and say what Leo got wrong.</strong>',
      ['Turn the box and drop a dot sticker on each corner.',
       'Check, then type how many vertices.',
       'Write what Leo got wrong.'])
  + tip('hazel', 'Look at one corner. How many faces touch it?')
  + model('fix')
  + jbox('fix', '✏️ What did Leo get wrong? How do you fix it?', 'Lesson - Leo\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study three boxes, then make three more', STUDY + TABLE)
  + U.station(3, 'On your own', 'Fix Leo\'s note, then the big idea', win('proof', 'A window into Dürer\'s workshop in Nuremberg') + FIX + ONEPIC)
  + U.nextbtn('Three toy drive jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('durer', 'Picture the whole box, the hidden sides too.')
  + problem(1, 'A gift box has every edge 7 cm long.',
      part('Problem 1 (a)', '(a) Is it a cube? Yes or no, and why: ' + box('1a', 'Problem 1 a, is it a cube and why'))
      + part('Problem 1 (b)', '(b) How many of its faces are squares? ' + box('1b', 'Problem 1 b, the number of square faces')))
  + problem(2, 'A closed box sits on a shelf. Felix can see 3 of its faces.',
      part('Problem 2 (a)', '(a) How many faces does the box have? ' + box('2a', 'Problem 2 a, the faces of the box'))
      + part('Problem 2 (b)', '(b) How many faces can\'t Felix see? ' + box('2b', 'Problem 2 b, the hidden faces')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: The Puzzle Box', 'Answer the Essential Question',
      job('The toy drive needs a puzzle box with exactly 2 square faces, and it must not be a cube. <strong>Stretch the box to fit, and explain</strong> what the parts of a box are and how many of each there are.',
          ['Drag the handles until exactly two faces are squares.',
           'Press Check, then answer the question.',
           'Write your proof: the parts of your box, how many of each, and why it is not a cube.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: what are the parts of a box, and how many of each'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window into Dürer\'s workshop in Nuremberg')
  + U.howto('all three toy drive jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You counted the parts of a box. Next, in <strong>Nets of Cuboids</strong>, you cut a box open, lay it flat, and fold flat shapes back into boxes.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

# Lesson 4.17.02 · Nets of Cuboids · the classical-guide layer (Albrecht Dürer, pictured in his workshop in Nuremberg, 1525)
# A net is a flat shape that folds up into a solid: one shape for every face, joined at edges. Cut a box open along 7 of
# its 12 edges and it lies flat in one piece; the other 5 edges stay as hinges. Folding a net, every face needs its own
# spot: 6 squares are not always a cube net. Opposite faces never touch in the net.
# Centerpiece: OAOKit.boxBoard mode 'net' (cut a box open with the scissors and lay it flat; fold nets face by face on
# their hinges; faces that land in the same spot show red; stickers show which faces end up opposite).
# Page thread: the class toy drive. The IP wins — see notes.md. Grade 5 preview (MA.5.GR.1.2).
# Run: python3 tools/sparkle/build_lesson.py 17-02
import u17

N_CROSS = [(1, 0), (0, 1), (1, 1), (2, 1), (1, 2), (1, 3)]
N_TWO = [(0, 0), (0, 1), (1, 1), (1, 2), (2, 2), (1, 3)]
N_HOOK = [(0, 0), (1, 0), (0, 1), (0, 2), (1, 2), (1, 3)]

EQ_ART = u17.svg_box(5, 4, 2, 'A closed cardboard box on a slant, its hidden edges dashed', labels=False, s=18)
U = u17.start(globals(), dict(
  eq_title='How can a flat shape become a box?',
  eq_art=EQ_ART,
  eq_note='The toy drive needs boxes, and every box starts as one flat piece of cardboard. '
          'Which flat shapes fold up into a closed box, and which ones don\'t?',
  objectives=[('✂️', '<strong>Cut</strong> a box open and lay it flat as a net.'),
              ('📦', '<strong>Fold</strong> a net face by face, and tell if it closes.'),
              ('🔁', '<strong>Find</strong> the faces that end up opposite each other.')],
  facts=[('6 − 1', '5'), ('12 − 5', '7'), ('2 × 3', '6'), ('6 ÷ 2', '3'), ('4 + 1 + 1', '6'),
         ('3 + 3', '6'), ('5 + 2', '7'), ('2 × 2', '4'), ('12 − 7', '5'), ('1 + 4 + 1', '6')],
  facts_title='Net Facts',
  turnin=['I finished all three toy drive jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I folded every net to check it, face by face.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: Wren\'s Scissors', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">✂️</span><p>Wren wants to flatten the toy drive\'s shipping box so it lies flat in one piece. '
  'She says, "A box has 12 edges, so I have to cut all 12 of them." <strong>Is Wren right?</strong></p></div>'
  + jbox('notice', '👀 What do you notice about the box? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('durer', 'Cut only what you must. Every edge you leave joined is a hinge.')
  + model('think'), cls='bl-yellow')

U.panel('warmup', U.FL + BOARD + win('scissors', 'A window into Dürer\'s workshop in Nuremberg') + THINK
  + U.nextbtn('Next: on the Lesson tab, you fold flat nets up into boxes, then take on the toy drive jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('Wren\'s shipping box', [
  ('cora', 'Cora: count the cuts', 'I cut one edge at a time and counted. After 7 cuts the box opened up and lay flat, still in one piece.'),
  ('atlas', 'Atlas: keep the hinges', 'Six faces in one piece need 5 hinges to hold them together. 12 edges take away 5 hinges leaves 7 cuts.'),
  ('felix', 'Felix: cut them all', 'I cut all 12 edges, and the box fell into 6 loose pieces. That is not one flat shape anymore.'),
  ('hazel', 'Hazel: a flower', 'I pictured the lid opening, then the four sides falling down around the bottom like petals.')])

GUIDED = act('mk-guided', '#2DB87A', '📍', 'Your Turn', 'Fold a net into the dice box',
  '<p style="font-weight:700;">Drag each face up on its hinge until the box closes. Then use the stickers to find two faces that end up opposite.</p>'
  + tip('hazel', 'Each face swings up like a door on a hinge.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">✂️ Dürer\'s Nets</div>'
  '<p style="font-weight:700;margin:4px 0;">A <b>net</b> is a flat shape that folds up into a solid. A box\'s net has one rectangle for every face: 6 in all, joined at their edges.</p>'
  '<ul style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li>Cut a box open along 7 of its 12 edges and it lies flat in one piece. The other 5 edges stay joined as a <b>hinge</b> between two faces.</li>'
  '<li>To fold a net, swing each face up on its hinge. In a closed box, every face has its own spot.</li>'
  '<li>If two faces land in the same spot, they <b>overlap</b>, and another side of the box is left open. That shape is not a net of a closed box.</li>'
  '<li><b>Opposite faces</b> end up across from each other, like the top and the bottom. They never touch in the net.</li></ul>'
  '<div class="cw-aside"><b>Watch out.</b> Six squares are not always a cube net. Fold it, face by face, before you trust it.</div>'
  + tip('durer', 'In my book every net is drawn so that each face finds its own place.') + '</div>')

def row(cells, alt, name, result, red=()):
    return ('<tr><td style="padding:6px;">' + u17.svg_net(cells, alt, s=20, red=red) + '<br>' + name + '</td><td>6</td><td>' + result + '</td></tr>')

STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: Three Nets, Already Folded</div>'
  '<div class="activity-sub">Already folded for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. All three have six squares. What happened when each one was folded?</p>'
  '<table class="cw-table" style="width:100%;border-collapse:collapse;font-weight:800;text-align:center;">'
  '<tr style="background:#EEF4FA;"><th style="padding:6px;">Shape</th><th>Squares</th><th>Folded up</th></tr>'
  + row(N_CROSS, 'A net shaped like a cross: a column of 4 squares with one square on each side of the second square', 'the cross',
        'It closes: every face has its own spot.')
  + row(N_TWO, 'A zigzag net: one square, then two squares stepping down, then two more stepping down, then one below', 'the zigzag',
        'It closes: every face has its own spot.')
  + row(N_HOOK, 'A shape like a backward S: a column of 3 squares, one square to the right of the top one, one to the right of the bottom one, and one more below that', 'the backward S',
        'It doesn\'t close: the two red squares land in the same spot, and one side is left open.', red=(1, 4))
  + '</table></div></div>')

TABLE = act('mk-table', '#3A6B9A', '🎁', 'Fold the Toy Drive Nets', 'Job 2 · Three nets to fold',
  job('The toy drive has three flat pieces of cardboard. <strong>Fold each one up, face by face, and say what you find.</strong>',
      ['Drag each face up on its hinge.',
       'Turn the board to look at every side. Red means two faces landed in the same spot.',
       'Choose what happened, then type your answer.'])
  + tip('cora', 'Fold every face before you decide. Then turn the board and look at every side.')
  + model('table'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('A net is a flat shape that folds up into a solid, with one face for every face of the solid. When it folds, every '
       'face needs its own spot: six squares are not always a cube net, so fold it to check.')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p><div style="text-align:center">' + EQ_ART + '</div>'
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Leo\'s Note: "Ready to Fold"', 'Job 3 · Find and fix the mistake',
  job('Leo taped six squares together for the toy drive\'s dice box. He wrote: <strong>"One square for every face of a cube, so it is ready to fold into the dice box."</strong> '
      '<strong>Fold Leo\'s shape and say what he got wrong.</strong>',
      ['Drag each face up on its hinge.',
       'Turn the board: look for red, and for a side left open.',
       'Choose what happened, then write what Leo got wrong.'])
  + tip('hazel', 'Watch the two squares at the top as they fold.')
  + model('fix')
  + jbox('fix', '✏️ What did Leo get wrong? How do you fix it?', 'Lesson - Leo\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study three nets, then fold three more', STUDY + TABLE)
  + U.station(3, 'On your own', 'Fix Leo\'s note, then the big idea', win('sixsq', 'A window into Dürer\'s workshop in Nuremberg') + FIX + ONEPIC)
  + U.nextbtn('Three toy drive jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('durer', 'Picture each face swinging up on its hinge.')
  + problem(1, 'Kai cut a box open along some of its edges and laid it flat in one piece.',
      part('Problem 1 (a)', '(a) How many faces does his flat net have? ' + box('1a', 'Problem 1 a, the faces of the net'))
      + part('Problem 1 (b)', '(b) He cut 7 edges. How many edges stayed joined as hinges? ' + box('1b', 'Problem 1 b, the hinges')))
  + problem(2, 'A crayon box is 4 cm long, 2 cm wide and 1 cm tall. Its net has one rectangle for each face.',
      part('Problem 2 (a)', '(a) How many rectangles in its net are 4 cm by 2 cm? ' + box('2a', 'Problem 2 a, rectangles 4 cm by 2 cm'))
      + part('Problem 2 (b)', '(b) How many rectangles in its net are 2 cm by 1 cm? ' + box('2b', 'Problem 2 b, rectangles 2 cm by 1 cm')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: The Gift Cube', 'Answer the Essential Question',
      job('The toy drive has a closed gift cube. <strong>Cut it open your own way, lay it flat, fold it back up, and explain</strong> how a flat shape becomes a box.',
          ['Cut along edges until the cube opens in one piece.',
           'Lay every face flat, then fold every face back up.',
           'Write your proof: how many faces, how many cuts, and why every face needs its own spot.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: how can a flat shape become a box'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('book', 'A window into Dürer\'s workshop in Nuremberg')
  + U.howto('all three toy drive jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You cut boxes open and folded nets. Next, in <strong>Faces and Edges of Cuboids</strong>, the last lesson of the year, you build box frames from straws, and every guide of the year comes back.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

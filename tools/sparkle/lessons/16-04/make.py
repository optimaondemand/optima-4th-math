# Lesson 4.16.04 · Quadrilaterals · the classical-guide layer (Abu'l-Wafa, pictured with the craftsmen of Baghdad)
# A quadrilateral is named by three clues: pairs of parallel sides, right angles, equal sides. A trapezoid has at least
# one pair of parallel sides (Florida's glossary, Dimensions; Porter, 1 Dec 2026), a parallelogram two pairs, a rectangle
# 4 right angles, a rhombus 4 equal sides, a square both. One shape can have many names; the best name tells the most.
# Centerpiece: OAOKit.lineBoard ('band': a rubber band on a geoboard, corners dragged pin to pin; the clues typed; every
# name picked, then the best name). Page thread: the model town's lots. The IP wins — see notes.md (the chart, the riddles
# and the true-or-false statements are never written on the page).
# A Grade 3 review (MA.3.GR.1.2). Run: python3 tools/sparkle/build_lesson.py 16-04
import u16


def lot(pts, alt, w=150, h=110, sp=18):
    """a lot drawn on a small pin board: pts = pins (column, row)"""
    P = [(10 + c * sp, 10 + r * sp) for (c, r) in pts]
    segs = [(P[i][0], P[i][1], P[(i + 1) % 4][0], P[(i + 1) % 4][1]) for i in range(4)]
    return u16.svg_lines(segs, alt=alt, w=w, h=h)


EQ_ART = lot([(1, 3), (5, 4), (6, 1), (2, 0)], 'A four-sided lot on a slant, with two pairs of sides that run the same way', w=130, h=90)
U = u16.start(globals(), dict(
  eq_title='How can you name a four-sided shape by its clues?',
  eq_art=EQ_ART,
  eq_note='The model town is giving out its last lots, and every lot gets a name on the map. Some lots look alike, '
          'and one lot can even have more than one name. How do you choose the right names?',
  objectives=[('🔎', '<strong>Mark</strong> three clues: parallel sides, right angles, and equal sides.'),
              ('🏷️', '<strong>Hang</strong> every name that fits a quadrilateral on its signpost.'),
              ('⭐', '<strong>Choose</strong> the best name: the one that tells the most.')],
  facts=[('4 × 6', '24'), ('3 + 3 + 3 + 3', '12'), ('4 × 8', '32'), ('2 × 7', '14'), ('9 + 9', '18'),
         ('sides of a quadrilateral: ?', '4'), ('corners of a quadrilateral: ?', '4'),
         ('5 × 4', '20'), ('16 ÷ 4', '4'), ('90 × 2', '180')],
  facts_title='Shape Facts',
  turnin=['I finished all three model town jobs.',
          'I answered both Show What You Know questions and the Prove It. (The bonus is optional.)',
          'I marked all three clues before I named each lot.']))

act, job, jbox, bub = U.act, U.job, U.jbox, U.bub

# ═════════ WARM-UP ═════════
THINK = act('mk-think', '#F2B705;color:#0E1C42', '🤔', 'Think About It: Does It Get a Bench?', 'Try it your way first',
  '<div class="callout callout-think"><span class="callout-icon">🪑</span><p>The town rule says every lot shaped like a trapezoid gets a bench. '
  'Theo says the slanted lot by the river gets no bench: "It\'s a parallelogram, not a trapezoid." '
  '<strong>Is Theo right?</strong></p></div>'
  + jbox('notice', '👀 What do you notice about the river lot? What do you wonder?', 'Warm-Up - I notice, I wonder', 'I notice… I wonder…')
  + tip('wafa', 'A name is a promise about the clues. Count the clues, then see which promises the lot keeps.')
  + model('think'), cls='bl-yellow')

U.panel('warmup', U.FL + BOARD + win('family', 'A window into a craftsmen\'s workshop in Baghdad') + THINK
  + U.nextbtn('Next: on the Lesson tab, you build lots on the geoboard, name them by their clues, then take on the model town jobs.',
              'learn', 'Continue to 📐 Lesson →'))

# ═════════ LESSON ═════════
WAYS = U.crew('The river lot', [
  ('atlas', 'Atlas: names stack up', 'The river lot has two pairs of parallel sides. A trapezoid only needs one pair, so it gets that name too.'),
  ('cora', 'Cora: three clues, every time', 'Parallel pairs, square corners, equal sides. I count all three before I say a single name.'),
  ('felix', 'Felix: steps tell the sides', 'Across from each other, the sides had the same steps. Same steps, so they run the same way.'),
  ('hazel', 'Hazel: a bench for it', 'I pictured a bench on every lot with a parallel pair. The river lot has two, so it gets a bench.')])

GUIDED = act('mk-guided', '#2DB87A', '📍', 'Your Turn', 'Build three lots on the geoboard',
  '<p style="font-weight:700;">Drag the corners of the rubber band to build each lot. Then mark its clues and check.</p>'
  + tip('cora', 'Not sure two sides match? Open the compass to one side, then drop it on the other.')
  + model('guided'), cls='bl-green', extra=' style="margin-top:16px;"')

KEY = ('<div class="key-concept" id="mk-key" style="margin-top:16px;"><div class="key-concept-label">🏷️ Abu\'l-Wafa\'s Names for Four-Sided Shapes</div>'
  '<p style="font-weight:700;margin:4px 0;">Count three clues: pairs of parallel sides, right angles, and equal sides. Then give every name whose needs the shape meets.</p>'
  '<ul style="margin:6px 0 6px 20px;font-weight:700;">'
  '<li><b>Quadrilateral</b>: 4 sides. Every shape here gets this name.</li>'
  '<li><b>Trapezoid</b>: at least one pair of parallel sides.</li>'
  '<li><b>Parallelogram</b>: two pairs of parallel sides.</li>'
  '<li><b>Rectangle</b>: 4 right angles.</li>'
  '<li><b>Rhombus</b>: 4 equal sides.</li>'
  '<li><b>Square</b>: 4 right angles and 4 equal sides.</li></ul>'
  '<p style="font-weight:700;margin:4px 0;"><b>The best name</b> is the one that tells the most about the shape.</p>'
  '<div class="cw-aside"><b>Watch out.</b> A trapezoid needs at least one pair of parallel sides. A parallelogram has two pairs, '
  'so every parallelogram is a trapezoid too. One shape, more than one name.</div>'
  + tip('wafa', 'In my book I cut squares apart and fit the pieces into new shapes. Every piece still keeps its clues.') + '</div>')

L_IRR = [(0, 4), (6, 5), (7, 1), (2, 0)]
L_TRP = [(0, 1), (3, 0), (7, 3), (1, 5)]
L_PAR = [(0, 3), (4, 4), (7, 1), (3, 0)]
STUDY = ('<div class="activity bl-slate" id="mk-worked" style="margin-top:16px;"><div class="activity-head">'
  '<div class="activity-num" style="background:#3A6B9A;">🔍</div><div><div class="activity-title">Study It: Three Lots, All Their Names</div>'
  '<div class="activity-sub">Already named for you. Read it, then try the jobs.</div></div></div><div class="activity-body">'
  '<p style="margin:0 0 10px;font-weight:700;color:#3A4A6B;">👀 Nothing to type here. Why does each lot get each of its names?</p>'
  '<table class="cw-table" style="width:100%;border-collapse:collapse;font-weight:800;text-align:center;">'
  '<tr style="background:#EEF4FA;"><th style="padding:6px;">Lot</th><th>Every name that fits</th><th>Best name</th></tr>'
  '<tr><td style="padding:6px;">' + lot(L_IRR, 'The mill lot: four sides, no two running the same way') + '<br>mill lot</td><td>quadrilateral (no parallel sides)</td><td>quadrilateral</td></tr>'
  '<tr><td style="padding:6px;">' + lot(L_TRP, 'The school lot: one pair of sides runs the same way') + '<br>school lot</td><td>quadrilateral, trapezoid</td><td>trapezoid</td></tr>'
  '<tr><td style="padding:6px;">' + lot(L_PAR, 'The market lot: a slanted lot with two pairs of sides running the same way') + '<br>market lot</td>'
  '<td>quadrilateral, trapezoid, parallelogram</td><td>parallelogram</td></tr></table></div></div>')

TABLE = act('mk-table', '#3A6B9A', '🏷️', 'Name the Lots', 'Job 2 · The last three lots',
  job('Three lots are left on the town map. <strong>Mark the clues, then hang every name that fits on each lot\'s signpost, with the best name on top.</strong>',
      ['Drag arrows onto parallel sides, little squares onto right angles, and ticks onto the sides if all 4 are equal.',
       'Test with the set square and the compass when you are not sure.',
       'Hang the name cards: every name that fits, the best name on the top sign.'])
  + tip('felix', 'Start with the arrows. The parallel pairs decide trapezoid and parallelogram.')
  + model('table'), cls='bl-slate', extra=' style="margin-top:16px;"')

BIG = ('Name a four-sided shape by three clues: pairs of parallel sides, right angles, and equal sides. A shape gets every '
       'name whose needs it meets, so one shape can have many names. The best name is the one that tells the most.')
ONEPIC = ('<div class="key-concept pq-onepic" id="mk-onepic" style="margin-top:16px;"><div class="key-concept-label">🖼️ The Whole Lesson in One Picture</div>'
  '<p class="op-big"><strong>' + BIG + '</strong></p><div style="text-align:center">' + EQ_ART + '</div>'
  + jbox('big', '✏️ Put the big idea in your own words. Use an example of your own.', 'Lesson - The big idea in my own words') + '</div>')

FIX = act('mk-fix', '#9e4552', '📝', 'Leo\'s Note: "All About 3 Long"', 'Job 3 · Find and fix the mistake',
  job('Leo named the lot by the well. He wrote: <strong>"Every side looks about 3 long, so this lot is a rhombus."</strong> '
      '<strong>Test the sides, mark and name the lot, and say what Leo got wrong.</strong>',
      ['Open the compass to one side, then drop it on the next side.',
       'Mark the lot\'s clues.',
       'Hang every name that fits and the best name, then write what Leo got wrong.'])
  + tip('hazel', 'Looking is not measuring. The compass doesn\'t guess.')
  + model('fix')
  + jbox('fix', '✏️ What did Leo get wrong? How do you fix it?', 'Lesson - Leo\'s mistake'),
  cls='bl-violet', extra=' style="margin-top:16px;"')

U.panel('learn', U.station(1, 'Learn it', 'Watch, compare the Crew\'s ways, then your turn', video('learn') + WAYS + GUIDED + KEY)
  + U.station(2, 'Practice together', 'Study the named lots, then name three more', STUDY + TABLE)
  + U.station(3, 'On your own', 'Fix Leo\'s note, then the big idea', win('proof', 'A window into a craftsmen\'s workshop in Baghdad') + FIX + ONEPIC)
  + U.nextbtn('Three model town jobs done. Now show what you know.', 'assignment', 'Continue to 🌟 Show What You Know →'))

# ═════════ SHOW WHAT YOU KNOW ═════════
SW = ('<div class="activity bl-navy"><div class="activity-head"><div class="activity-num" style="background:#0E1C42;">📬</div>'
  '<div><div class="activity-title">Show What You Know</div><div class="activity-sub">Type each answer in its own box.</div></div></div><div class="activity-body">'
  + tip('wafa', 'Each time, count the three clues first.')
  + problem(1, 'A lot has 4 right angles, and all 4 of its sides are the same length. What is its best name?',
      part('Problem 1 (a)', '(a) Best name: ' + box('1a', 'Problem 1 a, the best name')))
  + problem(2, 'Leo says a kite-shaped lot is a trapezoid. The kite has no parallel sides. Is Leo right? Explain.',
      part('Problem 2 (a)', '(a) Yes or no, and why: ' + box('2a', 'Problem 2 a, yes or no and why')))
  + model('bonus')
  + act('mk-prove', '#9e4552', '🧾', 'Prove It: The Corner Lot', 'Answer the Essential Question',
      job('The corner lot must have exactly 2 right angles. <strong>Build it, name it, and explain</strong> how you name a four-sided shape by its clues.',
          ['Drag the corners until the lot has exactly 2 right angles.',
           'Mark the clues, then hang every name that fits, the best name on top.',
           'Write your proof: the clues you counted, and why each name fits.'])
      + model('prove')
      + jbox('prove', '✏️ My proof', 'Show What You Know - Prove it: how do you name a four-sided shape by its clues'),
      cls='bl-violet', extra=' style="margin-top:16px;"')
  + win('wrap', 'A window into a craftsmen\'s workshop in Baghdad')
  + U.howto('all three model town jobs, both Show What You Know questions and the Prove It')
  + U.GATHER
  + U.whats_next('You named four-sided shapes by their clues. Next, in <strong>Lines of Symmetry</strong>, you fold shapes to see if the two halves match exactly.')
  + U.TURNIN + '</div></div>')
U.panel('assignment', SW)
U.answer_boxes()

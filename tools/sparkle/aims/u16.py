# "You will / Why" boxes for Unit 16 (classical layer: Abu'l-Wafa plans the town). Writes lessons/16-0x/aims.json.
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from common import ways, worked, think, guided, write

PROVE_WHY = 'proving it in your own words, with what the tools showed you, answers the lesson\'s big question.'
A = {}

A['16-01'] = {
  'mk-think': think('which crossing has square corners', 'lay a square corner on each crossing, or work on paper',
                    'lines on a slant can fool your eyes, and trying it first shows why a tool helps.'),
  'mk-ways': ways('the two crossings'),
  'mk-guided': guided('drop the set square\'s red corner on each crossing and decide perpendicular or not; stretch the last pair '
                      'until it meets first.',
                      'perpendicular lines meet at a square corner, and the set square checks it.'),
  'mk-worked': worked('marking the square corners', 'checked'),
  'mk-table': ('test the corners of each lot with the set square, drag a square mark onto each right angle, check, and type how '
               'many right angles.',
               'right angles hide in many shapes, and the set square finds them for sure.'),
  'mk-fix': ('stretch both streets until they cross, put the set square on the crossing, and write what Leo got wrong.',
             'finding a mistake in someone else\'s note helps you remember that lines keep going.'),
  'mk-prove': ('put the set square on the crossing, decide perpendicular or not, and write your proof.', PROVE_WHY),
}

A['16-02'] = {
  'mk-think': think('which pair of rails will never meet', 'measure the gap in two places, or work on paper',
                    'lines that look side by side can still meet far away, and trying it first shows how to tell.'),
  'mk-ways': ways('the two railway ideas'),
  'mk-guided': guided('drag the ruler onto the dark line at two places far apart, read the gap each time, and decide parallel or '
                      'not.',
                      'parallel lines stay the same distance apart everywhere, so measuring twice shows it.'),
  'mk-worked': worked('marking the parallel sides', 'checked'),
  'mk-table': ('drag an arrow onto each side that has a parallel partner, check your arrows, and type how many pairs of parallel '
               'sides.',
               'parallel sides are one of the clues that help you name shapes later in the unit.'),
  'mk-fix': ('measure the gap between the two paths near each end, decide, and write what Leo got wrong.',
             'finding a mistake in someone else\'s note helps you remember lines keep going past the page.'),
  'mk-prove': ('measure the gap at two places far apart, decide parallel or not, and write your proof.', PROVE_WHY),
}

A['16-03'] = {
  'mk-think': think('how to draw Oak Street and Ash Street exactly', 'count the dots or work on paper',
                    'trying it first shows that counting steps on dot paper can make lines exact.'),
  'mk-ways': ways('Elm Street\'s neighbors'),
  'mk-guided': guided('drag the pencil from dot to dot to draw each new street, count the steps of both streets, and check.',
                      'the steps across and up tell you whether two lines are parallel or perpendicular.'),
  'mk-worked': worked('the town\'s new paths', 'worked out'),
  'mk-table': ('lay the ruler on the dark line, set the set square against it, slide it until its edge passes through the red '
               'dot, and draw along the edge.',
               'with no dots, a ruler and a set square still let you draw exact parallel and perpendicular lines.'),
  'mk-fix': ('count Hill Road\'s steps, draw the road from B that really is perpendicular, count its steps, check, and write '
             'what Leo got wrong.',
             'finding a mistake in someone else\'s note helps you use the steps rule the right way.'),
  'mk-prove': ('draw a side perpendicular to AB from B and a side parallel to AB, and write your proof: the steps you counted and '
               'the rule for each side.',
               PROVE_WHY),
}

A['16-04'] = {
  'mk-think': think('whether Theo is right about the river lot', 'look for parallel sides or work on paper',
                    'a shape can have more than one name, and trying it first shows how the names fit together.'),
  'mk-ways': ways('the river lot'),
  'mk-guided': guided('drag the rubber band\'s corners to build each lot, mark its clues (arrows, square corners, ticks), and '
                      'check.',
                      'building a shape to match a name shows exactly which clues that name needs.'),
  'mk-worked': worked('naming the lots', 'named'),
  'mk-table': ('mark each lot\'s clues, test with the set square and the compass when you are not sure, then hang every name that '
               'fits with the best name on top.',
               'the clues decide every name a shape can have, and the best name tells the most.'),
  'mk-fix': ('test the sides with the compass, mark the lot\'s clues, hang every name that fits and the best name, and write what '
             'Leo got wrong.',
             'finding a mistake in someone else\'s note helps you test a shape instead of guessing by looks.'),
  'mk-prove': ('drag the corners until the lot has exactly 2 right angles, mark the clues, hang the names, and write your proof.',
               PROVE_WHY),
}

A['16-05'] = {
  'mk-think': think('whether Wren\'s pencil line is a line of symmetry', 'picture folding the flag, or work on paper',
                    'two pieces can be the same size and shape without matching on a fold, and trying it shows the difference.'),
  'mk-ways': ways('the step flag'),
  'mk-guided': guided('drag a fold line across each shape (up and down, across, and on a slant), crease every fold that matches, '
                      'and count the creases.',
                      'a line of symmetry is a fold where both halves match exactly, and some folds lean.'),
  'mk-worked': worked('folding the town\'s pieces', 'folded'),
  'mk-table': ('fold each shape every way, crease the folds where the halves match and unfold the rest, check, and type how many '
               'lines of symmetry.',
               'trying every direction is the only way to be sure you found all the lines of symmetry.'),
  'mk-fix': ('fold the tile like Leo did, then on a slant both ways, check your creases, type how many, and write what Leo got '
             'wrong.',
             'finding what someone else missed helps you remember to try every way.'),
  'mk-prove': ('fold the banner every way, crease every fold that matches, count, and write your proof.', PROVE_WHY),
}

A['16-06'] = {
  'mk-think': think('whether Theo\'s window is symmetrical', 'fold the paper on the dashed line, or work on paper',
                    'a copy that slides over is not the same as a mirror image, and trying it first shows why.'),
  'mk-ways': ways('Theo\'s window'),
  'mk-guided': guided('shade the open side of each figure, counting from the line, then fold on the dashed line to check and '
                      'press Check.',
                      'each square\'s partner is the same distance from the line on the other side.'),
  'mk-worked': worked('the town\'s patterns', 'finished'),
  'mk-table': ('find which way the dashed line goes, shade each square\'s partner counting from the line, fold to check, and '
               'press Check.',
               'the line can go up and down, across, or on a slant, and you always count from the line.'),
  'mk-fix': ('fold on the line, erase the wrong squares and shade the right ones counting from the line, press Check, and write '
             'what Leo got wrong.',
             'finding a mistake in someone else\'s note helps you count from the line, not the edges.'),
  'mk-prove': ('shade each square\'s partner below the line, counting rows from the line, fold to check, press Check, and write '
               'your proof.',
               PROVE_WHY),
}

write(A)

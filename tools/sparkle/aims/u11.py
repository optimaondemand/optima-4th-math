# "You will / Why" boxes for Unit 11 (classical layer: Leonardo's workshop). Writes lessons/11-0x/aims.json.
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from common import mental, ways, worked, think, guided, write

A = {}

A['11-01'] = {
  'mk-mental': mental('split each number into tens and ones, multiply each part, and add',
                      'finding area means multiplying length by width, so quick multiplying in your head helps all lesson.'),
  'mk-think': think('how many gold sheets cover each panel', 'lay the sheets on the grid or work on paper',
                    'trying it first shows what is tricky when one side is in feet and inches and the sheets are in inches.'),
  'mk-ways': ways('the strip and the square panel'),
  'mk-guided': guided('lay one row and one column of gold sheets on the strip, change the length to inches, then multiply '
                      'length × width.',
                      'the steps show the order that always works for area: same units first, then multiply.'),
  'mk-worked': worked('the frame piece and the floor'),
  'mk-frame': ('lay one row and one column on each piece, type the length in the small unit, then type how many sheets or '
               'tiles cover it.',
               'you cannot multiply feet by inches, so changing to the same unit first is the key step for area.'),
  'mk-square': ('build the square panel on the grid, type how many sheets cover it, and write why one side is enough for a '
                'square.',
                'a square has four equal sides, so its area is side × side.'),
  'mk-same': ('build three different rectangles that each use exactly 18 tiles, clearing the grid between them.',
              'different shapes can have the same area, and finding them all shows how area and factors are linked.'),
  'mk-fix': ('lay a row and a column on the lid, type its length in inches and how many sheets it really needs, then write '
             'what Bernardo did wrong.',
             'finding a mistake in someone else\'s work helps you catch the same mistake in your own.'),
  'mk-plaster': ('lay a row and a column on the wall, type its area, then type how many buckets cover it with no bare spots.',
                 'some word problems take two steps: find the area first, then use it to answer the question.'),
  'mk-prove': ('fill in the two boxes and write your proof: what to do first, and how you found the number of sheets.',
               'proving an answer in your own words shows you understand the lesson\'s big question.'),
}

A['11-02'] = {
  'mk-mental': mental('split each number into parts that are easy to divide, divide each part, and add',
                      'finding a missing side means dividing, so splitting to divide helps all lesson.'),
  'mk-think': think('how long the storeroom floor is', 'lay tiles, count by 7s, or use a fact you know',
                    'this time you know the area and one side, and trying it first shows how to work backward.'),
  'mk-ways': ways('the storeroom floor'),
  'mk-guided': guided('lay rows of 6 gold sheets until all 90 are used, count the rows, then write side × ? = area.',
                      'each row is one unit of the missing side, so counting rows is the same as dividing.'),
  'mk-worked': worked('the Duke\'s panel'),
  'mk-duke': ('lay rows of 4 gold sheets (or drag rows from the tile stack) until all 48 are used, then type the length in '
              'inches and in feet.',
              'when you know the area and one side, the number of rows is the missing side.'),
  'mk-square': ('build a square with exactly 64 tiles, then type how long each side is.',
                'for a square, the missing side is the number that times itself makes the area.'),
  'mk-convert': ('change each side to inches first and type it, then lay rows or think side × ? = area, and type the missing '
                 'side for both rounds.',
                 'the area is in square inches, so the side you divide by must be in inches too.'),
  'mk-fix': ('lay rows of 8 until all 72 sheets are used (or think 8 × ? = 72), type the other side, and write what Bernardo did '
             'wrong.',
             'finding a mistake in someone else\'s work helps you choose the right operation yourself.'),
  'mk-cartoon': ('find the area of the first paper, then find how long the second paper must be to have the same area.',
                 'some problems take two steps: find an area, then use it to find a missing side.'),
  'mk-prove': ('fill in the missing side and the check, then write your proof: what Bernardo did wrong, the right way, and how '
               'your check shows it.',
               'proving an answer and checking it by multiplying shows you understand the lesson\'s big question.'),
}

A['11-03'] = {
  'mk-mental': mental('split each number into tens and ones, multiply each part, and add',
                      'a shape made of rectangles needs a few quick multiplications, one for each part.'),
  'mk-think': think('how many gold sheets the mirror\'s border needs', 'lay the border on the grid or work on paper',
                    'a border is not one rectangle, and trying it first shows why that matters.'),
  'mk-ways': ways('the Duke\'s mirror border'),
  'mk-guided': guided('lay the frame on all four sides, find the outside length and width, then take the drawing away from the '
                      'whole.',
                      'a frame is the big outside rectangle with the inside rectangle taken away.'),
  'mk-worked': worked('the L-shaped floor'),
  'mk-ell': ('cut the L into two rectangles along a dashed line, find each area and add; cut it a different way and add again; '
             'then take the missing corner away from the whole rectangle.',
             'a shape made of rectangles can be split or taken away more than one way, and each way should give the same area.'),
  'mk-parts': ('cut the T into two rectangles and add their areas, then find the area of each of the three boards and add them.',
               'splitting a shape into rectangles lets you use length × width on each part.'),
  'mk-wall': ('find the area of the whole wall, drag the door and the window out, find their areas, and take both away.',
              'sometimes the fastest way is to find the whole and subtract the parts that are not counted.'),
  'mk-fix': ('lay the frame on all four sides, find the real outside length and width and the frame\'s sheets, then write what '
             'Bernardo did wrong.',
             'finding a mistake in someone else\'s work helps you check the outside size of a border yourself.'),
  'mk-prove': ('find the L\'s area by taking the corner away and again by splitting it, then write your proof: both ways, and '
               'what it shows.',
               'getting the same area two different ways proves your answer and answers the lesson\'s big question.'),
}

A['11-04'] = {
  'mk-mental': mental('double each number part by part: double the tens, double the ones, and put them together',
                      'a rectangle has two lengths and two widths, so doubling is a quick way to find perimeter.'),
  'mk-think': think('how long the garden\'s short side is', 'lay the fence or work on paper',
                    'this time the fence is known and a side is missing, and trying it first shows how to work backward.'),
  'mk-ways': ways('the Duke\'s garden fence'),
  'mk-guided': guided('lay the 24 rails around the herb bed, watch the coil empty, and find the short side.',
                      'the perimeter is all the fence around the edge, so every rail has to be used on one of the four sides.'),
  'mk-worked': worked('the three beds'),
  'mk-walk': ('lay the rails all the way around each bed and add every side; in round 3, try adding the length and the width and '
              'doubling.',
              'perimeter is the distance around a shape, and there is more than one quick way to add the sides.'),
  'mk-back': ('lay the edging around each bed and find the missing side for all three rounds.',
              'when you know the perimeter and one side, you can work backward to find the other side.'),
  'mk-mix': ('find Bed A\'s area and then its perimeter; find Bed B\'s width first, then its perimeter.',
             'area is the ground inside and perimeter is the fence around it, and some problems need both.'),
  'mk-fix': ('find Bernardo\'s mistake and the real side of the square bed, find how much ground it holds, then do the same for '
             'the 16-foot bed and compare.',
             'finding a mistake in someone else\'s work helps you divide a square\'s perimeter the right way.'),
  'mk-prove': ('find the short side and the ground held for each garden, then write your proof: both gardens, both answers, and '
               'what it shows.',
               'comparing two gardens with the same fence answers the lesson\'s big question about area and perimeter.'),
}

A['11-05'] = {
  'mk-mental': mental('look for two side lengths that make ten, add those first, then add the rest',
                      'a bent shape has many sides, so making tens helps you add them all quickly.'),
  'mk-think': think('how much fence goes around the hounds\' pen', 'walk the edge or work on paper',
                    'a shape with a corner cut out has sides with no number, and trying it first shows how to find them.'),
  'mk-ways': ways('the hounds\' pen'),
  'mk-guided': guided('find the two sides with no number, then walk every side of the pen, even the little ones by the tree, '
                      'and add.',
                      'every side has to be counted, so finding the missing sides comes first.'),
  'mk-worked': worked('the pens and roofs'),
  'mk-walk': ('find the two missing sides and tap every side to walk it; then drag the two cut sides out to the corner and find '
              'the fence around the whole rectangle.',
              'sliding the cut sides out shows a shortcut for some bent shapes.'),
  'mk-shapes': ('find each missing shoulder of the T roof and add all 8 sides; then count and add the staircase\'s sides and '
                'compare it with the square around it.',
                'the same way works for any shape made of rectangles: find the missing sides, then add every one.'),
  'mk-mix': ('find the ground inside the pen (take the corner away), then the fence around the edge, then the ribbon for the '
             'whole edge.',
             'area and perimeter are different questions about the same shape, and some problems need both.'),
  'mk-fix': ('find the two missing sides, add all six sides for the real fence, then write what Bernardo did wrong.',
             'finding a mistake in someone else\'s work helps you tell area and perimeter apart.'),
  'mk-prove': ('find the bent pen\'s fence, the rectangle pen\'s fence and the bent pen\'s ground, compare the fences, and write '
               'your proof.',
               'comparing the two pens answers the lesson\'s big question about bent shapes.'),
}

write(A)

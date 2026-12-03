# "You will / Why" boxes for Unit 17 (classical layer: Dürer and the toy drive boxes). Writes lessons/17-0x/aims.json.
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from common import ways, worked, think, guided, write

PROVE_WHY = 'proving it in your own words, with the box you built as your evidence, answers the lesson\'s big question.'
A = {}

A['17-01'] = {
  'mk-think': think('whether Wren is right about the faces', 'turn the box over and tag the faces, or work on paper',
                    'a box never shows all of itself at once, and trying it first shows how to count what you can\'t see.'),
  'mk-ways': ways('Wren\'s puzzle box'),
  'mk-guided': guided('turn the box to find every face, then every edge, then every vertex, tagging each one as you count.',
                      'tagging as you count makes sure nothing gets counted twice or missed.'),
  'mk-worked': worked('making the toy boxes', 'counted'),
  'mk-table': ('count the centimeter marks along each edge, drag the round handles to make each box the size asked for, press '
               'Check, and type your answer.',
               'a box\'s length, width and height decide the shape of every face.'),
  'mk-fix': ('turn the box, drop a dot sticker on each corner, check, type how many vertices, and write what Leo got wrong.',
             'finding a mistake in someone else\'s note helps you see that faces share their corners.'),
  'mk-prove': ('drag the handles until exactly two faces are squares, press Check, answer the question, and write your proof.',
               PROVE_WHY),
}

A['17-02'] = {
  'mk-think': think('whether Wren has to cut every edge', 'cut and flatten the box, or work on paper',
                    'every edge you leave joined is a hinge, and trying it first shows how few cuts a box needs.'),
  'mk-ways': ways('Wren\'s shipping box'),
  'mk-guided': guided('drag each face up on its hinge until the dice box closes, then use the stickers to find two faces that end '
                      'up opposite.',
                      'folding a net shows which faces end up next to each other and which end up opposite.'),
  'mk-worked': worked('the toy drive nets', 'folded'),
  'mk-table': ('fold each net face by face, turn the board to look for red (two faces in one spot) or an open side, choose what '
               'happened, and type your answer.',
               'six squares do not always fold into a cube, and folding shows which ones do.'),
  'mk-fix': ('fold Leo\'s six squares, look for red and for a side left open, choose what happened, and write what Leo got wrong.',
             'finding a mistake in someone else\'s note helps you check a net by folding, not by counting.'),
  'mk-prove': ('cut the gift cube along edges until it opens in one piece, lay it flat, fold it back up, and write your proof.',
               PROVE_WHY),
}

A['17-03'] = {
  'mk-think': think('how many straws Felix needs', 'put a straw on every edge of the box, or work on paper',
                    'a frame is a box with only its edges, and trying it first shows how many edges there really are.'),
  'mk-ways': ways('Felix\'s kite box'),
  'mk-guided': guided('measure each straw on the ruler, put a straw on every edge of the toy chest, then find how much straw the '
                      'frame uses.',
                      'a box\'s edges come in groups of the same length, which makes the total quick to find.'),
  'mk-worked': worked('the toy drive frames', 'worked out'),
  'mk-table': ('measure the straws and the edges, drag a straw onto every edge, and type how much straw each frame uses.',
               'adding every edge is how you find the length of a frame.'),
  'mk-fix': ('measure each edge, put its straw on it, type how much straw the frame really uses, and write what Leo got wrong.',
             'finding a mistake in someone else\'s note helps you remember a box has edges of different lengths.'),
  'mk-prove': ('drag the handles to make your own box, press Check, type how much straw its frame needs, and write your proof.',
               PROVE_WHY),
  'mk-display': ('watch each guide\'s window and do that guide\'s part of the display box, all four parts, then meet everyone '
                 'together.',
                 'the last box uses something from every unit this term, so you see how it all fits together.'),
}

write(A)

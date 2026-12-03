# "You will / Why" boxes for Unit 15 (classical layer: angles for Wren's skate park). Writes lessons/15-0x/aims.json.
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from common import ways, worked, think, guided, write

PROVE_WHY = 'proving it in your own words, step by step, answers the lesson\'s big question.'
FIX_WHY = 'finding a mistake in someone else\'s plan, and seeing how an estimate catches it, helps you check your own angles.'
A = {}

A['15-01'] = {
  'mk-think': think('which rail\'s angle opens wider', 'compare the two angles on the screen or on paper',
                    'trying it first shows what really decides how big an angle is.'),
  'mk-ways': ways('Wren\'s two rails'),
  'mk-guided': guided('turn the orange ray, lay the paper corner on the vertex, and make each of the four angles Hazel asks for.',
                      'a square corner is the yardstick: an angle is smaller than it, the same, bigger, or a straight line.'),
  'mk-worked': worked('naming every angle', 'sorted'),
  'mk-table': ('look at the opening near each vertex and choose acute, right, obtuse or straight for every angle on the plan.',
               'naming angles by kind lets you talk about them before you measure them.'),
  'mk-fix': ('lay the paper corner on the vertex, see whether the orange ray is inside, on or outside it, choose the real name, '
             'and write what Kai did wrong.',
             'finding a mistake in someone else\'s label helps you look at the right part of an angle.'),
  'mk-prove': ('stack angle T on angle N by dragging its vertex, compare the openings, choose, and write your proof.', PROVE_WHY),
}

A['15-02'] = {
  'mk-think': think('who read the protractor right', 'look at the angle first, then read, or work on paper',
                    'a protractor has two rows of numbers, and trying it first shows why that can trick you.'),
  'mk-ways': ways('the two readings'),
  'mk-guided': guided('drag the protractor so its center sits on the vertex, turn it until the flat edge lies along a ray, '
                      'estimate, then read and type each measure.',
                      'an estimate tells you which row of numbers to read.'),
  'mk-worked': worked('the named angles'),
  'mk-table': ('estimate each angle, put the protractor\'s center on the vertex, turn it until the flat edge lies along a ray, '
               'start at the 0 on that ray, and type the measure.',
               'measuring in degrees tells you exactly how big an angle is.'),
  'mk-fix': ('estimate, measure the stair rail\'s angle yourself, and write what Leo did wrong and how an estimate catches it.',
             FIX_WHY),
  'mk-prove': ('estimate, put the protractor on (turning it if needed), read and type the measure, and write your proof.',
               PROVE_WHY),
}

A['15-03'] = {
  'mk-think': think('what went wrong with Kai\'s angle, then draw it yourself', 'use the protractor on the screen or work on '
                    'paper', 'trying it first shows how drawing an angle can go wrong.'),
  'mk-ways': ways('Kai\'s long run'),
  'mk-guided': guided('lay the protractor on the dark ray, drag the pencil dot to your number counting up from the 0, then draw '
                      'the ray through it.',
                      'drawing an angle uses the same protractor steps as measuring one, in a different order.'),
  'mk-worked': worked('the plan\'s angles', 'drawn'),
  'mk-table': ('estimate each angle, lay the protractor on the dark ray (turning it if needed), count from the 0, dot, and draw '
               'the ray through the dot.',
               'counting from the 0 on the dark ray makes sure you use the right row of numbers.'),
  'mk-fix': ('estimate, draw the bowl rail\'s angle correctly, and write what Leo did wrong and how an estimate catches it.',
             FIX_WHY),
  'mk-prove': ('estimate, lay the protractor on the tilted ray, dot, draw the ray, and write your proof.', PROVE_WHY),
}

A['15-04'] = {
  'mk-think': think('how big the top part of the angle is, with no protractor', 'picture the parts or work on paper',
                    'trying it first shows how the parts of an angle are related to the whole.'),
  'mk-ways': ways('the quarter-pipe beam'),
  'mk-guided': guided('drag the angle pieces onto the vertex, decide whether the ? is the whole or the part left, and type it.',
                      'angles side by side add up to the whole angle, so a missing part can be found without measuring.'),
  'mk-worked': worked('the missing angles'),
  'mk-table': ('find the whole (a number, a square corner or a straight line), drag the known pieces onto the vertex, add or '
               'subtract, and type the missing angle.',
               'a square corner and a straight line are wholes you always know, so they help find missing angles.'),
  'mk-fix': ('put the 57° piece in, decide whether the ? is a part or the whole, find the real missing part, and write what Leo '
             'did wrong and how a check catches it.',
             'finding a mistake in someone else\'s note helps you choose between adding and subtracting.'),
  'mk-prove': ('drag the two pieces onto the vertex, find the missing angle, and write your proof: your equation, your check, '
               'and why angles side by side add up.',
               PROVE_WHY),
}

A['15-05'] = {
  'mk-think': think('who is right about the angle', 'trace the short way and the long way round, or work on paper',
                    'two rays make two angles, and trying it first shows how both can be measured.'),
  'mk-ways': ways('the two angles on one pair of rays'),
  'mk-guided': guided('drag the red pencil the long way round the vertex, past the straight line, and type the reflex angle.',
                      'the inside angle and the reflex angle together make a full turn.'),
  'mk-worked': worked('the spin plan'),
  'mk-table': ('trace the long way round with the pencil, use the tool each angle gives you, type the reflex angle, and check '
               'that it is between 180° and 360°.',
               'there is more than one way to find a reflex angle, and a check shows when an answer makes sense.'),
  'mk-fix': ('trace the long way round, find the real reflex angle from the inside angle, and write what Leo did wrong and how '
             'you know.',
             'finding a mistake in someone else\'s plan helps you remember which whole a reflex angle belongs to.'),
  'mk-prove': ('trace the long way round, drag the straight edge onto the vertex, type the reflex angle, and write your proof.',
               PROVE_WHY),
}

write(A)

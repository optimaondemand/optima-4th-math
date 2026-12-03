# "You will / Why" boxes for Unit 10 (Pixel Quest layer). Run: python3 tools/sparkle/aims/u10.py → writes
# tools/sparkle/lessons/10-0x/aims.json. Shared wording for the tasks every lesson has is in aims/common.py.
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from common import mental, crew, worked, write

A = {}

A['10-01'] = {
  'mk-mental': mental('find the centimeters that go with yours to make 100 (a whole meter): count up to the next ten, then to 100',
                      'a meter is 100 cm, so knowing what makes 100 helps you regroup centimeters into meters all lesson.'),
  'mk-measures': ('look at each picture, count how many of the small unit fit inside the big one, and drag the matching stamp '
                  '(×10, ×100 or ×1,000) onto each stall sign. Then write which units go together.',
                  'every metric unit is 10, 100 or 1,000 of a smaller one. That number is what you multiply by to change units.'),
  'mk-think': ('put each fact about Amy\'s counter on the bar, find the ?, and say how long the counter is, any way you like.',
               'trying it your own way first shows you what is tricky about adding meters and centimeters.'),
  'mk-crew': crew('Amy\'s counter'),
  'mk-counter': ('build one plank (1 m 65 cm) with discs, drag the Plank 2 and Plank 3 cards onto the mat, then bundle every '
                 '10 small discs into the next column and read the total.',
                 'putting three planks on the mat shows why 195 cm must be regrouped into meters and centimeters.'),
  'mk-juice': ('build Order 1 (2 L 750 mL) on the mat, drag the Order 2 card on, bundle 10 of the 100-mL discs into 1 liter, '
               'and read the total.',
               'adding liters and milliliters works like adding place value, with 1,000 mL in every liter.'),
  'mk-worked': worked('Millie\'s Flour'),
  'mk-flour': ('put the flour facts on the bar, find how much flour is left in kilograms and grams, then answer Felix\'s brother.',
               'taking away with two units sometimes needs a trade first, and the bar shows which part you are finding.'),
  'mk-prove': ('build Amy\'s 2 L jug and the Smudge\'s 200 mL sign as two bars on the same ruler, compare them, and fix the sign.',
               'two bars on one scale show for sure whether two amounts are the same, so you can prove the sign right or wrong.'),
}

A['10-02'] = {
  'mk-foot': ('fill Gus\'s ruler with 1-inch pieces and count them, then fill his 2-foot tape with 1-foot pieces and read its '
              'length in inches.',
              'knowing how many inches make a foot is the fact you use for every change between feet and inches today.'),
  'mk-mental': mental('find the inches that go with yours to make 12 (a whole foot)',
                      'a foot is 12 inches, not 10, so making 12 is how you fill the next foot.'),
  'mk-think': ('build both posts with foot and inch pieces (or work on paper), then say which post is taller and by how many '
               'inches.',
               'one height is in feet and inches and the other only in inches. Trying it shows why the units must match '
               'before you compare.'),
  'mk-crew': crew('Gus\'s two posts'),
  'mk-rope': ('build Rosa\'s 46-inch rope with 1-foot pieces first, then inches, fill in the number bond, and type the length in '
              'feet and inches.',
              'counting by 12s and splitting the leftover is how you change inches into feet and inches.'),
  'mk-splice': ('solve the "make the next foot" warm-up, put the two rope lengths on the bar, then add them and type the new '
                'rope\'s length.',
                'adding feet and inches works like adding tens and ones, except 12 inches make the next foot.'),
  'mk-worked': worked('Cut the Rope'),
  'mk-cut': ('build the spare rope on the Trade Mat, drag 2 feet into the take-away box, break a foot into 12 inches when you '
             'need more inches, then take 6 inches and read what is left.',
             'when there are not enough inches to take away, breaking a foot into 12 inches makes it possible.'),
  'mk-order': ('build the order with yard, foot and inch pieces, change the yards to feet, then all the feet to inches, and add '
               'the extra inches, one box at a time.',
               'going down from a big unit to a small one takes one step at a time: yards to feet, then feet to inches.'),
  'mk-prove': ('build 2 ft 15 in and 3 ft 5 in as two bars on the same ruler, compare them, and say what the banner should say.',
               'bars on one scale prove whether two lengths are equal, even when one is written in an unusual way.'),
}

A['10-03'] = {
  'mk-scale': ('drag 1-ounce weights onto the scale until the needle reaches 1 pound, count them, then read the scale for the '
               'other rounds.',
               'knowing how many ounces make a pound is the fact behind every change between pounds and ounces today.'),
  'mk-mental': mental('find the ounces that go with yours to make 16 (a whole pound)',
                      'a pound is 16 ounces, so making 16 is how you fill the next pound.'),
  'mk-think': ('put weights on the scale to match the pineapple (or work on paper), then say which fruit is heavier and by how '
               'many ounces.',
               'one weight is in pounds and ounces and the other only in ounces. Trying it shows why the units must match.'),
  'mk-crew': crew('the pineapple and the melon'),
  'mk-raisins': ('dip empty bags into the raisin bin to fill 1-pound bags, fill in the number bond, and type the weight in '
                 'pounds and ounces.',
                 'filling bags of 16 and counting the leftover is how you change ounces into pounds and ounces.'),
  'mk-flour': ('read the flour\'s weight on the scale, then change the pounds to ounces and add the extra ounces, one box at a '
               'time.',
               'changing to the smaller unit means multiplying by 16, then adding what was already in ounces.'),
  'mk-order': ('solve the "make the next pound" warm-ups, build both weights on the Trade Mat, bundle 16 ounces into a pound, '
               'then put the facts on the bar and type the total.',
               'adding pounds and ounces needs a trade whenever the ounces reach 16.'),
  'mk-worked': worked('Split the Rice'),
  'mk-rice': ('build the rice sack on the Trade Mat, drag 2 pounds into the take-away box, break a pound into 16 ounces, then '
              'take 7 ounces and read what is left.',
              'when there are not enough ounces to take away, breaking a pound into 16 ounces makes it possible.'),
  'mk-prove': ('put 3 lb 19 oz on the scale, read where the needle stops, and type the reading to check the price board.',
               'the scale shows the real weight however the weights are stacked, so it proves whether the note is true.'),
}

A['10-04'] = {
  'mk-ladder': ('pour each small container into the next size up and count how many it takes, all the way up the ladder from '
                'fluid ounces to gallons.',
                'the ladder of fluid ounces, cups, pints, quarts and gallons is what you climb up and down for every job today.'),
  'mk-mental': mental('find the fluid ounces that go with yours to make 8 (a whole cup)',
                      'a cup is 8 fluid ounces, so making 8 is how you fill the next cup.'),
  'mk-think': ('pour Can A\'s gallon jugs out into quart bottles (or work on paper), then say which can holds more and by how '
               'many quarts.',
               'one can is in gallons and quarts, the other only in quarts. Trying it shows why the units must match.'),
  'mk-crew': crew('the two milk cans'),
  'mk-cream': ('pour each quart into pints and each pint into cups, typing each count, then write the whole chain down to fluid '
               'ounces and change the milk vat to quarts.',
               'going down the ladder to a smaller unit means more containers, so you multiply at every step.'),
  'mk-milk': ('pour the creamers into cups and the quart bottles into gallon jugs, one at a time, and type each count. Then '
              'group the cups into pints.',
              'going up the ladder to a bigger unit means fewer containers, so you group (divide) at every step.'),
  'mk-cans': ('solve the "make the next gallon" warm-ups, pour Can 1 out into quarts, then pour Can 2\'s quarts into gallon jugs, '
              'and type both labels.',
              'changing units works both ways: down by multiplying, up by grouping with a leftover.'),
  'mk-worked': worked('Milk for the Picnic'),
  'mk-picnic': ('put the jugs on the bar, type the quarts, then go down the ladder to pints and cups to find how many children '
                'get a glass.',
                'a word problem can take several steps down the ladder, one unit at a time.'),
  'mk-prove': ('pour the plaque\'s extra quart bottles into the open gallon jug until it is full, count the jugs and bottles, and '
               'type what the plaque should say.',
               'a label with gallons should never show 4 quarts or more, because every 4 quarts fill another gallon.'),
}

A['10-05'] = {
  'mk-wind': ('drag the clock\'s hands one full turn and type how many small units that was, then turn the day wheel and do the '
              'same.',
              'seconds, minutes, hours and days are each a full turn of something smaller, and those numbers (60, 60, 24) '
              'are what you use today.'),
  'mk-mental': mental('find the minutes that go with yours to make 60 (a whole hour)',
                      'an hour is 60 minutes, not 100, so making 60 is how you fill the next hour.'),
  'mk-think': ('wind Time A and Time B on the clock (or work on paper), then say which time is longer and by how many minutes.',
               'one time is in hours and minutes and the other only in minutes. Trying it shows why the units must match.'),
  'mk-crew': crew('the two times the clock was stopped'),
  'mk-hands': ('wind the second hand 7 full turns and 25 more seconds and type the total, then do the same for the minute hand.',
               'every full turn is 60 small units, so changing to the smaller unit means multiplying by 60 and adding the extra.'),
  'mk-group': ('solve the "make the next hour" warm-ups, wind 145 minutes on the clock, count the full turns and the minutes '
               'left, and type the hours and minutes.',
               'counting full turns of 60 is how you change minutes into hours and minutes.'),
  'mk-days': ('turn the day wheel 3 full turns and type the hours, then change 2 hours to minutes and to seconds, one box at a '
              'time.',
              'days use 24, not 60, and long chains go one unit at a time.'),
  'mk-worked': worked('the Express Train'),
  'mk-express': ('change the slow train\'s time to minutes, put the facts on the bar, find half, and change your answer back to '
                 'hours and minutes.',
                 'it is easier to halve a time when it is all in one unit, then change it back for the timetable.'),
  'mk-prove': ('wind 75 more minutes onto the clock that already shows 1 hour, watch for full turns, and type what the timetable '
               'should say.',
               'a time is never written with 60 minutes or more, because every 60 minutes make another hour.'),
}

A['10-06'] = {
  'mk-cut': ('cut the foot strip with the scissors into as many equal parts as the bottom number says, take the parts the top '
             'number says, and type the inches.',
             'a fraction of a foot is part of 12 inches, and cutting equal parts shows how long each part is.'),
  'mk-mental': mental('find one of the equal groups: think "6 times what makes the number?"',
                      'one part of a fraction, like one sixth, is what you find first when you change a fraction of a unit.'),
  'mk-think': ('find how many inches long each ribbon is, any way you like: cut the foot strip with the scissors or work on paper.',
               'trying it your own way first shows what a fraction of ONE foot really means.'),
  'mk-crew': crew('Ivy\'s lantern ribbons'),
  'mk-ribbons': ('cut the foot into 6 equal parts, read one part, take 5 and type the inches (then check it on paper); for the '
                 'second ribbon, pick a way and type the inches.',
                 'there are two ways to find a fraction of a unit, and checking one with the other makes your answer sure.'),
  'mk-orders': ('for each order, cut the whole (16 ounces, 60 minutes, 1,000 milliliters or 100 centimeters) into equal parts '
                'with the scissors, take the parts the fraction says, and type the amount.',
                'the same way works for any unit: cut the whole into equal parts, then take some.'),
  'mk-worked': worked('Label the Scraps'),
  'mk-scraps': ('shade each scrap on the strip, write it as part over whole, then cut bigger equal parts with the scissors and '
                'write the simplest form.',
                'going backward turns small units into a fraction of the big unit, and simplest form is how labels are written.'),
  'mk-halve': ('write the 10-inch ribbon as a fraction of a foot, put the facts on the bar, find half in inches, and write the '
               'half as a fraction too.',
               'a word problem can change between inches and fractions of a foot more than once.'),
  'mk-prove': ('shade the 5 inches on the foot strip, write the part over the whole in inches, and check whether bigger equal '
               'parts fit.',
               'both numbers of a fraction must be in the same unit, so you can show what the tag should really say.'),
}

A['10-07'] = {
  'mk-pieces': ('drag whole bars from the stack until they match the whole number, cut one more bar with the scissors and take '
                'the parts, then type each piece in small units.',
                'a mixed number has two pieces, whole units and a fraction, and each piece is changed on its own.'),
  'mk-mental': mental('find one of the equal groups: think "10 times what makes the number?", and the same for sixths, twelfths '
                      'and eighths',
                      'finding one equal part is the first step in changing the fraction piece of a mixed number.'),
  'mk-think': ('find how tall the scarecrow is, any way you like: add whole feet and cut one more foot, or work on paper.',
               'trying it your own way first shows the two pieces hiding in a mixed number.'),
  'mk-crew': crew('Goldie\'s scarecrow'),
  'mk-split': ('split each scarecrow\'s mixed number on the strip (whole feet, then one more foot cut into equal parts), and '
               'write it in feet and inches, then all in inches.',
               'a mixed number can be written two ways, and changing each piece on its own gets both.'),
  'mk-weigh': ('split each mixed number on the strip, change the whole units and the fraction part to ounces or minutes, and '
               'add the two pieces.',
               'the same two-piece way works for pounds (16 ounces) and hours (60 minutes).'),
  'mk-worked': worked('Goldie\'s Pumpkin Order'),
  'mk-crates': ('drag the bracket along the tape to mark off each whole unit, write the whole number and the leftover over one '
                'whole, then cut bigger equal parts with the scissors for the simplest form.',
                'going backward turns small units into a mixed number, and labels are written in simplest form.'),
  'mk-twoway': ('keep the whole units and change only the other piece: two units into a mixed number, or a mixed number into '
                'two units.',
                'two shops write the same amount different ways, and both have to match to trade orders.'),
  'mk-order': ('change the first pumpkin\'s weight to pounds and ounces, put both on the bar, add, regroup the ounces, and write '
               'the total both ways.',
               'this last job puts the whole unit together: change, add, regroup and simplify.'),
}

write(A)

# "You will / Why" boxes for Unit 14 (classical layer: multiplying and dividing decimals at the bake sale). Writes lessons/14-0x/aims.json.
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from common import mental, ways, worked, think, guided, write

PROVE_WHY = 'proving it in your own words, with the mat as your evidence, answers the lesson\'s big question.'
SHARE_FIX = 'finding a mistake in someone else\'s card, and checking by multiplying, helps you share every place the right way.'
A = {}

A['14-01'] = {
  'mk-mental': mental('split the bigger number into tens and ones, multiply each part, and add', 'multiplying decimals uses '
                      'the same facts you already know, so quick facts help all lesson.'),
  'mk-think': think('how much sugar Mia needs in all', 'build the batches on plates or work on paper',
                    'trying it first shows that groups of tenths can be counted like groups of anything.'),
  'mk-ways': ways('the three batches of sugar'),
  'mk-guided': guided('build muffin cup 1, copy it onto all 8 cups, put every cup on the mat, trade, and write how many kilograms '
                      'of nuts there are.',
                      'equal groups of hundredths work just like equal groups of tenths, one place smaller.'),
  'mk-worked': worked('the same fact in new places'),
  'mk-table': ('say each one as groups, multiply like the times-table fact, keep the place, and type the product.',
               'the digits come from a fact you know, and the place tells you where they go.'),
  'mk-fix': ('build 6 plates with 0.2 kg on each, put them on the mat, write the real amount, and write what Ana did wrong.',
             'finding a mistake in someone else\'s card helps you keep the product in the right place.'),
  'mk-prove': ('build 3 plates with 0.9 on each, put them on the mat, trade, write the product, and write your proof.', PROVE_WHY),
}

A['14-02'] = {
  'mk-mental': mental('multiply the tens, multiply the ones, and add', 'multiplying ones and tenths works the same way: multiply '
                      'each place, then put them together.'),
  'mk-think': think('how much the apples weigh in all', 'build the bags on plates or work on paper',
                    'each bag has wholes and tenths, and trying it first shows what happens when the tenths fill up.'),
  'mk-ways': ways('the three bags of apples'),
  'mk-guided': guided('build pitcher 1, copy it onto all 4, put them on the mat and trade, then write the multiplication in '
                      'columns.',
                      'each trade on the mat is the little number you write above the next place.'),
  'mk-worked': worked('the weighing table'),
  'mk-table': ('multiply each order in columns, tenths first, trading, then ones; for the milk, drop the zero at the end.',
               'multiplying in columns is the mat written down, one place at a time.'),
  'mk-fix': ('estimate between two whole numbers, build 4 plates on the mat and trade, write the real weight, and write what Ana '
             'did wrong.',
             'an estimate shows when an answer is too big or too small, so you can catch a mistake.'),
  'mk-prove': ('estimate, build 2 plates on the mat and trade, and write your proof: your estimate, what the mat shows, and why '
               '12 tenths can\'t stay in one place.',
               PROVE_WHY),
}

A['14-03'] = {
  'mk-mental': mental('break each number into hundreds, tens and ones, multiply each part, and add', 'multiplying hundredths '
                      'also means multiplying every place and adding.'),
  'mk-think': think('how much the three jars weigh', 'build the jars on plates or work on paper',
                    'each jar has wholes, tenths and hundredths, and trying it first shows how many trades there can be.'),
  'mk-ways': ways('the three jars of honey'),
  'mk-guided': guided('build bag 1, copy it onto all 4, put them on the mat and trade, then write the multiplication in columns '
                      'with both little numbers.',
                      'with hundredths there can be two trades, so two little numbers go above the places.'),
  'mk-worked': worked('the honey table'),
  'mk-table': ('multiply each order in columns: hundredths, tenths, then ones; for the jam, drop the zeros at the end.',
               'the same column steps work for hundredths, starting at the smallest place.'),
  'mk-fix': ('estimate, build 2 plates on the mat and trade, write the real length, and write what Ana did wrong.',
             'an estimate and the mat together show when a product has the wrong number of places.'),
  'mk-prove': ('estimate, build 4 plates on the mat and trade, and write your proof: your estimate, what the mat shows, and why '
               '32 hundredths can\'t stay in one place.',
               PROVE_WHY),
}

A['14-04'] = {
  'mk-mental': mental('ask what times the divisor gives the number', 'dividing decimals uses the same facts, so thinking '
                      'multiplication helps all lesson.'),
  'mk-think': think('how much goes in each bag', 'deal the pieces into the bags or work on paper',
                    'sharing tenths works like dealing cards, and trying it first shows how.'),
  'mk-ways': ways('the bags of nuts'),
  'mk-guided': guided('share the granola on the mat, breaking the whole into 10 tenths when it can\'t go round, and write how much '
                      'is in each bag.',
                      'when there are not enough wholes to share, breaking one into tenths lets every group get the same.'),
  'mk-worked': worked('the same fact in new places'),
  'mk-table': ('say each number in tenths or hundredths, use the division fact, keep the place, and check by multiplying.',
               'the digits come from a fact you know, and the place tells you where they go.'),
  'mk-fix': ('share 4.8 on the mat into 8 cakes, breaking the wholes first, write how much is on each, check by multiplying, and '
             'write what Ana did wrong.',
             SHARE_FIX),
  'mk-prove': ('share 1.2 on the mat into 6 bags, write how much is in each, check by multiplying, and write your proof.',
               PROVE_WHY),
}

A['14-05'] = {
  'mk-mental': mental('split each number into two parts you can each divide, divide each part, and add', 'long division also '
                      'shares one part at a time.'),
  'mk-think': think('how much goes in each bag', 'share it on the mat or work on paper',
                    'some wholes are left over after sharing, and trying it first shows what to do with them.'),
  'mk-ways': ways('the apples in three bags'),
  'mk-guided': guided('share the dough on the mat, then write the same steps as long division: share, write what is used, see '
                      'what is left, bring down.',
                      'each line of the long division is something you just did on the mat.'),
  'mk-worked': worked('the leftover table'),
  'mk-table': ('do each share in long division: share the greatest place first, write what each group gets, what is used and '
               'what is left, then bring the next digit down.',
               'long division keeps track of the leftovers, so every place gets shared.'),
  'mk-fix': ('share 8.4 on the mat into 3 tins, write how much is in each, check by multiplying, and write what Ana forgot.',
             SHARE_FIX),
  'mk-prove': ('share 6.4 on the mat into 4 bags, write how much is in each, check by multiplying, and write your proof.',
               PROVE_WHY),
}

A['14-06'] = {
  'mk-mental': mental('split each number into two parts you can each divide, divide each part, and add', 'sharing hundredths '
                      'also goes one part at a time.'),
  'mk-think': think('how much goes in each bag', 'share it on the mat, biggest pieces first, or work on paper',
                    'there are wholes, tenths and hundredths to share, and trying it first shows the order.'),
  'mk-ways': ways('the flour in four bags'),
  'mk-guided': guided('share the sugar on the mat (break a leftover whole, then a leftover tenth), then write the same steps as '
                      'long division.',
                      'with hundredths there can be two breaks, and each one shows up as a line of the long division.'),
  'mk-worked': worked('the supply table'),
  'mk-table': ('do each share in long division, greatest place first, bringing each digit down; write a 0 on top when a place '
               'can\'t go round.',
               'a 0 on top holds a place when it can\'t be shared, so the other digits stay in the right places.'),
  'mk-fix': ('share 7.56 on the mat into 4 bags all the way to the hundredths, write how much is in each, check by multiplying, '
             'and write what Ana should have done.',
             SHARE_FIX),
  'mk-prove': ('share 6.15 on the mat into 5 bags all the way to the hundredths, write how much is in each, check by '
               'multiplying, and write your proof.',
               PROVE_WHY),
}

A['14-07'] = {
  'mk-mental': mental('halve the tens and halve the ones, then add', 'sharing by 2 comes up a lot today.'),
  'mk-think': think('how much goes in each jug', 'share it on the mat or work on paper',
                    'a tenth is left over at the end, and trying it first shows what can be done with it.'),
  'mk-ways': ways('the lemonade in two jugs'),
  'mk-guided': guided('share the peanuts on the mat until it is empty, then write the long division, typing a 0 in the dashed '
                      'box after the 8 and bringing it down.',
                      'a leftover tenth can break into hundredths, and the long division shows it with a 0.'),
  'mk-worked': worked('the last-day table'),
  'mk-table': ('do each share in long division until nothing is left, writing 7 as 7.0 for Share 2.',
               'writing a 0 at the end does not change a number, and it lets you keep sharing.'),
  'mk-fix': ('share 5.1 on the mat into 2 bags until it is empty, write how much is in each, check by multiplying, and write '
             'what Ana could have written to keep going.',
             SHARE_FIX),
  'mk-prove': ('share 8.5 on the mat into 2 bags until it is empty, write how much is in each, check by multiplying, and write '
               'your proof.',
               PROVE_WHY),
}

write(A)

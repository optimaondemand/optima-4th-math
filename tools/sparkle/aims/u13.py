# "You will / Why" boxes for Unit 13 (classical layer: adding and subtracting decimals at Mia's party). Writes lessons/13-0x/aims.json.
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from common import mental, ways, worked, think, guided, write

PROVE_WHY = 'proving it in your own words, with the tray or the mat as your evidence, answers the lesson\'s big question.'
A = {}

A['13-01'] = {
  'mk-mental': mental('add or take away the tens with the tens and the ones with the ones', 'decimals work the same way: '
                      'tenths go with tenths and ones go with ones.'),
  'mk-think': think('how much juice is in the pitcher now', 'pour it into the pitcher or work on paper',
                    'trying it first shows that tenths can be added just like other things you count.'),
  'mk-ways': ways('the party punch'),
  'mk-guided': guided('pour in the whole liter first, then the tenths, count the full pitchers and the bands, and write the total.',
                      'adding decimals means adding ones to ones and tenths to tenths.'),
  'mk-worked': worked('the punch table'),
  'mk-table': ('add Pitcher 1 in columns, then subtract Pitcher 2 in columns: tenths first, then ones.',
               'lining up the decimal points keeps every digit in its own place.'),
  'mk-fix': ('pour 0.2 L and then 0.5 L into the pitcher, write how much there is, and write what Ana did wrong.',
             'finding a mistake in someone else\'s card helps you keep tenths in the tenths place.'),
  'mk-prove': ('pour 0.2 L, then 0.4 L, write what the pitcher holds, and write your proof.', PROVE_WHY),
}

A['13-02'] = {
  'mk-mental': mental('take enough from the second number to make ten, then add what is left', 'when tenths make ten or more, '
                      'you trade them for a whole, which is what this lesson is about.'),
  'mk-think': think('how much juice there is', 'pour it on the tray or work on paper',
                    'two kids got different answers, and trying it first shows what happens when the tenths fill up.'),
  'mk-ways': ways('the apple and grape juice'),
  'mk-guided': guided('pour 1.4 L onto the tray, trade when the ten slots fill, and write it in the column with the 1 you traded.',
                      'ten tenths make one whole, so a full tenths place has to be traded.'),
  'mk-worked': worked('the ribbon table'),
  'mk-table': ('add each pair of ribbons in columns, tenths first, trading if you need to; write a 0 in the empty tenths place for '
               'Ribbon 2.',
               'a whole number has an empty tenths place, and a 0 holds it so the digits line up.'),
  'mk-fix': ('put the tenths on the tray, trade when the slots fill, write the column with the 1 you traded, and write what Jack '
             'did wrong.',
             'finding a mistake in someone else\'s card helps you remember to trade.'),
  'mk-prove': ('pour 0.5 L onto 0.9 L on the tray, trade when the slots fill, write the amount, and write your proof.', PROVE_WHY),
}

A['13-03'] = {
  'mk-mental': mental('take away enough to get down to ten, then take away the rest', 'when there are not enough tenths to take '
                      'away, you break a whole into ten, which is what this lesson is about.'),
  'mk-think': think('how much punch will be left', 'pour it out on the tray or work on paper',
                    'there are not enough loose tenths, and trying it first shows what to do about that.'),
  'mk-ways': ways('the punch poured out'),
  'mk-guided': guided('pour 3.4 L out on the tray, break a liter when you run short, and write it in the column.',
                      'breaking one whole into ten tenths gives you enough to take away.'),
  'mk-worked': worked('the streamer table'),
  'mk-table': ('subtract each streamer in columns, checking whether there are enough tenths on top; write a 0 in the empty place '
               'for Streamer 2 first.',
               'subtracting decimals uses the same breaking as whole numbers, place by place.'),
  'mk-fix': ('pour out 1.6 L on the tray, break a liter when you run short, write the column with the crossed-out digits, and '
             'write what Nora did wrong.',
             'finding a mistake in someone else\'s card helps you break a whole instead of flipping the digits.'),
  'mk-prove': ('pour out 0.6 L, break the liter when the tenths run out, write the amount left, and write your proof.', PROVE_WHY),
}

A['13-04'] = {
  'mk-mental': mental('add the ones first, and if they make ten or more, send the ten to the tens', 'adding hundredths works '
                      'the same way: start at the smallest place and trade when it fills.'),
  'mk-think': think('how much money is in the jar now', 'use coins or work on paper',
                    'dimes are tenths and pennies are hundredths, and trying it first shows how coins and decimals match.'),
  'mk-ways': ways('the party jar'),
  'mk-guided': guided('put the second jar\'s coins on the mat, trade whenever a place fills, and write it in the column.',
                      'with hundredths there can be two trades, and each one opens a box above the next place.'),
  'mk-worked': worked('the coin jar ledger'),
  'mk-ledger': ('shade the tenths and hundredths on the board for Line 1 and write the total; then add Line 2 in columns, writing '
                'a 0 in the empty hundredths place first.',
                'tenths and hundredths can be added on a board or in columns, and both give the same total.'),
  'mk-fix': ('put 0.5 dollars (5 dimes) on the mat, write the column with a 0 in the hundredths place, and write what Leo did '
             'wrong.',
             'finding a mistake in someone else\'s count helps you line up tenths with tenths.'),
  'mk-prove': ('put 0.26 on the mat, pennies first, trade when the pennies fill, write the column and the total, and write your '
               'proof.',
               PROVE_WHY),
}

A['13-05'] = {
  'mk-mental': mental('count up to the next ten, then on to 100, and add the jumps', 'counting up to a whole is one way to find '
                      'change from a dollar.'),
  'mk-think': think('how much change Mia should get', 'break the dollar into coins or work on paper',
                    'you cannot pay cents from one coin until you break it, and trying it first shows why.'),
  'mk-ways': ways('the balloon and the dollar'),
  'mk-guided': guided('break the dollar into dimes and one dime into pennies, pay the store, and write it in the column.',
                      'taking hundredths from a whole dollar means breaking twice.'),
  'mk-worked': worked('Atlas\'s pattern'),
  'mk-pattern': ('find the number that goes with each decimal to make 1 (and the last one to make 0.1), and type it.',
                 'pairs that make one whole are a quick way to find change.'),
  'mk-fix': ('break the dollar and a dime, pay the store 0.43, write the column with the new digits, and write what Ana forgot.',
             'finding what someone else forgot helps you break the dollar the right way.'),
  'mk-prove': ('break the dollar into dimes and one dime into pennies, pay 0.24, write the change, and write your proof.',
               PROVE_WHY),
}

A['13-06'] = {
  'mk-mental': mental('hop from the smaller number to the next ten, then on to the bigger number, and add the hops',
                      'counting up is one way to find how much farther, and you will use it on the measuring tape.'),
  'mk-think': think('how much farther Mia jumped', 'hop along the measuring tape or work on paper',
                    'trying it first shows that "how much farther" is a subtraction question.'),
  'mk-ways': ways('the long jump'),
  'mk-guided': guided('subtract in columns, hundredths first, then tenths, then ones, dragging a digit onto the one to its right '
                      'when a top digit is too small.',
                      'subtracting hundredths may need a break in more than one place.'),
  'mk-worked': worked('the Field Day board'),
  'mk-field': ('subtract the ball throws in columns, then find how much finish line tape is left, filling in zeros where a place '
               'is empty.',
               'when the numbers have different places, a 0 fills the empty place so you can subtract.'),
  'mk-fix': ('fill in the zero, subtract in columns with the breaks, and write what Nico did wrong.',
             'finding a mistake in someone else\'s card helps you line up the places before you subtract.'),
  'mk-prove': ('fill in the zero, break a tenth when the hundredths are too small, write the difference, and write your proof.',
               'proving it in your own words, and checking by adding back, answers the lesson\'s big question.'),
}

A['13-07'] = {
  'mk-mental': mental('count up in cents to the next whole dollar', '100 cents make a dollar, and counting up to the dollar is '
                      'how you check change at the checkout.'),
  'mk-think': think('who read the price tag right', 'build the price with the fewest coins, then write it three ways',
                    'a price can be written in dollars and cents, in cents, or as a decimal, and trying it shows how they match.'),
  'mk-ways': ways('the party game\'s price'),
  'mk-guided': guided('build the price with the fewest coins, then write it three ways.',
                      'money is written with two digits after the point, even when one of them is 0.'),
  'mk-worked': worked('the checkout'),
  'mk-checkout': ('add the cart in columns, pennies first, then write $5 as $5.00 and subtract your total to find the change.',
                  'a shopping trip puts the whole unit together: add the prices, then subtract to find the change.'),
  'mk-fix': ('build the price with the fewest coins, write it three ways, and write what Leo did wrong.',
             'finding a mistake in someone else\'s tag helps you put the cents in the right places.'),
  'mk-prove': ('build $0.50 with the fewest coins, write it in cents and as a fraction of a dollar, and write your proof.',
               PROVE_WHY),
}

write(A)

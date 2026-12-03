# "You will / Why" boxes for Unit 12 (classical layer: Simon Stevin and the dikes). Writes lessons/12-0x/aims.json.
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from common import mental, ways, worked, think, guided, write

PROVE_WHY = 'proving it in your own words, with the board or the line as your evidence, answers the lesson\'s big question.'
A = {}

A['12-01'] = {
  'mk-mental': mental('count on from the parts you have to ten', 'ten tenths make one whole, so knowing what makes ten helps '
                      'you read tenths all lesson.'),
  'mk-think': think('how high the water is, written as a fraction and as a decimal', 'count the marks on the staff or work on '
                    'paper', 'trying it first shows that one rod cut into ten parts can be read two ways.'),
  'mk-ways': ways('the water gauge'),
  'mk-guided': guided('count the whole rods first, then the extra tenths, and write the whole rods, the tenths and the decimal.',
                      'the whole rods go before the dot and the tenths go after it.'),
  'mk-worked': worked('the gauge readings'),
  'mk-reads': ('read the gauge for each round: write the parts over ten and the decimal, and when the water is past the top, '
               'count the whole rods first.',
               'a tenth is one of ten equal parts, and a decimal is another way to write it.'),
  'mk-fix': ('decide whether the staff is one rod or six, write the real level as parts over ten and as a decimal, and write '
             'what Joost did wrong.',
             'finding a mistake in someone else\'s reading helps you remember what the whole is.'),
  'mk-prove': ('read the shaded staff as a fraction over ten, write the same reading as a decimal, and write your proof.',
               PROVE_WHY),
}

A['12-02'] = {
  'mk-mental': mental('count by tens to find how many tenths are in whole rods', 'every whole rod is ten tenths, so counting '
                      'by tens helps you change between whole rods and tenths.'),
  'mk-think': think('how far along the stake is, written as one number', 'count the steps on the line or work on paper',
                    'the stake is past whole rods, and trying it first shows how whole numbers and tenths go together.'),
  'mk-ways': ways('the survey stake'),
  'mk-guided': guided('count the whole rods, then the extra steps, and write the whole rods, the tenths and the decimal.',
                      'the dot goes between the whole rods and the tenths, so the order of counting matters.'),
  'mk-worked': worked('the survey line'),
  'mk-reads': ('count the steps past the 8 mark for Stake 1, then the whole rods and extra tenths on the strip for Stake 2, and '
               'write each as a decimal.',
               'a decimal can be read on a number line or on rods, and both show the same amount.'),
  'mk-fix': ('count the whole rods and the tenths on the strip, write the real measure, and write what Joost did wrong.',
             'finding a mistake in someone else\'s slip helps you put the digits in the right places.'),
  'mk-prove': ('read the whole rods and the tenths on the strip, work out how many tenths that is in all, and write your proof.',
               PROVE_WHY),
}

A['12-03'] = {
  'mk-mental': mental('count on from the squares you have to the next ten, then on to a hundred', 'a hundred squares make one '
                      'whole, so knowing what makes 100 helps you read hundredths.'),
  'mk-think': think('how wide the gap is, written as a fraction and as a decimal', 'count squares on the board or work on paper',
                    'trying it first shows why a tenth sometimes has to be cut into ten smaller parts.'),
  'mk-ways': ways('the gap in the gate'),
  'mk-guided': guided('shade the gap on the board (whole columns first, then the squares left over), and write the fraction over '
                      'a hundred and the decimal.',
                      'each full column is a tenth and each square is a hundredth, so you can read the decimal from the board.'),
  'mk-worked': worked('the gate boards'),
  'mk-reads': ('count the squares for each mark (full columns first, then the squares left over) and write the fraction over a '
               'hundred and the decimal.',
               'the tenths place and the hundredths place each need the right digit, even when a place has none.'),
  'mk-fix': ('look at whether the gap is four columns or four squares, write the real width as a fraction and a decimal, and '
             'write what Joost did wrong.',
             'finding a mistake in someone else\'s note helps you keep tenths and hundredths apart.'),
  'mk-prove': ('shade two whole columns, write them over a hundred and as a decimal with two places, and write your proof.',
               PROVE_WHY),
}

A['12-04'] = {
  'mk-mental': mental('add one to the ones place or ten to the tens place, and watch a place full of nines roll over',
                      'decimals roll over the same way when a place is full, which you will see all lesson.'),
  'mk-think': think('what the ledger says as each hundredth is added', 'drag squares onto the board or work on paper',
                    'trying it first shows what happens when the hundredths and the tenths fill up.'),
  'mk-ways': ways('the night watch\'s ledger'),
  'mk-guided': guided('shade the part left over on the working board (the whole rod is already beside it), and write the '
                      'hundredths over a hundred and the whole depth as a decimal.',
                      'a decimal with whole rods and hundredths is read in pieces: wholes, tenths, then hundredths.'),
  'mk-worked': worked('the flood ledger'),
  'mk-reads': ('read each entry: count the whole rods, any full columns and the squares left over, and write the part over a '
               'hundred and the whole depth.',
               'some decimals have no tenths, and the board shows when a 0 is needed.'),
  'mk-fix': ('look for full columns on the board, write the real depth as a fraction and a decimal, and write what Joost did '
             'wrong.',
             'finding a mistake in someone else\'s ledger helps you put a 0 in the tenths place when it belongs there.'),
  'mk-prove': ('read the whole rods and hundredths, find the 4 and the 7 on the board, and write your proof: what each digit is '
               'worth.',
               PROVE_WHY),
}

A['12-05'] = {
  'mk-mental': mental('find how many fives are in each number', 'cutting a hundred into groups of 5 makes twentieths, so this '
                      'helps you find bigger equal groups today.'),
  'mk-think': think('a fraction the carpenter can use for 0.45 of a rod', 'shade the board and cut it into equal groups, or work '
                    'on paper', 'trying it first shows that hundredths can often be grouped into bigger equal parts.'),
  'mk-ways': ways('the carpenter\'s beam'),
  'mk-guided': guided('shade 0.65 on the board, cut it into the biggest equal groups you can, and write the fraction in simplest '
                      'form.',
                      'the biggest groups that keep the shaded part whole give the simplest form.'),
  'mk-worked': worked('the guild\'s order'),
  'mk-reads': ('shade each length, cut the board with the knife into the biggest equal groups that keep whole groups shaded, and '
               'write the fraction; count the whole rod first for Length 2.',
               'a decimal can be renamed as a simpler fraction by grouping the hundredths.'),
  'mk-fix': ('shade 0.30, cut the board into bigger equal groups, write the fraction in simplest form, and write what Joost left '
             'undone.',
             'finding what someone else left undone helps you remember to finish with simplest form.'),
  'mk-prove': ('shade 0.90, cut it into the biggest equal groups that keep whole groups shaded, write the fraction, and write '
               'your proof.',
               PROVE_WHY),
}

A['12-06'] = {
  'mk-mental': mental('find what each number must be multiplied by to reach ten or a hundred', 'that number renames a fraction '
                      'with ten or a hundred on the bottom, which you do all lesson.'),
  'mk-think': think('the guild\'s amount as a decimal', 'cut the board into fifths and shade three, or work on paper',
                    'the ledger keeps only tenths and hundredths, and trying it first shows how a fifth fits into them.'),
  'mk-ways': ways('the guild\'s slip'),
  'mk-guided': guided('cut the board into twentieths with the knife, shade seven groups, and write the decimal.',
                      'cutting the board shows how many hundredths are in each group, so you can write the decimal.'),
  'mk-worked': worked('the guild slips'),
  'mk-reads': ('cut the board into the groups each slip says, shade the parts, and write the decimal; for Slip 2, write the whole '
               'rod first.',
               'any fraction with a bottom number that goes into 100 can be written as a decimal.'),
  'mk-fix': ('cut the board into twentieths, shade seven groups, write the squares over a hundred and the decimal, and write what '
             'Joost did wrong.',
             'finding a mistake in someone else\'s copy helps you remember the bottom number decides the group size.'),
  'mk-prove': ('cut the board into fifths, shade four, write the squares over a hundred and the decimal, and write your proof.',
               PROVE_WHY),
}

A['12-07'] = {
  'mk-mental': mental('line the numbers up and walk the digits from the left until two places differ', 'decimals are compared '
                      'the same way, place by place from the left.'),
  'mk-think': think('which depth is really greater', 'put both marks on the line or work on paper',
                    'more digits does not always mean more, and trying it first shows why.'),
  'mk-ways': ways('the two dike depths'),
  'mk-guided': guided('drag both marks onto the line (each step is a hundredth), then pick the sign that makes the statement '
                      'true.',
                      'a number line shows which decimal is greater, so you can check the sign you pick.'),
  'mk-worked': worked('the dike log'),
  'mk-reads': ('place both marks and pick the sign for the pair, then drag the three readings to their places and write them from '
               'least to greatest.',
               'comparing and ordering decimals uses the same place-by-place thinking.'),
  'mk-fix': ('drag both marks onto the line, pick the sign that makes the statement true, and write what Joost did wrong.',
             'finding a mistake in someone else\'s log helps you compare tenths before hundredths.'),
  'mk-prove': ('drag both marks onto the line, pick the sign, and write your proof: where each mark landed and what the places '
               'say.',
               PROVE_WHY),
}

A['12-08'] = {
  'mk-mental': mental('find the two tens each number lies between and see which one it is nearer to', 'rounding decimals works '
                      'the same way: find the neighbors, then the nearer one.'),
  'mk-think': think('which tenth the water is nearest to', 'stake the neighbors and mark halfway on the line, or work on paper',
                    'trying it first shows how the halfway point decides which way a number rounds.'),
  'mk-ways': ways('the gauge reading for the city'),
  'mk-guided': guided('stake the two whole rods the reading lies between, mark halfway, and round it.',
                      'rounding to whole rods uses the same three moves as rounding to tenths, with different neighbors.'),
  'mk-worked': worked('the city\'s report'),
  'mk-reads': ('for each reading, stake the two neighbors, mark the halfway tick, and round.',
               'the halfway tick shows which neighbor is nearer, even when a number is close to it.'),
  'mk-fix': ('stake the two tenths that 4.72 lies between, mark halfway, round to the nearest tenth, and write what Joost did '
             'wrong.',
             'finding a mistake in someone else\'s report helps you round to the place that was asked for.'),
  'mk-prove': ('stake the two tenths that 2.45 lies between, mark halfway, decide which side it falls on, round, and write your '
               'proof.',
               PROVE_WHY),
}

write(A)

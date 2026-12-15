/* OAO Math Manipulatives — catalog. Tools match the Dimensions Math classroom kits for Grades 3, 4 and 5
   (singaporemath.com kit lists) plus the drawn models the books use on every page. */
window.OAOM_DATA = (function () {
  var tools = [
    /* group: early number (PK–2) */
    { id: 'tenframe', g: 'Counting & Early Number', name: 'Ten Frames & Part-Part-Whole', grades: [-1, 0, 1], src: 'kit',
      kit: 'Magnetic Double Ten Frame & Part-Part-Whole Paddles', home: 'An egg carton cut to 10 cups.',
      what: 'Fill ten frames with counters to see numbers to 20, or split a whole into two parts.' },
    { id: 'bears', g: 'Counting & Early Number', name: 'Counting Bears', grades: [-1, 0, 1], src: 'kit',
      kit: 'Bear Counters (3 sizes, 4 colors) and Transparent Counters', home: 'Buttons, beans or toy animals.',
      what: 'Count, sort and make patterns with bears of different sizes and colors.' },
    { id: 'linkcubes', g: 'Counting & Early Number', name: 'Linking Cubes', grades: [-1, 0, 1, 2], src: 'kit',
      kit: 'Katie Kubes (Linking Cubes)', home: 'LEGO bricks or stacking blocks.',
      what: 'Snap cubes into trains and towers to count, compare, measure and make patterns.' },
    { id: 'dotcards', g: 'Counting & Early Number', name: 'Dot & Number Cards', grades: [-1, 0, 1, 2], src: 'kit',
      kit: 'Numerical Fluency Activity Cards', home: 'Index cards with dots drawn on them.',
      what: 'Show dot patterns, ten-frame cards and numerals to see amounts at a glance.' },
    { id: 'dominoes', g: 'Counting & Early Number', name: 'Dominoes', grades: [-1, 0, 1], src: 'kit',
      kit: 'Double-Six and Double-Nine Dominoes', home: 'A set of dominoes, or paper rectangles with dots.',
      what: 'Count the dots on each side, find the total and match dominoes.' },
    { id: 'sticks', g: 'Counting & Early Number', name: 'Bundling Sticks', grades: [1, 2], src: 'kit',
      kit: 'Craft Sticks and rubber bands', home: 'Craft sticks, straws or pencils with rubber bands.',
      what: 'Bundle 10 loose sticks into a ten, or unbundle a ten, to see tens and ones.' },
    { id: 'cuisenaire', g: 'Counting & Early Number', name: 'Cuisenaire Rods', grades: [0, 1, 2], src: 'kit',
      kit: 'Cuisenaire Rods', home: 'Paper strips cut 1 to 10 units long.',
      what: 'Line up colored rods 1 to 10 long to find number pairs, compare lengths and make trains.' },
    { id: 'beads', g: 'Counting & Early Number', name: 'Beads & Patterns', grades: [-1, 0], src: 'kit',
      kit: 'Beads and Pattern Cards Activity Set', home: 'Beads or cereal on a string.',
      what: 'String beads by color and shape to copy, extend and make patterns.' },
    { id: 'attrblocks', g: 'Geometry', name: 'Attribute Blocks', grades: [0, 1], src: 'kit',
      kit: 'Attribute Blocks', home: 'Paper shapes in two sizes and colors.',
      what: 'Sort shapes by color, shape, size and thickness.' },
    { id: 'solids', g: 'Geometry', name: 'Geometric Solids', grades: [-1, 0, 1, 2], src: 'kit',
      kit: 'Foam Geometric Solids', home: 'Boxes, cans, balls and cones from around the house.',
      what: 'Turn 3D shapes to see their faces, edges and corners, and find which ones stack or roll.' },
    { id: 'bucket', g: 'Measurement', name: 'Bucket Balance', grades: [-1, 0, 1, 2], src: 'kit',
      kit: 'Primary Bucket Balance', home: 'A coat hanger with two cups hanging from it.',
      what: 'Put things in each bucket to see which is heavier, which is lighter, or if they balance.' },
    /* group: number */
    { id: 'discs', g: 'Place Value', name: 'Number Discs', grades: [2, 3, 4, 5], src: 'kit',
      kit: 'Place Value Discs (4-value in Grade 3; 10-value, decimals to whole numbers, in Grades 4 and 5)', home: 'Write 1, 10, 100 and 1,000 on paper circles or coins.',
      what: 'Build numbers with discs. Break a disc into 10 smaller ones, or trade 10 for 1 bigger one.' },
    { id: 'pvcards', g: 'Place Value', name: 'Place-Value Cards', grades: [1, 2, 3, 4, 5], src: 'kit',
      kit: 'Sensational Math Place Value Cards (4-value Grade 3; 10-value Grades 4 and 5)', home: 'Write 3,000 / 400 / 50 / 6 on strips of paper and stack them.',
      what: 'Pull the stacked cards apart to see what each digit is worth, then push them back together.' },
    { id: 'blocks', g: 'Place Value', name: 'Base-Ten Blocks', grades: [1, 2, 3, 4, 5], src: 'kit',
      kit: 'Base Ten Units, Rods, Flats and Thousand Cube', home: 'Draw dots, sticks and squares on paper.',
      what: 'Ones, tens, hundreds and thousands you can break apart and group.' },
    { id: 'bond', g: 'Models', name: 'Number Bond', grades: [0, 1, 2, 3, 4, 5], src: 'model',
      kit: 'Drawn in the textbook and workbook', home: 'Draw a circle for the whole and circles for the parts.',
      what: 'Split a whole into parts, or put parts together to make the whole.' },
    { id: 'bar', g: 'Models', name: 'Bar Model', grades: [1, 2, 3, 4, 5], src: 'model',
      kit: 'Drawn in the textbook and workbook', home: 'Draw bars on paper or a dry-erase sleeve.',
      what: 'Draw a word problem with bars so you can see what you know and what you need to find.' },
    { id: 'numberline', g: 'Models', name: 'Number Line', grades: [1, 2, 3, 4, 5], src: 'model',
      kit: 'Folding Meter/Yard Stick works as a number line', home: 'Draw a line and mark equal jumps.',
      what: 'Mark whole numbers, fractions or decimals on a line and show hops between them.' },
    { id: 'counters', g: 'Operations', name: 'Counters & Arrays', grades: [-1, 0, 1, 2, 3, 4, 5], src: 'kit',
      kit: 'Two-Color Counters (red/yellow)', home: 'Beans, buttons or cereal pieces.',
      what: 'Make rows and columns to multiply, or share counters into equal groups to divide.' },
    { id: 'hundred', g: 'Operations', name: 'Hundred Chart & Times Table', grades: [0, 1, 2, 3, 4, 5], src: 'kit',
      kit: 'Hundred Number Board', home: 'Print the blank chart from this page.',
      what: 'Skip-count, find multiples and factors, and spot patterns.' },
    { id: 'dice', g: 'Operations', name: 'Dice & Number Cards', grades: [-1, 0, 1, 2, 3, 4, 5], src: 'kit',
      kit: '10-Sided Dice (0–9), Blank Dice, playing cards and fact cards', home: 'A deck of playing cards (face cards out).',
      what: 'Roll dice or flip digit cards to make numbers and play practice games.' },
    /* group: fractions + decimals */
    { id: 'fbars', g: 'Fractions & Decimals', name: 'Fraction Tiles', grades: [2, 3, 4, 5], src: 'kit',
      kit: 'Fraction Tiles with Tray (numbered)', home: 'Fold and cut paper strips the same length.',
      what: 'Stack fraction tiles under one whole to compare, find equal fractions and add.' },
    { id: 'fcircles', g: 'Fractions & Decimals', name: 'Fraction Circles', grades: [2, 3, 4, 5], src: 'kit',
      kit: 'Fraction Circles (Grades 4 and 5 supply list)', home: 'Paper plates cut into equal slices.',
      what: 'Shade slices of circles to show fractions and mixed numbers.' },
    { id: 'decgrid', g: 'Fractions & Decimals', name: 'Decimal Grid', grades: [4, 5], src: 'model',
      kit: 'Centimeter Grid Dry-Erase Board (a 10 by 10 square)', home: 'Draw a 10 by 10 square on grid paper.',
      what: 'Shade tenths and hundredths to see decimals, fractions and percents.' },
    { id: 'money', g: 'Fractions & Decimals', name: 'Coins & Bills', grades: [1, 2, 3, 4, 5], src: 'kit',
      kit: 'Classroom Money Kit / Magnetic Money Set', home: 'Real coins from a jar.',
      what: 'Count money, make amounts and make change.' },
    /* group: measurement */
    { id: 'ruler', g: 'Measurement', name: 'Rulers & Measuring Tape', grades: [2, 3, 4, 5], src: 'kit',
      kit: '12-inch rulers, English/Metric Tape Measure, Folding Meter/Yard Stick', home: 'Any ruler or tape measure.',
      what: 'Measure in centimeters, meters, inches, feet and yards.' },
    { id: 'scale', g: 'Measurement', name: 'Scale & Balance', grades: [2, 3, 4, 5], src: 'kit',
      kit: 'Platform Scale (5 kg / 11 lb), Metric Weights, Balance', home: 'A kitchen or bathroom scale.',
      what: 'Read a scale dial and balance weights in grams, kilograms, ounces and pounds.' },
    { id: 'beaker', g: 'Measurement', name: 'Beakers & Measuring Cups', grades: [2, 3, 4, 5], src: 'kit',
      kit: 'Metric Beakers, Liquid Measuring Set, Liter Cube', home: 'Kitchen measuring cups and a water bottle.',
      what: 'Fill and read beakers in milliliters and liters, or cups, pints, quarts and gallons.' },
    { id: 'clock', g: 'Measurement', name: 'Clock & Timer', grades: [0, 1, 2, 3, 4, 5], src: 'kit',
      kit: 'Demonstration Clock, Student Clocks, Digital Timer', home: 'A clock with hands, or a paper-plate clock.',
      what: 'Move the hands to tell time and find how much time has passed.' },
    /* group: geometry */
    { id: 'tiles', g: 'Geometry', name: 'Color Tiles & Area Grid', grades: [2, 3, 4, 5], src: 'kit',
      kit: 'Color Tiles, Centimeter Grid Dry-Erase Board', home: 'Squares cut from sticky notes.',
      what: 'Lay square tiles to find area and walk the edges to find perimeter.' },
    { id: 'geoboard', g: 'Geometry', name: 'Geoboard', grades: [-1, 0, 1, 2, 3, 4, 5], src: 'kit',
      kit: '11 by 11 Pin Grid Geoboard', home: 'Dot paper and a pencil.',
      what: 'Stretch bands between pins to make lines, angles and shapes.' },
    { id: 'whiteboard', g: 'Geometry', name: 'Grid Whiteboard', grades: [0, 1, 2, 3, 4, 5], src: 'kit',
      kit: 'Centimeter Grid Dry-Erase Boards and SmartPAL Dry-Erase Sleeves', home: 'Grid paper in a page protector.',
      what: 'Draw, write and show your work on grid, dot or blank paper.' },
    { id: 'tangram', g: 'Geometry', name: 'Tangrams', grades: [0, 1, 2, 3, 4], src: 'kit',
      kit: 'Tangrams', home: 'Cut a paper square into the seven pieces.',
      what: 'Slide, turn and flip seven pieces to build shapes and pictures.' },
    { id: 'pattern', g: 'Geometry', name: 'Pattern Blocks', grades: [-1, 0, 1, 2, 3, 4, 5], src: 'kit',
      kit: 'Pattern Blocks', home: 'Print and cut the shapes.',
      what: 'Build designs, find lines of symmetry and see fractions of a hexagon.' },
    { id: 'protractor', g: 'Geometry', name: 'Protractor', grades: [4, 5], src: 'kit',
      kit: '4-inch Clear Protractor', home: 'A paper protractor (print this page).',
      what: 'Move the arms to make an angle and read its size in degrees.' },
    { id: 'setsquare', g: 'Geometry', name: 'Set Squares & Ruler', grades: [3, 4, 5], src: 'kit',
      kit: 'Triangle Ruler Set (30°/60° and 45°/90°)', home: 'The corner of a sheet of paper is a right angle.',
      what: 'Slide and turn triangle rulers to draw perpendicular and parallel lines.' },
    { id: 'compass', g: 'Geometry', name: 'Compass', grades: [3, 4, 5], src: 'kit',
      kit: 'Plastic Safety Compass', home: 'A pencil tied to a string with a pushpin.',
      what: 'Set the radius and swing the pencil to draw circles.' },
    { id: 'trademat', g: 'Measurement', name: 'Trade Mat', grades: [3, 4, 5], src: 'model',
      kit: 'Place Value Discs used as “big” and “small” units, like the kit’s disc mat', home: 'Two kinds of coins or buttons: one kind is the big unit, the other the small unit.',
      what: 'Add and take away amounts with two units, like feet and inches, trading 1 big for 12, 16 or 100 small.' },
    { id: 'barstrip', g: 'Measurement', name: 'Bar Strip', grades: [3, 4, 5], src: 'model',
      kit: 'Fraction Tiles and a Folding Meter/Yard Stick', home: 'Paper strips cut to the same length.',
      what: 'Fill one long bar with smaller pieces to see how many fit, or compare two amounts on the same scale.' },
    { id: 'cubes', g: 'Geometry', name: 'Unit Cubes', grades: [2, 4, 5], src: 'kit',
      kit: 'Centimeter Cubes, Linking Cubes, Liter Cube', home: 'Sugar cubes or small blocks.',
      what: 'Stack cubes to build boxes and find volume.' }
  ];
  var groups = ['Counting & Early Number', 'Place Value', 'Models', 'Operations', 'Fractions & Decimals', 'Measurement', 'Geometry'];
  /* lesson links: G4 lives beside this folder; G3 and G5 are the sister repos on GitHub Pages */
  var base = { 3: 'https://optimaondemand.github.io/optima-3rd-math/', 4: '../', 5: 'https://optimaondemand.github.io/optima-5th-math/' };
  var units = {}; var lessons = [];
  var LESSONS = [["3.01.01", "Place Value Part 1", "math-lesson-3-01-01-place-value-part-1.html"], ["3.01.02", "Place Value Part 2", "math-lesson-3-01-02-place-value-part-2.html"], ["3.01.03", "Comparing Numbers", "math-lesson-3-01-03-comparing-numbers.html"], ["3.01.04", "The Number Line", "math-lesson-3-01-04-the-number-line.html"], ["3.01.05", "Number Patterns", "math-lesson-3-01-05-number-patterns.html"], ["3.01.06", "Rounding to the Nearest Thousand", "math-lesson-3-01-06-rounding-to-the-nearest-thousand.html"], ["3.01.07", "Rounding to the Nearest Hundred", "math-lesson-3-01-07-rounding-to-the-nearest-hundred.html"], ["3.01.08", "Rounding to the Nearest Ten", "math-lesson-3-01-08-rounding-to-the-nearest-ten.html"], ["3.02.01", "Mental Addition Part 1", "math-lesson-3-02-01-mental-addition-part-1.html"], ["3.02.02", "Mental Addition Part 2", "math-lesson-3-02-02-mental-addition-part-2.html"], ["3.02.03", "Mental Subtraction Part 1", "math-lesson-3-02-03-mental-subtraction-part-1.html"], ["3.02.04", "Mental Subtraction Part 2", "math-lesson-3-02-04-mental-subtraction-part-2.html"], ["3.02.05", "Making 100 and 1,000", "math-lesson-3-02-05-making-100-and-1000.html"], ["3.02.06", "Numbers Close to Hundreds", "math-lesson-3-02-06-numbers-close-to-hundreds.html"], ["3.02.07", "Sum and Difference", "math-lesson-3-02-07-sum-and-difference.html"], ["3.02.08", "Word Problems Part 1", "math-lesson-3-02-08-word-problems-part-1.html"], ["3.02.09", "Word Problems Part 2", "math-lesson-3-02-09-word-problems-part-2.html"], ["3.02.10", "Two Step Word Problems", "math-lesson-3-02-10-two-step-word-problems.html"], ["3.03.01", "Addition with Regrouping", "math-lesson-3-03-01-addition-with-regrouping.html"], ["3.03.02", "Subtraction with Regrouping Part 1", "math-lesson-3-03-02-subtraction-with-regrouping-part-1.html"], ["3.03.03", "Subtraction with Regrouping Part 2", "math-lesson-3-03-03-subtraction-with-regrouping-part-2.html"], ["3.03.04", "Estimating Sums and Differences Part 1", "math-lesson-3-03-04-estimating-sums-and-differences-part-1.html"], ["3.03.05", "Estimating Sums and Differences Part 2", "math-lesson-3-03-05-estimating-sums-and-differences-part-2.html"], ["3.03.06", "Word Problems", "math-lesson-3-03-06-word-problems.html"], ["3.04.01", "Looking Back At Multiplication", "math-lesson-3-04-01-looking-back-at-multiplication.html"], ["3.04.02", "Strategies For Finding the Product", "math-lesson-3-04-02-strategies-for-finding-the-product.html"], ["3.04.03", "Looking Back At Division", "math-lesson-3-04-03-looking-back-at-division.html"], ["3.04.04", "Multiplying and Dividing with 0 and 1", "math-lesson-3-04-04-multiplying-and-dividing-with-0-and-1.html"], ["3.04.05", "Division with Remainders", "math-lesson-3-04-05-division-with-remainders.html"], ["3.04.06", "Odd and Even Numbers", "math-lesson-3-04-06-odd-and-even-numbers.html"], ["3.04.07", "Word Problems Part 1", "math-lesson-3-04-07-word-problems-part-1.html"], ["3.04.08", "Word Problems Part 2", "math-lesson-3-04-08-word-problems-part-2.html"], ["3.04.09", "Two Step Word Problems", "math-lesson-3-04-09-two-step-word-problems.html"], ["3.05.01", "Multiplying Ones, Tens and Hundreds", "math-lesson-3-05-01-multiplying-ones-tens-and-hundreds.html"], ["3.05.02", "Multiplication Without Regrouping", "math-lesson-3-05-02-multiplication-without-regrouping.html"], ["3.05.03", "Multiplication with Regrouping Tens", "math-lesson-3-05-03-multiplication-with-regrouping-tens.html"], ["3.05.04", "Multiplication with Regrouping Ones", "math-lesson-3-05-04-multiplication-with-regrouping-ones.html"], ["3.05.05", "Multiplication with Regrouping Ones and Tens", "math-lesson-3-05-05-multiplication-with-regrouping-ones-and-tens.html"], ["3.05.06", "Three-Digit Multiplication One Regrouping", "math-lesson-3-05-06-three-digit-multiplication-one-regrouping.html"], ["3.05.07", "Multiplication with Multiple Regroupings", "math-lesson-3-05-07-multiplication-with-multiple-regroupings.html"], ["3.06.01", "Dividing Tens and Hundreds", "math-lesson-3-06-01-dividing-tens-and-hundreds.html"], ["3.06.02", "Dividing 2-Digit by 2 Part 1", "math-lesson-3-06-02-dividing-2-digit-by-2-part-1.html"], ["3.06.03", "Dividing 2-Digit by 2 Part 2", "math-lesson-3-06-03-dividing-2-digit-by-2-part-2.html"], ["3.06.04", "Dividing 2-Digit by 3, 4 and 5", "math-lesson-3-06-04-dividing-2-digit-by-3-4-and-5.html"], ["3.06.05", "Dividing 3-Digit by 2", "math-lesson-3-06-05-dividing-3-digit-by-2.html"], ["3.06.06", "Dividing 3-Digit by 3, 4 and 5", "math-lesson-3-06-06-dividing-3-digit-by-3-4-and-5.html"], ["3.06.07", "Three-Digit Quotients and 2-Digit Divisors", "math-lesson-3-06-07-three-digit-quotient-2-digits.html"], ["3.07.01", "Picture Graphs and Bar Graphs", "math-lesson-3-07-01-picture-graphs-and-bar-graphs.html"], ["3.07.02", "Bar Graphs and Tables", "math-lesson-3-07-02-bar-graphs-and-tables.html"], ["3.08.01", "Multiplication Table of 6", "math-lesson-3-08-01-multiplication-table-of-6.html"], ["3.08.02", "Multiplication Table of 7", "math-lesson-3-08-02-multiplication-table-of-7.html"], ["3.08.03", "Multiplying by 6 and 7", "math-lesson-3-08-03-multiplying-by-6-and-7.html"], ["3.08.04", "Dividing by 6 and 7", "math-lesson-3-08-04-dividing-by-6-and-7.html"], ["3.08.05", "Multiplication Table of 8", "math-lesson-3-08-05-multiplication-table-of-8.html"], ["3.08.06", "Multiplication Table of 9", "math-lesson-3-08-06-multiplication-table-of-9.html"], ["3.08.07", "Multiplying by 8 and 9", "math-lesson-3-08-07-multiplying-by-8-and-9.html"], ["3.09.01", "Fractions of a Whole", "math-lesson-3-09-01-fractions-of-a-whole.html"], ["3.09.02", "Fractions on a Number Line", "math-lesson-3-09-02-fractions-on-a-number-line.html"], ["3.09.03", "Comparing Fractions Like Denominators", "math-lesson-3-09-03-comparing-fractions-like-denominators.html"], ["3.09.04", "Comparing Fractions Like Numerators", "math-lesson-3-09-04-comparing-fractions-like-numerators.html"], ["3.10.01", "Equivalent Fractions", "math-lesson-3-10-01-equivalent-fractions.html"], ["3.10.02", "Finding Equivalent Fractions", "math-lesson-3-10-02-finding-equivalent-fractions.html"], ["3.10.03", "Simplifying Fractions", "math-lesson-3-10-03-simplifying-fractions.html"], ["3.10.04", "Comparing Fractions Part 1", "math-lesson-3-10-04-comparing-fractions-part-1.html"], ["3.10.05", "Comparing Fractions Part 2", "math-lesson-3-10-05-comparing-fractions-part-2.html"], ["3.10.06", "Adding and Subtracting Fractions Part 1", "math-lesson-3-10-06-adding-subtracting-fractions-part-1.html"], ["3.10.07", "Adding and Subtracting Fractions Part 2", "math-lesson-3-10-07-adding-subtracting-fractions-part-2.html"], ["3.11.01", "Meters and Centimeters", "math-lesson-3-11-01-meters-and-centimeters.html"], ["3.11.02", "Subtracting from Meters", "math-lesson-3-11-02-subtracting-from-meters.html"], ["3.11.03", "Kilometers", "math-lesson-3-11-03-kilometers.html"], ["3.11.04", "Subtracting from Kilometers", "math-lesson-3-11-04-subtracting-from-kilometers.html"], ["3.11.05", "Liters and Milliliters", "math-lesson-3-11-05-liters-and-milliliters.html"], ["3.11.06", "Kilograms and Grams", "math-lesson-3-11-06-kilograms-and-grams.html"], ["3.11.07", "Word Problems", "math-lesson-3-11-07-word-problems.html"], ["3.12.01", "Circles", "math-lesson-3-12-01-circles.html"], ["3.12.02", "Angles", "math-lesson-3-12-02-angles.html"], ["3.12.03", "Right Angles", "math-lesson-3-12-03-right-angles.html"], ["3.12.04", "Triangles", "math-lesson-3-12-04-triangles.html"], ["3.12.05", "Properties of Triangles", "math-lesson-3-12-05-properties-of-triangles.html"], ["3.12.06", "Properties of Quadrilaterals", "math-lesson-3-12-06-properties-of-quadrilaterals.html"], ["3.12.07", "Using a Compass", "math-lesson-3-12-07-using-a-compass.html"], ["4.01.01", "Numbers to 100,000", "math-lesson-4-01-01-numbers-to-100000.html"], ["4.01.02", "Numbers to 1,000,000", "math-lesson-4-01-02-numbers-to-1000000.html"], ["4.01.03", "Number Patterns", "math-lesson-4-01-03-number-patterns.html"], ["4.01.04", "Comparing and Ordering Numbers", "math-lesson-4-01-04-comparing-and-ordering-numbers.html"], ["4.01.05", "Rounding 5-Digit Numbers", "math-lesson-4-01-05-rounding-5-digit-numbers.html"], ["4.01.06", "Rounding 6-Digit Numbers", "math-lesson-4-01-06-rounding-6-digit-numbers.html"], ["4.01.07", "Calculations and Place Value", "math-lesson-4-01-07-calculations-and-place-value.html"], ["4.02.01", "Addition", "math-lesson-4-02-01-addition.html"], ["4.02.02", "Subtraction", "math-lesson-4-02-02-subtraction.html"], ["4.02.03", "Other Ways to Add and Subtract Part 1", "math-lesson-4-02-03-other-ways-add-subtract-pt1.html"], ["4.02.04", "Other Ways to Add and Subtract Part 2", "math-lesson-4-02-04-other-ways-add-subtract-pt2.html"], ["4.02.05", "Word Problems", "math-lesson-4-02-05-word-problems.html"], ["4.03.01", "Multiples", "math-lesson-4-03-01-multiples.html"], ["4.03.02", "Common Multiples", "math-lesson-4-03-02-common-multiples.html"], ["4.03.03", "Factors", "math-lesson-4-03-03-factors.html"], ["4.03.04", "Prime and Composite", "math-lesson-4-03-04-prime-and-composite.html"], ["4.03.05", "Common Factors", "math-lesson-4-03-05-common-factors.html"], ["4.04.01", "Mental Math Multiplication", "math-lesson-4-04-01-mental-math-multiplication.html"], ["4.04.02", "Multiplying by a 1-Digit Number Part 1", "math-lesson-4-04-02-multiplying-1-digit-pt1.html"], ["4.04.03", "Multiplying by a 1-Digit Number Part 2", "math-lesson-4-04-03-multiplying-1-digit-pt2.html"], ["4.04.04", "Multiplying by a Multiple of 10", "math-lesson-4-04-04-multiplying-by-multiple-of-10.html"], ["4.04.05", "Multiplying by a 2-Digit Number Part 1", "math-lesson-4-04-05-multiplying-by-2-digit-pt1.html"], ["4.04.06", "Multiplying by a 2-Digit Number Part 2", "math-lesson-4-04-06-multiplying-by-2-digit-pt2.html"], ["4.05.01", "Mental Math Division", "math-lesson-4-05-01-mental-math-division.html"], ["4.05.02", "Estimation and Division", "math-lesson-4-05-02-estimation-division.html"], ["4.05.03", "Dividing 4-Digit Numbers", "math-lesson-4-05-03-dividing-4-digit.html"], ["4.05.04", "Division Word Problems", "math-lesson-4-05-04-division-word-problems.html"], ["4.06.01", "Equivalent Fractions", "math-lesson-4-06-01-equivalent-fractions.html"], ["4.06.02", "Comparing and Ordering Fractions", "math-lesson-4-06-02-comparing-ordering-fractions.html"], ["4.06.03", "Improper Fractions and Mixed Numbers", "math-lesson-4-06-03-improper-and-mixed.html"], ["4.06.04", "Improper Fractions to Mixed Numbers", "math-lesson-4-06-04-improper-to-mixed.html"], ["4.06.05", "Mixed Numbers to Improper Fractions", "math-lesson-4-06-05-mixed-to-improper.html"], ["4.06.06", "Fractions and Division", "math-lesson-4-06-06-fractions-and-division.html"], ["4.07.01", "Adding and Subtracting Fractions", "math-lesson-4-07-01-add-subtract-fractions.html"], ["4.07.02", "Adding and Subtracting with Different Denominators", "math-lesson-4-07-02-add-subtract-different-denom.html"], ["4.07.03", "Adding a Fraction to a Mixed Number", "math-lesson-4-07-03-mixed-plus-fraction.html"], ["4.07.04", "Adding Mixed Numbers", "math-lesson-4-07-04-adding-mixed-numbers.html"], ["4.07.05", "Subtracting a Fraction from a Mixed Number", "math-lesson-4-07-05-subtract-fraction-from-mixed.html"], ["4.07.06", "Subtracting Mixed Numbers", "math-lesson-4-07-06-subtracting-mixed-numbers.html"], ["4.08.01", "Unit Fraction Times a Whole Number", "math-lesson-4-08-01-unit-fraction-times-whole.html"], ["4.08.02", "Fraction Times a Whole Number Part 1", "math-lesson-4-08-02-fraction-times-whole-pt1.html"], ["4.08.03", "Fraction Times a Whole Number Part 2", "math-lesson-4-08-03-fraction-times-whole-pt2.html"], ["4.08.04", "Fraction of a Set", "math-lesson-4-08-04-fraction-of-a-set.html"], ["4.08.05", "Whole Number Times a Fraction Part 1", "math-lesson-4-08-05-whole-times-fraction-pt1.html"], ["4.08.06", "Whole Number Times a Fraction Part 2", "math-lesson-4-08-06-whole-times-fraction-pt2.html"], ["4.08.07", "Word Problems", "math-lesson-4-08-07-word-problems.html"], ["4.08.08", "Word Problems Part 2", "math-lesson-4-08-08-word-problems-part-2.html"], ["4.09.01", "Mode, Median and Range", "math-lesson-4-09-01-mode-median-range.html"], ["4.09.02", "Line Plots", "math-lesson-4-09-02-line-plots.html"], ["4.09.03", "Stem-and-Leaf Plots", "math-lesson-4-09-03-stem-and-leaf.html"], ["4.09.04", "Data Word Problems", "math-lesson-4-09-04-data-word-problems.html"], ["4.09.05", "Line Graphs", "math-lesson-4-09-05-line-graphs.html"], ["4.09.06", "Drawing Line Graphs", "math-lesson-4-09-06-drawing-line-graphs.html"], ["4.10.01", "Metric Units", "math-lesson-4-10-01-metric-units.html"], ["4.10.02", "Customary Length", "math-lesson-4-10-02-customary-length.html"], ["4.10.03", "Customary Weight", "math-lesson-4-10-03-customary-weight.html"], ["4.10.04", "Customary Capacity", "math-lesson-4-10-04-customary-capacity.html"], ["4.10.05", "Units of Time", "math-lesson-4-10-05-units-of-time.html"], ["4.10.06", "Fractions and Measurement", "math-lesson-4-10-06-fractions-and-measurement.html"], ["4.10.07", "Fractions and Measurement Part 2", "math-lesson-4-10-07-fractions-and-measurement-part-2.html"], ["4.11.01", "Area of Rectangles Part 1", "math-lesson-4-11-01-area-of-rectangles-part-1.html"], ["4.11.02", "Area of Rectangles Part 2", "math-lesson-4-11-02-area-of-rectangles-part-2.html"], ["4.11.03", "Area of Composite Figures", "math-lesson-4-11-03-area-of-composite-figures.html"], ["4.11.04", "Perimeter Part 1", "math-lesson-4-11-04-perimeter-part-1.html"], ["4.11.05", "Perimeter Part 2", "math-lesson-4-11-05-perimeter-part-2.html"], ["4.12.01", "Tenths Part 1", "math-lesson-4-12-01-tenths-pt-1_v2.html"], ["4.12.02", "Tenths Part 2", "math-lesson-4-12-02-tenths-pt-2_v2.html"], ["4.12.03", "Hundredths Part 1", "math-lesson-4-12-03-hundredths-pt-1_v2.html"], ["4.12.04", "Hundredths Part 2", "math-lesson-4-12-04-hundredths-pt-2_v2.html"], ["4.12.05", "Decimals to Fractions", "math-lesson-4-12-05-decimals-to-fractions_v2.html"], ["4.12.06", "Fractions to Decimals", "math-lesson-4-12-06-fractions-to-decimals_v2.html"], ["4.12.07", "Comparing Decimals", "math-lesson-4-12-07-comparing-decimals_v2.html"], ["4.12.08", "Rounding Decimals", "math-lesson-4-12-08-rounding-decimals_v2.html"], ["4.13.01", "Adding and Subtracting Tenths", "math-lesson-4-13-01-adding-subtracting-tenths.html"], ["4.13.02", "Adding Tenths with Regrouping", "math-lesson-4-13-02-adding-tenths-regrouping.html"], ["4.13.03", "Subtracting Tenths with Regrouping", "math-lesson-4-13-03-subtracting-tenths-regrouping.html"], ["4.13.04", "Adding Hundredths", "math-lesson-4-13-04-adding-hundredths.html"], ["4.13.05", "Subtracting from 1 and 0.1", "math-lesson-4-13-05-subtracting-from-1-and-0-1.html"], ["4.13.06", "Subtracting Hundredths", "math-lesson-4-13-06-subtracting-hundredths.html"], ["4.13.07", "Money, Decimals and Fractions", "math-lesson-4-13-07-money-decimals-fractions.html"], ["4.14.01", "Multiplying Tenths and Hundredths", "math-lesson-4-14-01-multiplying-tenths-hundredths.html"], ["4.14.02", "Multiplying Decimals Whole Number Part 1", "math-lesson-4-14-02-multiplying-decimals-whole-number-part-1.html"], ["4.14.03", "Multiplying Decimals Whole Number Part 2", "math-lesson-4-14-03-multiplying-decimals-whole-number-part-2.html"], ["4.14.04", "Dividing Tenths and Hundredths", "math-lesson-4-14-04-dividing-tenths-hundredths.html"], ["4.14.05", "Dividing Decimals Whole Number Part 1", "math-lesson-4-14-05-dividing-decimals-whole-number-part-1.html"], ["4.14.06", "Dividing Decimals Whole Number Part 2", "math-lesson-4-14-06-dividing-decimals-whole-number-part-2.html"], ["4.14.07", "Dividing Decimals Whole Number Part 3", "math-lesson-4-14-07-dividing-decimals-whole-number-part-3.html"], ["4.15.01", "Size of Angles", "math-lesson-4-15-01-size-of-angles.html"], ["4.15.02", "Measuring Angles", "math-lesson-4-15-02-measuring-angles.html"], ["4.15.03", "Drawing Angles", "math-lesson-4-15-03-drawing-angles.html"], ["4.15.04", "Adding and Subtracting Angles", "math-lesson-4-15-04-adding-subtracting-angles.html"], ["4.15.05", "Reflex Angles", "math-lesson-4-15-05-reflex-angles.html"], ["4.16.01", "Perpendicular Lines", "math-lesson-4-16-01-perpendicular-lines.html"], ["4.16.02", "Parallel Lines", "math-lesson-4-16-02-parallel-lines.html"], ["4.16.03", "Drawing Perpendicular and Parallel Lines", "math-lesson-4-16-03-drawing-perpendicular-parallel.html"], ["4.16.04", "Quadrilaterals", "math-lesson-4-16-04-quadrilaterals.html"], ["4.16.05", "Lines of Symmetry", "math-lesson-4-16-05-lines-of-symmetry.html"], ["4.16.06", "Symmetrical Figures and Patterns", "math-lesson-4-16-06-symmetrical-figures-patterns.html"], ["4.17.01", "Cuboids", "math-lesson-4-17-01-cuboids.html"], ["4.17.02", "Nets of Cuboids", "math-lesson-4-17-02-nets-of-cuboids.html"], ["4.17.03", "Faces and Edges of Cuboids", "math-lesson-4-17-03-faces-edges-of-cuboids.html"], ["5.01.01", "Multiplying by 10, 100 and 1,000", "math-lesson-5-01-01-multiplying-by-10-100-1000.html"], ["5.01.02", "Dividing by 10, 100 and 1,000", "math-lesson-5-01-02-dividing-by-10-100-1000.html"], ["5.01.03", "Multiplying by Tens, Hundreds and Thousands", "math-lesson-5-01-03-multiplying-by-tens-hundreds-thousands.html"], ["5.01.04", "Dividing by Tens, Hundreds and Thousands", "math-lesson-5-01-04-dividing-by-tens-hundreds-thousands.html"], ["5.02.01", "Expressions with Parentheses", "math-lesson-5-02-01-expressions-with-parentheses.html"], ["5.02.02", "Order of Operations Part 1", "math-lesson-5-02-02-order-of-operations-part-1.html"], ["5.02.03", "Order of Operations Part 2", "math-lesson-5-02-03-order-of-operations-part-2.html"], ["5.02.04", "Other Ways to Write and Evaluate Expressions", "math-lesson-5-02-04-other-ways-to-write-and-evaluate-expressions.html"], ["5.02.05", "Word Problems Part 1", "math-lesson-5-02-05-word-problems-part-1.html"], ["5.02.06", "Word Problems Part 2", "math-lesson-5-02-06-word-problems-part-2.html"], ["5.03.01", "Multiplying by a 2-Digit Number Part 1", "math-lesson-5-03-01-multiplying-by-a-2-digit-number-part-1.html"], ["5.03.02", "Multiplying by a 2-Digit Number Part 2", "math-lesson-5-03-02-multiplying-by-a-2-digit-number-part-2.html"], ["5.03.03", "Dividing by a Multiple of Ten", "math-lesson-5-03-03-dividing-by-a-multiple-of-ten.html"], ["5.03.04", "Divide a 2-Digit Number by a 2-Digit Number", "math-lesson-5-03-04-divide-a-2-digit-number-by-a-2-digit-number.html"], ["5.03.05", "Divide a 3-Digit Number by a 2-Digit Number Part 1", "math-lesson-5-03-05-divide-a-3-digit-number-by-a-2-digit-number-part-1.html"], ["5.03.06", "Divide a 3-Digit Number by a 2-Digit Number Part 2", "math-lesson-5-03-06-divide-a-3-digit-number-by-a-2-digit-number-part-2.html"], ["5.03.07", "Divide a 4-Digit Number by a 2-Digit Number", "math-lesson-5-03-07-divide-a-4-digit-number-by-a-2-digit-number.html"], ["5.04.01", "Fractions and Division", "math-lesson-5-04-01-fractions-and-division.html"], ["5.04.02", "Adding Unlike Fractions", "math-lesson-5-04-02-adding-unlike-fractions.html"], ["5.04.03", "Subtracting Unlike Fractions", "math-lesson-5-04-03-subtracting-unlike-fractions.html"], ["5.04.04", "Adding Mixed Numbers Part 1", "math-lesson-5-04-04-adding-mixed-numbers-part-1.html"], ["5.04.05", "Adding Mixed Numbers Part 2", "math-lesson-5-04-05-adding-mixed-numbers-part-2.html"], ["5.04.06", "Subtracting Mixed Numbers Part 1", "math-lesson-5-04-06-subtracting-mixed-numbers-part-1.html"], ["5.04.07", "Subtracting Mixed Numbers Part 2", "math-lesson-5-04-07-subtracting-mixed-numbers-part-2.html"], ["5.05.01", "Multiplying a Fraction by a Whole Number", "math-lesson-5-05-01-multiplying-a-fraction-by-a-whole-number.html"], ["5.05.02", "Multiplying a Whole Number by a Fraction", "math-lesson-5-05-02-multiplying-a-whole-number-by-a-fraction.html"], ["5.05.03", "Word Problems Part 1", "math-lesson-5-05-03-word-problems-part-1.html"], ["5.05.04", "Multiplying a Fraction by a Unit Fraction", "math-lesson-5-05-04-multiplying-a-fraction-by-a-unit-fraction.html"], ["5.05.05", "Fraction × Fraction Part 1", "math-lesson-5-05-05-fraction-x-fraction-part-1.html"], ["5.05.06", "Fraction × Fraction Part 2", "math-lesson-5-05-06-fraction-x-fraction-part-2.html"], ["5.05.07", "Multiplying Mixed Numbers", "math-lesson-5-05-07-multiplying-mixed-numbers.html"], ["5.05.08", "Word Problems Part 2", "math-lesson-5-05-08-word-problems-part-2.html"], ["5.05.09", "Fractions and Reciprocals", "math-lesson-5-05-09-fractions-and-reciprocals.html"], ["5.06.01", "Dividing a Unit Fraction by a Whole Number", "math-lesson-5-06-01-dividing-a-unit-fraction-by-a-whole-number.html"], ["5.06.02", "Dividing a Fraction by a Whole Number", "math-lesson-5-06-02-dividing-a-fraction-by-a-whole-number.html"], ["5.06.03", "Dividing a Whole Number by a Unit Fraction", "math-lesson-5-06-03-dividing-a-whole-number-by-a-unit-fraction.html"], ["5.06.04", "Dividing a Whole Number by a Fraction", "math-lesson-5-06-04-dividing-a-whole-number-by-a-fraction.html"], ["5.06.05", "Word Problems", "math-lesson-5-06-05-word-problems.html"], ["5.07.01", "Fractions and Measurement Conversions", "math-lesson-5-07-01-fractions-and-measurement-conversions.html"], ["5.07.02", "Fractions and Area", "math-lesson-5-07-02-fractions-and-area.html"], ["5.07.03", "Area of a Triangle Part 1", "math-lesson-5-07-03-area-of-a-triangle-part-1.html"], ["5.07.04", "Area of a Triangle Part 2", "math-lesson-5-07-04-area-of-a-triangle-part-2.html"], ["5.07.05", "Area of Complex Figures", "math-lesson-5-07-05-area-of-complex-figures.html"], ["5.08.01", "Cubic Units", "math-lesson-5-08-01-cubic-units.html"], ["5.08.02", "Volume of Cuboids", "math-lesson-5-08-02-volume-of-cuboids.html"], ["5.08.03", "Finding the Length of An Edge", "math-lesson-5-08-03-finding-the-length-of-an-edge.html"], ["5.08.04", "Volume of Complex Shapes", "math-lesson-5-08-04-volume-of-complex-shapes.html"], ["5.08.05", "Volume and Capacity Part 1", "math-lesson-5-08-05-volume-and-capacity-part-1.html"], ["5.08.06", "Volume and Capacity Part 2", "math-lesson-5-08-06-volume-and-capacity-part-2.html"], ["5.09.01", "Thousandths", "math-lesson-5-09-01-thousandths.html"], ["5.09.02", "Place Value to Thousandths", "math-lesson-5-09-02-place-value-to-thousandths.html"], ["5.09.03", "Comparing Decimals", "math-lesson-5-09-03-comparing-decimals.html"], ["5.09.04", "Rounding Decimals", "math-lesson-5-09-04-rounding-decimals.html"], ["5.09.05", "Multiplying Decimals by 10, 100 and 1,000", "math-lesson-5-09-05-multiplying-decimals-by-10-100-and-1-000.html"], ["5.09.06", "Dividing Decimals by 10, 100 and 1,000", "math-lesson-5-09-06-dividing-decimals-by-10-100-and-1-000.html"], ["5.09.07", "Conversion of Measures", "math-lesson-5-09-07-conversion-of-measures.html"], ["5.09.08", "Mental Calculations", "math-lesson-5-09-08-mental-calculations.html"], ["5.10.01", "Adding Decimals to the Thousandths", "math-lesson-5-10-01-adding-decimals-to-the-thousandths.html"], ["5.10.02", "Subtracting Decimals", "math-lesson-5-10-02-subtracting-decimals.html"], ["5.10.03", "Multiplying by 0.1 or 0.01", "math-lesson-5-10-03-multiplying-by-0-1-or-0-01.html"], ["5.10.04", "Multiplying by a Decimal", "math-lesson-5-10-04-multiplying-by-a-decimal.html"], ["5.10.05", "Dividing by a Whole Number Part 1", "math-lesson-5-10-05-dividing-by-a-whole-number-part-1.html"], ["5.10.06", "Dividing by a Whole Number Part 2", "math-lesson-5-10-06-dividing-by-a-whole-number-part-2.html"], ["5.10.07", "Dividing a Whole Number by 0.1 and 0.01", "math-lesson-5-10-07-dividing-a-whole-number-by-0-1-and-0-01.html"], ["5.10.08", "Dividing a Whole Number by a Decimal", "math-lesson-5-10-08-dividing-a-whole-number-by-a-decimal.html"], ["5.11.01", "Measuring Angles", "math-lesson-5-11-01-measuring-angles.html"], ["5.11.02", "Angles and Lines", "math-lesson-5-11-02-angles-and-lines.html"], ["5.11.03", "Classifying Triangles", "math-lesson-5-11-03-classifying-triangles.html"], ["5.11.04", "The Sum of the Angles in a Triangle", "math-lesson-5-11-04-the-sum-of-the-angles-in-a-triangle.html"], ["5.11.05", "Classifying Quadrilaterals", "math-lesson-5-11-05-classifying-quadrilaterals.html"], ["5.11.06", "Angles of Quadrilaterals Part 1", "math-lesson-5-11-06-angles-of-quadrilaterals-part-1.html"], ["5.11.07", "Angles of Quadrilaterals Part 2", "math-lesson-5-11-07-angles-of-quadrilaterals-part-2.html"], ["5.11.08", "Drawing Triangles and Quadrilaterals", "math-lesson-5-11-08-drawing-triangles-and-quadrilaterals.html"], ["5.12.01", "Average Part 1", "math-lesson-5-12-01-average-part-1.html"], ["5.12.02", "Average Part 2", "math-lesson-5-12-02-average-part-2.html"], ["5.12.03", "Line Plots", "math-lesson-5-12-03-line-plots.html"], ["5.12.04", "Coordinate Graphs", "math-lesson-5-12-04-coordinate-graphs.html"], ["5.12.05", "Straight Line Graphs", "math-lesson-5-12-05-straight-line-graphs.html"], ["5.13.01", "Finding the Ratio", "math-lesson-5-13-01-finding-the-ratio.html"], ["5.13.02", "Equivalent Ratios", "math-lesson-5-13-02-equivalent-ratios.html"], ["5.13.03", "Finding a Quantity", "math-lesson-5-13-03-finding-a-quantity.html"], ["5.13.04", "Comparing Three Quantities", "math-lesson-5-13-04-comparing-three-quantities.html"], ["5.13.05", "Word Problems", "math-lesson-5-13-05-word-problems.html"], ["5.14.01", "Finding the Rate", "math-lesson-5-14-01-finding-the-rate.html"], ["5.14.02", "Rate Problem Part 1", "math-lesson-5-14-02-rate-problem-part-1.html"], ["5.14.03", "Rate Problem Part 2", "math-lesson-5-14-03-rate-problem-part-2.html"], ["5.14.04", "Word Problems", "math-lesson-5-14-04-word-problems.html"], ["5.15.01", "Meaning of Percentage", "math-lesson-5-15-01-meaning-of-percentage.html"], ["5.15.02", "Expressing Percentages As Fractions", "math-lesson-5-15-02-expressing-percentages-as-fractions.html"], ["5.15.03", "Percentages and Decimals", "math-lesson-5-15-03-percentages-and-decimals.html"], ["5.15.04", "Expressing Fractions As Percentages", "math-lesson-5-15-04-expressing-fractions-as-percentages.html"], ["5.15.05", "Percentage of a Quantity", "math-lesson-5-15-05-percentage-of-a-quantity.html"], ["5.15.06", "Word Problems", "math-lesson-5-15-06-word-problems.html"]];

  /* ───── Student directions (shown on every tool page, in lesson bundles and in the Canvas embed code) ───── */
  var HOW = {
    tenframe: ['Drag a counter into a box.', 'Tap a counter to flip it red or yellow.', 'Drag a counter out to take it away.', 'How many? How many more make 10?'],
    bears: ['Drag a bear onto the mat.', 'Sort the bears into the boxes.', 'Drag a bear off to put it away.', 'Count the bears in each box.'],
    linkcubes: ['Drag a cube onto the mat.', 'Drag another cube to the end to snap it on.', 'Drag a cube away to break the train.', 'Count the cubes. Which train is longer?'],
    dotcards: ['Look at the card.', 'Say how many you see.', 'Drag the card away for a new one.', 'How did you see it?'],
    dominoes: ['Drag a domino from the pile.', 'Count the dots on each side.', 'Tap a domino to turn it.', 'How many dots in all?'],
    sticks: ['Drag sticks to Ones.', 'Got 10 sticks? Drag one up to Tens to make a bundle.', 'Drag a bundle to Ones to undo it.', 'Count the tens, then the ones.'],
    cuisenaire: ['Drag a rod onto the mat.', 'Tap a rod to turn it.', 'Put rods under a long rod to match it.', 'Drag a rod off to put it away.'],
    beads: ['Drag a bead onto the string.', 'Drag a bead off to take it away.', 'Copy the pattern on the card.', 'What comes next?'],
    attrblocks: ['Drag a block into a hoop.', 'Tap a hoop name to change it.', 'Sort by color, shape, size or thickness.', 'Drag a block back to put it away.'],
    solids: ['Tap a shape to pick it.', 'Drag the shape to turn it.', 'Count the faces, edges and corners.', 'Can it roll? Can it stack?'],
    bucket: ['Drag things into the buckets.', 'The heavier side goes down.', 'Drag a thing out to take it away.', 'Can you make them balance?'],
    discs: ['Drag a disc from the tray onto its column to add it.', 'Drag a disc onto the next smaller column to break it into 10.', 'Got 10 or more? Drag one up onto the bigger column to trade 10 for 1.', 'Drag a disc off the mat to take it away. Read your number below.'],
    pvcards: ['Drag a card down to pull it out of the stack.', 'Each card shows what one digit is worth.', 'Drag the cards back up to push them together into one number.', 'Say the number, then say what each card is worth.'],
    blocks: ['Drag a block from the tray onto its column to add it.', 'Drag a block onto the next smaller column to break it into 10.', 'Got 10 or more? Drag one up onto the bigger column to group 10 into 1.', 'Drag a block off the mat to take it away.'],
    bond: ['Tap a circle and type a number.', 'Type ? in the circle for the number you need to find.', 'Parts go in the small circles. The whole goes in the big circle.', 'Check: do the parts add up to the whole?'],
    bar: ['Tap a picture to start: parts and whole, compare, or equal units.', 'Tap a piece to type a number, a word, or ?.', 'Tap the + at the end of a bar to add a piece. Drag an edge to make a piece longer or shorter.', 'Tap the total above the bar to type it. Then write the number sentence on your paper.'],
    numberline: ['Drag a dot from the cup onto the line. It snaps to a mark.', 'Slide a dot along the line, or drag it off to take it away.', 'To show a jump, turn on Hops and drag from one mark to another.', 'Say the number at each dot before you check.'],
    counters: ['Array: drag across counters to flip them from red to yellow.', 'Drag the scissors between two columns to split the array.', 'Share: drag counters from the pile into the groups.', 'Make the groups equal. What is left over?'],
    hundred: ['Tap a number, or drag across numbers, to color them.', 'In Set up, choose a number to skip-count by. Those numbers light up.', 'Pick a second number to see where both colors land.', 'Look for a pattern. Say what you notice.'],
    dice: ['Pick dice, number cards or fact cards.', 'Tap Roll, or tap Next card.', 'For a number game, tap a box to place each digit.', 'Say your number or answer before you check.'],
    fbars: ['The top bar is 1 whole.', 'Drag fraction tiles from the tray onto the bar, or tap a tile (or press Enter on it) to add it. They line up end to end.', 'With more than one row, pick a row first. New tiles go on that row.', 'Drag a tile off the bar, or tap it, to take it away. Undo takes back your last step.', 'Do your tiles fill the whole? Read the sum below the bar.'],
    fcircles: ['Each circle is 1 whole cut into equal slices.', 'Drag a slice from the tray into a circle, or drag across slices to shade them.', 'Fill a whole circle before you start the next one.', 'Read your amount as a fraction and as a mixed number.'],
    decgrid: ['One whole grid is 1.', 'Drag across squares to shade them.', 'A column of 10 small squares is 1 tenth.', 'Read your shaded amount as a decimal and as a fraction.'],
    money: ['Drag coins and bills from the tray onto the mat.', 'Drag money off the mat to take it away.', 'Count from the biggest bill or coin to the smallest.', 'Making change? Count up from the price, and drag the change into the box.'],
    ruler: ['Drag the ribbon so its left end is on 0.', 'Drag the round end to make the ribbon longer or shorter.', 'Read the mark at the right end.', 'Say the length and the unit, like “7 centimeters”.'],
    scale: ['Drag the box onto the scale. Read where the red pointer stops.', 'Count by the small marks to find what each one is worth.', 'Balance: drag weights onto the right pan until the pans are level.', 'Level pans mean the box weighs the same as the weights.'],
    beaker: ['Drag up or down inside a beaker to fill it.', 'Read the mark at the top of the water. Count by the small marks.', 'Drag the yellow pour handle over the other beaker to pour.', 'Say the amount and the unit, like “450 milliliters”.'],
    clock: ['Drag the long hand to move the minutes. The short hand follows.', 'Read the hour first, then the minutes.', 'For time passed, set the start time, then drag the long hand forward.', 'Count the hours, then the minutes, from start to end.'],
    trademat: ['Drag pieces from the tray onto the mat to build the amount.', 'Drag a big piece onto the small column to break it.', 'Got enough small pieces? Drag one onto the big column to trade.', 'Taking away? Drag pieces into the box. Read what is left.'],
    barstrip: ['The long bar is the whole.', 'Drag pieces from the tray onto the bar. They line up end to end.', 'Drag a piece off the bar to take it away.', 'How many pieces fill the bar? Comparing? Fill both bars and look.'],
    tiles: ['Drag a color tile onto the grid, or drag across the grid to lay tiles.', 'Drag a tile off the grid to pick it up.', 'Count the squares to find the area.', 'Turn on the outline and count the edges to find the perimeter.'],
    geoboard: ['Press on a pin and stretch the band to another pin.', 'Keep stretching from pin to pin. End on the first pin to close the shape.', 'Drag a corner to a new pin to change the shape.', 'Count the sides and look for square corners.'],
    whiteboard: ['Pick grid, dots, lines or blank paper.', 'Pick a color and draw with your finger or mouse.', 'Use the line tool for straight lines and Undo to fix a mistake.', 'Show every step of your thinking.'],
    tangram: ['Drag a piece into the gray shape.', 'Drag the round handle to turn a piece.', 'Keep going until every piece fits with no gaps.', 'Stuck? Ask your teacher before you peek at the answer.'],
    pattern: ['Drag blocks from the top onto the mat.', 'Drag the round handle to turn a block.', 'Drag a block back to the top to put it away.', 'Fractions: if the yellow hexagon is 1 whole, how much is each block?'],
    protractor: ['The center of the protractor sits on the corner of the angle.', 'One arm lines up with 0.', 'Drag the green arm. Read the scale that starts at 0.', 'Ask yourself: is the angle smaller or bigger than a right angle?'],
    setsquare: ['Drag a ruler or triangle to slide it. Drag its handle to turn it.', 'Pick Draw, then drag along an edge to draw a straight line.', 'Perpendicular: draw along both short edges of a triangle corner.', 'Parallel: slide the triangle along the ruler and draw again.'],
    compass: ['Drag the gray point to where the center goes.', 'Drag the yellow pencil out to open the compass.', 'Drag the pencil all the way around to draw the circle.', 'The radius goes from the center to the edge. The diameter goes all the way across.'],
    cubes: ['Drag a cube from the tray onto a square to stack it.', 'Drag the top cube off to take it away.', 'Turn the view to see the back.', 'Count the cubes. That is the volume.']
  };
  tools.forEach(function (t) { t.how = HOW[t.id] || []; });

  /* ───── Spanish student directions (shown with &lang=es; the teacher ticks "Directions in Spanish" in the Share box) ───── */
  var WHAT_ES = {
    tenframe: 'Llena los marcos de diez con fichas para ver números hasta 20, o separa un total en dos partes.',
    bears: 'Cuenta, ordena y haz patrones con ositos de distintos tamaños y colores.',
    linkcubes: 'Une cubos en trenes y torres para contar, comparar, medir y hacer patrones.',
    dotcards: 'Mira tarjetas con puntos, marcos de diez y números para ver cuántos hay de un vistazo.',
    dominoes: 'Cuenta los puntos de cada lado, halla el total y empareja fichas.',
    sticks: 'Junta 10 palitos sueltos en una decena, o deshaz una decena, para ver decenas y unidades.',
    cuisenaire: 'Alinea regletas de colores del 1 al 10 para hallar pares de números, comparar largos y hacer trenes.',
    beads: 'Ensarta cuentas por color y forma para copiar, seguir y crear patrones.',
    attrblocks: 'Ordena figuras por color, forma, tamaño y grosor.',
    solids: 'Gira cuerpos geométricos para ver sus caras, aristas y vértices, y descubre cuáles ruedan o se apilan.',
    bucket: 'Pon cosas en cada cubeta para ver cuál pesa más, cuál pesa menos, o si están en equilibrio.',
    discs: 'Forma números con discos. Cambia un disco por 10 más pequeños, o 10 discos por 1 más grande.',
    pvcards: 'Separa las tarjetas para ver cuánto vale cada dígito y vuelve a juntarlas.',
    blocks: 'Unidades, decenas, centenas y millares que puedes separar y agrupar.',
    bond: 'Separa un total en partes, o junta las partes para formar el total.',
    bar: 'Dibuja un problema con barras para ver lo que sabes y lo que tienes que hallar.',
    numberline: 'Marca números enteros, fracciones o decimales en una recta y muestra los saltos entre ellos.',
    counters: 'Haz filas y columnas para multiplicar, o reparte fichas en grupos iguales para dividir.',
    hundred: 'Cuenta de 2 en 2, de 5 en 5…, busca múltiplos y factores, y descubre patrones.',
    dice: 'Lanza dados o voltea tarjetas con dígitos para formar números y practicar.',
    fbars: 'Pon fichas de fracciones bajo un entero para comparar, hallar fracciones iguales y sumar.',
    fcircles: 'Colorea partes de círculos para mostrar fracciones y números mixtos.',
    decgrid: 'Colorea décimas y centésimas para ver decimales, fracciones y porcentajes.',
    money: 'Cuenta dinero, forma cantidades y da el cambio.',
    ruler: 'Mide en centímetros, metros, pulgadas, pies y yardas.',
    scale: 'Lee una báscula y equilibra pesas en gramos, kilogramos, onzas y libras.',
    beaker: 'Llena y lee vasos medidores en mililitros y litros, o en tazas, pintas, cuartos y galones.',
    clock: 'Mueve las manecillas para decir la hora y hallar cuánto tiempo pasó.',
    tiles: 'Coloca fichas cuadradas para hallar el área y recorre los bordes para hallar el perímetro.',
    geoboard: 'Estira ligas entre clavijas para hacer líneas, ángulos y figuras.',
    whiteboard: 'Dibuja, escribe y muestra tu trabajo en papel cuadriculado, de puntos o en blanco.',
    tangram: 'Desliza, gira y voltea siete piezas para armar figuras y dibujos.',
    pattern: 'Arma diseños, busca ejes de simetría y ve fracciones de un hexágono.',
    protractor: 'Mueve los brazos para formar un ángulo y lee cuánto mide en grados.',
    setsquare: 'Desliza y gira las escuadras para trazar líneas perpendiculares y paralelas.',
    compass: 'Abre el compás y gira el lápiz para trazar círculos.',
    trademat: 'Suma y resta con dos unidades, como pies y pulgadas, cambiando 1 grande por 12, 16 o 100 pequeñas.',
    barstrip: 'Llena una barra larga con piezas más cortas para ver cuántas caben, o compara dos cantidades en la misma escala.',
    cubes: 'Apila cubos para armar cajas y hallar el volumen.'
  };
  var HOW_ES = {
    tenframe: ['Arrastra una ficha a una casilla.', 'Toca una ficha para cambiarla de rojo a amarillo.', 'Arrastra una ficha fuera para quitarla.', '¿Cuántas hay? ¿Cuántas faltan para 10?'],
    bears: ['Arrastra un osito al tapete.', 'Ordena los ositos en las cajas.', 'Arrastra un osito fuera para guardarlo.', 'Cuenta los ositos de cada caja.'],
    linkcubes: ['Arrastra un cubo al tapete.', 'Arrastra otro cubo al final para unirlo.', 'Arrastra un cubo fuera para romper el tren.', 'Cuenta los cubos. ¿Qué tren es más largo?'],
    dotcards: ['Mira la tarjeta.', 'Di cuántos ves.', 'Arrastra la tarjeta fuera para ver otra.', '¿Cómo los viste?'],
    dominoes: ['Arrastra una ficha de la pila.', 'Cuenta los puntos de cada lado.', 'Toca una ficha para girarla.', '¿Cuántos puntos hay en total?'],
    sticks: ['Arrastra palitos a Unidades.', '¿Tienes 10 palitos? Arrastra uno hacia Decenas para hacer un paquete.', 'Arrastra un paquete a Unidades para deshacerlo.', 'Cuenta las decenas y luego las unidades.'],
    cuisenaire: ['Arrastra una regleta al tapete.', 'Toca una regleta para girarla.', 'Pon regletas debajo de una larga hasta igualarla.', 'Arrastra una regleta fuera para guardarla.'],
    beads: ['Arrastra una cuenta al hilo.', 'Arrastra una cuenta fuera para quitarla.', 'Copia el patrón de la tarjeta.', '¿Qué sigue?'],
    attrblocks: ['Arrastra una figura a un aro.', 'Toca el nombre del aro para cambiarlo.', 'Ordena por color, forma, tamaño o grosor.', 'Arrastra una figura fuera para guardarla.'],
    solids: ['Toca una figura para elegirla.', 'Arrastra la figura para girarla.', 'Cuenta las caras, las aristas y los vértices.', '¿Puede rodar? ¿Se puede apilar?'],
    bucket: ['Arrastra cosas a las cubetas.', 'El lado más pesado baja.', 'Arrastra algo fuera para quitarlo.', '¿Puedes equilibrarlas?'],
    discs: ['Arrastra un disco de la bandeja a su columna para agregarlo.', 'Arrastra un disco a la columna más pequeña de al lado para cambiarlo por 10.', '¿Tienes 10 o más? Arrastra uno hacia la columna más grande para cambiar 10 por 1.', 'Arrastra un disco fuera del tapete para quitarlo. Lee tu número abajo.'],
    pvcards: ['Arrastra una tarjeta hacia abajo para sacarla de la pila.', 'Cada tarjeta muestra cuánto vale un dígito.', 'Arrastra las tarjetas hacia arriba para juntarlas en un solo número.', 'Di el número y luego di cuánto vale cada tarjeta.'],
    blocks: ['Arrastra un bloque de la bandeja a su columna para agregarlo.', 'Arrastra un bloque a la columna más pequeña de al lado para cambiarlo por 10.', '¿Tienes 10 o más? Arrastra uno hacia la columna más grande para agrupar 10 en 1.', 'Arrastra un bloque fuera del tapete para quitarlo.'],
    bond: ['Toca un círculo y escribe un número.', 'Escribe ? en el círculo del número que tienes que hallar.', 'Las partes van en los círculos pequeños. El total va en el círculo grande.', 'Comprueba: ¿las partes suman el total?'],
    bar: ['Toca un dibujo para empezar: partes y total, comparar, o unidades iguales.', 'Toca una pieza para escribir un número, una palabra o ?.', 'Toca el + al final de una barra para agregar una pieza. Arrastra un borde para alargar o acortar una pieza.', 'Toca el total sobre la barra para escribirlo. Luego escribe la operación en tu papel.'],
    numberline: ['Arrastra un punto del vaso a la recta. Se pega a una marca.', 'Desliza un punto por la recta, o arrástralo fuera para quitarlo.', 'Para mostrar un salto, activa Saltos y arrastra de una marca a otra.', 'Di el número de cada punto antes de comprobar.'],
    counters: ['Arreglo: arrastra sobre las fichas para voltearlas de rojo a amarillo.', 'Arrastra las tijeras entre dos columnas para partir el arreglo.', 'Repartir: arrastra fichas del montón a los grupos.', 'Haz grupos iguales. ¿Qué sobra?'],
    hundred: ['Toca un número, o arrastra sobre varios, para colorearlos.', 'En Configurar, elige de cuánto en cuánto contar. Esos números se encienden.', 'Elige un segundo número para ver dónde caen los dos colores.', 'Busca un patrón. Di lo que notas.'],
    dice: ['Elige dados, tarjetas con números o tarjetas de operaciones.', 'Toca Lanzar, o toca Siguiente tarjeta.', 'En un juego de números, toca una casilla para colocar cada dígito.', 'Di tu número o tu respuesta antes de comprobar.'],
    fbars: ['La barra de arriba es 1 entero.', 'Arrastra fichas de fracciones de la bandeja a la barra. Se ponen una tras otra.', 'Arrastra una ficha fuera de la barra para quitarla.', '¿Tus fichas llenan el entero? Lee la suma debajo de la barra.'],
    fcircles: ['Cada círculo es 1 entero cortado en partes iguales.', 'Arrastra una parte de la bandeja a un círculo, o arrastra sobre las partes para colorearlas.', 'Llena un círculo entero antes de empezar el siguiente.', 'Lee tu cantidad como fracción y como número mixto.'],
    decgrid: ['Una cuadrícula entera es 1.', 'Arrastra sobre los cuadritos para colorearlos.', 'Una columna de 10 cuadritos es 1 décima.', 'Lee la parte coloreada como decimal y como fracción.'],
    money: ['Arrastra monedas y billetes de la bandeja al tapete.', 'Arrastra dinero fuera del tapete para quitarlo.', 'Cuenta desde el billete o la moneda más grande hasta la más pequeña.', '¿Das cambio? Cuenta desde el precio hacia arriba y arrastra el cambio a la caja.'],
    ruler: ['Arrastra la cinta para que su extremo izquierdo quede en 0.', 'Arrastra el extremo redondo para alargar o acortar la cinta.', 'Lee la marca del extremo derecho.', 'Di el largo y la unidad, como “7 centímetros”.'],
    scale: ['Arrastra la caja a la báscula. Lee dónde se detiene la aguja roja.', 'Cuenta las marcas pequeñas para saber cuánto vale cada una.', 'Balanza: arrastra pesas al platillo derecho hasta que queden parejos.', 'Platillos parejos: la caja pesa lo mismo que las pesas.'],
    beaker: ['Arrastra hacia arriba o abajo dentro de un vaso para llenarlo.', 'Lee la marca en la parte de arriba del agua. Cuenta las marcas pequeñas.', 'Arrastra el asa amarilla sobre el otro vaso para verter.', 'Di la cantidad y la unidad, como “450 mililitros”.'],
    clock: ['Arrastra la manecilla larga para mover los minutos. La corta la sigue.', 'Lee primero la hora y luego los minutos.', 'Para el tiempo que pasó, fija la hora de inicio y arrastra la manecilla larga hacia adelante.', 'Cuenta las horas y luego los minutos, del inicio al final.'],
    trademat: ['Arrastra piezas de la bandeja al tapete para formar la cantidad.', 'Arrastra una pieza grande a la columna pequeña para cambiarla.', '¿Tienes suficientes piezas pequeñas? Arrastra una a la columna grande para cambiar.', '¿Vas a restar? Arrastra piezas a la caja. Lee lo que queda.'],
    barstrip: ['La barra larga es el entero.', 'Arrastra piezas de la bandeja a la barra. Se ponen una tras otra.', 'Arrastra una pieza fuera de la barra para quitarla.', '¿Cuántas piezas llenan la barra? ¿Comparas? Llena las dos barras y mira.'],
    tiles: ['Arrastra una ficha de color a la cuadrícula, o arrastra sobre la cuadrícula para colocar fichas.', 'Arrastra una ficha fuera de la cuadrícula para levantarla.', 'Cuenta los cuadros para hallar el área.', 'Activa el contorno y cuenta los bordes para hallar el perímetro.'],
    geoboard: ['Presiona una clavija y estira la liga hasta otra clavija.', 'Sigue estirando de clavija en clavija. Termina en la primera para cerrar la figura.', 'Arrastra una esquina a otra clavija para cambiar la figura.', 'Cuenta los lados y busca esquinas cuadradas.'],
    whiteboard: ['Elige cuadrícula, puntos, líneas o papel en blanco.', 'Elige un color y dibuja con el dedo o el ratón.', 'Usa la herramienta de línea para líneas rectas y Deshacer para corregir.', 'Muestra cada paso de lo que piensas.'],
    tangram: ['Arrastra una pieza a la figura gris.', 'Arrastra la manija redonda para girar una pieza.', 'Sigue hasta que todas las piezas encajen sin huecos.', '¿Te atoraste? Pregunta a tu maestra antes de ver la respuesta.'],
    pattern: ['Arrastra bloques de arriba al tapete.', 'Arrastra la manija redonda para girar un bloque.', 'Arrastra un bloque de vuelta arriba para guardarlo.', 'Fracciones: si el hexágono amarillo es 1 entero, ¿cuánto vale cada bloque?'],
    protractor: ['El centro del transportador va en el vértice del ángulo.', 'Un brazo se alinea con el 0.', 'Arrastra el brazo verde. Lee la escala que empieza en 0.', 'Pregúntate: ¿el ángulo es menor o mayor que un ángulo recto?'],
    setsquare: ['Arrastra una regla o una escuadra para moverla. Arrastra su manija para girarla.', 'Elige Dibujar y arrastra a lo largo de un borde para trazar una línea recta.', 'Perpendicular: traza a lo largo de los dos lados cortos de la esquina de una escuadra.', 'Paralela: desliza la escuadra sobre la regla y traza otra vez.'],
    compass: ['Arrastra la punta gris a donde va el centro.', 'Arrastra el lápiz amarillo hacia afuera para abrir el compás.', 'Arrastra el lápiz dando toda la vuelta para trazar el círculo.', 'El radio va del centro al borde. El diámetro cruza todo el círculo.'],
    cubes: ['Arrastra un cubo de la bandeja a un cuadro para apilarlo.', 'Arrastra el cubo de arriba fuera para quitarlo.', 'Gira la vista para ver la parte de atrás.', 'Cuenta los cubos. Eso es el volumen.']
  };

  /* ───── Lesson tags ─────
     Each unit lists its tools: [tool id, preset (state), student "Try this", teacher tip].
     A lesson can add its own entries (they go first and replace the unit entry for the same tool). */
  function R(n, t, tp, pieces) { return { n: n, t: t, tp: tp || 'above', p: (typeof pieces === 'number' ? Array(pieces).fill(0).map(function () { return {}; }) : pieces).map(function (p) { return { v: p.v || p[0] || '', l: p.l || p[1] || '', c: p.c || p[2] || 0 }; }) }; }
  function BAR(rows, cmp) { return { bars: rows, cmp: cmp ? { on: 1, a: cmp[0], b: cmp[1], l: cmp[2] } : { on: 0, a: 0, b: 1, l: '' } }; }
  function RECT(w, h, x0, y0, col) { var c = {}; for (var x = 0; x < w; x++) for (var y = 0; y < h; y++) c[(x + (x0 || 0)) + '_' + (y + (y0 || 0))] = col || 0; return c; }
  function BOX(L, W, H) { var h = {}; for (var x = 0; x < L; x++) for (var y = 0; y < W; y++) h[x + '_' + y] = H; return h; }
  function T(t, p, s, tip) { return { t: t, p: p || null, s: s || '', tip: tip || '' }; }

  var U = {
    /* ═════════ GRADE 3 ═════════ */
    '3.01': { name: 'Numbers to 10,000', tools: [
      T('discs', { hi: 3, lo: 0, c: { 3: 2, 2: 4, 0: 7 } }, 'Build 2,407 with discs. Which column is empty? Why do we still write a 0?', 'Discs before digits: have students build, then write. Point out the empty tens column.'),
      T('pvcards', { n: '2407' }, 'Pull the cards apart. What is the 4 worth?', 'Arrow cards make expanded form concrete; push together to show why zeros are hidden.'),
      T('numberline', { a: 0, b: 10000, parts: 10, mode: 'whole', lab: 'ends' }, 'Fill in the missing thousands on the line.', 'Ends-only labels make students reason about the interval.') ],
      L: {
        '3.01.01': [T('blocks', { c: { 3: 1, 2: 2, 1: 3, 0: 4 } }, 'What number do the blocks show? Break the thousand cube. How many hundreds is it?', 'Blocks show size; discs (next lesson) show value. Use both so students see the link.')],
        '3.01.03': [T('pvcards', { n: '3462' }, 'Build 3,462, then 3,426. Which place tells you which is bigger?', 'Compare from the greatest place; build both numbers.')],
        '3.01.04': [T('numberline', { a: 3000, b: 4000, parts: 10, mode: 'whole', lab: 'ends' }, 'Put a dot on 3,400 and 3,750. Which hundred is 3,750 closer to?', 'Ends-only labels; students name every tick first.')],
        '3.01.05': [T('hundred', { mode: 'hundred', start: 1, sk1: 5 }, 'Skip-count by 5. What do you notice about the ones digits?', 'Patterns of +10/+100 transfer to the disc mat: add one disc each time.'), T('discs', { hi: 3, lo: 0, c: { 3: 1, 2: 2, 0: 5 } }, 'Add one hundred disc at a time. What changes in the number? What stays the same?')],
        '3.01.06': [T('numberline', { a: 4000, b: 5000, parts: 10, mode: 'whole', lab: 'ends' }, 'Put a dot on 4,600. Is it closer to 4,000 or 5,000?', 'Find the halfway mark first (4,500).')],
        '3.01.07': [T('numberline', { a: 300, b: 400, parts: 10, mode: 'whole', lab: 'ends' }, 'Put a dot on 362. Round it to the nearest hundred.', 'Halfway is 350; numbers on halfway round up.')],
        '3.01.08': [T('numberline', { a: 40, b: 50, parts: 10, mode: 'whole', lab: 'all' }, 'Put a dot on 47. Is it closer to 40 or 50?')]
      } },
    '3.02': { name: 'Mental Addition and Subtraction', tools: [
      T('bond', { parts: 2, w: '100', p: ['63', '?'] }, 'What goes with 63 to make 100?', 'Number bonds to 10, 100 and 1,000 are the heart of this chapter.'),
      T('numberline', { a: 0, b: 100, parts: 10, mode: 'whole', lab: 'all', hop: 1 }, 'Show 38 + 25 with hops: jump to the next ten first.', 'Hops make “make a ten” visible.'),
      T('discs', { hi: 2, lo: 0, c: { 2: 3, 1: 5, 0: 8 } }, 'Add 1 hundred, then 2 tens. What is the new number?', 'Use discs to show adding tens and hundreds mentally without regrouping.') ],
      L: {
        '3.02.05': [T('bond', { parts: 2, w: '1,000', p: ['650', '?'] }, 'What goes with 650 to make 1,000?', 'Use the 100s and 10s complements.')],
        '3.02.06': [T('numberline', { a: 400, b: 700, parts: 30, mode: 'whole', lab: 'ends', hop: 1 }, 'Show 452 + 198: add 200, then hop back 2.', 'Compensation strategy: overshoot then adjust.')],
        '3.02.07': [T('bar', BAR([R('Sum', '?', 'above', [['', '135', 1], ['', '68', 2]])]), 'Draw the two numbers as one bar. What is the total?', 'Sum and difference both come from one part-whole bar.')],
        '3.02.08': [T('bar', BAR([R('', '240', 'above', [['85', '85', 1], ['', '?', 0]])]), 'Find the missing part.', 'Part-whole: the whole is known, one part is missing.')],
        '3.02.09': [T('bar', BAR([R('Ali', '', 'above', [['325', '325', 1]]), R('Ben', '', 'below', [['325', '', 2], ['', '?', 0]])], [0, 1, '48 more']), 'Ben has 48 more than Ali. Draw it.', 'Comparison model: line up the left edges.')],
        '3.02.10': [T('bar', BAR([R('', '?', 'above', [['', '', 1], ['', '', 2], ['', '', 3]])]), 'Draw both steps of the story on one bar.', 'Two-step problems: one model, two number sentences.')]
      } },
    '3.03': { name: 'Addition and Subtraction with Regrouping', tools: [
      T('discs', { hi: 3, lo: 0, c: { 2: 4, 1: 7, 0: 8 } }, 'Add 365 with discs. When a column has 10 or more, trade.', 'Regroup on the mat first, then record each trade in the algorithm.'),
      T('blocks', { c: { 2: 4, 1: 7, 0: 8 } }, 'Use blocks to show the same problem. Group 10 ones into a ten.'),
      T('bar', BAR([R('', '?', 'above', [['', '', 1], ['', '', 2]])]), 'Draw the story before you add or subtract.') ],
      L: {
        '3.03.02': [T('discs', { hi: 2, lo: 0, c: { 2: 5, 1: 2, 0: 3 } }, 'Take away 168 from 523. Break a disc when you don’t have enough.', 'Students break a ten, then a hundred, before they subtract.')],
        '3.03.03': [T('discs', { hi: 3, lo: 0, c: { 3: 1 } }, 'Take away 1 from 1,000. How many breaks do you need?', 'Subtracting across zeros: break 1,000 → 10 hundreds → 9 hundreds 10 tens, and so on.')],
        '3.03.04': [T('numberline', { a: 300, b: 400, parts: 10, mode: 'whole', lab: 'ends' }, 'Round each number to the nearest hundred before you add.', 'Estimate first, then compute and compare.')],
        '3.03.05': [T('numberline', { a: 4000, b: 5000, parts: 10, mode: 'whole', lab: 'ends' }, 'Round to the nearest thousand to estimate.')]
      } },
    '3.04': { name: 'Multiplication and Division', tools: [
      T('counters', { mode: 'array', r: 3, c: 6 }, 'How many rows? How many in each row? Write the multiplication.', 'Arrays show equal groups and the commutative property (turn it sideways).'),
      T('counters', { mode: 'share', n: 18, g: 3 }, 'Share 18 counters into 3 groups. How many in each group?'),
      T('hundred', { mode: 'hundred', start: 1, sk1: 3 }, 'Skip-count by 3. Say each number as you tap it.'),
      T('dice', { mode: 'facts', op: 'm', lo: 2, hi: 5 }, 'Say the answer, then flip the card to check.', 'Fact practice for 2, 3, 4, 5 and 10.') ],
      L: {
        '3.04.02': [T('counters', { mode: 'array', r: 4, c: 7, split: 5 }, 'Split the array. 4 × 7 = 4 × 5 + 4 × 2.', 'Distributive property: split a hard fact into two easy ones.')],
        '3.04.04': [T('counters', { mode: 'share', n: 6, g: 1 }, 'Share 6 counters into 1 group. Now try 0 counters into 3 groups.')],
        '3.04.05': [T('counters', { mode: 'share', n: 14, g: 3 }, 'Share 14 into 3 groups. How many are left over?', 'The remainder must be less than the number of groups.')],
        '3.04.06': [T('counters', { mode: 'array', r: 2, c: 7 }, 'Can you put every counter in a pair? Then the number is even.', 'Even = 2 equal rows with none left.'), T('hundred', { mode: 'hundred', start: 1, sk1: 2 }, 'Skip-count by 2. Which ones digits do the even numbers end in?')],
        '3.04.07': [T('bar', BAR([R('', '?', 'above', 4)]), 'Each unit is one group. Label one unit, then find the total.', 'Equal-units bar model for multiplication.')],
        '3.04.08': [T('bar', BAR([R('', '36', 'above', [['', '?', 1], ['', '', 0], ['', '', 0], ['', '', 0]])]), 'The whole is shared into equal units. Find 1 unit.', 'Division as finding one unit.')],
        '3.04.09': [T('bar', BAR([R('', '?', 'above', [['', '', 1], ['', '', 1], ['', '', 1], ['', '', 2]])]), 'Draw both steps of the story on one bar.')]
      } },
    '3.05': { name: 'Multiplication', tools: [
      T('discs', { hi: 3, lo: 0, c: { 1: 2, 0: 4 } }, 'Make 3 groups of 24. Put all the discs together and trade.', 'Build the factor as many times as the multiplier; regroup; then record the algorithm.'),
      T('counters', { mode: 'array', r: 3, c: 12, split: 10 }, 'Split 3 × 12 into 3 × 10 and 3 × 2.', 'Area/array split leads to partial products.') ],
      L: {
        '3.05.01': [T('discs', { hi: 3, lo: 0, c: { 2: 3 } }, 'Make 3 hundreds 4 times. How many hundreds? What number is that?', '4 × 3 hundreds = 12 hundreds = 1,200.')]
      } },
    '3.06': { name: 'Division', tools: [
      T('discs', { hi: 2, lo: 0, c: { 1: 5, 0: 4 } }, 'Share 54 into 3 groups. Break a ten when you need to.', 'Divide tens first; break leftover tens into ones; record each step.'),
      T('counters', { mode: 'share', n: 25, g: 4 }, 'Share 25 into 4 groups. What is left over?') ],
      L: {
        '3.06.01': [T('discs', { hi: 2, lo: 0, c: { 2: 6 } }, 'Share 6 hundreds into 2 groups. How many in each?', '6 hundreds ÷ 2 = 3 hundreds.')]
      } },
    '3.07': { name: 'Graphs and Tables', tools: [
      T('dice', { mode: 'dice', k: 1, sides: 6 }, 'Roll 20 times. Keep a tally of each number.', 'Collect real data, then graph it on the grid whiteboard.'),
      T('whiteboard', { bg: 'grid' }, 'Draw a bar graph of your tally. Label both sides and give it a title.'),
      T('tiles', { cols: 12, rows: 10 }, 'Use one column of tiles for each group to build a bar graph.', 'Tiles make a quick concrete bar graph.') ] },
    '3.08': { name: 'Multiplying and Dividing by 6, 7, 8 and 9', tools: [
      T('hundred', { mode: 'times', sk1: 6 }, 'Find the 6s row and column. What pattern do you see?'),
      T('counters', { mode: 'array', r: 6, c: 7, split: 5 }, 'Split 6 × 7 into 6 × 5 and 6 × 2.', 'Use known 5s facts to build new facts.'),
      T('dice', { mode: 'facts', op: 'm', lo: 6, hi: 9 }, 'Say the answer, then flip the card to check.') ],
      L: {
        '3.08.02': [T('hundred', { mode: 'times', sk1: 7 }, 'Find the 7s. Which ones do you already know?')],
        '3.08.04': [T('counters', { mode: 'share', n: 42, g: 6 }, 'Share 42 into 6 groups. Which multiplication fact helps?')],
        '3.08.05': [T('hundred', { mode: 'times', sk1: 8, sk2: 4 }, 'The 8s are double the 4s. Check it.')],
        '3.08.06': [T('hundred', { mode: 'times', sk1: 9 }, 'Add the digits of each 9s answer. What do you get?')]
      } },
    '3.09': { name: 'Fractions, Part 1', tools: [
      T('fcircles', { c: 1, n: 5 }, 'Shade 4 slices. What fraction is shaded? What fraction is not?', 'Equal parts first: talk about why the slices must be the same size.'),
      T('fbars', { d: [2, 3, 4, 6, 8], lab: 1 }, 'Shade 1 tile in each row. Which unit fraction is biggest?', 'More pieces in the whole means smaller pieces.'),
      T('numberline', { a: 0, b: 1, parts: 5, mode: 'frac', lab: 'ends' }, 'Name every mark between 0 and 1.') ],
      L: {
        '3.09.02': [T('numberline', { a: 0, b: 2, parts: 10, mode: 'frac', lab: 'ends' }, 'Put dots on two fifths and on seven fifths.', 'Fractions greater than 1 on the line.')],
        '3.09.03': [T('fbars', { d: [12], lab: 1 }, 'Shade 5 twelfths in one bar and 11 twelfths in the other. Which is more?', 'Same denominator: compare the number of pieces.')],
        '3.09.04': [T('fbars', { d: [8, 10, 12], lab: 1 }, 'Shade 5 tiles in each row. Which row shows the most?', 'Same numerator: bigger pieces make the bigger fraction.')]
      } },
    '3.10': { name: 'Fractions, Part 2', tools: [
      T('fbars', { d: [6, 12], lab: 1 }, 'Shade 5 sixths. How many twelfths line up with it?', 'Use the line-up guide to prove equivalence.'),
      T('numberline', { a: 0, b: 1, parts: 3, mode: 'frac', lab: 'all', two: 1, parts2: 6 }, 'Which marks land in the same spot on both lines?'),
      T('pattern', { frac: true }, 'The hexagon is 1 whole. Cover it with triangles. What fraction is 1 triangle?') ],
      L: {
        '3.10.03': [T('fbars', { d: [2, 5, 10], lab: 1 }, 'Shade 8 tenths. Find the fewest tiles that cover the same amount.', 'Simplest form = fewest, biggest pieces.')],
        '3.10.04': [T('fbars', { d: [5, 10], lab: 1 }, 'Compare 9 tenths and 4 fifths. Line them up.')],
        '3.10.06': [T('fbars', { d: [9], lab: 1 }, 'Shade 4 ninths, then 3 more. How many ninths in all?', 'Add like fractions by counting unit fractions.')],
        '3.10.07': [T('fbars', { d: [11], lab: 1 }, 'Shade 5 elevenths. Add 4 more, then take away 6. How many elevenths now?', 'Two steps with like fractions: add, then take away. The unit stays elevenths.')]
      } },
    '3.11': { name: 'Measurement', tools: [
      T('ruler', { u: 'm', a: 0, b: 64, len: 64 }, 'How long is the ribbon? Write it in centimeters.', '1 meter = 100 centimeters.'),
      T('bond', { parts: 2, w: '1 m', p: ['57 cm', '?'] }, 'What goes with 57 cm to make 1 meter?'),
      T('bar', BAR([R('', '?', 'above', [['', '', 1], ['', '', 2]])]), 'Draw the measurement story as a bar.') ],
      L: {
        '3.11.01': [T('ruler', { u: 'm', a: 0, b: 91, len: 91 }, 'How long is the ribbon? Is it more or less than 1 meter? How many centimeters make 1 meter?', '1 meter = 100 centimeters. Start the ribbon at 0.')],
        '3.11.03': [T('bond', { parts: 2, w: '1 km', p: ['240 m', '?'] }, 'What goes with 240 m to make 1 kilometer?', '1 km = 1,000 m.'), T('numberline', { a: 0, b: 3000, parts: 30, mode: 'whole', lab: 'ends' }, 'Put a dot on 2 km 100 m. How many meters is that?')],
        '3.11.04': [T('bond', { parts: 2, w: '1,000', p: ['650', '?'] }, 'Take 650 m away from 1 km. Use the bond.')],
        '3.11.05': [T('beaker', { u: 'ml', mx: 2000, tk: 100, c: 2, tk: 50, a0: 1150, a1: 500 }, 'How much water is in each beaker? How much in all?', '1 L = 1,000 mL.')],
        '3.11.06': [T('scale', { m: 'dial', u: 'kg', mx: 1, tk: 20, w: 640 }, 'What does the scale show? How many more grams make 1 kg?', 'Count the small marks to find their value first.'), T('scale', { m: 'bal', bw: 450 }, 'Balance the box. How heavy is it?')],
        '3.11.07': [T('bar', BAR([R('', '3 kg', 'above', [['', '1 kg 300 g', 1], ['', '?', 0]])]), 'Find the missing part. Change kilograms to grams first.')]
      } },
    '3.12': { name: 'Geometry', tools: [
      T('geoboard', { n: 11 }, 'Make a shape with 4 sides. How many square corners does it have?'),
      T('tangram', { pz: 'sq7' }, 'Make the square with all seven pieces.', 'Tangrams build spatial reasoning about triangles and quadrilaterals.'),
      T('compass', { r: 3 }, 'Draw a circle with a radius of 3 cm. What is its diameter?') ],
      L: {
        '3.12.01': [T('compass', { r: 2, circ: [[9, 6, 2]], lines: true }, 'Measure the radius and the diameter. What do you notice?', 'Diameter = 2 radii.')],
        '3.12.02': [T('geoboard', { n: 11, mode: 'line' }, 'Make an angle with two bands that meet at one pin.'), T('clock', { t: 180, dg: 0 }, 'The hands make an angle. Is it a square corner?'), T('setsquare', { mode: 'move', sel: 's45' }, 'Put the square corner of the set square on an angle. Is the angle smaller than, the same as, or bigger than a right angle?', 'The set square corner is a right angle checker.')],
        '3.12.03': [T('setsquare', { mode: 'move', sel: 's45' }, 'Use the square corner of the triangle to check for right angles.', 'The set square corner is a right angle tester.'), T('geoboard', { n: 11 }, 'Make a shape with exactly 1 right angle. Check it with the set square.')],
        '3.12.04': [T('geoboard', { n: 11 }, 'Make 3 different triangles.'), T('cuisenaire', { r: [], lab: 1, rows: 8 }, 'Pick any 3 rods. Can you lay them end to end so they close into a triangle?'), T('tangram', { pz: 'tri3' }, 'Make a big triangle from smaller pieces.')],
        '3.12.05': [T('geoboard', { n: 11 }, 'Make a triangle with a right angle. Make one with two equal sides.'), T('cuisenaire', { r: [], lab: 1, rows: 8 }, 'Build a triangle from 3 rods. Are all 3 rods the same length, 2 the same, or none the same?'), T('setsquare', { mode: 'move', sel: 's45' }, 'Check each corner of a triangle. Is it smaller than, the same as, or bigger than the square corner?')],
        '3.12.06': [T('geoboard', { n: 11, bands: [{ p: [[1, 1], [6, 1], [6, 4], [1, 4]], k: 1, c: 0 }] }, 'Change the rectangle into a different quadrilateral. What changed?'), T('setsquare', { mode: 'move', sel: 's45' }, 'Check each corner of a 4-sided shape. How many square corners does it have?')],
        '3.12.07': [T('compass', { r: 3 }, 'Open the compass to 3 cm and draw a circle. Then open it wider and draw another one around the same needle point.', 'Practice on screen, then with the safety compass.'), T('geoboard', { n: 11 }, 'Make half a shape on one side of a line of pins, then build the other half so both halves match.')],
        '3.13.01': [T('tiles', {}, 'Cover a shape with square tiles and count them to find its area. Try a shape that is not a rectangle, too.', 'Count the squares that cover the shape.')],
        '3.13.02': [T('tiles', { cols: 6, rows: 4, unit: 'cm' }, 'Each square is 1 square centimeter. Cover a shape, then say its area with the unit. Try the same area as a different shape.', 'Say the number and the unit: square centimeters.')],
        '3.13.03': [T('tiles', {}, 'Build a rectangle of square tiles, then multiply the rows by the squares in each row to find its area. Try finding a missing side, too.', 'Count one row, count the rows, and multiply.')],
        '3.13.04': [T('tiles', {}, 'Build an L-shape or T-shape, then split it into rectangles, find each area, and add. Try whole-minus-missing too.', 'Split it into rectangles, find each area, and add.')],
        '3.13.05': [T('tiles', {}, 'Lay square tiles to build a shape, then walk the edges and count the units all the way around to find the perimeter.', 'Count the units all the way around the edge.')],
        '3.13.06': [T('tiles', {}, 'Build a rectangle of square tiles, then find its perimeter the fast way: double the length, double the width, and add. Try a missing side when you know the perimeter.', 'Double the length, double the width, and add.')],
        '3.14.01': [T('clock', {}, 'Move the clock hands to show a time, then find how much time has passed between a start and an end time.', 'Set the start and end times, or move the hands to practice reading and setting the clock.')],
        '3.14.02': [T('clock', {}, 'Count on from a start time to find an end time: move the hands to the start, then jump to the next whole hour and count the rest.', 'Use the timer to check how much time has passed between two times.')],
        '3.14.03': [T('clock', {}, 'Set the hands to a morning time, then count on past 12 to an afternoon time. Watch the hour numbers start over at 1.', 'Noon is the pivot: the numbers restart, the elapsed time does not.'), T('numberline', { a: 0, b: 180, parts: 36, mode: 'whole', lab: 'ends', hop: 1 }, 'One mark every 5 minutes, like the time line in the lesson. Turn on Hops and show a jump of 50 minutes two different ways.', 'This is the model under the lesson timeline. Over-adding shows as a long hop forward and a short one back.'), T('bond', { parts: 2, w: '1 h', p: ['50 min', '?'] }, 'Split 1 hour into 50 minutes and the rest. That leftover is what you step back when you over-add.', 'The bond names why over-adding works: 50 min is 1 h minus 10 min.')],
        '3.14.04': [T('numberline', { a: 0, b: 180, parts: 36, mode: 'whole', lab: 'ends', hop: 1 }, 'One mark every 5 minutes, like the time line in the lesson. Put a dot near the right end and hop back. Show 50 minutes back two ways: five hops of 10, or one hop back of 60 and one hop forward of 10.', 'This is the model under the lesson time line. Over-subtracting shows as a long hop back and a short hop forward.'), T('bond', { parts: 2, w: '1 h', p: ['50 min', '?'] }, 'Split 1 hour into 50 minutes and the rest. That leftover is what you step forward when you over-subtract.', 'The bond names why over-subtracting works: 50 min is 1 h minus 10 min.'), T('bar', BAR([R('', '2 h 5 min', 'above', [['', '40 min', 1], ['', '?', 2]])]), 'The whole bar is the longer time. One part is the shorter time. The ? is how much longer.', 'Comparing two lengths of time is a part-whole bar: subtract to find the missing part.'), T('clock', {}, 'Set the hands to an end time, then wind the minute hand back to find a start time. Go back the whole hours first, then the minutes.', 'Going back on the clock is the same as hopping back on the time line.')],
        '3.14.05': [T('numberline', { a: 0, b: 480, parts: 32, mode: 'whole', lab: 'ends', hop: 1 }, 'One mark every 15 minutes, like the long time line in the lesson. Call the middle mark 12 midnight. Put a dot to its right and hop back: to the middle first, then whole hours, then the minutes. Past 12, a.m. turns into p.m.', 'This is the model under the lesson time line. Counting back across 12 shows as a hop to 12 first, then the rest.'), T('bond', { parts: 3, w: '?', p: ['to 12', 'hours', 'min'] }, 'A trip back across 12 has three parts: back to 12, the whole hours, then the minutes. Type your three parts; the whole is the time you counted back.', 'The bond names the route: to 12 first, then hours, then minutes.'), T('bar', BAR([R('', '1 h 10 min', 'above', [['', '50 min', 1], ['', '?', 2]])]), 'The whole bar is the longer time. One part is the shorter time. The ? is how much longer.', 'Comparing two lengths of time is a part-whole bar: subtract to find the missing part.'), T('clock', {}, 'Set the hands to a time in the afternoon, then wind them back past 12 noon. Watch p.m. turn into a.m. Try it past 12 midnight too.', 'Going back past 12 on the clock is the same as hopping back past 12 on the time line.')],
        '3.15.01': [T('money', { mode: 'count', it: [] }, 'Drag bills and coins onto the mat. Count the bills first, then group coins to make 1 dollar, then count the rest. Write the amount with a dollar sign and a dot, then in cents.', 'Bills are whole dollars, coins are cents, and 100 cents make 1 dollar.'), T('bond', { parts: 2, w: '?', p: ['dollars', 'cents'] }, 'Split an amount of money into a dollars part and a cents part. Every dollar is 100 cents.', 'The bond shows dollars and cents two ways: as dollars and cents, or all in cents.')],
        '3.15.02': [T('money', { mode: 'change', it: [], pr: 6.81, pd: 10 }, 'Count up from the price to the amount paid: coins to the next whole dollar first, then bills. Everything you dragged is the change.', 'Make the next dollar first, then count up by dollars.'), T('bond', { parts: 2, w: '$10', p: ['$9', '100¢'] }, 'Split $10 into $9 and 100 cents. Take the cents of a price from the 100 cents and its dollars from the $9.', 'One dollar of the $10 turns into cents.'), T('bar', BAR([R('', '$10.00', 'above', [['', 'price', 1], ['', '?', 2]])]), 'The whole bar is $10. One part is the price; the ? is how much more makes $10.', 'A part-whole bar: count up from the part to the whole.')],
        '3.15.03': [T('money', { mode: 'count', it: [] }, 'Put two prices on the mat. Add the dollars, then the cents. When the cents make 100 or more, trade 100 cents for one more dollar.', 'Dollars with dollars, cents with cents, and 100 cents make 1 dollar.')],
        '3.15.04': [T('money', { mode: 'count', it: [] }, 'Put the money you have on the mat. Take away the price: dollars from dollars, cents from cents. Not enough cents? Swap a $1 bill for 100 cents first, then take away.', 'Break 1 dollar into 100 cents when the cents run short.')],
        '3.13.07': [T('tiles', {}, 'Resize a rectangle and watch the area and perimeter. Keep the border the same and the squarest shape holds the most tiles; keep the tiles the same and the skinniest needs the most border.', 'Record a few shapes, then compare the area and perimeter columns.')]
      } },

    /* ═════════ GRADE 4 ═════════ */
    '4.01': { name: 'Numbers to One Million', tools: [
      T('discs', { hi: 5, lo: 0, c: { 5: 2, 4: 3, 2: 4, 0: 6 } }, 'What number do the discs show? Read it in two parts: thousands, then ones.', 'Use the 10-value discs; read the thousands period, then the ones period.'),
      T('pvcards', { n: '230406' }, 'Pull the cards apart. Which digits are in the thousands period?'),
      T('numberline', { a: 40000, b: 50000, parts: 10, mode: 'whole', lab: 'ends' }, 'Name every mark on the line.') ],
      L: {
        '4.01.02': [T('discs', { hi: 6, lo: 0, c: { 5: 9, 4: 9, 3: 9, 2: 9, 1: 9, 0: 9 } }, 'Add one more ones disc. Keep trading. What number do you get?', '999,999 + 1 = 1,000,000 by repeated trading.')],
        '4.01.03': [T('discs', { hi: 5, lo: 0, c: { 4: 4, 3: 2 } }, 'Add 1 ten thousand each time. What changes?')],
        '4.01.04': [T('pvcards', { n: '345210' }, 'Build 345,210 and 354,120. Which is greater? Which place told you?')],
        '4.01.05': [T('numberline', { a: 42000, b: 43000, parts: 10, mode: 'whole', lab: 'ends' }, 'Put a dot on 42,650. Round it to the nearest thousand.')],
        '4.01.06': [T('numberline', { a: 300000, b: 400000, parts: 10, mode: 'whole', lab: 'ends' }, 'Round 362,500 to the nearest ten thousand and hundred thousand.')],
        '4.01.07': [T('discs', { hi: 5, lo: 0, c: { 4: 3, 3: 5 } }, 'Add 4 thousands. Did you need to trade?', 'Mental calculation by place value.')]
      } },
    '4.02': { name: 'Addition and Subtraction', tools: [
      T('discs', { hi: 5, lo: 0, c: { 4: 2, 3: 4, 2: 6, 1: 5, 0: 3 } }, 'Add or take away with discs. Trade when you need to.', 'Model one problem on the mat, then do the next with the algorithm only.'),
      T('bar', BAR([R('', '?', 'above', [['', '', 1], ['', '', 2]])]), 'Draw the story before you solve it.') ],
      L: {
        '4.02.02': [T('discs', { hi: 4, lo: 0, c: { 4: 1 } }, 'Take away 1 from 10,000. Break one disc at a time.')],
        '4.02.03': [T('numberline', { a: 3000, b: 6000, parts: 30, mode: 'whole', lab: 'ends', hop: 1 }, 'Show 3,456 + 1,998: add 2,000, then hop back 2.', 'Compensation with a number line.'), T('bond', { parts: 2, w: '5,000', p: ['3,627', '?'] }, 'What goes with 3,627 to make 5,000?')],
        '4.02.04': [T('numberline', { a: 2000, b: 5000, parts: 30, mode: 'whole', lab: 'ends', hop: 1 }, 'Show 4,200 − 1,995 by taking away 2,000, then adding 5 back.')],
        '4.02.05': [T('bar', BAR([R('Monday', '', 'above', [['2450', '2,450', 1]]), R('Tuesday', '', 'below', [['2450', '', 2], ['', '?', 0]])], [0, 1, '1,375 more']), 'Draw the comparison, then find the total.')]
      } },
    '4.03': { name: 'Multiples and Factors', tools: [
      T('hundred', { mode: 'hundred', start: 1, sk1: 4 }, 'Skip-count by 4. These are the multiples of 4.'),
      T('counters', { mode: 'array', r: 3, c: 8 }, 'How many different arrays can you make with 24 counters?', 'Each array is a factor pair.') ],
      L: {
        '4.03.02': [T('hundred', { mode: 'hundred', start: 1, sk1: 4, sk2: 6 }, 'Where do the 4s and 6s land on the same number?', 'Split cells = common multiples.')],
        '4.03.03': [T('hundred', { mode: 'times', fac: 1, fv: 24 }, 'Tap 24. Find every pair that makes it.')],
        '4.03.04': [T('counters', { mode: 'array', r: 1, c: 7 }, '7 counters make only one array. That makes 7 prime. Try 12.'), T('hundred', { mode: 'hundred', start: 1 }, 'Color the numbers with only 2 factors.')],
        '4.03.05': [T('hundred', { mode: 'times', fac: 1, fv: 18 }, 'Find the factors of 18, then of 24. Which ones match?')]
      } },
    '4.04': { name: 'Multiplication', tools: [
      T('discs', { hi: 4, lo: 0, c: { 2: 2, 1: 3, 0: 4 } }, 'Make 3 groups of 234. Put them together and trade.', 'Concrete first, then partial products, then the algorithm.'),
      T('counters', { mode: 'array', r: 4, c: 13, split: 10 }, 'Split 4 × 13 into 4 × 10 and 4 × 3.'),
      T('whiteboard', { bg: 'grid' }, 'Line up your digits in the grid squares.', 'Grid paper keeps place values lined up.') ],
      L: {
        '4.04.01': [T('counters', { mode: 'array', r: 4, c: 25, split: 20 }, 'Split 4 × 25 into two easy parts.')],
        '4.04.04': [T('discs', { hi: 4, lo: 0, c: { 1: 3 } }, 'Make 3 tens 20 times. How many hundreds is that?', '3 tens × 20 = 60 tens = 6 hundreds.')]
      } },
    '4.05': { name: 'Division', tools: [
      T('discs', { hi: 3, lo: 0, c: { 3: 2, 2: 3, 1: 4, 0: 5 } }, 'Share the discs into 3 groups. Break a disc when you can’t share it.', 'Share from the greatest place; each break is a step in long division.'),
      T('counters', { mode: 'share', n: 29, g: 4 }, 'Share 29 into 4 groups. What is left over?') ],
      L: {
        '4.05.01': [T('discs', { hi: 3, lo: 0, c: { 3: 8 } }, 'Share 8 thousands into 4 groups.', '8 thousands ÷ 4 = 2 thousands.')],
        '4.05.02': [T('hundred', { mode: 'times', sk1: 6 }, 'Find the multiple of 6 closest to 43.', 'Estimate with nearby multiples.')],
        '4.05.04': [T('bar', BAR([R('', '1,260', 'above', [['', '?', 1], ['', '', 0], ['', '', 0], ['', '', 0], ['', '', 0], ['', '', 0]])]), 'The total is shared into 6 equal units. Find 1 unit.')]
      } },
    '4.06': { name: 'Fractions', tools: [
      T('fbars', { d: [2, 3, 4, 6, 8, 12], lab: 1 }, 'Shade 2 fourths. Find other rows that match it.'),
      T('fcircles', { c: 3, n: 4 }, 'Shade 7 fourths. How many whole circles is that?'),
      T('numberline', { a: 0, b: 3, parts: 12, mode: 'mixed', lab: 'ends' }, 'Put a dot on 2 and 1 fourth.') ],
      L: {
        '4.06.01': [T('fbars', { d: [3, 6, 12], lab: 1 }, 'Shade 2 thirds. How many sixths? How many twelfths?')],
        '4.06.02': [T('fbars', { d: [3, 4, 6], nb: 3, bm: 'build', lab: 1 }, 'Build 3/4, 2/3 and 5/6 on separate rows. Put the fractions in order from least to greatest. Explain how you know.', 'Three rows under the same whole. Drag the yellow guide to line up the right edges.')],
        '4.06.03': [T('fbars', { d: [4], w: 3, lab: 1, sh: { 4: [0, 1, 2, 3, 4] } }, 'Read the shaded tiles two ways: as fourths, and as wholes and fourths.')],
        '4.06.06': [T('fcircles', { c: 3, n: 4 }, 'Share 3 circles among 4 people. How much does each get?', '3 ÷ 4 = three fourths.')]
      } },
    '4.07': { name: 'Adding and Subtracting Fractions', tools: [
      T('fbars', { d: [2, 4, 8], w: 2, lab: 1 }, 'Shade the first fraction, then keep going for the second.'),
      T('fcircles', { c: 3, n: 4 }, 'Shade 1 and 3 fourths, then add 2 fourths.'),
      T('numberline', { a: 0, b: 3, parts: 12, mode: 'mixed', lab: 'ends', hop: 1 }, 'Show the adding with hops.') ],
      L: {
        '4.07.02': [T('fbars', { d: [3, 6, 12], lab: 1 }, 'Add 1 third and 1 sixth. Change thirds to sixths first.')],
        '4.07.04': [T('fcircles', { c: 4, n: 4, sh: [[0, 1, 2, 3], [0, 1, 2], [], []] }, 'Add 1 and 2 fourths more. Make a whole when you can.')],
        '4.07.05': [T('fcircles', { c: 3, n: 4, sh: [[0, 1, 2, 3], [0, 1, 2, 3], [0]] }, 'Take away 3 fourths. Break a whole if you need to.')]
      } },
    '4.08': { name: 'Multiplying a Fraction and a Whole Number', tools: [
      T('fbars', { d: [4], w: 3, lab: 1 }, 'Shade 3 fourths, 3 times. How many fourths in all?', 'Repeated adding of the same fraction.'),
      T('bar', BAR([R('', '40', 'above', [['', '', 2], ['', '', 2], ['', '', 2], ['', '', 0], ['', '', 0]])]), 'The bar is 40. What is 3 fifths of it?'),
      T('numberline', { a: 0, b: 3, parts: 12, mode: 'mixed', lab: 'ends', hop: 1 }, 'Show 5 hops of 1 half.') ],
      L: {
        '4.08.04': [T('counters', { mode: 'share', n: 12, g: 3 }, 'Share 12 into 3 groups. How many is 2 thirds of 12?', 'A fraction of a set: find 1 group, then take that many groups.')],
        '4.08.07': [T('bar', BAR([R('', '?', 'above', [['', '', 1], ['', '', 1], ['', '', 0], ['', '', 0], ['', '', 0]])]), 'Draw the story with equal units.')]
      } },
    '4.09': { name: 'Data: Line Plots and Line Graphs', tools: [
      T('numberline', { a: 0, b: 3, parts: 6, mode: 'mixed', lab: 'all' }, 'Use the line as a line plot. Tap a mark for each data value.', 'The number line doubles as a line plot.'),
      T('whiteboard', { bg: 'grid' }, 'Draw your graph on the grid. Label both sides.'),
      T('dice', { mode: 'dice', k: 2, sides: 6 }, 'Roll two dice 20 times. Record each sum.', 'Collect a data set to plot.') ],
      L: {
        '4.09.03': [T('whiteboard', { bg: 'lined' }, 'Make a stem-and-leaf plot. Stems on the left, leaves on the right.')]
      } },
    '4.10': { name: 'Measurement', tools: [
      T('ruler', { u: 'cm', a: 0, b: 7.5, len: 7.5 }, 'How long is the ribbon in centimeters? In millimeters?'),
      T('bar', BAR([R('1 ft', '12 in', 'above', 3)]), 'Pick Equal units and make a bar for 1 foot: 12 inches. How many inches are 2 feet?', 'Bar Strip with 12 pieces works well here.'),
      T('trademat', { u: 'ftin', b0: 3, s0: 8, take: 0 }, 'Put 3 ft 8 in on the mat. Then add 1 ft 6 in. Trade 12 inches for 1 foot when you can.', 'The Trade Mat makes the 12-for-1 trade a hand move.') ],
      L: {
        '4.10.02': [T('ruler', { u: 'yd', a: 0, b: 27, len: 27 }, 'Drag the ribbon\'s end until it is 27 inches long. How long is that in feet and inches?')],
        '4.10.03': [T('scale', { m: 'dial', u: 'lb', mx: 5, tk: 2, w: 38 }, 'Put 38 ounces on the scale (Set up: weight on the scale). Read it in pounds and ounces.', '1 lb = 16 oz.')],
        '4.10.04': [T('beaker', { u: 'qt', mx: 4, tk: 0.5, a0: 3 }, 'Fill the beaker to 3 quarts. How many cups is that?')],
        '4.10.05': [T('clock', { t: 615, el: 1, st: 540 }, 'Set the start time to 9:00 and move the hands to 10:15. How much time has passed?')],
        '4.10.06': [T('ruler', { u: 'in', q: 4, a: 0, b: 4.5, len: 4.5 }, 'Stretch the ribbon to 4 1/2 inches. Read the quarter-inch marks to check it. What fraction of a foot is 3 inches?')]
      } },
    '4.11': { name: 'Area and Perimeter', tools: [
      T('tiles', { cols: 10, rows: 8, unit: 'cm', cells: RECT(6, 4) }, 'Lay tiles to cover a rectangle 6 across and 4 down. Count them. Then find a faster way.', 'Rows × columns leads to length × width.'),
      T('geoboard', { n: 11 }, 'Make a rectangle with an area of 12 square units.'),
      T('whiteboard', { bg: 'grid' }, 'Draw the shape and label each side.') ],
      L: {
        '4.11.03': [T('tiles', { cols: 12, rows: 8, unit: 'm', cells: Object.assign(RECT(6, 3), RECT(3, 3, 0, 3)) }, 'Lay tiles in an L: 6 rows of 3, and 3 rows of 3 more beside the top 3 rows. Split it into two rectangles. Add their areas.')],
        '4.11.04': [T('tiles', { cols: 12, rows: 8, edge: true, unit: 'm' }, 'Lay tiles to make a rectangle. Count the edges around it.')],
        '4.11.05': [T('tiles', { cols: 12, rows: 8, edge: true, unit: 'cm' }, 'Make two rectangles with a perimeter of 16 cm. Are their areas the same?', 'Same perimeter, different area.')]
      } },
    '4.12': { name: 'Decimals', tools: [
      T('decgrid', { m: 'h', c: 1 }, 'Shade 35 hundredths. Write it as a decimal and as a fraction.'),
      T('discs', { hi: 1, lo: -2, c: { 0: 1, '-1': 3, '-2': 5 } }, 'Build 1.35 with discs. Then break a tenth into 10 hundredths. Does the number change?', '10-value discs with tenths and hundredths.'),
      T('numberline', { a: 0, b: 1, parts: 10, mode: 'dec', lab: 'ends' }, 'Name every mark between 0 and 1.') ],
      L: {
        '4.12.01': [T('decgrid', { m: 't', c: 2 }, 'Shade 1 and 3 tenths.')],
        '4.12.02': [T('numberline', { a: 2, b: 3, parts: 10, mode: 'dec', lab: 'ends' }, 'Put a dot on 2.6.')],
        '4.12.04': [T('discs', { hi: 0, lo: -2, c: {} }, 'Build 2.83 with discs. Add 1 hundredth at a time up to 2.91. When 10 hundredths pile up, trade them for 1 tenth.', 'Ten hundredths make one tenth. Is the number 2.9 or 2.09? Count the discs in each column.')],
        '4.12.05': [T('fbars', { d: [2, 4, 5, 10], lab: 1 }, 'Line up 1 fifth with tenths. How many tenths match?')],
        '4.12.06': [T('decgrid', { m: 'h', c: 1 }, 'Shade 13 twentieths of the grid. First split it into 20 equal parts. How many hundredths did you shade?', 'Each twentieth is 5 small squares, so 20 twentieths fill all 100.')],
        '4.12.07': [T('decgrid', { m: 'h', c: 2 }, 'Shade 0.4 on one grid and 0.38 on the other. Which is more?')],
        '4.12.08': [T('numberline', { a: 3, b: 4, parts: 10, mode: 'dec', lab: 'ends' }, 'Round 3.68 to the nearest tenth and whole number.')]
      } },
    '4.13': { name: 'Adding and Subtracting Decimals', tools: [
      T('discs', { hi: 1, lo: -2, c: { 0: 2, '-1': 7, '-2': 4 } }, 'Add or take away with discs. Trade 10 tenths for 1 one.'),
      T('decgrid', { m: 'h', c: 2 }, 'Shade the first number, then the second. How much in all?'),
      T('money', { mode: 'count' }, 'Make $3.45 with the fewest coins and bills.') ],
      L: {
        '4.13.01': [T('discs', { hi: 0, lo: -1, c: {} }, 'Build 1.6 with discs, then add 1.2: ones with ones, tenths with tenths.')],
        '4.13.02': [T('discs', { hi: 0, lo: -1, c: {} }, 'Build 0.6, then add 0.7. When 10 tenths pile up, trade them for 1 one.', 'Is it 1.3 or 0.13? Count the discs in each column.')],
        '4.13.03': [T('discs', { hi: 0, lo: -1, c: {} }, 'Build 1.3, then take away 0.5. Not enough tenths? Break a one into 10 tenths first.')],
        '4.13.04': [T('money', { mode: 'count' }, 'Make 0.58 dollars with dimes and pennies, then add 0.37. Trade 10 pennies for a dime.'),
                    T('discs', { hi: 0, lo: -2, c: {} }, 'Build 2.36, then add 1.59. Smallest place first.')],
        '4.13.05': [T('discs', { hi: 0, lo: -2, c: { 0: 1 } }, 'Take away 0.35 from 1. Break the one first.')],
        '4.13.06': [T('numberline', { a: 1, b: 4, parts: 30, mode: 'dec', lab: 'ends' }, 'Count up from 1.76 to 3.31: to the next tenth, then whole meters, then the rest.'),
                    T('discs', { hi: 0, lo: -2, c: {} }, 'Build 5.14, then take away 2.67. Break a tenth, then a one.')],
        '4.13.07': [T('money', { mode: 'change', pr: 3.65, pd: 5 }, 'Pick Make change: the price is $3.65 and $5.00 is paid. Count up from the price to $5.00.')]
      } },
    '4.14': { name: 'Multiplying and Dividing Decimals', tools: [
      T('discs', { hi: 1, lo: -2, c: { '-1': 6 } }, 'Make 0.6 three times. Trade 10 tenths for 1 one when you can.'),
      T('money', { mode: 'count' }, 'Show 3 groups of $2.35. How much in all?'),
      T('decgrid', { m: 'h', c: 3 }, 'Shade 0.6 three times.') ],
      L: {
        '4.14.01': [T('discs', { hi: 0, lo: -2, c: {} }, 'Make 3 groups of 6 tenths. Trade 10 tenths for 1 one. How much in all?')],
        '4.14.02': [T('discs', { hi: 0, lo: -1, c: {} }, 'Make 3 groups of 1.8. Trade the tenths first, then count the ones.')],
        '4.14.03': [T('discs', { hi: 0, lo: -2, c: {} }, 'Make 3 groups of 1.58. Trade the hundredths, then the tenths.')],
        '4.14.04': [T('discs', { hi: 0, lo: -1, c: { 0: 1, '-1': 4 } }, 'Build 1.4, then share it into 2 groups. Break the one into 10 tenths first.')],
        '4.14.05': [T('discs', { hi: 0, lo: -1, c: { 0: 5, '-1': 7 } }, 'Build 5.7, then share it into 3 groups. Break the leftover ones into tenths.')],
        '4.14.06': [T('discs', { hi: 0, lo: -2, c: { 0: 6, '-1': 2, '-2': 4 } }, 'Build 6.24, then share it into 4 groups. Break the leftovers twice.')],
        '4.14.07': [T('discs', { hi: 0, lo: -2, c: { 0: 6, '-1': 3 } }, 'Build 6.3, then share it into 2 groups. When 1 tenth is left, break it into hundredths.'),
                    T('money', { mode: 'count' }, 'Share $6 among 8 people: break the dollars into dimes, then a dime into pennies.')]
      } },
    '4.15': { name: 'Angles', tools: [
      T('protractor', { target: '' }, 'Make a few angles. Which are smaller than a square corner?'),
      T('geoboard', { n: 11, mode: 'line' }, 'Make an acute, a right and an obtuse angle.') ],
      L: {
        '4.15.01': [T('protractor', { show: false }, 'Make an angle. Is it smaller than a square corner, the same, or bigger?', 'Compare it to a square corner.'), T('geoboard', { n: 11, mode: 'line' }, 'Make two angles that open the same, one with long rays and one with short rays.')],
        '4.15.02': [T('protractor', { target: '125' }, 'Make an angle of 125°.', 'Estimate first: less or more than 90°?')],
        '4.15.03': [T('protractor', { target: '47' }, 'Draw a 47° angle.', 'Count up from the 0 on your ray.')],
        '4.15.04': [T('protractor', { three: true, a: 48, c: 125 }, 'Add a third arm. Make one part 48° and the whole angle 125°. How big is the other part?', 'Parts side by side add up to the whole.')],
        '4.15.05': [T('protractor', { full: true, a: 280 }, 'Use the circle protractor. Turn the arm to make a reflex angle of 280°. How big is the angle on the other side? Check it with 360°.')]
      } },
    '4.16': { name: 'Lines and Shapes', tools: [
      T('setsquare', { mode: 'draw' }, 'Draw a pair of perpendicular lines with the triangle.'),
      T('geoboard', { n: 11 }, 'Stretch two bands that will never cross, however long they get. Then two that cross at a square corner.'),
      T('tangram', {}, 'Which tangram pieces have a square corner? Which have two sides that never meet?') ],
      L: {
        '4.16.01': [T('setsquare', { mode: 'move', sel: 's45' }, 'Put the square corner of the set square where two lines cross. Is it a square corner?', 'Test it; don\'t trust your eyes.'), T('geoboard', { n: 11, mode: 'line' }, 'Stretch two bands that cross at a square corner. Then make two more on a slant.')],
        '4.16.02': [T('setsquare', { mode: 'move', sel: 's30' }, 'Slide the triangle along the ruler and draw two parallel lines.', 'Parallel lines stay the same distance apart.')],
        '4.16.03': [T('geoboard', { n: 11, mode: 'line' }, 'Stretch a band over 5, up 2. Stretch another band with the same steps from a new pin.', 'Same steps, same direction: parallel.'), T('setsquare', { mode: 'draw' }, 'Draw a line. Then draw a line perpendicular to it with the triangle.')],
        '4.16.04': [T('geoboard', { n: 11 }, 'Make a trapezoid with exactly 2 right angles. Then drag one corner. What is its best name now?', 'Count the clues: parallel sides, right angles, equal sides.'), T('tangram', { pz: 'rect3' }, 'Make the rectangle. Which pieces are quadrilaterals?')],
        '4.16.05': [T('geoboard', { n: 11 }, 'Stretch a kite. Where would you fold it so the two halves match? Is there a second fold?', 'A fold can lean.')],
        '4.16.06': [T('geoboard', { mirror: 'v' }, 'Stretch a shape on one side of the line. Then reflect it over the line and check it.', 'Count from the line, not the edge.'), T('geoboard', { n: 11, mirror: 'h' }, 'This line goes across. Stretch a shape above it, then reflect it below.')]
      } },
    '4.17': { name: 'Cuboids', tools: [
      T('solids', { k: 'rprism', hl: 'edges' }, 'Pick the rectangular prism. Turn it and find the edges that point the same way.', 'The hidden edges count too.'),
      T('cubes', { n: 5 }, 'Build a box of cubes. How many faces, edges and corners does it have? Turn it to count the hidden ones.') ],
      L: {
        '4.17.01': [T('solids', { k: 'rprism', hl: 'faces' }, 'Pick the rectangular prism. Turn it and count every face, even the ones underneath and in back.', 'Each face has a partner across from it.'), T('cubes', { n: 5 }, 'Build a box 4 cubes long, 2 wide and 3 tall. Turn it. How many corners does it have?', 'Count each corner once, not once for every face.')],
        '4.17.02': [T('solids', { k: 'cube', hl: 'faces' }, 'Pick the cube and turn it. Pick a face: which face is across from it? Find every pair.', 'Faces across from each other never share an edge.'), T('cubes', { n: 5 }, 'Build a box 5 cubes long, 4 wide and 1 tall. Picture cutting it open and laying it flat. How many rectangles would you get? Which ones match?', 'One rectangle for every face, in matching pairs.')],
        '4.17.03': [T('cubes', { n: 6, cm: true }, 'Build a box 6 cm long, 2 cm wide and 3 cm tall. How much straw would a frame for it need?', '4 lengths, 4 widths and 4 heights.'), T('solids', { k: 'cube', hl: 'edges' }, 'Pick the cube and turn it. All 12 edges match: find the 3 groups of 4.')]
      } },

    /* ═════════ GRADE 5 ═════════ */
    '5.01': { name: 'Whole Numbers and Powers of 10', tools: [
      T('discs', { hi: 6, lo: 0, c: { 1: 3, 0: 4 } }, 'Make 34 ten times. Trade until you can’t. What number is it?', 'Every disc moves one place to the left when you multiply by 10.'),
      T('pvcards', { n: '3400' }, 'Pull the cards apart. Compare 34 and 3,400.') ] },
    '5.02': { name: 'Expressions and Order of Operations', tools: [
      T('bar', BAR([R('', '?', 'above', [['', '', 1], ['', '', 1], ['', '', 1], ['', '', 2]])]), 'Draw the story. Which part do you find first?', 'Bar models show why parentheses matter.'),
      T('counters', { mode: 'array', r: 3, c: 8, split: 5 }, 'Write two expressions for this array.'),
      T('whiteboard', { bg: 'lined' }, 'Show each step on its own line.') ] },
    '5.03': { name: 'Multiplication and Division', tools: [
      T('discs', { hi: 4, lo: 0, c: { 2: 1, 1: 4, 0: 4 } }, 'Use discs to share 144 into 12 groups.'),
      T('whiteboard', { bg: 'grid' }, 'Line up digits in the grid squares.'),
      T('numberline', { a: 0, b: 1000, parts: 10, mode: 'whole', lab: 'ends' }, 'Estimate first. Round the numbers on the line.') ] },
    '5.04': { name: 'Adding and Subtracting Fractions', tools: [
      T('fbars', { d: [2, 3, 4, 6, 8, 12], w: 2, lab: 1 }, 'Add 1 half and 1 third. Find a row where both line up.'),
      T('fcircles', { c: 2, per: 1, ns: [3, 4, 4, 4] }, 'Shade 2 thirds and 1 fourth. Which slices could match both?'),
      T('numberline', { a: 0, b: 1, parts: 3, mode: 'frac', two: 1, parts2: 12 }, 'Find twelfths that match the thirds.') ],
      L: { '5.04.01': [T('fcircles', { c: 3, n: 4 }, 'Share 3 circles among 4 people.')] } },
    '5.05': { name: 'Multiplying Fractions', tools: [
      T('fbars', { d: [2, 3, 4, 6, 12], lab: 1 }, 'Find 1 half of 2 thirds.'),
      T('tiles', { cols: 4, rows: 3 }, 'Shade 3 columns in one color. Shade 2 rows in another. Which squares have both?', 'Area model for fraction × fraction.'),
      T('bar', BAR([R('', '?', 'above', [['', '', 2], ['', '', 2], ['', '', 0]])]), 'Draw the fraction of an amount with units.') ] },
    '5.06': { name: 'Dividing Fractions', tools: [
      T('fbars', { d: [2, 3, 4, 6], w: 3, lab: 1 }, 'How many thirds fit in 2 wholes?'),
      T('numberline', { a: 0, b: 3, parts: 9, mode: 'mixed', lab: 'ends', hop: 1 }, 'Hop by thirds from 0 to 3. How many hops?'),
      T('bar', BAR([R('', '?', 'above', 4)]), 'Split one part into equal units.') ] },
    '5.07': { name: 'Fractions, Measurement and Area', tools: [
      T('tiles', { cols: 10, rows: 8 }, 'Find the area of the rectangle.'),
      T('geoboard', { n: 11, bands: [{ p: [[1, 7], [7, 7], [1, 3]], k: 1, c: 0 }] }, 'Find the area of the triangle. Make a rectangle around it.', 'A triangle is half of a rectangle.'),
      T('ruler', { u: 'in', q: 4, a: 0, b: 6.75, len: 6.75 }, 'Measure the ribbon to the nearest quarter inch.') ] },
    '5.08': { name: 'Volume', tools: [
      T('cubes', { L: 4, W: 3, H: 2, h: BOX(4, 3, 2), cm: true, lay: true }, 'Count the cubes in one layer. How many layers?', 'Layers lead to length × width × height.'),
      T('beaker', { u: 'ml', mx: 1000, tk: 100, a0: 1000 }, 'A 1-liter cube holds 1,000 mL. That is 1,000 cubic centimeters.') ],
      L: { '5.08.04': [T('cubes', { n: 6, h: Object.assign(BOX(4, 3, 2), { '0_0': 4, '1_0': 4 }) }, 'Split the shape into boxes. Add their volumes.')] } },
    '5.09': { name: 'Decimals to Thousandths', tools: [
      T('discs', { hi: 1, lo: -3, c: { 0: 2, '-1': 4, '-3': 7 } }, 'What number do the discs show? Which place is empty?'),
      T('decgrid', { m: 'th' }, 'Shade 0.125.'),
      T('numberline', { a: 0.1, b: 0.2, parts: 10, mode: 'dec', lab: 'ends' }, 'Name the thousandths between 0.1 and 0.2.') ],
      L: { '5.09.07': [T('ruler', { u: 'm', a: 0, b: 64, len: 64 }, 'Write the length in meters as a decimal.')] } },
    '5.10': { name: 'Decimal Operations', tools: [
      T('discs', { hi: 1, lo: -3, c: { 0: 1, '-1': 2, '-2': 5 } }, 'Add or take away with discs. Trade when you need to.'),
      T('decgrid', { m: 'h', c: 3 }, 'Show 0.3 × 4 on the grids.'),
      T('money', { mode: 'count' }, 'Show $1.25 four times.') ],
      L: {
        '5.10.01': [T('discs', { hi: 1, lo: -3 }, 'Add with discs, place by place. Trade 10 of a place for 1 of the next.'), T('decgrid', { m: 'th' }, 'Shade both numbers on the thousandths grid.')],
        '5.10.02': [T('discs', { hi: 1, lo: -3 }, 'Give the top number the places it needs, then take away. Break a disc when a place runs short.'), T('decgrid', { m: 'th' }, 'Shade the first number, then cross out what you take away.')],
        '5.10.03': [T('decgrid', { m: 'h' }, 'Shade a number, then one tenth of it.'), T('discs', { hi: 2, lo: -3 }, 'Show a number, then slide every disc one place smaller.')],
        '5.10.04': [T('decgrid', { m: 'h' }, 'Shade rows for one decimal and columns for the other. Where they cross is the product.'), T('discs', { hi: 1, lo: -2 }, 'Show one factor, then make equal groups of it.')],
        '5.10.05': [T('discs', { hi: 1, lo: -3 }, 'Share the discs into equal groups, one place at a time.'), T('decgrid', { m: 'h' }, 'Shade the amount, then split it into equal parts.')],
        '5.10.06': [T('discs', { hi: 1, lo: -3 }, 'When a place leaves a leftover, break it into ten of the next place and keep sharing.'), T('decgrid', { m: 'th' }, 'Shade the amount, then split it into equal parts.')],
        '5.10.07': [T('decgrid', { m: 'h' }, 'Shade one whole. Count how many tenths and how many hundredths fill it.'), T('discs', { hi: 3, lo: -1 }, 'Break one whole into tenths and count them.'), T('pvcards', null, 'Pull the cards apart to see what each digit is worth.')],
        '5.10.08': [T('decgrid', { m: 'h' }, 'Shade the divisor in tenths or hundredths. How many fit in one whole?'), T('pvcards', null, 'Build a number, then the number ten times as big. Which place did each digit move to?'), T('discs', { hi: 3, lo: -1 }, 'Share the scaled number into equal groups, one place at a time.')] } },
    '5.11': { name: 'Geometry', tools: [
      T('protractor', { target: '' }, 'Measure each angle of your triangle. Add them.'),
      T('geoboard', { n: 11 }, 'Make an isosceles triangle and a scalene triangle.'),
      T('setsquare', { mode: 'draw' }, 'Draw a parallelogram with the ruler and triangle.') ],
      L: { '5.11.01': [T('protractor', { target: '' }, 'Put the center on the corner and one arm on 0. Read the scale that starts at that 0.'), T('geoboard', { n: 11 }, 'Stretch one angle with long sides and one with short sides. Which opens wider?'), T('setsquare', { mode: 'draw' }, 'Hold the square corner against an angle. Is the angle smaller or wider than 90°?')],
        '5.11.02': [T('protractor', { three: true, a: 30, c: 180 }, 'Put the red arm on 180 to make a straight line. Drag the green arm. What do the two angles always add to?'), T('geoboard', { n: 11, mode: 'line' }, 'Stretch two bands that cross at one pin. Which corners look the same size?'), T('setsquare', { mode: 'draw' }, 'Draw two lines that cross. Hold the square corner in each angle. Which angles are smaller than 90°, and which are wider?')],
        '5.11.03': [T('geoboard', { n: 11 }, 'Stretch a band into a triangle. Can you make one with two equal sides and a square corner?'), T('setsquare', { mode: 'move', sel: 's45' }, 'Hold the square corner of the set square in each corner of a triangle. Is each corner narrower, the same, or wider?'), T('ruler', { u: 'cm' }, 'Stretch the ribbon along a side and read it in centimeters and millimeters.')],
        '5.11.04': [T('tangram', { pz: 'tri3' }, 'Make the big triangle from smaller pieces. Look along its bottom side: where corners of small pieces meet on a straight side, they fill a straight angle.'), T('protractor', { three: true, a: 46, c: 180 }, 'Put the red arm on 180 to make a straight line, like the line the torn corners fill. Drag the green arm. The two angles always make 180°, so if you know one, take it away from 180 to find the other.'), T('geoboard', { n: 11 }, 'Stretch a band into a tall, narrow triangle, then a low, wide one. One corner grows as the others shrink: all three still make 180°.')],
        '5.11.05': [T('geoboard', { n: 11 }, 'Stretch a band into a rectangle, then pull it into a square. Is the square still a rectangle? Check its corners.'), T('setsquare', { mode: 'move', sel: 's45' }, 'Hold the ruler still and slide the set square along it from one side of a shape to the opposite side. If its edge lands right along that side, the two sides are parallel.'), T('tangram', { pz: 'rect3' }, 'Make the rectangle. Which pieces have four sides? Name each one: square, parallelogram or trapezoid.')],
        '5.11.06': [T('tangram', { pz: 'sq7' }, 'Make the square with all seven pieces. Look at the middle, where the corners of several pieces meet round one point: together they go all the way round, a full turn of 360°.'), T('geoboard', { n: 11 }, 'Stretch a band into a parallelogram, then lean it more. Two corners get narrower and two get wider, but the corners across from each other stay equal.'), T('protractor', { target: '' }, 'Draw a four-sided shape on paper and measure each of its corners. Add all four: they make 360°, a full turn.')],
        '5.11.07': [T('tangram', { pz: 'sq7' }, 'Make the big square. The two big triangles fill one half of it: a line from one corner of the square to the opposite corner splits it into two triangles.'), T('geoboard', { n: 11 }, 'Stretch a band into a kite: two short sides at the top, two long sides at the bottom. Then stretch a second band from one corner to the opposite corner. How many triangles do you see?'), T('protractor', { target: '' }, 'Draw a trapezoid on paper. Measure the two corners along one slanted side and add them.')],
        '5.11.08': [T('protractor', { target: '' }, 'Draw a line on paper for the base. Put the centre hole on one end, 0 along the line, and mark an angle. Draw the side through the mark. Do the same at the other end: where do the two sides meet?'), T('ruler', { u: 'cm', a: 0, b: 10, len: 7.3 }, 'Measure the ribbon with its end on 0. Then try it with the end on 1: how much shorter does it read?'), T('geoboard', { n: 11 }, 'Stretch a band into a triangle with a very long bottom side. How short can the other two sides get before it can no longer be a triangle?')] } },
    '5.12': { name: 'Data and Graphs', tools: [
      T('bar', BAR([R('A', '', 'above', [['8', '8', 1]]), R('B', '', 'above', [['4', '4', 2]]), R('C', '', 'above', [['6', '6', 3]])]), 'Make all the bars the same length. That is the average.', 'Average = leveling the bars.'),
      T('numberline', { a: 0, b: 2, parts: 8, mode: 'mixed', lab: 'all' }, 'Use the line as a line plot.'),
      T('whiteboard', { bg: 'grid' }, 'Draw the axes and plot the points.') ],
      L: { '5.12.01': [T('linkcubes', null, 'Build towers of different heights. Move cubes from the tall towers to the short ones until every tower is the same height. How many cubes in each?'), T('beaker', { u: 'ml', mx: 1000, tk: 100, a0: 800 }, 'Pour some water into another beaker. Keep pouring back and forth until both beakers show the same level.'), T('bar', BAR([R('A', '', 'above', 5), R('B', '', 'above', 1), R('C', '', 'above', 3)]), 'Make all the bars the same length without changing the total. That length is the average.')],
        '5.12.02': [T('linkcubes', null, 'Build 5 towers that are all 7 cubes tall. How many cubes did you use? Now break one tower and spread its cubes over the others: what is the average now?'), T('bar', BAR([R('Total', '?', 'above', 4)]), 'Each part is the average. If the average is 9, what is the total? If three parts are 8, 10 and 7, what is the fourth?'), T('numberline', { a: 0, b: 20, parts: 20, mode: 'whole', lab: 'all' }, 'Mark these values on the line: 4, 9, 6, 9, 13. Which value is in the middle? Which comes up most? How far is it from the smallest to the largest?')],
        '5.12.03': [T('numberline', { a: 0, b: 1, parts: 8, mode: 'mixed', lab: 'all' }, 'Use the line as a line plot in eighths. Mark one X for each value: 3/8, 5/8, 5/8, 1/2, 7/8, 5/8. Where is the tallest stack?'), T('beaker', { u: 'ml', mx: 1000, tk: 125, a0: 625 }, 'Each mark is 1/8 of the beaker. Fill three beakers to 3/8, 5/8 and 7/8, then pour them level. What fraction does each hold?'), T('whiteboard', { bg: 'grid' }, 'Draw a number line from 0 to 1 in fourths and make a line plot of your own measurements.')],
        '5.12.04': [T('whiteboard', { bg: 'grid' }, 'Draw the x-axis across the bottom and the y-axis up the side, and number both from 0. Plot (3, 9) and (9, 3): across first, then up. Are they the same point?'), T('geoboard', { n: 11 }, 'Call the bottom-left peg (0, 0). Stretch a band from (1, 9) to (10, 9). How many spaces long is it? Count the spaces between the pegs, not the pegs.'), T('numberline', { a: 0, b: 12, parts: 12, mode: 'whole', lab: 'all' }, 'Mark 1 and 12. How many jumps from 1 to 12? Check it by subtracting.')],
        '5.12.05': [T('whiteboard', { bg: 'grid' }, 'Number the y-axis by 21s. Plot (1, 21), (2, 42) and (3, 63) and use the line tool to draw one straight line through them and the origin. Where is the line at 5?'), T('geoboard', { n: 11 }, 'Call the bottom-left peg (0, 0). Stretch a band from (0, 0) through (5, 1) and (10, 2). It climbs 1 for every 5 across. Move one peg and watch the band bend.'), T('numberline', { a: 0, b: 130, parts: 5, mode: 'whole', lab: 'all', hop: 1 }, 'Hop by 26 from 0. Each hop is one step across on a straight-line graph. Where are you after 4 hops?')] } },
    '5.13': { name: 'Ratio', tools: [
      T('bar', BAR([R('Red', '', 'above', 2), R('Blue', '', 'above', 3)]), 'The ratio is 2 to 3. If 1 unit is 6, how many of each?'),
      T('counters', { mode: 'array', r: 2, c: 5, flip: ['0,0', '0,1', '1,0', '1,1'] }, 'Write the ratio of yellow to red.') ],
      L: { '5.13.01': [T('bar', BAR([R('Drums', '', 'above', 2), R('Blocks', '', 'above', 9)]), 'One piece for each thing you count: 2 drums and 9 blocks. Write drums : blocks, then blocks : drums. Which number goes first?'), T('linkcubes', null, 'Snap a train of 2 red cubes and a train of 10 blue cubes. Break both trains into trains of 2. How many trains of each? Write red : blue in simplest form.'), T('tiles', { cols: 10, rows: 8 }, 'Lay 5 red tiles and 6 blue tiles in two rows. Write red : blue. Then write red : all the tiles. Which one compares a part with the whole?')],
        '5.13.02': [T('bar', BAR([R('Red', '', 'above', 2), R('Blue', '', 'above', 11)]), 'Build a bar of 2 pieces and a bar of 11 pieces. Make each bar twice as long. What is the new ratio? Is it the same comparison as 2 : 11?'), T('linkcubes', null, 'Snap a group of 2 red cubes and 7 blue cubes. Build 3 more groups just like it. How many red, how many blue? Is it the same comparison as 2 : 7?'), T('hundred', { mode: 'hundred', start: 1, sk1: 3 }, 'Color the multiples of 3 and circle the multiples of 10. Pair them up in order, 3 with 10, 6 with 20 and so on: that is a ratio table for 3 : 10.')],
        '5.13.03': [T('bar', BAR([R('Red', '8', 'above', 4), R('Blue', '?', 'above', 11)]), 'Build a bar of 4 equal pieces and a bar of 11 equal pieces. The 4-piece bar stands for 8. What is one piece worth? What is the 11-piece bar worth?'), T('counters', { mode: 'share', n: 10, g: 2 }, 'Share 10 counters equally into 2 groups. Now share the same 10 into 5 groups. Why is the share different?'), T('linkcubes', null, 'Snap a train of 5 red cubes and a train of 6 blue cubes. Pretend each cube stands for 11 stones. How many stones does each train stand for?')],
        '5.13.04': [T('bar', BAR([R('Blue', '', 'above', 1), R('Red', '', 'above', 5), R('Ochre', '', 'above', 6)]), 'Build three bars of 1, 5 and 6 equal pieces. Cover the middle bar with your hand. What is the first bar to the last bar?'), T('linkcubes', null, 'Snap trains of 1, 5 and 9 cubes. Pretend you make 11 groups like this. How many cubes of each would you need?'), T('tiles', {}, 'Put out 1 blue, 6 red and 7 yellow tiles. Write blue : red : yellow, then yellow : blue : red. Which numbers moved?')],
        '5.13.05': [T('bar', BAR([R('Haulers', '?', 'above', 1), R('Masons', '?', 'above', 8)]), 'Build a bar of 1 equal piece and a bar of 8 equal pieces. Pretend the two bars together are 81. How much is one piece? How much is the 8-piece bar?'), T('counters', { mode: 'share', n: 9, g: 3 }, 'Share 9 counters into 1 + 2 = 3 equal groups. How many in each group? How many in 2 groups? Add the groups back: do you get 9?'), T('linkcubes', null, 'Snap a train of 1 cube and a train of 4 cubes. Pretend each cube stands for 2 stones. Find both trains, then add them back. Do you get 5 cubes of 2?')] } },
    '5.14': { name: 'Rate', tools: [
      T('bar', BAR([R('1 hour', '60 km', 'above', 1), R('3 hours', '?', 'above', 3)]), 'Find the distance for 3 hours.'),
      T('numberline', { a: 0, b: 300, parts: 6, mode: 'whole', lab: 'all', two: 1, parts2: 6 }, 'Use one line for time and one for distance.', 'Double number line.'),
      T('clock', { t: 540, el: 1, st: 480 }, 'How much time passed? How far at 60 km each hour?') ],
      L: { '5.14.01': [T('numberline', { a: 0, b: 56, parts: 7, mode: 'whole', lab: 'all', two: 1, parts2: 7 }, 'Use the top line for bricks and the bottom line for days: 56 bricks line up with 7 days. Which mark lines up with 1 day? How many bricks per day?', 'Double number line: divide both lines by 7.'), T('bar', BAR([R('7 days', '56 bricks', 'above', 7)]), 'Build a bar of 7 equal pieces, one for each day, and label it 56 bricks. How many bricks is one piece?'), T('counters', { mode: 'share', n: 56, g: 7 }, 'Share 56 counters equally into 7 groups, one group for each day. How many in each group? That is the number per day.')],
        '5.14.02': [T('numberline', { a: 0, b: 66, parts: 6, mode: 'whole', lab: 'all', two: 1, parts2: 6 }, 'Use the top line for bricks and the bottom line for trips: 33 bricks line up with 3 trips. Find the bricks for 1 trip, then stretch out to 6 trips.', 'Double number line: divide both lines to reach 1, then multiply both.'), T('bar', BAR([R('3 trips', '33 bricks', 'above', 3)]), 'Build a bar of 3 equal pieces, one for each trip, and label it 33 bricks. How many bricks is one piece? How many bricks would 5 pieces be?'), T('clock', { t: 840, el: 1, st: 480 }, 'A cart team starts at 8:00 and works until 2:00. How many hours is that? If it hauls 33 bricks every 3 hours, how many bricks is that?')],
        '5.14.03': [T('numberline', { a: 0, b: 104, parts: 8, mode: 'whole', lab: 'all', two: 1, parts2: 8 }, 'Use the top line for bricks and the bottom line for trips: 13 bricks line up with 1 trip. Jump along until the top line reads 52 bricks. How many trips is that?', 'Double number line: count the jumps that make the total.'), T('bar', BAR([R('? trips', '91 bricks', 'above', 7)]), 'A bar shows 91 bricks, cut into equal pieces of 13 bricks, one piece for each trip. How many pieces, so how many trips?'), T('counters', { mode: 'share', n: 91, g: 7 }, '7 trips carried 91 bricks, the same on each trip. Share 91 counters equally into 7 groups. How many bricks on each trip?')],
        '5.14.04': [T('numberline', { a: 10, b: 109, parts: 9, mode: 'whole', lab: 'all' }, 'A cart costs 10 coins to hire, plus 11 coins for each load. Start at 10 for the fee, then make 9 jumps of 11, one for each load. Where do you land?', 'Start at the fixed amount, then jump by the rate.'), T('bar', BAR([R('Cart', '?', 'above', [['', 'fee 10', 1], ['', '9 loads of 11', 9]])]), 'Build one piece for a fee of 10 coins and 9 equal pieces of 11 coins, one for each load. What do all the pieces make together?', 'One piece for the fee, then equal pieces for the rate.'), T('money', { mode: 'count', it: [] }, 'A cart costs $10 to hire, plus $11 for each load. Put out the money for 9 loads and the fee. How much in all?', 'Count the loads first, then add the fee once.')] } },
    '5.15': { name: 'Percentage', tools: [
      T('decgrid', { m: 'h', pct: 1 }, 'Shade 35 squares. What percent is that?'),
      T('bar', BAR([R('100%', '?', 'above', 10)]), 'Each unit is 10%. Shade 30%.'),
      T('money', { mode: 'count' }, 'What percent of a dollar is a quarter?') ],
      L: { '5.15.01': [T('decgrid', { m: 'h', pct: 1 }, 'The grid is a floor of 100 tiles. Shade 68 tiles. What percent of the floor is shaded? What percent is not shaded?', 'Each square is 1 out of 100: 1%.'), T('hundred', { mode: 'hundred', start: 1 }, 'Tap 1 to 32 on the hundred chart. How many of the 100 numbers did you tap? Write it as a percent.', 'Out of 100 means percent.'), T('bar', BAR([R('100%', '?', 'above', 10)]), 'The bar is a whole floor, cut into 10 equal parts. Shade 7 parts. What percent of the floor is that?', 'Each part is 10 out of 100: 10%.')], '5.15.02': [T('decgrid', { m: 'h', pct: 1 }, 'The grid is a panel of 100 stones. Shade 75 squares, then group them in blocks of 25. Write 75% as a fraction in simplest form.', '75 out of 100 = 75/100. Blocks of 25 fit both numbers.'), T('fbars', { d: [2, 5, 10], lab: 1 }, 'Shade 4 tenths: that is 40%. Find the fewest, biggest pieces that cover the same amount. Write 40% in simplest form.', 'Simplest form = fewest, biggest pieces.'), T('money', { mode: 'count', it: [] }, 'A quarter is 25 cents out of the 100 cents in a dollar: 25% of a dollar. How many quarters make a dollar? Write 25% as a fraction in simplest form.', '4 quarters make 100 cents.')], '5.15.03': [T('decgrid', { m: 'h', pct: 1 }, 'Shade 8 full columns and 1 more square. How many tenths and hundredths is that? Write it as a decimal and as a percent.', 'Each column is 1 tenth; each square is 1 hundredth.'), T('bar', BAR([R('1 roof', '?', 'above', 10)]), 'The bar is a whole roof cut into 10 equal parts. Shade 4 parts. Write the shaded part as tenths, as hundredths, and as a percent.', '1 tenth = 10 hundredths = 10%.'), T('money', { mode: 'count', it: [] }, 'A dime is 1 tenth of a dollar and a penny is 1 hundredth. How many dimes make a dollar? What percent of a dollar is one dime? One penny?', '100 pennies or 10 dimes make 1 dollar.')], '5.15.04': [T('decgrid', { m: 'h', pct: 1 }, 'The grid is a board of 100 squares. Cut it in your head into 4 equal parts of 25. Shade 1 part. What fraction and what percent is that?', '100 ÷ 4 = 25 squares in each part.'), T('fbars', { d: [2, 10], lab: 1 }, 'Shade 1 half. How many tenths line up with it? Then how many hundredths would? Write 1/2 as a percent.', 'Multiply the top and the bottom by the same number.'), T('money', { mode: 'count', it: [] }, 'A dollar is 100 cents. Show a tenth of a dollar, then a quarter of a dollar. How many cents is each? Write each as a percent of a dollar.', 'Cents out of 100 are a percent of a dollar.')], '5.15.05': [T('bar', BAR([R('100%', '230', 'above', 10)]), 'The bar is 100% of 230 stones, cut into 10 equal parts. How much is one part? How much are 3 parts?', 'One part is 10%: divide by 10.'), T('money', { mode: 'count', it: [] }, 'A dime is 10% of a dollar. Put dimes on the mat until you have 70% of a dollar. How many dimes? How many cents?', '10% of 100 cents is 10 cents.'), T('decgrid', { m: 'h', pct: 1 }, 'Shade 2 full columns and half a column. What percent of the grid is that? How many 10% pieces and 5% pieces did you use?', 'Half a column is 5%.')], '5.15.06': [T('bar', BAR([R('100%', '?', 'above', 10)]), 'The bar is a whole, cut into 10 equal parts. Shade 4 parts as the part that is done. What percent is still to do?', 'What is left = 100% minus the part.'), T('money', { mode: 'count', it: [] }, 'A toy costs 1 dollar, with 10% off. How many cents is the discount? How much do you pay?', 'A discount is taken off the price.'), T('decgrid', { m: 'h', pct: 1 }, 'Shade 3 full columns as the part you know. What percent is one column? How many columns make the whole grid, 100%?', 'Find one part, then the whole.')] } }
  };

  /* build lesson records */
  var unitNames = {};

  /* ───── Goals (✓ + mistake hints) and hands-on extras. These go FIRST for the lesson, so the goal tool is the main tool. ───── */
  var FIRST = {
    '3.01.01': [T('blocks', { c: {} }, 'Build 1,234 with blocks.', 'Students build from the biggest block down.')],
    '3.01.02': [T('discs', { hi: 3, lo: 0, c: {} }, 'Build 4,072 with discs.', 'The empty hundreds column is the point: we still write the 0.')],
    '3.03.01': [T('discs', { hi: 3, lo: 0, c: { 2: 4, 1: 7, 0: 8 } }, 'The mat shows 478. Add 365, then trade until no column has 10 or more.', 'The answer is right only after every trade is made.')],
    '3.03.02': [T('discs', { hi: 2, lo: 0, c: { 2: 5, 1: 2, 0: 3 } }, 'Take away 168 from 523. Break a disc when you don’t have enough.', 'Students break a ten, then a hundred, before they subtract.')],
    '3.03.03': [T('discs', { hi: 3, lo: 0, c: { 3: 1 } }, 'Take away 1 from 1,000. Break one disc at a time.', 'Subtracting across zeros: break 1,000 → 10 hundreds → 9 hundreds 10 tens, and so on.')],
    '3.04.05': [T('counters', { mode: 'share', n: 14, g: 3 }, 'Share 14 counters into 3 equal groups. How many are left over?', 'The remainder must be less than the number of groups.')],
    '3.09.01': [T('fbars', { bm: 'build', d: [4, 6, 8], bt: [] }, 'Fill the bar under the 1 with equal tiles. Then shade some tiles and name the fraction.', 'Equal parts first: a fraction needs equal parts. The shaded and unshaded parts together make 1 whole.')],
    '3.10.06': [T('fbars', { bm: 'build', d: [9], bt: [] }, 'Build 4 ninths, then add 3 more ninths.', 'Add like fractions by counting unit fractions.')],
    '3.10.07': [T('fbars', { bm: 'build', d: [11], bt: [] }, 'Build 5 elevenths. Add 4 more, then take away 6.', 'Two steps with like fractions: add, then take away. The unit stays elevenths.')],
    '3.11.01': [T('ruler', { u: 'm', a: 0, b: 91, len: 91 }, 'How long is the ribbon? Is it more or less than 1 meter? How many centimeters make 1 meter?', '1 meter = 100 centimeters. Start the ribbon at 0.')],
    '3.11.02': [T('trademat', { u: 'mcm', b0: 1, s0: 0, b: 1, sp: [0, 0], take: 1, tb: 0, ts: 57, zb: 0, zp: [0, 0] }, 'Take 57 cm away from 1 m. Break the meter first.', 'Breaking 1 m into 100 cm is the key move.')],
    '3.11.04': [T('trademat', { u: 'kmm', b0: 1, s0: 0, take: 1, tb: 0, ts: 650 }, 'Take 650 m away from 1 km.', '1 km = 1,000 m.')],
    '3.12.07': [T('compass', { r: 3 }, 'Open the compass to 3 cm and draw a circle. Then open it wider and draw another one around the same needle point.', 'Practice on screen, then with the safety compass.'), T('geoboard', { n: 11 }, 'Make half a shape on one side of a line of pins, then build the other half so both halves match.')],
    '3.13.01': [T('tiles', {}, 'Cover a shape with square tiles and count them to find its area. Try a shape that is not a rectangle, too.', 'Count the squares that cover the shape.')],
    '3.13.02': [T('tiles', { cols: 6, rows: 4, unit: 'cm' }, 'Each square is 1 square centimeter. Cover a shape, then say its area with the unit. Try the same area as a different shape.', 'Say the number and the unit: square centimeters.')],
    '3.13.03': [T('tiles', {}, 'Build a rectangle of square tiles, then multiply the rows by the squares in each row to find its area. Try finding a missing side, too.', 'Count one row, count the rows, and multiply.')],
    '3.13.04': [T('tiles', {}, 'Build an L-shape or T-shape, then split it into rectangles, find each area, and add. Try whole-minus-missing too.', 'Split it into rectangles, find each area, and add.')],
    '3.13.05': [T('tiles', {}, 'Lay square tiles to build a shape, then walk the edges and count the units all the way around to find the perimeter.', 'Count the units all the way around the edge.')],
    '3.13.06': [T('tiles', {}, 'Build a rectangle of square tiles, then find its perimeter the fast way: double the length, double the width, and add. Try a missing side when you know the perimeter.', 'Double the length, double the width, and add.')],
    '3.14.01': [T('clock', {}, 'Move the clock hands to show a time, then find how much time has passed between a start and an end time.', 'Set the start and end times, or move the hands to practice reading and setting the clock.')],
    '3.14.02': [T('clock', {}, 'Count on from a start time to find an end time: move the hands to the start, then jump to the next whole hour and count the rest.', 'Use the timer to check how much time has passed between two times.')],
        '3.14.03': [T('clock', {}, 'Set the hands to a morning time, then count on past 12 to an afternoon time. Watch the hour numbers start over at 1.', 'Noon is the pivot: the numbers restart, the elapsed time does not.'), T('numberline', { a: 0, b: 180, parts: 36, mode: 'whole', lab: 'ends', hop: 1 }, 'One mark every 5 minutes, like the time line in the lesson. Turn on Hops and show a jump of 50 minutes two different ways.', 'This is the model under the lesson timeline. Over-adding shows as a long hop forward and a short one back.'), T('bond', { parts: 2, w: '1 h', p: ['50 min', '?'] }, 'Split 1 hour into 50 minutes and the rest. That leftover is what you step back when you over-add.', 'The bond names why over-adding works: 50 min is 1 h minus 10 min.')],
        '3.14.04': [T('numberline', { a: 0, b: 180, parts: 36, mode: 'whole', lab: 'ends', hop: 1 }, 'One mark every 5 minutes, like the time line in the lesson. Put a dot near the right end and hop back. Show 50 minutes back two ways: five hops of 10, or one hop back of 60 and one hop forward of 10.', 'This is the model under the lesson time line. Over-subtracting shows as a long hop back and a short hop forward.'), T('bond', { parts: 2, w: '1 h', p: ['50 min', '?'] }, 'Split 1 hour into 50 minutes and the rest. That leftover is what you step forward when you over-subtract.', 'The bond names why over-subtracting works: 50 min is 1 h minus 10 min.'), T('bar', BAR([R('', '2 h 5 min', 'above', [['', '40 min', 1], ['', '?', 2]])]), 'The whole bar is the longer time. One part is the shorter time. The ? is how much longer.', 'Comparing two lengths of time is a part-whole bar: subtract to find the missing part.'), T('clock', {}, 'Set the hands to an end time, then wind the minute hand back to find a start time. Go back the whole hours first, then the minutes.', 'Going back on the clock is the same as hopping back on the time line.')],
        '3.14.05': [T('numberline', { a: 0, b: 480, parts: 32, mode: 'whole', lab: 'ends', hop: 1 }, 'One mark every 15 minutes, like the long time line in the lesson. Call the middle mark 12 midnight. Put a dot to its right and hop back: to the middle first, then whole hours, then the minutes. Past 12, a.m. turns into p.m.', 'This is the model under the lesson time line. Counting back across 12 shows as a hop to 12 first, then the rest.'), T('bond', { parts: 3, w: '?', p: ['to 12', 'hours', 'min'] }, 'A trip back across 12 has three parts: back to 12, the whole hours, then the minutes. Type your three parts; the whole is the time you counted back.', 'The bond names the route: to 12 first, then hours, then minutes.'), T('bar', BAR([R('', '1 h 10 min', 'above', [['', '50 min', 1], ['', '?', 2]])]), 'The whole bar is the longer time. One part is the shorter time. The ? is how much longer.', 'Comparing two lengths of time is a part-whole bar: subtract to find the missing part.'), T('clock', {}, 'Set the hands to a time in the afternoon, then wind them back past 12 noon. Watch p.m. turn into a.m. Try it past 12 midnight too.', 'Going back past 12 on the clock is the same as hopping back past 12 on the time line.')],
        '3.15.01': [T('money', { mode: 'count', it: [] }, 'Drag bills and coins onto the mat. Count the bills first, then group coins to make 1 dollar, then count the rest. Write the amount with a dollar sign and a dot, then in cents.', 'Bills are whole dollars, coins are cents, and 100 cents make 1 dollar.'), T('bond', { parts: 2, w: '?', p: ['dollars', 'cents'] }, 'Split an amount of money into a dollars part and a cents part. Every dollar is 100 cents.', 'The bond shows dollars and cents two ways: as dollars and cents, or all in cents.')],
        '3.15.02': [T('money', { mode: 'change', it: [], pr: 6.81, pd: 10 }, 'Count up from the price to the amount paid: coins to the next whole dollar first, then bills. Everything you dragged is the change.', 'Make the next dollar first, then count up by dollars.'), T('bond', { parts: 2, w: '$10', p: ['$9', '100¢'] }, 'Split $10 into $9 and 100 cents. Take the cents of a price from the 100 cents and its dollars from the $9.', 'One dollar of the $10 turns into cents.'), T('bar', BAR([R('', '$10.00', 'above', [['', 'price', 1], ['', '?', 2]])]), 'The whole bar is $10. One part is the price; the ? is how much more makes $10.', 'A part-whole bar: count up from the part to the whole.')],
        '3.15.03': [T('money', { mode: 'count', it: [] }, 'Put two prices on the mat. Add the dollars, then the cents. When the cents make 100 or more, trade 100 cents for one more dollar.', 'Dollars with dollars, cents with cents, and 100 cents make 1 dollar.')],
        '3.15.04': [T('money', { mode: 'count', it: [] }, 'Put the money you have on the mat. Take away the price: dollars from dollars, cents from cents. Not enough cents? Swap a $1 bill for 100 cents first, then take away.', 'Break 1 dollar into 100 cents when the cents run short.')],
    '3.13.07': [T('tiles', {}, 'Resize a rectangle and watch the area and perimeter. Keep the border the same and the squarest shape holds the most tiles; keep the tiles the same and the skinniest needs the most border.', 'Record a few shapes, then compare the area and perimeter columns.')],
    '4.01.01': [T('discs', { hi: 5, lo: 0, c: {} }, 'Build 230,406 with discs.', 'Read the thousands period, then the ones period.')],
    '4.06.01': [T('fbars', { bm: 'build', d: [6], bt: [] }, 'Use sixth tiles to make the same amount as 2 thirds.', 'Build it, then line it up against thirds.')],
    '4.07.01': [T('fbars', { bm: 'build', d: [8], bt: [] }, 'Build 3 eighths, then add 4 more eighths.')],
    '4.10.01': [T('trademat', { u: 'mcm', b0: 2, s0: 35, take: 0 }, 'Add 1 m 80 cm to the mat. Then trade 100 cm for 1 m.', 'Two-unit adding with a trade.')],
    '4.10.02': [T('trademat', { u: 'ftin', b0: 5, s0: 1, b: 5, sp: [1], take: 1, tb: 2, ts: 6 }, 'Take 2 ft 6 in away from 5 ft 1 in.', 'Break a foot into 12 inches when the inches run out.'),
                T('barstrip', { mode: 'fill', whole: 12, wl: '1 ft', piece: 1, unit: 'in', hide: 1 }, 'How many inches fill 1 foot?')],
    '4.10.03': [T('trademat', { u: 'lboz', b0: 3, s0: 4, b: 3, sp: [4], take: 1, tb: 1, ts: 9 }, 'Take 1 lb 9 oz away from 3 lb 4 oz.', '1 lb = 16 oz.')],
    '4.10.04': [T('trademat', { u: 'galqt', b0: 2, s0: 1, take: 0 }, 'Add 1 gal 3 qt. Then trade 4 quarts for 1 gallon.', '1 gal = 4 qt.')],
    '4.10.05': [T('trademat', { u: 'hmin', b0: 1, s0: 40, take: 0 }, 'Add 35 minutes. Then trade 60 minutes for 1 hour.', '1 h = 60 min.')],
    '4.10.06': [T('barstrip', { mode: 'fill', whole: 12, wl: '1 ft', piece: 3, pl: '3 in', unit: 'in', hide: 1 }, 'How many 3-inch pieces fill 1 foot? So 3 inches is what fraction of a foot?')],
    '4.11.01': [T('tiles', { cols: 20, rows: 8, unit: 'in' }, 'Each square is 1 inch, like one gold sheet. Build a rectangle, then count rows × tiles in a row.', 'Inch squares, like the lesson\'s gold sheets: rows × columns leads to length × width.')],
    '4.11.04': [T('tiles', { cols: 12, rows: 8, edge: true, unit: 'm' }, 'Make a rectangle with a perimeter of 14 m.')],
    '4.12.03': [T('decgrid', { m: 'h', c: 1 }, 'Shade 0.35 of the grid.', 'Tenths are columns, hundredths are squares.')],
    '4.15.02': [T('protractor', { target: '135' }, 'Make an angle of 135°.', 'Which scale starts at 0 on the arm?')],
    '4.15.03': [T('protractor', { target: '70' }, 'Draw a 70° angle.')],
    '5.08.02': [T('cubes', { n: 6, cm: true }, 'Build a box 4 cubes long, 3 wide and 2 high.', 'Layers lead to length × width × height.')],
    '5.09.01': [T('decgrid', { m: 'th' }, 'Shade 0.125 of the grid.')]
  };
  /* Open manipulatives: a lesson tag only picks the tool and how it is set up (places, units, rows),
     never a problem, a goal, a starting amount or hidden totals. Students get a clean tool for any problem. */
  var CONFIG = {
    discs: ['hi', 'lo', 'cap'], pvcards: [], blocks: [], bond: ['parts', 'dir'], bar: [],
    numberline: ['a', 'b', 'parts', 'mode', 'lab', 'two', 'parts2', 'simp'], counters: ['mode', 'r', 'c', 'n', 'g'],
    hundred: ['mode', 'start', 'fac'], dice: ['mode', 'k', 'sides', 'op', 'lo', 'hi'],
    fbars: ['d', 'w', 'lab', 'bm', 'nb'], fcircles: ['c', 'n', 'per', 'ns', 'lab'], decgrid: ['m', 'c', 'pct'], money: [],
    ruler: ['u', 'q'], scale: ['m', 'u', 'mx', 'tk'], beaker: ['u', 'mx', 'tk', 'c'], clock: ['sn', 'dg', 'el', 'tmr'],
    trademat: ['u'], barstrip: ['mode', 'unit', 'whole', 'wl', 'piece', 'pl', 'p2', 'p2l'],
    tiles: ['cols', 'rows', 'unit', 'edge'], geoboard: ['n', 'mode', 'mirror'], whiteboard: ['bg'], tangram: ['pz'],
    pattern: ['frac', 'mirror'], protractor: ['full', 'three', 'show'], setsquare: ['mode'], compass: [], cubes: ['n', 'cm']
  };
  var EMPTY = { discs: { c: {} }, trademat: { b0: 0, s0: 0, b: 0, sp: [0, 0, 0], take: 0 }, bond: { w: '', p: ['', '', '', ''] } };
  function finish(t) {
    var p = {}, src = t.p || {};
    (CONFIG[t.t] || []).forEach(function (k) { if (src[k] !== undefined) p[k] = src[k]; });
    if (EMPTY[t.t]) Object.assign(p, EMPTY[t.t]);
    return { t: t.t, p: Object.keys(p).length ? p : null, idea: t.s, tip: t.tip };
  }

  LESSONS.forEach(function (x) {
    var id = x[0], g = +id[0], uid = id.slice(0, 4), u = U[uid] || { name: 'Unit ' + uid.slice(2), tools: [] };
    var extra = (FIRST[id] || []).concat((u.L && u.L[id]) || []), have = {}, list = [];
    extra.forEach(function (t) { if (!have[t.t]) { have[t.t] = 1; list.push(t); } });
    u.tools.forEach(function (t) { if (!have[t.t]) list.push(t); });
    lessons.push({ id: id, g: g, unit: uid, unitName: u.name, title: x[1], file: x[2], url: base[g] + x[2], tools: list.slice(0, 3).map(finish) });
    units[uid] = { id: uid, g: g, name: u.name };
  });


  /* ───── Suggested questions for teachers (shown in Set up on teacher views only, never on student links) ───── */
  var QUESTIONS = {
    discs: ['What is each disc worth? How do you know?', 'Why do we need a 0 when a column is empty?', 'When do you have to trade? What changes and what stays the same?', 'Can you show the same number a different way, with more discs?', 'What happens to the number if you add one disc to each column?'],
    pvcards: ['What is the 4 really worth in this number?', 'How do the cards show the number in parts?', 'Which card would change if we added 100?', 'How is reading the stacked number different from reading the parts?'],
    blocks: ['How many ones are in one ten? In one hundred?', 'Why did you break that block?', 'Is 12 tens the same as 1 hundred 2 tens? Show me.', 'Which block would you use first to build it fastest?'],
    bond: ['Which number is the whole? How do you know?', 'Can you split the whole a different way?', 'What number sentence matches this bond?', 'If one part gets bigger, what happens to the other part?'],
    bar: ['What do we know? What are we trying to find?', 'Why is this bar longer than that one?', 'Where does the ? go, and why?', 'What number sentence does your bar model show?', 'Could a different bar model show the same story?'],
    numberline: ['What is each jump worth? How did you figure it out?', 'Is this number closer to the start or the end?', 'Where would the halfway point be?', 'Which two marks is your number between?'],
    counters: ['How many rows? How many in each row?', 'If we turn the array, does the total change?', 'How did splitting the array make it easier?', 'Are the groups equal? What is left over?', 'Can the leftover be shared? Why or why not?'],
    hundred: ['What pattern do you notice?', 'Why do the multiples of 5 make columns?', 'Which numbers got both colors? What do we call them?', 'What would come next if the chart kept going?'],
    dice: ['How did you decide where to put that digit?', 'What is the biggest number you could make? The smallest?', 'Which fact do you use to help you with this one?', 'Is there another way to get the same answer?'],
    fbars: ['Which tile is bigger, a third or a fourth? Why?', 'How many sixths line up with one third?', 'How do you know the two fractions are equal?', 'How much more do you need to make a whole?'],
    fcircles: ['How many slices make one whole?', 'Is this more or less than one whole?', 'How would you write this as a mixed number?', 'Why are all the slices in one circle the same size?'],
    decgrid: ['What is one column worth? One small square?', 'How is 0.4 the same as 0.40?', 'Which is more, 0.6 or 0.58? How can the grid prove it?', 'How would you write this as a fraction?'],
    money: ['Which coin did you count first? Why?', 'Can you make the same amount with fewer coins?', 'How did you count up to make change?', 'How do you write this amount as a decimal?'],
    ruler: ['Where does the ribbon start? Does it have to start at 0?', 'What is each small mark worth?', 'Is the ribbon closer to 7 or 8? How do you know?', 'How would you say this length in a different unit?'],
    scale: ['What is each small mark worth on this scale?', 'Is it more or less than 1 kilogram?', 'How did you know the pans balance?', 'Which weights did you try first? Why?'],
    beaker: ['What is each mark worth?', 'How much more water would fill it to 1 liter?', 'What happened to the total when you poured?', 'How do you write this in liters and milliliters?'],
    clock: ['Which hand do you read first?', 'Where is the short hand when it is half past?', 'How did you count the time that passed?', 'What time will it be in 15 minutes?'],
    trademat: ['When do you need to trade? How do you know?', 'How many small units make one big unit here?', 'Why is this trade different from trading tens?', 'Can you check your answer a different way?'],
    barstrip: ['How many pieces fill the whole bar?', 'Which bar is longer? By how much?', 'What fraction of the bar is one piece?', 'How could you check without counting every piece?'],
    tiles: ['How did you count the squares? Is there a faster way?', 'What is the perimeter? How did you keep track?', 'Can you make a different rectangle with the same area?', 'What happens to the perimeter if you move one tile?'],
    geoboard: ['How many sides and corners does your shape have?', 'Which corners are square corners?', 'How can you find the area without counting every square?', 'Is your shape symmetric? How do you know?'],
    whiteboard: ['Walk me through your thinking.', 'What did you draw first? Why?', 'Is there another way to show it?', 'How does your picture match the number sentence?'],
    tangram: ['Which pieces are the same shape? The same size?', 'How many small triangles make the square?', 'What did you try that did not work?', 'Can you make the same shape a different way?'],
    pattern: ['If the hexagon is 1 whole, what is the trapezoid worth?', 'How many triangles cover the hexagon?', 'Is your design symmetric? Where is the line?', 'Can you show 1 and a half with different blocks?'],
    protractor: ['Is the angle bigger or smaller than a right angle?', 'Which scale did you use? Why?', 'Estimate first. Was your estimate close?', 'How do the two smaller angles add up to the big one?'],
    setsquare: ['How do you know these lines are perpendicular?', 'Why does sliding the triangle make parallel lines?', 'Where else do you see parallel lines?', 'What would happen if you turned the triangle?'],
    compass: ['What stays the same as the pencil goes around?', 'How is the diameter related to the radius?', 'What happens if you open the compass wider?', 'Where is the center of your circle?'],
    cubes: ['How many cubes are in one layer?', 'How many layers are there?', 'Is there a faster way than counting every cube?', 'Can you build a different box with the same number of cubes?'],
    tenframe: ['How many do you see? How did you see it?', 'How many more make 10?', 'How many red and how many yellow?', 'What two numbers make this number?'],
    bears: ['How did you sort the bears?', 'Which group has more? How many more?', 'Can you sort them a different way?', 'What comes next in the pattern?'],
    linkcubes: ['Which train is longer? How many more cubes?', 'How many cubes long is it?', 'Can you make a train that is 2 shorter?', 'What is the pattern on your train?'],
    dotcards: ['How many did you see?', 'How did you see it so fast?', 'Did you see it in parts? Which parts?', 'How many more to make 10?'],
    dominoes: ['How many dots on each side?', 'How many in all? How did you count?', 'Which domino has the most dots?', 'What number sentence matches this domino?'],
    sticks: ['How many tens? How many ones?', 'Why did you make a bundle?', 'What number do the sticks show?', 'What happens if you add one more stick?'],
    cuisenaire: ['Which two rods make the same length as the orange rod?', 'How many white rods fit along this rod?', 'Can you find all the ways to make 10?', 'Which rod is longer? By how much?'],
    beads: ['What is the pattern? Say it out loud.', 'What comes next? How do you know?', 'What part of the pattern repeats?', 'Can you make a new pattern with the same colors?'],
    attrblocks: ['How did you sort them? What is your rule?', 'Why does this block go in the middle?', 'Which blocks are not red?', 'Can you guess my sorting rule?'],
    solids: ['How many faces does it have? What shape are they?', 'Can it roll? Can it stack? Why?', 'Where do you see this shape in real life?', 'How is a cube like a box? How is it different?'],
    bucket: ['Which side is heavier? How do you know?', 'How many cubes balance the apple?', 'Can something big be light?', 'What could you add to make it balance?']
  };

  /* ───── Surprise me: a random problem for students (open tools stay open; this is the student's choice) ───── */
  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function fmtN(n) { return Number(n).toLocaleString('en-US'); }
  var ORD = { 2: ['half', 'halves'], 3: ['third', 'thirds'], 4: ['fourth', 'fourths'], 5: ['fifth', 'fifths'], 6: ['sixth', 'sixths'], 8: ['eighth', 'eighths'], 10: ['tenth', 'tenths'], 12: ['twelfth', 'twelfths'], 7: ['seventh', 'sevenths'], 9: ['ninth', 'ninths'], 11: ['eleventh', 'elevenths'] };
  function fw(n, dd) { return n + ' ' + (n === 1 ? ORD[dd][0] : ORD[dd][1]); }
  function gcd(a, b) { while (b) { var t = b; b = a % b; a = t; } return a; }
  function fv(n, dd) { var g = gcd(n, dd); n /= g; dd /= g; return dd === 1 ? String(n) : n + '/' + dd; }
  /* Surprise me: each generator gets the tool's current state S (its mode, size and caps) and must only ask for what that setup can build.
     The {set} it returns is laid over the tool's starting state, so it clears the work but keeps the setup. */
  var SURPRISE = {
    discs: function (S) { var hi = S.hi == null ? 3 : S.hi, lo = S.lo == null ? 0 : S.lo, s = '', digits = [];
      for (var e = hi; e >= lo; e--) { var d = e === hi ? rnd(1, 9) : rnd(0, 9); digits.push(d); s += (e === -1 ? '.' : '') + d; }
      var v = String(Number(s)); return { set: { c: {} }, g: ['Build ' + Number(s).toLocaleString('en-US', { maximumFractionDigits: 3 }) + '.', v] }; },
    blocks: function (S) { var n = rnd(100, 999); return { set: { c: {} }, g: ['Build ' + n + ' with blocks.', String(n)] }; },
    pvcards: function (S) { var dec = /\./.test(String(S.n || '')), n = dec ? (rnd(1, 99) + '.' + rnd(1, 9) + rnd(0, 9)) : String(rnd(1000, 99999)); return { set: { n: n, apart: 0 }, g: ['Pull the cards apart. What is each digit worth?', ''] }; },
    bond: function (S) { var k = S.parts === 3 || S.parts === 4 ? S.parts : 2, w = rnd(k * 5, 100), p = [], left = w; for (var i = 0; i < k - 1; i++) { var a = rnd(1, Math.max(1, left - (k - 1 - i))); p.push(String(a)); left -= a; } p.push('?'); while (p.length < 4) p.push('');
      return { set: { parts: k, w: String(w), p: p }, g: ['Find the missing part.', ''] }; },
    numberline: function (S) { var a = +S.a || 0, b = S.b == null ? 1 : +S.b, parts = +S.parts || 4, k = rnd(1, parts - 1), val = a + (b - a) * k / parts;
      var name = String(+val.toFixed(4)); if (S.mode === 'frac' && (b - a) === Math.round(b - a)) { var per = parts / (b - a); if (ORD[per] && per === Math.round(per)) name = fw(Math.round(val * per), per); }
      return { set: { dots: [], hops: [] }, g: ['Put a dot on ' + name + '.', String(+val.toFixed(4))] }; },
    counters: function (S) { if (S.mode === 'share') { var g = rnd(2, 6), q = rnd(2, 8), n = g * q; return { set: { mode: 'share', n: n, g: g, d: 0, gc: null }, g: ['Share ' + n + ' counters into ' + g + ' equal groups.', String(q)] }; }
      var r = rnd(2, 9), c = rnd(3, 10); return { set: { mode: 'array', r: r, c: c, flip: [], split: 0 }, g: ['Split this array into two smaller arrays. What two facts do you see?', ''] }; },
    hundred: function (S) { if (S.mode === 'times') { var f = rnd(2, 9); return { set: { mode: 'times', hl: {}, fv: 0 }, g: ['Color the whole ' + f + 's row. What pattern do you see?', ''] }; }
      var n = rnd(2, 9); return { set: { mode: 'hundred', start: S.start || 1, sk1: 0, sk2: 0, hl: {} }, g: ['Color every number you say when you count by ' + n + 's.', ''] }; },
    fbars: function (S) { var ds = (S.d && S.d.length ? S.d : [2, 3, 4, 6, 8]).filter(function (x) { return x > 1 && ORD[x]; }), dd = pick(ds.length ? ds : [2, 3, 4]), n = rnd(1, dd - 1); return { set: { bm: 'build', bt: [], nb: 1 }, g: ['Show ' + fw(n, dd) + ' with tiles.', fv(n, dd)] }; },
    fcircles: function (S) { var dd = S.per ? (S.ns && S.ns[0]) || 4 : S.n || 4, c = S.c || 1, n = rnd(1, Math.min(dd * c, dd * 3) - 1); return { set: { sh: [[], [], [], []] }, g: ['Shade ' + fw(n, dd) + '.', fv(n, dd)] }; },
    decgrid: function (S) { if (S.m === 't') { var t = rnd(1, 9); return { set: { sh: ['', '', ''] }, g: ['Shade 0.' + t + '.', '0.' + t] }; } var h = rnd(1, 99), v = String(+(h / 100).toFixed(2)); return { set: { m: 'h', sh: ['', '', ''] }, g: ['Shade ' + v + '.', v] }; },
    money: function (S) { if (S.mode === 'change') { var pr = rnd(105, 895), pd = Math.ceil(pr / 100) * 100; if (Math.random() < .4) pd += 100; return { set: { mode: 'change', it: [], pr: pr / 100, pd: pd / 100 }, g: ['The price is $' + (pr / 100).toFixed(2) + '. You paid $' + (pd / 100).toFixed(2) + '. Make the change.', String(pd - pr)] }; }
      var c = rnd(26, 999); return { set: { it: [], mode: 'count' }, g: ['Make $' + (c / 100).toFixed(2) + '.', String(c)] }; },
    /* the ruler's longest length: 15 cm, 12 in, 100 m, 36 yd (a phone shows 10 cm or 6 in; the tool keeps the ribbon on the ruler) */
    ruler: function (S) { var u = S.u || 'cm', len = u === 'in' ? rnd(4, 22) / 4 : u === 'm' ? rnd(10, 95) : u === 'yd' ? rnd(6, 34) : rnd(3, 14) + (Math.random() < .5 ? .5 : 0); return { set: { a: 0, b: len, len: len, _r: 0 }, g: ['How long is the ribbon? Then check.', ''] }; },
    scale: function (S) { var mx = S.mx || 5, unit = S.u === 'lb' ? 16 : 1000, step = S.tk || 100, w = Math.round(rnd(1, Math.max(1, Math.floor(mx * unit / step) - 1)) * step); return { set: { m: 'dial', w: w, off: 0, _r: 0 }, g: ['Read the scale. Then check.', ''] }; },
    beaker: function (S) { var mx = S.mx || 1000, tk = S.tk || 100, a = Math.round(rnd(1, Math.max(1, Math.floor(mx / tk) - 1)) * tk * 100) / 100; return { set: { a0: a, _r: 0 }, g: ['How much water is in the beaker? Then check.', ''] }; },
    clock: function (S) { var h = rnd(1, 12), m = S.sn === 1 ? rnd(0, 59) : rnd(0, 11) * 5, t = h + ':' + (m < 10 ? '0' : '') + m; return { set: { el: 0, t: 6 * 60 }, g: ['Show ' + t + '.', t] }; },
    trademat: function (S) { var rate = +S.rate || 12, big = S.big || 'ft', small = S.small || 'in';
      var b = rnd(1, 5), s = rate >= 100 ? rnd(1, 9) * (rate / 10) : rate === 60 ? rnd(1, 11) * 5 : rnd(1, rate - 1);
      return { set: { b0: 0, s0: 0, b: 0, sp: [0, 0, 0], take: 0 }, g: ['Build ' + b + ' ' + big + ' ' + s + ' ' + small + '.', String(b * rate + s)] }; },
    tiles: function (S) { var cols = S.cols || 10, rows = S.rows || 8, ok = [];
      if (Math.random() < .5) { [6, 8, 10, 12, 15, 16, 18, 20, 24].forEach(function (a) { for (var w = 2; w <= cols; w++) if (a % w === 0 && a / w <= rows && a / w >= 2) { ok.push(a); return; } });
        var a = ok.length ? pick(ok) : Math.min(cols, 2) * Math.min(rows, 2); return { set: { cells: {} }, g: ['Make a rectangle with an area of ' + a + ' squares.', String(a)] }; }
      [10, 12, 14, 16, 18, 20].forEach(function (p) { for (var w = 1; w <= cols; w++) { var h = p / 2 - w; if (h >= 1 && h <= rows) { ok.push(p); return; } } });
      var p = ok.length ? pick(ok) : 2 * (Math.min(cols, 2) + Math.min(rows, 1)); return { set: { cells: {}, edge: true }, g: ['Make a rectangle with a perimeter of ' + p + '.', String(p), [], 'p'] }; },
    protractor: function (S) { var a = S.full ? rnd(2, 70) * 5 : rnd(2, 34) * 5; return { set: { three: false, target: '' }, g: ['Make an angle of ' + a + '°.', String(a)] }; },
    compass: function (S) { var r = rnd(2, 5); return { set: {}, g: ['Draw a circle with a radius of ' + r + ' cm.', String(r), [[String(r * 2), 'That is the diameter. The radius is half as long.']]] }; },
    cubes: function (S) { var n = S.n || 5, ok = [8, 12, 18, 24, 27, 30, 36].filter(function (N) { for (var L = 1; L <= n; L++) for (var W = 1; W <= n; W++) if (N % (L * W) === 0 && N / (L * W) <= 8) return true; return false; });
      var N = ok.length ? pick(ok) : n * n; return { set: { h: {} }, g: ['Build a box with ' + N + ' cubes.', String(N)] }; },
    pattern: function (S) { var f = pick([['1 and 1 half', '3/2'], ['2 thirds', '2/3'], ['1 and 1 third', '4/3'], ['5 sixths', '5/6'], ['2 wholes', '2']]); return { set: { b: [], frac: true }, g: ['If the hexagon is 1 whole, show ' + f[0] + '.', f[1]] }; },
    tenframe: function (S) { var m = S.m || 'double';
      if (m === 'ppw') { var w = rnd(3, 20); return { set: { A: [], B: [] }, g: ['Show ' + w + ' as two parts.', String(w)] }; }
      var n = rnd(1, m === 'five' ? 5 : m === 'one' ? 10 : 20); return { set: { c: [] }, g: ['Show ' + n + '.', String(n)] }; },
    bears: function (S) { if (S.m === 'pat') { var k = rnd(3, 10); return { set: { p: [] }, g: ['Put ' + k + ' bears in the row.', String(k)] }; }
      var n = rnd(3, 15); return { set: { b: [], m: S.m === 'coll' ? 'free' : S.m, sh: 0 }, g: ['Put ' + n + ' bears on the mat.', String(n)] }; },
    linkcubes: function (S) { var n = rnd(3, 12), tower = S.m === 'tower'; return { set: { t: [], m: S.m === 'coll' ? 'train' : S.m, sh: 0 }, g: ['Make a ' + (tower ? 'tower' : 'train') + ' of ' + n + ' cubes.', String(n)] }; },
    sticks: function (S) { var mx = S.mx || 20, n = rnd(11, Math.max(11, mx - 1)); return { set: { t: 0, o: 0 }, g: ['Show ' + n + ' with sticks.', String(n)] }; },
    beads: function (S) { var n = rnd(5, 16); return { set: { b: [] }, g: ['String ' + n + ' beads.', String(n)] }; },
    solids: function (S) { var f = pick([['6 faces', '6'], ['5 faces', '5'], ['2 flat faces and a curved side', '2']]); return { set: { m: 'one' }, g: ['Find a shape with ' + f[0] + '.', f[1], [], 'f'] }; }
  };

  /* teacher-only 'how to use this foreign tool' links: in-house guide-*.html first; outside links only when they are short and clear (audit Nov 4 2026) + which tools have a how-to GIF (both added Nov 2026) */
  var TEACH = {
    "discs": { label: "Teacher guide: Number Discs", url: "guide-discs.html" },
    "trademat": { label: "Teacher guide: the Trade Mat", url: "guide-discs.html#trade" },
    "pvcards": { label: "How place-value (arrow) cards work", url: "https://www.educationworld.com/a_curr/Teaching-Place-Value-With-Arrow-Cards.shtml" },
    "bond": { label: "Teacher guide: Number Bonds", url: "guide-bond.html" },
    "bar": { label: "Teacher guide: Bar Models", url: "bar-model-guide.html" },
    "barstrip": { label: "Teacher guide: Bar Models", url: "bar-model-guide.html" },
    "counters": { label: "Teacher guide: Counters & Arrays", url: "guide-counters.html" },
    "fbars": { label: "Teacher guide: Fraction Tiles", url: "guide-fbars.html" },
    "fcircles": { label: "Teacher guide: Fraction Circles", url: "guide-fcircles.html" },
    "decgrid": { label: "Teacher guide: the Decimal Grid", url: "guide-decgrid.html" },
    "scale": { label: "Teacher guide: Scales & Measuring", url: "guide-measure.html" },
    "beaker": { label: "Teacher guide: Scales & Measuring", url: "guide-measure.html" },
    "clock": { label: "Teacher guide: the Clock", url: "guide-clock.html" },
    "tiles": { label: "Teacher guide: Color Tiles", url: "guide-tiles.html" },
    "tangram": { label: "Teacher guide: Tangrams", url: "guide-tangram.html" },
    "setsquare": { label: "Teacher guide: Set Squares", url: "guide-setsquare.html" },
    "compass": { label: "Teacher guide: the Compass", url: "guide-compass.html" },
    "cuisenaire": { label: "Teacher guide: Cuisenaire Rods", url: "guide-cuisenaire.html" },
    "geoboard": { label: "Teacher guide: the Geoboard", url: "guide-geoboard.html" },
    "pattern": { label: "Teacher guide: Pattern Blocks", url: "guide-pattern.html" },
    "attrblocks": { label: "Teacher guide: Attribute Blocks", url: "guide-attrblocks.html" },
    "blocks": { label: "Teacher guide: Base-Ten Blocks", url: "guide-blocks.html" },
    "numberline": { label: "Teacher guide: the Number Line", url: "guide-numberline.html" },
    "hundred": { label: "Teacher guide: the Hundred Chart", url: "guide-hundred.html" },
    "tenframe": { label: "Teacher guide: Ten Frames", url: "guide-tenframe.html" },
    "protractor": { label: "Teacher guide: the Protractor", url: "guide-protractor.html" },
    "cubes": { label: "Teacher guide: Unit Cubes", url: "guide-cubes.html" }
  };
  var GIFS = ["discs", "fbars", "fcircles", "numberline", "counters", "barstrip", "beaker", "clock", "geoboard", "protractor", "compass", "cubes", "scale", "bar", "trademat"];

  /* Nov 2026: teacher-only guidance informed by Maths — No Problem blog posts (metacognition; manipulatives for x and /) */
  var METACOG = { url: 'https://mathsnoproblem.com/blog/teaching-maths-mastery/metacognition-in-education',
    prompts: ['What is the problem asking you to find?', 'What was your first step, and why did you pick it?', 'Are you still answering the question you started with?', 'Which idea helped you when you got stuck?', 'What would you do differently next time?'] };
  var MULTDIV = { url: 'https://mathsnoproblem.com/blog/teaching-maths-mastery/manipulatives-to-deepen-primary-multiplication-division-fluency',
    note: 'Build it by hand first — make equal groups, share them out, see the remainder that is left over, or watch the place-value chart when you multiply by 10 — so students see what \u00d7 and \u00f7 mean before the written method.',
    ids: ['counters', 'discs', 'blocks', 'hundred', 'bar', 'numberline', 'pvcards', 'trademat'] };

  /* "Learn to use this tool" student videos (1 min, captions on screen): videos/student/<file>.mp4 */
  var STUVID = { discs: "number-discs" };
  var api = { stuvid: STUVID, questions: QUESTIONS, surprise: SURPRISE, howEs: HOW_ES, whatEs: WHAT_ES, teach: TEACH, gifs: GIFS, metacog: METACOG, multdiv: MULTDIV, tools: tools, groups: groups, base: base, units: units, lessons: lessons,
    lessonById: function (id) { id = String(id).trim(); return lessons.filter(function (l) { return l.id === id; })[0]; } };
  return api;
})();

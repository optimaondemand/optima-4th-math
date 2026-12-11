/* OAO Math Manipulatives: 3D pieces for VR (Arthur and other headset apps). One .glb per piece in vr3d/<set>/.
   grades: leave [] to use the grades of the matching 2D tool in data.js, or list your own, like [3, 4].
   Rebuild the models from "Claude outputs/vr-3d-manipulatives/_build" in Blender. */
var OAOM_VR3D = [
 {
  "id": "base-ten-blocks",
  "name": "Base-ten blocks",
  "tool": "blocks",
  "what": "A one, a ten, a hundred and a thousand cube, with a line around every unit.",
  "grades": [],
  "pieces": [
   {
    "name": "one",
    "file": "base-ten-blocks/base-ten-one.glb",
    "size": "3.0 × 3.0 × 3.0"
   },
   {
    "name": "ten",
    "file": "base-ten-blocks/base-ten-ten.glb",
    "size": "3.0 × 30.0 × 3.0"
   },
   {
    "name": "hundred",
    "file": "base-ten-blocks/base-ten-hundred.glb",
    "size": "30.0 × 30.0 × 3.0"
   },
   {
    "name": "thousand",
    "file": "base-ten-blocks/base-ten-thousand.glb",
    "size": "30.0 × 30.0 × 30.0"
   }
  ]
 },
 {
  "id": "place-value-discs",
  "name": "Place value discs",
  "tool": "discs",
  "what": "Discs from 1,000,000 down to 0.001, labeled on both sides.",
  "grades": [],
  "pieces": [
   {
    "name": "1,000,000",
    "file": "place-value-discs/disc-1000000.glb",
    "size": "7.5 × 7.5 × 1.2"
   },
   {
    "name": "100,000",
    "file": "place-value-discs/disc-100000.glb",
    "size": "7.5 × 7.5 × 1.2"
   },
   {
    "name": "10,000",
    "file": "place-value-discs/disc-10000.glb",
    "size": "7.5 × 7.5 × 1.2"
   },
   {
    "name": "1,000",
    "file": "place-value-discs/disc-1000.glb",
    "size": "7.5 × 7.5 × 1.2"
   },
   {
    "name": "100",
    "file": "place-value-discs/disc-100.glb",
    "size": "7.5 × 7.5 × 1.2"
   },
   {
    "name": "10",
    "file": "place-value-discs/disc-10.glb",
    "size": "7.5 × 7.5 × 1.2"
   },
   {
    "name": "1",
    "file": "place-value-discs/disc-1.glb",
    "size": "7.5 × 7.5 × 1.2"
   },
   {
    "name": "0.1",
    "file": "place-value-discs/disc-0-1.glb",
    "size": "7.5 × 7.5 × 1.2"
   },
   {
    "name": "0.01",
    "file": "place-value-discs/disc-0-01.glb",
    "size": "7.5 × 7.5 × 1.2"
   },
   {
    "name": "0.001",
    "file": "place-value-discs/disc-0-001.glb",
    "size": "7.5 × 7.5 × 1.2"
   }
  ]
 },
 {
  "id": "fraction-tiles",
  "name": "Fraction tiles",
  "tool": "fbars",
  "what": "A 1 whole bar and unit fraction tiles from halves to twelfths. They line up end to end.",
  "grades": [],
  "pieces": [
   {
    "name": "1 whole",
    "file": "fraction-tiles/fractiontile-1-whole.glb",
    "size": "59.9 × 5.0 × 1.7"
   },
   {
    "name": "1/2",
    "file": "fraction-tiles/fractiontile-1-2.glb",
    "size": "29.9 × 5.0 × 1.7"
   },
   {
    "name": "1/3",
    "file": "fraction-tiles/fractiontile-1-3.glb",
    "size": "19.9 × 5.0 × 1.7"
   },
   {
    "name": "1/4",
    "file": "fraction-tiles/fractiontile-1-4.glb",
    "size": "14.9 × 5.0 × 1.7"
   },
   {
    "name": "1/5",
    "file": "fraction-tiles/fractiontile-1-5.glb",
    "size": "11.9 × 5.0 × 1.7"
   },
   {
    "name": "1/6",
    "file": "fraction-tiles/fractiontile-1-6.glb",
    "size": "9.9 × 5.0 × 1.7"
   },
   {
    "name": "1/7",
    "file": "fraction-tiles/fractiontile-1-7.glb",
    "size": "8.5 × 5.0 × 1.7"
   },
   {
    "name": "1/8",
    "file": "fraction-tiles/fractiontile-1-8.glb",
    "size": "7.4 × 5.0 × 1.7"
   },
   {
    "name": "1/9",
    "file": "fraction-tiles/fractiontile-1-9.glb",
    "size": "6.6 × 5.0 × 1.7"
   },
   {
    "name": "1/10",
    "file": "fraction-tiles/fractiontile-1-10.glb",
    "size": "5.9 × 5.0 × 1.7"
   },
   {
    "name": "1/11",
    "file": "fraction-tiles/fractiontile-1-11.glb",
    "size": "5.4 × 5.0 × 1.7"
   },
   {
    "name": "1/12",
    "file": "fraction-tiles/fractiontile-1-12.glb",
    "size": "4.9 × 5.0 × 1.7"
   }
  ]
 },
 {
  "id": "fraction-circles",
  "name": "Fraction circles",
  "tool": "fcircles",
  "what": "A whole circle and unit fraction slices from halves to twelfths. Every slice turns around the circle’s center.",
  "grades": [],
  "pieces": [
   {
    "name": "1 whole",
    "file": "fraction-circles/fractioncircle-1-whole.glb",
    "size": "30.0 × 30.0 × 1.7"
   },
   {
    "name": "1/2",
    "file": "fraction-circles/fractioncircle-1-2.glb",
    "size": "30.0 × 15.0 × 1.7"
   },
   {
    "name": "1/3",
    "file": "fraction-circles/fractioncircle-1-3.glb",
    "size": "26.0 × 15.0 × 1.7"
   },
   {
    "name": "1/4",
    "file": "fraction-circles/fractioncircle-1-4.glb",
    "size": "21.2 × 15.0 × 1.7"
   },
   {
    "name": "1/5",
    "file": "fraction-circles/fractioncircle-1-5.glb",
    "size": "17.6 × 15.0 × 1.7"
   },
   {
    "name": "1/6",
    "file": "fraction-circles/fractioncircle-1-6.glb",
    "size": "15.0 × 15.0 × 1.7"
   },
   {
    "name": "1/7",
    "file": "fraction-circles/fractioncircle-1-7.glb",
    "size": "13.0 × 15.0 × 1.7"
   },
   {
    "name": "1/8",
    "file": "fraction-circles/fractioncircle-1-8.glb",
    "size": "11.5 × 15.0 × 1.7"
   },
   {
    "name": "1/9",
    "file": "fraction-circles/fractioncircle-1-9.glb",
    "size": "10.3 × 15.0 × 1.7"
   },
   {
    "name": "1/10",
    "file": "fraction-circles/fractioncircle-1-10.glb",
    "size": "9.3 × 15.0 × 1.7"
   },
   {
    "name": "1/11",
    "file": "fraction-circles/fractioncircle-1-11.glb",
    "size": "8.5 × 15.0 × 1.7"
   },
   {
    "name": "1/12",
    "file": "fraction-circles/fractioncircle-1-12.glb",
    "size": "7.8 × 15.0 × 1.7"
   }
  ]
 },
 {
  "id": "unit-cubes",
  "name": "Unit cubes",
  "tool": "cubes",
  "what": "Cubes in 8 colors for building and counting volume.",
  "grades": [],
  "pieces": [
   {
    "name": "blue",
    "file": "unit-cubes/unitcube-blue.glb",
    "size": "6.0 × 6.0 × 6.0"
   },
   {
    "name": "green",
    "file": "unit-cubes/unitcube-green.glb",
    "size": "6.0 × 6.0 × 6.0"
   },
   {
    "name": "orange",
    "file": "unit-cubes/unitcube-orange.glb",
    "size": "6.0 × 6.0 × 6.0"
   },
   {
    "name": "pink",
    "file": "unit-cubes/unitcube-pink.glb",
    "size": "6.0 × 6.0 × 6.0"
   },
   {
    "name": "red",
    "file": "unit-cubes/unitcube-red.glb",
    "size": "6.0 × 6.0 × 6.0"
   },
   {
    "name": "teal",
    "file": "unit-cubes/unitcube-teal.glb",
    "size": "6.0 × 6.0 × 6.0"
   },
   {
    "name": "violet",
    "file": "unit-cubes/unitcube-violet.glb",
    "size": "6.0 × 6.0 × 6.0"
   },
   {
    "name": "yellow",
    "file": "unit-cubes/unitcube-yellow.glb",
    "size": "6.0 × 6.0 × 6.0"
   }
  ]
 },
 {
  "id": "geometric-solids",
  "name": "Geometric solids",
  "tool": "solids",
  "what": "Cube, rectangular prism, cylinder, sphere, cone, two pyramids and a triangular prism.",
  "grades": [],
  "pieces": [
   {
    "name": "cube",
    "file": "geometric-solids/solid-cube.glb",
    "size": "15.0 × 15.0 × 15.0"
   },
   {
    "name": "rectangular prism",
    "file": "geometric-solids/solid-rectangular-prism.glb",
    "size": "21.0 × 12.0 × 10.5"
   },
   {
    "name": "cylinder",
    "file": "geometric-solids/solid-cylinder.glb",
    "size": "14.2 × 14.2 × 15.0"
   },
   {
    "name": "sphere",
    "file": "geometric-solids/solid-sphere.glb",
    "size": "15.7 × 15.7 × 15.7"
   },
   {
    "name": "cone",
    "file": "geometric-solids/solid-cone.glb",
    "size": "15.7 × 15.7 × 15.7"
   },
   {
    "name": "square pyramid",
    "file": "geometric-solids/solid-square-pyramid.glb",
    "size": "15.0 × 15.0 × 14.2"
   },
   {
    "name": "triangular prism",
    "file": "geometric-solids/solid-triangular-prism.glb",
    "size": "16.5 × 15.0 × 13.5"
   },
   {
    "name": "triangular pyramid",
    "file": "geometric-solids/solid-triangular-pyramid.glb",
    "size": "12.9 × 14.9 × 13.5"
   }
  ]
 },
 {
  "id": "pattern-blocks",
  "name": "Pattern blocks",
  "tool": "pattern",
  "what": "Hexagon, trapezoid, both rhombuses, triangle and square.",
  "grades": [],
  "pieces": [
   {
    "name": "blue rhombus",
    "file": "pattern-blocks/patternblock-blue-rhombus.glb",
    "size": "11.2 × 6.5 × 2.5"
   },
   {
    "name": "hexagon",
    "file": "pattern-blocks/patternblock-hexagon.glb",
    "size": "15.0 × 13.0 × 2.5"
   },
   {
    "name": "square",
    "file": "pattern-blocks/patternblock-square.glb",
    "size": "7.5 × 7.5 × 2.5"
   },
   {
    "name": "tan rhombus",
    "file": "pattern-blocks/patternblock-tan-rhombus.glb",
    "size": "14.0 × 3.8 × 2.5"
   },
   {
    "name": "trapezoid",
    "file": "pattern-blocks/patternblock-trapezoid.glb",
    "size": "15.0 × 6.5 × 2.5"
   },
   {
    "name": "triangle",
    "file": "pattern-blocks/patternblock-triangle.glb",
    "size": "7.5 × 6.5 × 2.5"
   }
  ]
 },
 {
  "id": "tangram",
  "name": "Tangram",
  "tool": "tangram",
  "what": "All 7 pieces. Together they make a square.",
  "grades": [],
  "pieces": [
   {
    "name": "large triangle (blue)",
    "file": "tangram/tangram-large-triangle-blue.glb",
    "size": "15.0 × 30.0 × 1.5"
   },
   {
    "name": "large triangle (red)",
    "file": "tangram/tangram-large-triangle-red.glb",
    "size": "30.0 × 15.0 × 1.5"
   },
   {
    "name": "medium triangle",
    "file": "tangram/tangram-medium-triangle.glb",
    "size": "15.0 × 15.0 × 1.5"
   },
   {
    "name": "parallelogram",
    "file": "tangram/tangram-parallelogram.glb",
    "size": "22.5 × 7.5 × 1.5"
   },
   {
    "name": "small triangle (orange)",
    "file": "tangram/tangram-small-triangle-orange.glb",
    "size": "15.0 × 7.5 × 1.5"
   },
   {
    "name": "small triangle (yellow)",
    "file": "tangram/tangram-small-triangle-yellow.glb",
    "size": "7.5 × 15.0 × 1.5"
   },
   {
    "name": "square",
    "file": "tangram/tangram-square.glb",
    "size": "15.0 × 15.0 × 1.5"
   }
  ]
 },
 {
  "id": "color-tiles",
  "name": "Color tiles",
  "tool": "tiles",
  "what": "Square tiles in 4 colors for area and perimeter.",
  "grades": [],
  "pieces": [
   {
    "name": "blue",
    "file": "color-tiles/colortile-blue.glb",
    "size": "7.5 × 7.5 × 1.5"
   },
   {
    "name": "green",
    "file": "color-tiles/colortile-green.glb",
    "size": "7.5 × 7.5 × 1.5"
   },
   {
    "name": "red",
    "file": "color-tiles/colortile-red.glb",
    "size": "7.5 × 7.5 × 1.5"
   },
   {
    "name": "yellow",
    "file": "color-tiles/colortile-yellow.glb",
    "size": "7.5 × 7.5 × 1.5"
   }
  ]
 },
 {
  "id": "cuisenaire-rods",
  "name": "Cuisenaire rods",
  "tool": "cuisenaire",
  "what": "Rods 1 to 10 in the classic colors, numbered on top.",
  "grades": [],
  "pieces": [
   {
    "name": "1 (white)",
    "file": "cuisenaire-rods/cuisenaire-01-white.glb",
    "size": "3.0 × 3.0 × 3.1"
   },
   {
    "name": "2 (red)",
    "file": "cuisenaire-rods/cuisenaire-02-red.glb",
    "size": "6.0 × 3.0 × 3.1"
   },
   {
    "name": "3 (light green)",
    "file": "cuisenaire-rods/cuisenaire-03-light-green.glb",
    "size": "9.0 × 3.0 × 3.1"
   },
   {
    "name": "4 (purple)",
    "file": "cuisenaire-rods/cuisenaire-04-purple.glb",
    "size": "12.0 × 3.0 × 3.1"
   },
   {
    "name": "5 (yellow)",
    "file": "cuisenaire-rods/cuisenaire-05-yellow.glb",
    "size": "15.0 × 3.0 × 3.1"
   },
   {
    "name": "6 (dark green)",
    "file": "cuisenaire-rods/cuisenaire-06-dark-green.glb",
    "size": "18.0 × 3.0 × 3.1"
   },
   {
    "name": "7 (black)",
    "file": "cuisenaire-rods/cuisenaire-07-black.glb",
    "size": "21.0 × 3.0 × 3.1"
   },
   {
    "name": "8 (brown)",
    "file": "cuisenaire-rods/cuisenaire-08-brown.glb",
    "size": "24.0 × 3.0 × 3.1"
   },
   {
    "name": "9 (blue)",
    "file": "cuisenaire-rods/cuisenaire-09-blue.glb",
    "size": "27.0 × 3.0 × 3.1"
   },
   {
    "name": "10 (orange)",
    "file": "cuisenaire-rods/cuisenaire-10-orange.glb",
    "size": "30.0 × 3.0 × 3.1"
   }
  ]
 },
 {
  "id": "two-color-counters",
  "name": "Two-color counters",
  "tool": "counters",
  "what": "Red on one side, yellow on the other. Copy one to make as many as you need.",
  "grades": [],
  "pieces": [
   {
    "name": "red and yellow counter",
    "file": "two-color-counters/counter-red-yellow.glb",
    "size": "6.0 × 6.0 × 0.9"
   }
  ]
 },
 {
  "id": "dice",
  "name": "Dice",
  "tool": "dice",
  "what": "A six-sided die. Opposite faces add to 7.",
  "grades": [],
  "pieces": [
   {
    "name": "six-sided die",
    "file": "dice/die-6-sided.glb",
    "size": "6.0 × 6.0 × 6.0"
   }
  ]
 },
 {
  "id": "balance-and-weights",
  "name": "Pan balance and weights",
  "tool": "scale",
  "what": "A pan balance, 10 g to 200 g weights and a mystery box to weigh.",
  "grades": [],
  "pieces": [
   {
    "name": "pan balance",
    "file": "balance-and-weights/balance-pan-balance.glb",
    "size": "71.0 × 21.0 × 35.2"
   },
   {
    "name": "10 g",
    "file": "balance-and-weights/weight-10g.glb",
    "size": "3.6 × 3.6 × 3.1"
   },
   {
    "name": "20 g",
    "file": "balance-and-weights/weight-20g.glb",
    "size": "4.2 × 4.2 × 3.7"
   },
   {
    "name": "50 g",
    "file": "balance-and-weights/weight-50g.glb",
    "size": "5.2 × 5.2 × 4.5"
   },
   {
    "name": "100 g",
    "file": "balance-and-weights/weight-100g.glb",
    "size": "6.2 × 6.2 × 5.3"
   },
   {
    "name": "200 g",
    "file": "balance-and-weights/weight-200g.glb",
    "size": "7.4 × 7.4 × 6.5"
   },
   {
    "name": "mystery box",
    "file": "balance-and-weights/balance-mystery-box.glb",
    "size": "12.2 × 9.2 × 9.1"
   }
  ]
 },
 {
  "id": "beaker",
  "name": "Beaker",
  "tool": "beaker",
  "what": "A 1,000 mL beaker with marks every 50 mL, plus 100, 250 and 500 mL of water.",
  "grades": [],
  "pieces": [
   {
    "name": "1,000 mL beaker",
    "file": "beaker/beaker-1000-ml.glb",
    "size": "16.3 × 16.3 × 19.7"
   },
   {
    "name": "100 mL of water",
    "file": "beaker/beaker-water-100-ml.glb",
    "size": "15.0 × 15.0 × 1.6"
   },
   {
    "name": "250 mL of water",
    "file": "beaker/beaker-water-250-ml.glb",
    "size": "15.0 × 15.0 × 4.1"
   },
   {
    "name": "500 mL of water",
    "file": "beaker/beaker-water-500-ml.glb",
    "size": "15.0 × 15.0 × 8.2"
   }
  ]
 }
];

/* Story kits: a story world + a teaching guide + the 3D pieces, for one unit. Each lives in vr3d/stories/<id>/
   (index.html = the guide, hero.jpg, thumb.jpg, <id>.zip, <id>-scene.glb, pieces/, "Teaching guide.pdf"). */
var OAOM_VR3D_STORIES = [
 {
  "id": "pythagoras-garden",
  "title": "Pythagoras' Garden Path",
  "feel": "Classical",
  "grades": [
   3
  ],
  "unit": "Chapter 9: Fractions",
  "lessons": "3.09.02, 3.09.03, 3.09.04",
  "what": "Ancient Greece, from the Chapter 9 storybook. A stone path runs from the 0 post to the 1 post. Students lay same-size stepping stones along it and set a lamp where a fraction lives. Story, a job for each lesson with answers, and 8 pieces.",
  "scene": "pythagoras-garden-scene.glb",
  "pieces": [
   {
    "name": "Stone path, 0 to 1, with a post at each end",
    "size": "214 × 57 cm; 0 to 1 is 200 cm",
    "file": "path-0-to-1.glb"
   },
   {
    "name": "Extra path, 1 to 2",
    "size": "211 × 57 cm; 1 to 2 is 200 cm",
    "file": "path-1-to-2.glb"
   },
   {
    "name": "Stepping stone, 1/2",
    "size": "100 × 30 cm, violet",
    "file": "stone-1-2.glb"
   },
   {
    "name": "Stepping stone, 1/3",
    "size": "67 × 30 cm, orange-brown",
    "file": "stone-1-3.glb"
   },
   {
    "name": "Stepping stone, 1/4",
    "size": "50 × 30 cm, gold",
    "file": "stone-1-4.glb"
   },
   {
    "name": "Stepping stone, 1/6",
    "size": "33 × 30 cm, blue",
    "file": "stone-1-6.glb"
   },
   {
    "name": "Stepping stone, 1/8",
    "size": "25 × 30 cm, magenta",
    "file": "stone-1-8.glb"
   },
   {
    "name": "Clay lamp (marks a spot)",
    "size": "14 × 20 cm",
    "file": "garden-lamp.glb"
   }
  ],
  "lessonOrders": {
   "3.09.02": {
    "card": "Pythagoras wants a lamp 1 third of the way to the fountain. Lay third stones from the gate and set the lamp where the first stone ends. Then put the extra path after the fountain and set a lamp at 5 fourths.",
    "ans": "1/3 is the end of 1 stone out of 3 equal stones. 5/4 is 1 fourth past the 1 post.",
    "ask": "How many third stones fit from 0 to 1?",
    "files": [
     "path-0-to-1.glb",
     "path-1-to-2.glb",
     "stone-1-3.glb",
     "stone-1-4.glb",
     "garden-lamp.glb"
    ],
    "setup": "Lay the path on the floor with the extra path after the 1 post. You need about 3 third stones, 5 fourth stones and 2 lamps."
   },
   "3.09.03": {
    "card": "Two students walk on two paths side by side. One stops at 4 eighths, the other at 6 eighths. Set a lamp at each spot. Who walked farther?",
    "ans": "The student at 6 eighths. 6/8 > 4/8",
    "ask": "When both paths use eighths, what is the only thing you need to look at?",
    "files": [
     "path-0-to-1.glb",
     "stone-1-8.glb",
     "garden-lamp.glb"
    ],
    "setup": "You need 2 paths side by side with the 0 posts lined up, about 8 eighth stones for each path, and 2 lamps."
   },
   "3.09.04": {
    "card": "Lay sixth stones on one path and eighth stones on the other. Set a lamp after 1 stone on each path. Which lamp is farther from the gate?",
    "ans": "The lamp at 1 sixth. 1/6 > 1/8",
    "ask": "Why is a sixth stone longer than an eighth stone?",
    "files": [
     "path-0-to-1.glb",
     "stone-1-6.glb",
     "stone-1-8.glb",
     "garden-lamp.glb"
    ],
    "setup": "You need 2 paths side by side with the 0 posts lined up, 6 sixth stones for one path, 8 eighth stones for the other, and 2 lamps."
   }
  }
 },
 {
  "id": "field-day",
  "title": "Field Day",
  "feel": "Modern",
  "grades": [
   3
  ],
  "unit": "Chapter 9: Fractions",
  "lessons": "3.09.02, 3.09.03, 3.09.04",
  "what": "Coach Rivera's Field Day. Each running lane is a number line from the start (0) to the finish (1). Students lay a lane strip beside it, put cones on fractions and walk an extra lap past 1. Story, a job for each lesson with answers, and 8 pieces.",
  "scene": "field-day-scene.glb",
  "pieces": [
   {
    "name": "Running lane, 0 to 1 (start to finish)",
    "size": "240 × 46 cm; 0 to 1 is 200 cm",
    "file": "lane-0-to-1.glb"
   },
   {
    "name": "Extra-lap lane, 0 to 2, in fourths",
    "size": "440 × 46 cm; 0 to 2 is 400 cm",
    "file": "lane-0-to-2-extra-lap.glb"
   },
   {
    "name": "Lane strip, halves",
    "size": "202 × 5 cm, violet",
    "file": "lanestrip-halves.glb"
   },
   {
    "name": "Lane strip, thirds",
    "size": "202 × 5 cm, orange-brown",
    "file": "lanestrip-thirds.glb"
   },
   {
    "name": "Lane strip, fourths",
    "size": "202 × 5 cm, gold",
    "file": "lanestrip-fourths.glb"
   },
   {
    "name": "Lane strip, sixths",
    "size": "202 × 5 cm, blue",
    "file": "lanestrip-sixths.glb"
   },
   {
    "name": "Lane strip, eighths",
    "size": "202 × 5 cm, magenta",
    "file": "lanestrip-eighths.glb"
   },
   {
    "name": "Traffic cone",
    "size": "14 × 14 × 28 cm",
    "file": "cone.glb"
   }
  ],
  "lessonOrders": {
   "3.09.02": {
    "card": "Coach needs a water station 1 sixth of the way down the lane. Lay the sixths strip beside the lane and put a cone on 1 sixth. Then put a cone at 7 fourths on the extra-lap lane.",
    "ans": "1/6 is the first mark after the start on the sixths strip (1 jump of 6). 7/4 is 3 fourths past 1.",
    "ask": "Is 1/6 closer to the start or the finish? How do you know?",
    "files": [
     "lane-0-to-1.glb",
     "lanestrip-sixths.glb",
     "lanestrip-eighths.glb",
     "lane-0-to-2-extra-lap.glb",
     "cone.glb"
    ],
    "setup": "Lay the lane on the floor with the sixths strip beside it, and the extra-lap lane next to it. You need 3 cones."
   },
   "3.09.03": {
    "card": "Two runners stop to tie their shoes. One stops at 3 sixths, the other at 1 sixth. Mark each spot with a cone. Who ran farther?",
    "ans": "The runner at 3 sixths. 3/6 > 1/6",
    "ask": "When both strips are sixths, what is the only thing you need to look at?",
    "files": [
     "lane-0-to-1.glb",
     "lanestrip-sixths.glb",
     "cone.glb"
    ],
    "setup": "Lay the lane with the sixths strip beside it. You need 2 cones."
   },
   "3.09.04": {
    "card": "Lane A has the thirds strip and lane B has the sixths strip. Put a cone on 1 third in lane A and on 1 sixth in lane B. Which cone is farther from the start?",
    "ans": "The cone at 1 third. 1/3 > 1/6",
    "ask": "Why is each sixth shorter than each third?",
    "files": [
     "lane-0-to-1.glb",
     "lanestrip-thirds.glb",
     "lanestrip-sixths.glb",
     "cone.glb"
    ],
    "setup": "You need 2 lanes side by side, starts lined up: the thirds strip by lane A, the sixths strip by lane B, and 2 cones."
   }
  }
 },
 {
  "id": "sub-shop",
  "title": "The Sub Shop",
  "feel": "Modern",
  "grades": [
   3
  ],
  "unit": "Chapter 10: Fractions, Part 2",
  "lessons": "3.10.01, 3.10.02, 3.10.03, 3.10.04, 3.10.05, 3.10.06, 3.10.07",
  "what": "Students work the counter at a sub shop: they swap sub pieces for smaller or bigger ones, compare leftovers and share a sub. Story, a job for each lesson with answers, and 7 pieces.",
  "scene": "sub-shop-scene.glb",
  "pieces": [
   {
    "name": "Sub, 1 whole (navy paper)",
    "size": "60 cm long",
    "file": "sub-whole.glb"
   },
   {
    "name": "Sub piece, 1/2 (violet paper)",
    "size": "30 cm",
    "file": "sub-1-2.glb"
   },
   {
    "name": "Sub piece, 1/3 (orange paper)",
    "size": "20 cm",
    "file": "sub-1-3.glb"
   },
   {
    "name": "Sub piece, 1/6 (blue paper)",
    "size": "10 cm",
    "file": "sub-1-6.glb"
   },
   {
    "name": "Sub piece, 1/12 (gray paper)",
    "size": "5 cm",
    "file": "sub-1-12.glb"
   },
   {
    "name": "Party tray (holds one whole sub)",
    "size": "68 × 22 cm",
    "file": "sub-party-tray.glb"
   },
   {
    "name": "Sub shop counter",
    "size": "170 × 65 × 92 cm",
    "file": "sub-counter.glb"
   }
  ],
  "lessonOrders": {
   "3.10.01": {
    "card": "A soccer team ordered 5 sixths of a sub. Then the coach calls: more kids are coming, so cut it smaller! Swap every sixth for twelfths. How many twelfths is the same amount?",
    "ans": "10 twelfths. 5/6 = 10/12",
    "ask": "You have more pieces now. Do you have more sub?",
    "files": [
     "sub-counter.glb",
     "sub-whole.glb",
     "sub-1-6.glb",
     "sub-1-12.glb"
    ],
    "setup": "A whole sub on the counter to check against, 5 sixth pieces and 10 twelfth pieces."
   },
   "3.10.02": {
    "card": "Grandma Rose wants 2 thirds of a sub, cut into twelfths so all her grandkids can share. How many twelfth pieces go on her tray?",
    "ans": "8 twelfths. 2/3 = 8/12 (2 × 4 = 8 and 3 × 4 = 12)",
    "ask": "Why did the numerator and the denominator both change?",
    "files": [
     "sub-counter.glb",
     "sub-whole.glb",
     "sub-1-3.glb",
     "sub-1-12.glb"
    ],
    "setup": "A whole sub to check against, 2 third pieces and 8 twelfth pieces."
   },
   "3.10.03": {
    "card": "After the party, 4 twelfth pieces are left on the tray. Mr. Okafor wants the fewest pieces of one size that make the same amount. What can you swap them for?",
    "ans": "1 third. 4/12 = 1/3 (4 ÷ 4 = 1 and 12 ÷ 4 = 3)",
    "ask": "Could you swap them for sixths first? Which name is simplest?",
    "files": [
     "sub-counter.glb",
     "sub-party-tray.glb",
     "sub-whole.glb",
     "sub-1-3.glb",
     "sub-1-6.glb",
     "sub-1-12.glb"
    ],
    "setup": "4 twelfth pieces on the party tray, a whole sub, 2 sixth pieces and 1 third piece to try."
   },
   "3.10.04": {
    "card": "Maya ate 2 thirds of her sub. Leo ate 5 sixths of his. Their subs were the same size. Who ate more?",
    "ans": "Leo. 2/3 = 4/6, and 5/6 > 4/6",
    "ask": "What did you swap so the pieces were the same size?",
    "files": [
     "sub-counter.glb",
     "sub-whole.glb",
     "sub-1-3.glb",
     "sub-1-6.glb"
    ],
    "setup": "2 whole subs side by side, 2 third pieces and about 10 sixth pieces."
   },
   "3.10.05": {
    "card": "Two trays come back from a party. One has 5 twelfths of a sub. The other has 4 sixths. Without swapping any pieces, hold a half piece next to each. Which tray has more sub?",
    "ans": "The 4 sixths tray. 5/12 is less than 1/2 and 4/6 is more than 1/2, so 4/6 > 5/12",
    "ask": "How did the half piece help you decide without swapping?",
    "files": [
     "sub-counter.glb",
     "sub-party-tray.glb",
     "sub-whole.glb",
     "sub-1-2.glb",
     "sub-1-6.glb",
     "sub-1-12.glb"
    ],
    "setup": "2 party trays: 5 twelfth pieces on one, 4 sixth pieces on the other. 1 half piece and a whole sub."
   },
   "3.10.06": {
    "card": "Mr. Okafor cuts a whole sub into sixths for his family. They eat 4 sixths at lunch. How much sub is left?",
    "ans": "2 sixths of a sub, which is 1 third. 1 − 4/6 = 2/6",
    "ask": "Why did you have to cut the whole sub before you could take some away?",
    "files": [
     "sub-counter.glb",
     "sub-party-tray.glb",
     "sub-whole.glb",
     "sub-1-6.glb"
    ],
    "setup": "A whole sub on the party tray and 6 sixth pieces next to it."
   },
   "3.10.07": {
    "card": "The shop has 11 twelfths of a party sub on the tray. Team A takes 4 twelfths. Team B takes 5 twelfths. How much is left? How much more did Team B take than Team A?",
    "ans": "2 twelfths are left, which is 1 sixth. 11/12 − 4/12 − 5/12 = 2/12 = 1/6. Team B took 1/12 more.",
    "ask": "Which words told you to take away? Which told you to find the gap?",
    "files": [
     "sub-counter.glb",
     "sub-party-tray.glb",
     "sub-whole.glb",
     "sub-1-6.glb",
     "sub-1-12.glb"
    ],
    "setup": "11 twelfth pieces on the party tray, a whole sub to check against and 1 sixth piece."
   }
  }
 },
 {
  "id": "market-street",
  "title": "Market Street",
  "feel": "Modern",
  "grades": [
   3
  ],
  "unit": "Chapter 11: Measurement",
  "lessons": "3.11.01, 3.11.02, 3.11.03, 3.11.05, 3.11.06",
  "what": "An immersive world: students stand on a busy market street and walk from booth to booth, watching ribbon, a hose, lemonade and apples get measured, and a wagon roll the town map to the park. Story, a stop for each lesson with answers, the whole world and 5 booths.",
  "scene": "market-street-scene.glb",
  "pieces": [
   {
    "name": "Booth 1: Ribbons and Fabric (3.11.01)",
    "size": "3 m booth",
    "file": "booth-1-ribbon-booth.glb"
   },
   {
    "name": "Booth 2: Garden Shop (3.11.02)",
    "size": "3 m booth and 3 m tape",
    "file": "booth-2-garden-shop.glb"
   },
   {
    "name": "Stop 3: Town Map on the street (3.11.03)",
    "size": "15 × 3 m map",
    "file": "booth-3-town-map.glb"
   },
   {
    "name": "Booth 4: Fresh Lemonade (3.11.05)",
    "size": "3 m booth",
    "file": "booth-4-lemonade-booth.glb"
   },
   {
    "name": "Booth 5: Apples (3.11.06)",
    "size": "3 m booth",
    "file": "booth-5-apple-booth.glb"
   }
  ],
  "lessonOrders": {
   "3.11.01": {
    "card": "How much ribbon did the customer buy? Say it in meters and centimeters, then in centimeters only.",
    "ans": "1 m 45 cm, which is 145 cm. 100 cm + 45 cm = 145 cm",
    "ask": "Would 154 cm be the same? Why not?",
    "files": [
     "booth-1-ribbon-booth.glb"
    ],
    "setup": "Best: load the whole Market Street world (market-street-scene.glb) and walk to the Ribbons and Fabric booth. Or upload just this booth. It plays for about 7 seconds, then holds on the answer."
   },
   "3.11.02": {
    "card": "The hose was 3 meters long. A 70 cm piece is cut off. How long is the hose now?",
    "ans": "2 m 30 cm. 3 m = 2 m 100 cm, and 100 cm − 70 cm = 30 cm",
    "ask": "How many whole meters are left? How do you know?",
    "files": [
     "booth-2-garden-shop.glb"
    ],
    "setup": "Best: load the whole Market Street world (market-street-scene.glb) and walk to the Garden Shop. Or upload just this booth. It plays for about 7 seconds, then holds on the answer."
   },
   "3.11.03": {
    "card": "Each tile on the street map stands for 100 m. How far does the wagon go from the market to the park?",
    "ans": "12 tiles of 100 m: 1,200 m, which is 1 km 200 m. 10 tiles make 1 km.",
    "ask": "Walk the map yourself. How far is it there and back?",
    "files": [
     "booth-3-town-map.glb"
    ],
    "setup": "Best: load the whole Market Street world (market-street-scene.glb) and walk to the town map near the entrance arch. Or upload just this booth. It plays for about 7 seconds, then holds on the answer."
   },
   "3.11.05": {
    "card": "How much lemonade was poured? Say it in liters and milliliters, then in milliliters only.",
    "ans": "1 L 600 mL, which is 1,600 mL. Each mark is 100 mL.",
    "ask": "How much more would fill the second jug?",
    "files": [
     "booth-4-lemonade-booth.glb"
    ],
    "setup": "Best: load the whole Market Street world (market-street-scene.glb) and walk to the Fresh Lemonade booth. Or upload just this booth. It plays for about 7 seconds, then holds on the answer."
   },
   "3.11.06": {
    "card": "How heavy are the apples? Say it in kilograms and grams, then in grams only.",
    "ans": "2 kg 300 g, which is 2,300 g. Each small mark is 100 g.",
    "ask": "How heavy would the apples be with one more kilogram?",
    "files": [
     "booth-5-apple-booth.glb"
    ],
    "setup": "Best: load the whole Market Street world (market-street-scene.glb) and walk to the Apples booth. Or upload just this booth. It plays for about 7 seconds, then holds on the answer."
   }
  }
 },
 {
  "id": "roman-road-museum",
  "title": "The Roman Road Museum",
  "feel": "Classical",
  "grades": [
   3
  ],
  "unit": "Chapter 11: Measurement",
  "lessons": "3.11.01, 3.11.02, 3.11.03, 3.11.05, 3.11.06",
  "what": "A walk-through museum: at each station students watch a Roman object get measured in m and cm, km and m, L and mL, or kg and g, then say what they saw. Story, a station for each lesson with answers, and 5 animated stations.",
  "scene": "roman-road-museum-scene.glb",
  "pieces": [
   {
    "name": "Station 1: The Javelin (3.11.01)",
    "size": "220 × 40 cm case",
    "file": "station-1-javelin.glb"
   },
   {
    "name": "Station 2: The Ship's Rope (3.11.02)",
    "size": "240 × 50 cm plinth",
    "file": "station-2-ships-rope.glb"
   },
   {
    "name": "Station 3: The Road Model (3.11.03)",
    "size": "280 × 70 cm table",
    "file": "station-3-road-model.glb"
   },
   {
    "name": "Station 4: The Amphora (3.11.05)",
    "size": "200 × 60 cm table",
    "file": "station-4-amphora.glb"
   },
   {
    "name": "Station 5: The Grain Weigh (3.11.06)",
    "size": "200 × 60 cm table",
    "file": "station-5-grain-weigh.glb"
   }
  ],
  "lessonOrders": {
   "3.11.01": {
    "card": "How long is the javelin? Say it in meters and centimeters, then in centimeters only.",
    "ans": "1 m 60 cm, which is 160 cm. 100 cm + 60 cm = 160 cm",
    "ask": "Why does the museum use a meter stick and a ruler, not just a ruler?",
    "files": [
     "station-1-javelin.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   },
   "3.11.02": {
    "card": "The rope was 2 meters long. A 35 cm piece is cut off. How long is the rope now?",
    "ans": "1 m 65 cm. 2 m = 1 m 100 cm, and 100 cm − 35 cm = 65 cm",
    "ask": "Why can't you take 35 cm away from 2 m without breaking a meter first?",
    "files": [
     "station-2-ships-rope.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   },
   "3.11.03": {
    "card": "Each stone section of the road model stands for 100 m. How far is it to the milestone? How long is the whole road?",
    "ans": "10 sections of 100 m make 1,000 m = 1 km. The road has 13 sections: 1 km 300 m, which is 1,300 m.",
    "ask": "How many more sections would make 2 km?",
    "files": [
     "station-3-road-model.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   },
   "3.11.05": {
    "card": "How much water came out of the amphora? Say it in liters and milliliters, then in milliliters only.",
    "ans": "1 L 400 mL, which is 1,400 mL. Each mark is 100 mL, and 1 L = 1,000 mL.",
    "ask": "How many marks make 1 liter?",
    "files": [
     "station-4-amphora.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   },
   "3.11.06": {
    "card": "The balance is level. How heavy is the sack of grain?",
    "ans": "1 kg 700 g, which is 1,700 g. 1,000 g + 500 g + 200 g = 1,700 g",
    "ask": "Which weight made the biggest change? Why?",
    "files": [
     "station-5-grain-weigh.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   }
  }
 },
 {
  "id": "farmers-market",
  "title": "The Farmers Market",
  "feel": "Modern",
  "grades": [
   3
  ],
  "unit": "Chapter 11: Measurement",
  "lessons": "3.11.01, 3.11.02, 3.11.03, 3.11.05, 3.11.06",
  "what": "A walk-through market: at each stall students watch something get measured in m and cm, km and m, L and mL, or kg and g, then say what they saw. Story, a station for each lesson with answers, and 5 animated stations.",
  "scene": "farmers-market-scene.glb",
  "pieces": [
   {
    "name": "Station 1: Ribbon Stall (3.11.01)",
    "size": "200 × 60 cm stall",
    "file": "station-1-ribbon-stall.glb"
   },
   {
    "name": "Station 2: Garden Hose (3.11.02)",
    "size": "3 m tape on the ground",
    "file": "station-2-garden-hose.glb"
   },
   {
    "name": "Station 3: To the Park (3.11.03)",
    "size": "280 × 80 cm table",
    "file": "station-3-to-the-park.glb"
   },
   {
    "name": "Station 4: Lemonade (3.11.05)",
    "size": "200 × 60 cm stall",
    "file": "station-4-lemonade.glb"
   },
   {
    "name": "Station 5: Apple Scale (3.11.06)",
    "size": "200 × 60 cm stall",
    "file": "station-5-apple-scale.glb"
   }
  ],
  "lessonOrders": {
   "3.11.01": {
    "card": "How much ribbon did the customer buy? Say it in meters and centimeters, then in centimeters only.",
    "ans": "1 m 45 cm, which is 145 cm. 100 cm + 45 cm = 145 cm",
    "ask": "Would 154 cm be the same? Why not?",
    "files": [
     "station-1-ribbon-stall.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   },
   "3.11.02": {
    "card": "The hose was 3 meters long. A 70 cm piece is cut off. How long is the hose now?",
    "ans": "2 m 30 cm. 3 m = 2 m 100 cm, and 100 cm − 70 cm = 30 cm",
    "ask": "How many whole meters are left? How do you know?",
    "files": [
     "station-2-garden-hose.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   },
   "3.11.03": {
    "card": "Each tile on the map stands for 100 m. How far does the cart go to reach the park?",
    "ans": "12 tiles of 100 m: 1,200 m, which is 1 km 200 m. 10 tiles make 1 km.",
    "ask": "How far is it there and back?",
    "files": [
     "station-3-to-the-park.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   },
   "3.11.05": {
    "card": "How much lemonade was poured? Say it in liters and milliliters, then in milliliters only.",
    "ans": "1 L 600 mL, which is 1,600 mL. Each mark is 100 mL.",
    "ask": "How much more would fill the second jug?",
    "files": [
     "station-4-lemonade.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   },
   "3.11.06": {
    "card": "How heavy are the apples? Say it in kilograms and grams, then in grams only.",
    "ans": "2 kg 300 g, which is 2,300 g. Each small mark is 100 g.",
    "ask": "How heavy would the apples be with one more kilogram?",
    "files": [
     "station-5-apple-scale.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   }
  }
 },
 {
  "id": "ahmes-bread",
  "title": "Ahmes's Bread",
  "feel": "Classical",
  "grades": [
   4
  ],
  "unit": "Unit 6: Fractions",
  "lessons": "4.06.01, 4.06.02, 4.06.03, 4.06.04, 4.06.05, 4.06.06",
  "what": "Thebes, about 1550 BC. Students help Ahmes the scribe share loaves fairly, using bread problems from his real papyrus. Story, history notes, a problem for each lesson, and 11 pieces.",
  "scene": "ahmes-bread-scene.glb",
  "pieces": [
   {
    "name": "Round loaf, whole",
    "size": "30 cm across",
    "file": "loaf-whole.glb"
   },
   {
    "name": "Loaf slice, 1/2",
    "size": "15 cm long",
    "file": "loaf-1-2.glb"
   },
   {
    "name": "Loaf slice, 1/3",
    "size": "15 cm long",
    "file": "loaf-1-3.glb"
   },
   {
    "name": "Loaf slice, 1/4",
    "size": "15 cm long",
    "file": "loaf-1-4.glb"
   },
   {
    "name": "Loaf slice, 1/5",
    "size": "15 cm long",
    "file": "loaf-1-5.glb"
   },
   {
    "name": "Loaf slice, 1/6",
    "size": "15 cm long",
    "file": "loaf-1-6.glb"
   },
   {
    "name": "Loaf slice, 1/8",
    "size": "15 cm long",
    "file": "loaf-1-8.glb"
   },
   {
    "name": "Loaf slice, 1/10",
    "size": "15 cm long",
    "file": "loaf-1-10.glb"
   },
   {
    "name": "Reed basket (holds a whole loaf)",
    "size": "42 cm across",
    "file": "bakery-reed-basket.glb"
   },
   {
    "name": "Papyrus scroll, “Sharing loaves”",
    "size": "48 × 31 cm",
    "file": "bakery-papyrus-scroll.glb"
   },
   {
    "name": "Low wooden table",
    "size": "84 × 52 × 30 cm",
    "file": "bakery-low-table.glb"
   }
  ],
  "lessonOrders": {
   "4.06.01": {
    "card": "Is 2 tenths of a loaf the same as 1 fifth? Lay the slices side by side and check.",
    "ans": "Yes. 2/10 = 1/5",
    "ask": "Ahmes could have cut fifths instead. Would the builders get more bread? Less?",
    "files": [
     "bakery-low-table.glb",
     "loaf-whole.glb",
     "loaf-1-10.glb",
     "loaf-1-5.glb"
    ],
    "setup": "One whole loaf on the table to compare, about 10 tenth slices and 5 fifth slices."
   },
   "4.06.02": {
    "card": "One builder gets 6 tenths of a loaf. Is that more or less than half a loaf?",
    "ans": "More. Half a loaf is 5/10, and 6/10 is one tenth more.",
    "ask": "How much more bread would a builder need to have a whole loaf?",
    "files": [
     "bakery-low-table.glb",
     "loaf-whole.glb",
     "loaf-1-10.glb",
     "loaf-1-2.glb"
    ],
    "setup": "One whole loaf to compare, about 10 tenth slices and 2 half slices."
   },
   "4.06.03": {
    "card": "The basket has 12 fifths of a loaf in it. How many whole loaves can you put back together? What is left?",
    "ans": "2 whole loaves and 2 fifths. 12/5 = 2 2/5",
    "ask": "How many more fifths would make 3 whole loaves?",
    "files": [
     "bakery-low-table.glb",
     "bakery-reed-basket.glb",
     "loaf-whole.glb",
     "loaf-1-5.glb"
    ],
    "setup": "12 fifth slices in the basket and one whole loaf to compare."
   },
   "4.06.04": {
    "card": "The bakers bring 17 fourths of a loaf. Divide to find how many whole loaves that is, then check with the bread.",
    "ans": "4 whole loaves and 1 fourth. 17 ÷ 4 = 4 r 1, so 17/4 = 4 1/4",
    "ask": "How could you check your division with multiplication?",
    "files": [
     "bakery-low-table.glb",
     "bakery-reed-basket.glb",
     "loaf-whole.glb",
     "loaf-1-4.glb"
    ],
    "setup": "17 fourth slices in the basket and one whole loaf to compare."
   },
   "4.06.05": {
    "card": "The night guards need 5 and 1 half loaves. If you cut every loaf in half, how many halves is that?",
    "ans": "11 halves. 5 1/2 = 11/2",
    "ask": "How many guards could each get one half?",
    "files": [
     "bakery-low-table.glb",
     "bakery-reed-basket.glb",
     "loaf-whole.glb",
     "loaf-1-2.glb"
    ],
    "setup": "11 half slices in the basket and one whole loaf to compare."
   },
   "4.06.06": {
    "card": "Ahmes's own problem: share 2 loaves among 10 builders.",
    "ans": "2/10 of a loaf each, one tenth from each loaf. 2 ÷ 10 = 2/10",
    "ask": "Why tenths? Would fifths work too?",
    "files": [
     "bakery-low-table.glb",
     "bakery-papyrus-scroll.glb",
     "loaf-whole.glb",
     "loaf-1-10.glb"
    ],
    "setup": "2 whole loaves on the table and about 20 tenth slices to swap in as students cut."
   }
  }
 },
 {
  "id": "rosas-pie-shop",
  "title": "Rosa's Pie Shop",
  "feel": "Modern",
  "grades": [
   4
  ],
  "unit": "Unit 6: Fractions",
  "lessons": "4.06.01, 4.06.02, 4.06.03, 4.06.04, 4.06.05, 4.06.06",
  "what": "Students run a corner pie shop for the day: cut, count, compare and share cherry pies and pepperoni pizzas to fill the orders. Story, orders for each lesson with answers, and 20 pieces.",
  "scene": "rosas-pie-shop-scene.glb",
  "pieces": [
   {
    "name": "Cherry pie, whole",
    "size": "30 cm across",
    "file": "pie-whole.glb"
   },
   {
    "name": "Cherry pie slice, 1/2",
    "size": "15 cm long",
    "file": "pie-1-2.glb"
   },
   {
    "name": "Cherry pie slice, 1/3",
    "size": "15 cm long",
    "file": "pie-1-3.glb"
   },
   {
    "name": "Cherry pie slice, 1/4",
    "size": "15 cm long",
    "file": "pie-1-4.glb"
   },
   {
    "name": "Cherry pie slice, 1/6",
    "size": "15 cm long",
    "file": "pie-1-6.glb"
   },
   {
    "name": "Cherry pie slice, 1/8",
    "size": "15 cm long",
    "file": "pie-1-8.glb"
   },
   {
    "name": "Cherry pie slice, 1/12",
    "size": "15 cm long",
    "file": "pie-1-12.glb"
   },
   {
    "name": "Pepperoni pizza, whole",
    "size": "30 cm across",
    "file": "pizza-whole.glb"
   },
   {
    "name": "Pizza slice, 1/2",
    "size": "15 cm long",
    "file": "pizza-1-2.glb"
   },
   {
    "name": "Pizza slice, 1/3",
    "size": "15 cm long",
    "file": "pizza-1-3.glb"
   },
   {
    "name": "Pizza slice, 1/4",
    "size": "15 cm long",
    "file": "pizza-1-4.glb"
   },
   {
    "name": "Pizza slice, 1/6",
    "size": "15 cm long",
    "file": "pizza-1-6.glb"
   },
   {
    "name": "Pizza slice, 1/8",
    "size": "15 cm long",
    "file": "pizza-1-8.glb"
   },
   {
    "name": "Pizza slice, 1/12",
    "size": "15 cm long",
    "file": "pizza-1-12.glb"
   },
   {
    "name": "Pie tin (empty)",
    "size": "35 cm across",
    "file": "shop-pie-tin.glb"
   },
   {
    "name": "Pizza pan (empty)",
    "size": "33 cm across",
    "file": "shop-pizza-pan.glb"
   },
   {
    "name": "Shop counter",
    "size": "146 × 61 × 92 cm",
    "file": "shop-counter.glb"
   },
   {
    "name": "Cake stand",
    "size": "37 cm across",
    "file": "shop-cake-stand.glb"
   },
   {
    "name": "Pizza box, lid open",
    "size": "34 × 43 cm",
    "file": "shop-pizza-box.glb"
   },
   {
    "name": "“Today's Orders” chalkboard",
    "size": "56 × 104 cm",
    "file": "shop-chalkboard.glb"
   }
  ],
  "lessonOrders": {
   "4.06.01": {
    "card": "A customer wants half a cherry pie, but the only pie left is cut into eighths. How many slices make half?",
    "ans": "4 eighths. 4/8 = 1/2",
    "ask": "Could you make half a pie with fourths? With sixths? With fifths? Why not fifths?",
    "files": [
     "shop-counter.glb",
     "shop-pie-tin.glb",
     "pie-whole.glb",
     "pie-1-8.glb",
     "pie-1-2.glb"
    ],
    "setup": "8 eighth slices in a tin, one half slice and one whole pie to compare."
   },
   "4.06.02": {
    "card": "Sam has 5 sixths of a pie. Lu has 7 eighths of the same size pie. Who has more?",
    "ans": "Lu. Each pie is missing one slice, and 1/8 is smaller than 1/6.",
    "ask": "Did you need a common denominator? What did you look at instead?",
    "files": [
     "shop-counter.glb",
     "shop-pie-tin.glb",
     "pie-1-6.glb",
     "pie-1-8.glb"
    ],
    "setup": "You need 2 tins: 5 sixth slices in one, 7 eighth slices in the other."
   },
   "4.06.03": {
    "card": "At closing time there are 15 eighths of pie on the counter. Fill the tins. How many whole pies? How many slices are left?",
    "ans": "1 whole pie and 7 eighths. 15/8 = 1 7/8",
    "ask": "How many more slices would fill the second tin?",
    "files": [
     "shop-counter.glb",
     "shop-pie-tin.glb",
     "pie-whole.glb",
     "pie-1-8.glb"
    ],
    "setup": "15 eighth slices on the counter and 2 empty tins."
   },
   "4.06.04": {
    "card": "A tray holds 14 thirds of a cherry pie. Divide to find how many whole pies that is, then check by filling tins.",
    "ans": "4 whole pies and 2 thirds. 14 ÷ 3 = 4 r 2, so 14/3 = 4 2/3",
    "ask": "Why does the denominator stay 3?",
    "files": [
     "shop-counter.glb",
     "shop-pie-tin.glb",
     "pie-whole.glb",
     "pie-1-3.glb"
    ],
    "setup": "14 third slices on the counter and 5 empty tins."
   },
   "4.06.05": {
    "card": "A party orders 4 and 1 half pizzas. Rosa cuts every pizza in half. How many halves is that?",
    "ans": "9 halves. 4 1/2 = 9/2",
    "ask": "What if Rosa cut them into fourths instead?",
    "files": [
     "shop-counter.glb",
     "shop-pizza-pan.glb",
     "pizza-whole.glb",
     "pizza-1-2.glb"
    ],
    "setup": "9 half slices on pans and one whole pizza to compare."
   },
   "4.06.06": {
    "card": "5 pizzas are shared equally by 8 friends. How much does each friend get?",
    "ans": "5/8 of a pizza each. 5 ÷ 8 = 5/8",
    "ask": "Why did you cut each pizza into 8 pieces?",
    "files": [
     "shop-counter.glb",
     "shop-pizza-pan.glb",
     "pizza-whole.glb",
     "pizza-1-8.glb",
     "pizza-1-4.glb"
    ],
    "setup": "5 whole pizzas on the counter and a stack of eighth slices to swap in. For the second job, fourth slices."
   }
  }
 },
 {
  "id": "cheese-fair",
  "title": "The Cheese Fair",
  "feel": "Classical",
  "grades": [
   4
  ],
  "unit": "Unit 7: Adding and Subtracting Fractions",
  "lessons": "4.07.01, 4.07.02, 4.07.03, 4.07.04, 4.07.05, 4.07.06",
  "what": "Students run a cheese stall at a market fair long ago: they join wedges into wheels, swap wedges so they match and cut a whole wheel when there isn't enough. Story, a job for each lesson with answers, and 7 pieces.",
  "scene": "cheese-fair-scene.glb",
  "pieces": [
   {
    "name": "Cheese wheel, 1 whole (navy wax)",
    "size": "30 cm across",
    "file": "cheese-whole.glb"
   },
   {
    "name": "Wedge, 1/2 (violet wax)",
    "size": "30 × 15 cm",
    "file": "cheese-1-2.glb"
   },
   {
    "name": "Wedge, 1/4 (gold wax)",
    "size": "15 cm long",
    "file": "cheese-1-4.glb"
   },
   {
    "name": "Wedge, 1/6 (blue wax)",
    "size": "15 cm long",
    "file": "cheese-1-6.glb"
   },
   {
    "name": "Wedge, 1/8 (pink wax)",
    "size": "15 cm long",
    "file": "cheese-1-8.glb"
   },
   {
    "name": "Market table",
    "size": "150 × 70 × 81 cm",
    "file": "cheese-market-table.glb"
   },
   {
    "name": "Basket (holds one wheel)",
    "size": "40 cm across",
    "file": "cheese-basket.glb"
   }
  ],
  "lessonOrders": {
   "4.07.01": {
    "card": "The castle cook buys 5 eighths of a wheel in the morning. After lunch she comes back for 5 eighths more. How much cheese did she buy?",
    "ans": "1 2/8 wheels, which is 1 1/4. 5/8 + 5/8 = 10/8 = 1 2/8 = 1 1/4",
    "ask": "How did you know it was more than a whole wheel?",
    "files": [
     "cheese-market-table.glb",
     "cheese-basket.glb",
     "cheese-whole.glb",
     "cheese-1-8.glb",
     "cheese-1-4.glb"
    ],
    "setup": "10 eighth wedges, 1 fourth wedge, a whole wheel to compare and the basket."
   },
   "4.07.02": {
    "card": "Marta has 5 sixths of a wheel left. A baker buys half a wheel. How much is left?",
    "ans": "2 sixths of a wheel, which is 1 third. 1/2 = 3/6, and 5/6 − 3/6 = 2/6 = 1/3",
    "ask": "The half wedge didn't match the sixth wedges. What did you do about it?",
    "files": [
     "cheese-market-table.glb",
     "cheese-whole.glb",
     "cheese-1-6.glb",
     "cheese-1-2.glb"
    ],
    "setup": "5 sixth wedges on the table, 1 half wedge and a whole wheel to compare."
   },
   "4.07.03": {
    "card": "A monk's basket holds 2 whole wheels and 5 sixths. He buys half a wheel more. How much cheese is in his basket now?",
    "ans": "3 2/6 wheels, which is 3 1/3. 1/2 = 3/6, and 2 5/6 + 3/6 = 2 8/6 = 3 2/6",
    "ask": "When did the whole number change?",
    "files": [
     "cheese-market-table.glb",
     "cheese-basket.glb",
     "cheese-whole.glb",
     "cheese-1-6.glb",
     "cheese-1-2.glb"
    ],
    "setup": "2 whole wheels and 5 sixth wedges in or by the basket, 1 half wedge and 3 more sixth wedges."
   },
   "4.07.04": {
    "card": "Two farmers bring cheese to Marta: one brings 1 5/8 wheels, the other 1 3/4 wheels. How much is that in all?",
    "ans": "3 3/8 wheels. 3/4 = 6/8. 1 + 1 = 2, and 5/8 + 6/8 = 11/8 = 1 3/8. 2 + 1 3/8 = 3 3/8",
    "ask": "Where did the extra whole wheel come from?",
    "files": [
     "cheese-market-table.glb",
     "cheese-whole.glb",
     "cheese-1-8.glb",
     "cheese-1-4.glb"
    ],
    "setup": "2 whole wheels, 3 fourth wedges and about 12 eighth wedges."
   },
   "4.07.05": {
    "card": "Marta has 2 1/6 wheels. The innkeeper wants half a wheel, but Marta only has 1 sixth cut. What does she do, and how much is left?",
    "ans": "1 4/6 wheels, which is 1 2/3. 2 1/6 = 1 7/6, 1/2 = 3/6, and 1 7/6 − 3/6 = 1 4/6",
    "ask": "Why cut the wheel into sixths and not eighths?",
    "files": [
     "cheese-market-table.glb",
     "cheese-whole.glb",
     "cheese-1-6.glb",
     "cheese-1-2.glb"
    ],
    "setup": "2 whole wheels, 1 sixth wedge, 6 more sixth wedges for the cut wheel, and 1 half wedge."
   },
   "4.07.06": {
    "card": "At the end of the day Marta has 3 1/8 wheels. A ship's cook buys 1 3/4 wheels for a long trip. How much cheese does Marta take home?",
    "ans": "1 3/8 wheels. 3/4 = 6/8. 3 1/8 = 2 9/8, and 2 9/8 − 1 6/8 = 1 3/8",
    "ask": "How could you tell before you started that you would need to cut a wheel?",
    "files": [
     "cheese-market-table.glb",
     "cheese-basket.glb",
     "cheese-whole.glb",
     "cheese-1-8.glb",
     "cheese-1-4.glb"
    ],
    "setup": "3 whole wheels, 1 eighth wedge, 8 more eighth wedges for the cut wheel, 3 fourth wedges and the basket."
   }
  }
 },
 {
  "id": "treehouse-build",
  "title": "The Treehouse Build",
  "feel": "Modern",
  "grades": [
   4
  ],
  "unit": "Unit 7: Adding and Subtracting Fractions",
  "lessons": "4.07.01, 4.07.02, 4.07.03, 4.07.04, 4.07.05, 4.07.06",
  "what": "Students help build a backyard treehouse: they lay planks end to end to add, saw a whole plank into pieces when they run short and match piece sizes. Story, a job for each lesson with answers, and 8 pieces.",
  "scene": "treehouse-build-scene.glb",
  "pieces": [
   {
    "name": "Plank, 1 whole (navy ends)",
    "size": "60 cm long",
    "file": "plank-whole.glb"
   },
   {
    "name": "Plank, 1/2 (violet ends)",
    "size": "30 cm",
    "file": "plank-1-2.glb"
   },
   {
    "name": "Plank, 1/3 (orange ends)",
    "size": "20 cm",
    "file": "plank-1-3.glb"
   },
   {
    "name": "Plank, 1/4 (gold ends)",
    "size": "15 cm",
    "file": "plank-1-4.glb"
   },
   {
    "name": "Plank, 1/6 (blue ends)",
    "size": "10 cm",
    "file": "plank-1-6.glb"
   },
   {
    "name": "Plank, 1/8 (pink ends)",
    "size": "7.5 cm",
    "file": "plank-1-8.glb"
   },
   {
    "name": "Sawhorse",
    "size": "90 cm long",
    "file": "sawhorse.glb"
   },
   {
    "name": "Treehouse deck and tree",
    "size": "deck 140 × 100 cm, 75 cm high",
    "file": "treehouse-deck.glb"
   }
  ],
  "lessonOrders": {
   "4.07.01": {
    "card": "The railing needs a piece 5 sixths of a plank long and another 4 sixths long, end to end. How long is the railing?",
    "ans": "1 3/6 planks, which is 1 1/2. 5/6 + 4/6 = 9/6 = 1 3/6 = 1 1/2",
    "ask": "How could you show the 3 sixths with one piece?",
    "files": [
     "treehouse-deck.glb",
     "plank-whole.glb",
     "plank-1-6.glb",
     "plank-1-2.glb"
    ],
    "setup": "Deck with 2 whole planks to measure against, 9 sixth pieces and 1 half piece."
   },
   "4.07.02": {
    "card": "Grandpa builds a shelf from a piece 2 thirds of a plank long and a piece 1 sixth long. How long is the shelf?",
    "ans": "5/6 of a plank. 2/3 = 4/6, and 4/6 + 1/6 = 5/6",
    "ask": "Which pieces did you swap? Why those and not the sixth?",
    "files": [
     "treehouse-deck.glb",
     "plank-whole.glb",
     "plank-1-3.glb",
     "plank-1-6.glb"
    ],
    "setup": "Deck with a whole plank, 2 third pieces and about 6 sixth pieces."
   },
   "4.07.03": {
    "card": "The ladder rail is 1 7/8 planks long. It needs 1 fourth of a plank more to reach the deck. How long is it now?",
    "ans": "2 1/8 planks. 1/4 = 2/8, and 1 7/8 + 2/8 = 1 9/8 = 2 1/8",
    "ask": "When did the whole number change?",
    "files": [
     "treehouse-deck.glb",
     "plank-whole.glb",
     "plank-1-8.glb",
     "plank-1-4.glb"
    ],
    "setup": "Deck with 2 whole planks, about 10 eighth pieces and 1 fourth piece."
   },
   "4.07.04": {
    "card": "One side of the floor needs 2 2/3 planks and the other side needs 1 5/6 planks. How much wood is that in all?",
    "ans": "4 1/2 planks. 2/3 = 4/6. 2 + 1 = 3, and 4/6 + 5/6 = 9/6 = 1 3/6. 3 + 1 3/6 = 4 3/6 = 4 1/2",
    "ask": "Where did the fourth whole plank come from?",
    "files": [
     "treehouse-deck.glb",
     "plank-whole.glb",
     "plank-1-3.glb",
     "plank-1-6.glb",
     "plank-1-2.glb"
    ],
    "setup": "Deck with 4 whole planks, 2 third pieces, about 10 sixth pieces and 1 half piece."
   },
   "4.07.05": {
    "card": "The crew has 3 1/8 planks. The roof needs half a plank, but there is only 1 eighth sawn. What do they do, and how much is left?",
    "ans": "2 5/8 planks. 1/2 = 4/8. 3 1/8 = 2 9/8, and 2 9/8 − 4/8 = 2 5/8",
    "ask": "Why saw the plank into eighths and not fourths?",
    "files": [
     "sawhorse.glb",
     "treehouse-deck.glb",
     "plank-whole.glb",
     "plank-1-8.glb",
     "plank-1-2.glb"
    ],
    "setup": "3 whole planks (one on the sawhorse), 1 eighth piece, 8 more eighth pieces for the sawn plank, and 1 half piece."
   },
   "4.07.06": {
    "card": "There are 3 1/6 planks left. The door needs 1 2/3 planks. How much wood is left after the door?",
    "ans": "1 1/2 planks. 2/3 = 4/6. 3 1/6 = 2 7/6, and 2 7/6 − 1 4/6 = 1 3/6 = 1 1/2",
    "ask": "How could you tell before you started that you would need to saw a plank?",
    "files": [
     "sawhorse.glb",
     "treehouse-deck.glb",
     "plank-whole.glb",
     "plank-1-6.glb",
     "plank-1-3.glb"
    ],
    "setup": "3 whole planks (one on the sawhorse), 1 sixth piece, 6 more sixth pieces for the sawn plank, and 2 third pieces."
   }
  }
 },
 {
  "id": "castle-banquet",
  "title": "The Castle Banquet Hall",
  "feel": "Classical",
  "grades": [
   4
  ],
  "unit": "Unit 8: Multiplying a Fraction and a Whole Number",
  "lessons": "4.08.01, 4.08.02, 4.08.04, 4.08.05, 4.08.07",
  "what": "A walk-through castle hall: at each station students watch equal groups of fractions come together, or a fraction of a set get chosen, then say what they saw. Story, a station for each lesson with answers, and 5 animated stations.",
  "scene": "castle-banquet-scene.glb",
  "pieces": [
   {
    "name": "Station 1: Bread for the Knights (4.08.01)",
    "size": "240 × 70 cm table",
    "file": "station-1-bread.glb"
   },
   {
    "name": "Station 2: Pies for Four Tables (4.08.02)",
    "size": "260 × 80 cm table",
    "file": "station-2-pies.glb"
   },
   {
    "name": "Station 3: The Banners (4.08.04)",
    "size": "260 cm wall",
    "file": "station-3-banners.glb"
   },
   {
    "name": "Station 4: The Candles (4.08.05)",
    "size": "260 × 70 cm table",
    "file": "station-4-candles.glb"
   },
   {
    "name": "Station 5: Cider Goblets (4.08.07)",
    "size": "260 × 90 cm table",
    "file": "station-5-cider-goblets.glb"
   }
  ],
  "lessonOrders": {
   "4.08.01": {
    "card": "Each of the 4 knights gets 1/3 of a loaf. How much bread is that in all?",
    "ans": "4/3 loaves, which is 1 1/3. 4 × 1/3 = 4/3 = 1 1/3",
    "ask": "How many knights could get a third from 2 loaves?",
    "files": [
     "station-1-bread.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   },
   "4.08.02": {
    "card": "Each of 4 tables gets 3/5 of a pie. How much pie is that in all?",
    "ans": "12/5 pies, which is 2 2/5. 4 × 3/5 = 12/5 = 2 2/5",
    "ask": "Why does the denominator stay 5?",
    "files": [
     "station-2-pies.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   },
   "4.08.04": {
    "card": "16 banners hang on the wall. What fraction of them are blue?",
    "ans": "6/16 are blue, which is 3/8 in simplest form.",
    "ask": "What fraction are red? Do the two fractions make a whole?",
    "files": [
     "station-3-banners.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   },
   "4.08.05": {
    "card": "The steward lights 3/4 of the 20 candles. How many candles are lit?",
    "ans": "15 candles. 20 ÷ 4 = 5 in each group, and 3 × 5 = 15",
    "ask": "How many candles are still dark? What fraction is that?",
    "files": [
     "station-4-candles.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   },
   "4.08.07": {
    "card": "There are 32 goblets. The servants fill 5/8 of them with cider. How many are filled? How many are still empty?",
    "ans": "20 filled and 12 empty. 32 ÷ 8 = 4 in each column, 5 × 4 = 20, and 32 − 20 = 12",
    "ask": "How would a bar model show this?",
    "files": [
     "station-5-cider-goblets.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   }
  }
 },
 {
  "id": "bakery-kitchen",
  "title": "The Bakery Kitchen",
  "feel": "Modern",
  "grades": [
   4
  ],
  "unit": "Unit 8: Multiplying a Fraction and a Whole Number",
  "lessons": "4.08.01, 4.08.02, 4.08.04, 4.08.05, 4.08.07",
  "what": "A walk-through bakery kitchen: at each station students watch equal amounts get poured or a fraction of a tray get finished, then say what they saw. Story, a station for each lesson with answers, and 5 animated stations.",
  "scene": "bakery-kitchen-scene.glb",
  "pieces": [
   {
    "name": "Station 1: Sugar (4.08.01)",
    "size": "220 × 65 cm counter",
    "file": "station-1-sugar.glb"
   },
   {
    "name": "Station 2: Milk (4.08.02)",
    "size": "220 × 65 cm counter",
    "file": "station-2-milk.glb"
   },
   {
    "name": "Station 3: Cupcakes (4.08.04)",
    "size": "220 × 65 cm counter",
    "file": "station-3-cupcakes.glb"
   },
   {
    "name": "Station 4: Cookies (4.08.05)",
    "size": "220 × 65 cm counter",
    "file": "station-4-cookies.glb"
   },
   {
    "name": "Station 5: Muffins (4.08.07)",
    "size": "240 × 65 cm counter",
    "file": "station-5-muffins.glb"
   }
  ],
  "lessonOrders": {
   "4.08.01": {
    "card": "The baker pours 5 scoops of 1/4 cup of sugar. How much sugar is in the measuring cup?",
    "ans": "5/4 cups, which is 1 1/4 cups. 5 × 1/4 = 5/4 = 1 1/4",
    "ask": "How many scoops would make 2 cups?",
    "files": [
     "station-1-sugar.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   },
   "4.08.02": {
    "card": "Five glasses each hold 3/4 cup of milk. They all go into the jug. How much milk is in the jug?",
    "ans": "15/4 cups, which is 3 3/4 cups. 5 × 3/4 = 15/4 = 3 3/4",
    "ask": "Is the answer more or less than 5 cups? Why does that make sense?",
    "files": [
     "station-2-milk.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   },
   "4.08.04": {
    "card": "The tray has 15 cupcakes. What fraction of them get sprinkles?",
    "ans": "10/15 have sprinkles, which is 2/3. 2 of 3 equal rows.",
    "ask": "What fraction have no sprinkles?",
    "files": [
     "station-3-cupcakes.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   },
   "4.08.05": {
    "card": "The baker ices 3/5 of the 20 cookies. How many cookies get icing?",
    "ans": "12 cookies. 20 ÷ 5 = 4 in each row, and 3 × 4 = 12",
    "ask": "How many cookies are plain? What fraction is that?",
    "files": [
     "station-4-cookies.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   },
   "4.08.07": {
    "card": "The rack holds 36 muffins. By noon, 3/4 of them are sold. How many are sold? How many are left?",
    "ans": "27 sold and 9 left. 36 ÷ 4 = 9 in each row, 3 × 9 = 27, and 36 − 27 = 9",
    "ask": "How would a bar model show the muffins?",
    "files": [
     "station-5-muffins.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   }
  }
 },
 {
  "id": "mosaic-floor",
  "title": "The Mosaic Floor",
  "feel": "Classical",
  "grades": [
   5
  ],
  "unit": "Unit 10: Decimal Operations",
  "lessons": "5.10.01, 5.10.02, 5.10.03",
  "what": "Rome, in the days of the Colosseum. Marcus the mosaic maker builds floors from squares (1), strips (0.1) and tiles (0.01). Students put pieces together, break them apart and share them ten ways. Story, a job for each lesson with answers, and 5 pieces.",
  "scene": "mosaic-floor-scene.glb",
  "pieces": [
   {
    "name": "Mosaic square, 1 whole (10 × 10 tiles)",
    "size": "50 × 50 cm",
    "file": "mosaic-square-1.glb"
   },
   {
    "name": "Mosaic strip, 0.1 (10 tiles)",
    "size": "50 × 5 cm",
    "file": "mosaic-strip-0-1.glb"
   },
   {
    "name": "Mosaic tile, 0.01",
    "size": "5 × 5 cm",
    "file": "mosaic-tile-0-01.glb"
   },
   {
    "name": "Work table",
    "size": "160 × 80 × 75 cm",
    "file": "mosaic-work-table.glb"
   },
   {
    "name": "Wax tablet, Jobs",
    "size": "40 × 30 cm, stands up",
    "file": "mosaic-wax-tablet.glb"
   }
  ],
  "lessonOrders": {
   "5.10.01": {
    "card": "One crew lays 0.8 of a square. Another crew lays 0.57. How much floor is that in all?",
    "ans": "1.37 squares. 0.8 + 0.57 = 1.37 (trade 10 strips for 1 square)",
    "ask": "Why did you have to trade? How many strips were left after?",
    "files": [
     "mosaic-square-1.glb",
     "mosaic-strip-0-1.glb",
     "mosaic-tile-0-01.glb",
     "mosaic-work-table.glb",
     "mosaic-wax-tablet.glb"
    ],
    "setup": "Work table with about 2 squares, 15 strips and 10 tiles nearby."
   },
   "5.10.02": {
    "card": "Marcus has 1.2 squares of floor. He takes away 0.46 for a doorway. How much floor is left?",
    "ans": "0.74 of a square. 1.20 − 0.46 = 0.74 (break a strip, then the square)",
    "ask": "Why is 1.2 the same as 1.20?",
    "files": [
     "mosaic-square-1.glb",
     "mosaic-strip-0-1.glb",
     "mosaic-tile-0-01.glb",
     "mosaic-work-table.glb",
     "mosaic-wax-tablet.glb"
    ],
    "setup": "Work table with about 2 squares, 12 strips and 12 tiles nearby."
   },
   "5.10.03": {
    "card": "Marcus shares 4.3 squares of tiles equally among 10 rooms. How much does each room get? That is 4.3 × 0.1.",
    "ans": "0.43 of a square. 4.3 × 0.1 = 0.43 (every square becomes a strip, every strip a tile)",
    "ask": "Is 0.43 more or less than 4.3? Why does that make sense?",
    "files": [
     "mosaic-square-1.glb",
     "mosaic-strip-0-1.glb",
     "mosaic-tile-0-01.glb",
     "mosaic-work-table.glb",
     "mosaic-wax-tablet.glb"
    ],
    "setup": "Work table with 7 squares, about 10 strips and 10 tiles nearby."
   }
  }
 },
 {
  "id": "chocolate-shop",
  "title": "The Chocolate Shop",
  "feel": "Modern",
  "grades": [
   5
  ],
  "unit": "Unit 10: Decimal Operations",
  "lessons": "5.10.01, 5.10.02, 5.10.03",
  "what": "A chocolate shop where every bar snaps into 10 rows of 10 squares: bar 1, row 0.1, square 0.01. Students put orders together, break bars apart and share bars ten ways. Story, a job for each lesson with answers, and 5 pieces.",
  "scene": "chocolate-shop-scene.glb",
  "pieces": [
   {
    "name": "Chocolate bar, 1 whole (10 × 10 squares)",
    "size": "40 × 40 cm",
    "file": "chocolate-bar-1.glb"
   },
   {
    "name": "Chocolate row, 0.1 (10 squares)",
    "size": "40 × 4 cm",
    "file": "chocolate-row-0-1.glb"
   },
   {
    "name": "Chocolate square, 0.01",
    "size": "4 × 4 cm",
    "file": "chocolate-square-0-01.glb"
   },
   {
    "name": "Gift box (holds one bar)",
    "size": "46 × 46 cm",
    "file": "chocolate-gift-box.glb"
   },
   {
    "name": "Shop counter",
    "size": "170 × 65 × 92 cm",
    "file": "chocolate-counter.glb"
   }
  ],
  "lessonOrders": {
   "5.10.01": {
    "card": "A customer buys 0.35 of a bar, then comes back for 0.9 of a bar more. How much chocolate is that?",
    "ans": "1.25 bars. 0.35 + 0.9 = 1.25 (trade 10 rows for a bar)",
    "ask": "Why did 0.9 go with the rows and not the squares?",
    "files": [
     "chocolate-bar-1.glb",
     "chocolate-row-0-1.glb",
     "chocolate-square-0-01.glb",
     "chocolate-gift-box.glb",
     "chocolate-counter.glb"
    ],
    "setup": "Counter with the gift box, about 15 rows and 10 squares."
   },
   "5.10.02": {
    "card": "The shop has 2 whole bars. A customer buys 0.65 of a bar. How much is left?",
    "ans": "1.35 bars. 2.00 − 0.65 = 1.35 (break a bar, then a row)",
    "ask": "Why did you need to break two times?",
    "files": [
     "chocolate-bar-1.glb",
     "chocolate-row-0-1.glb",
     "chocolate-square-0-01.glb",
     "chocolate-gift-box.glb",
     "chocolate-counter.glb"
    ],
    "setup": "Counter with 2 whole bars, about 10 rows and 10 squares to break into."
   },
   "5.10.03": {
    "card": "Ms. Park shares 3.6 bars equally among 10 classes. How much does each class get? That is 3.6 × 0.1.",
    "ans": "0.36 of a bar. 3.6 × 0.1 = 0.36",
    "ask": "Each class gets less than 1 bar. Why does that make sense?",
    "files": [
     "chocolate-bar-1.glb",
     "chocolate-row-0-1.glb",
     "chocolate-square-0-01.glb",
     "chocolate-gift-box.glb",
     "chocolate-counter.glb"
    ],
    "setup": "Counter with 6 whole bars, about 10 rows and 10 squares."
   }
  }
 },
 {
  "id": "kite-festival",
  "title": "The Kite Festival",
  "feel": "Modern",
  "grades": [
   5
  ],
  "unit": "Unit 11: Geometry",
  "lessons": "5.11.03, 5.11.04, 5.11.05, 5.11.06, 5.11.07",
  "what": "Students get kites ready at a festival: they name triangle sails by sides and corners, join two sails into a four-sided kite and fit corners together to see 180° and 360°. Story, a job for each lesson with answers, and 7 pieces.",
  "scene": "kite-festival-scene.glb",
  "pieces": [
   {
    "name": "Blue sail: right isosceles triangle (90°, 45°, 45°)",
    "size": "45 cm sides",
    "file": "kite-right-isosceles.glb"
   },
   {
    "name": "Yellow sail: equilateral triangle (60° each)",
    "size": "45 cm sides",
    "file": "kite-equilateral.glb"
   },
   {
    "name": "Green sail: obtuse scalene triangle (30°, 40°, 110°)",
    "size": "60 cm long",
    "file": "kite-obtuse-scalene.glb"
   },
   {
    "name": "Pink sail: right scalene triangle (90°, 60°, 30°)",
    "size": "45 × 26 cm",
    "file": "kite-right-scalene.glb"
   },
   {
    "name": "Orange patch sail, four-sided (about 79°, 77°, 92°, 113°)",
    "size": "55 × 38 cm",
    "file": "kite-patch-four-sided.glb"
   },
   {
    "name": "Square corner (checks right angles)",
    "size": "40 × 30 cm",
    "file": "kite-square-corner.glb"
   },
   {
    "name": "Picnic blanket",
    "size": "180 × 180 cm",
    "file": "kite-picnic-blanket.glb"
   }
  ],
  "lessonOrders": {
   "5.11.03": {
    "card": "The judges want every triangle sail named before the kites go up. Hold sails edge to edge to check for equal sides, and use the square corner on each corner. Give each triangle sail two names.",
    "ans": "Blue: right and isosceles. Yellow: equilateral and acute. Green: obtuse and scalene. Pink: right and scalene.",
    "ask": "Why isn't one name enough for a triangle?",
    "files": [
     "kite-picnic-blanket.glb",
     "kite-right-isosceles.glb",
     "kite-equilateral.glb",
     "kite-obtuse-scalene.glb",
     "kite-right-scalene.glb",
     "kite-square-corner.glb"
    ],
    "setup": "The blanket with one of each triangle sail and the square corner."
   },
   "5.11.04": {
    "card": "Before launch, set 3 green sails on the blanket so a different corner of each one meets at the same point, side by side, with no gaps. What do the three corners make?",
    "ans": "A straight line, 180°. The green sail's corners are 30°, 40° and 110°, and 30 + 40 + 110 = 180",
    "ask": "Would this work with the pink sail too? Try it.",
    "files": [
     "kite-picnic-blanket.glb",
     "kite-obtuse-scalene.glb"
    ],
    "setup": "The blanket and 3 green sails."
   },
   "5.11.05": {
    "card": "The club sews matching sails together to make four-sided kites. Make one kite from 2 blue sails, one from 2 yellow, one from 2 pink, and one from 3 yellow sails in a row. Name each kite.",
    "ans": "2 blue: a square. 2 yellow: a rhombus. 2 pink: a rectangle. 3 yellow: a trapezoid.",
    "ask": "The square is also a rectangle and a rhombus. Why?",
    "files": [
     "kite-picnic-blanket.glb",
     "kite-right-isosceles.glb",
     "kite-equilateral.glb",
     "kite-right-scalene.glb",
     "kite-square-corner.glb"
    ],
    "setup": "The blanket with 2 blue, 5 yellow and 2 pink sails, and the square corner."
   },
   "5.11.06": {
    "card": "Mr. Bell stakes the orange patch kites down in the grass. Set 4 orange sails so a different corner of each one touches the same point. Is there a gap?",
    "ans": "No gap. The four corners go all the way around: 360°. They are about 79°, 77°, 92° and 113°, and together that is 360.",
    "ask": "What would the four corners of a square kite make?",
    "files": [
     "kite-picnic-blanket.glb",
     "kite-patch-four-sided.glb"
    ],
    "setup": "The blanket and 4 orange sails."
   },
   "5.11.07": {
    "card": "Make a new kite: lay 2 green sails together along their longest edge, one flipped over. The kite's four corners are made from the six triangle corners. What do the kite's corners add up to?",
    "ans": "360°. Each green sail is 180°, and 180 + 180 = 360. The kite's corners are 60° (30 + 30), 110°, 80° (40 + 40) and 110°.",
    "ask": "Where is the diagonal on your kite?",
    "files": [
     "kite-picnic-blanket.glb",
     "kite-obtuse-scalene.glb"
    ],
    "setup": "The blanket and 2 green sails."
   }
  }
 },
 {
  "id": "olympia-museum",
  "title": "The Olympia Stadium Museum",
  "feel": "Classical",
  "grades": [
   5
  ],
  "unit": "Unit 12: Data and Graphs",
  "lessons": "5.12.01, 5.12.02, 5.12.03, 5.12.04, 5.12.05",
  "what": "A walk-through museum: at each station students watch data take shape (an average leveling out, a line plot stacking up, points on a grid, a straight-line graph), then explain what they saw. Story, a station for each lesson with answers, and 5 animated stations.",
  "scene": "olympia-museum-scene.glb",
  "pieces": [
   {
    "name": "Station 1: The Water Jars (5.12.01)",
    "size": "250 × 50 cm bench",
    "file": "station-1-water-jars.glb"
   },
   {
    "name": "Station 2: The Coin Stacks (5.12.02)",
    "size": "220 × 60 cm table",
    "file": "station-2-coin-stacks.glb"
   },
   {
    "name": "Station 3: The Long Jump (5.12.03)",
    "size": "260 × 90 cm sand pit",
    "file": "station-3-long-jump.glb"
   },
   {
    "name": "Station 4: The Floor Grid (5.12.04)",
    "size": "8 × 8 floor grid",
    "file": "station-4-floor-grid.glb"
   },
   {
    "name": "Station 5: The Water Clock (5.12.05)",
    "size": "water clock and wall graph",
    "file": "station-5-water-clock.glb"
   }
  ],
  "lessonOrders": {
   "5.12.01": {
    "card": "Five athletes' jars held 6, 9, 4, 8 and 3 liters. When the water is shared equally, how much is in each jar?",
    "ans": "6 L in each jar. 6 + 9 + 4 + 8 + 3 = 30, and 30 ÷ 5 = 6",
    "ask": "Did any water get added or taken away?",
    "files": [
     "station-1-water-jars.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   },
   "5.12.02": {
    "card": "Four stacks of coins have an average of 7 coins. Three stacks have 8, 5 and 9. How many coins are in the fourth stack?",
    "ans": "6 coins. 7 × 4 = 28 in all, 8 + 5 + 9 = 22, and 28 − 22 = 6",
    "ask": "Why is the fourth stack below the cord?",
    "files": [
     "station-2-coin-stacks.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   },
   "5.12.03": {
    "card": "Seven long jumps land in the sand. Each one puts a pebble on the line plot. How many jumps were there? Which distance came up most? What is the range?",
    "ans": "7 jumps. The mode is 6 1/2 m (3 pebbles). The range is 7 − 6 1/4 = 3/4 m.",
    "ask": "What does the empty spot at 6 m tell you?",
    "files": [
     "station-3-long-jump.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   },
   "5.12.04": {
    "card": "Torches rise at three points on the floor grid. What is each point's address? How far apart are the two torches in the top row?",
    "ans": "(2, 6), (6, 2) and (6, 6). (2, 6) and (6, 2) use the same numbers but are different points. The rope is 6 − 2 = 4 units long.",
    "ask": "Why are (2, 6) and (6, 2) in different places?",
    "files": [
     "station-4-floor-grid.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   },
   "5.12.05": {
    "card": "The water clock fills the lower jar at a steady rate. Points appear on the graph each minute. How much water is in the jar after 5 minutes?",
    "ans": "4 L each minute, so 20 L after 5 minutes. The gold point is (5, 20).",
    "ask": "How much water after 6 minutes? Where is that on the line?",
    "files": [
     "station-5-water-clock.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   }
  }
 },
 {
  "id": "weather-station",
  "title": "The Weather Station",
  "feel": "Modern",
  "grades": [
   5
  ],
  "unit": "Unit 12: Data and Graphs",
  "lessons": "5.12.01, 5.12.02, 5.12.03, 5.12.04, 5.12.05",
  "what": "A walk-through weather station: at each station students watch weather data take shape (an average leveling out, a line plot stacking up, points on a grid, a straight-line graph), then explain what they saw. Story, a station for each lesson with answers, and 5 animated stations.",
  "scene": "weather-station-scene.glb",
  "pieces": [
   {
    "name": "Station 1: Rain Gauges (5.12.01)",
    "size": "240 × 50 cm bench",
    "file": "station-1-rain-gauges.glb"
   },
   {
    "name": "Station 2: The Missing Day (5.12.02)",
    "size": "200 × 50 cm bench",
    "file": "station-2-missing-day.glb"
   },
   {
    "name": "Station 3: Rain Line Plot (5.12.03)",
    "size": "210 cm board",
    "file": "station-3-rain-line-plot.glb"
   },
   {
    "name": "Station 4: Balloon Launch (5.12.04)",
    "size": "8 × 8 floor grid",
    "file": "station-4-balloon-launch.glb"
   },
   {
    "name": "Station 5: The Rain Tank (5.12.05)",
    "size": "tank and wall graph",
    "file": "station-5-rain-tank.glb"
   }
  ],
  "lessonOrders": {
   "5.12.01": {
    "card": "The gauges caught 2, 5, 3, 6 and 4 cm of rain on Monday to Friday. If the rain were shared equally, how much would each day get?",
    "ans": "4 cm a day. 2 + 5 + 3 + 6 + 4 = 20, and 20 ÷ 5 = 4",
    "ask": "Which days were above the average?",
    "files": [
     "station-1-rain-gauges.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   },
   "5.12.02": {
    "card": "The average rain for 4 days was 6 cm. Monday to Wednesday had 8, 4 and 7 cm. How much rain fell on Thursday?",
    "ans": "5 cm. 6 × 4 = 24 in all, 8 + 4 + 7 = 19, and 24 − 19 = 5",
    "ask": "Why is Thursday below the line but the average is still 6?",
    "files": [
     "station-2-missing-day.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   },
   "5.12.03": {
    "card": "Raindrops show how much rain fell each day for 8 days. How many days had 1/2 inch? What is the range?",
    "ans": "4 days had 1/2 inch, the mode. 8 days in all. The range is 1 − 1/4 = 3/4 inch.",
    "ask": "How much rain fell in all 8 days?",
    "files": [
     "station-3-rain-line-plot.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   },
   "5.12.04": {
    "card": "Three weather balloons launch from the grid. What is each one's address? How far apart are the red and yellow balloons?",
    "ans": "(4, 1), (1, 4) and (4, 5). (4, 1) and (1, 4) are different points. The tape is 5 − 1 = 4 units long.",
    "ask": "Why does the order of the numbers matter?",
    "files": [
     "station-4-balloon-launch.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   },
   "5.12.05": {
    "card": "The rain tank fills at a steady rate. Points appear on the graph each hour. How much water is in the tank after 6 hours?",
    "ans": "5 L each hour, so 30 L after 6 hours. The gold point is (6, 30).",
    "ask": "How long until the tank holds 20 L?",
    "files": [
     "station-5-rain-tank.glb"
    ],
    "setup": "Upload the station file and place it in the room. It plays for about 7 seconds, then holds on the final scene."
   }
  }
 }
];

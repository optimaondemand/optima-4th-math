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
 }
];

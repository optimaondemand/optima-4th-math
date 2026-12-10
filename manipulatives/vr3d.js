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
  "id": "pythagoras-workshop",
  "title": "Pythagoras' Workshop",
  "feel": "Classical",
  "grades": [
   3
  ],
  "unit": "Chapter 9: Fractions",
  "lessons": "3.09.02, 3.09.03, 3.09.04",
  "what": "Ancient Greece, from the Chapter 9 storybook. Students set a bridge on a monochord whose string is a 0-to-1 number line, and walk a floor line past 1. Story, history notes, a job for each lesson, and 37 pieces.",
  "scene": "pythagoras-workshop-scene.glb",
  "pieces": [
   {
    "name": "Monochord (string = 1 whole, 0 and 1 posts)",
    "size": "112 × 14 × 16 cm; string 100 cm",
    "file": "monochord.glb"
   },
   {
    "name": "Bridge (sits on the box; its red tab points to the strip)",
    "size": "3 × 19 × 15 cm",
    "file": "monochord-bridge.glb"
   },
   {
    "name": "Tick strip, halves",
    "size": "102 × 3 cm, violet",
    "file": "tickstrip-halves.glb"
   },
   {
    "name": "Tick strip, thirds",
    "size": "102 × 3 cm, orange-brown",
    "file": "tickstrip-thirds.glb"
   },
   {
    "name": "Tick strip, fourths",
    "size": "102 × 3 cm, gold",
    "file": "tickstrip-fourths.glb"
   },
   {
    "name": "Tick strip, sixths",
    "size": "102 × 3 cm, blue",
    "file": "tickstrip-sixths.glb"
   },
   {
    "name": "Tick strip, eighths",
    "size": "102 × 3 cm, magenta",
    "file": "tickstrip-eighths.glb"
   },
   {
    "name": "Fraction tag, 1/2",
    "size": "14 × 20 cm, stands up",
    "file": "tag-1-2.glb"
   },
   {
    "name": "Fraction tag, 2/2",
    "size": "14 × 20 cm, stands up",
    "file": "tag-2-2.glb"
   },
   {
    "name": "Fraction tag, 1/3",
    "size": "14 × 20 cm, stands up",
    "file": "tag-1-3.glb"
   },
   {
    "name": "Fraction tag, 2/3",
    "size": "14 × 20 cm, stands up",
    "file": "tag-2-3.glb"
   },
   {
    "name": "Fraction tag, 3/3",
    "size": "14 × 20 cm, stands up",
    "file": "tag-3-3.glb"
   },
   {
    "name": "Fraction tag, 1/4",
    "size": "14 × 20 cm, stands up",
    "file": "tag-1-4.glb"
   },
   {
    "name": "Fraction tag, 2/4",
    "size": "14 × 20 cm, stands up",
    "file": "tag-2-4.glb"
   },
   {
    "name": "Fraction tag, 3/4",
    "size": "14 × 20 cm, stands up",
    "file": "tag-3-4.glb"
   },
   {
    "name": "Fraction tag, 4/4",
    "size": "14 × 20 cm, stands up",
    "file": "tag-4-4.glb"
   },
   {
    "name": "Fraction tag, 5/4",
    "size": "14 × 20 cm, stands up",
    "file": "tag-5-4.glb"
   },
   {
    "name": "Fraction tag, 6/4",
    "size": "14 × 20 cm, stands up",
    "file": "tag-6-4.glb"
   },
   {
    "name": "Fraction tag, 7/4",
    "size": "14 × 20 cm, stands up",
    "file": "tag-7-4.glb"
   },
   {
    "name": "Fraction tag, 8/4",
    "size": "14 × 20 cm, stands up",
    "file": "tag-8-4.glb"
   },
   {
    "name": "Fraction tag, 1/6",
    "size": "14 × 20 cm, stands up",
    "file": "tag-1-6.glb"
   },
   {
    "name": "Fraction tag, 2/6",
    "size": "14 × 20 cm, stands up",
    "file": "tag-2-6.glb"
   },
   {
    "name": "Fraction tag, 3/6",
    "size": "14 × 20 cm, stands up",
    "file": "tag-3-6.glb"
   },
   {
    "name": "Fraction tag, 4/6",
    "size": "14 × 20 cm, stands up",
    "file": "tag-4-6.glb"
   },
   {
    "name": "Fraction tag, 5/6",
    "size": "14 × 20 cm, stands up",
    "file": "tag-5-6.glb"
   },
   {
    "name": "Fraction tag, 6/6",
    "size": "14 × 20 cm, stands up",
    "file": "tag-6-6.glb"
   },
   {
    "name": "Fraction tag, 1/8",
    "size": "14 × 20 cm, stands up",
    "file": "tag-1-8.glb"
   },
   {
    "name": "Fraction tag, 2/8",
    "size": "14 × 20 cm, stands up",
    "file": "tag-2-8.glb"
   },
   {
    "name": "Fraction tag, 3/8",
    "size": "14 × 20 cm, stands up",
    "file": "tag-3-8.glb"
   },
   {
    "name": "Fraction tag, 4/8",
    "size": "14 × 20 cm, stands up",
    "file": "tag-4-8.glb"
   },
   {
    "name": "Fraction tag, 5/8",
    "size": "14 × 20 cm, stands up",
    "file": "tag-5-8.glb"
   },
   {
    "name": "Fraction tag, 6/8",
    "size": "14 × 20 cm, stands up",
    "file": "tag-6-8.glb"
   },
   {
    "name": "Fraction tag, 7/8",
    "size": "14 × 20 cm, stands up",
    "file": "tag-7-8.glb"
   },
   {
    "name": "Fraction tag, 8/8",
    "size": "14 × 20 cm, stands up",
    "file": "tag-8-8.glb"
   },
   {
    "name": "Floor number line, 0 to 2, in fourths",
    "size": "224 × 36 cm; 0 to 2 is 200 cm",
    "file": "floornumberline-0-to-2.glb"
   },
   {
    "name": "Marble table",
    "size": "130 × 60 × 75 cm",
    "file": "workshop-marble-table.glb"
   },
   {
    "name": "Pythagoras' slate on an easel",
    "size": "60 × 104 cm",
    "file": "workshop-slate.glb"
   }
  ],
  "lessonOrders": {
   "3.09.02": {
    "card": "Pythagoras wants the string cut into thirds. Lay the thirds strip along the front of the monochord, set the bridge on 1 third, and stand the 1 third tag beside it. Then walk the floor line to 5 fourths.",
    "ans": "1/3 is the first mark after 0 on the thirds strip (1 jump of 3). 5/4 is one fourth past 1.",
    "ask": "Is 1/3 closer to 0 or to 1? How do you know?",
    "files": [
     "monochord.glb",
     "monochord-bridge.glb",
     "tickstrip-thirds.glb",
     "tickstrip-sixths.glb",
     "tag-1-3.glb",
     "tag-6-6.glb",
     "floornumberline-0-to-2.glb",
     "tag-5-4.glb"
    ],
    "setup": "Put the monochord on a table with the thirds strip along its front edge, 0 under the 0 post. Lay the floor line nearby."
   },
   "3.09.03": {
    "card": "Put an eighths strip on both monochords. Set one bridge on 4 eighths and the other on 6 eighths. Which part of the string, from 0 to the bridge, is longer?",
    "ans": "6/8 is longer. 6/8 > 4/8",
    "ask": "When both strips are eighths, what is the only thing you need to look at?",
    "files": [
     "monochord.glb",
     "monochord-bridge.glb",
     "tickstrip-eighths.glb",
     "tag-4-8.glb",
     "tag-6-8.glb"
    ],
    "setup": "You need 2 monochords, 2 bridges and 2 eighths strips. Set the monochords side by side with the 0 posts lined up."
   },
   "3.09.04": {
    "card": "Put the sixths strip on one monochord and the eighths strip on the other. Set one bridge on 1 sixth and the other on 1 eighth. Which is longer?",
    "ans": "1/6 is longer. 1/6 > 1/8",
    "ask": "Why does cutting the string into more parts make each part smaller?",
    "files": [
     "monochord.glb",
     "monochord-bridge.glb",
     "tickstrip-sixths.glb",
     "tickstrip-eighths.glb",
     "tag-1-6.glb",
     "tag-1-8.glb"
    ],
    "setup": "You need 2 monochords and 2 bridges. Sixths strip on one monochord, eighths strip on the other, 0 posts lined up."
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
  "what": "Coach Rivera's Field Day. Each running lane is a number line from the start (0) to the finish (1). Students place cones and flags at fractions, compare two lanes, and walk an extra lap past 1. Story, a job for each lesson, and 36 pieces.",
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
   },
   {
    "name": "Flag, 1/2",
    "size": "47 cm tall, stands up",
    "file": "flag-1-2.glb"
   },
   {
    "name": "Flag, 2/2",
    "size": "47 cm tall, stands up",
    "file": "flag-2-2.glb"
   },
   {
    "name": "Flag, 1/3",
    "size": "47 cm tall, stands up",
    "file": "flag-1-3.glb"
   },
   {
    "name": "Flag, 2/3",
    "size": "47 cm tall, stands up",
    "file": "flag-2-3.glb"
   },
   {
    "name": "Flag, 3/3",
    "size": "47 cm tall, stands up",
    "file": "flag-3-3.glb"
   },
   {
    "name": "Flag, 1/4",
    "size": "47 cm tall, stands up",
    "file": "flag-1-4.glb"
   },
   {
    "name": "Flag, 2/4",
    "size": "47 cm tall, stands up",
    "file": "flag-2-4.glb"
   },
   {
    "name": "Flag, 3/4",
    "size": "47 cm tall, stands up",
    "file": "flag-3-4.glb"
   },
   {
    "name": "Flag, 4/4",
    "size": "47 cm tall, stands up",
    "file": "flag-4-4.glb"
   },
   {
    "name": "Flag, 5/4",
    "size": "47 cm tall, stands up",
    "file": "flag-5-4.glb"
   },
   {
    "name": "Flag, 6/4",
    "size": "47 cm tall, stands up",
    "file": "flag-6-4.glb"
   },
   {
    "name": "Flag, 7/4",
    "size": "47 cm tall, stands up",
    "file": "flag-7-4.glb"
   },
   {
    "name": "Flag, 8/4",
    "size": "47 cm tall, stands up",
    "file": "flag-8-4.glb"
   },
   {
    "name": "Flag, 1/6",
    "size": "47 cm tall, stands up",
    "file": "flag-1-6.glb"
   },
   {
    "name": "Flag, 2/6",
    "size": "47 cm tall, stands up",
    "file": "flag-2-6.glb"
   },
   {
    "name": "Flag, 3/6",
    "size": "47 cm tall, stands up",
    "file": "flag-3-6.glb"
   },
   {
    "name": "Flag, 4/6",
    "size": "47 cm tall, stands up",
    "file": "flag-4-6.glb"
   },
   {
    "name": "Flag, 5/6",
    "size": "47 cm tall, stands up",
    "file": "flag-5-6.glb"
   },
   {
    "name": "Flag, 6/6",
    "size": "47 cm tall, stands up",
    "file": "flag-6-6.glb"
   },
   {
    "name": "Flag, 1/8",
    "size": "47 cm tall, stands up",
    "file": "flag-1-8.glb"
   },
   {
    "name": "Flag, 2/8",
    "size": "47 cm tall, stands up",
    "file": "flag-2-8.glb"
   },
   {
    "name": "Flag, 3/8",
    "size": "47 cm tall, stands up",
    "file": "flag-3-8.glb"
   },
   {
    "name": "Flag, 4/8",
    "size": "47 cm tall, stands up",
    "file": "flag-4-8.glb"
   },
   {
    "name": "Flag, 5/8",
    "size": "47 cm tall, stands up",
    "file": "flag-5-8.glb"
   },
   {
    "name": "Flag, 6/8",
    "size": "47 cm tall, stands up",
    "file": "flag-6-8.glb"
   },
   {
    "name": "Flag, 7/8",
    "size": "47 cm tall, stands up",
    "file": "flag-7-8.glb"
   },
   {
    "name": "Flag, 8/8",
    "size": "47 cm tall, stands up",
    "file": "flag-8-8.glb"
   },
   {
    "name": "Coach's whiteboard",
    "size": "94 × 132 cm",
    "file": "coach-whiteboard.glb"
   }
  ],
  "lessonOrders": {
   "3.09.02": {
    "card": "Coach needs a water station 1 sixth of the way down the lane. Lay the sixths strip beside the lane, put a cone on 1 sixth, and stand the 1 sixth flag next to it. Then put a flag at 7 fourths on the extra-lap lane.",
    "ans": "1/6 is the first mark after the start on the sixths strip (1 jump of 6). 7/4 is 3 fourths past 1.",
    "ask": "Is 1/6 closer to the start or the finish? How do you know?",
    "files": [
     "lane-0-to-1.glb",
     "lanestrip-sixths.glb",
     "lanestrip-eighths.glb",
     "cone.glb",
     "flag-1-6.glb",
     "flag-8-8.glb",
     "lane-0-to-2-extra-lap.glb",
     "flag-7-4.glb"
    ],
    "setup": "Lay the lane on the floor with the sixths strip beside it. Put the extra-lap lane next to it."
   },
   "3.09.03": {
    "card": "Two runners stop to tie their shoes. One stops at 3 sixths, the other at 1 sixth. Mark each spot with a cone. Who ran farther?",
    "ans": "The runner at 3 sixths. 3/6 > 1/6",
    "ask": "When both strips are sixths, what is the only thing you need to look at?",
    "files": [
     "lane-0-to-1.glb",
     "lanestrip-sixths.glb",
     "cone.glb",
     "flag-1-6.glb",
     "flag-3-6.glb"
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
     "cone.glb",
     "flag-1-3.glb",
     "flag-1-6.glb"
    ],
    "setup": "You need 2 lanes side by side, starts lined up: thirds strip by lane A, sixths strip by lane B. You need 2 cones."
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
    "card": "The basket has 12 fifths of a loaf in it. How many whole loaves can you put back together? What is left?",
    "ans": "2 whole loaves and 2 fifths. 12/5 = 2 2/5",
    "ask": "How did you know when a loaf was whole again?",
    "files": [
     "bakery-low-table.glb",
     "bakery-reed-basket.glb",
     "loaf-whole.glb",
     "loaf-1-5.glb"
    ],
    "setup": "12 fifth slices in the basket and one whole loaf to compare."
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
  },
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
    "name": "Papyrus scroll, \"Sharing loaves\"",
    "size": "48 × 31 cm",
    "file": "bakery-papyrus-scroll.glb"
   },
   {
    "name": "Low wooden table",
    "size": "84 × 52 × 30 cm",
    "file": "bakery-low-table.glb"
   }
  ]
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
    "card": "At closing time there are 15 eighths of pie on the counter. Fill the tins. How many whole pies? How many slices are left?",
    "ans": "1 whole pie and 7 eighths. 15/8 = 1 7/8",
    "ask": "How did you know when a tin was full?",
    "files": [
     "shop-counter.glb",
     "shop-pie-tin.glb",
     "pie-whole.glb",
     "pie-1-8.glb"
    ],
    "setup": "15 eighth slices on the counter and 2 empty tins."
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
  },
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
    "name": "\"Today's Orders\" chalkboard",
    "size": "56 × 104 cm",
    "file": "shop-chalkboard.glb"
   }
  ]
 },
 {
  "id": "tally-yard",
  "title": "Vespasian's Tally Yard",
  "feel": "Classical",
  "grades": [
   5
  ],
  "unit": "Unit 10: Decimals",
  "what": "Rome, about 1,950 years ago, from the Unit 10 Master Builders Colosseum. Students add and subtract on a marble counting board with tally stones, move stones to multiply by 0.1 and 0.01, and lay mosaic tiles to multiply decimals. Story, history notes, a job for each lesson, and 11 pieces.",
  "scene": "tally-yard-scene.glb",
  "pieces": [
   {
    "name": "Counting board (Tens to Thousandths, with a point marker)",
    "size": "158 × 64 cm",
    "file": "countingboard.glb"
   },
   {
    "name": "Tally stone, 10",
    "size": "9 cm across",
    "file": "tallystone-10.glb"
   },
   {
    "name": "Tally stone, 1",
    "size": "9 cm across",
    "file": "tallystone-1.glb"
   },
   {
    "name": "Tally stone, 0.1",
    "size": "9 cm across",
    "file": "tallystone-0-1.glb"
   },
   {
    "name": "Tally stone, 0.01",
    "size": "9 cm across",
    "file": "tallystone-0-01.glb"
   },
   {
    "name": "Tally stone, 0.001",
    "size": "9 cm across",
    "file": "tallystone-0-001.glb"
   },
   {
    "name": "Mosaic panel, 1 square meter (10 × 10)",
    "size": "104 × 104 cm; the grid is 100 × 100",
    "file": "mosaicpanel-1-square-meter.glb"
   },
   {
    "name": "Mosaic tile, 0.01 square meter",
    "size": "10 × 10 cm",
    "file": "mosaictile-hundredth.glb"
   },
   {
    "name": "Mosaic strip of ten tiles, 0.1 square meter",
    "size": "100 × 10 cm",
    "file": "mosaicstrip-tenth.glb"
   },
   {
    "name": "Vespasian's wax tablet on a stand",
    "size": "56 × 112 cm",
    "file": "yard-wax-tablet.glb"
   },
   {
    "name": "Stone work table",
    "size": "170 × 80 × 70 cm",
    "file": "yard-stone-table.glb"
   }
  ],
  "lessonOrders": {
   "5.10.01": {
    "card": "Two carts of sand arrive: 1.346 measures and 0.785 measures. Put both loads on the board and give Vespasian one number.",
    "ans": "2.131 measures, with three trades (thousandths, hundredths, tenths).",
    "ask": "Why did you need three trades? Could you have predicted that?",
    "files": [
     "countingboard.glb",
     "tallystone-1.glb",
     "tallystone-0-1.glb",
     "tallystone-0-01.glb",
     "tallystone-0-001.glb",
     "yard-wax-tablet.glb"
    ],
    "setup": "Counting board on the table with a pile of about 10 stones of each color."
   },
   "5.10.02": {
    "card": "The yard had 3.2 measures of lime. The mortar crew used 1.465 measures. How much lime is left?",
    "ans": "1.735 measures. 3.200 − 1.465 = 1.735",
    "ask": "Why is it helpful to think of 3.2 as 3.200 here?",
    "files": [
     "countingboard.glb",
     "tallystone-1.glb",
     "tallystone-0-1.glb",
     "tallystone-0-01.glb",
     "tallystone-0-001.glb",
     "yard-wax-tablet.glb"
    ],
    "setup": "Counting board on the table with a pile of about 10 stones of each color."
   },
   "5.10.03": {
    "card": "Vespasian has 26 measures of sand. One section needs 0.1 of it, another needs 0.01 of it. How much for each?",
    "ans": "26 × 0.1 = 2.6 and 26 × 0.01 = 0.26 (every stone moves one or two columns right).",
    "ask": "Is the answer bigger or smaller than 26? Why does that make sense?",
    "files": [
     "countingboard.glb",
     "tallystone-10.glb",
     "tallystone-1.glb",
     "tallystone-0-1.glb",
     "tallystone-0-01.glb",
     "yard-wax-tablet.glb"
    ],
    "setup": "Counting board with 2 tens stones and 6 ones stones, plus spare tenths and hundredths stones."
   },
   "5.10.04": {
    "card": "The emperor's box needs a mosaic panel 0.7 m long and 0.6 m wide. How much of a square meter of tiles is that?",
    "ans": "0.42 square meters: 42 tiles of 0.01. 0.7 × 0.6 = 0.42",
    "ask": "With two panels side by side, what is 1.3 × 0.4?",
    "files": [
     "mosaicpanel-1-square-meter.glb",
     "mosaicstrip-tenth.glb",
     "mosaictile-hundredth.glb",
     "yard-wax-tablet.glb"
    ],
    "setup": "Mosaic panel on the floor, about 10 tenth strips and 50 hundredth tiles."
   }
  },
  "lessons": "5.10.01, 5.10.02, 5.10.03, 5.10.04"
 },
 {
  "id": "science-lab",
  "title": "The Science Lab",
  "feel": "Modern",
  "grades": [
   5
  ],
  "unit": "Unit 10: Decimals",
  "what": "A school science lab before Science Night. Students measure liquids in a place-value rack from 10 L down to 0.001 L, swap containers to multiply by 0.1 and 0.01, and cross colored filters on a light table to multiply decimals. Story, a job for each lesson, and 11 pieces.",
  "scene": "science-lab-scene.glb",
  "pieces": [
   {
    "name": "Liquid rack, Liters (Tens to Thousandths, with a point marker)",
    "size": "158 × 44 cm",
    "file": "liquidrack.glb"
   },
   {
    "name": "Jug, 10 L",
    "size": "23 × 33 cm",
    "file": "jug-10-l.glb"
   },
   {
    "name": "Bottle, 1 L",
    "size": "12 × 25 cm",
    "file": "bottle-1-l.glb"
   },
   {
    "name": "Beaker, 0.1 L",
    "size": "10 × 12 cm",
    "file": "beaker-0-1-l.glb"
   },
   {
    "name": "Test tube in a holder, 0.01 L",
    "size": "5 × 18 cm",
    "file": "testtube-0-01-l.glb"
   },
   {
    "name": "Vial in a holder, 0.001 L",
    "size": "3 × 7 cm",
    "file": "vial-0-001-l.glb"
   },
   {
    "name": "Light table, 1 square meter (10 × 10)",
    "size": "108 × 108 cm; the grid is 100 × 100",
    "file": "lighttable-1-square-meter.glb"
   },
   {
    "name": "Filter strip, blue, 0.1 square meter",
    "size": "100 × 10 cm, see-through",
    "file": "filterstrip-tenth-blue.glb"
   },
   {
    "name": "Filter strip, gold, 0.1 square meter",
    "size": "100 × 10 cm, see-through",
    "file": "filterstrip-tenth-gold.glb"
   },
   {
    "name": "Lab bench",
    "size": "180 × 80 × 90 cm",
    "file": "lab-bench.glb"
   },
   {
    "name": "Lab Jobs whiteboard",
    "size": "94 × 132 cm",
    "file": "lab-whiteboard.glb"
   }
  ],
  "lessonOrders": {
   "5.10.01": {
    "card": "The fizzing experiment needs 0.875 L of water and 1.46 L of juice mixed together. How much liquid is that?",
    "ans": "2.335 L. 0.875 + 1.460 = 2.335",
    "ask": "Why does writing 1.46 as 1.460 help you line up the bays?",
    "files": [
     "liquidrack.glb",
     "bottle-1-l.glb",
     "beaker-0-1-l.glb",
     "testtube-0-01-l.glb",
     "vial-0-001-l.glb",
     "lab-whiteboard.glb"
    ],
    "setup": "Rack on the bench with about 10 of each container nearby."
   },
   "5.10.02": {
    "card": "The big jug holds 2.5 L of salt water. You pour out 0.638 L for the crystal test. How much is left?",
    "ans": "1.862 L. 2.500 − 0.638 = 1.862",
    "ask": "Which bays did you have to swap in? Why those?",
    "files": [
     "liquidrack.glb",
     "bottle-1-l.glb",
     "beaker-0-1-l.glb",
     "testtube-0-01-l.glb",
     "vial-0-001-l.glb",
     "lab-whiteboard.glb"
    ],
    "setup": "Rack on the bench with about 10 of each container nearby."
   },
   "5.10.03": {
    "card": "The lab has 37 L of distilled water. Each table gets 0.1 of it, and the plant station gets 0.01 of it. How much for each?",
    "ans": "37 × 0.1 = 3.7 L and 37 × 0.01 = 0.37 L (every container swaps for the next smaller one).",
    "ask": "Multiplying by 0.1 is the same as dividing by what?",
    "files": [
     "liquidrack.glb",
     "jug-10-l.glb",
     "bottle-1-l.glb",
     "beaker-0-1-l.glb",
     "testtube-0-01-l.glb",
     "lab-whiteboard.glb"
    ],
    "setup": "Rack with 3 jugs and 7 bottles, plus spare bottles, beakers and test tubes for the swaps."
   },
   "5.10.04": {
    "card": "A seedling light panel is 0.8 m long and 0.5 m wide. How much of a square meter does it light up?",
    "ans": "0.4 square meters: 40 overlap squares of 0.01. 0.8 × 0.5 = 0.4",
    "ask": "With two light tables side by side, what is 1.2 × 0.6?",
    "files": [
     "lighttable-1-square-meter.glb",
     "filterstrip-tenth-blue.glb",
     "filterstrip-tenth-gold.glb",
     "lab-whiteboard.glb"
    ],
    "setup": "Light table, 8 gold strips and 5 blue strips."
   }
  },
  "lessons": "5.10.01, 5.10.02, 5.10.03, 5.10.04"
 }
];

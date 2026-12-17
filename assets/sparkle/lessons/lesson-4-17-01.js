/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/17-01 — edit there, not here */
window.PQ_VIDEO={"lesson": "17.01", "grade": 4, "prefix": "g4math-17-01", "manifestKey": "g4math-17-01", "title": "Cuboids", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: faces, edges and vertices, hidden ones too; 6, 12, 8 for every cuboid; a cube; count corners one at a time (produced: Claire + Dürer)", "title": "Every Part of a Box", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Faces, edges, vertices", "tag": "📦", "title": "6, 12, 8", "col": "#E0703A", "body": "Count the hidden ones too."}, {"label": "A cube", "tag": "🎲", "title": "Every edge the same", "col": "#1A6B8E", "body": "Every face a square."}], "script": "[Dürer] Good day. I am Albrecht Dürer, a painter and printmaker in Nuremberg. To draw a box well, you must know every part of it, even the parts you cannot see.\n\n[ON SCREEN: Faces, edges, vertices]\nA box shape is called a cuboid. Its flat sides are faces. Put a note on each one, and turn the box over to find the faces hiding underneath and in back. There are 6, in 3 pairs: top and bottom, front and back, left and right.\n\nAn edge is a straight line where two faces meet. Count 4 around the top, 4 around the bottom, and 4 standing up: 12 edges.\n\nA vertex is a corner where edges meet. 4 on top and 4 on the bottom: 8 vertices.\n\n[ON SCREEN: A cube]\nLong box, flat box, tall box: every cuboid has 6 faces, 12 edges and 8 vertices. When every edge is the same length, every face is a square, and the cuboid is a cube.\n\nCareful when you count. Each corner touches 3 faces, so count corners one at a time, never face by face.\n\nYour turn: get the toy drive's boxes ready."}}};
/* Lesson 4.17.01 · Cuboids · the classical-guide layer (Albrecht Dürer, pictured in his workshop in Nuremberg, 1525)
   A cuboid has 6 faces (3 matching pairs), 12 edges and 8 vertices; a cube is a cuboid with every edge equal. Count the
   hidden parts too.
   Centerpiece: OAOKit.boxBoard ('parts': turn the box, sticky notes on faces, a finger along edges, dots on corners;
   'size': stretch the box by its handles a centimeter at a time).
   Windows: Hans counts only the sides of a printing block he can see; he counts corners face by face; the book with its
   folded paper solids. The IP wins.
   Honest history: Albrecht Dürer (1471-1528), painter and printmaker of Nuremberg, printed "Underweysung der Messung"
   (Instruction in Measurement) in 1525, a geometry book for artists and craftsmen with the first published nets of
   solids. The windows picture his workshop that year; the scenes are imagined. Hans is made up. */
var CW_DATA = {
  key:'g4-4-17-01', room:'nuremberg',
  place:{t1:'NUREMBERG · 1525'},
  windows:{
    /* Warm-Up opener: a printing block on the bench. How many sides does it have? */
    block:{title:'Every Side of the Block', sub:'The printing block', play:'Into the workshop',
      alt:'Dürer\'s workshop in Nuremberg. On the workbench sits a wooden printing block shaped like a box; Hans looks at it from the front.',
      people:['durer'],
      objects:[{id:'blk',kind:'segs',x:120,y:78,w:30,h:20,segs:[[122,96,142,96],[142,96,142,84],[142,84,122,84],[122,84,122,96],[122,84,128,79],[142,84,148,79],[148,79,128,79],[148,79,148,91],[148,91,142,96]],name:'the printing block'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'press',label:'The printing press',x:8,y:24,w:48,h:78,zoom:1.4,
         card:'<b class="h">The printing press</b>A wooden press. A block is inked, paper is laid on it, and the screw presses them together.',
         lines:['The press prints a page from a carved wooden block.']},
        {id:'nets',label:'Paper drying on a line',x:62,y:20,w:84,h:34,zoom:1.5,
         card:'<b class="h">Paper on the line</b>Flat paper shapes drying. Each one can be cut out and folded up into a solid.',
         lines:['Flat paper that folds into solids. You will see more of these.']}],
      script:[
        {narr:'Picture Albrecht Dürer in his workshop in Nuremberg, in the year 1525.'},
        {w:'durer',t:'Good day. I am printing a book of measuring for artists and craftsmen. Today we look closely at a box.'},
        {explore:{need:2}},
        {enter:'hans'},
        {w:'hans',t:'Master, I must paint every side of this printing block. I can see 3 sides from here, so I need 3 colors.'},
        {focus:['blk']},{tags:['blk:name']},
        {w:'durer',t:'Can you, Hans? Lift it. Turn it over. Is anything hiding underneath, or in back?',wonder:'How many sides does a block really have?'},
        {prompt:'Hans can see 3 sides of the block. Does it have more?',save:'predict',choice:[
          {id:'more',say:'Yes. Some sides are hiding underneath and in back.',then:[{w:'durer',t:'Yes. A box never shows you all of itself at once.'}]},
          {id:'three',say:'No. If he can only see 3, it has 3.',then:[{w:'durer',t:'Turn it over and count again. The table hides one side, and the back hides more.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'durer',t:'Then turn it in your hand. That is how you find out.'}]}]},
        {w:'durer',t:'The toy drive has a box with the same question. Try it there.'}],
      end:{task:'Wren says the puzzle box has 3 faces, because she can see 3. Turn it over and count: <b>is Wren right</b>?',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the puzzle box ↓'}}},

    /* Lesson, before Find and Fix: counting corners face by face counts each corner three times. */
    proof:{title:'One Corner, Three Faces', sub:'Counting corners', play:'Back to the bench',
      alt:'Hans points at one corner of the printing block. Dürer holds up three fingers.',
      people:['durer','hans'],
      objects:[{id:'cor',kind:'segs',x:226,y:66,w:30,h:26,segs:[[228,88,248,88],[248,88,248,74],[248,74,228,74],[228,74,228,88],[228,74,234,68],[248,74,254,68],[254,68,234,68],[254,68,254,82],[254,82,248,88]],name:'a corner of the block'}],
      script:[
        {w:'hans',t:'Master, each side has 4 corners, and the block has 6 sides. So it has 24 corners!'},
        {focus:['cor']},{tags:['cor:name']},
        {w:'durer',t:'Put your finger on one corner. Now count the sides that touch it.'},
        {w:'hans',t:'One, two, three. Three sides share this one corner. So I counted it three times!'},
        {w:'durer',t:'Then count the corners themselves, one at a time. Mark each one as you go.',wonder:'How many corners does the block really have?'}],
      end:{task:'Leo counted the corners of a box face by face and got 24. Mark every corner and fix his note.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to Leo\'s note ↓'}}},

    /* Show What You Know, at the end: honest history and the step to nets. */
    wrap:{title:'A Box Made Flat', sub:'Dürer\'s book', play:'Back to the bench',
      alt:'Evening in the workshop. Dürer holds a printed page with a flat paper shape on it, beside a folded paper box.',
      people:['durer','hans'],
      objects:[{id:'pg',kind:'segs',x:130,y:68,w:36,h:36,segs:[[142,70,152,70],[152,70,152,80],[152,80,162,80],[162,80,162,90],[162,90,152,90],[152,90,152,100],[152,100,142,100],[142,100,142,90],[142,90,132,90],[132,90,132,80],[132,80,142,80],[142,80,142,70]],name:'a flat paper shape'}],
      script:[
        {w:'hans',t:'Master, this page in your new book has a strange flat shape printed on it.'},
        {card:'<b class="h">Honest history</b><span class="hand">In 1525 Dürer printed a geometry book<br>for artists and craftsmen. It showed solids<br>drawn flat, to cut out and fold up.</span>'},
        {focus:['pg']},{tags:['pg:name']},
        {w:'durer',t:'Cut it out and fold it on its lines. Every face of the solid is there, lying flat.'},
        {w:'hans',t:'So a box can be made from one flat piece of paper?'},
        {w:'durer',t:'If the faces are in the right places. Next time, we find out which flat shapes fold into a box.'}],
      end:{lead:'📦 Every part counted',task:'You counted the faces, edges and vertices of boxes. Next: nets, the flat shapes that fold into boxes.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'durer',name:'Dürer',role:'Painter and printmaker of Nuremberg',
    hello:'Good day! Up here if you need me. Today you count every part of a box.',
    top:'Good day!',bottom:'Well done!',
    decor:[{at:0.45,kind:'cubenet',say:'A page from my book: a solid drawn flat, ready to cut and fold.'}],
    tabs:{
      warmup:{say:'Warm up first. Then turn Wren\'s puzzle box over.',
        ask:[{q:'What is a face?',a:'A flat side of a solid.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Picture the hidden sides too.',
        ask:[{q:'What makes a cube special?',a:'Every edge is the same length, so every face is a square.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Quick facts to warm up.',
        ask:[{q:'Why these facts?',a:'A box\'s parts come in groups: pairs of faces, and groups of 4 edges.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s toy drive jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Drag the box to turn it. Put a note on every face.',
        ask:[{q:'How do I turn the box?',a:'Press on the box and drag. Drag up or down to see the top or the bottom.'},
             {q:'How do I tag a face?',a:'Drag a sticky note from the tray onto the face.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Faces, then edges, then vertices.',
        ask:[{q:'How do I tag an edge?',a:'Press on the edge and run your finger along it, from one end to the other.'}]},
      {sel:'#mk-key',say:'The parts of every box.',
        ask:[{q:'Is a cube a cuboid?',a:'Yes. A cube is a cuboid whose edges are all the same length.'}]},
      {sel:'#mk-worked',say:'Three boxes, all counted.',
        ask:[{q:'Why is the game box not a cube?',a:'Its edges are not all the same length. It is flat, so its side faces are not squares.'}]},
      {sel:'#mk-table',say:'Stretch each box to fit its order.',
        ask:[{q:'How do I know how long an edge is?',a:'Count the centimeter marks along it.'}]},
      {sel:'#mk-fix',say:'Leo counted corners face by face. Check one corner.',
        ask:[{q:'What did he get wrong?',a:'Each corner touches 3 faces, so counting face by face counts every corner 3 times.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Every box has 6 faces, 12 edges and 8 vertices; a cube has every edge equal.'}]},
      {sel:'#mk-prove',say:'Prove it! Build the puzzle box.',
        ask:[{q:'What makes a good proof?',a:'The parts and how many of each, and why your box is or isn\'t a cube.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}

/* Warm-Up · Think: Wren sees 3 faces of the puzzle box. Turn it over and note every face. */
function modelThink(m){
  OAOKit.boxBoard(m,{key:'g4-4-17-01-think',mode:'parts',
    todo:'<b>Wren\'s puzzle box</b> is on the table. Turn it over and put a sticky note on every face.',
    rounds:[{L:7,W:3,H:2,tag:'faces',task:'<b>The puzzle box.</b> How many faces does it really have?',
      yes:'6 faces. Wren could see only 3: the bottom and two faces in back were hiding. Wren was wrong.'}],
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-17-01-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={more:'Before you turned the box, you said some sides were hiding. You were right!',
            three:'Before you turned the box, you thought it had only the sides you could see.',
            unsure:'Before you turned the box, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 The puzzle box, turned over</div>'
    +'<p style="text-align:center;font-weight:800;">The table hid the bottom, and the box hid two faces in back. Counting only what you can see misses half of the faces.</p>'
    +'<p class="cw-same-q"><b>Think:</b> the faces come in pairs across from each other. Which face is the partner of the top?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-17-01-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Dürer:</b> '+PRED[pr.id]+' A box never shows you all of itself at once. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'durer',true);}
  (function wait(){if(done('g4-4-17-01-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: one toy box, three passes: faces, edges, vertices */
function modelGuided(m){
  OAOKit.boxBoard(m,{key:'g4-4-17-01-guided',mode:'parts',
    rounds:[{L:5,W:2,H:3,tag:'faces',task:'<b>The toy box: its faces.</b> A sticky note on every face.'},
            {L:5,W:2,H:3,tag:'edges',task:'<b>The toy box: its edges.</b> Run your finger along every edge.'},
            {L:5,W:2,H:3,tag:'vertices',task:'<b>The toy box: its vertices.</b> A dot on every corner.'}]});
}
/* Lesson · Job 2: stretch three boxes to their orders */
function modelTable(m){
  OAOKit.boxBoard(m,{key:'g4-4-17-01-table',mode:'size',
    rounds:[{L:3,W:2,H:2,goal:[6,4,2],task:'<b>The train set</b> needs a box 6 cm long, 4 cm wide and 2 cm tall.',q:'How many faces of this box are 6 cm by 4 cm?',a:2,hint:'Faces come in pairs across from each other.'},
            {L:5,W:2,H:3,goal:'cube',task:'<b>The marble set</b> needs a cube. Make every edge the same length.',q:'Length of each edge of your cube, in cm:',a:function(d){return d.L;},hint:'Count the centimeter marks along one edge.'},
            {L:4,W:4,H:4,goal:[7,2,2],task:'<b>The flute</b> needs a box 7 cm long, 2 cm wide and 2 cm tall.',q:'How many of this box\'s faces are squares?',a:2,hint:'A face is a square when its two edges match.'}],
    onDone:function(){setJob('j2',m);}});
  if(done('g4-4-17-01-table'))setJob('j2',m);
}
/* Lesson · Job 3: Leo's "24 corners": dot every corner of the shipping box */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Leo\'s note: "Each face has 4 corners, and there are 6 faces. 6 × 4 = 24, so the box has 24 vertices."';m.appendChild(c);
  OAOKit.boxBoard(sub(m),{key:'g4-4-17-01-fix',mode:'parts',
    rounds:[{L:4,W:3,H:2,tag:'vertices',task:'<b>The shipping box.</b> A dot on every corner.',
      yes:'8 vertices. Each corner touches 3 faces, so Leo counted every corner 3 times: 8 × 3 = 24.'}],
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: a box with exactly 2 square faces that is not a cube */
function modelProve(m){
  OAOKit.boxBoard(m,{key:'g4-4-17-01-prove',mode:'size',
    rounds:[{L:3,W:3,H:3,goal:'twosq',task:'<b>The puzzle box</b>: exactly 2 square faces, not a cube.',q:'How many edges does your puzzle box have?',a:12,hint:'4 on the top, 4 on the bottom, and the ones standing up.'}]});
}
/* Show What You Know · the optional bonus */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): box puzzles</div><p>Picture a box.</p>';
  OAOKit.asks(sub(wrap),'g4-4-17-01-bonus',[
    {q:'How many pairs of matching faces does a box have?',a:'3',hint:'Top and bottom make one pair.'},
    {q:'How many edges meet at each corner of a box?',a:'3',hint:'Put your finger on a corner and count the edges that leave it.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.17.01', key:'g4-4-17-01', title:'Cuboids', unit:17, level:'Every Side of the Block', standard:'MA.5.GR.1.2', boss:null,
  problem:{title:'The Toy Drive Boxes',text:'Each job gets boxes ready for the class toy drive. Each job below uses today\'s math.',jobWord:'Toy drive job',jobsTitle:'Toy drive jobs'},
  jobs:[
    {id:'j1',t:'Count the puzzle box\'s faces',w:'Warm-Up · Wren\'s Count',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Make three toy boxes',w:'Lesson · Make the Toy Boxes',go:'#mk-table',tab:'learn',coins:0},
    {id:'j3',t:'Fix Leo\'s note',w:'Lesson · Leo\'s Note',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .bx-wrap',i:0,rungs:['Drag the box up to see its bottom, and sideways to see its back.',
      'Put a sticky note on each face as you find it.',
      'Faces come in pairs across from each other: top and bottom, front and back, left and right.']},
    {sel:'#mk-guided .bx-wrap',i:0,rungs:['Tag each part as you count it.',
      'Turn the box: some edges and corners are only dashed lines in back.',
      'For edges, count the top, then the bottom, then the ones standing up.']},
    {sel:'#mk-table .bx-wrap',i:0,inside:false,rungs:['Count the centimeter marks along each edge.',
      'Drag a handle away from the box to make that edge longer, toward it to make it shorter.',
      'A cube has the same number of centimeters on every edge.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Put your finger on one corner of a box.',
      'How many faces touch that one corner?',
      'Leo counted each corner once for every face that touches it.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['What does a cube need?',
      'Every edge the same length.',
      'When every edge is the same, what shape is each face?']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['How many faces does every box have?',
      'Felix sees some of them.',
      'Faces in all minus the faces he sees.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','three','3','faces','face','box','hidden','hiding']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','more','back','bottom','under']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['felix','hazel','atlas','cora','turn','pairs','note','room']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['leo','24','three times','3 times','twice','more than once','counted']},
                                 {label:'the fix',words:['8','eight','each corner','one at a time','3 faces','three faces','touch']}]},
    'journal-big':{min:12,chips:[{label:'the parts',words:['face','edge','vertex','vertices','corner']},
                                 {label:'how many',words:['6','12','8','six','twelve','eight']},
                                 {label:'an example of your own',words:['box','shoe','book','brick','drawer','tissue','gift','block','toy','case']}]},
    'journal-prove':{min:12,chips:[{label:'the parts',words:['face','edge','vertex','vertices','corner']},
                                   {label:'how many',words:['6','12','8','six','twelve','eight','2','two']},
                                   {label:'why not a cube',words:['not a cube','not all','same length','square','because']}]}},
  bigIdea:'Every cuboid has 6 faces, 12 edges and 8 vertices, however long, wide or tall it is. Some are always hiding, so turn the box or picture its back. A cube is a cuboid with every edge the same length.',
  words:[{w:'cuboid',d:'a box shape: a solid with 6 faces that are rectangles'},
         {w:'face',d:'a flat side of a solid'},
         {w:'edge',d:'a straight line where two faces meet'},
         {w:'vertex',d:'a corner where edges meet; more than one are vertices'},
         {w:'cube',d:'a cuboid with every edge the same length'}],
  intendedWrong:['so the box has 24 vertices'],
  models:{think:bind(modelThink),guided:bind(modelGuided),table:bind(modelTable),fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/17-01/", "clips": {"46196627": "durer-46196627.mp3?v=8297ec29", "cd95687c": "durer-cd95687c.mp3?v=33837a83", "c0909d78": "durer-c0909d78.mp3?v=c77d8f9a", "61e9d7df": "durer-61e9d7df.mp3?v=054e9b97", "dd90ad1c": "durer-dd90ad1c.mp3?v=56d2bf6a", "efccbfa1": "durer-efccbfa1.mp3?v=e6f6715e", "8a7e72dd": "durer-8a7e72dd.mp3?v=b45659fc", "1bd792b4": "durer-1bd792b4.mp3?v=e6488913", "28084ec6": "durer-28084ec6.mp3?v=246e4828", "7a7a21cb": "durer-7a7a21cb.mp3?v=d1dd6d53", "fdbc4312": "durer-fdbc4312.mp3?v=762612d2", "942f3ec4": "durer-942f3ec4.mp3?v=8036e5c1", "1c81a9fb": "hans-1c81a9fb.mp3?v=4fa1555c", "b2970f28": "hans-b2970f28.mp3?v=8569fb71", "86206762": "hans-86206762.mp3?v=0d94557a", "f2f33c7e": "hans-f2f33c7e.mp3?v=05eee912", "5f2a2d96": "hans-5f2a2d96.mp3?v=bdf9fb9b"}};

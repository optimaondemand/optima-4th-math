/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/17-02 — edit there, not here */
window.PQ_VIDEO={"lesson": "17.02", "grade": 4, "prefix": "g4math-17-02", "manifestKey": "g4math-17-02", "title": "Nets of Cuboids", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: cut a box open into a net; fold a net face by face; every face needs its own spot; opposite faces never touch in the net (produced: Claire + Dürer)", "title": "A Box Made Flat", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Cut it open", "tag": "✂️", "title": "One flat piece", "col": "#E0703A", "body": "Cut just enough edges."}, {"label": "Fold it up", "tag": "📦", "title": "Every face its own spot", "col": "#1A6B8E", "body": "Fold it to check."}], "script": "[Dürer] Good day. I am Albrecht Dürer of Nuremberg. In my book I draw solids flat, so you can cut them out and fold them up. Today, you will too.\n\n[ON SCREEN: Cut it open]\nTake a closed box and cut along its edges, one edge at a time. If you cut every edge, the box falls into loose pieces. Cut just enough, and it opens up and lies flat in one piece. That flat shape is a net: one shape for every face, joined at the edges you left as hinges.\n\n[ON SCREEN: Fold it up]\nNow fold the net. Swing each face up on its hinge. In a closed box, every face finds its own spot. If two faces land in the same spot, they overlap, and a side is left open. So six squares are not always a cube net. Fold it, face by face, to check.\n\nFaces that end up across from each other, like the top and the bottom, are opposite faces. In the net, they never touch.\n\nYour turn: fold the toy drive's nets."}}};
/* Lesson 4.17.02 · Nets of Cuboids · the classical-guide layer (Albrecht Dürer, pictured in his workshop in Nuremberg, 1525)
   A net is a flat shape that folds up into a solid: one shape for every face, joined at edges. A box cut open along 7 of
   its 12 edges lies flat in one piece; the other 5 stay as hinges. Folding, every face needs its own spot: 6 squares are
   not always a cube net. Opposite faces never touch in the net.
   Centerpiece: OAOKit.boxBoard mode 'net' (scissors along the edges, faces laid flat; nets folded face by face on their
   hinges; overlaps show red; stickers find opposite faces).
   Windows: Hans wants to cut every edge of a paper box; Hans's six pinned squares that won't close; the printed nets of
   the 1525 book. The IP wins.
   Honest history: Albrecht Dürer (1471-1528) printed "Underweysung der Messung" (Instruction in Measurement) in 1525, with
   solids drawn flat as nets to cut out and fold, among the first nets ever printed. The windows picture his workshop that
   year; the scenes are imagined. Hans is made up. */
var CW_DATA = {
  key:'g4-4-17-02', room:'nuremberg',
  place:{t1:'NUREMBERG · 1525'},
  windows:{
    /* Warm-Up opener: Hans wants to cut every edge of a paper box to send it flat. */
    scissors:{title:'A Box to Send Flat', sub:'The paper box', play:'Into the workshop',
      alt:'Dürer\'s workshop in Nuremberg. On the workbench sits a closed paper box and a pair of scissors; Hans reaches for the scissors.',
      people:['durer'],
      objects:[{id:'pbx',kind:'segs',x:120,y:76,w:32,h:22,segs:[[122,96,144,96],[144,96,144,84],[144,84,122,84],[122,84,122,96],[122,84,128,78],[144,84,150,78],[150,78,128,78],[150,78,150,90],[150,90,144,96]],name:'the paper box'},
               {id:'sci',kind:'segs',x:156,y:86,w:16,h:12,segs:[[158,96,170,88,'#6a6a72'],[158,88,170,96,'#6a6a72'],[156,98,159,95,'#9e4552'],[156,86,159,89,'#9e4552']],name:'the scissors'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'press',label:'The printing press',x:8,y:24,w:48,h:78,zoom:1.4,
         card:'<b class="h">The printing press</b>The press prints the pages of the book, and some pages are nets: solids drawn flat.',
         lines:['Some of my pages are drawn to be cut out and folded.']},
        {id:'nets',label:'Paper drying on a line',x:62,y:20,w:84,h:34,zoom:1.5,
         card:'<b class="h">Paper on the line</b>Printed nets drying. Each one is a flat shape that folds up into a solid.',
         lines:['Every one of these folds up into a solid, if you fold it on its lines.']}],
      script:[
        {narr:'Picture Albrecht Dürer in his workshop in Nuremberg, in the year 1525.'},
        {w:'durer',t:'Good day. A printer in Venice wants one of our paper boxes. We must send it to him flat.'},
        {explore:{need:2}},
        {enter:'hans'},
        {w:'hans',t:'Master, I will cut every edge of the box. Then it will lie flat.'},
        {focus:['pbx']},{tags:['pbx:name','sci:name']},
        {w:'durer',t:'Every edge, Hans? Then what will you send to Venice: a box, or a pile of pieces?',wonder:'How many edges must Hans cut?'},
        {prompt:'Hans wants to cut every edge of the box. What will happen?',save:'predict',choice:[
          {id:'pieces',say:'It falls apart into loose pieces.',then:[{w:'durer',t:'Yes. With every edge cut, nothing holds the faces together. A net stays in one piece.'}]},
          {id:'flat',say:'It lies flat in one piece.',then:[{w:'durer',t:'Picture it: with every edge cut, what holds one face to the next? Nothing at all.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'durer',t:'Then cut one edge at a time, and watch what happens.'}]}]},
        {w:'durer',t:'The toy drive has a box to flatten too. Try it there.'}],
      end:{task:'Wren says she has to cut all 12 edges to flatten the shipping box. Cut it open yourself: <b>is Wren right</b>?',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the shipping box ↓'}}},

    /* Lesson, before Find and Fix: six squares pinned together that won't close. */
    sixsq:{title:'Six Squares Are Not Enough', sub:'Hans\'s squares', play:'Back to the bench',
      alt:'Hans holds up six paper squares pinned together in a shape. Dürer folds two of them up; they meet in the same place.',
      people:['durer','hans'],
      objects:[{id:'six',kind:'segs',x:233,y:48,w:31,h:31,segs:[[235,50,244,50],[244,50,244,59],[244,59,235,59],[235,59,235,50],[253,50,262,50],[262,50,262,59],[262,59,253,59],[253,59,253,50],[244,59,244,68],[244,68,235,68],[235,68,235,59],[244,59,253,59],[253,59,253,68],[253,68,244,68],[262,59,262,68],[262,68,253,68],[244,68,244,77],[244,77,235,77],[235,77,235,68]],name:'six pinned squares'}],
      script:[
        {w:'hans',t:'Master, I pinned six paper squares together. A cube has six faces, so this will fold into a cube!'},
        {focus:['six']},{tags:['six:name']},
        {w:'durer',t:'Six is the right number. Now fold it on its lines, one square at a time.'},
        {w:'hans',t:'These two squares at the top both want to be the same side! And over here, one side is left open.'},
        {w:'durer',t:'Then it is not a net of a cube. When it folds, every face needs its own spot.',wonder:'How can you tell, before you trust a shape?'}],
      end:{task:'Leo taped six squares together and says they are ready to fold into the dice box. Fold his shape and fix his note.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to Leo\'s note ↓'}}},

    /* Show What You Know, at the end: the nets in the 1525 book; the last lesson ahead. */
    book:{title:'The Nets in the Book', sub:'Dürer\'s book', play:'Back to the bench',
      alt:'Evening in the workshop. Dürer holds the printed book open to a page of flat nets; Hans holds a letter from Venice.',
      people:['durer','hans'],
      objects:[{id:'pg',kind:'segs',x:130,y:66,w:36,h:40,segs:[[142,68,152,68],[152,68,152,78],[152,78,162,78],[162,78,162,88],[162,88,152,88],[152,88,152,104],[152,104,142,104],[142,104,142,88],[142,88,132,88],[132,88,132,78],[132,78,142,78],[142,78,142,68],[142,96,152,96]],name:'a printed net'}],
      script:[
        {w:'hans',t:'Master, the printer in Venice wrote back. The box came flat, and it folded up perfectly!'},
        {card:'<b class="h">Honest history</b><span class="hand">In 1525 Dürer printed nets in his book<br>Instruction in Measurement: solids drawn<br>flat, to cut out and fold. They are among<br>the first nets ever printed.</span>'},
        {focus:['pg']},{tags:['pg:name']},
        {w:'durer',t:'A good net keeps a promise: every face, in its own place.'},
        {w:'hans',t:'What do we make next, Master?'},
        {w:'durer',t:'Next, a box made of nothing but its edges: a frame. And I think some old friends may come to see it.'}],
      end:{lead:'✂️ Every net folded',task:'You cut boxes open and folded nets. Next: the last lesson of the year.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'durer',name:'Dürer',role:'Painter and printmaker of Nuremberg',
    hello:'Good day! Up here if you need me. Today you cut boxes open and fold them up again.',
    top:'Good day!',bottom:'Well done!',
    decor:[{at:0.45,kind:'cubenet',say:'A page from my book: a solid drawn flat, ready to cut and fold.'}],
    tabs:{
      warmup:{say:'Warm up first. Then open Wren\'s shipping box.',
        ask:[{q:'What is a net?',a:'A flat shape that folds up into a solid.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Picture each face on its hinge.',
        ask:[{q:'What makes a net fold into a closed box?',a:'Every face lands in its own spot, with no side left open.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Quick facts to warm up.',
        ask:[{q:'Why these facts?',a:'A box has 6 faces and 12 edges. Today you take some edges away by cutting.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s toy drive jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Cut along the edges. Keep the faces joined.',
        ask:[{q:'How do I cut?',a:'Press on an edge and drag along it, from one end to the other. The scissors follow your finger.'},
             {q:'Why won\'t it let me cut an edge?',a:'That cut would cut a face right off. A net stays in one piece.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Fold each face up on its hinge.',
        ask:[{q:'How do I fold a face?',a:'Press on the face and drag it up toward the middle. Let go, and it stays.'},
             {q:'How do I unfold a face?',a:'Drag it back down, away from the middle.'}]},
      {sel:'#mk-key',say:'What every net needs.',
        ask:[{q:'Do opposite faces ever touch in a net?',a:'No. They end up across from each other, so they never share an edge.'}]},
      {sel:'#mk-worked',say:'Three shapes, all folded.',
        ask:[{q:'Why doesn\'t the last one close?',a:'Two of its squares land in the same spot, so one side has nothing.'}]},
      {sel:'#mk-table',say:'Fold each net, then choose.',
        ask:[{q:'How do I see the back of the box?',a:'Drag the table, not a face, to turn the whole board.'}]},
      {sel:'#mk-fix',say:'Leo has six squares. Fold them and see.',
        ask:[{q:'Is six squares enough?',a:'Six is the right number, but the squares also need the right places.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'A net folds into a solid, and every face needs its own spot.'}]},
      {sel:'#mk-prove',say:'Prove it! Open the gift cube your own way.',
        ask:[{q:'What makes a good proof?',a:'How many faces and cuts, and why every face needs its own spot.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}

/* Warm-Up · Think: Wren thinks she must cut all 12 edges. Cut the shipping box open with the scissors. */
function modelThink(m){
  OAOKit.boxBoard(m,{key:'g4-4-17-02-think',mode:'net',
    todo:'<b>Wren\'s shipping box</b> is closed. Cut along its edges until it opens, then lay every face flat.',
    rounds:[{cut:{L:5,W:4,H:2},task:'<b>The shipping box.</b> How many edges do you need to cut?',q:'How many edges did you cut?',a:7,
      hint:'Count the hinges still joined in your net, and take them from the 12 edges of the box.',
      yes:'7 cuts. The other 5 edges stayed joined as hinges, so the box lies flat in one piece. Wren didn\'t need to cut all 12.'}],
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-17-02-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={pieces:'Before you cut, you said cutting every edge would leave loose pieces. You were right!',
            flat:'Before you cut, you thought cutting every edge would leave one flat piece.',
            unsure:'Before you cut, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 The shipping box, laid flat</div>'
    +'<p style="text-align:center;font-weight:800;">Wren didn\'t need to cut all 12 edges. The edges you left joined are the hinges that hold the net in one piece.</p>'
    +'<p class="cw-same-q"><b>Think:</b> if every edge were cut, what would hold the faces together?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-17-02-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Dürer:</b> '+PRED[pr.id]+' A net stays in one piece. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'durer',true);}
  (function wait(){if(done('g4-4-17-02-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: fold a cube net closed; then stickers on two faces that end up opposite */
function modelGuided(m){
  OAOKit.boxBoard(m,{key:'g4-4-17-02-guided',mode:'net',
    rounds:[{net:[[0,0],[0,1],[1,1],[2,1],[3,1],[1,2]],base:2,task:'<b>The dice box.</b> Fold every face up until the box closes.',
             q:'How many faces did you fold up?',a:5,hint:'Every face folds up except the one that stays on the table.',
             yes:'5 faces folded up, and the 6th stayed on the table as the bottom.'},
            {net:[[1,0],[0,1],[1,1],[1,2],[2,2],[1,3]],base:2,opp:1,task:'<b>Two stickers.</b> The red star is on one face. Put the blue sticker on the face you think will end up <b>opposite</b> it, then fold to check.',
             q:'How many pairs of opposite faces does a cube have?',a:3,hint:'Top and bottom make one pair.',
             yes:'3 pairs: top and bottom, front and back, left and right.'}]});
}
/* Lesson · Job 2: fold three toy drive nets */
function modelTable(m){
  OAOKit.boxBoard(m,{key:'g4-4-17-02-table',mode:'net',
    rounds:[{net:[[0,0],[0,1],[1,1],[2,1],[1,2],[1,3]],base:2,verdict:true,task:'<b>The first piece of cardboard</b>: six squares for a dice box. Fold it. Does it close?'},
            {net:[[0,0],[1,0],[0,1],[0,2],[0,3],[1,3]],base:2,verdict:true,task:'<b>The second piece</b>: six more squares. Fold it. Does it close?',
             q:'How many faces landed in the same spot?',a:2,hint:'Look for the red faces after every face is folded.'},
            {box:[6,4,1],keep:[['front','bottom'],['bottom','back'],['back','top'],['bottom','left'],['front','right']],task:'<b>The book box</b> is 6 cm long, 4 cm wide and 1 cm tall. Fold its net into the box.',
             q:'How many rectangles in this net are 6 cm by 1 cm?',a:2,hint:'Count the centimeter marks along each rectangle\'s edges. Faces come in matching pairs.',
             yes:'2 of them: the front and the back of the book box.'}],
    onDone:function(){setJob('j2',m);}});
  if(done('g4-4-17-02-table'))setJob('j2',m);
}
/* Lesson · Job 3: Leo's six squares, "ready to fold" */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Leo\'s note: "One square for every face of a cube, so it is ready to fold into the dice box."';m.appendChild(c);
  OAOKit.boxBoard(sub(m),{key:'g4-4-17-02-fix',mode:'net',
    rounds:[{net:[[0,0],[2,0],[0,1],[1,1],[2,1],[1,2]],base:3,verdict:true,task:'<b>Leo\'s six squares.</b> Fold every face up.',
      q:'How many sides of the box are left open?',a:1,hint:'Turn the board and look for a side with no face on it.',
      yes:'1 side is left open, because two squares landed in the same spot. Six squares are not always a cube net.'}],
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: open the gift cube your own way, lay it flat, fold it back up */
function modelProve(m){
  OAOKit.boxBoard(m,{key:'g4-4-17-02-prove',mode:'net',
    rounds:[{cut:{L:7,W:7,H:7},refold:true,task:'<b>The gift cube.</b> Cut it open your own way, lay it flat, then fold it back up.',
      q:'How many squares are in your net?',a:6,hint:'One square for every face of the cube.',yes:'6 squares, one for every face, and every face found its own spot again.'}]});
}
/* Show What You Know · the optional bonus */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): around the bottom</div><p>Picture a closed box sitting on a table.</p>';
  OAOKit.asks(sub(wrap),'g4-4-17-02-bonus',[
    {q:'How many faces touch the bottom face along an edge?',a:'4',hint:'Walk around the bottom edge: front, back and the two ends.'},
    {q:'How many faces never touch the bottom face?',a:'1',hint:'Which face is across from the bottom?'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.17.02', key:'g4-4-17-02', title:'Nets of Cuboids', unit:17, level:'A Box to Send Flat', standard:'MA.5.GR.1.2', boss:null,
  problem:{title:'The Toy Drive Boxes',text:'Each job opens or folds a box for the class toy drive. Each job below uses today\'s math.',jobWord:'Toy drive job',jobsTitle:'Toy drive jobs'},
  jobs:[
    {id:'j1',t:'Open the shipping box',w:'Warm-Up · Wren\'s Scissors',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Fold three toy drive nets',w:'Lesson · Fold the Toy Drive Nets',go:'#mk-table',tab:'learn',coins:0},
    {id:'j3',t:'Fix Leo\'s note',w:'Lesson · Leo\'s Note',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .bx-wrap',i:0,rungs:['Press on an edge and drag the scissors along it, end to end.',
      'Keep every face joined: if a cut would cut a face right off, the scissors stop.',
      'Count your cuts as you go. Stop when the box opens.']},
    {sel:'#mk-guided .bx-wrap',i:0,rungs:['Press on a face and drag it toward the middle to fold it up.',
      'Fold the faces next to the bottom first, then the faces joined to them.',
      'For the stickers: opposite faces never touch in the flat net.']},
    {sel:'#mk-table .bx-wrap',i:0,inside:false,rungs:['Fold every face before you choose.',
      'Drag the table to turn the board. Red faces landed in the same spot.',
      'A closed box has every face in its own spot, with no side left open.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Six squares is the right number for a cube. Is that enough?',
      'Fold the two squares at the top. Where does each one land?',
      'When two faces land in one spot, another side is left open.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['How many faces does a box have?',
      'A net has one shape for every face, and the edges left joined are hinges.',
      'Try a smaller one: 3 faces in one piece need 2 hinges.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['Picture the crayon box: top and bottom, front and back, two ends.',
      'Faces come in matching pairs.',
      'Try another box: 8 cm long, 2 cm wide and 1 cm tall has a top and a bottom that are both 8 cm by 2 cm.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','edges','edge','12','twelve','box','cut','closed']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','fewer','all','pieces','flat']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['felix','hazel','atlas','cora','hinge','hinges','count','flower','petals','pieces']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['leo','six','6','same spot','overlap','both','two squares','not enough']},
                                 {label:'the fix',words:['open','own spot','fold','move','different','place','check','every face']}]},
    'journal-big':{min:12,chips:[{label:'the net',words:['net','flat','fold','folds','unfold']},
                                 {label:'every face',words:['face','faces','spot','overlap','6','six']},
                                 {label:'an example of your own',words:['box','cereal','shoe','gift','dice','cube','cardboard','tissue','pizza','toy']}]},
    'journal-prove':{min:12,chips:[{label:'the faces',words:['face','faces','6','six','square','squares']},
                                   {label:'the cuts',words:['cut','cuts','7','seven','hinge','hinges','edge','edges']},
                                   {label:'its own spot',words:['own spot','own place','overlap','closed','closes','fold','folds']}]}},
  bigIdea:'A net is a flat shape that folds up into a solid, with one face for every face of the solid. When it folds, every face needs its own spot: six squares are not always a cube net, so fold it to check.',
  words:[{w:'net',d:'a flat shape that folds up into a solid'},
         {w:'hinge',d:'an edge left joined, where one face folds against another'},
         {w:'overlap',d:'land in the same spot, one on top of the other'},
         {w:'opposite faces',d:'two faces across from each other, like the top and the bottom'}],
  intendedWrong:[],
  models:{think:bind(modelThink),guided:bind(modelGuided),table:bind(modelTable),fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/17-02/", "clips": {"f7744e37": "durer-f7744e37.mp3?v=f882e2e1", "d1616544": "durer-d1616544.mp3?v=c594e871", "ce8ad55b": "durer-ce8ad55b.mp3?v=2105f79e", "1622d6ce": "durer-1622d6ce.mp3?v=e227604c", "2e3c2039": "durer-2e3c2039.mp3?v=c0e06b5a", "401390d1": "durer-401390d1.mp3?v=a290d9cb", "1e09095f": "durer-1e09095f.mp3?v=3686bcd2", "c42393bf": "durer-c42393bf.mp3?v=cb0555bf", "62380ce0": "durer-62380ce0.mp3?v=1150b60c", "6916ce4c": "durer-6916ce4c.mp3?v=de51adde", "9fe9ed4d": "durer-9fe9ed4d.mp3?v=5c671a4a", "fc5c05b5": "durer-fc5c05b5.mp3?v=39127d0c", "16996f68": "hans-16996f68.mp3?v=a6a3f758", "a92c4b14": "hans-a92c4b14.mp3?v=c2865e4a", "09eb2904": "hans-09eb2904.mp3?v=c3bce119", "3e693f5a": "hans-3e693f5a.mp3?v=91eaf0fe", "9584457c": "hans-9584457c.mp3?v=a2295b12"}};

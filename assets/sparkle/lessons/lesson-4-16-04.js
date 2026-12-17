/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/16-04 — edit there, not here */
window.PQ_VIDEO={"lesson": "16.04", "grade": 4, "prefix": "g4math-16-04", "manifestKey": "g4math-16-04", "title": "Quadrilaterals", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: three clues; what each name needs; one shape, many names; the best name (produced: Claire + Abu'l-Wafa)", "title": "Names That Keep Their Promises", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Three clues", "tag": "🔎", "title": "Parallel, square, equal", "col": "#E0703A", "body": "Count all three."}, {"label": "One shape, many names", "tag": "🏷️", "title": "The best name", "col": "#1A6B8E", "body": "The best name tells the most."}], "script": "[Abu'l-Wafa] Peace be with you. The craftsmen ask me what to call their four-sided tiles. A name is a promise. Here is how to choose names that keep their promises.\n\n[ON SCREEN: Three clues]\nEvery four-sided shape is a quadrilateral. To name it better, count three clues. How many pairs of parallel sides? How many right angles? Are all four sides equal?\n\nA trapezoid needs at least one pair of parallel sides. A parallelogram needs two pairs. A rectangle needs four right angles. A rhombus needs four equal sides. And a square needs four right angles and four equal sides.\n\n[ON SCREEN: One shape, many names]\nNow look at this slanted tile. It has two pairs of parallel sides, so it is a parallelogram. But a trapezoid only needs one pair, so it is a trapezoid too. And it has four sides, so it is a quadrilateral. Three names, all true.\n\nWhich name is best? The one that tells the most. Parallelogram tells you about both pairs of sides.\n\nYour turn: build the lots of the model town."}}};
/* Lesson 4.16.04 · Quadrilaterals · the classical-guide layer (Abu'l-Wafa, pictured with the craftsmen of Baghdad)
   Three clues name a four-sided shape: pairs of parallel sides, right angles, equal sides. A trapezoid has at least one
   pair of parallel sides (inclusive: Florida's glossary, Dimensions); one shape can have many names; the best name tells
   the most.
   Centerpiece: OAOKit.lineBoard ('band': a rubber band on a geoboard; corners dragged pin to pin; the clues typed and
   checked; every name that fits, then the best name).
   Windows: Layla's four-sided tiles (one tile, two names), her nearly-equal tile tested with the compass, the squares
   cut and fitted together. The IP wins.
   Honest history: Abu'l-Wafa (940-998) wrote, after 990, a book of the geometric constructions craftsmen need; it shows
   how to cut squares into pieces and fit the pieces into one larger square. The windows picture one of his meetings with
   the artisans; the scenes are imagined. Layla is made up. */
var CW_DATA = {
  key:'g4-4-16-04', room:'baghdad',
  place:{t1:'BAGHDAD · ABOUT 990'},
  windows:{
    /* Warm-Up opener: four-sided tiles in a basket; can one tile have two names? */
    family:{title:'One Tile, Two Names', sub:'The tile basket', play:'Into the workshop',
      alt:'The craftsmen\'s workshop in Baghdad. On the bench sits a slanted four-sided tile whose opposite sides run the same way.',
      people:['wafa'],
      objects:[{id:'tile',kind:'segs',x:124,y:76,w:52,h:28,segs:[[128,100,156,96],[156,96,172,80],[172,80,144,84],[144,84,128,100]],name:'the slanted tile'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'panel',label:'The tile panel',x:20,y:24,w:56,h:60,zoom:1.5,
         card:'<b class="h">The tile panel</b>Tiles of many shapes, fitted together with no gaps.',
         lines:['Many shapes, fitted together with no gaps. Each one has a name.']},
        {id:'board',label:'The dust board',x:226,y:64,w:52,h:36,zoom:1.5,
         card:'<b class="h">The dust board</b>A tray of fine sand to draw in with a stick. Wipe it smooth and draw again.',
         lines:['A tray of fine sand to draw in. Wipe it, and draw again.']}],
      script:[
        {narr:'Picture Abu\'l-Wafa, about the year 990, meeting again with the craftsmen of Baghdad.'},
        {w:'wafa',t:'Peace be with you. You can draw square corners and lines that never meet. Today, the shapes they make.'},
        {explore:{need:2}},
        {enter:'layla'},
        {w:'layla',t:'Master, the tile-cutters argue. One calls this tile a trapezoid. Another calls it a parallelogram. Only one can be right!'},
        {focus:['tile']},{tags:['tile:name']},
        {w:'wafa',t:'Can only one be right, Layla? Count what each name needs, then count what the tile has.',wonder:'Can one tile have two names?'},
        {prompt:'One cutter says trapezoid. The other says parallelogram. What do you think?',save:'predict',choice:[
          {id:'both',say:'Both could be right, if the tile has what both names need.',then:[{w:'wafa',t:'Yes. A tile can keep more than one promise.'}]},
          {id:'one',say:'Only one can be right. A tile has one name.',then:[{w:'wafa',t:'A craftsman is a carpenter and a builder too. Count before you choose.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'wafa',t:'Then count the clues first. They will settle the argument.'}]}]},
        {w:'wafa',t:'The model town has the same argument about a lot. Try it there.'}],
      end:{task:'Theo says the river lot gets no bench, because it is a parallelogram, not a trapezoid. Count its clues: <b>is Theo right</b>?',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the river lot ↓'}}},

    /* Lesson, before Find and Fix: a tile that looks equal-sided, tested with the compass. */
    proof:{title:'The Compass Never Guesses', sub:'Almost equal', play:'Back to the bench',
      alt:'Layla holds up a slanted tile whose sides all look about the same length. Abu\'l-Wafa opens his compass beside it.',
      people:['wafa','layla'],
      objects:[{id:'tile',kind:'segs',x:228,y:64,w:40,h:34,segs:[[232,74,250,68],[250,68,250,86],[250,86,232,92],[232,92,232,74]],name:'Layla\'s tile'}],
      script:[
        {w:'layla',t:'Master, every side of this tile looks the same length. So it has four equal sides. A rhombus!'},
        {focus:['tile']},{tags:['tile:name']},
        {w:'wafa',t:'Looks are not lengths. Open the compass to one side, then swing it to the next.'},
        {w:'layla',t:'The second side is a little shorter. They only looked equal.'},
        {w:'wafa',t:'Then it keeps two of a rhombus\'s promises, not all of them. Count it, and name it truly.',wonder:'Which names does Layla\'s tile still keep?'}],
      end:{task:'Leo called a lot a rhombus because its sides looked equal. Count its clues and fix his note.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to Leo\'s note ↓'}}},

    /* Show What You Know, at the end: honest history and the step to symmetry. */
    wrap:{title:'Squares Cut and Joined', sub:'Abu\'l-Wafa\'s puzzle', play:'Back to the bench',
      alt:'Evening in the workshop. Abu\'l-Wafa has cut square tiles into pieces and is fitting them together into one larger square, while Layla watches.',
      people:['wafa','layla'],
      objects:[{id:'sq',kind:'segs',x:140,y:68,w:40,h:40,segs:[[142,70,178,70],[178,70,178,106],[178,106,142,106],[142,106,142,70],[142,70,178,106,'#9e4552']],name:'pieces of squares'}],
      script:[
        {w:'layla',t:'Master, you cut three squares into pieces, and the pieces fit together into one big square!'},
        {card:'<b class="h">Honest history</b><span class="hand">Abu\'l-Wafa\'s book for craftsmen shows<br>how to cut squares into pieces<br>and fit them into one larger square.</span>'},
        {focus:['sq']},{tags:['sq:name']},
        {w:'wafa',t:'Every piece still keeps its clues: its parallel sides, its square corners, its equal sides.'},
        {w:'layla',t:'And when I fold a tile, its halves sometimes match exactly.'},
        {w:'wafa',t:'Folds that match. That is our next question.'}],
      end:{lead:'📜 One shape, many names',task:'You named four-sided shapes by their clues. Next: lines of symmetry, where the halves match.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'wafa',name:'Abu\'l-Wafa',role:'Geometer of Baghdad',
    hello:'Peace be with you! Up here if you need me. Today you name shapes by their clues.',
    top:'Peace be with you!',bottom:'Well done!',
    decor:[{at:0.45,kind:'compass',say:'My compass: it tells me if two sides are truly equal.'}],
    tabs:{
      warmup:{say:'Warm up first. Then count the river lot\'s clues.',
        ask:[{q:'What is a quadrilateral?',a:'Any flat shape with 4 straight sides.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Count the three clues first.',
        ask:[{q:'What is the best name?',a:'The name that fits and tells the most about the shape.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Quick facts to warm up.',
        ask:[{q:'Why does every lot have 4 corners?',a:'4 sides meet at 4 corners. Quad means four.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s model town jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Mark the clues, then hang the name cards on the signpost.',
        ask:[{q:'How do I find parallel sides?',a:'Compare each side with the side across from it. The same steps mean they run the same way. Drag an arrow onto each one.'},
             {q:'Can I hang more than one name?',a:'Yes. Hang every name whose needs the lot meets. The best name goes on the big top sign.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Drag a corner of the rubber band to another pin, then mark the lot.',
        ask:[{q:'How do I check that sides are equal?',a:'Drop the compass on one side, then on the next. If it fits exactly, they are the same length.'}]},
      {sel:'#mk-key',say:'What each name needs. Check the clues against it.',
        ask:[{q:'Why is a parallelogram a trapezoid?',a:'A trapezoid needs at least one pair of parallel sides. A parallelogram has two.'}]},
      {sel:'#mk-worked',say:'Three lots, with all their names.',
        ask:[{q:'Why is the mill lot only a quadrilateral?',a:'No two of its sides run the same way, and it has no square corners or equal sides.'}]},
      {sel:'#mk-table',say:'Name the last three lots.',
        ask:[{q:'How do I choose the best name?',a:'Of the names that fit, the one that tells the most goes on the top sign.'}]},
      {sel:'#mk-fix',say:'Leo trusted his eyes. Use the compass.',
        ask:[{q:'What did he get wrong?',a:'The sides only look equal. The compass doesn\'t fit the next side, so it is not a rhombus.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Count three clues, give every name that fits, then choose the best name.'}]},
      {sel:'#mk-prove',say:'Prove it! Build the corner lot, then name it.',
        ask:[{q:'What makes a good proof?',a:'The clues you counted, and why each name fits or doesn\'t.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}

/* Warm-Up · Think: Theo's river lot, a slanted parallelogram: is it a trapezoid too? */
function modelThink(m){
  OAOKit.lineBoard(m,{key:'g4-4-16-04-think',mode:'band',
    todo:'<b>The river lot</b> is on the geoboard. Mark its clues, then hang every name that fits on its signpost.',
    rounds:[{pts:[[1,4],[6,5],[8,2],[3,1]],names:true,task:'<b>The river lot.</b> Does it get a bench?',
      yes:'Best name: parallelogram. It is a trapezoid too, so the river lot gets its bench. Theo was wrong.'}],
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-16-04-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={both:'Before you counted, you said a tile can have two names. You were right!',
            one:'Before you counted, you thought a tile has only one name.',
            unsure:'Before you counted, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 The river lot, named</div>'
    +'<p style="text-align:center;font-weight:800;">Two pairs of parallel sides: a parallelogram. A trapezoid only needs one pair, so it is a trapezoid too. It gets its bench.</p>'
    +'<p class="cw-same-q"><b>Think:</b> why is parallelogram a better name than trapezoid for this lot?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-16-04-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Abu\'l-Wafa:</b> '+PRED[pr.id]+' A shape keeps every promise its clues allow. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'wafa',true);}
  (function wait(){if(done('g4-4-16-04-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: build to a goal: a trapezoid that is not a parallelogram; a rhombus that is not a square; no parallel sides */
function modelGuided(m){
  OAOKit.lineBoard(m,{key:'g4-4-16-04-guided',mode:'band',
    rounds:[{pts:[[1,5],[8,5],[7,1],[2,2]],drag:true,goal:'trap1',task:'<b>The bakery lot</b>: make it a trapezoid that is not a parallelogram.'},
            {pts:[[2,0],[6,2],[8,6],[2,5]],drag:true,goal:'rhomb',task:'<b>The garden lot</b>: make it a rhombus that is not a square.'},
            {pts:[[1,1],[5,1],[7,4],[1,4]],drag:true,goal:'none',task:'<b>The pond lot</b>: make it a quadrilateral that is not a trapezoid at all.',
             yes:'No parallel sides at all: it is only a quadrilateral.'}]});
}
/* Lesson · Job 2: name three lots: a trapezoid with two right angles, a slanted parallelogram (sides not equal), a kite */
function modelTable(m){
  OAOKit.lineBoard(m,{key:'g4-4-16-04-table',mode:'band',
    rounds:[{pts:[[1,1],[5,1],[8,4],[1,4]],names:true,task:'<b>The bus lot.</b>'},
            {pts:[[2,0],[6,2],[7,5],[3,3]],names:true,task:'<b>The fountain lot</b>, on a slant.'},
            {pts:[[4,0],[6,2],[4,6],[2,2]],names:true,task:'<b>The kite lot.</b>',yes:'Best name: quadrilateral. No pair of parallel sides, so no other name fits.'}],
    onDone:function(){setJob('j2',m);}});
  if(done('g4-4-16-04-table'))setJob('j2',m);
}
/* Lesson · Job 3: Leo's "all about 3 long" lot: a parallelogram whose sides only look equal */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Leo\'s note: "Every side looks about 3 long, so this lot is a rhombus."';m.appendChild(c);
  OAOKit.lineBoard(sub(m),{key:'g4-4-16-04-fix',mode:'band',
    rounds:[{pts:[[2,1],[5,2],[5,5],[2,4]],names:true,task:'<b>The well lot.</b> Test the sides with the compass before you name it.',
      yes:'Best name: parallelogram. The compass shows it: the slanted sides are a little longer than the straight ones. Close, but not equal. Not a rhombus.'}],
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: build a lot with exactly 2 right angles, then name it */
function modelProve(m){
  OAOKit.lineBoard(m,{key:'g4-4-16-04-prove',mode:'band',
    rounds:[{pts:[[1,1],[6,1],[7,5],[2,4]],drag:true,goal:'two',names:true,task:'<b>The corner lot</b>: exactly 2 right angles.'}]});
}
/* Show What You Know · the optional bonus */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): counting clues</div><p>Think about the names and their needs.</p>';
  OAOKit.asks(sub(wrap),'g4-4-16-04-bonus',[
    {q:'How many sides does every quadrilateral have?',a:'4',hint:'Quad means four.'},
    {q:'A trapezoid needs at least how many pairs of parallel sides?',a:'1',hint:'At least one pair. It may have more.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.16.04', key:'g4-4-16-04', title:'Quadrilaterals', unit:16, level:'One Tile, Two Names', standard:'MA.3.GR.1.2', boss:null,
  problem:{title:'The Last Lots',text:'Each job names lots for the class model town. Each job below uses today\'s math.',jobWord:'Model town job',jobsTitle:'Model town jobs'},
  jobs:[
    {id:'j1',t:'Name the river lot',w:'Warm-Up · Does It Get a Bench?',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Name the last three lots',w:'Lesson · Name the Lots',go:'#mk-table',tab:'learn',coins:0},
    {id:'j3',t:'Fix Leo\'s note',w:'Lesson · Leo\'s Note',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .lb-wrap',i:0,rungs:['Compare each side with the side across from it. Same steps, same direction: drag an arrow onto both.',
      'Drop the set square on each corner, and the compass on two sides that touch.',
      'Hang every name whose needs the lot meets. A trapezoid needs at least one pair of parallel sides.']},
    {sel:'#mk-guided .lb-wrap',i:0,rungs:['Drag one corner at a time, then mark the lot again.',
      'To make two sides parallel, give them the same steps.',
      'To make sides equal, give them the same two numbers, like over 2, up 1 and over 1, up 2. The compass will tell you.']},
    {sel:'#mk-table .lb-wrap',i:0,inside:false,rungs:['Mark the parallel sides first. They decide trapezoid and parallelogram.',
      'Then test the corners with the set square and the sides with the compass.',
      'Hang every name that fits. The one that tells the most goes on top.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Looking is not measuring.',
      'Open the compass to one side, then drop it on the next side.',
      'If it doesn\'t fit, the sides aren\'t equal. Is it still a rhombus?']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['Check what each name needs.',
      'Which name needs 4 right angles and 4 equal sides?',
      'The best name is the one that tells the most.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['What does a trapezoid need?',
      'At least one pair of parallel sides.',
      'The kite has no parallel sides. Does it meet the need?']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','side','slant','parallel','corner','lot','same']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','bench','trapezoid','name']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['felix','hazel','atlas','cora','clue','steps','bench','names']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['looks','look','about 3','leo','not equal','eyes']},
                                 {label:'the fix',words:['compass','steps','parallelogram','not a rhombus','different','longer','shorter']}]},
    'journal-big':{min:12,chips:[{label:'the clues',words:['clue','parallel','right angle','equal','square corner']},
                                 {label:'many names',words:['every name','more than one','many names','also','too','best name']},
                                 {label:'an example of your own',words:['window','door','tile','book','kite','table','lot','screen','paper']}]},
    'journal-prove':{min:12,chips:[{label:'the clues',words:['right angle','parallel','equal','pair','2','1']},
                                   {label:'the names',words:['trapezoid','quadrilateral','name','best']},
                                   {label:'why',words:['because','needs','at least','so']}]}},
  bigIdea:'Name a four-sided shape by three clues: pairs of parallel sides, right angles, and equal sides. A shape gets every name whose needs it meets, so one shape can have many names. The best name is the one that tells the most.',
  words:[{w:'quadrilateral',d:'a flat shape with 4 straight sides'},
         {w:'trapezoid',d:'a quadrilateral with at least one pair of parallel sides'},
         {w:'parallelogram',d:'a quadrilateral with two pairs of parallel sides'},
         {w:'rhombus',d:'a quadrilateral with 4 equal sides'},
         {w:'best name',d:'the name that fits and tells the most about the shape'}],
  intendedWrong:['so this lot is a rhombus'],
  models:{think:bind(modelThink),guided:bind(modelGuided),table:bind(modelTable),fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/16-04/", "clips": {"26823b10": "wafa-26823b10.mp3?v=0bf116ca", "1dfd8028": "wafa-1dfd8028.mp3?v=e8e20818", "b2e1b418": "wafa-b2e1b418.mp3?v=4dd672b0", "f5337efc": "wafa-f5337efc.mp3?v=02a2fcf8", "7a5c644c": "wafa-7a5c644c.mp3?v=f6cf689c", "f6dd60c7": "wafa-f6dd60c7.mp3?v=4d87f3be", "9faf875e": "wafa-9faf875e.mp3?v=0324fa14", "f3661600": "wafa-f3661600.mp3?v=cedcccfe", "562a0329": "wafa-562a0329.mp3?v=5aa87554", "a6c82662": "wafa-a6c82662.mp3?v=c0c2b473", "4f58521e": "wafa-4f58521e.mp3?v=cf4df0ea", "d707489b": "wafa-d707489b.mp3?v=57c66db7", "2e6f75cb": "layla-2e6f75cb.mp3?v=bf302b72", "23cb54d9": "layla-23cb54d9.mp3?v=66b7bd79", "83a099d8": "layla-83a099d8.mp3?v=ffeb9232", "6e1a2b08": "layla-6e1a2b08.mp3?v=22fe20e8", "02737030": "layla-02737030.mp3?v=ca262e50"}};

/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/16-03 — edit there, not here */
window.PQ_VIDEO={"lesson": "16.03", "grade": 4, "prefix": "g4math-16-03", "manifestKey": "g4math-16-03", "title": "Drawing Perpendicular and Parallel Lines", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: count a segment's steps; same steps make parallel; swap and flip make perpendicular; slide a set square along a ruler (produced: Claire + Abu'l-Wafa)", "title": "Drawing With Steps", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Count the steps", "tag": "👣", "title": "Over, then up or down", "col": "#E0703A", "body": "Count from the left end."}, {"label": "Same steps, or swap and flip", "tag": "∥ ⊥", "title": "Parallel or perpendicular", "col": "#1A6B8E", "body": "Same steps: parallel. Swap and flip: perpendicular."}, {"label": "Slide the set square", "tag": "📐", "title": "No dots", "col": "#2DB87A", "body": "Slide it along a ruler."}], "script": "[Abu'l-Wafa] Peace be with you. Finding parallel and perpendicular lines is good. Today you draw them yourself, exactly, with no guessing.\n\n[ON SCREEN: Count the steps]\nOn dot paper, every step between dots is the same size. So describe a segment by its steps. Start at its left end. Count the dots over, then the dots up or down. This one goes over 5, up 3.\n\n[ON SCREEN: Same steps, or swap and flip]\nTo draw a parallel segment, put your pencil on a new dot and use the same steps: over 5, up 3. Same steps, same direction, so the two never meet.\n\nTo draw a perpendicular segment, swap the two numbers: over 3, up 5. Careful! That leans the wrong way. Now flip one direction: over 3, down 5. Check the corner. It is square.\n\n[ON SCREEN: Slide the set square]\nNo dots? Then use the carpenters' way. Hold a ruler still and slide a set square along it. Its edges stay square to the ruler the whole way, so every line you draw along the same edge is parallel.\n\nYour turn: draw the streets of the model town."}}};
/* Lesson 4.16.03 · Drawing Perpendicular and Parallel Lines · the classical-guide layer (Abu'l-Wafa, pictured with the
   craftsmen of Baghdad). On dot paper a segment is described by its steps (from its left end: dots over, then dots up or
   down). Same steps make parallel; swap the numbers and flip one direction to make perpendicular. No dots: slide a set
   square along a ruler.
   Centerpiece: OAOKit.lineBoard ('dots': press on a dot and drag the pencil to another dot, then type both segments'
   steps, which are never shown; 'slide': the ruler, the set square slid along it, the pencil drawn along its edge).
   Windows: Layla's squared tile (count the squares), the plain panel (the carpenters' sliding square), her swapped
   corner, the finished frame. The IP wins.
   Honest history: Abu'l-Wafa (940-998) wrote, after 990, a book of the geometric constructions craftsmen need, including
   how to draw a line perpendicular to another and a line parallel to it. The windows picture one of his meetings with
   the artisans; the scenes are imagined. Layla is made up. */
var CW_DATA = {
  key:'g4-4-16-03', room:'baghdad',
  place:{t1:'BAGHDAD · ABOUT 990'},
  windows:{
    /* Warm-Up opener: a tile scratched into little squares; carve a second line beside the first by counting squares. */
    grid:{title:'Square by Square', sub:'The squared tile', play:'Into the workshop',
      alt:'The craftsmen\'s workshop in Baghdad. On the bench lies a tile scratched into rows of little squares, with one dark line carved across it on a slant.',
      people:['wafa'],
      objects:[{id:'tile',kind:'segs',x:118,y:78,w:52,h:28,
        segs:[[120,80,168,80,'#c9b48a'],[120,88,168,88,'#c9b48a'],[120,96,168,96,'#c9b48a'],[120,104,168,104,'#c9b48a'],
              [120,80,120,104,'#c9b48a'],[128,80,128,104,'#c9b48a'],[136,80,136,104,'#c9b48a'],[144,80,144,104,'#c9b48a'],[152,80,152,104,'#c9b48a'],[160,80,160,104,'#c9b48a'],[168,80,168,104,'#c9b48a'],
              [120,104,160,88]],name:'the squared tile'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'panel',label:'The tile panel',x:20,y:24,w:56,h:60,zoom:1.5,
         card:'<b class="h">The tile panel</b>Tiles in true rows. Every line on them was drawn before it was carved.',
         lines:['Every line on these tiles was drawn before it was carved.']},
        {id:'board',label:'The dust board',x:226,y:64,w:52,h:36,zoom:1.5,
         card:'<b class="h">The dust board</b>A tray of fine sand to draw in with a stick. Wipe it smooth and draw again.',
         lines:['A tray of fine sand to draw in. Wipe it, and draw again.']}],
      script:[
        {narr:'Picture Abu\'l-Wafa, about the year 990, meeting again with the craftsmen of Baghdad.'},
        {w:'wafa',t:'Peace be with you. You have found square corners and lines that never meet. Today you draw them.'},
        {explore:{need:2}},
        {enter:'layla'},
        {w:'layla',t:'Master, my tile is scratched into little squares, and one line is carved across it. I must carve a second line beside it, so they never meet.'},
        {focus:['tile']},{tags:['tile:name']},
        {w:'wafa',t:'Your eye will drift, Layla. But the squares will not. How can they help you?',wonder:'What could you count on the squares?'},
        {prompt:'Layla must carve a second line that never meets the first. How can the little squares help her?',save:'predict',choice:[
          {id:'count',say:'Count the first line\'s squares across and up. Start somewhere new and count the same.',then:[{w:'wafa',t:'Yes. The same count makes the same slant.'}]},
          {id:'eye',say:'Start a little lower and copy the slant by eye.',then:[{w:'wafa',t:'An eye drifts a little with every square. Count instead.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'wafa',t:'Then count the squares the first line crosses. That will tell you.'}]}]},
        {w:'wafa',t:'The model town\'s map is on dot paper. It has the same question. Try it there.'}],
      end:{task:'Elm Street is drawn on the town\'s dot paper. Draw Oak Street <b>parallel</b> to it, and Ash Street <b>perpendicular</b> to it.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the map ↓'}}},

    /* Lesson, before Job 2: no squares to count; the carpenters slide a square along a straightedge. */
    slide:{title:'The Carpenters\' Way', sub:'No squares to count', play:'Back to the bench',
      alt:'Layla holds up a plain wooden panel with one line drawn on it and no squares. On the bench lie a straightedge and a carpenter\'s square, a triangle with one square corner.',
      people:['wafa','layla'],
      objects:[{id:'tools',kind:'segs',x:118,y:74,w:76,h:30,
        segs:[[120,100,192,100,'#8a6a2a'],[120,103,192,103,'#8a6a2a'],[150,100,150,78,'#2f6f8c'],[150,78,172,100,'#2f6f8c'],[150,99,172,99,'#2f6f8c']],
        name:'a straightedge and a square'}],
      script:[
        {w:'layla',t:'Master, this panel is plain wood. No squares to count. How do I draw a line square to this one?'},
        {w:'wafa',t:'The carpenters have a quick way. Lay a straightedge along your line, and hold it still.'},
        {focus:['tools']},{tags:['tools:name']},
        {w:'wafa',t:'Now set the square against it, and slide the square along the straightedge until its edge reaches your mark. Draw along that edge.'},
        {w:'layla',t:'Its edge stays square to the straightedge the whole way!'},
        {w:'wafa',t:'And every line you draw along that same edge runs the same way. Slide and draw again, and you have parallels.',wonder:'Why does the edge stay square as it slides?'}],
      end:{task:'The park plan is on plain paper. Slide the set square along the ruler to draw each new path.',
        go:{tab:'learn',sel:'#mk-table',label:'Go to the park plan ↓'}}},

    /* Lesson, before Find and Fix: Layla swaps the counts but forgets to flip. */
    proof:{title:'Swap and Flip', sub:'A corner that isn\'t square', play:'Back to the bench',
      alt:'Layla points at two lines drawn in the dust board that meet at a corner. The corner is too narrow to be square.',
      people:['wafa','layla'],
      objects:[{id:'two',kind:'segs',x:229,y:64,w:32,h:31,segs:[[232,92,257,82],[232,92,242,67,'#9e4552']],name:'Layla\'s corner'}],
      script:[
        {w:'layla',t:'Master, for a square corner I swapped the counts: the squares across became the squares up. But this corner is too narrow.'},
        {focus:['two']},{tags:['two:name']},
        {w:'wafa',t:'Swapping alone tips the line the wrong way. A square corner is a quarter turn. Swap the counts, and then flip one direction.'},
        {w:'layla',t:'So where it went up, I go down. Now the corner fits the square!'},
        {w:'wafa',t:'Swap, then flip. Swapping alone only fools the eye.',wonder:'Which way would the line go if you flipped the other count instead?'}],
      end:{task:'Leo swapped the steps and called his road perpendicular. Check it on the dots and fix his note.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to Leo\'s note ↓'}}},

    /* Show What You Know, at the end: honest history and the step to quadrilaterals. */
    wrap:{title:'A True Frame', sub:'The frame is carved', play:'Back to the bench',
      alt:'Evening in the workshop. Layla holds up a tile frame on a slant: two pairs of parallel sides meeting at square corners. Abu\'l-Wafa writes at the bench.',
      people:['wafa','layla'],
      objects:[{id:'frame',kind:'segs',x:142,y:68,w:52,h:52,segs:[[146,96,170,72],[170,72,190,92],[190,92,166,116,'#9e4552'],[166,116,146,96,'#9e4552']],name:'Layla\'s frame'}],
      script:[
        {w:'layla',t:'Master, my frame is done. Two pairs of parallel sides, and every corner square. I counted, swapped and flipped.'},
        {card:'<b class="h">Honest history</b><span class="hand">Abu\'l-Wafa\'s book for craftsmen shows,<br>step by step, how to draw a line square<br>to another, and a line parallel to it.</span>'},
        {focus:['frame']},{tags:['frame:name']},
        {w:'wafa',t:'Parallel sides and square corners. Put them together, and you make shapes.'},
        {w:'layla',t:'Squares, and shapes like squares?'},
        {w:'wafa',t:'A whole family of them. Soon.'}],
      end:{lead:'📜 Drawn by your own hand',task:'You drew perpendicular and parallel lines. Next, after the Concept Check: four-sided shapes and their family.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'wafa',name:'Abu\'l-Wafa',role:'Geometer of Baghdad',
    hello:'Peace be with you! Up here if you need me. Today you draw exact lines.',
    top:'Peace be with you!',bottom:'Well done!',
    decor:[{at:0.45,kind:'compass',say:'My compass and straightedge: a craftsman draws nothing by guessing.'}],
    tabs:{
      warmup:{say:'Warm up first. Then draw Elm Street\'s neighbors.',
        ask:[{q:'What are steps?',a:'How a segment moves on dot paper: from its left end, the dots over, then the dots up or down.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Same steps, or swap and flip?',
        ask:[{q:'How do I check a perpendicular?',a:'Swap the two numbers, then flip one direction. Up becomes down.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Quick facts to warm up your counting.',
        ask:[{q:'How many right angles does a set square have?',a:'One. Its other two corners are smaller.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s model town jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Press on a dot and drag the pencil. Then count the steps of both streets.',
        ask:[{q:'How do I draw?',a:'Press on a dot and drag to another dot. To draw again, just drag again.'},
             {q:'Where do I start counting?',a:'At the left end of the segment. Count the dots over, then the dots up or down.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Two of these must start at a red ring. Start your pencil there.',
        ask:[{q:'What about a flat street?',a:'A flat street goes up 0. A street square to it goes straight up: over 0.'}]},
      {sel:'#mk-key',say:'These are my rules for drawing.',
        ask:[{q:'What does ⊥ mean?',a:'Is perpendicular to. AB ⊥ CD says AB and CD meet at a square corner.'}]},
      {sel:'#mk-worked',say:'The map maker\'s chart. Read across each row.',
        ask:[{q:'Why is the doubled one parallel?',a:'Doubling both steps keeps the same slant. It is just a longer segment.'}]},
      {sel:'#mk-table',say:'No dots here. Use the ruler and the set square.',
        ask:[{q:'Which tool moves?',a:'The set square slides. The ruler stays still, holding it straight.'}]},
      {sel:'#mk-fix',say:'Leo swapped the steps. Did he flip one?',
        ask:[{q:'What did he get wrong?',a:'He swapped the numbers but didn\'t flip a direction, so the corner is not square.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Same steps make parallel. Swap the numbers and flip one direction to make perpendicular.'}]},
      {sel:'#mk-prove',say:'Prove it! Draw the lot\'s sides, then explain.',
        ask:[{q:'What makes a good proof?',a:'The steps you counted for AB, the steps of each new side, and the rule you used for each.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}

/* Warm-Up · Think: Elm Street goes over 5, up 2: draw Oak Street parallel, then Ash Street perpendicular */
function modelThink(m){
  OAOKit.lineBoard(m,{key:'g4-4-16-03-think',mode:'dots',
    todo:'<b>Elm Street</b> is the dark segment. Draw with the pencil, then count the steps.',
    rounds:[{ab:[2,7,7,5],want:'para',task:'<b>Oak Street</b> runs beside Elm Street and never meets it. Draw it anywhere on the map.'},
            {ab:[2,7,7,5],want:'perp',task:'<b>Ash Street</b> crosses Elm Street\'s line at a square corner. Draw it anywhere on the map.'}],
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-16-03-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={count:'Before you drew, you said to count the squares and count the same. You were right!',
            eye:'Before you drew, you thought copying by eye would be enough.',
            unsure:'Before you drew, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 Elm Street\'s two neighbors, drawn</div>'
    +'<p style="text-align:center;font-weight:800;">Oak Street used the same steps as Elm Street, so they never meet. Ash Street swapped the numbers and flipped one direction, so it meets Elm Street\'s line at a square corner.</p>'
    +'<p class="cw-same-q"><b>Think:</b> why isn\'t swapping the numbers enough on its own?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-16-03-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Abu\'l-Wafa:</b> '+PRED[pr.id]+' Counting never drifts. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'wafa',true);}
  (function wait(){if(done('g4-4-16-03-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: parallel to CD (over 6, up 1); perpendicular to EF at E (over 4, up 3); perpendicular to a flat GH at H */
function modelGuided(m){
  OAOKit.lineBoard(m,{key:'g4-4-16-03-guided',mode:'dots',
    rounds:[{ab:[1,6,7,5],names:['C','D'],want:'para',task:'<b>Street 1</b>: draw Lake Street parallel to CD.'},
            {ab:[4,6,8,3],names:['E','F'],from:0,want:'perp',task:'<b>Street 2</b>: draw Bridge Street perpendicular to EF, starting at E.'},
            {ab:[3,7,9,7],names:['G','H'],from:1,want:'perp',task:'<b>Street 3</b>: GH is flat. Draw Tower Street perpendicular to GH, starting at H.',
             yes:'Flat and straight up: a square corner. One number is 0, so there was nothing to flip.'}]});
}
/* Lesson · Job 2: no dots; the set square slid along a ruler: a path square to Long Road through the fountain, then a path
   beside the canal through the gate */
function modelTable(m){
  OAOKit.lineBoard(m,{key:'g4-4-16-03-table',mode:'slide',height:330,
    rounds:[{line:[30,250,300,215],pt:[180,140],name:'P',want:'perp',task:'<b>Path 1</b>: from the fountain (P) straight to Long Road, at a square corner.'},
            {line:[40,285,290,250],pt:[150,185],name:'P',want:'para',task:'<b>Path 2</b>: through the gate (P), beside the canal, never meeting it.'}],
    onDone:function(){setJob('j2',m);}});
  if(done('g4-4-16-03-table'))setJob('j2',m);
}
/* Lesson · Job 3: Leo swapped Hill Road's steps (over 1, up 5) but didn't flip; draw the real perpendicular from B */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Leo\'s note: "I swapped the steps, so my road is perpendicular to Hill Road."';m.appendChild(c);
  OAOKit.lineBoard(sub(m),{key:'g4-4-16-03-fix',mode:'dots',
    rounds:[{ab:[5,8,6,3],from:1,want:'perp',task:'<b>Hill Road</b> is AB. Draw the road that really is perpendicular to it, starting at B.',
      yes:'Swap and flip: a square corner at B. Leo swapped, but he never flipped.'}],
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: a corner lot; AB goes over 6, up 5: a side perpendicular at B, then a side parallel */
function modelProve(m){
  OAOKit.lineBoard(m,{key:'g4-4-16-03-prove',mode:'dots',
    rounds:[{ab:[1,8,7,3],from:1,want:'perp',task:'<b>Side 2</b>: perpendicular to AB, starting at B.'},
            {ab:[1,8,7,3],want:'para',task:'<b>Side 3</b>: parallel to AB.'}]});
}
/* Show What You Know · the optional bonus */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): flat and straight up</div><p>Think about steps with a 0 in them.</p>';
  OAOKit.asks(sub(wrap),'g4-4-16-03-bonus',[
    {q:'A flat segment goes over 7, up 0. A segment perpendicular to it goes over how many dots?',a:'0',hint:'A segment square to a flat one goes straight up and down.'},
    {q:'How many square corners does a set square have?',a:'1',hint:'Look at the set square: one corner is square, and the other two are smaller.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.16.03', key:'g4-4-16-03', title:'Drawing Perpendicular and Parallel Lines', unit:16, level:'Square by Square', standard:'MA.3.GR.1.1', boss:null,
  problem:{title:'The Final Town Map',text:'Each job draws streets and paths for the class model town. Each job below uses today\'s math.',jobWord:'Model town job',jobsTitle:'Model town jobs'},
  jobs:[
    {id:'j1',t:'Draw Elm Street\'s two neighbors',w:'Warm-Up · Elm Street\'s Neighbors',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Slide the set square for the park paths',w:'Lesson · No Dots? Slide the Set Square',go:'#mk-table',tab:'learn',coins:0},
    {id:'j3',t:'Fix Leo\'s note',w:'Lesson · Leo\'s Note',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .lb-wrap',i:0,rungs:['Press on a dot, then drag the pencil to another dot.',
      'Count Elm Street from its left end: the dots over, then the dots up.',
      'Parallel: the same steps from a new dot. Perpendicular: swap the numbers, then flip one direction.']},
    {sel:'#mk-guided .lb-wrap',i:0,rungs:['Count the dark segment\'s steps first.',
      'For a segment that starts at a red ring, press on that dot first.',
      'A flat segment goes up 0. A segment square to it goes straight up: over 0.']},
    {sel:'#mk-table .lb-wrap',i:0,inside:false,rungs:['Read the hand note under the paper. It tells you which tool comes next.',
      'Hold the ruler still. Only the set square slides along it.',
      'When the edge passes through the red dot, drag the pencil along that edge.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Count Hill Road\'s steps.',
      'Leo swapped the numbers. Did he flip a direction?',
      'Keep the swap, and flip one direction: if it went up, make it go down.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['Perpendicular: swap and flip.',
      'Swap over 4, up 5: the 4 and the 5 trade places.',
      'Flip one direction: the up becomes down. How many down?']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['Parallel: the same steps, or the same steps doubled.',
      'Twice as long means double both steps.',
      'Over 3 became over 6. What does up 4 become?']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','dot','slant','over','up','left','street']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','meet','parallel','perpendicular']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['felix','hazel','atlas','cora','steps','swap','flip','staircase','count']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['swap','swapped','didn\'t flip','did not flip','leo','wrong way','not square']},
                                 {label:'the fix',words:['flip','down','over 5','square','perpendicular','corner']}]},
    'journal-big':{min:12,chips:[{label:'same steps',words:['same steps','parallel','never meet']},
                                 {label:'swap and flip',words:['swap','flip','perpendicular','square corner','set square']},
                                 {label:'an example of your own',words:['street','road','map','window','tile','floor','paper','frame','over']}]},
    'journal-prove':{min:12,chips:[{label:'the steps',words:['over','up','down','steps','counted','6','5']},
                                   {label:'perpendicular',words:['swap','flip','perpendicular','square corner']},
                                   {label:'parallel',words:['same steps','parallel','never meet']}]}},
  bigIdea:'To draw exactly, count steps: from a segment\'s left end, the dots over, then the dots up or down. The same steps make a parallel segment. Swap the numbers and flip one direction to make a perpendicular segment. With no dots, slide a set square along a ruler.',
  words:[{w:'dot paper',d:'paper with dots in even rows and columns; every step between dots is the same size'},
         {w:'steps',d:'how a segment moves from its left end: the dots over, then the dots up or down'},
         {w:'set square',d:'a triangle ruler with one square corner'},
         {w:'parallel',d:'lines that never meet, however far they go'},
         {w:'perpendicular',d:'lines that meet at a right angle, a square corner'}],
  intendedWrong:['my road is perpendicular to Hill Road'],
  models:{think:bind(modelThink),guided:bind(modelGuided),table:bind(modelTable),fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/16-03/", "clips": {"b4d59d1a": "wafa-b4d59d1a.mp3?v=d3c6bf92", "b1b0b10c": "wafa-b1b0b10c.mp3?v=0778c94b", "6e9cb075": "wafa-6e9cb075.mp3?v=58e90ee6", "8f56eda2": "wafa-8f56eda2.mp3?v=5eccc9dd", "e7541f97": "wafa-e7541f97.mp3?v=7e9c3888", "0f753c10": "wafa-0f753c10.mp3?v=6e6b0525", "6b0dbdc4": "wafa-6b0dbdc4.mp3?v=f55a709a", "8ca6e50a": "wafa-8ca6e50a.mp3?v=1aa818fa", "b52a2b14": "wafa-b52a2b14.mp3?v=d6faa1d9", "a62bfc8f": "wafa-a62bfc8f.mp3?v=0ccc769c", "a54d29e8": "wafa-a54d29e8.mp3?v=c9f24b7b", "abb43966": "wafa-abb43966.mp3?v=e49e187a", "387feeba": "wafa-387feeba.mp3?v=61ae3fea", "e0e2ce5b": "wafa-e0e2ce5b.mp3?v=92c01458", "d707489b": "wafa-d707489b.mp3?v=7d352526", "481adc07": "layla-481adc07.mp3?v=db2d95b9", "53277816": "layla-53277816.mp3?v=49604805", "689976eb": "layla-689976eb.mp3?v=535e08c8", "2718dcc6": "layla-2718dcc6.mp3?v=b4bcb067", "8bdb0adf": "layla-8bdb0adf.mp3?v=4f4f9324", "870f0e4c": "layla-870f0e4c.mp3?v=c7a0249b", "dbd44f13": "layla-dbd44f13.mp3?v=84ab34e7"}};

/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/16-02 — edit there, not here */
window.PQ_VIDEO={"lesson": "16.02", "grade": 4, "prefix": "g4math-16-02", "manifestKey": "g4math-16-02", "title": "Parallel Lines", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: parallel lines never meet; measure the gap at two places; two lines perpendicular to one line are parallel (produced: Claire + Abu'l-Wafa)", "title": "Lines That Never Meet", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Measure twice", "tag": "∥", "title": "The same gap everywhere", "col": "#E0703A", "body": "Same gap: parallel."}, {"label": "Square to one line", "tag": "⊥⊥", "title": "Two perpendiculars", "col": "#1A6B8E", "body": "Both square to one line: parallel."}], "script": "[Abu'l-Wafa] Peace be with you. A tile-maker's border must run true across a whole wall. Its two edges must never meet. Here is how to be sure.\n\n[ON SCREEN: Measure twice]\nParallel lines never meet, however far they go. You cannot draw forever to check. So measure the gap instead. Lay a ruler square to the first line, with its zero on the line, and read where the second line crosses it.\n\nNow move far along the line and measure again. The same gap at both places? Then the lines are parallel. A gap that grows or shrinks means the lines lean together, and somewhere they meet, even if it is past the edge of the page.\n\n[ON SCREEN: Square to one line]\nHere is another way to know. If two lines both meet a third line at square corners, they are parallel to each other.\n\nWe mark parallel sides with matching arrows, and write AB is parallel to CD.\n\nYour turn: measure the rails of the model town."}}};
/* Lesson 4.16.02 · Parallel Lines · the classical-guide layer (Abu'l-Wafa, pictured with the craftsmen of Baghdad)
   Parallel lines never meet: the gap, measured square to one line, is the same everywhere. Not crossing on the page is not
   the same as parallel. Two lines perpendicular to one line are parallel. Arrow marks; AB ∥ CD.
   Centerpiece: OAOKit.lineBoard ('para': drag the centimeter ruler onto a line, read and type the gap at two places;
   'arrows': drag arrow marks onto every side with a parallel partner).
   Windows: Layla's long tile strip; will its edges ever meet? (the same move as the town's railway). The IP wins.
   Honest history: Abu'l-Wafa (940-998) wrote, after 990, a book of the geometric constructions craftsmen need, including
   how to draw a line parallel to another. The windows picture one of his meetings with the artisans; the scenes are
   imagined. Layla is made up. */
var CW_DATA = {
  key:'g4-4-16-02', room:'baghdad',
  place:{t1:'BAGHDAD · ABOUT 990'},
  windows:{
    /* Warm-Up opener: a long tile strip; are its edges parallel? */
    strip:{title:'Two Edges', sub:'The long tile strip', play:'Into the workshop',
      alt:'The craftsmen\'s workshop in Baghdad: the tile panel, the lattice screen, the arched window, the bench and the dust board. On the bench lies a long, thin strip of tile with two long edges.',
      people:['wafa'],
      objects:[{id:'strip',kind:'segs',x:110,y:84,w:84,h:16,segs:[[110,88,194,86],[110,98,194,97,'#9e4552']],name:'the tile strip'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'screen',label:'The lattice screen',x:92,y:20,w:60,h:56,zoom:1.5,
         card:'<b class="h">The lattice screen</b>Wooden bars in rows that run side by side, the same gap all the way along.',
         lines:['Wooden bars side by side, the same gap all the way along.']},
        {id:'board',label:'The dust board',x:226,y:64,w:52,h:36,zoom:1.5,
         card:'<b class="h">The dust board</b>A tray of fine sand to draw in with a stick. Wipe it smooth and draw again.',
         lines:['A tray of fine sand to draw in. Wipe it, and draw again.']}],
      script:[
        {narr:'Picture Abu\'l-Wafa, about the year 990, meeting again with the craftsmen of Baghdad.'},
        {w:'wafa',t:'Peace be with you. Yesterday, square corners. Today, lines that never meet.'},
        {explore:{need:2}},
        {enter:'layla'},
        {w:'layla',t:'Master, I cut a long strip of tile for a border. Its two edges look like they run side by side.'},
        {focus:['strip']},{tags:['strip:name']},
        {w:'wafa',t:'Look closely, Layla. If the border went on and on, across the whole wall, would its edges ever meet?',wonder:'How can you tell without drawing forever?'},
        {prompt:'The two edges of Layla\'s strip look side by side. How can you be sure they never meet?',save:'predict',choice:[
          {id:'gap',say:'Measure the gap at both ends. The same gap means they never meet.',then:[{w:'wafa',t:'Yes. Measure, and trust the measuring.'}]},
          {id:'look',say:'They look side by side, so they never meet.',then:[{w:'wafa',t:'Eyes are easily fooled. A tiny lean adds up over a long wall. Measure.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'wafa',t:'Then measure the gap in two places. That will tell you.'}]}]},
        {w:'wafa',t:'The model town\'s railway has the same question. Try it there.'}],
      end:{task:'The planners drew two railway ideas. Measure the gaps: which pair of rails will <b>never meet</b>?',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the railway ↓'}}},

    /* Lesson, before Find and Fix: lines that don't cross on the board, yet aren't parallel. */
    proof:{title:'Off the Edge', sub:'Not crossing is not enough', play:'Back to the bench',
      alt:'Layla points at two lines drawn across the dust board. They don\'t cross on the board, but one leans toward the other.',
      people:['wafa','layla'],
      objects:[{id:'two',kind:'segs',x:230,y:70,w:44,h:24,segs:[[232,74,272,77],[232,90,272,84,'#9e4552']],name:'two lines in the sand'}],
      script:[
        {w:'layla',t:'Master, these two lines don\'t cross anywhere on the board. So they must be parallel.'},
        {focus:['two']},{tags:['two:name']},
        {w:'wafa',t:'The board ends. The lines do not. Measure the gap at this end, then at that end.'},
        {w:'layla',t:'Here the gap is wide, and there it is narrow. They are leaning together!'},
        {w:'wafa',t:'So past the edge of the board, they meet. Not crossing on the board is not the same as never meeting.',wonder:'How far past the edge would they meet?'}],
      end:{task:'Leo wrote that two park paths are parallel because they don\'t cross. Measure the gaps and fix his note.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to Leo\'s note ↓'}}},

    /* Show What You Know, at the end: honest history and the step to drawing lines. */
    wrap:{title:'True Rows', sub:'The border goes up', play:'Back to the bench',
      alt:'Evening in the workshop. Layla sets border tiles in a long straight row while Abu\'l-Wafa writes at the bench.',
      people:['wafa','layla'],
      objects:[{id:'rails',kind:'segs',x:140,y:76,w:70,h:24,segs:[[140,80,210,80],[140,96,210,96,'#9e4552']],name:'parallel edges'}],
      script:[
        {w:'layla',t:'Master, I measured my strip at both ends: the same gap. The border will run true across the whole wall.'},
        {card:'<b class="h">Honest history</b><span class="hand">Abu\'l-Wafa\'s book for craftsmen shows<br>how to draw a line parallel to another,<br>with only a straightedge and a compass.</span>'},
        {focus:['rails']},{tags:['rails:name']},
        {w:'wafa',t:'Finding parallel lines is good. Drawing them yourself is better.'},
        {w:'layla',t:'Will you show me how to draw them?'},
        {w:'wafa',t:'Tomorrow: square corners and true rows, drawn by your own hand.'}],
      end:{lead:'📜 Lines that never meet',task:'You found parallel lines. Next: draw perpendicular and parallel lines yourself.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'wafa',name:'Abu\'l-Wafa',role:'Geometer of Baghdad',
    hello:'Peace be with you! Up here if you need me. Today: lines that never meet.',
    top:'Peace be with you!',bottom:'Well done!',
    decor:[{at:0.45,kind:'compass',say:'My compass and straightedge: with these, a craftsman draws true parallels.'}],
    tabs:{
      warmup:{say:'Warm up first. Then measure the railway.',
        ask:[{q:'What does parallel mean?',a:'Lines that never meet, however far they go. The gap stays the same.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Will they ever meet?',
        ask:[{q:'How do I check?',a:'Picture the gap at two places far apart. The same gap means parallel.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Quick facts about gaps and parallel sides.',
        ask:[{q:'Why do parallel lines cross 0 times?',a:'They never meet, however far they go.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s model town jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Lay the ruler on the dark rail, read the gap, then measure again far away.',
        ask:[{q:'How do I move the ruler?',a:'Drag it by its body. Drop its 0 end on the dark line; it turns square to the line.'},
             {q:'How do I read the gap?',a:'Find where the orange line crosses the ruler. The number there is the gap in centimeters.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'The last pair has a third street. Look at its corners.',
        ask:[{q:'Why are the square marks there?',a:'Both streets cross the grey street at square corners. Measure, and see what that means.'}]},
      {sel:'#mk-key',say:'These are my rules for parallel lines.',
        ask:[{q:'What does ∥ mean?',a:'Is parallel to. AB ∥ CD says AB and CD never meet.'}]},
      {sel:'#mk-worked',say:'Signs can have parallel sides too.',
        ask:[{q:'Why does the kite have none?',a:'No two of its sides run the same way. Stretched, any two of them would meet.'}]},
      {sel:'#mk-table',say:'Mark the parallel sides, then count the pairs.',
        ask:[{q:'What is a pair?',a:'Two sides that run the same way. Two arrows on parallel sides make one pair.'}]},
      {sel:'#mk-fix',say:'Leo thinks not crossing means parallel. Measure and see.',
        ask:[{q:'What did he get wrong?',a:'The gap shrinks, so past the edge of the map the paths meet. Not parallel.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Parallel lines never meet: the gap between them is the same everywhere.'}]},
      {sel:'#mk-prove',say:'Prove it! How can you tell lines never meet?',
        ask:[{q:'What makes a good proof?',a:'What you measured, the two gaps you read, and the rule: the same gap everywhere means parallel.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}

/* Warm-Up · Think: two railway ideas: a tilted pair with a 4 cm gap all along (parallel); 4 cm at one end, 7 cm at the other (not) */
function modelThink(m){
  OAOKit.lineBoard(m,{key:'g4-4-16-02-think',mode:'para',
    todo:'<b>Two railway ideas.</b> The dark line is one rail. Measure the gap to the orange rail at two places, far apart.',
    rounds:[{segs:[[60,220,400,150],[69,177,375,114]],para:true,task:'<b>Idea 1</b>: the rails climb the hill.',yes:'The same gap at both places: these rails never meet.'},
            {segs:[[60,220,400,220],[60,180,400,150]],para:false,task:'<b>Idea 2</b>: the rails cross the flat land.',yes:'The gap grows from one end to the other: these rails are not parallel. Going the other way, they would meet.'}],
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-16-02-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={gap:'Before you measured, you said the same gap at both ends means they never meet. You were right!',
            look:'Before you measured, you thought looking would be enough.',
            unsure:'Before you measured, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 Two railway ideas, measured</div>'
    +'<p style="text-align:center;font-weight:800;">Idea 1 keeps the same gap all along: its rails are parallel, even on a slant. Idea 2\'s gap changes, so its rails would meet.</p>'
    +'<p class="cw-same-q"><b>Think:</b> why measure at two places far apart, and not two places close together?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-16-02-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Abu\'l-Wafa:</b> '+PRED[pr.id]+' A tiny lean adds up over a long way. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'wafa',true);}
  (function wait(){if(done('g4-4-16-02-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: a tilted pair, 5 cm (yes); 5 cm closing to 4 cm (no); two streets both perpendicular to a third (yes) */
function modelGuided(m){
  OAOKit.lineBoard(m,{key:'g4-4-16-02-guided',mode:'para',
    rounds:[{segs:[[70,90,390,180],[72,143,361,224]],para:true,task:'<b>Pair 1</b>: Canal Road and River Road.'},
            {segs:[[60,210,400,210],[60,160,400,170]],para:false,task:'<b>Pair 2</b>: School Lane and Bell Lane. Look closely: they lean together only a little.'},
            {segs:[[120,40,120,260],[240,40,240,260]],decor:[[60,150,400,150]],sq:[[120,150,0,90],[240,150,0,90]],para:true,
             task:'<b>Pair 3</b>: Gate Street and Well Street both cross Mill Road (grey) at square corners.',
             yes:'The same gap at both places: parallel. Two streets square to the same street are parallel.'}]});
}
/* Lesson · Job 2: arrow marks on three tiles: a regular hexagon (3), a house shape (1), a regular pentagon (0) */
function modelTable(m){
  OAOKit.lineBoard(m,{key:'g4-4-16-02-table',mode:'arrows',
    rounds:[{pts:[[330,150],[280,63.4],[180,63.4],[130,150],[180,236.6],[280,236.6]],task:'<b>The hexagon tile</b>: six equal sides.',
             m:[{v:'6',text:'Count pairs, not sides. Two arrows on two parallel sides make one pair.'}]},
            {pts:[[140,250],[320,250],[320,150],[230,70],[140,150]],task:'<b>The house tile</b>, with a pointed roof.',
             m:[{v:'2',text:'Is the floor parallel to anything? Only the two walls run the same way.'}]},
            {pts:[[230,50],[325,119],[289,231],[171,231],[135,119]],task:'<b>The pentagon tile</b>: five equal sides.'}],
    onDone:function(){setJob('j2',m);}});
  if(done('g4-4-16-02-table'))setJob('j2',m);
}
/* Lesson · Job 3: Leo's paths that don't cross on the map: 6 cm closing to 4 cm (not parallel) */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Leo\'s note: "These paths are parallel. They don\'t cross."';m.appendChild(c);
  OAOKit.lineBoard(sub(m),{key:'g4-4-16-02-fix',mode:'para',
    rounds:[{segs:[[60,230,400,230],[60,170,400,190]],para:false,task:'Measure the gap between the two park paths near each end.',
      yes:'The gap shrinks from one end to the other, so past the edge of the map the paths meet. Not parallel.',
      no:'Look at your two readings again: is the gap really the same?'}],
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: two steep streets, 6 cm apart all along (parallel) */
function modelProve(m){
  OAOKit.lineBoard(m,{key:'g4-4-16-02-prove',mode:'para',
    rounds:[{segs:[[90,240,380,60],[73,180,334,18]],para:true,task:'Measure the two new streets at the edge of town.'}]});
}
/* Show What You Know · the optional bonus */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): never meeting</div><p>Think about parallel lines and shapes.</p>';
  OAOKit.asks(sub(wrap),'g4-4-16-02-bonus',[
    {q:'Two lines are parallel. How many times do they cross?',a:'0',hint:'Parallel lines never meet, however far they go.'},
    {q:'How many pairs of parallel sides does a square have?',a:'2',hint:'Top and bottom run the same way. What about the left and right sides?'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.16.02', key:'g4-4-16-02', title:'Parallel Lines', unit:16, level:'Two Edges', standard:'MA.3.GR.1.1', boss:null,
  problem:{title:'Lines That Never Meet',text:'Each job checks parallel lines for the class model town. Each job below uses today\'s math.',jobWord:'Model town job',jobsTitle:'Model town jobs'},
  jobs:[
    {id:'j1',t:'Measure the two railway ideas',w:'Warm-Up · Will They Meet?',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Mark the tiles\' parallel sides',w:'Lesson · Mark the Parallel Sides',go:'#mk-table',tab:'learn',coins:0},
    {id:'j3',t:'Fix Leo\'s note',w:'Lesson · Leo\'s Note',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .lb-wrap',i:0,rungs:['Drag the ruler by its body.',
      'Drop its 0 end on the dark rail. Read the number where the orange rail crosses the ruler, and type it.',
      'Measure again far along the rail. The same gap twice means parallel.']},
    {sel:'#mk-guided .lb-wrap',i:0,rungs:['Measure each pair at two places, far apart.',
      'A gap that changes even by 1 cm means the lines lean together.',
      'For the last pair, look at the square marks: both streets are perpendicular to the grey street.']},
    {sel:'#mk-table .lb-wrap',i:0,inside:false,rungs:['Find two sides that run the same way.',
      'Drag an arrow mark onto each of them.',
      'Count pairs: two parallel sides make one pair.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Not crossing on the map is not the same as never meeting.',
      'Measure the gap near each end.',
      'If the gap shrinks, the paths will meet past the edge of the map.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['Parallel lines keep the same gap.',
      'The gap at the bottom is 35 cm.',
      'The same gap everywhere: what is it at the top?']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['Picture Main Street, with two streets crossing it at square corners.',
      'Do the two streets lean toward each other?',
      'Two lines perpendicular to the same line are parallel.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','rail','gap','side by side','slant','close','far']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','meet','parallel']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['felix','hazel','atlas','cora','ruler','gap','track','equals','measure']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['cross','don\'t cross','do not cross','leo','map']},
                                 {label:'the fix',words:['gap','measure','shrink','smaller','meet','not parallel','6','4']}]},
    'journal-big':{min:12,chips:[{label:'never meet',words:['never meet','never cross','same gap','same distance','parallel']},
                                 {label:'check it',words:['measure','ruler','two places','both ends','gap','perpendicular']},
                                 {label:'an example of your own',words:['track','rail','ladder','road','street','shelf','lines on paper','window']}]},
    'journal-prove':{min:12,chips:[{label:'what you did',words:['ruler','measure','two places','both ends','dropped','put']},
                                   {label:'what you saw',words:['same','cm','gap','6']},
                                   {label:'the rule',words:['never meet','parallel','same gap','same distance']}]}},
  bigIdea:'Parallel lines never meet, however far they go: the gap between them is the same everywhere. To check, measure the gap square to one line at two places far apart. Two lines perpendicular to the same line are parallel. Matching arrow marks show parallel sides.',
  words:[{w:'parallel',d:'lines that never meet, however far they go; the gap between them stays the same'},
         {w:'perpendicular',d:'lines that meet at a right angle, a square corner'},
         {w:'line segment',d:'a part of a line with two end points'},
         {w:'intersect',d:'to cross or meet at a point'}],
  intendedWrong:['These paths are parallel'],
  models:{think:bind(modelThink),guided:bind(modelGuided),table:bind(modelTable),fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/16-02/", "clips": {"afc1d0e1": "wafa-afc1d0e1.mp3?v=01b817f8", "9684beca": "wafa-9684beca.mp3?v=e9c2fd14", "81b36658": "wafa-81b36658.mp3?v=f6b71791", "45a4a3cf": "wafa-45a4a3cf.mp3?v=c14a3b5a", "169bb8ce": "wafa-169bb8ce.mp3?v=891e316e", "7be6c5b2": "wafa-7be6c5b2.mp3?v=d07766c9", "27e2a182": "wafa-27e2a182.mp3?v=dd75b5ab", "58bf7a39": "wafa-58bf7a39.mp3?v=330c5a74", "a9987e23": "wafa-a9987e23.mp3?v=540f38a9", "a28d0625": "wafa-a28d0625.mp3?v=2041afe4", "af24fef0": "wafa-af24fef0.mp3?v=129d4582", "d707489b": "wafa-d707489b.mp3?v=99b9c8ae", "ff94374d": "layla-ff94374d.mp3?v=4a582367", "ec74fe5c": "layla-ec74fe5c.mp3?v=cdd903f2", "879f2abc": "layla-879f2abc.mp3?v=bafd83c6", "4f535997": "layla-4f535997.mp3?v=24245ed0", "8604bbdc": "layla-8604bbdc.mp3?v=12efbdba"}};

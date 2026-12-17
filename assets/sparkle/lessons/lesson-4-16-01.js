/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/16-01 — edit there, not here */
window.PQ_VIDEO={"lesson": "16.01", "grade": 4, "prefix": "g4math-16-01", "manifestKey": "g4math-16-01", "title": "Perpendicular Lines", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: perpendicular lines meet at a right angle; check with a set square; stretch lines that don't meet (produced: Claire + Abu'l-Wafa)", "title": "Square Corners", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "The set square", "tag": "⊥", "title": "Lay a square corner on the crossing", "col": "#E0703A", "body": "One square corner means all four."}, {"label": "Stretch it", "tag": "↔", "title": "Lines keep going", "col": "#1A6B8E", "body": "Extend them, then check."}], "script": "[Abu'l-Wafa] Peace be with you. The craftsmen of Baghdad ask me how to make a true square corner. Here is how to check one.\n\n[ON SCREEN: The set square]\nTwo lines cross. Are they perpendicular? Perpendicular lines meet at a right angle, a square corner. Take a set square, a triangle ruler with one square corner. Put its corner on the point where the lines cross, with one edge along the first line.\n\nNow look at its other edge. Does the second line lie right along it, with no gap? Then the corner is square, and so are the other three corners at that crossing. We mark it with a small square, and write AB is perpendicular to CD.\n\nTurn the paper and the lines are on a slant. They are still perpendicular. Check the corner, not the edge of the page.\n\n[ON SCREEN: Stretch it]\nSometimes two lines stop before they meet. A line keeps going, so stretch them both until they cross. Then check that corner.\n\nYour turn: test the streets of the model town."}}};
/* Lesson 4.16.01 · Perpendicular Lines · the classical-guide layer (Abu'l-Wafa, pictured with the craftsmen of Baghdad)
   Perpendicular lines meet at a right angle; turned doesn't matter; lines that don't touch can be stretched to cross.
   Centerpiece: OAOKit.lineBoard ('perp': drag the set square onto the crossing, drag an end to stretch a line;
   'marks': drag square marks onto every right angle of a shape).
   Windows: Layla's tile frame on the bench; is its corner square? (the same move as the town's crossings). The IP wins.
   Honest history: Abu'l-Wafa (940-998) wrote, after 990, a book of the geometric constructions craftsmen need, and he
   took part in recorded meetings of geometers and artisans in Baghdad. The windows picture one meeting; the scenes are
   imagined. Layla is made up. */
var CW_DATA = {
  key:'g4-4-16-01', room:'baghdad',
  place:{t1:'BAGHDAD · ABOUT 990'},
  windows:{
    /* Warm-Up opener: a tile frame whose corner might not be square. */
    corner:{title:'A Square Corner', sub:'The tile frame', play:'Into the workshop',
      alt:'A craftsmen\'s workshop in Baghdad: a big tile panel of squares and diamonds, a carved wooden lattice screen, an arched window, a workbench with tiles, and a dust board on a stand. On the bench, two strips of wood meet at a corner.',
      people:['wafa'],
      objects:[{id:'frame',kind:'segs',x:120,y:80,w:60,h:20,segs:[[120,96,178,96],[120,96,126,80,'#9e4552']],name:'Layla\'s frame'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'panel',label:'The tile panel',x:10,y:24,w:74,h:64,zoom:1.5,
         card:'<b class="h">The tile panel</b>Square tiles laid in straight rows. If one corner is off, every row after it goes crooked.',
         lines:['Square tiles in straight rows. One crooked corner, and every row goes wrong.']},
        {id:'board',label:'The dust board',x:226,y:64,w:52,h:36,zoom:1.5,
         card:'<b class="h">The dust board</b>A tray of fine sand to draw in with a stick. Wipe it smooth and draw again.',
         lines:['A tray of fine sand to draw in. Wipe it, and draw again.']}],
      script:[
        {narr:'Picture Abu\'l-Wafa, about the year 990, at a meeting with the craftsmen of Baghdad: tile-makers, carpenters and builders.'},
        {w:'wafa',t:'Peace be with you. The craftsmen ask me how to draw true shapes. Today: a true square corner.'},
        {explore:{need:2}},
        {enter:'layla'},
        {w:'layla',t:'Master, I joined two strips for a tile frame. The corner looks square to me. Is it?'},
        {focus:['frame']},{tags:['frame:name']},
        {w:'wafa',t:'Looks can fool you, Layla. Lay a corner you trust against it, and see if both strips lie along its edges.',wonder:'How can you test a corner without guessing?'},
        {prompt:'Layla\'s strips cross at a corner. What makes it a true square corner?',save:'predict',choice:[
          {id:'fit',say:'A square corner laid on it fits both strips exactly.',then:[{w:'wafa',t:'Yes. Test it, and trust the test.'}]},
          {id:'look',say:'It looks square from far away.',then:[{w:'wafa',t:'Eyes are easily fooled, especially on a slant. Test it.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'wafa',t:'Then test it. That is what the square is for.'}]}]},
        {w:'wafa',t:'The model town has crossing streets with the same question. Try it there.'}],
      end:{task:'Cedar Street and Birch Street cross Market Street. Use the set square: which crossing has <b>square corners</b>?',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the crossings ↓'}}},

    /* Lesson, before Find and Fix: lines that don't touch yet. */
    proof:{title:'Lines Keep Going', sub:'Stretch them first', play:'Back to the bench',
      alt:'Layla points at two lines drawn in the dust board that stop before they meet.',
      people:['wafa','layla'],
      objects:[{id:'two',kind:'segs',x:230,y:66,w:44,h:30,segs:[[232,92,250,92],[262,70,262,84,'#9e4552']],name:'two lines in the sand'}],
      script:[
        {w:'layla',t:'Master, these two lines in the sand don\'t touch. So they can\'t make a square corner.'},
        {focus:['two']},{tags:['two:name']},
        {w:'wafa',t:'A line does not stop where your stick stopped. Draw them on, and see where they meet.'},
        {w:'layla',t:'If I draw them on, they cross. And the corner fits the square!'},
        {w:'wafa',t:'Then they are perpendicular. Not touching on the page is not the same as never meeting.',wonder:'How far does a line really go?'}],
      end:{task:'Leo wrote that two streets can\'t be perpendicular because they don\'t touch. Stretch them and fix his note.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to Leo\'s note ↓'}}},

    /* Show What You Know, at the end: honest history and the step to parallel lines. */
    wrap:{title:'The Craftsmen\'s Book', sub:'Constructions for builders', play:'Back to the bench',
      alt:'Evening in the workshop. Abu\'l-Wafa writes at the bench while Layla stacks tiles.',
      people:['wafa','layla'],
      objects:[{id:'plus',kind:'segs',x:150,y:70,w:40,h:40,segs:[[150,90,190,90],[170,70,170,110,'#9e4552']],sq:[170,90,1,0,0,-1],name:'a square corner'}],
      script:[
        {w:'layla',t:'Master, will you write the square corner down for the craftsmen who were not here?'},
        {card:'<b class="h">Honest history</b><span class="hand">Abu\'l-Wafa wrote a book of the constructions craftsmen need:<br>how to draw a square corner, parallel lines, true squares.<br>He met with the artisans of Baghdad to teach them.</span>'},
        {focus:['plus']},{tags:['plus:name']},
        {w:'wafa',t:'A square corner first. Then lines that never meet, however far they go.'},
        {w:'layla',t:'Like the two edges of a long tile strip?'},
        {w:'wafa',t:'Exactly. Tomorrow.'}],
      end:{lead:'📜 Square corners',task:'You found perpendicular lines. Next: lines that never meet.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'wafa',name:'Abu\'l-Wafa',role:'Geometer of Baghdad',
    hello:'Peace be with you! Up here if you need me. Today: square corners.',
    top:'Peace be with you!',bottom:'Well done!',
    decor:[{at:0.45,kind:'compass',say:'My compass and straightedge: the craftsman\'s first tools.'}],
    tabs:{
      warmup:{say:'Warm up first. Then test two crossings.',
        ask:[{q:'What is a right angle?',a:'A square corner: 90°.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Square corner or not?',
        ask:[{q:'How do I check?',a:'Picture a set square on the crossing. Do both lines lie along its edges?'}]}},
    spots:[
      {sel:'.fluency-box',say:'Quick facts about right angles.',
        ask:[{q:'Why four square corners round one point?',a:'Four right angles, 90° each, make a full turn: 360°.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s model town jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Drop the set square\'s red corner on each crossing.',
        ask:[{q:'How do I move the set square?',a:'Drag it by its blue body. Drop its red corner on the crossing; it turns to lie along the dark street.'},
             {q:'How do I decide?',a:'If the orange street lies right along the set square\'s other edge, the corner is square.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'The last pair doesn\'t meet yet.',
        ask:[{q:'How do I stretch a line?',a:'Drag one of its round ends. The line grows along its own direction.'}]},
      {sel:'#mk-key',say:'These are my rules for square corners.',
        ask:[{q:'What does ⊥ mean?',a:'Is perpendicular to. AB ⊥ CD says AB and CD meet at a right angle.'}]},
      {sel:'#mk-worked',say:'Letters can have square corners too.',
        ask:[{q:'Why not Y?',a:'Its arms meet on a slant, narrower than a square corner.'}]},
      {sel:'#mk-table',say:'Mark every right angle, then count.',
        ask:[{q:'Does a corner that points in count?',a:'Only if it is a square corner on the inside of the shape. Test it with the set square.'}]},
      {sel:'#mk-fix',say:'Leo thinks lines must touch. Can you show him?',
        ask:[{q:'What did he get wrong?',a:'Lines keep going. Stretched, these two cross at a square corner, so they are perpendicular.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Perpendicular lines meet at a right angle, any way they are turned.'}]},
      {sel:'#mk-prove',say:'Prove it! What makes lines perpendicular?',
        ask:[{q:'What makes a good proof?',a:'What you did with the set square, what you saw, and the rule: they meet at a right angle.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}
/* Market Street on a slant (20°); Cedar crosses at 110° (square), Birch at 140° (not) */
var MARKET=[70,208,390,92];

/* Warm-Up · Think: two crossings */
function modelThink(m){
  OAOKit.lineBoard(m,{key:'g4-4-16-01-think',mode:'perp',
    todo:'<b>Two crossings.</b> Market Street is the dark line. Check each crossing with the set square.',
    rounds:[{segs:[MARKET,[271,263,189,37]],perp:true,task:'<b>Cedar Street</b> (orange) crosses Market Street.',yes:'Cedar lies right along the set square\'s other edge: square corners.'},
            {segs:[MARKET,[322,227,138,73]],perp:false,task:'<b>Birch Street</b> (orange) crosses Market Street.',yes:'Birch leaves the set square\'s edge: no square corners.'}],
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-16-01-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={fit:'Before you checked, you said a square corner laid on it must fit exactly. You were right!',
            look:'Before you checked, you thought looking would be enough.',
            unsure:'Before you checked, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 Two crossings, tested</div>'
    +'<p style="text-align:center;font-weight:800;">Cedar Street crosses Market Street at square corners: they are perpendicular, even on a slant. Birch Street does not.</p>'
    +'<p class="cw-same-q"><b>Think:</b> why is it hard to judge a slanted corner by eye?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-16-01-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Abu\'l-Wafa:</b> '+PRED[pr.id]+' A tool you trust beats a guess. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'wafa',true);}
  (function wait(){if(done('g4-4-16-01-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: straight up (yes), a slant at 80° (no), two streets that must be stretched (yes) */
function modelGuided(m){
  OAOKit.lineBoard(m,{key:'g4-4-16-01-guided',mode:'perp',
    rounds:[{segs:[[90,170,370,170],[230,40,230,270]],perp:true,task:'<b>Pair 1</b>: Lake Road and Pine Road.'},
            {segs:[[90,190,370,190],[205,48,255,278]],perp:false,task:'<b>Pair 2</b>: Lake Road and Hill Road.'},
            {segs:[[60,200,220,200],[300,60,300,150]],perp:true,stretch:true,task:'<b>Pair 3</b>: Mill Lane and Gate Lane don\'t meet yet. Stretch them, then check.'}]});
}
/* Lesson · Job 2: mark the right angles of three lots: a house shape (2), an L-shaped lot (5), a slanted lot (0) */
function modelTable(m){
  OAOKit.lineBoard(m,{key:'g4-4-16-01-table',mode:'marks',
    rounds:[{pts:[[150,240],[310,240],[310,140],[230,70],[150,140]],task:'<b>The bakery lot</b>, shaped like a house.'},
            {pts:[[120,250],[340,250],[340,180],[220,180],[220,60],[120,60]],task:'<b>The park lot</b>, shaped like an L.',m:[{v:'6',text:'One corner points in. Test it with the set square: is it a square corner inside the lot?'}]},
            {pts:[[120,230],[290,230],[340,100],[170,100]],task:'<b>The market lot</b>, leaning to one side.'}],
    onDone:function(){setJob('j2',m);}});
  if(done('g4-4-16-01-table'))setJob('j2',m);
}
/* Lesson · Job 3: Leo's streets that don't touch (perpendicular once stretched) */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Leo\'s note: "These can\'t be perpendicular. They don\'t even touch."';m.appendChild(c);
  OAOKit.lineBoard(sub(m),{key:'g4-4-16-01-fix',mode:'perp',
    rounds:[{segs:[[80,230,193,165],[240,91,195,13]],perp:true,stretch:true,task:'Stretch both streets until they cross, then check the corner.',
      yes:'Stretched, they cross at square corners: perpendicular. Not touching yet is not the same as never meeting.',
      no:'Look again: stretched, the orange street lies right along the set square\'s edge.'}],
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: two tilted streets, perpendicular */
function modelProve(m){
  OAOKit.lineBoard(m,{key:'g4-4-16-01-prove',mode:'perp',
    rounds:[{segs:[[150,250,300,10],[98,51,352,209]],perp:true,task:'Check the two streets at the edge of town.'}]});
}
/* Show What You Know · the optional bonus */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): corners</div><p>Think about square corners in shapes.</p>';
  OAOKit.asks(sub(wrap),'g4-4-16-01-bonus',[
    {q:'What is the greatest number of right angles a triangle can have?',a:'1',hint:'Two square corners would already use up 180° of turning. Can the third side close the shape?'},
    {q:'Two lines are perpendicular. What does each of the four corners measure?',a:'90',u:'°',hint:'One square corner means all four are square.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.16.01', key:'g4-4-16-01', title:'Perpendicular Lines', unit:16, level:'A Square Corner', standard:'MA.3.GR.1.1', boss:null,
  problem:{title:'Square Corners',text:'Each job checks square corners for the class model town. Each job below uses today\'s math.',jobWord:'Model town job',jobsTitle:'Model town jobs'},
  jobs:[
    {id:'j1',t:'Test the two crossings',w:'Warm-Up · Two Crossings',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Mark the lots\' square corners',w:'Lesson · Mark the Square Corners',go:'#mk-table',tab:'learn',coins:0},
    {id:'j3',t:'Fix Leo\'s note',w:'Lesson · Leo\'s Note',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .lb-wrap',i:0,rungs:['Drag the blue set square by its body.',
      'Drop its red corner right on the point where the two streets cross.',
      'Does the orange street lie along the set square\'s other edge, with no gap?']},
    {sel:'#mk-guided .lb-wrap',i:0,rungs:['Check each pair with the set square on the crossing.',
      'A street that leans even a little off the set square\'s edge is not perpendicular.',
      'For the last pair, drag a round end to stretch each street until they cross.']},
    {sel:'#mk-table .lb-wrap',i:0,inside:false,rungs:['Drag the set square onto a corner to test it.',
      'Drag a red square mark onto each corner that fits.',
      'A corner that points into the shape is not a square corner of the lot.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Lines keep going past where they were drawn.',
      'Drag a round end of each street to stretch it.',
      'When they cross, check the corner with the set square.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['Picture the crossing: four corners.',
      'If one corner is square, what about the others?',
      'One square corner means all four are square.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['A square corner measures 90°.',
      'Is 80° a square corner?',
      'Perpendicular lines meet at exactly 90°.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','slant','cedar','birch','cross','corner','market']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','square','perpendicular']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['felix','hazel','atlas','cora','set square','plus','four','corner','test']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['touch','don\'t touch','do not touch','leo','stop']},
                                 {label:'the fix',words:['stretch','extend','keep going','cross','square corner','perpendicular','set square']}]},
    'journal-big':{min:12,chips:[{label:'right angle',words:['right angle','square corner','90']},
                                 {label:'check it',words:['set square','check','test','slant','turned','stretch']},
                                 {label:'an example of your own',words:['window','door','book','tile','street','cross','plus']}]},
    'journal-prove':{min:12,chips:[{label:'what you did',words:['set square','corner','crossing','dropped','put']},
                                   {label:'what you saw',words:['along','edge','fit','no gap','lined up']},
                                   {label:'the rule',words:['right angle','square corner','90','perpendicular']}]}},
  bigIdea:'Perpendicular lines meet at a right angle: one square corner where they cross means all four are square. Lines on a slant can be perpendicular too, so check the corner with a set square. Lines that don\'t touch yet can be stretched until they cross. A small square marks a right angle.',
  words:[{w:'perpendicular',d:'lines that meet at a right angle, a square corner'},
         {w:'set square',d:'a triangle ruler with one square corner, used to check and draw right angles'},
         {w:'line segment',d:'a part of a line with two end points'},
         {w:'intersect',d:'to cross or meet at a point'}],
  intendedWrong:['These can\'t be perpendicular'],
  models:{think:bind(modelThink),guided:bind(modelGuided),table:bind(modelTable),fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/16-01/", "clips": {"6ae4be58": "wafa-6ae4be58.mp3?v=dc7aef8c", "60235195": "wafa-60235195.mp3?v=786f993e", "d4020534": "wafa-d4020534.mp3?v=bb8d7c6d", "2c016c9c": "wafa-2c016c9c.mp3?v=e5142f3f", "8f667a80": "wafa-8f667a80.mp3?v=cac8ab6c", "164549c5": "wafa-164549c5.mp3?v=590bc46f", "6ad357db": "wafa-6ad357db.mp3?v=eb559e18", "1c895a77": "wafa-1c895a77.mp3?v=6674d6b5", "4ccf1442": "wafa-4ccf1442.mp3?v=203444bf", "942ac491": "wafa-942ac491.mp3?v=2742b2a3", "07e0635b": "wafa-07e0635b.mp3?v=9c636ecc", "d707489b": "wafa-d707489b.mp3?v=c7d61a33", "fc406f22": "layla-fc406f22.mp3?v=0f117808", "3edf697d": "layla-3edf697d.mp3?v=e0e09c7f", "7efcb641": "layla-7efcb641.mp3?v=ea97253e", "3f05eb7b": "layla-3f05eb7b.mp3?v=cad0dfa1", "38705f69": "layla-38705f69.mp3?v=030a6041"}};

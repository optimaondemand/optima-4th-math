/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/15-04 — edit there, not here */
window.PQ_VIDEO={"lesson": "15.04", "grade": 4, "prefix": "g4math-15-04", "manifestKey": "g4math-15-04", "title": "Adding and Subtracting Angles", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: parts side by side add to the whole; a missing part is whole − part; 90° and 180° landmarks (produced: Claire + al-Biruni)", "title": "Parts and Wholes", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Add", "tag": "52° + 39°", "title": "Two parts make the whole", "col": "#E0703A", "body": "Side by side, no gap, no overlap."}, {"label": "Subtract", "tag": "168° − 73°", "title": "The whole minus a part", "col": "#1A6B8E", "body": "A part is never bigger than the whole."}], "script": "[al-Biruni] Peace be with you. Some angles I cannot sight directly. I find them by putting angles together.\n\n[ON SCREEN: Add]\nHere are two angles that share a vertex. They sit side by side, with no gap and no overlap. One is 52 degrees and one is 39 degrees. Together they make one bigger angle: 52 plus 39 is 91 degrees. Part plus part makes the whole.\n\n[ON SCREEN: Subtract]\nNow the whole is known: 168 degrees. A beam splits it, and one part is 73 degrees. The other part fills the rest of the whole, so take the known part away: 168 minus 73 is 95 degrees. Check by adding: 73 plus 95 makes 168.\n\nSometimes the whole has no number on it. A square corner is 90 degrees. A straight line is 180 degrees. Use those.\n\nAnd remember: a part is never bigger than the whole. Your turn."}}};
/* Lesson 4.15.04 · Adding and Subtracting Angles · the classical-guide layer (al-Biruni, pictured on the hill near Nandana)
   Angles side by side add up; a missing part is whole − the known part; a square corner is 90°, a straight line 180°.
   Centerpiece: OAOKit.angleBoard mode 'split' (drag wedge pieces onto the vertex; type the ?).
   Windows: two sightings of the fort's tower, to its foot and to its top: the tower's own angle is the difference (the
   same move as the support beam). The IP wins: see notes.md.
   Honest history: al-Biruni found the height of a hill from sightings at two places a known distance apart, and the
   dip of the horizon from its top: angles he could sight, combined to find what he could not. The windows picture him
   on the hill near Nandana; the scenes are imagined. */
var CW_DATA = {
  key:'g4-4-15-04', room:'hill',
  place:{t1:'NEAR NANDANA · ABOUT 1020'},
  windows:{
    /* Warm-Up opener: the tower's angle from two sightings. */
    two:{title:'Two Sightings', sub:'The foot and the top of the tower', play:'Up the hill',
      alt:'Afternoon on the hill. al-Biruni stands by the astrolabe. On a board, two rays rise from one point: one to the foot of the fort\'s tower, one to its top.',
      people:['bir'],
      objects:[{id:'top',kind:'angle',x:178,y:152,len:32,r1:0,r2:29,name:'to the top'},{id:'foot',kind:'angle',x:178,y:152,len:26,r1:0,r2:12,col:'#2f6f8c',name:'to the foot'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'fort',label:'The tower',x:34,y:52,w:16,h:22,zoom:1.6,
         card:'<b class="h">The fort\'s tower</b>Its foot and its top can both be sighted from here. The tower itself sits between the two sightings.',
         lines:['Sight the foot of the tower, then its top. The tower sits between.']},
        {id:'astro',label:'The astrolabe',x:134,y:46,w:36,h:40,zoom:1.6,
         card:'<b class="h">Two readings</b>One sighting to the foot, one to the top, both from the flat line of the ground.',
         lines:['Two readings, both counted from the same flat line.']}],
      script:[
        {narr:'Picture al-Biruni on the hill near Nandana in the afternoon, looking across at the fort.'},
        {w:'bir',t:'Peace be with you. Some angles I can sight directly. Others I find by putting angles together.'},
        {explore:{need:2}},
        {enter:'nasir'},
        {w:'nasir',t:'Master, from the flat line of the ground, the foot of the tower is twelve marks up. The top is twenty-nine.'},
        {focus:['top','foot']},{tags:['top:name','foot:name']},
        {w:'bir',t:'Both sightings start at the same line. The tower\'s own angle sits between them.',wonder:'Is the tower\'s angle the two numbers added, or one taken from the other?'},
        {prompt:'The angle to the top is the whole. The angle to the foot is one part. How do you find the tower\'s part?',save:'predict',choice:[
          {id:'sub',say:'Take the smaller from the bigger.',then:[{w:'bir',t:'Yes. The whole, minus the part you know.'}]},
          {id:'add',say:'Add the two numbers.',then:[{w:'bir',t:'Look again: the tower\'s part sits inside the bigger angle. Can a part be bigger than the whole?'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'bir',t:'Picture the bigger angle as a fan, with one blade you know.'}]}]},
        {w:'bir',t:'The skate park has a beam that splits an angle the same way. Try it there.'}],
      end:{task:'The quarter-pipe is <b>125°</b>, and the beam\'s bottom part is <b>48°</b>. Find the top part without a protractor.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the beam ↓'}}},

    /* Lesson, before Find and Fix: added when he should have subtracted. */
    proof:{title:'Too Big to Be a Part', sub:'A check by adding', play:'Back to the stand',
      alt:'Nasir holds the notebook. On a board, a wide angle is split by a ray into a small part and a part marked with a question mark.',
      people:['bir','nasir'],
      objects:[{id:'whole',kind:'angle',x:186,y:152,len:32,r1:0,r2:70,name:'the whole'},{id:'part',kind:'angle',x:186,y:152,len:24,r1:0,r2:25,col:'#2f6f8c',name:'one part'}],
      script:[
        {w:'nasir',t:'Master, the whole angle is seventy, and one part is twenty-five. I added: the other part is ninety-five.'},
        {focus:['whole','part']},{tags:['whole:name','part:name']},
        {w:'bir',t:'Ninety-five, inside an angle of seventy? Look: the part sits inside the whole.'},
        {w:'nasir',t:'Oh. A part can\'t be bigger than the whole. I should take twenty-five away from seventy.'},
        {w:'bir',t:'And then check by adding the two parts back up. They must make the whole.',wonder:'Why does adding the parts back up catch the mistake?'}],
      end:{task:'Leo made the same slip with a beam. Find the real angle and fix his note.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to Leo\'s beam ↓'}}},

    /* Show What You Know, at the end: honest history and the step to reflex angles. */
    wrap:{title:'Angles You Cannot Sight', sub:'How the hill was measured', play:'Back to the stand',
      alt:'Evening on the hill. al-Biruni and Nasir look out over the plain to the far edge of the sky.',
      people:['bir','nasir'],
      objects:[{id:'line',kind:'angle',x:186,y:150,len:28,r1:0,r2:180,name:'a straight line'}],
      script:[
        {w:'nasir',t:'Master, today we found angles without sighting them at all.'},
        {card:'<b class="h">Honest history</b><span class="hand">al-Biruni found a hill\'s height from two sightings<br>at two places a known distance apart.<br>Then, from its top, he sighted the far edge of the Earth.</span>'},
        {w:'bir',t:'Angles I could sight, put together, told me what I could not reach.'},
        {focus:['line']},{tags:['line:name']},
        {w:'nasir',t:'A straight line is 180. Does anything turn past a straight line?'},
        {w:'bir',t:'Keep turning the arm and see. All the way round is 360. Tomorrow.'}],
      end:{lead:'📜 Parts and wholes',task:'You found angles by adding and subtracting. Next: angles past a straight line.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'bir',name:'al-Biruni',role:'Scholar of the stars and the Earth',
    hello:'Peace be with you! Up here if you need me. Today angles add up.',
    top:'Peace be with you!',bottom:'Well done!',
    decor:[{at:0.45,kind:'astrolabe',say:'My astrolabe: two readings from one line can be added or taken away.'}],
    tabs:{
      warmup:{say:'Warm up first. Then find the beam\'s missing angle.',
        ask:[{q:'When do angles add up?',a:'When they share a vertex and sit side by side, with no gap and no overlap.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Find the whole first.',
        ask:[{q:'How do I check my answer?',a:'Add the parts back up. They must make the whole.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Parts and wholes with plain numbers first.',
        ask:[{q:'What is 16 + ? = 90 asking?',a:'Which number goes with 16 to make 90. That is 90 − 16.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s skate park jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Drag the piece in, then find the ?',
        ask:[{q:'How do I move a piece?',a:'Drag the colored wedge from the tray onto the vertex dot. It snaps in beside the dark ray.'},
             {q:'Add or subtract?',a:'The ? is a part of the whole. Whole minus the part you know.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Is the ? the whole or a part?',
        ask:[{q:'How do I know?',a:'If the dashed whole has a number and the ? is inside it, subtract. If the ? is the whole, add.'}]},
      {sel:'#mk-key',say:'These are my rules for parts and wholes.',
        ask:[{q:'What if the whole has no number?',a:'Look for a square corner, 90°, or a straight line, 180°.'}]},
      {sel:'#mk-worked',say:'Three parts on a straight line.',
        ask:[{q:'Why 180?',a:'The deck is a straight line, and a straight angle is 180°.'}]},
      {sel:'#mk-table',say:'Four beams, four missing angles.',
        ask:[{q:'The whole is a square corner. What number is that?',a:'90°.'}]},
      {sel:'#mk-fix',say:'Leo\'s part is bigger than the whole. Can you find why?',
        ask:[{q:'What did he do wrong?',a:'He added 140 and 57. The missing part is inside the 140° angle, so subtract.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Parts side by side add to the whole. Whole minus a part gives the other part.'}]},
      {sel:'#mk-prove',say:'Prove it! Why does it work without a protractor?',
        ask:[{q:'What makes a good proof?',a:'Your equation, your check by adding, and why side-by-side angles add up.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}

/* Warm-Up · Think: 125° split by a beam, 48° known: 77° */
function modelThink(m){
  OAOKit.angleBoard(m,{key:'g4-4-15-04-think',mode:'split',height:380,
    todo:'<b>The quarter-pipe beam.</b> The whole is 125°. Put the 48° piece in, then find the top part.',
    rounds:[{parts:[48],whole:125,task:'Drag the 48° piece onto the vertex.',q:'The top part is',eq:'125 − 48 = 77, and 48 + 77 = 125.'}],
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-15-04-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={sub:'Before you started, you said take the smaller from the bigger. You were right!',
            add:'Before you started, you thought you should add.',
            unsure:'Before you started, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 A part, found by subtracting</div>'
    +'<p style="text-align:center;font-weight:800;">The two parts fill the whole: 48 + ? = 125. So ? = 125 − 48 = 77°.</p>'
    +'<p class="cw-same-q"><b>Think:</b> how would you check 77° without a protractor?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-15-04-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>al-Biruni:</b> '+PRED[pr.id]+' A part inside the whole is the whole minus the other part. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'bir',true);}
  (function wait(){if(done('g4-4-15-04-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: 26° + 58° (the whole), then a right angle with 33° known */
function modelGuided(m){
  OAOKit.angleBoard(m,{key:'g4-4-15-04-guided',mode:'split',height:380,
    rounds:[{parts:[26,58],whole:null,task:'The <b>kicker ramp</b> is made of two angles side by side. Put both in and find the whole.',eq:'26 + 58 = 84.'},
            {parts:[33],whole:90,task:'A <b>rail post</b> makes a square corner with the ground. A brace cuts off 33°. Find the other part.',eq:'90 − 33 = 57, and 33 + 57 = 90.'}]});
}
/* Lesson · Job 2: four missing angles: a straight line, a rectangle's corner, a labeled whole, two parts */
function modelTable(m){
  OAOKit.angleBoard(m,{key:'g4-4-15-04-table',mode:'split',height:380,
    rounds:[{parts:[47],whole:180,task:'A beam leans on the <b>flat deck</b>, a straight line. One angle is 47°. Find the other.',eq:'180 − 47 = 133.'},
            {parts:[34],whole:90,task:'The <b>sign board</b> is a rectangle. A diagonal brace cuts its corner, leaving 34° on one side. The corners of a rectangle are square corners. Find the other part.',eq:'90 − 34 = 56.'},
            {parts:[52],whole:135,task:'The <b>bank ramp\'s</b> angle is 135°. A beam cuts off 52°. Find the rest.',eq:'135 − 52 = 83.'},
            {parts:[44,68],whole:null,task:'Two rails meet the post side by side: 44° and 68°. Find the whole angle.',eq:'44 + 68 = 112.'}],
    onDone:function(){setJob('j2',m);}});
  if(done('g4-4-15-04-table'))setJob('j2',m);
}
/* Lesson · Job 3: Leo added: 140 + 57 = 197; the part is 83 */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Leo\'s note: "The beam splits the 140° angle. One part is 57°, so the other part is 197°."';m.appendChild(c);
  OAOKit.angleBoard(sub(m),{key:'g4-4-15-04-fix',mode:'split',height:380,
    rounds:[{parts:[57],whole:140,task:'Put the 57° piece in, then find the real missing part.',eq:'140 − 57 = 83, and 57 + 83 = 140.',
      m:[{v:'197',text:'That is Leo\'s answer: he added. The ? is inside the 140° angle, so it must be smaller than 140°.'}]}],
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: 29° and 94° on a straight line: 57° */
function modelProve(m){
  OAOKit.angleBoard(m,{key:'g4-4-15-04-prove',mode:'split',height:380,
    rounds:[{parts:[29,94],whole:180,task:'Put both pieces in along the straight edge, then find the third angle.',eq:'29 + 94 = 123, and 180 − 123 = 57.'}]});
}
/* Show What You Know · the optional bonus: equal parts of a straight angle */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): equal parts</div>'
    +'<p>Three equal angles sit side by side on a straight line.</p>';
  OAOKit.asks(sub(wrap),'g4-4-15-04-bonus',[
    {q:'How big is each one?',a:'60',u:'°',hint:'A straight line is 180°. Share it into 3 equal parts.'},
    {q:'If there were 5 equal angles instead, how big would each be?',a:'36',u:'°',hint:'180 shared into 5 equal parts.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.15.04', key:'g4-4-15-04', title:'Adding and Subtracting Angles', unit:15, level:'Two Sightings', standard:'MA.4.GR.1.3', boss:null,
  problem:{title:'Parts and Wholes',text:'Each job finds an angle on the skate park\'s support beams. Each job below uses today\'s math.',jobWord:'Skate park job',jobsTitle:'Skate park jobs'},
  jobs:[
    {id:'j1',t:'Find the beam\'s top part',w:'Warm-Up · The Support Beam',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Find four missing angles',w:'Lesson · Find the Missing Angles',go:'#mk-table',tab:'learn',coins:0},
    {id:'j3',t:'Fix Leo\'s beam',w:'Lesson · Leo\'s Beam',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .ab-wrap',i:0,rungs:['Drag the 48° wedge from the tray onto the vertex dot.',
      'The dashed ray marks the whole, 125°. The ? is the part between your piece and the dashed ray.',
      'Whole − the part you know: 125 − 48.']},
    {sel:'#mk-guided .ab-wrap',i:0,rungs:['Drag every piece in the tray onto the vertex.',
      'No dashed whole? Then the ? is the whole: add the pieces.',
      'A square corner is 90°: 90 minus the piece you know.']},
    {sel:'#mk-table .ab-wrap',i:0,inside:false,rungs:['First find the whole: a number, a square corner (90°), or a straight line (180°).',
      'Drag the known pieces in.',
      'A ? inside the whole: subtract. A ? that is the whole: add.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Can a part of a 140° angle be bigger than 140°?',
      'The ? is inside the whole, so subtract.',
      'Check: your part + 57 must make 140.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['A right angle is 90°.',
      'The other part is 90 − 41.',
      'Check: 41 + your answer = 90.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['Two angles on a straight line make 180°.',
      'The other angle is 180 − 124.',
      'Check: 124 + your answer = 180.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','125','48','beam','part','whole','inside','smaller']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','subtract','add','protractor']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['felix','hazel','atlas','cora','fan','subtract','check','side by side','77']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['197','added','add','bigger than the whole','too big']},
                                 {label:'the fix',words:['83','subtract','140 − 57','140-57','check','part']}]},
    'journal-big':{min:12,chips:[{label:'parts add up',words:['part','parts','whole','add','side by side','sum']},
                                 {label:'subtract a part',words:['subtract','minus','missing','−','-']},
                                 {label:'an example of your own',words:['°','90','180','=']}]},
    'journal-prove':{min:12,chips:[{label:'the equation',words:['29 + 94','29+94','123','180 − 123','180-123','= 180']},
                                   {label:'the answer and check',words:['57','check','add back']},
                                   {label:'why it works',words:['side by side','straight line','180','no gap','share','vertex']}]}},
  bigIdea:'Angles that share a vertex and sit side by side, with no gap and no overlap, add up: part + part = whole. If you know the whole and one part, subtract to find the other part. A square corner is 90° and a straight line is 180°. A part is never bigger than the whole: check by adding the parts back up.',
  words:[{w:'whole angle',d:'the big angle made by all its parts together; its measure is the sum of the parts'},
         {w:'missing angle',d:'a part you don\'t know yet; find it with the whole minus the parts you know'},
         {w:'landmark angles',d:'angles you always know: a square corner is 90°, a straight line is 180°'}],
  intendedWrong:['197°'],
  models:{think:bind(modelThink),guided:bind(modelGuided),table:bind(modelTable),fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/15-04/", "clips": {"76a6d745": "bir-76a6d745.mp3?v=a760b788", "7af81c07": "bir-7af81c07.mp3?v=94add12d", "9d0f78fd": "bir-9d0f78fd.mp3?v=45eee16e", "ba60fe06": "bir-ba60fe06.mp3?v=3ac0dece", "57277e2a": "bir-57277e2a.mp3?v=b8b5fc0f", "70631f19": "bir-70631f19.mp3?v=0ba95291", "88b3c348": "bir-88b3c348.mp3?v=66399df6", "9dadab78": "bir-9dadab78.mp3?v=e5186b21", "027762ed": "bir-027762ed.mp3?v=b11d2363", "b8be2fea": "bir-b8be2fea.mp3?v=b8a285ad", "660226da": "bir-660226da.mp3?v=b20e51a6", "deb694be": "bir-deb694be.mp3?v=51e91c3d", "fa78eba3": "nasir-fa78eba3.mp3?v=a39ae4e9", "69323d4e": "nasir-69323d4e.mp3?v=68225958", "c7daffc7": "nasir-c7daffc7.mp3?v=df96cfb8", "a7ab10aa": "nasir-a7ab10aa.mp3?v=6c7c2de6", "0acb86ce": "nasir-0acb86ce.mp3?v=3eca4f1d"}};

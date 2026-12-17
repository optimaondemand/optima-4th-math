/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/15-02 — edit there, not here */
window.PQ_VIDEO={"lesson": "15.02", "grade": 4, "prefix": "g4math-15-02", "manifestKey": "g4math-15-02", "title": "Measuring Angles", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: degrees, the protractor's two rows, estimate first, center, edge, zero, read (produced: Claire + al-Biruni)", "title": "Reading a Protractor", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Degrees", "tag": "1°", "title": "360 tiny equal turns", "col": "#E0703A", "body": "A square corner is 90°. A straight angle is 180°."}, {"label": "Two rows", "tag": "112° or 68°?", "title": "Estimate, then read", "col": "#1A6B8E", "body": "Start at the 0 on your ray."}], "script": "[al-Biruni] Peace be with you. The rim of my astrolabe is marked all the way around in equal steps. Today you learn to read them.\n\n[ON SCREEN: Degrees]\nCut a full turn into 360 tiny equal turns. Each one is a degree. A square corner is 90 degrees. A straight angle, a half turn, is 180 degrees.\n\nA protractor is half of a circle: it counts from 0 to 180. It has a small center mark, a flat edge, and two rows of numbers. One row starts at 0 on the right. The other starts at 0 on the left.\n\n[ON SCREEN: Two rows]\nHere is a ramp. First, estimate: it opens wider than a square corner, so it is more than 90 degrees.\n\nPut the center mark on the vertex. Lay the flat edge along the dark ray. The dark ray points right, so start at the 0 on the right and follow that row up to the orange ray. It crosses at 112. The other row says 68 at the same spot. Which is right? The estimate said more than 90: 112 degrees.\n\nEstimate, center, edge, zero, read. Your turn."}}};
/* Lesson 4.15.02 · Measuring Angles · the classical-guide layer (al-Biruni, pictured on the hill near Nandana fort)
   A degree is one tiny equal turn. Measure: estimate, center on the vertex, flat edge along a ray, start at the 0 on that
   ray, read. Centerpiece: OAOKit.angleBoard mode 'measure' (drag the protractor on, turn it by its knob; it snaps).
   Windows: the astrolabe's rim marked in degrees all the way around, read from the wrong side (the same slip as Kai's
   155°). The IP wins: see notes.md.
   Honest history: the 360 marks of a full turn come from Babylonian astronomers; al-Biruni's astrolabes were marked in
   degrees, and he wrote a whole book on how to use them. The windows picture him on the hill; the scenes are imagined. */
var CW_DATA = {
  key:'g4-4-15-02', room:'hill',
  place:{t1:'NEAR NANDANA · ABOUT 1020'},
  windows:{
    /* Warm-Up opener: the rim's marks, and a reading from the wrong side. */
    rim:{title:'Marks on the Rim', sub:'Reading the astrolabe', play:'Up the hill',
      alt:'Morning on the hill. al-Biruni stands by the brass astrolabe on its stand. On a board beside it, an angle opens a little way from a flat ray.',
      people:['bir'],
      objects:[{id:'sight',kind:'angle',x:178,y:152,len:30,r1:0,r2:27,name:'Nasir\'s sighting'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'astro',label:'The rim',x:134,y:46,w:36,h:40,zoom:1.6,
         card:'<b class="h">The rim of the astrolabe</b>Marks all the way around the edge, every one the same size. 360 of them make one full turn.',
         lines:['Look at the rim: equal marks all the way around. 360 of them make a full turn.']},
        {id:'desk',label:'The desk',x:234,y:96,w:40,h:22,zoom:1.6,
         card:'<b class="h">The writing desk</b>Every reading is written down at once, with the time and what was sighted.',
         lines:['Every reading goes in the notebook at once.']}],
      script:[
        {narr:'Picture al-Biruni on the hill near Nandana again, early in the morning, before the air grows hazy.'},
        {w:'bir',t:'Peace be with you. Yesterday we said smaller, the same, or bigger. Today we count the turn exactly.'},
        {explore:{need:2}},
        {enter:'nasir'},
        {w:'nasir',t:'Master, I sighted the hilltop across the plain. The arm turned a little. I read the rim and wrote one hundred fifty-three.'},
        {focus:['sight']},{tags:['sight:name']},
        {w:'bir',t:'Look at your sighting. A little turn, much smaller than a square corner. Can it be one hundred fifty-three?',wonder:'A square corner is 90 of the marks. Is this turn more or less?'},
        {prompt:'Nasir\'s turn is much smaller than a square corner. Is its measure less than 90 or more than 90?',save:'predict',choice:[
          {id:'less',say:'Less than 90.',then:[{w:'bir',t:'Yes. So Nasir read the wrong row of marks. Start from the 0 on your own ray.'}]},
          {id:'more',say:'More than 90.',then:[{w:'bir',t:'Look again: it is smaller than a square corner. Then it must be less than 90.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'bir',t:'Compare it to a square corner first. That tells you.'}]}]},
        {w:'bir',t:'The skate park has a ramp with the same puzzle. Try it there.'}],
      end:{task:'Kai says the beginners\' ramp is <b>155°</b>. Wren says <b>25°</b>. Estimate, then measure it yourself.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the ramp ↓'}}},

    /* Lesson, before Find and Fix: the estimate catches a slip that is only a little off. */
    proof:{title:'Just Past the Corner', sub:'A reading close to 90', play:'Back to the stand',
      alt:'Nasir holds the notebook beside a board where an angle opens just a little wider than a square corner, with a dashed square corner laid on it.',
      people:['bir','nasir'],
      objects:[{id:'wide',kind:'angle',x:186,y:152,len:30,r1:0,r2:97,name:'the tower\'s angle'},
               {id:'book',kind:'note',x:240,y:132,w:20,h:16,name:'the notebook'}],
      script:[
        {w:'nasir',t:'Master, the angle to the fort\'s tower: I read eighty-three. It looks almost like a square corner.'},
        {focus:['wide']},{tags:['wide:name']},
        {w:'bir',t:'Almost. Lay a square corner on it. Is the ray inside the corner, or just outside?'},
        {w:'nasir',t:'Just outside. So it is a little more than 90.'},
        {w:'bir',t:'Then eighty-three was the other row. When an angle is close to a square corner, look very carefully first.',wonder:'Why do the two rows give numbers so close together near 90?'},
        {w:'bir',t:'Read it again from the 0 on your ray, Nasir.'}],
      end:{task:'Leo made the same slip with the stair rail. Measure it and fix his reading.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to Leo\'s rail ↓'}}},

    /* Show What You Know, at the end: honest history and the step to drawing. */
    wrap:{title:'Three Hundred Sixty', sub:'Where degrees come from', play:'Back to the stand',
      alt:'Evening on the hill. al-Biruni writes in the notebook at the low desk under the awning while Nasir sets the astrolabe\'s arm.',
      people:['bir','nasir'],
      objects:[{id:'q',kind:'angle',x:186,y:150,len:28,r1:0,r2:90,sq:true,name:'90 marks'}],
      script:[
        {w:'nasir',t:'Master, why 360 marks in a full turn? Why not 100?'},
        {card:'<b class="h">Honest history</b><span class="hand">Astronomers in Babylon cut the circle into 360 parts,<br>more than a thousand years before al-Biruni.<br>360 splits evenly in many ways: in 2, 3, 4, 5, 6, 8, 9, 10, 12…</span>'},
        {w:'bir',t:'I did not invent the degree. I used it every day, and I wrote a whole book on reading the astrolabe.'},
        {focus:['q']},{tags:['q:name']},
        {w:'bir',t:'A square corner is 90 of those marks. Half of the rim, like a protractor, is 180.'},
        {w:'nasir',t:'Tomorrow can I set the arm to a number first, and then look?'},
        {w:'bir',t:'Yes. Reading an angle is measuring. Starting from a number is drawing.'}],
      end:{lead:'📜 Degrees',task:'You measured angles in degrees. Next, you start with a number and draw the angle.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'bir',name:'al-Biruni',role:'Scholar of the stars and the Earth',
    hello:'Peace be with you! Up here if you need me. Today we measure angles.',
    top:'Peace be with you!',bottom:'Well done!',
    decor:[{at:0.45,kind:'astrolabe',say:'My astrolabe: its rim is marked in degrees, 360 all the way around.'}],
    tabs:{
      warmup:{say:'Warm up first. Then estimate and measure a ramp.',
        ask:[{q:'What is a degree?',a:'One tiny equal turn. 360 of them make a full turn, and 90 make a square corner.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Estimate first every time.',
        ask:[{q:'How do I check my answer?',a:'Compare it to your estimate. Less than 90 for a small angle, more than 90 for a wide one.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Quick facts with tens and 180.',
        ask:[{q:'Why 180?',a:'A straight angle is 180 degrees, and a protractor\'s two rows always add to 180.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s skate park jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Estimate first, then put the protractor on.',
        ask:[{q:'How do I move the protractor?',a:'Drag it by its body. Its small circle goes on the vertex dot. It clicks into place when it is close.'},
             {q:'Which row do I read?',a:'The row that starts at 0 on the ray along the flat edge.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Estimate, center, edge, zero, read.',
        ask:[{q:'The protractor won\'t click on. Why?',a:'Its small circle must sit on the vertex, and its flat edge must lie along a ray. Turn it with the yellow knob.'}]},
      {sel:'#mk-key',say:'These are my rules for measuring.',
        ask:[{q:'Why estimate first?',a:'Every spot has two numbers. The estimate tells you which one is the measure.'}]},
      {sel:'#mk-worked',say:'A ray that points left: read the other row.',
        ask:[{q:'Why the outer row here?',a:'The dark ray points left, and the outer row has its 0 on the left.'}]},
      {sel:'#mk-table',say:'Three letters: the middle one is the vertex.',
        ask:[{q:'How do I measure a tilted angle?',a:'Put the center on the vertex, then turn the protractor with its knob until the flat edge lies along a ray.'}]},
      {sel:'#mk-fix',say:'Leo was close, but not right. Can you find it?',
        ask:[{q:'What did he do wrong?',a:'He read the other row. The angle is just wider than a square corner, so it must be more than 90.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Estimate, center, edge, zero, read.'}]},
      {sel:'#mk-prove',say:'Prove it! Explain every step.',
        ask:[{q:'What makes a good proof?',a:'Each step in order, the measure, and how your estimate told you which row to read.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}

/* Warm-Up · Think: the beginners' ramp, 25° (Kai read the other row: 155°) */
function modelThink(m){
  OAOKit.angleBoard(m,{key:'g4-4-15-02-think',mode:'measure',estimate:true,
    todo:'<b>The beginners\' ramp.</b> Kai says 155°. Wren says 25°. Estimate, put the protractor on, then type the measure.',
    rounds:[{d1:0,d2:25,task:'Estimate, then measure the ramp.',q:'The ramp measures',m:[{v:'155',text:'That is Kai\'s number, from the other row. The ramp is smaller than a square corner, so it is less than 90°.'}]}],
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-15-02-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={less:'Before you measured, you said a turn smaller than a square corner is less than 90. You were right!',
            more:'Before you measured, you thought it was more than 90.',
            unsure:'Before you measured, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 Two readings, one spot</div>'
    +'<p style="text-align:center;font-weight:800;">Wren is right: 25°. Kai read the row that starts at 0 on the other end: 155. 25 + 155 = 180.</p>'
    +'<p class="cw-same-q"><b>Think:</b> how did the estimate tell you that 155 was wrong before you read anything?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-15-02-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>al-Biruni:</b> '+PRED[pr.id]+' Estimate first, and the wrong row can\'t fool you. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'bir',true);}
  (function wait(){if(done('g4-4-15-02-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: 80° (first ray right) and 125° (first ray left) */
function modelGuided(m){
  OAOKit.angleBoard(m,{key:'g4-4-15-02-guided',mode:'measure',estimate:true,
    rounds:[{d1:0,d2:80,task:'The <b>kicker ramp</b>. The dark ray points right.',q:'The kicker ramp measures'},
            {d1:180,d2:55,task:'The <b>bank ramp</b>. The dark ray points left: which row has its 0 on the left?',q:'The bank ramp measures'}]});
}
/* Lesson · Job 2: three named, tilted angles: ∠DEF 65°, ∠XYZ 150°, ∠GHJ 42° */
function modelTable(m){
  OAOKit.angleBoard(m,{key:'g4-4-15-02-table',mode:'measure',estimate:true,height:360,vertex:[230,190],
    rounds:[{d1:25,d2:90,names:['D','E','F'],task:'Measure <b>∠DEF</b>. Its vertex is E.',q:'∠DEF measures'},
            {d1:200,d2:350,names:['X','Y','Z'],task:'Measure <b>∠XYZ</b>. Its vertex is Y. Turn the protractor to lay its flat edge along a ray.',q:'∠XYZ measures'},
            {d1:300,d2:342,names:['G','H','J'],task:'Measure <b>∠GHJ</b>. Its vertex is H.',q:'∠GHJ measures'}],
    onDone:function(){setJob('j2',m);}});
  if(done('g4-4-15-02-table'))setJob('j2',m);
}
/* Lesson · Job 3: Leo read 85° for the rail; it is 95° */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Leo\'s note on the plan: "The stair rail meets the post at 85°."';m.appendChild(c);
  OAOKit.angleBoard(sub(m),{key:'g4-4-15-02-fix',mode:'measure',estimate:true,
    rounds:[{d1:0,d2:95,task:'Measure the stair rail\'s angle yourself.',q:'The rail\'s angle measures',
      m:[{v:'85',text:'That is Leo\'s number, from the other row. The orange ray is just outside a square corner, so it is more than 90°.'}]}],
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: ∠RST, 38°, tilted */
function modelProve(m){
  OAOKit.angleBoard(m,{key:'g4-4-15-02-prove',mode:'measure',estimate:true,height:320,vertex:[250,240],
    rounds:[{d1:140,d2:178,names:['R','S','T'],task:'Measure <b>∠RST</b> on the half-pipe plan.',q:'∠RST measures'}]});
}
/* Show What You Know · the optional bonus: row partners and two square corners */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): the two rows</div>'
    +'<p>At one spot on a protractor, the inner row says <b>27</b>.</p>';
  OAOKit.asks(sub(wrap),'g4-4-15-02-bonus',[
    {q:'What does the outer row say at the same spot?',a:'153',hint:'The two rows at one spot always add to 180.'},
    {q:'How many degrees are two square corners side by side?',a:'180',u:'°',hint:'Each square corner is 90°.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.15.02', key:'g4-4-15-02', title:'Measuring Angles', unit:15, level:'Marks on the Rim', standard:'MA.4.GR.1.2', boss:null,
  problem:{title:'Exact Angles',text:'Each job measures angles for the class skate park. Each job below uses today\'s math.',jobWord:'Skate park job',jobsTitle:'Skate park jobs'},
  jobs:[
    {id:'j1',t:'Measure the beginners\' ramp',w:'Warm-Up · Two Readings',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Measure the rail plan\'s angles',w:'Lesson · Measure the Named Angles',go:'#mk-table',tab:'learn',coins:0},
    {id:'j3',t:'Fix Leo\'s reading',w:'Lesson · Leo\'s Rail',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .ab-wrap',i:0,rungs:['Estimate: is the ramp smaller or bigger than a square corner?',
      'Drag the protractor so its small circle sits on the vertex dot. Its flat edge lies along the dark ray.',
      'The dark ray points right: read the row with 0 on the right, up to the orange ray.']},
    {sel:'#mk-guided .ab-wrap',i:0,rungs:['Estimate first, with the two buttons.',
      'Drag the protractor onto the vertex. It clicks on when it is close.',
      'Start at the 0 on the dark ray. For a ray pointing left, that 0 is on the left.']},
    {sel:'#mk-table .ab-wrap',i:0,inside:false,rungs:['The middle letter is the vertex. Put the protractor\'s center there.',
      'Drag the yellow knob to turn the protractor until its flat edge lies along one ray.',
      'Start at the 0 on that ray and read where the other ray crosses.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Compare the rail\'s angle to a square corner. Inside, or just outside?',
      'Just outside means a little more than 90°.',
      'Leo\'s number is less than 90, so it came from the other row.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['Wider than a square corner: more than 90°.',
      'Which of the two numbers is more than 90?',
      'The two numbers add to 180, so only one can be more than 90.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['An angle\'s name has three letters.',
      'The vertex is always in the middle.',
      'In ∠DEF the vertex is E.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','155','25','180','two','rows','numbers','ramp','small']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','right','row']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['felix','hazel','atlas','cora','estimate','row','rows','180','zero','0']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['85','other row','wrong row','row','less than 90']},
                                 {label:'the fix',words:['95','more than 90','estimate','square corner','outside','0 on']}]},
    'journal-big':{min:12,chips:[{label:'estimate first',words:['estimate','less than 90','more than 90','square corner']},
                                 {label:'center, edge, zero, read',words:['center','vertex','edge','zero','0','read','row']},
                                 {label:'an example of your own',words:['°','degrees','ramp','rail','angle']}]},
    'journal-prove':{min:12,chips:[{label:'the steps',words:['estimate','center','vertex','edge','turn','zero','0','read']},
                                   {label:'the measure',words:['38','38°','degrees']},
                                   {label:'which row',words:['row','0 on','less than 90','estimate','not 142']}]}},
  bigIdea:'A degree is one tiny equal turn: a full turn is 360°, a right angle 90°, a straight angle 180°. To measure an angle, estimate first, put the protractor\'s center on the vertex and its flat edge along one ray, start at the 0 on that ray, and read where the other ray crosses. The two rows add to 180; the estimate tells you which is right.',
  words:[{w:'degree',d:'one tiny equal turn; a full turn is 360 degrees, written 360°'},
         {w:'protractor',d:'a half circle marked from 0° to 180°, for measuring and drawing angles'},
         {w:'center mark',d:'the small mark in the middle of the protractor\'s flat edge; it goes on the vertex'},
         {w:'estimate',d:'a careful guess: here, less than 90° or more than 90°'}],
  intendedWrong:['85°'],
  models:{think:bind(modelThink),guided:bind(modelGuided),table:bind(modelTable),fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/15-02/", "clips": {"41ee1825": "bir-41ee1825.mp3?v=76eb65cc", "17650caf": "bir-17650caf.mp3?v=8d91871c", "d3360c72": "bir-d3360c72.mp3?v=718cc157", "a7442ccb": "bir-a7442ccb.mp3?v=d7452244", "0f159008": "bir-0f159008.mp3?v=4f028f24", "36f50a39": "bir-36f50a39.mp3?v=b0256668", "b60b3caf": "bir-b60b3caf.mp3?v=18179688", "84f6bb1a": "bir-84f6bb1a.mp3?v=e1d7a448", "0b225743": "bir-0b225743.mp3?v=60df5f9a", "d0d81b1d": "bir-d0d81b1d.mp3?v=daa830f0", "bf739b0c": "bir-bf739b0c.mp3?v=a4b93e4d", "b01e8284": "bir-b01e8284.mp3?v=59783a40", "7b3be5e2": "bir-7b3be5e2.mp3?v=055f1f58", "541e2e6c": "bir-541e2e6c.mp3?v=57958b56", "b564d0c7": "nasir-b564d0c7.mp3?v=c9f2f6ac", "12cc3423": "nasir-12cc3423.mp3?v=c92c8a42", "027cc730": "nasir-027cc730.mp3?v=31630f97", "da32d02b": "nasir-da32d02b.mp3?v=8af2683c", "9364b09c": "nasir-9364b09c.mp3?v=294996fa"}};

/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/15-05 — edit there, not here */
window.PQ_VIDEO={"lesson": "15.05", "grade": 4, "prefix": "g4math-15-05", "manifestKey": "g4math-15-05", "title": "Reflex Angles", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: the full turn, reflex angles, 360° − inside and 180° + the extra part (produced: Claire + al-Biruni)", "title": "The Long Way Round", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "360 − inside", "tag": "58° → 302°", "title": "Two rays, two angles", "col": "#E0703A", "body": "The short way and the long way make 360°."}, {"label": "180 + extra", "tag": "180° + 47°", "title": "Extend a ray", "col": "#1A6B8E", "body": "A straight line, then the extra part."}], "script": "[al-Biruni] Peace be with you. My astrolabe's rim goes all the way round: 360 degrees. Today the angles go past the straight line.\n\n[ON SCREEN: 360 − inside]\nA full turn, all the way round, is 360 degrees: four square corners round one point. An angle that turns more than 180 degrees, but less than 360, is a reflex angle.\n\nHere are two rays. The short way round between them is 58 degrees. Trace the long way round with your finger, past the straight line, back to the other ray. The two ways together go all the way round, 360 degrees. So the long way is 360 minus 58: 302 degrees. That is a reflex angle.\n\n[ON SCREEN: 180 + extra]\nHere is another way. Extend the dark ray on through the vertex. Now there is a straight line: 180 degrees. Measure only the extra part past the line: 47 degrees. 180 plus 47 is 227 degrees.\n\nWatch out: take the inside angle from 360, not from 180. Your turn."}}};
/* Lesson 4.15.05 · Reflex Angles · the classical-guide layer (al-Biruni, pictured on the hill near Nandana fort)
   A full turn is 360°; a reflex angle is more than 180° and less than 360°; reflex = 360° − inside, or 180° + the extra
   part past a straight line. Centerpiece: OAOKit.angleBoard mode 'reflex': the pencil is dragged round the vertex by
   hand (the long way), the full-circle protractor is dragged on and turned, the straight edge is dragged onto the vertex.
   Windows: the astrolabe's arm swung past the straight line, the long way round the rim (the same move as Kai's and
   Wren's two angles). The IP wins: see notes.md. Last lesson of Unit 15.
   Honest history: an astrolabe's rim is marked all the way round, 360 degrees; al-Biruni's book on the astrolabe
   explains reading it. The windows picture him on the hill near Nandana; the scenes are imagined. */
var CW_DATA = {
  key:'g4-4-15-05', room:'hill',
  place:{t1:'NEAR NANDANA · ABOUT 1020'},
  windows:{
    /* Warm-Up opener: the long way round the rim. */
    full:{title:'The Long Way Round', sub:'All the way round the rim', play:'Up the hill',
      alt:'Late afternoon on the hill. al-Biruni stands by the brass astrolabe. On a board, two rays from one point, with the long way round between them marked.',
      people:['bir'],
      objects:[{id:'two',kind:'angle',x:178,y:150,len:30,r1:0,r2:62,name:'two rays'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'astro',label:'The rim',x:134,y:46,w:36,h:40,zoom:1.6,
         card:'<b class="h">All the way round</b>The rim is marked all the way round: 360 marks. The arm can turn past the halfway line and keep going.',
         lines:['The rim goes all the way round. The arm can keep turning past halfway.']},
        {id:'plain',label:'The plain',x:200,y:92,w:110,h:20,zoom:1.4,
         card:'<b class="h">The edge of the sky</b>From up here the plain runs to the edge of the sky all the way round you: a full turn of looking.',
         lines:['Turn all the way round and the plain still runs to the edge of the sky.']}],
      script:[
        {narr:'Picture al-Biruni on the hill near Nandana late in the afternoon, turning slowly to look all the way round.'},
        {w:'bir',t:'Peace be with you. So far our angles stopped at a straight line. Today they keep turning.'},
        {explore:{need:2}},
        {enter:'nasir'},
        {w:'nasir',t:'Master, two lines from one point. You said the angle between them is sixty-two. But going the other way, it is huge!'},
        {focus:['two']},{tags:['two:name']},
        {w:'bir',t:'Both are right. Two rays always make two angles: the short way round and the long way round.',wonder:'Together, how far do the two ways go round?'},
        {prompt:'The short way and the long way, put together. How far round is that?',save:'predict',choice:[
          {id:'full',say:'All the way round: a full turn.',then:[{w:'bir',t:'Yes. Back to where you started: 360 marks.'}]},
          {id:'half',say:'A straight line.',then:[{w:'bir',t:'Trace both with your finger. You end up back where you began.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'bir',t:'Trace one way round, then keep going the other way. Where do you end up?'}]}]},
        {w:'bir',t:'The skate park has two friends who each found one of the two angles. Try it there.'}],
      end:{task:'Kai says <b>80°</b>, Wren says <b>280°</b>, for the same two rays. Trace the long way round and measure it.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the two rays ↓'}}},

    /* Lesson, before Find and Fix: 180 instead of 360. */
    proof:{title:'Half Is Not Whole', sub:'180 or 360?', play:'Back to the stand',
      alt:'Nasir writes in the notebook beside a board showing a small angle and the long way round it.',
      people:['bir','nasir'],
      objects:[{id:'small',kind:'angle',x:186,y:150,len:30,r1:0,r2:50,name:'the inside angle'},{id:'book',kind:'note',x:240,y:132,w:20,h:16,name:'the notebook'}],
      script:[
        {w:'nasir',t:'Master, the inside angle is fifty. So the long way round is one hundred eighty take away fifty: one hundred thirty.'},
        {focus:['small']},{tags:['small:name']},
        {w:'bir',t:'One hundred thirty is less than a straight line. Can the long way round be less than halfway?'},
        {w:'nasir',t:'No. I took it from a half turn. The two angles together make a full turn.'},
        {w:'bir',t:'So take the inside angle from three hundred sixty, the whole way round.',wonder:'What does 180 take away the inside angle give you instead?'}],
      end:{task:'Leo made the same slip on his spin plan. Find the real reflex angle and fix his note.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to Leo\'s spin ↓'}}},

    /* Show What You Know, at the end: the unit closes. */
    wrap:{title:'Every Kind of Turn', sub:'The end of the angles', play:'Back to the stand',
      alt:'Sunset on the hill. al-Biruni and Nasir pack the astrolabe while the plain glows below.',
      people:['bir','nasir'],
      objects:[{id:'rim',kind:'angle',x:186,y:150,len:28,r1:0,r2:180,name:'a half turn'}],
      script:[
        {w:'nasir',t:'Master, now I know every kind: acute, right, obtuse, straight, reflex, and the full turn.'},
        {card:'<b class="h">Honest history</b><span class="hand">The astrolabe\'s rim is marked all the way round, 360 degrees.<br>al-Biruni wrote a whole book on reading it,<br>and measured the Earth with angles from a hill near here.</span>'},
        {focus:['rim']},{tags:['rim:name']},
        {w:'bir',t:'A half turn is a straight line. Past it, the angle is reflex, until it comes all the way round.'},
        {w:'nasir',t:'And next? More angles?'},
        {w:'bir',t:'Next, lines: where they cross at square corners, and where they never meet at all.'}],
      end:{lead:'📜 The full turn',task:'You found reflex angles two ways. Next comes the Unit 15 review, then Lines and Shapes.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'bir',name:'al-Biruni',role:'Scholar of the stars and the Earth',
    hello:'Peace be with you! Up here if you need me. Today we turn past the straight line.',
    top:'Peace be with you!',bottom:'Well done!',
    decor:[{at:0.45,kind:'astrolabe',say:'My astrolabe: its rim goes all the way round, 360 degrees.'}],
    tabs:{
      warmup:{say:'Warm up first. Then trace the long way round.',
        ask:[{q:'What is a full turn?',a:'All the way round back to where you started: 360°, four square corners.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Half turn or full turn?',
        ask:[{q:'How do I check a reflex angle?',a:'It must be more than 180° and less than 360°, and with the inside angle it makes 360°.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Full-turn facts: 360 is the whole way round.',
        ask:[{q:'Why 4 × 90?',a:'Four square corners fit round one point: a full turn.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s skate park jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Trace the long way round, then measure.',
        ask:[{q:'How do I trace?',a:'Grab the red pencil on the dark ray and drag it round the vertex, past the straight line, to the orange ray.'},
             {q:'How do I read the full-circle protractor?',a:'Put its center on the vertex and turn it until its 0 line lies on the dark ray. Read the row that counts the way you traced.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'360 minus the inside angle.',
        ask:[{q:'Why 360?',a:'The inside angle and the reflex angle together go all the way round.'}]},
      {sel:'#mk-key',say:'These are my rules for the full turn.',
        ask:[{q:'Is 180° reflex?',a:'No. Exactly 180° is a straight angle. Reflex is more than 180°.'}]},
      {sel:'#mk-worked',say:'Extend a ray: 180 plus the extra part.',
        ask:[{q:'Why extend the ray?',a:'It makes a straight line, 180°. Then only the extra part past it needs measuring.'}]},
      {sel:'#mk-table',say:'Three reflex angles, three tools.',
        ask:[{q:'How do I use the straight edge?',a:'Drag it onto the vertex dot. It lies along the dark ray and carries it on through the vertex.'}]},
      {sel:'#mk-fix',say:'Leo\'s reflex angle is too small. Can you find why?',
        ask:[{q:'What did he do wrong?',a:'He took 72 from 180. The two angles make a full turn, 360.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Past the straight line is reflex. 360 minus the inside, or 180 plus the extra part.'}]},
      {sel:'#mk-prove',say:'Prove it! Two ways that agree.',
        ask:[{q:'What makes a good proof?',a:'The name of the angle, both ways of finding it, and why both give the same number.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}

/* Warm-Up · Think: rays at 0° and 80°: the long way is 280° (Kai's 80° is the short way) */
function modelThink(m){
  OAOKit.angleBoard(m,{key:'g4-4-15-05-think',mode:'reflex',height:380,
    todo:'<b>Two angles, one pair of rays.</b> Trace the long way round, then measure it with the full-circle protractor.',
    rounds:[{kind:'measure',d2:80,task:'Trace the long way round from the dark ray to the orange ray, then measure it.',
      m:[{v:'80',text:'That is Kai\'s angle, the short way round. You traced the long way.'}]}],
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-15-05-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={full:'Before you traced, you said the two ways together make a full turn. You were right!',
            half:'Before you traced, you thought they make a straight line.',
            unsure:'Before you traced, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 Both are right</div>'
    +'<p style="text-align:center;font-weight:800;">Kai measured the short way round: 80°. Wren measured the long way: 280°, a reflex angle. 80 + 280 = 360.</p>'
    +'<p class="cw-same-q"><b>Think:</b> could you have found 280° without the full-circle protractor?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-15-05-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>al-Biruni:</b> '+PRED[pr.id]+' The short way and the long way make 360. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'bir',true);}
  (function wait(){if(done('g4-4-15-05-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: inside 112° (reflex 248°), inside 64° (reflex 296°, traced the other way round) */
function modelGuided(m){
  OAOKit.angleBoard(m,{key:'g4-4-15-05-guided',mode:'reflex',height:380,
    rounds:[{kind:'inside',d2:112,task:'The <b>first spin</b>. The inside angle is marked. Trace the long way round, then find the reflex angle.'},
            {kind:'inside',d2:296,task:'The <b>second spin</b> opens the other way. Trace the long way round, then find it.'}]});
}
/* Lesson · Job 2: the full-circle protractor (205°), the straight edge (180° + 41°), an inside angle (152°) */
function modelTable(m){
  OAOKit.angleBoard(m,{key:'g4-4-15-05-table',mode:'reflex',height:380,
    rounds:[{kind:'measure',d2:205,task:'Spin 1: trace it, then measure it with the <b>full-circle protractor</b>.'},
            {kind:'extend',d2:221,extra:41,task:'Spin 2: trace it, then drag the <b>straight edge</b> onto the vertex. The extra part past the straight line is marked.'},
            {kind:'inside',d2:152,task:'Spin 3: the inside angle is marked. Trace the long way round and find it.'}],
    onDone:function(){setJob('j2',m);}});
  if(done('g4-4-15-05-table'))setJob('j2',m);
}
/* Lesson · Job 3: inside 72°: Leo wrote 108° (180 − 72); the reflex angle is 288° */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Leo\'s spin plan: "The inside angle is 72°, so the reflex angle is 108°."';m.appendChild(c);
  OAOKit.angleBoard(sub(m),{key:'g4-4-15-05-fix',mode:'reflex',height:380,
    rounds:[{kind:'inside',d2:288,task:'Trace the long way round, then find the real reflex angle.',
      m:[{v:'108',text:'That is Leo\'s answer: 180 − 72. 108° isn\'t even past a straight line. The two angles make 360.'}]}],
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: the straight edge, 180° + 66° = 246° (inside 114°) */
function modelProve(m){
  OAOKit.angleBoard(m,{key:'g4-4-15-05-prove',mode:'reflex',height:380,
    rounds:[{kind:'extend',d2:246,extra:66,task:'Trace the long way round, drag the straight edge onto the vertex, and find the angle.'}]});
}
/* Show What You Know · the optional bonus: draw a 310° reflex angle by drawing its inside angle */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): draw a reflex angle</div>'
    +'<p>A half protractor only goes to 180°. To draw a <b>310°</b> reflex angle, draw its inside angle instead: the two make 360°. '
    +'Work out the inside angle, then draw it. The long way round is your 310°.</p>';
  OAOKit.angleBoard(sub(wrap),{key:'g4-4-15-05-bonus',mode:'draw',
    rounds:[{d1:0,a:50,s:1,task:'Draw the inside angle of a 310° reflex angle.',yes:'360 − 310 = 50. The long way round your 50° angle is 310°.',
      no:'That is the partner from the other row. The inside angle of 310° is less than a square corner.'}]});
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.15.05', key:'g4-4-15-05', title:'Reflex Angles', unit:15, level:'The Long Way Round', standard:'MA.4.GR.1.1', boss:null,
  problem:{title:'Past the Straight Line',text:'Each job finds a reflex angle on the skate park\'s spin plans. Each job below uses today\'s math.',jobWord:'Skate park job',jobsTitle:'Skate park jobs'},
  jobs:[
    {id:'j1',t:'Measure the long way round',w:'Warm-Up · Two Angles, One Pair of Rays',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Find the spin plan\'s angles',w:'Lesson · The Spin Plan',go:'#mk-table',tab:'learn',coins:0},
    {id:'j3',t:'Fix Leo\'s spin',w:'Lesson · Leo\'s Spin',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .ab-wrap',i:0,rungs:['Drag the red pencil from the dark ray round the vertex, the long way, past the straight line, to the orange ray.',
      'Drag the full-circle protractor onto the vertex. Turn it with its knob until its red 0 line lies on the dark ray.',
      'Read the row that counts the way you traced. It must be more than 180.']},
    {sel:'#mk-guided .ab-wrap',i:0,rungs:['Trace the long way round first.',
      'The inside angle is marked in blue. The two angles make a full turn.',
      '360 − the inside angle.']},
    {sel:'#mk-table .ab-wrap',i:0,inside:false,rungs:['Trace the long way round each time.',
      'With the straight edge on, the dark ray becomes a straight line: 180°.',
      '180 + the extra part, or 360 − the inside angle.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Is 108° more than 180°? Then can it be reflex?',
      'Leo took 72 from 180. What do the two angles make together?',
      '360 − 72.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['The inside angle and the reflex angle make a full turn.',
      'A full turn is 360°.',
      '360 − 87.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['A reflex angle is more than 180°.',
      'And less than 360°.',
      'Is 182 between them?']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','80','280','360','short','long','both','rays']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','right','way']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['felix','hazel','atlas','cora','long way','short way','360','reflex','extend']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['108','180','half','less than 180','not reflex']},
                                 {label:'the fix',words:['288','360','full turn','360 − 72','360-72']}]},
    'journal-big':{min:12,chips:[{label:'the full turn',words:['360','full turn','all the way']},
                                 {label:'reflex',words:['reflex','more than 180','past','long way']},
                                 {label:'an example of your own',words:['°','=','−','-','+']}]},
    'journal-prove':{min:12,chips:[{label:'what kind',words:['reflex','more than 180','past the straight line']},
                                   {label:'both ways',words:['180 + 66','180+66','360 − 114','360-114','246','114']},
                                   {label:'why they agree',words:['360','full turn','straight line','180','together','same']}]}},
  bigIdea:'A full turn is 360°. A reflex angle turns more than 180° but less than 360°. Two rays make two angles, the short way and the long way round, and together they make 360°: reflex = 360° − inside. Or extend one ray into a straight line: reflex = 180° + the extra part past it.',
  words:[{w:'full turn',d:'turning all the way round, back to where you started: 360°'},
         {w:'reflex angle',d:'an angle that turns more than 180° but less than 360°'},
         {w:'inside angle',d:'the short way round between two rays; with the reflex angle it makes 360°'}],
  intendedWrong:['108°'],
  models:{think:bind(modelThink),guided:bind(modelGuided),table:bind(modelTable),fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/15-05/", "clips": {"176657c7": "bir-176657c7.mp3?v=cd2b1328", "cc4a5b28": "bir-cc4a5b28.mp3?v=8f2517b0", "c979bc43": "bir-c979bc43.mp3?v=c45c40f5", "ccdc4aa7": "bir-ccdc4aa7.mp3?v=71c16ee7", "702b3406": "bir-702b3406.mp3?v=75c73453", "ecdd1a89": "bir-ecdd1a89.mp3?v=ce1b5f65", "75d57a77": "bir-75d57a77.mp3?v=c71dddcb", "295571b5": "bir-295571b5.mp3?v=01a2971e", "04984a52": "bir-04984a52.mp3?v=61fbd132", "477bef0e": "bir-477bef0e.mp3?v=f28637ff", "5870c5ab": "bir-5870c5ab.mp3?v=5837a65e", "4c7c0a18": "bir-4c7c0a18.mp3?v=aced6555", "801482bf": "nasir-801482bf.mp3?v=747e98c3", "278cb989": "nasir-278cb989.mp3?v=8c03ed30", "ec5e3993": "nasir-ec5e3993.mp3?v=17c8bf02", "4f180987": "nasir-4f180987.mp3?v=7676852c", "29421787": "nasir-29421787.mp3?v=669c5312"}};

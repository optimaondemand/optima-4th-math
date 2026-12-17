/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/15-03 — edit there, not here */
window.PQ_VIDEO={"lesson": "15.03", "grade": 4, "prefix": "g4math-15-03", "manifestKey": "g4math-15-03", "title": "Drawing Angles", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: draw an angle from its measure: ray, center, edge, zero, count, dot, draw, check (produced: Claire + al-Biruni)", "title": "The Number Comes First", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Draw 72°", "tag": "72°", "title": "Ray, center, edge, zero, count, dot, draw", "col": "#E0703A", "body": "Count from the 0 on your ray."}, {"label": "The other row", "tag": "108°?", "title": "The partner angle", "col": "#1A6B8E", "body": "Estimate first, and the partner can't fool you."}], "script": "[al-Biruni] Peace be with you. When I set my astrolabe's arm, the number comes first. Today you draw an angle from its number.\n\n[ON SCREEN: Draw 72°]\nWe want a 72 degree angle for a ramp. First, estimate: 72 is less than 90, so the angle must be smaller than a square corner.\n\nDraw one ray. Its end point is the vertex. Put the protractor's center mark on the vertex, and lay the flat edge along the ray, with the curve on the side where the angle will open.\n\nThe ray points right, so start at the 0 on the right. Count up that row: 10, 20, all the way to 70, then two small marks: 72. Make a small pencil dot at the edge.\n\nTake the protractor away and draw a ray from the vertex through the dot. Mark the angle with a small arc and write 72 degrees.\n\n[ON SCREEN: The other row]\nWhat if you count on the other row? The dot lands at 108 instead: a wide angle. 72 and 108 sit at the same spot and add to 180. Your estimate said smaller than a square corner, so 108 can't be right.\n\nRay, center, edge, zero, count, dot, draw. Your turn."}}};
/* Lesson 4.15.03 · Drawing Angles · the classical-guide layer (al-Biruni, pictured on the hill near Nandana fort)
   Drawing starts with the number: lay the protractor on the ray, count from its 0, dot, draw the ray through the dot.
   Centerpiece: OAOKit.angleBoard mode 'draw' (lay the protractor on, drag the pencil dot along the rim, draw the ray).
   Windows: al-Biruni sets the astrolabe's arm to a number before he looks (the same move: the number comes first), and
   Nasir counts from the wrong end. The IP wins: see notes.md.
   Honest history: al-Biruni's books on finding places and distances are full of drawn figures: lines and angles set out
   from numbers he had measured. The windows picture him on the hill; the scenes are imagined. */
var CW_DATA = {
  key:'g4-4-15-03', room:'hill',
  place:{t1:'NEAR NANDANA · ABOUT 1020'},
  windows:{
    /* Warm-Up opener: setting the arm to a number first. */
    arm:{title:'The Number Comes First', sub:'Setting the arm', play:'Up the hill',
      alt:'Midday on the hill. al-Biruni stands by the astrolabe; on a board beside it, a ray is drawn and a second ray waits to be drawn.',
      people:['bir'],
      objects:[{id:'set',kind:'angle',x:178,y:152,len:30,r1:0,r2:144,name:'Nasir\'s setting'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'astro',label:'The arm',x:134,y:46,w:36,h:40,zoom:1.6,
         card:'<b class="h">The sighting arm</b>Turn it to a number on the rim first. Then look along it, and you see exactly where that number points.',
         lines:['Set the arm to a number first. Then look along it.']},
        {id:'desk',label:'The desk',x:234,y:96,w:40,h:22,zoom:1.6,
         card:'<b class="h">Drawings on the desk</b>Lines and angles set out on paper from numbers: a plan you can check later.',
         lines:['Drawings of lines and angles, set out from numbers.']}],
      script:[
        {narr:'Picture al-Biruni on the hill near Nandana at midday, the sun high over the plain.'},
        {w:'bir',t:'Peace be with you. Yesterday we read numbers off the rim. Today the number comes first.'},
        {explore:{need:2}},
        {enter:'nasir'},
        {w:'nasir',t:'Master, you told me to set the arm to thirty-six. I counted along the rim and stopped at thirty-six.'},
        {focus:['set']},{tags:['set:name']},
        {w:'bir',t:'Look at your arm. Thirty-six is much less than a square corner. Your arm opens far wider than that.',wonder:'Which end of the rim did Nasir start counting from?'},
        {prompt:'Nasir\'s arm opens wide, but he wanted a small angle. What went wrong?',save:'predict',choice:[
          {id:'row',say:'He counted from the 0 at the other end.',then:[{w:'bir',t:'Yes. Start from the 0 on your own starting line.'}]},
          {id:'num',say:'He picked the wrong number.',then:[{w:'bir',t:'The number was right. Look where he started counting.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'bir',t:'Look at where his count began. Then you will see.'}]}]},
        {w:'bir',t:'Kai made the same slip with a ramp. Try it there.'}],
      end:{task:'Kai\'s <b>138°</b> angle came out narrow. Draw the 138° angle yourself, from the 0 on the dark ray.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the long run ↓'}}},

    /* Lesson, before Find and Fix: the curve on the wrong side. */
    proof:{title:'The Other Side', sub:'Which way does it open?', play:'Back to the stand',
      alt:'Nasir kneels by a board with a ray that points left from a dot on the right. Two pencil marks sit on either side of the ray.',
      people:['bir','nasir'],
      objects:[{id:'left',kind:'angle',x:230,y:152,len:32,r1:180,r2:118,name:'the hilltop line'}],
      script:[
        {w:'nasir',t:'Master, this time the starting line points left, and the point of the angle is on the right. I am lost.'},
        {focus:['left']},{tags:['left:name']},
        {w:'bir',t:'Nothing changes. The center on the point, the flat edge along your line, the curve on the side where the angle opens.'},
        {w:'nasir',t:'And the 0 sits on my line, on the left. So I count on the row that starts on the left.'},
        {w:'bir',t:'Then estimate before you draw. If the number is small, your angle must look small.',wonder:'Why does the estimate catch the wrong row every time?'}],
      end:{task:'Leo\'s bowl rail came out as the partner angle. Draw it correctly and fix his mistake.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to Leo\'s rail ↓'}}},

    /* Show What You Know, at the end: honest history and the step to adding angles. */
    wrap:{title:'Figures on Paper', sub:'Plans made from numbers', play:'Back to the stand',
      alt:'Late afternoon under the awning. al-Biruni draws lines on a sheet at the low desk while Nasir holds the protractor-shaped half of a brass circle.',
      people:['bir','nasir'],
      objects:[{id:'two',kind:'angle',x:186,y:150,len:28,r1:0,r2:70,name:'two sightings'},{id:'book',kind:'note',x:240,y:132,w:20,h:16,name:'the figures'}],
      script:[
        {w:'nasir',t:'Master, why draw the angles on paper? You already measured them.'},
        {w:'bir',t:'A drawing keeps the plan. Anyone can check it later with their own protractor.'},
        {card:'<b class="h">Honest history</b><span class="hand">al-Biruni\'s books on finding places and distances<br>are full of figures: lines and angles<br>set out from measured numbers.</span>'},
        {focus:['two']},{tags:['two:name']},
        {w:'nasir',t:'This angle is two sightings side by side. Could I find the whole without measuring it?'},
        {w:'bir',t:'If you know both parts, yes. That is the next step: angles add up.'}],
      end:{lead:'📜 Drawing angles',task:'You drew angles from their measures. Next, after the Concept Check: angles that add up.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'bir',name:'al-Biruni',role:'Scholar of the stars and the Earth',
    hello:'Peace be with you! Up here if you need me. Today we draw angles.',
    top:'Peace be with you!',bottom:'Well done!',
    decor:[{at:0.45,kind:'astrolabe',say:'My astrolabe: I set its arm to a number before I look.'}],
    tabs:{
      warmup:{say:'Warm up first. Then draw Kai\'s angle the right way.',
        ask:[{q:'How is drawing different from measuring?',a:'Measuring starts with the angle and finds the number. Drawing starts with the number and makes the angle.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Estimate first every time.',
        ask:[{q:'How do I check a drawing?',a:'Compare it to a square corner. A small number must look small, a big number wide.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Partners of 180: the two rows of a protractor.',
        ask:[{q:'Why partners of 180?',a:'At any spot on a protractor, the two rows add to 180.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s skate park jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Lay the protractor on, dot, then draw.',
        ask:[{q:'How do I move the pencil dot?',a:'Once the protractor clicks on, drag the red dot along its edge to your number.'},
             {q:'How do I draw the ray?',a:'Drag the round end of the orange ray to the pencil dot. It snaps onto the dot.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Count from the 0 on the dark ray.',
        ask:[{q:'The protractor won\'t click on. Why?',a:'Its center must sit on the vertex, its flat edge along the dark ray, and its curve on the side the angle opens.'}]},
      {sel:'#mk-key',say:'These are my rules for drawing.',
        ask:[{q:'Why mark an arc?',a:'The arc shows which angle you mean, and you write its measure beside it.'}]},
      {sel:'#mk-worked',say:'The vertex on the right: count on the row whose 0 is on your ray.',
        ask:[{q:'Why the outer row here?',a:'The ray points left, and the outer row has its 0 on the left.'}]},
      {sel:'#mk-table',say:'Three angles for the builders.',
        ask:[{q:'How do I draw on a tilted ray?',a:'Turn the protractor with its knob until its flat edge lies along the tilted ray, then count from its 0.'}]},
      {sel:'#mk-fix',say:'Leo drew the partner angle. Can you find why?',
        ask:[{q:'What did he do wrong?',a:'He counted on the other row. 128 and 52 sit at the same spot and add to 180.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Ray, center, edge, zero, count, dot, draw, and check with an estimate.'}]},
      {sel:'#mk-prove',say:'Prove it! Explain every step.',
        ask:[{q:'What makes a good proof?',a:'Each step in order, and how your estimate showed you used the right row.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}

/* Warm-Up · Think: Kai's 138° (he drew the partner, 42°) */
function modelThink(m){
  OAOKit.angleBoard(m,{key:'g4-4-15-03-think',mode:'draw',
    todo:'<b>Kai\'s long run.</b> Draw a <b>138°</b> angle on the dark ray.',
    rounds:[{d1:0,a:138,s:1,task:'Lay the protractor on, dot at 138, and draw the ray.',yes:'That is 138°: wider than a square corner, like the estimate.',
      no:'That is Kai\'s angle: it counts from the 0 at the other end. 138° must be wider than a square corner.'}],
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-15-03-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={row:'Before you drew, you said Nasir counted from the 0 at the other end. You were right!',
            num:'Before you drew, you thought Nasir picked the wrong number.',
            unsure:'Before you drew, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 The number first, then the angle</div>'
    +'<p style="text-align:center;font-weight:800;">Counted from the 0 on the dark ray, 138° opens wide. Kai counted on the other row and drew 42°: 138 + 42 = 180.</p>'
    +'<p class="cw-same-q"><b>Think:</b> how could Kai have caught his mistake before he showed anyone?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-15-03-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>al-Biruni:</b> '+PRED[pr.id]+' Start from the 0 on your own ray, and estimate first. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'bir',true);}
  (function wait(){if(done('g4-4-15-03-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: 47° and 148° on a ray pointing right */
function modelGuided(m){
  OAOKit.angleBoard(m,{key:'g4-4-15-03-guided',mode:'draw',
    rounds:[{d1:0,a:47,s:1,task:'The <b>kicker ramp</b>: draw a <b>47°</b> angle.'},
            {d1:0,a:148,s:1,task:'The <b>long bank</b>: draw a <b>148°</b> angle.'}]});
}
/* Lesson · Job 2: 85° with the vertex on the right, 95° on a tilted ray, 162° */
function modelTable(m){
  OAOKit.angleBoard(m,{key:'g4-4-15-03-table',mode:'draw',height:300,vertex:[230,250],
    rounds:[{d1:180,a:85,s:-1,names:['P','Q'],task:'Draw <b>∠PQR = 85°</b>. The vertex Q is on the right, and the ray QP points left.'},
            {d1:30,a:95,s:1,names:['S','T'],task:'Draw <b>∠STU = 95°</b> on the tilted ray TS. Turn the protractor to lay it along the ray.'},
            {d1:0,a:162,s:1,names:['V','W'],task:'Draw <b>∠VWX = 162°</b>, almost a straight line.'}],
    onDone:function(){setJob('j2',m);}});
  if(done('g4-4-15-03-table'))setJob('j2',m);
}
/* Lesson · Job 3: Leo's 128° rail came out 52° */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Leo\'s plan: "Bowl rail, 128°." The angle he drew measures 52°.';m.appendChild(c);
  OAOKit.angleBoard(sub(m),{key:'g4-4-15-03-fix',mode:'draw',
    rounds:[{d1:0,a:128,s:1,task:'Draw the bowl rail\'s <b>128°</b> angle correctly.',
      no:'That is Leo\'s 52°: the other row. 128° is wider than a square corner.'}],
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: 33° on a tilted ray */
function modelProve(m){
  OAOKit.angleBoard(m,{key:'g4-4-15-03-prove',mode:'draw',height:320,vertex:[300,120],
    rounds:[{d1:200,a:33,s:1,names:['A','B'],task:'Draw <b>∠ABC = 33°</b> on the tilted ray BA.'}]});
}
/* Show What You Know · the optional bonus: the other row */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): the other row</div>'
    +'<p>Counting on the wrong row turns a 64° angle into a 116° angle.</p>';
  OAOKit.asks(sub(wrap),'g4-4-15-03-bonus',[
    {q:'What does the wrong row turn a 9° angle into?',a:'171',u:'°',hint:'The two rows at one spot add to 180.'},
    {q:'Which angle comes out the same on either row?',a:'90',u:'°',hint:'Which number is its own partner: ? + ? = 180.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.15.03', key:'g4-4-15-03', title:'Drawing Angles', unit:15, level:'The Number Comes First', standard:'MA.4.GR.1.2', boss:null,
  problem:{title:'Exact Drawings',text:'Each job draws angles for the class skate park plans. Each job below uses today\'s math.',jobWord:'Skate park job',jobsTitle:'Skate park jobs'},
  jobs:[
    {id:'j1',t:'Draw Kai\'s long run',w:'Warm-Up · Kai\'s Long Run',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Draw the builders\' angles',w:'Lesson · Draw the Plan\'s Angles',go:'#mk-table',tab:'learn',coins:0},
    {id:'j3',t:'Fix Leo\'s bowl rail',w:'Lesson · Leo\'s Bowl Rail',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .ab-wrap',i:0,rungs:['Drag the protractor so its center sits on the vertex and its flat edge on the dark ray.',
      'The dark ray points right: count up the row whose 0 is on the right, and drag the red dot to 138.',
      'Drag the orange ray\'s round end to the dot. Then check: is it wider than a square corner?']},
    {sel:'#mk-guided .ab-wrap',i:0,rungs:['Lay the protractor on first. It clicks on when it is close.',
      'Slide the red pencil dot along the edge from the 0 on the dark ray up to your number.',
      'Drag the orange ray to the dot, and check it against your estimate.']},
    {sel:'#mk-table .ab-wrap',i:0,inside:false,rungs:['Put the center on the vertex and the flat edge on the dark ray. The curve goes on the side the angle opens.',
      'For a ray that points left, the 0 is on the left. For a tilted ray, turn the protractor with its knob.',
      'Count from that 0 to the number, dot, and draw.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Estimate: 128° is more than 90°, so the angle must be wider than a square corner.',
      'Leo\'s 52° is the partner: 128 + 52 = 180.',
      'Count from the 0 on the dark ray, not from the other end.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['Theo counted on the wrong row.',
      'The wrong row gives the partner angle.',
      'Partners add to 180: 64 + ? = 180.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['Count on the row whose 0 sits on your ray.',
      'Kai\'s ray points left.',
      'Which row has its 0 on the left?']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','narrow','small','138','42','wide','kai','square corner']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','row','wrong']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['felix','hazel','atlas','cora','estimate','row','0','zero','partner','180']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['52','other row','wrong row','partner','row']},
                                 {label:'the fix',words:['128','estimate','wider','more than 90','0 on','zero']}]},
    'journal-big':{min:12,chips:[{label:'the steps',words:['ray','center','vertex','edge','zero','0','count','dot','draw']},
                                 {label:'check',words:['estimate','check','square corner','partner','180','arc']},
                                 {label:'an example of your own',words:['°','degrees','ramp','rail','angle']}]},
    'journal-prove':{min:12,chips:[{label:'the steps',words:['center','vertex','edge','turn','knob','zero','0','count','dot','draw']},
                                   {label:'the measure',words:['33','33°']},
                                   {label:'the right row',words:['estimate','less than 90','row','0 on','small','not 147']}]}},
  bigIdea:'To draw an angle, draw one ray, put the protractor\'s center on its end point and the flat edge along it, count from the 0 on that ray to the number, make a pencil dot, and draw the ray through the dot. Mark it with an arc. Estimate first: counting on the other row draws the partner angle, and the two add to 180.',
  words:[{w:'pencil dot',d:'a small mark at the protractor\'s edge, right at the number you want'},
         {w:'partner angle',d:'the angle you get from the other row; an angle and its partner add to 180°'},
         {w:'arc',d:'a small curve drawn at the vertex to show which angle you mean'}],
  intendedWrong:['52°','42°'],
  models:{think:bind(modelThink),guided:bind(modelGuided),table:bind(modelTable),fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/15-03/", "clips": {"67a842e6": "bir-67a842e6.mp3?v=f0c0ab76", "d8fb92b0": "bir-d8fb92b0.mp3?v=33787eac", "6a562cf4": "bir-6a562cf4.mp3?v=b6c89a82", "a0b0a426": "bir-a0b0a426.mp3?v=39e2d8e3", "5c31440e": "bir-5c31440e.mp3?v=dc1355ed", "0e345188": "bir-0e345188.mp3?v=f2d36cfa", "a956ba6e": "bir-a956ba6e.mp3?v=d500d155", "43762734": "bir-43762734.mp3?v=93b93fdb", "235517a2": "bir-235517a2.mp3?v=1b79f48b", "ce774b60": "bir-ce774b60.mp3?v=7a690501", "767931aa": "bir-767931aa.mp3?v=70c3765e", "fd4daef8": "bir-fd4daef8.mp3?v=48e84142", "5ec6ddaf": "nasir-5ec6ddaf.mp3?v=5831bbd5", "4f06b104": "nasir-4f06b104.mp3?v=b7bd616f", "a97a408e": "nasir-a97a408e.mp3?v=97112571", "2297b6fe": "nasir-2297b6fe.mp3?v=759ee976", "29ab2d8e": "nasir-29ab2d8e.mp3?v=1c9d8757"}};

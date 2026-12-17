/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/17-03 — edit there, not here */
window.PQ_VIDEO={"lesson": "17.03", "grade": 4, "prefix": "g4math-17-03", "manifestKey": "g4math-17-03", "title": "Faces and Edges of Cuboids", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: a frame is 12 edges in 3 groups of 4; total edge length = 4 × length + 4 × width + 4 × height (produced: Claire + Dürer)", "title": "Three Groups of Four", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Three groups of four", "tag": "🥤", "title": "4 lengths, 4 widths, 4 heights", "col": "#E0703A", "body": "12 edges in all."}, {"label": "Total edge length", "tag": "📏", "title": "Add the groups", "col": "#1A6B8E", "body": "A cube: 12 × one edge."}], "script": "[Dürer] Good day, and welcome to the last lesson of the year.\n\n[ON SCREEN: Three groups of four]\nA box has 12 edges in three groups of four: four along the length, four across the width, four up the height.\n\n[ON SCREEN: Total edge length]\nA frame needs a straw on every edge, so four of each length. Add the groups: 4 times the length, plus 4 times the width, plus 4 times the height. That is the total edge length.\n\nYour turn: build the toy drive's frames. Old friends are waiting for you."}}};
/* Lesson 4.17.03 · Faces and Edges of Cuboids · the year's finale · the classical-guide layer (Albrecht Dürer, Nuremberg, 1525)
   A box frame is its 12 edges in 3 groups of 4: 4 lengths, 4 widths, 4 heights. Total edge length = 4 × length +
   4 × width + 4 × height; a cube's 12 edges all match. Key mix-up: one straw of each length is only 3 edges.
   Centerpiece: OAOKit.boxBoard mode 'frame' (straws from a cup on a centimeter ruler, one on every edge).
   The finale (Porter, 1 Dec 2026): the year's display box, one part from each guide in their own room (Leonardo: area;
   Stevin: decimals; al-Biruni: measurement; Abu'l-Wafa: sharing), then all of them together (imagined); the guides'
   cinematic opening; a printable net of the student's own box (OAOKit.boxNet); the Grade 4 certificate on My Math Map.
   Honest history: Dürer printed "Instruction in Measurement" in 1525; Leonardo worked in Milan in the 1490s; Stevin
   printed "De Thiende" (decimals) in Leiden in 1585; al-Biruni measured the size of the Earth from a hill near Nandana
   (about 1020); Abu'l-Wafa wrote a book of arithmetic for the clerks and merchants of Baghdad (about 990). They never
   met: the closing window says so. Hans is made up. The IP wins. */
var CW_DATA = {
  key:'g4-4-17-03', room:'nuremberg',
  place:{t1:'NUREMBERG · 1525'},
  windows:{
    /* Warm-Up opener: Hans thinks a frame needs one straw of each length. */
    straws:{title:'A Box of Only Edges', sub:'The wire frame', play:'Into the workshop',
      alt:'Dürer\'s workshop in Nuremberg. On the workbench stands a wire frame shaped like a box; Hans holds three straws.',
      people:['durer'],
      objects:[{id:'wf',kind:'segs',x:82,y:76,w:30,h:22,segs:[],name:'the wire frame'}],
      exploreText:'Click the thing that glows gold to look up close.',
      spots:[
        {id:'frame',label:'The wire frame',x:80,y:74,w:34,h:26,zoom:1.6,
         card:'<b class="h">The wire frame</b>A box made of nothing but its edges. Count the wires: each one is an edge.',
         lines:['A box with nothing but its edges. Every wire is one edge.']}],
      script:[
        {narr:'Picture Albrecht Dürer in his workshop in Nuremberg, in the year 1525.'},
        {w:'durer',t:'Good day. Today we build a box out of nothing but its edges: a frame, like the wire one on my bench.'},
        {explore:{need:1}},
        {enter:'hans'},
        {w:'hans',t:'Master, I will make one from straws. A box is long, wide and tall, so I need three straws.'},
        {focus:['wf']},{tags:['wf:name']},
        {w:'durer',t:'Three straws, Hans? Count the edges of my wire frame.',wonder:'How many straws does a frame need?'},
        {prompt:'Hans thinks a frame needs 3 straws. What do you think?',save:'predict',choice:[
          {id:'more',say:'More: every edge needs its own straw.',then:[{w:'durer',t:'Yes. Every edge of the frame needs its own straw.'}]},
          {id:'three',say:'3 straws: one for each length.',then:[{w:'durer',t:'Then where do the other edges come from? Count them on the wire frame.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'durer',t:'Then count the edges of the wire frame, one at a time.'}]}]},
        {w:'durer',t:'The toy drive has a frame to build too. Try it there.'}],
      end:{task:'Felix says the kite box frame needs 3 straws, one of each length. Build the frame: <b>is Felix right</b>?',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the kite box ↓'}}},

    /* Lesson, before Find and Fix: twelve straws all as long as the longest edge. */
    long:{title:'Twelve Long Straws', sub:'Hans measures again', play:'Back to the bench',
      alt:'Hans holds a long straw against a short edge of the wire frame; it sticks out past the corner.',
      people:['durer','hans'],
      objects:[{id:'wf2',kind:'segs',x:82,y:76,w:30,h:22,segs:[[84,82,118,82,'#C8102E']],name:'a long straw on a short edge'}],
      script:[
        {w:'hans',t:'Master, I cut 12 straws, all as long as the longest edge. One straw for every edge!'},
        {w:'durer',t:'Hold one up to a short edge, Hans.'},
        {focus:['wf2']},{tags:['wf2:name']},
        {w:'hans',t:'It sticks out past the corner! The short edges need short straws.'},
        {w:'durer',t:'Twelve straws, yes. But only 4 of them are as long as the box. Measure each group.',wonder:'How many straws of each length?'}],
      end:{task:'Leo says all 12 straws of the flute box frame are 7 cm long. Build the frame and fix his note.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to Leo\'s note ↓'}}},

    /* ═══ the send-off: each guide of the year, in their own room, hands over one part of the display box ═══ */
    leonardo:{title:'A Pane of Glass', sub:'Leonardo\'s gift', play:'Visit Leonardo', room:'workshop', t1:'MILAN, ITALY · 1495',
      alt:'Leonardo da Vinci in his workshop in Milan, holding up a pane of glass.',
      people:['leo'],
      script:[
        {narr:'Picture Leonardo da Vinci in his workshop in Milan, in the year 1495. He has a gift for your display box.'},
        {w:'leo',t:'Hello again, my friend! I hear you are building a box to hold the whole year.'},
        {w:'leo',t:'Every box needs a window. Here is glass for the top and the front. How much glass is each pane?'},
        {card:'<b class="h">Leonardo\'s part</b><span class="hand">The top: 50 cm by 30 cm.<br>The front: 50 cm by 20 cm.</span>'},
        {w:'leo',t:'Measure it the way we measured my floors and gardens: square by square, row by row.',wonder:'How many square centimeters of glass?'},
        {w:'leo',t:'Arrivederci! It was a joy to measure with you.'}],
      end:{lead:'🪟 Leonardo\'s part',task:'Find the area of the two panes of glass for the display box.',
        go:{tab:'assignment',sel:'[data-mk-model="cap1"]',label:'Go to Leonardo\'s part ↓'}}},
    stevin:{title:'Gold Trim in Tenths', sub:'Stevin\'s gift', play:'Visit Simon Stevin', room:'press', t1:'LEIDEN · 1585',
      alt:'Simon Stevin in his print shop in Leiden, holding a roll of gold trim.',
      people:['sim'],
      script:[
        {narr:'Picture Simon Stevin in his print shop in Leiden, in the year 1585.'},
        {w:'sim',t:'Goedendag! I printed a little book to teach everyone decimals. Your box can use them.'},
        {w:'sim',t:'The display box is 0.5 meters long, 0.3 meters wide and 0.2 meters tall. Gold trim goes on every edge.'},
        {card:'<b class="h">Stevin\'s part</b><span class="hand">0.5 m · 0.3 m · 0.2 m<br>Trim on all 12 edges.</span>'},
        {w:'sim',t:'Three groups of four, then add them. Keep your tenths lined up.',wonder:'How many meters of trim?'},
        {w:'sim',t:'Tot ziens! Keep every tenth in its place.'}],
      end:{lead:'✨ Stevin\'s part',task:'Find how many meters of gold trim the display box needs.',
        go:{tab:'assignment',sel:'[data-mk-model="cap2"]',label:'Go to Stevin\'s part ↓'}}},
    biruni:{title:'Measure It Twice', sub:'al-Biruni\'s gift', play:'Visit al-Biruni', room:'hill', t1:'NEAR NANDANA · ABOUT 1020',
      alt:'al-Biruni on a hilltop, looking out over the plain with his measuring tools.',
      people:['bir'],
      script:[
        {narr:'Picture al-Biruni on a hill near Nandana, about the year 1020.'},
        {w:'bir',t:'Peace be with you. From this hill I measured the size of the whole Earth. A good measurer always checks a second way.'},
        {w:'bir',t:'Measure the wooden frame in centimeters: 50, 30 and 20 cm. Then change it to meters.'},
        {card:'<b class="h">al-Biruni\'s part</b><span class="hand">50 cm · 30 cm · 20 cm<br>Wood on all 12 edges.</span>'},
        {w:'bir',t:'Does it match Stevin\'s trim? Two ways that agree are a measure you can trust.',wonder:'Will the two answers match?'},
        {w:'bir',t:'Farewell. Measure twice, and trust what agrees.'}],
      end:{lead:'📏 al-Biruni\'s part',task:'Measure the wooden frame in centimeters, then in meters.',
        go:{tab:'assignment',sel:'[data-mk-model="cap3"]',label:'Go to al-Biruni\'s part ↓'}}},
    wafa:{title:'Fair Shares of Gold Cord', sub:'Abu\'l-Wafa\'s gift', play:'Visit Abu\'l-Wafa', room:'baghdad', t1:'BAGHDAD · ABOUT 990',
      alt:'Abu\'l-Wafa in a craftsmen\'s workshop in Baghdad, holding a length of gold cord.',
      people:['wafa'],
      script:[
        {narr:'Picture Abu\'l-Wafa with the craftsmen of Baghdad, about the year 990.'},
        {w:'wafa',t:'Welcome back. I wrote a book of arithmetic for the clerks and merchants of Baghdad, so they could share things fairly.'},
        {w:'wafa',t:'Here is 0.8 meters of gold cord for the 4 edges that stand up. Cut it into 4 equal pieces.'},
        {card:'<b class="h">Abu\'l-Wafa\'s part</b><span class="hand">0.8 m of gold cord<br>4 equal pieces.</span>'},
        {w:'wafa',t:'Fair shares, my friend. Then see if each piece fits an edge that stands up.',wonder:'How long is each piece?'},
        {w:'wafa',t:'Go in peace. Every line you draw, draw it true.'}],
      end:{lead:'🪡 Abu\'l-Wafa\'s part',task:'Share the gold cord into 4 equal pieces for the display box.',
        go:{tab:'assignment',sel:'[data-mk-model="cap4"]',label:'Go to Abu\'l-Wafa\'s part ↓'}}},

    /* the closing window: all the guides in one room, labeled as imagined */
    together:{title:'Everyone Together', sub:'The end of the year', play:'Meet everyone', t1:'NUREMBERG · IMAGINED',
      alt:'Dürer\'s workshop, imagined: Leonardo, Simon Stevin, al-Biruni and Abu\'l-Wafa stand together with Dürer and Hans.',
      people:['leo','sim','bir','wafa','durer','hans'],
      script:[
        {card:'<b class="h">Imagined</b><span class="hand">These guides lived hundreds of years apart<br>and never met. Just for today,<br>picture them all in one room.</span>'},
        {card:null},
        {w:'durer',t:'Welcome, friends! Look: the display box is finished, and every part came from one of you.'},
        {w:'leo',t:'The glass is mine. Look how it shines.'},
        {w:'sim',t:'And the trim, every tenth of it.'},
        {w:'bir',t:'Measured twice, and the two ways agree.'},
        {w:'wafa',t:'And the gold cord, shared fairly.'},
        {w:'hans',t:'Master, but who did all the measuring?'},
        {w:'durer',t:'The student did. Every part, all year long.'},
        {w:'durer',t:'Thank you for a wonderful year of math. Now make a box of your own to keep.'}],
      end:{lead:'🎓 The year is complete',task:'You finished the display box with every guide of the year. Make your keepsake box, then find your Grade 4 certificate on My Math Map.',
        go:{tab:'assignment',sel:'#mk-keep',label:'Make my keepsake ↓'}}}
  },
  guide:{who:'durer',name:'Dürer',role:'Painter and printmaker of Nuremberg',
    hello:'Good day! Up here if you need me. Today we build frames and finish the year.',
    top:'Good day!',bottom:'Well done!',
    decor:[{at:0.45,kind:'cubenet',say:'A page from my book: a solid drawn flat, ready to cut and fold.'}],
    tabs:{
      warmup:{say:'Warm up first. Then build Felix\'s frame.',
        ask:[{q:'What is a frame?',a:'A box made of nothing but its edges.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Show what you know, then finish the display box with every guide.',
        ask:[{q:'Who are the guides in the windows?',a:'The guides of the whole year: Leonardo, Simon Stevin, al-Biruni and Abu\'l-Wafa.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Quick facts to warm up.',
        ask:[{q:'Why these facts?',a:'A frame has 3 groups of 4 edges, so you multiply by 4 a lot today.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s toy drive jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Drag a straw onto every edge.',
        ask:[{q:'How do I put a straw on?',a:'Press on a straw in the cup and drag it onto an edge of the box.'},
             {q:'Why did my straw come back?',a:'It was the wrong length for that edge. Count the edge\'s centimeter marks.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Measure, then build.',
        ask:[{q:'How do I measure a straw?',a:'Each straw lies on the ruler, starting at 0. Read where it ends.'}]},
      {sel:'#mk-key',say:'Three groups of four.',
        ask:[{q:'How do I find the total edge length?',a:'4 × length + 4 × width + 4 × height.'}]},
      {sel:'#mk-worked',say:'Three frames, all measured.',
        ask:[{q:'Why is the cube different?',a:'All 12 of its edges match, so it is 12 × one edge.'}]},
      {sel:'#mk-table',say:'Build each frame, then add.',
        ask:[{q:'How do I check my total?',a:'Make sure you used 12 straws: 4 of each length.'}]},
      {sel:'#mk-fix',say:'Leo used 12 long straws. Measure the edges.',
        ask:[{q:'What did he get wrong?',a:'Only 4 edges are 7 cm long. The other 8 are shorter.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'A frame is 3 groups of 4 edges. Add 4 lengths, 4 widths and 4 heights.'}]},
      {sel:'#mk-prove',say:'Prove it with a box of your own.',
        ask:[{q:'What makes a good proof?',a:'Name the 3 groups of 4 and show how you added them.'}]},
      {sel:'#mk-display',say:'The year\'s display box. Every guide brings a part.',
        ask:[{q:'Do I need every part?',a:'Yes: all four parts finish the box, and the job.'}]},
      {sel:'#mk-keep',say:'A box of your own, to keep.',
        ask:[{q:'Will it fold?',a:'Yes: it is your box\'s net. Cut the solid lines, fold the dashed ones.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}

/* Warm-Up · Think: Felix thinks the kite box frame needs one straw of each length. Build it. */
function modelThink(m){
  OAOKit.boxBoard(m,{key:'g4-4-17-03-think',mode:'frame',
    todo:'<b>Felix\'s kite box.</b> Drag a straw onto every edge of the frame.',
    rounds:[{L:7,W:2,H:1,task:'<b>The kite box.</b> How many straws does its frame need?',
      asks:[{q:'How many straws does the frame need?',a:12,hint:'Count the straws on the frame, the dashed edges in back too.'},
            {q:'How many of them are 7 cm long?',a:4,hint:'Count the straws of the longest color.'}],
      yes:'12 straws, 4 of each length. Felix\'s 3 straws were only 3 edges.'}],
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-17-03-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={more:'Before you built it, you said every edge needs its own straw. You were right!',
            three:'Before you built it, you thought 3 straws would be enough.',
            unsure:'Before you built it, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 The kite box frame, built</div>'
    +'<p style="text-align:center;font-weight:800;">One straw of each length is only 3 edges. A frame needs a straw on all 12: 4 lengths, 4 widths and 4 heights.</p>'
    +'<p class="cw-same-q"><b>Think:</b> which straws point the same way as each other?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-17-03-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Dürer:</b> '+PRED[pr.id]+' A frame is every edge of the box. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'durer',true);}
  (function wait(){if(done('g4-4-17-03-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: the toy chest frame */
function modelGuided(m){
  OAOKit.boxBoard(m,{key:'g4-4-17-03-guided',mode:'frame',
    rounds:[{L:6,W:2,H:3,task:'<b>The toy chest</b>: 6 cm long, 2 cm wide and 3 cm tall. A straw on every edge.',
      asks:[{q:'How many straws are 3 cm long?',a:4,hint:'Count the straws of one color.'},
            {q:'How much straw does the whole frame use?',a:44,u:'cm',hint:'4 × 6 + 4 × 2 + 4 × 3.'}],
      yes:'44 cm: 24 cm of long straws, 8 cm of short ones and 12 cm of straws standing up.'}]});
}
/* Lesson · Job 2: a cube frame and the robot box frame */
function modelTable(m){
  OAOKit.boxBoard(m,{key:'g4-4-17-03-table',mode:'frame',
    rounds:[{L:7,W:7,H:7,task:'<b>The dice tower</b> is a cube, every edge 7 cm.',
             asks:[{q:'How much straw does the cube frame use?',a:84,u:'cm',hint:'12 edges, all the same length.'}],yes:'84 cm: 12 straws of 7 cm.'},
            {L:8,W:6,H:3,task:'<b>The robot box</b> is 8 cm long, 6 cm wide and 3 cm tall.',
             asks:[{q:'How much straw does the robot box frame use?',a:68,u:'cm',hint:'Add the 3 groups of 4: lengths, widths and heights.'}],yes:'68 cm: 32 cm + 24 cm + 12 cm.'}],
    onDone:function(){setJob('j2',m);}});
  if(done('g4-4-17-03-table'))setJob('j2',m);
}
/* Lesson · Job 3: Leo's "12 × 7 = 84" for the flute box */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Leo\'s note: "A frame has 12 edges, and the box is 7 cm long. 12 × 7 = 84, so the frame needs 84 cm of straw."';m.appendChild(c);
  OAOKit.boxBoard(sub(m),{key:'g4-4-17-03-fix',mode:'frame',
    rounds:[{L:7,W:2,H:2,task:'<b>The flute box</b>: 7 cm long, 2 cm wide and 2 cm tall.',
      asks:[{q:'How many of the straws are 7 cm long?',a:4,hint:'Count the straws of the longest color.'},
            {q:'How much straw does the frame really use?',a:44,u:'cm',hint:'4 × 7 + 4 × 2 + 4 × 2.'}],
      yes:'44 cm. Only 4 edges are 7 cm long; the other 8 are 2 cm long.'}],
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: a box of the student's own size */
function modelProve(m){
  OAOKit.boxBoard(m,{key:'g4-4-17-03-prove',mode:'size',
    rounds:[{L:3,W:2,H:2,goal:'any',task:'<b>Your box.</b> Stretch it to any size, up to 8 cm on each edge.',
      q:'How much straw does your box\'s frame need, in cm?',a:function(d){return 4*d.L+4*d.W+4*d.H;},
      hint:'4 × length + 4 × width + 4 × height. Count the centimeter marks on each edge first.',yes:'Right: 3 groups of 4 edges, added.'}]});
}
/* Show What You Know · the optional bonus */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): frame puzzles</div><p>Picture a frame of straws.</p>';
  OAOKit.asks(sub(wrap),'g4-4-17-03-bonus',[
    {q:'Wren has 40 cm of straw. She makes a cube frame with 3 cm edges. How many cm of straw are left over?',a:'4',u:'cm',hint:'12 straws of 3 cm first.'},
    {q:'How many straws meet at each corner of a frame?',a:'3',hint:'One going along, one going back, one standing up.'}]);
}
/* Show What You Know · Job 4 · the year's display box, one part from each guide */
var CAP={
  cap1:[{q:'Area of the glass for the top, 50 cm by 30 cm:',a:'1500',u:'square centimeters',hint:'30 rows of 50 squares.'},
        {q:'Area of the glass for the front, 50 cm by 20 cm:',a:'1000',u:'square centimeters',hint:'20 rows of 50 squares.'}],
  cap2:[{q:'The 4 lengths: 4 × 0.5 m =',a:'2',u:'m',hint:'5 tenths, 4 times: 20 tenths.'},
        {q:'The 4 widths: 4 × 0.3 m =',a:'1.2',u:'m',hint:'3 tenths, 4 times: 12 tenths.'},
        {q:'The 4 heights: 4 × 0.2 m =',a:'0.8',u:'m',hint:'2 tenths, 4 times: 8 tenths.'},
        {q:'All the trim together:',a:'4',u:'m',hint:'Add the three groups, tenths under tenths.'}],
  cap3:[{q:'The wooden frame in centimeters, 4 × 50 + 4 × 30 + 4 × 20 =',a:'400',u:'cm',hint:'200 + 120 + 80.'},
        {q:'The same frame in meters:',a:'4',u:'m',hint:'100 cm make 1 m.'}],
  cap4:[{q:'0.8 m of gold cord cut into 4 equal pieces. Each piece:',a:'0.2',u:'m',hint:'8 tenths shared into 4 equal groups.'},
        {q:'Each piece in centimeters:',a:'20',u:'cm',hint:'1 tenth of a meter is 10 cm.'}]};
function capAll(){return ['cap1','cap2','cap3','cap4'].every(function(k){return done('g4-4-17-03-'+k);});}
function modelCap(k){return function(m){
  OAOKit.asks(sub(m),'g4-4-17-03-'+k,CAP[k],function(){if(capAll())setJob('j4',document.getElementById('mk-display')||m);});
  if(capAll())setJob('j4',m);};}
/* Show What You Know · the keepsake: stretch a box of your own, color its net, print it */
function modelKeep(m){
  var holder=sub(m),netEl=sub(m);
  var y=new Date().getFullYear(),mo=new Date().getMonth(),yr=mo>=6?y+'–'+(y+1):(y-1)+'–'+y;
  function showNet(){var A=OAOKit._ls('g4-4-17-03-keepbox',{})||{},d=A.lastDims;if(!d)return;netEl.innerHTML='';
    OAOKit.boxNet(netEl,{key:'g4-4-17-03-keepnet',L:d.L,W:d.W,H:d.H,title:'My Grade 4 box',
      labels:{back:'Leonardo · Stevin',front:'Grade 4 · '+yr,left:'al-Biruni',right:'Abu\'l-Wafa',bottom:'Dürer · Opti'}});}
  OAOKit.boxBoard(holder,{key:'g4-4-17-03-keepbox',mode:'size',
    rounds:[{L:4,W:3,H:2,goal:'any',task:'<b>Your box.</b> Stretch it to the size you like, then press Check to lay it flat.',yes:'Laid flat below: color it and print it.'}],
    onDone:function(){setTimeout(showNet,50);}});
}
/* the cinematic opening: the year's guides, each with a tool from their unit, then the display box frame (pictures only) */
function introScene(g,t){
  var A=window.CWART,x=g.x,n=6,gap=Math.min(34,(g.W-16)/n),foot=Math.round(g.H*0.82);
  var who=[null,'leo','sim','bir','wafa','durer'];
  function tool(i,cx,top){var c='#F5C518';
    if(i===0){g.rect(cx-12,top,24,5,'#F4D78A');for(var k=0;k<=6;k++)g.rect(cx-12+k*4,top,1,k%2?2:4,'#3B2417');}
    else if(i===1){for(var a=0;a<3;a++)for(var b=0;b<3;b++)g.rect(cx-9+a*6,top+b*6-6,5,5,(a+b)%2?'#55C8E8':'#3A7BD5');}
    else if(i===2){for(var k2=0;k2<10;k2++)g.rect(cx-12+k2*2.4,top,2,5,k2<3?'#2DB87A':'#FFF3DE');}
    else if(i===3){x.strokeStyle=c;x.lineWidth=1.5;x.beginPath();x.moveTo(cx-10,top+6);x.lineTo(cx+10,top+6);x.moveTo(cx-10,top+6);x.lineTo(cx+6,top-8);x.stroke();x.beginPath();x.arc(cx-10,top+6,7,-0.72,0);x.stroke();}
    else if(i===4){g.rect(cx-11,top-4,22,2,c);g.rect(cx-11,top+4,22,2,c);}
    else{g.rect(cx-3,top-6,6,6,'#FFF3DE');g.rect(cx-9,top,18,6,'#FFF3DE');g.rect(cx-3,top+6,6,6,'#FFF3DE');}}
  for(var i=0;i<n;i++){var a=0.15+i*1.1,p=g.ease(g.p(t,a,a+0.6));if(p<=0)continue;
    var cx=Math.round(g.cx+(i-(n-1)/2)*gap),dy=Math.round((1-p)*24);x.globalAlpha=p;
    if(i===0)g.owl(cx-8,foot-20+dy,t);else if(A&&!g.clean){var s=A.person(who[i],Math.floor(t*2)%2,false,false);x.drawImage(s,cx-Math.round(s.width/2),foot-s.height+dy);}
    tool(i,cx,foot-(i===0?34:66)+dy);if(p>=1&&g.once('g'+i))g.blip(440+i*80);x.globalAlpha=1;}
  /* the display box frame draws itself, edge by edge, above everyone */
  var e0=7,L=44,Hh=20,dx=16,dy2=-10,bx=g.cx-30,by=Math.round(g.H*0.3);
  var V=[[0,0],[L,0],[L,-Hh],[0,-Hh],[dx,dy2],[L+dx,dy2],[L+dx,dy2-Hh],[dx,dy2-Hh]];
  var E=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]],COL=['#C8102E','#2DB87A','#C8102E','#2DB87A','#C8102E','#2DB87A','#C8102E','#2DB87A','#55C8E8','#55C8E8','#55C8E8','#55C8E8'];
  E.forEach(function(e,k){var p=g.ease(g.p(t,e0+k*0.14,e0+k*0.14+0.3));if(p<=0)return;var a=V[e[0]],b=V[e[1]];
    x.strokeStyle=COL[k];x.lineWidth=2;x.beginPath();x.moveTo(bx+a[0],by+a[1]);x.lineTo(bx+a[0]+(b[0]-a[0])*p,by+a[1]+(b[1]-a[1])*p);x.stroke();});
  if(t>e0+2.2)g.sparkle(bx+L+dx+4,by+dy2-Hh-4,t,'#F5C518');
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.17.03', key:'g4-4-17-03', title:'Faces and Edges of Cuboids', unit:17, level:'Everyone Together', standard:'MA.5.GR.1.2', boss:null,
  problem:{title:'The Toy Drive Boxes',text:'The toy drive\'s last jobs: straw frames, then the year\'s display box. Each job below uses today\'s math.',jobWord:'Toy drive job',jobsTitle:'Toy drive jobs'},
  jobs:[
    {id:'j1',t:'Build the kite box frame',w:'Warm-Up · Felix\'s Straws',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Build two toy drive frames',w:'Lesson · Frames for the Toy Drive',go:'#mk-table',tab:'learn',coins:0},
    {id:'j3',t:'Fix Leo\'s note',w:'Lesson · Leo\'s Note',go:'#mk-fix',tab:'learn',coins:0},
    {id:'j4',t:'Finish the year\'s display box',w:'Show What You Know · The Year\'s Display Box',go:'#mk-display',tab:'assignment',coins:0}],
  intro:{card:false,len:9.5,hold:1,
    alt:'The year\'s guides appear one by one, each with a tool from their unit: Opti the owl with a ruler, Leonardo with a grid of squares, Simon Stevin with a strip of tenths, al-Biruni with an angle, Abu\'l-Wafa with two parallel lines, and Dürer with a flat net. Above them, the frame of a box draws itself, edge by edge.',
    scene:introScene},
  hints:[
    {sel:'#mk-think .bx-wrap',i:0,rungs:['Press on a straw in the cup and drag it onto an edge.',
      'Count the edges: some are dashed lines in back.',
      'Each length has a group: count the straws of one color.']},
    {sel:'#mk-guided .bx-wrap',i:0,rungs:['Each straw lies on the ruler from 0. Read where it ends.',
      'Count the centimeter marks along an edge to find which straw it needs.',
      'Add the groups: 4 of each length.']},
    {sel:'#mk-table .bx-wrap',i:0,inside:false,rungs:['Build the whole frame before you add.',
      'Same color, same length: 4 straws in each group.',
      'A cube has one group of 12 matching straws.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Are all 12 edges of the flute box 7 cm long?',
      'Count the centimeter marks on a short edge.',
      'Only the 4 lengths are 7 cm. The widths and heights are shorter.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['How many edges point the same way as the length?',
      '4 of each: 4 lengths, 4 widths, 4 heights.',
      'Try a smaller one: a box 3 cm by 1 cm by 1 cm has 12 + 4 + 4 = 20 cm of edges.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['A cube\'s 12 edges all match.',
      '12 straws, each the same length.',
      'Try another: 12 straws of 2 cm make 24 cm.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','edges','edge','long','wide','tall','box','straw','straws']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','more','enough','three','3']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['felix','hazel','atlas','cora','groups','rings','legs','every edge']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['leo','84','12 × 7','all 12','not all','long','7 cm']},
                                 {label:'the fix',words:['44','4 ×','groups','2 cm','short','shorter','only 4']}]},
    'journal-big':{min:12,chips:[{label:'the edges',words:['edge','edges','12','twelve','straw','straws','frame']},
                                 {label:'groups of 4',words:['4','four','groups','group','length','width','height']},
                                 {label:'an example of your own',words:['box','cereal','shoe','gift','dice','cube','toy','tissue','frame','kite']}]},
    'journal-prove':{min:12,chips:[{label:'the groups',words:['4 ×','four','groups','group','12','twelve']},
                                   {label:'adding them',words:['add','added','plus','+','total','together']},
                                   {label:'my box',words:['cm','long','wide','tall','length','width','height']}]}},
  bigIdea:'A box frame has 12 edges in 3 groups of 4: 4 lengths, 4 widths and 4 heights. To find the straw it needs, add 4 × length + 4 × width + 4 × height. One straw of each length is only 3 edges.',
  words:[{w:'frame',d:'a box made of nothing but its edges'},
         {w:'total edge length',d:'the lengths of all 12 edges of a box, added together'}],
  intendedWrong:[],
  models:{think:bind(modelThink),guided:bind(modelGuided),table:bind(modelTable),fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus),
          cap1:bind(modelCap('cap1')),cap2:bind(modelCap('cap2')),cap3:bind(modelCap('cap3')),cap4:bind(modelCap('cap4')),keep:bind(modelKeep)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/17-03/", "clips": {"914b0a70": "durer-914b0a70.mp3?v=bf88edf1", "3a097ba3": "durer-3a097ba3.mp3?v=21156fd0", "326ffa35": "durer-326ffa35.mp3?v=926dad73", "2f8c7507": "durer-2f8c7507.mp3?v=7024505b", "d9860b79": "durer-d9860b79.mp3?v=e2fe2b35", "a8cc1cdb": "durer-a8cc1cdb.mp3?v=6036306a", "f67583a6": "durer-f67583a6.mp3?v=a9b00e49", "cc7597c3": "durer-cc7597c3.mp3?v=7548167a", "1e61cb97": "durer-1e61cb97.mp3?v=c6316306", "294e3bc0": "durer-294e3bc0.mp3?v=9103fcd9", "41af1154": "durer-41af1154.mp3?v=3f74d2df", "e2b3c3fc": "durer-e2b3c3fc.mp3?v=07c75dab", "905704de": "hans-905704de.mp3?v=a8dc1f0d", "44c2c691": "hans-44c2c691.mp3?v=b59e80a8", "9cbe5e9b": "hans-9cbe5e9b.mp3?v=fa5821be", "e762ca83": "hans-e762ca83.mp3?v=8267b5e7", "36ea720f": "leo-36ea720f.mp3?v=1d125459", "7bfe98f6": "leo-7bfe98f6.mp3?v=2da5b464", "f1ec9e84": "leo-f1ec9e84.mp3?v=e11ff59c", "a88dc661": "leo-a88dc661.mp3?v=186361d5", "b06e89af": "leo-b06e89af.mp3?v=5fe9570b", "2eee3c1a": "sim-2eee3c1a.mp3?v=705d20e0", "98b863f2": "sim-98b863f2.mp3?v=5a2208b9", "fd6ff61a": "sim-fd6ff61a.mp3?v=a66c062f", "46934ba0": "sim-46934ba0.mp3?v=f3d1db00", "3831b26a": "sim-3831b26a.mp3?v=76d4a166", "ee06b0ff": "bir-ee06b0ff.mp3?v=ec665744", "653f7120": "bir-653f7120.mp3?v=de376c90", "bc225744": "bir-bc225744.mp3?v=4f8c9528", "26243e86": "bir-26243e86.mp3?v=3ffefd91", "7e9029f8": "bir-7e9029f8.mp3?v=6cca3690", "81d73f0e": "wafa-81d73f0e.mp3?v=4d6a5521", "b1882ac3": "wafa-b1882ac3.mp3?v=8e2f26b8", "6bcbc9bb": "wafa-6bcbc9bb.mp3?v=642cb390", "fd4487c2": "wafa-fd4487c2.mp3?v=73d0ec96", "6befd67c": "wafa-6befd67c.mp3?v=f5436349"}};

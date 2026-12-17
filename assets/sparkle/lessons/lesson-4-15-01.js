/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/15-01 — edit there, not here */
window.PQ_VIDEO={"lesson": "15.01", "grade": 4, "prefix": "g4math-15-01", "manifestKey": "g4math-15-01", "title": "The Size of Angles", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: an angle is a turn; compare it to a square corner and name it (produced: Claire + al-Biruni)", "title": "Angles Are Turns", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "A turn", "tag": "turn", "title": "One ray turns away from the other", "col": "#E0703A", "body": "The vertex is the hinge. The size is how far it turns."}, {"label": "The paper corner", "tag": "compare", "title": "Smaller, the same, bigger, or a line", "col": "#1A6B8E", "body": "Acute, right, obtuse, straight."}], "script": "[al-Biruni] Peace be with you. On this hill I measure the sky and the Earth with turns. Today you learn what a turn is.\n\n[ON SCREEN: A turn]\nTwo rays start at one point, the vertex. Turn one ray away from the other, like a door swinging on its hinge. The turn between them is an angle.\n\nMake the rays longer. Did the angle grow? No. The rays only reach farther. The size of an angle is how far it turns.\n\n[ON SCREEN: The paper corner]\nNow lay the corner of a sheet of paper on the vertex, one edge along the dark ray. The corner is a square corner: a right angle.\n\nIs the orange ray inside the corner? Then the angle is smaller: acute. On the corner's edge? Exactly the same: right. Outside the corner, but not a straight line? Bigger: obtuse. And when the two rays point opposite ways and make one straight line, that is a straight angle: two square corners side by side.\n\nSo: compare to a square corner, then name it. Your turn: make the four kinds of angles for Hazel's skate park."}}};
/* Lesson 4.15.01 · The Size of Angles · the classical-guide layer (al-Biruni, pictured on the hill near Nandana fort)
   An angle is a turn from one ray to the other, around the vertex; its size is how far it turns, not how long the rays are.
   Centerpiece: OAOKit.angleBoard: turn the orange ray by hand, lay the paper corner on the vertex, stack two angles.
   Windows: al-Biruni's astrolabe arm turned a little and turned far (the same move as Wren's two rails). The IP wins: see notes.md.
   Honest history: al-Biruni (973-1048) wrote a whole book on the astrolabe, and about 1020 he measured the Earth from a
   hill near Nandana fort with angles. No record tells what he did on any one day there: the windows say "picture him".
   No degrees in this lesson (Porter, 1 Dec 2026): they start in 4.15.02. */
var CW_DATA = {
  key:'g4-4-15-01', room:'hill',
  place:{t1:'NEAR NANDANA · ABOUT 1020'},
  windows:{
    /* Warm-Up opener: the astrolabe's arm turned a little, then far. */
    sky:{title:'The Turning Arm', sub:'A little turn and a big turn', play:'Up the hill',
      alt:'A hilltop at dawn. Far below, a wide plain with a river. On the ridge to the left stand the walls of a fort. A wooden stand holds a large brass astrolabe, and a canvas awning shades a low desk. Beside the stand, two rays drawn on a board show a small turn.',
      people:['bir'],
      objects:[{id:'arm',kind:'angle',x:178,y:152,len:30,r1:0,r2:35,name:'the arm\'s turn'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'astro',label:'The astrolabe',x:134,y:46,w:36,h:40,zoom:1.6,
         card:'<b class="h">The astrolabe</b>A brass circle marked all the way around its edge, with a long arm across the middle. You look along the arm at a star or a hilltop, and the arm turns.',
         lines:['A brass circle with an arm across it. Look along the arm, and it turns.']},
        {id:'fort',label:'The fort',x:12,y:44,w:66,h:30,zoom:1.5,
         card:'<b class="h">Nandana fort</b>An old fort on a ridge above the plain. From a hill near here, al-Biruni measured how big the Earth is, using angles.',
         lines:['From a hill near this fort, al-Biruni measured the Earth with angles.']}],
      script:[
        {narr:'Picture al-Biruni, about the year 1020, on a hill near the fort of Nandana. Far below, the plain stretches away to the edge of the sky.'},
        {w:'bir',t:'Peace be with you. I study the stars and the Earth. My favorite tool is the astrolabe.'},
        {explore:{need:2}},
        {enter:'nasir'},
        {w:'nasir',t:'Master, I turned the arm a little to look at the fort. Then I turned it far, to look at the top of the sky.'},
        {focus:['arm']},{tags:['arm:name']},
        {w:'bir',t:'Each time the arm turned away from where it started. That turn is an angle: two rays from one point.',wonder:'Is an angle bigger when its rays are longer, or when it turns farther?'},
        {prompt:'Which makes the bigger angle: the little turn or the far turn?',save:'predict',choice:[
          {id:'far',say:'The far turn.',then:[{w:'bir',t:'Perhaps. Keep that idea. Test it on two angles.'}]},
          {id:'long',say:'Whichever arm is longer.',then:[{w:'bir',t:'Perhaps. Test it: put one angle on top of the other.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'bir',t:'Good. Test it first, then decide.'}]}]},
        {w:'bir',t:'The skate park has the same question about its rails. Try it there.'}],
      end:{task:'Rail <b>K</b> has long rays and rail <b>M</b> has short rays. Stack them and find which angle <b>opens wider</b>.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the rails ↓'}}},

    /* Lesson, before Find and Fix: Nasir thinks the big astrolabe's long arm makes a bigger turn. */
    proof:{title:'Two Astrolabes', sub:'A long arm and a short arm', play:'Back to the stand',
      alt:'Nasir holds a small hand astrolabe beside the big one on the stand. Both arms are turned the same amount. Two angles are drawn on a board: one with long rays and one with short rays, opened the same.',
      people:['bir','nasir'],
      objects:[{id:'big',kind:'angle',x:176,y:156,len:34,r1:0,r2:50,name:'big arm'},
               {id:'small',kind:'angle',x:250,y:156,len:14,r1:0,r2:50,name:'small arm'}],
      script:[
        {w:'nasir',t:'Master, I turned the big arm and the small arm. The big arm made the bigger angle. Look how long it is!'},
        {focus:['big','small']},{tags:['big:name','small:name']},
        {w:'bir',t:'Lay one on top of the other, vertex on vertex. What do you see?'},
        {w:'nasir',t:'The rays line up. The long one only sticks out farther.'},
        {w:'bir',t:'Then they turned the same. A long arm does not make a bigger turn.',wonder:'What should you look at to compare two angles?'},
        {w:'bir',t:'Look at the opening near the vertex, Nasir, not at the length of the arm.'}],
      end:{task:'Kai made the same kind of slip on the skate park plan. Lay the paper corner on his angle and fix his label.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to Kai\'s label ↓'}}},

    /* Show What You Know, at the end: honest history and the step to degrees. */
    wrap:{title:'The Edge of the Circle', sub:'Where the marks come from', play:'Back to the stand',
      alt:'Evening on the hill. al-Biruni and Nasir stand by the astrolabe, its brass rim catching the low sun.',
      people:['bir','nasir'],
      objects:[{id:'rim',kind:'angle',x:186,y:150,len:28,r1:0,r2:90,sq:true,name:'a quarter turn'}],
      script:[
        {w:'nasir',t:'Today I only said smaller, the same, or bigger than a square corner. Can we say exactly how big a turn is?'},
        {w:'bir',t:'Yes. Look at the rim of the astrolabe. It is marked in tiny equal turns, all the way around.'},
        {card:'<b class="h">Honest history</b><span class="hand">The tiny equal turns are called degrees.<br>Astronomers in Babylon cut the circle into them,<br>long before al-Biruni. He used them every day.</span>'},
        {focus:['rim']},{tags:['rim:name']},
        {w:'bir',t:'A quarter turn, a square corner, is a set number of those marks. Tomorrow you count them.'},
        {w:'nasir',t:'With a half circle of brass, like half of the astrolabe\'s rim?'},
        {w:'bir',t:'Exactly. It is called a protractor.'}],
      end:{lead:'📜 Angles are turns',task:'You compared angles to a square corner. Next, you measure them exactly, in degrees.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'bir',name:'al-Biruni',role:'Scholar of the stars and the Earth',
    hello:'Peace be with you! Up here if you need me. Today we compare angles.',
    top:'Peace be with you!',bottom:'Well done!',
    decor:[{at:0.45,kind:'astrolabe',say:'My astrolabe: a brass rim marked all the way around, and an arm that turns.'}],
    tabs:{
      warmup:{say:'Warm up first. Then we stack two angles.',
        ask:[{q:'What is an angle?',a:'Two rays that start at the same point. That point is the vertex.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Compare to a square corner first.',
        ask:[{q:'How do I check my answer?',a:'Picture the paper corner on the vertex. Is the other ray inside it, on its edge, or outside?'}]}},
    spots:[
      {sel:'.fluency-box',say:'Quick facts about turns and corners.',
        ask:[{q:'What is a quarter turn?',a:'Turning from facing the front to facing a side wall. It makes a square corner.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s skate park jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Stack the two angles, vertex on vertex.',
        ask:[{q:'How do I stack them?',a:'Drag angle M by its round vertex dot onto the vertex dot of angle K.'},
             {q:'What do I look at?',a:'The opening near the vertex. Which top ray sticks out past the other?'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Turn the ray and use the paper corner.',
        ask:[{q:'How do I use the paper corner?',a:'Drag it onto the dot at the vertex. Its bottom edge lies on the dark ray. Then look where the orange ray is.'}]},
      {sel:'#mk-key',say:'These are my rules for the size of an angle.',
        ask:[{q:'Why don\'t long rays matter?',a:'The size is how far one ray turns from the other. Making the rays longer does not turn them any farther.'}]},
      {sel:'#mk-worked',say:'Each angle has the paper corner laid on it.',
        ask:[{q:'How is a straight angle like two square corners?',a:'Put two paper corners side by side on the vertex: together they make a straight line.'}]},
      {sel:'#mk-table',say:'Name every angle on the plan.',
        ask:[{q:'Some angles are turned sideways. Does that change the name?',a:'No. Picture the paper corner on the vertex, with one edge along a ray, wherever the angle points.'}]},
      {sel:'#mk-fix',say:'Kai judged by the size of his drawing. Can you find it?',
        ask:[{q:'What did he do wrong?',a:'He looked at how small the drawing was. The opening is wider than a square corner.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'An angle is a turn. Compare it to a square corner, then name it.'}]},
      {sel:'#mk-prove',say:'Prove it! Is Leo right?',
        ask:[{q:'What makes a good proof?',a:'Stack the angles and say what you saw. Then say what makes an angle bigger.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}
/* a small static angle for the naming job: first ray at r1, second at r2 (degrees, 0 = right), rays len long */
function pic(r1,r2,len,sq){var W=170,H=120,cx=85,cy=60,R=Math.PI/180,p=function(d,r){return [cx+r*Math.cos(d*R),cy-r*Math.sin(d*R)];},a=p(r1,len),b=p(r2,len),s='';
  var lo=Math.min(r1,r2),hi=Math.max(r1,r2);if(hi-lo>180){var t=lo;lo=hi;hi=t+360;}
  if(sq){var u=p(r1,12),v=p(r2,12);s+='<path d="M'+u[0]+' '+u[1]+' L'+(u[0]+v[0]-cx)+' '+(u[1]+v[1]-cy)+' L'+v[0]+' '+v[1]+'" fill="none" stroke="#9e4552" stroke-width="2.5"/>';}
  else{var c=p(lo,20),d=p(hi,20);s+='<path d="M'+c[0]+' '+c[1]+' A20 20 0 '+(hi-lo>180?1:0)+' 0 '+d[0]+' '+d[1]+'" fill="none" stroke="#E0703A" stroke-width="3"/>';}
  s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+a[0]+'" y2="'+a[1]+'" stroke="#2b2118" stroke-width="4" stroke-linecap="round"/>'
    +'<line x1="'+cx+'" y1="'+cy+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="#E0703A" stroke-width="4" stroke-linecap="round"/><circle cx="'+cx+'" cy="'+cy+'" r="4" fill="#2b2118"/>';
  return '<svg viewBox="0 0 '+W+' '+H+'" style="width:170px;max-width:100%" role="img" aria-label="An angle to name">'+s+'</svg>';}
/* choose a name for each angle: acute, right, obtuse or straight (saved; done when every one is right) */
function nameIt(m,key,list,onAll){var st=OAOKit._ls(key,null)||{pick:{}};var wrap=sub(m,'');wrap.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px';
  var msg=sub(m,'ok-msg');msg.setAttribute('aria-live','polite');
  function all(){if(list.every(function(x,i){return st.pick[i]===x.a;})){st.done=true;OAOKit._lsSet(key,st);onAll&&onAll();}}
  list.forEach(function(x,i){var c=document.createElement('div');c.className='ab-name';c.style.cssText='border:2px solid #E5DCC8;border-radius:12px;padding:6px;text-align:center;background:#FBF8F1';
    c.innerHTML='<div style="font-weight:900">'+x.t+'</div>'+pic(x.r1,x.r2,x.len,x.sq)+'<div class="ab-choices" style="justify-content:center"></div><div class="u13-fb" style="font-weight:900"></div>';
    var row=c.querySelector('.ab-choices'),fb=c.querySelector('.u13-fb');
    function mark(){if(st.pick[i]===x.a){fb.textContent='✓ '+x.a;fb.style.color='#1E8C5A';[].forEach.call(row.children,function(b){b.disabled=true;});}}
    ['acute','right','obtuse','straight'].forEach(function(k){var b=document.createElement('button');b.type='button';b.className='ok-btn';b.textContent=k;row.appendChild(b);
      b.onclick=function(){if(k===x.a){st.pick[i]=k;OAOKit._lsSet(key,st);msg.className='ok-msg';msg.textContent='';mark();all();}
        else{msg.className='ok-msg hint';msg.textContent=(x.no&&x.no[k])||'Not '+k+'. Picture the paper corner on the vertex, one edge along a ray.';}};});
    mark();wrap.appendChild(c);});
  all();}

/* Warm-Up · Think: rail K (long rays, a narrow turn) and rail M (short rays, a wider turn): M opens wider */
function modelThink(m){
  OAOKit.angleBoard(m,{key:'g4-4-15-01-think',mode:'stack',task:'Rail <b>K</b> has long rays. Rail <b>M</b> has short rays. Stack M on K, then decide which opens wider.',
    pair:[{name:'K',deg:28,len:170},{name:'M',deg:58,len:70}],answer:1,
    yes:'M opens wider. Its top ray sticks out past K\'s top ray. K\'s long rays fooled Wren.',
    noSay:'Look only near the vertex. Which top ray sticks out past the other one?',
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-15-01-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={far:'Before you stacked them, you thought the far turn makes the bigger angle. You were right!',
            long:'Before you stacked them, you thought the longer arm makes the bigger angle.',
            unsure:'Before you stacked them, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 Two rails, stacked</div>'
    +'<p style="text-align:center;font-weight:800;">Vertex on vertex: M\'s opening is wider than K\'s. The size of an angle is how far it turns.</p>'
    +'<p class="cw-same-q"><b>Think:</b> if Wren made K\'s rays even longer, would K turn any farther?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-15-01-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>al-Biruni:</b> '+PRED[pr.id]+' The size is the turn, not the length of the rays. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'bir',true);}
  (function wait(){if(done('g4-4-15-01-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: make an acute, a right, an obtuse and a straight angle */
function modelGuided(m){
  OAOKit.angleBoard(m,{key:'g4-4-15-01-guided',mode:'turn',
    rounds:[{goal:'acute',task:'The <b>kicker ramp</b> starts with a gentle turn: make an angle <b>smaller than the paper corner</b>, an <b>acute angle</b>.',yes:'The orange ray stays inside the paper corner.'},
            {goal:'right',task:'A <b>rail post</b> stands straight up from the flat ground: make an angle <b>exactly like the paper corner</b>, a <b>right angle</b>.',yes:'The orange ray lies right along the corner\'s edge.'},
            {goal:'obtuse',task:'The <b>bowl</b> bends wide: make an angle <b>bigger than the paper corner</b> but not a straight line, an <b>obtuse angle</b>.',yes:'The orange ray is outside the corner, and the rays don\'t make a line.'},
            {goal:'straight',task:'The <b>deck</b> is flat: make the two rays point in <b>opposite directions</b>, a <b>straight angle</b>.',yes:'One straight line: two square corners side by side.'}]});
}
/* Lesson · Job 2: name six angles on the plan, some turned sideways, long rays and short */
function modelTable(m){
  nameIt(sub(m),'g4-4-15-01-table',[
    {t:'the kicker ramp',r1:15,r2:60,len:70,a:'acute'},
    {t:'the rail post',r1:200,r2:290,len:55,a:'right',sq:true},
    {t:'the bowl wall',r1:340,r2:110,len:40,a:'obtuse',no:{acute:'The rays are short, but look at the opening: it is wider than a square corner.'}},
    {t:'the deck',r1:160,r2:340,len:70,a:'straight'},
    {t:'the tall rail',r1:80,r2:102,len:75,a:'acute',no:{obtuse:'The rays are long, but the opening is narrow: much smaller than a square corner.'}},
    {t:'the quarter pipe',r1:270,r2:20,len:60,a:'obtuse'}],
    function(){setJob('j2',m);});
  if(done('g4-4-15-01-table'))setJob('j2',m);
}
/* Lesson · Job 3: Kai's tiny drawing of the bowl wall, labeled acute; the paper corner shows obtuse */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Kai\'s label on the plan: "The bowl wall: acute, because it\'s tiny."';m.appendChild(c);
  OAOKit.angleBoard(sub(m),{key:'g4-4-15-01-fix',mode:'turn',
    rounds:[{fixed:118,len:46,goal:'obtuse',task:'Lay the paper corner on Kai\'s small angle, then choose its real name.',
      yes:'Obtuse: the orange ray is outside the paper corner. Kai looked at the size of his drawing, not at the opening.',
      no:{acute:'That is Kai\'s label. The orange ray is outside the paper corner, so the opening is wider than a square corner.',right:'The orange ray does not lie on the corner\'s edge. It is outside it.'}}],
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: N (long rays) and T (short rays) open the same */
function modelProve(m){
  OAOKit.angleBoard(m,{key:'g4-4-15-01-prove',mode:'stack',task:'Ramp <b>N</b> has long rays. Ramp <b>T</b> has short rays. Stack T on N, then decide.',
    pair:[{name:'N',deg:47,len:175},{name:'T',deg:47,len:66}],answer:'same',
    yes:'They open the same. T\'s top ray lies right on N\'s. Longer rays don\'t make a bigger turn, so Leo is not right.',
    noSay:'Look near the vertex. Does either top ray stick out past the other?'});
}
/* Show What You Know · the optional bonus: half of a square corner */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): half a corner</div>'
    +'<p>Felix folds a square corner of paper exactly in half, through the vertex.</p>';
  OAOKit.asks(sub(wrap),'g4-4-15-01-bonus',[
    {q:'Each half is what kind of angle? (acute, right or obtuse)',a:'acute',m:[{v:'right',text:'Each half is smaller than the whole square corner.'}],hint:'Is half of a square corner smaller than a square corner?'},
    {q:'How many of those halves fit in a straight angle?',a:'4',hint:'A straight angle is two square corners. Each square corner is two halves.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.15.01', key:'g4-4-15-01', title:'The Size of Angles', unit:15, level:'The Turning Arm', standard:'MA.4.GR.1.1', boss:null,
  problem:{title:'Angles Are Turns',text:'Each job compares or names angles for the class skate park. Each job below uses today\'s math.',jobWord:'Skate park job',jobsTitle:'Skate park jobs'},
  jobs:[
    {id:'j1',t:'Stack the two rails',w:'Warm-Up · Two Rails',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Label the plan\'s angles',w:'Lesson · Name Every Angle',go:'#mk-table',tab:'learn',coins:0},
    {id:'j3',t:'Fix Kai\'s label',w:'Lesson · Kai\'s Label',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .ab-wrap',i:0,rungs:['Find the round dot at angle M\'s vertex. Drag it onto the dot at angle K\'s vertex.',
      'Now both dark rays lie together. Look at the two top rays near the vertex.',
      'The angle whose top ray sticks out farther opens wider, however long its rays are.']},
    {sel:'#mk-guided .ab-wrap',i:0,rungs:['Drag the round end of the orange ray to turn it.',
      'Drag the paper corner onto the dot at the vertex. Its bottom edge lies along the dark ray.',
      'Inside the corner is acute. On its edge is right. Outside it, but not a line, is obtuse.']},
    {sel:'#mk-table .ab-name',i:0,inside:false,rungs:['Picture the paper corner on the vertex, one edge along the dark ray.',
      'Is the orange ray inside the corner, on its edge, or outside it?',
      'Turned sideways or upside down, the name stays the same.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Drag the paper corner onto the vertex of Kai\'s angle.',
      'Is the orange ray inside the corner or outside it?',
      'A small drawing can still open wide. Name the opening, not the drawing.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['Wider than a square corner rules out acute and right.',
      'Not a straight line rules out straight.',
      'Bigger than a square corner but less than a straight line has a name from today.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['Picture square corners of paper, all touching at one point.',
      'Two of them make a straight line. How many make all the way around?',
      'A full turn is two half turns.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','long','short','rays','ray','rail','k','m','open','wider','vertex']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','bigger','smaller','turn']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['felix','hazel','atlas','cora','door','corner','stack','turn','vertex','rays']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['tiny','small','drawing','size','acute','wrong','looked']},
                                 {label:'the fix',words:['obtuse','wider','bigger','corner','opening','outside','turn']}]},
    'journal-big':{min:12,chips:[{label:'an angle is a turn',words:['turn','turns','vertex','rays','opening']},
                                 {label:'compare to a square corner',words:['square corner','corner','right','acute','obtuse','straight']},
                                 {label:'an example of your own',words:['door','ramp','rail','book','scissors','clock','laptop','corner']}]},
    'journal-prove':{min:12,chips:[{label:'what you did',words:['stack','stacked','vertex','on top','dragged']},
                                   {label:'what you saw',words:['same','lined up','on top of','exactly','neither']},
                                   {label:'what makes an angle bigger',words:['turn','opening','farther','not the length','longer','length']}]}},
  bigIdea:'An angle is a turn from one ray to the other, around the vertex. Its size is how far it turns: long or short rays do not change it. Compare it to a square corner: smaller is acute, the same is right, bigger but not a straight line is obtuse, and a straight line is a straight angle.',
  words:[{w:'angle',d:'two rays that start at the same point; its size is how far one ray turns from the other'},
         {w:'vertex',d:'the point where the two rays of an angle start, like the hinge of a door'},
         {w:'right angle',d:'an angle exactly like a square corner: a quarter turn'},
         {w:'acute angle',d:'an angle smaller than a square corner'},
         {w:'obtuse angle',d:'an angle bigger than a square corner but smaller than a straight line'},
         {w:'straight angle',d:'two rays pointing opposite ways, making a straight line: a half turn'}],
  intendedWrong:['acute, because it\'s tiny'],
  models:{think:bind(modelThink),guided:bind(modelGuided),table:bind(modelTable),fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/15-01/", "clips": {"42258d2a": "bir-42258d2a.mp3?v=07b6a61a", "f79494f3": "bir-f79494f3.mp3?v=3a33a93d", "467af58c": "bir-467af58c.mp3?v=da0b5170", "e1901de6": "bir-e1901de6.mp3?v=d1fab3bc", "e913879d": "bir-e913879d.mp3?v=ad23e1be", "e1743fee": "bir-e1743fee.mp3?v=561607c7", "8aafd9e3": "bir-8aafd9e3.mp3?v=8ff478c7", "cbe9c141": "bir-cbe9c141.mp3?v=b5f799e5", "5f9a1c3e": "bir-5f9a1c3e.mp3?v=58ed5147", "bad34db9": "bir-bad34db9.mp3?v=b521aef6", "e030fd34": "bir-e030fd34.mp3?v=003a724d", "daaf43cf": "bir-daaf43cf.mp3?v=1cf7585b", "381ca4ea": "bir-381ca4ea.mp3?v=c1d28cad", "0d10660b": "bir-0d10660b.mp3?v=206d7756", "fcf038ea": "nasir-fcf038ea.mp3?v=6e15fc00", "65146d46": "nasir-65146d46.mp3?v=5aef219a", "5c820f39": "nasir-5c820f39.mp3?v=fd715c30", "e02d6a49": "nasir-e02d6a49.mp3?v=83d8df90", "26e0aa58": "nasir-26e0aa58.mp3?v=423ae3e6"}};

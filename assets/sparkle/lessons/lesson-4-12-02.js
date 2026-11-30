/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/12-02 — edit there, not here */
window.PQ_VIDEO={"lesson": "12.02", "grade": 4, "prefix": "g4math-12-02", "manifestKey": "g4math-12-02", "title": "Tenths, Part 2", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: ones and tenths in one number, on the measuring line (produced: Claire + Stevin)", "title": "Ones and Tenths: One Number, Two Parts", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "On the line", "tag": "PAST 3", "title": "Three whole rods and two steps", "col": "#1A6B8E", "body": "Count the wholes, then the steps."}, {"label": "Take it apart", "tag": "3 + 0.2", "title": "The same number, in pieces", "col": "#2a6f87", "body": "Ones before the dot, tenths after it."}], "script": "[Stevin] Goedemorgen. My line is unrolled along the dike, and the stake is almost never on a whole mark. It stands somewhere past one. Could you write down exactly where, before the city clerk asks?\n\n[ON SCREEN: On the line]\nHere is the measuring line. The marks 3 and 4 are one whole rod apart, and that rod is cut into ten equal steps.\n\nThe stake stands past the 3 mark. Watch the counting. One step, two steps. The stake is two steps past 3.\n\nSo there are two things to write: the whole rods already passed, and the steps into the next one. Three whole rods. Two tenths.\n\nWe write the whole rods first, then the dot, then the tenths: three point two. The whole rods go before the dot. The tenths go after it.\n\n[ON SCREEN: Take it apart]\nThree point two can come apart again. Three ones, and two tenths. Three plus zero point two is three point two.\n\nWatch out for this one. If we wrote three point zero two, the zero would sit in the tenths place, and a zero there says no tenths at all. The two must stand right after the dot.\n\nNow a shorter measure. One whole rod, and two more steps. One whole and two tenths: one point two. Count every tenth instead, and you get ten tenths in the whole rod and two more: twelve tenths. Twelve tenths and one point two are the same length of line.\n\nSo, to write a measure that runs past a whole: count the whole units and write them before the dot. Count the tenths left over and write them right after it.\n\n[Stevin] Whole units before the dot, tenths after. Your turn first: the stake is past six whole rods and two steps more. Write that one down for me."}}};
/* Lesson 4.12.02 · Tenths, Part 2 · the classical-guide layer (Simon Stevin, Leiden water-works, ~1585)
   Ones and tenths in one number: read a measuring line that runs past the first whole, write the whole units before
   the dot and the tenths after it, and read a count of tenths as wholes and tenths (26 tenths = 2.6).
   Tools: OAOKit.tenthsLine (Stevin's measuring line) and OAOKit.tenthsStrip (the gauge rod) — a tenth is drawn the
   same width in both. The IP wins: 2.3 · 37 tenths/3.7 · 5.9 · 4.7 cm · 2.3 L · 9.4 · 30.5 · 61.8 · 908.1 · 29.7 ·
   4.5 · 1.4 · 5.8 · 12.3 are never solved where students are taught. */
var CW_DATA = {
  key:'g4-4-12-02', room:'leiden',
  place:{t1:'LEIDEN · ~1585'},
  windows:{
    /* Warm-Up opener: the measuring line unrolled along the dike, the survey stake past the 2 mark. */
    dike:{title:'The Long Dike', sub:'A line that runs past one whole', play:'Walk out to the dike',
      alt:'The top of the earth dike above the canal, early light. A long measuring line is unrolled along it with a survey stake standing in the grass. Joost holds the far end of the line.',
      people:['sim'],
      objects:[{id:'line',kind:'line',x:66,y:96,w:200,h:16,at:6,name:'the measuring line'},
               {id:'stake',kind:'plot',x:184,y:86,w:8,h:22,name:'the survey stake'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'line',label:'The measuring line',x:60,y:88,w:212,h:30,zoom:1.5,
         card:'<b class="h">The measuring line</b>It is marked off in whole rods. Between the 2 mark and the 3 mark, one rod is cut into ten equal steps.',
         lines:['The line is marked in whole rods, and every rod is cut into ten steps.']},
        {id:'stake',label:'The survey stake',x:176,y:80,w:26,h:34,zoom:1.7,
         card:'<b class="h">The survey stake</b>It stands past the 2 mark. Not back at 2, and not yet at 3.',
         lines:['The stake stands past the 2 mark, and it has not reached 3.']}],
      script:[
        {w:'sim',t:'Goedemorgen. Out to the dike today. The city wants the whole length written down.'},
        {explore:{need:2}},
        {narr:'The line lies along the grass. Joost paces back with the far end in his hands.'},
        {enter:'joost'},
        {w:'joost',t:'Master Stevin, the stake is past the 2 mark. Do I write 2? Or do I write 6 for the steps?'},
        {card:'<b class="h">The line</b><span class="hand">Every rod is cut into TEN equal steps.<br>The stake stands six steps past the 2 mark.</span>'},
        {focus:['line']},{tags:['line:name']},
        {w:'sim',t:'Neither alone. You have passed two whole rods, and gone six steps into the third.'},
        {w:'joost',t:'Two things at once? How can one number hold both?'},
        {w:'sim',t:'It can. The whole rods stand before the dot, and the tenths stand after it.',wonder:'If the stake has passed two whole rods and six steps more, what number do we write?'},
        {prompt:'The stake is past the 2 mark and has not reached 3. What do you think the number starts with?',save:'predict',choice:[
          {id:'two',say:'It starts with a 2.',then:[{w:'sim',t:'That is my thinking too. Let us count the steps and see.'}]},
          {id:'three',say:'It starts with a 3.',then:[{w:'sim',t:'Careful. The third rod is only begun, not finished.'}]},
          {id:'six',say:'It starts with a 6, for the steps.',then:[{w:'sim',t:'The steps matter, but they come after the whole rods.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'sim',t:'Good. Reading it carefully is the way to be sure.'}]}]},
        {w:'sim',t:'Read the line with me.'}],
      end:{task:'Read the line. The stake stands <b>six steps past the 2 mark</b>. Write how far along it stands, as one number.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the line ↓'}}},

    /* Lesson, before Find and Fix: Joost wrote 3 rods and 8 tenths as "3.08". */
    slip:{title:'Joost\'s Survey Slip', sub:'Three point zero eight?', play:'Back to the dike',
      alt:'Joost holds a paper survey slip beside the measuring line on the dike. Stevin reads it over his shoulder.',
      people:['sim','joost'],
      objects:[{id:'line',kind:'line',x:66,y:96,w:200,h:16,at:8,name:'the measuring line'},
               {id:'slip',kind:'note',x:206,y:60,w:26,h:20,name:'the survey slip'}],
      script:[
        {w:'joost',t:'Three whole rods, and eight steps more. I wrote it on the slip: three point zero eight.'},
        {card:'<b class="h">Joost\'s slip</b><span class="hand">Ditch to the sluice: 3.08 rods<br>— Joost</span>'},
        {focus:['slip']},{tags:['slip:name']},
        {w:'sim',t:'Read your own slip back to me. What sits in the tenths place, right after the dot?'},
        {w:'joost',t:'A zero. But I did measure eight steps!'},
        {w:'sim',t:'Then the eight belongs in the tenths place. A zero there says no tenths at all.',wonder:'If the first place after the dot is the tenths place, where should the eight stand?'},
        {w:'sim',t:'Let us set the slip right.'}],
      end:{task:'Find Joost\'s mistake, then write the real measure: the whole rods, the tenths, and the decimal.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to the slip ↓'}}},

    /* Show What You Know, at the end: the survey is written, every measure in wholes and tenths. */
    wrap:{title:'The Survey Is Written', sub:'Whole rods before the dot, tenths after', play:'Back to the dike',
      alt:'Stevin and Joost at the end of the dike in the evening light, the finished survey slip between them, the measuring line coiled.',
      people:['sim','joost'],
      objects:[{id:'line',kind:'line',x:66,y:96,w:200,h:16,at:6,name:'the measuring line'}],
      script:[
        {w:'joost',t:'The whole dike, written down. Not one of them is a plain whole number.'},
        {w:'sim',t:'Few measures are. The world does not stop at the whole rod.'},
        {w:'joost',t:'And a pile of loose tenths? The ditch men counted twenty-six tenths.'},
        {card:'<b class="h">One measure, two ways</b><span class="hand">26 tenths &nbsp;=&nbsp; 2 rods and 6 tenths &nbsp;=&nbsp; 2.6<br>the same stake on the line</span>'},
        {w:'sim',t:'Ten tenths make one rod. So twenty-six tenths is two rods and six tenths. Two point six.'},
        {w:'sim',t:'Whole units before the dot, tenths after it. Goed gedaan.'}],
      end:{lead:'📜 Ones and tenths, written',task:'You wrote whole units and tenths as one number. Next, one tenth is cut into ten again.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'sim',name:'Simon Stevin',role:'Engineer and writer',ride:'gauge',
    hello:'Goedemorgen! Out on the dike today. I am up here if you need me.',
    top:'Goedemorgen!',bottom:'Goed gedaan! Well done!',
    decor:[{at:0.45,kind:'rod',say:'My brass rod, notched into ten equal parts. On the dike it tells me the tenths between the whole marks.'}],
    tabs:{
      warmup:{say:'Warm up first. Today a measure runs past the first whole rod.',
        ask:[{q:'Why not just write the whole rods?',a:'Because the stake is almost never on a whole mark. The tenths tell you how far past it stands.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Count the whole units first, then the tenths left over.',
        ask:[{q:'Where does the dot go?',a:'Between them. Whole units before the dot, tenths right after it.'}]}},
    spots:[
      {sel:'.fluency-box',say:'The threes, to warm up. Quick facts before we walk the dike.',
        ask:[{q:'Why the threes?',a:'Just a quick warm-up for your facts. The measuring comes right after.'}]},
      {sel:'#mk-mental',say:'Ten tenths make one whole rod. So how many tenths make two rods? Three?',
        ask:[{q:'How do I count them?',a:'Count by tens. One rod is ten tenths, two rods is twenty, three rods is thirty.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s survey jobs. Each one reads a measure past the first whole.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Count the whole rods the stake has passed, then the steps into the next one.',
        ask:[{q:'How do I read the line?',a:'Find the last whole mark the stake has passed. Then count the steps from that mark to the stake.'},
             {q:'Why are the middle ticks blank?',a:'So you count them yourself. Only the two ends carry a number.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways to read the stake. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Your turn. This time the line runs much further down the dike.',
        ask:[{q:'What do I count first?',a:'The whole rods. Then the steps left over. The dot goes between them.'}]},
      {sel:'#mk-key',say:'These are my rules for holding ones and tenths in one number.',
        ask:[{q:'Why is 3.08 wrong for three rods and eight tenths?',a:'Because a zero in the tenths place says there are no tenths. The eight belongs right after the dot.'}]},
      {sel:'#mk-worked',say:'Read this one slowly. The same measure is written two ways.',
        ask:[{q:'How can 126 tenths be 12.6?',a:'Ten tenths make one rod, so 120 tenths is twelve rods, and six are left over.'}]},
      {sel:'#mk-reads',say:'Two more stakes. One on the line, one on the rod strip.',
        ask:[{q:'Are they read the same way?',a:'Yes. Whole units first, then the tenths left over, whichever picture you are looking at.'}]},
      {sel:'#mk-fix',say:'Joost put a zero where the tenths belong. Can you find it?',
        ask:[{q:'What did he do wrong?',a:'He wrote the eight tenths one place too far from the dot, and a zero took the tenths place.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Whole units before the dot, tenths after it, and ten tenths make one whole.'}]},
      {sel:'#mk-prove',say:'Prove it! Is a pile of 53 tenths the same as 5.3 rods?',
        ask:[{q:'What makes a good proof?',a:'Show the wholes and the tenths on the strip, then count every tenth. Both counts describe the same measure.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function TS(m,cfg){return OAOKit.tenthsStrip(m,cfg);}
function TL(m,cfg){return OAOKit.tenthsLine(m,cfg);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function head(m,text){var h=document.createElement('h5');h.className='cw-round';h.innerHTML=text;m.appendChild(h);return h;}
function ask1(el,q,answer,mistakes,unit,onok,hint,keep){
  var f=document.createElement('form');f.className='ag-ask';
  f.innerHTML='<label>'+q+' <input type="text" inputmode="decimal" autocomplete="off" aria-label="'+q.replace(/<[^>]+>/g,'')+'"> <span class="ag-u">'+(unit||'')+'</span></label> <button class="ok-btn" type="submit">Check</button><span class="ag-fb" aria-live="polite"></span>';
  var msg=document.createElement('div');msg.className='ok-msg';el.appendChild(f);el.appendChild(msg);var inp=f.querySelector('input');
  var solved=false;function norm(v){return String(v).replace(/\s|,/g,'').replace(/^\./,'0.');}
  function okNow(){f.classList.add('ok');inp.disabled=true;f.querySelector('.ag-fb').textContent='✓';msg.className='ok-msg';msg.textContent='';}
  if(keep&&keep.get()!=null&&norm(keep.get())===norm(answer)){inp.value=keep.get();solved=true;okNow();}
  f.onsubmit=function(e){e.preventDefault();if(solved)return;if(keep)keep.set(inp.value);
    if(!inp.value.trim()){msg.className='ok-msg hint';msg.textContent='Type a number.';return;}
    if(norm(inp.value)===norm(answer)){solved=true;okNow();onok&&onok();return;}
    var m=(mistakes||[]).filter(function(x){return norm(x.v)===norm(inp.value);})[0];
    f.querySelector('.ag-fb').textContent='✗';msg.className='ok-msg hint';msg.textContent=m?m.text:(hint||'Not yet. Count the whole units first, then the tenths.');};
  return f;}
function store(key){var st=OAOKit._ls(key,{})||{};return {st:st,save:function(){OAOKit._lsSet(key,st);},keep:function(k){return {get:function(){return st[k];},set:function(v){st[k]=v;OAOKit._lsSet(key,st);}};}};}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}
function asks(m,key,list,onAll){
  var S=store(key),n=0,el=sub(m,'cw-asks');
  list.forEach(function(q,i){
    ask1(el,q.q,q.a,q.m,q.u,function(){n++;if(n>=list.length){S.st.done=true;S.save();if(onAll)onAll();}},q.hint,S.keep('b'+i));
    if(S.keep('b'+i).get()!=null&&String(S.keep('b'+i).get()).replace(/\s/g,'')===String(q.a).replace(/\s/g,''))n++;});
  if(n>=list.length){S.st.done=true;S.save();if(onAll)onAll();}
  return el;}

/* small static picture: `whole` full rods + a 1x10 strip with `t` parts shaded (twin of the tenths strip) */
var NAVY='#0E2A4A',BLUE='#1A6B8E',SKY='#55C8E8';
function strip(whole,t,alt){var cell=20,H=40,pad=6,sw=cell*10,ww=whole*(cell*0.55+2);
  var W=pad*2+ww+(whole>0?14:0)+sw,x0=pad,g='';
  for(var i=0;i<whole;i++){g+='<rect x="'+(x0+i*(cell*0.55+2))+'" y="'+pad+'" width="'+(cell*0.55)+'" height="'+H+'" fill="'+BLUE+'" stroke="'+NAVY+'" stroke-width="2"/>';}
  if(whole>0){g+='<text x="'+(x0+ww+6)+'" y="'+(pad+H/2+6)+'" font-family="Nunito" font-weight="900" font-size="18" fill="'+BLUE+'">+</text>';x0+=ww+14;}
  g+='<rect x="'+x0+'" y="'+pad+'" width="'+sw+'" height="'+H+'" fill="#fff" stroke="'+NAVY+'" stroke-width="2"/>';
  for(var c=0;c<10;c++){if(c<t)g+='<rect x="'+(x0+c*cell)+'" y="'+pad+'" width="'+cell+'" height="'+H+'" fill="'+SKY+'"/>';
    g+='<line x1="'+(x0+c*cell)+'" y1="'+pad+'" x2="'+(x0+c*cell)+'" y2="'+(pad+H)+'" stroke="#9fb9c8" stroke-width="1"/>';}
  return '<svg viewBox="0 0 '+W+' '+(H+pad*2)+'" class="mk-svg" role="img" aria-label="'+(alt||('One rod in ten parts, '+t+' shaded'))+'">'+g+'</svg>';}

/* Warm-Up · Mental Math: ten tenths make one whole, so count the tenths in whole rods by tens (a known skill) */
function modelMental(m){
  OAOKit.mentalMath(m,{key:'g4-4-12-02-mm',name:'Count by tens',
    how:'Ten tenths make one whole rod. To find how many tenths are in a pile of whole rods, count by tens.',
    example:{q:'How many tenths in 4 whole rods?',steps:['One rod is 10 tenths.','Count by tens: 10, 20, 30, 40.','4 rods is 40 tenths.']},
    problems:[{q:'How many tenths in 2 whole rods?',a:20,hint:'10, 20.'},
              {q:'How many tenths in 3 whole rods?',a:30,hint:'10, 20, 30.'},
              {q:'How many tenths in 5 whole rods?',a:50,hint:'Count by tens to the fifth rod.'}]});
}
/* Warm-Up · Think: the stake six steps past the 2 mark on the measuring line (2.6) */
function modelThink(m){
  TL(m,{key:'g4-4-12-02-think',mode:'read',from:2,scale:0.1,unit:'rods',
    marks:[{id:'a',label:'A',at:2.6,fixed:true}],
    todo:'<b>The survey stake.</b> The stretch from the 2 mark to the 3 mark is one rod, cut into ten equal steps. Count the steps to the stake, then write how far along it stands.',
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-12-02-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={two:'Before you counted, you thought the number would start with a 2. You were right!',
            three:'Before you counted, you thought the number would start with a 3.',
            six:'Before you counted, you thought the number would start with a 6, for the steps.',
            unsure:'Before you counted, you weren\'t sure how it would start.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 One stake, two parts</div>'
    +'<div style="text-align:center">'+strip(2,6,'Two whole rods and six of ten parts shaded')+'</div>'
    +'<p style="text-align:center;font-weight:800;">Two whole rods passed, six steps into the third: <b>2 + 0.6 = 2.6</b> rods.</p>'
    +'<p class="cw-same-q"><b>Think:</b> The 2 and the 6 sit on either side of the dot. What is each one counting?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-12-02-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Simon Stevin:</b> '+PRED[pr.id]+' The stake stands at 2.6 rods: two whole rods and six tenths. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'sim',true);}
  (function wait(){if(done('g4-4-12-02-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: six whole rods and two tenths (6.2) on the rod strip */
function modelGuided(m){
  TS(m,{key:'g4-4-12-02-guided',mode:'read',level:6.2,unit:'rod',
    todo:'<b>Your turn.</b> The line is unrolled further down the dike. The stake is past <b>six whole rods</b> and <b>two more steps</b> of the next one. Write the whole rods, the tenths, and the decimal.'});
}
/* Lesson · Job 2: read two stakes — the line past the 8 mark (8.2), then the rod strip (4.6) */
function modelReads(m){
  var a=sub(m),b=sub(m);
  head(a,'Stake 1 · On the measuring line');
  head(b,'Stake 2 · On the rod strip');
  b.hidden=!done('g4-4-12-02-reads-a');var made=false;
  function both(){if(done('g4-4-12-02-reads-a')&&done('g4-4-12-02-reads-b'))setJob('j2',m);}
  function mkB(){if(made)return;made=true;b.hidden=false;
    TS(b,{key:'g4-4-12-02-reads-b',mode:'read',level:4.6,unit:'rod',
      todo:'Four whole rods are measured off, and six more steps of the next one. Write the whole rods, the tenths, and the decimal.',onDone:both});}
  TL(a,{key:'g4-4-12-02-reads-a',mode:'read',from:8,scale:0.1,unit:'rods',
    marks:[{id:'a',label:'A',at:8.2,fixed:true}],
    todo:'The stretch from the 8 mark to the 9 mark is one rod, cut into ten equal steps. Count the steps to the stake and write how far along it stands.',
    onDone:function(){mkB();both();}});
  if(done('g4-4-12-02-reads-a'))mkB();
  both();
}
/* Lesson · Job 3: Joost wrote 3 rods and 8 tenths as 3.08. Fix the slip: 3.8. */
function modelFix(m){
  TS(m,{key:'g4-4-12-02-fix',mode:'read',level:3.8,unit:'rod',claim:'Joost\'s slip reads: "Ditch to the sluice = 3.08 rods."',
    todo:'The ditch measures <b>three whole rods and eight steps</b>. Write the whole rods, the tenths, and the real decimal.',
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: 53 tenths is 5.3 (five whole rods and three tenths) */
function modelProve(m){
  m.insertAdjacentHTML('beforeend','<div style="text-align:center">'+strip(5,3,'Five whole rods and three of ten parts shaded')+'</div>');
  TS(m,{key:'g4-4-12-02-prove',mode:'read',level:5.3,unit:'rod',
    todo:'The strip shows the measure. Write the whole rods, the tenths, and the decimal. Then count every tenth: each whole rod is ten of them.'});
}
/* Show What You Know · the optional bonus: expanded form, the missing piece */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): put the pieces together</div>'
    +'<p>A decimal can be taken apart into its places and put back together again. Fill in the missing piece.</p>';
  var g=sub(wrap);
  asks(g,'g4-4-12-02-bonus',[
    {q:'9 + 0.6 =',a:'9.6',m:[{v:'0.96',text:'The 9 is nine whole ones, so it stands before the dot.'},{v:'96',text:'The 0.6 is six tenths, not six ones. It goes after the dot.'}],hint:'Nine ones and six tenths.'},
    {q:'50 + 8 + 0.1 =',a:'58.1',m:[{v:'58.01',text:'One tenth sits in the first place after the dot.'}],hint:'Fifty and eight make 58 ones. Then one tenth.'},
    {q:'40 + 3 + ___ = 43.5. The missing piece is',a:'0.5',m:[{v:'5',text:'Five whole ones would make 48. Look at the tenths place instead.'}],hint:'40 and 3 make 43. What is left over after the dot?'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.12.02', key:'g4-4-12-02', title:'Tenths, Part 2', unit:12, level:'The Long Dike', standard:'MA.4.FR.1.2', boss:null,
  problem:{title:'Write Ones and Tenths as One Number',text:'Each job reads a measure that runs past the first whole rod. Simon Stevin writes the whole rods before the dot and the tenths after it. Each job below uses today\'s math.',jobWord:'Survey job',jobsTitle:'Survey jobs'},
  jobs:[
    {id:'j1',t:'Read the stake on the line',w:'Warm-Up · The Long Dike',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Read two more stakes',w:'Lesson · Read the Survey Line',go:'#mk-reads',tab:'learn',coins:0},
    {id:'j3',t:'Fix Joost\'s survey slip',w:'Lesson · Joost\'s Survey Slip',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .tl-asks',i:0,rungs:['Find the last whole mark the stake has passed. That is the 2 mark.',
      'Now count the steps from the 2 mark to the stake: six of the ten steps.',
      'Two whole rods and six tenths is written 2.6.']},
    {sel:'#mk-guided .ts-ask',rungs:['First, how many whole rods are full? Count the small rods.',
      'Then the tenths: two more steps of the next rod.',
      'Write the whole rods, the dot, then the tenths: 6.2.']},
    {sel:'#mk-reads .cw-round',i:0,inside:false,rungs:['Stake 1: count the steps past the 8 mark.',
      'Two steps past 8 is 8 and two tenths.',
      'Stake 2: four whole rods and six tenths is 4.6.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['The first place after the dot is the tenths place.',
      'Joost\'s zero sits there, so his slip says no tenths at all.',
      'Three rods and eight tenths is 3.8.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['Count the steps past the 2 mark: two of them.',
      'Two steps is two tenths, written 0.2.',
      'Two whole rods and two tenths is 2.2.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['Count the whole rods first, then the shaded parts.',
      'Eight of the ten parts are shaded: 8/10.',
      'Six whole rods and eight tenths is 6.8.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','line','stake','steps','ten','mark','past','rod','rods','tenth','tenths','2','six']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','does','write','number','both']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['atlas','felix','hazel','cora','whole','tenths','dot','decimal','add','count','26','2.6','0.6']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['zero','0','tenths place','3.08','wrong','moved','place','after the dot','should']},
                                 {label:'the fix',words:['3.8','eight','tenths','first place','right after','decimal','real']}]},
    'journal-big':{min:12,chips:[{label:'whole units before the dot',words:['whole','rods','ones','before','dot','units']},
                                 {label:'tenths after the dot',words:['tenths','after','dot','place','0.','decimal']},
                                 {label:'an example of your own',words:['.','tenths','rod','=','+']}]},
    'journal-prove':{min:12,chips:[{label:'the wholes and the tenths',words:['five','whole','rods','three','tenths','5.3']},
                                   {label:'the count of tenths',words:['53','fifty','ten tenths','count','each rod','50','3']},
                                   {label:'what it shows',words:['same','equal','both','two ways','one measure','agree']}]}},
  bigIdea:'One number can hold whole units and tenths together. Count the whole units and write them before the dot. Count the tenths that are left over and write them right after the dot, in the tenths place. Two whole rods and six tenths is 2.6, and you can take it apart again as 2 + 0.6. Because ten tenths make one whole, a count of tenths can be read the same way: 26 tenths is 2 wholes and 6 tenths, which is 2.6.',
  words:[{w:'tenths place',d:'the first place after the decimal point; it counts the tenths'},
         {w:'expanded form',d:'a number written as its parts added together, like 2 + 0.6'},
         {w:'decimal point',d:'the dot that separates the whole units from the tenths'}],
  intendedWrong:['Ditch to the sluice: 3.08 rods'],
  models:{mental:bind(modelMental),think:bind(modelThink),guided:bind(modelGuided),reads:bind(modelReads),
          fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

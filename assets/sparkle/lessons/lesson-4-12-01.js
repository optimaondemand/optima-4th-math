/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/12-01 — edit there, not here */
window.PQ_VIDEO={"lesson": "12.01", "grade": 4, "prefix": "g4math-12-01", "manifestKey": "g4math-12-01", "title": "Tenths, Part 1", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: read a tenth off the gauge, then past one whole (produced: Claire + Stevin)", "title": "Read the Gauge: Tenths as a Fraction and a Decimal", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "The gauge", "tag": "TENTHS", "title": "One rod, ten parts", "col": "#1A6B8E", "body": "Shade to the water, write the fraction and the decimal."}, {"label": "Past one whole", "tag": "PAST 1", "title": "One rod and two tenths", "col": "#2a6f87", "body": "Whole rods before the dot, tenths after it."}], "script": "[Stevin] Goedemorgen. The water came up in the night, and the gate cannot open until we know how high it stands. The staff in the lock is split into ten. Could you read the water before a single bolt is drawn?\n\n[ON SCREEN: The gauge]\nThe lock at the water-works. In the night, the water came up. Before Joost opens the gate, he has to know how high it stands. Let's read the staff in the water.\n\nThe staff is one whole rod, from the bed to the full mark at the top. It is split into ten equal parts. Each part is one tenth of the rod.\n\nWatch the water. It covers two of the ten parts. Two parts out of ten. We write that as a fraction: two over ten. Two tenths.\n\nNow the decimal. Tenths sit just after the dot. Two tenths is zero point two. Say it: zero point two. The same water, written a shorter way.\n\nCount with me, part by part. One tenth, two tenths. The water stops at the second mark. Two tenths. Zero point two.\n\n[ON SCREEN: Past one whole]\nNow the water rises. It climbs past the top of the staff and starts a second rod. It covers one whole rod, and two more parts of the next. That is one whole and two tenths.\n\nWe write the whole rod first, then the dot, then the tenths: one point two. The whole rods go before the dot. The tenths go after it.\n\nSo, to read the staff: count how many of the ten parts the water fills. Write it over ten for the fraction. Then write the tenths just after the dot for the decimal. Any length, split into ten, can be read this way.\n\n[Stevin] One rod, ten parts, and the water read to a tenth. That is my whole little book, in one morning's work. Goed gedaan. Your turn first: the water stands at one whole rod and six tenths. Read it as a decimal."}}};
/* Lesson 4.12.01 · Tenths, Part 1 · the classical-guide layer (Simon Stevin, Leiden water-works, ~1585)
   Read a tenth off a scale split into ten: one whole split into ten equal parts; write it as a fraction over ten
   and as a decimal (tenths place). Centerpiece: the Tenths Strip (OAOKit.tenthsStrip), the canal water-gauge laid flat.
   The IP (the IP wins): shaded 1-by-10 strips (3/10,5/10,7/10), number-line tenths (0.4,0.8,0.9), fraction->decimal
   (0.3,0.5,0.7,0.1), Wren 0.7->0.3. No IP problem or single IP fact is solved where students are taught: the only free
   pure tenths are 0.2 and 0.6, and every other taught value is a whole+tenths with a 2 or 6 in the tenths place. */
var CW_DATA = {
  key:'g4-4-12-01', room:'leiden',
  place:{t1:'LEIDEN · ~1585'},
  windows:{
    /* Warm-Up opener: the canal lock, the water up in the night, the gauge split into ten. Stevin's Think: read the gauge. */
    gauge:{title:'The Rising Water', sub:'A gauge split into ten', play:'Step down to the lock',
      alt:'A canal lock at the Leiden water-works, early light. A tall measuring staff stands in the water, marked from the bed to a full mark. A windmill turns on the far bank. Joost waits at the gate wheel with a wet rope.',
      people:['sim'],
      objects:[{id:'gauge',kind:'staff',x:130,y:48,w:10,h:70,parts:10,level:6,name:'the measuring staff'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'staff',label:'The measuring staff',x:122,y:46,w:26,h:78,zoom:1.6,
         card:'<b class="h">The measuring staff</b>It stands in the water, from the bed to the full mark. The space between is split into ten equal parts.',
         lines:['That tall staff stands in the water, from the bed to the full mark.']},
        {id:'gate',label:'The lock gate',x:250,y:70,w:34,h:52,zoom:1.4,
         card:'<b class="h">The lock gate</b>It holds the whole canal back. It cannot open until we know how high the water stands.',
         lines:['The gate holds the canal back. It cannot open until we know the water.']}],
      script:[
        {w:'sim',t:'Goedemorgen! That means good morning. Down to the lock today. The water came up in the night.'},
        {explore:{need:2}},
        {narr:'Water laps at the stone. Joost hurries up with a wet rope.'},
        {enter:'joost'},
        {w:'joost',t:'Master Stevin! How high does the water stand? The marks are so close together.'},
        {card:'<b class="h">The gauge board</b><span class="hand">The staff is one rod, split into TEN equal parts, bed to full.<br>Read where the water stands.</span>'},
        {focus:['gauge']},{tags:['gauge:name']},
        {w:'sim',t:'Ten equal parts, bed to full. One whole rod, cut into ten. Each part is one tenth.'},
        {w:'joost',t:'So if the water is at the sixth mark, is that six?'},
        {w:'sim',t:'Six of the ten parts. We can write that two ways: a fraction, six tenths, and a decimal.',wonder:'If one whole rod is ten parts, what is the water that stands at six of them?'},
        {prompt:'Where does the water stand right now: below half the staff, right at half, or above half? Pick what you think now.',save:'predict',choice:[
          {id:'above',say:'Above half.',then:[{w:'sim',t:'Maybe. More than five of the ten parts are under.'}]},
          {id:'half',say:'Right at half.',then:[{w:'sim',t:'Maybe. Five parts would be exactly half the staff.'}]},
          {id:'below',say:'Below half.',then:[{w:'sim',t:'Maybe. Let\'s count the parts and see.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'sim',t:'Good. Reading it carefully is the way to be sure.'}]}]},
        {w:'sim',t:'Let\'s read the staff together.'}],
      end:{task:'Read the gauge. The water stands at the <b>sixth mark of ten</b>. Write it as a fraction of a rod and as a decimal.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the gauge ↓'}}},

    /* Lesson, before Find and Fix: Joost logged the sixth mark as "6 rods" (the count of parts read as whole rods). */
    note:{title:'Joost\'s Log', sub:'Six rods of water?', play:'Back to the lock',
      alt:'Joost holds a log book beside the measuring staff in the lock, the water partway up it. Stevin looks over his shoulder.',
      people:['sim','joost'],
      objects:[{id:'gauge',kind:'staff',x:130,y:48,w:10,h:70,parts:10,level:6,name:'the measuring staff'}],
      script:[
        {w:'joost',t:'Master, I wrote the water in the log. The staff read the sixth mark, so, six rods!'},
        {card:'<b class="h">Joost\'s log</b><span class="hand">Water level: 6 rods.<br>— Joost</span>'},
        {focus:['gauge']},{tags:['gauge:name']},
        {w:'sim',t:'Six rods would be far over your head. The whole staff is one rod, split into ten.'},
        {w:'joost',t:'But I counted six marks!'},
        {w:'sim',t:'Six marks of ten. Each mark is one tenth, not a whole rod. Six tenths of one rod.',wonder:'Is the water six whole rods deep, or six of the ten parts of one rod?'},
        {w:'sim',t:'Let\'s fix the log together.'}],
      end:{task:'Find Joost\'s mistake, then write the real water level as a fraction and a decimal.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to the log ↓'}}},

    /* Show What You Know, at the end: the log is written, every reading a fraction and a decimal. */
    wrap:{title:'The Log Is Written', sub:'A fraction and a decimal, side by side', play:'Back to the lock',
      alt:'Stevin and Joost beside the full log book at the lock in the evening light, every water reading written as a fraction and a decimal.',
      people:['sim','joost'],
      objects:[{id:'gauge',kind:'staff',x:130,y:48,w:10,h:70,parts:10,level:6,name:'the measuring staff'}],
      script:[
        {w:'joost',t:'Done! Every reading in the log, a fraction and a decimal, side by side.'},
        {w:'sim',t:'And every one is part of a single rod. The whole never changed, only how many tenths the water filled.'},
        {w:'joost',t:'How can the same reading be a fraction and a decimal?'},
        {card:'<b class="h">One reading, two ways</b><span class="hand"><span class="frac"><span class="num">6</span><span class="den">10</span></span> &nbsp;=&nbsp; 0.6<br>the same point on the staff</span>'},
        {w:'sim',t:'The fraction says six of ten parts. The decimal says the same, in the tenths place. One reading, two ways to write it.'},
        {w:'sim',t:'You have read tenths off the staff all morning. That is what my little book is about: any measure, split into ten. Goed gedaan.'}],
      end:{lead:'📜 Tenths, read',task:'You read tenths off a scale split into ten, as a fraction over ten and as a decimal. Next you keep going past ten tenths.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  /* the guide on his water gauge: a tip for the part of the page you are on, and a question to ask him. Hints, never answers. */
  guide:{who:'sim',name:'Simon Stevin',role:'Engineer and writer',ride:'gauge',
    hello:'Goedemorgen! That means good morning. I am up here if you need me.',
    top:'Goedemorgen!',bottom:'Goed gedaan! Well done!',
    decor:[{at:0.45,kind:'rod',say:'My brass rod, notched into ten equal parts. I carry it everywhere: any length, split into ten.'}],
    tabs:{
      warmup:{say:'Warm up first. Today we read a scale that is split into ten equal parts.',
        ask:[{q:'Why split a measure into ten?',a:'Ten parts are easy to read and easy to write. Each part is one tenth, and ten of them make one whole.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Each time, ask: how many of the ten parts are filled?',
        ask:[{q:'How do I write a tenth as a decimal?',a:'Count the parts out of ten. Write that many just after the dot. Six parts is 0.6.'}]}},
    spots:[
      {sel:'.fluency-box',say:'The twos, to warm up. Quick facts before we read the gauge.',
        ask:[{q:'Why the twos?',a:'Just a quick warm-up for your facts. The tenths come right after.'}]},
      {sel:'#mk-mental',say:'Ten tenths make one whole rod. How many more tenths fill the rod?',
        ask:[{q:'Why make ten?',a:'Because ten tenths fill one whole. If six are under water, four more reach the top.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s gauge jobs. Each one reads a scale split into ten.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Count the parts under the water, out of ten. Then write the decimal.',
        ask:[{q:'How do I write it?',a:'Shade to the water, read how many of the ten parts are filled, then write that after the dot.'},
             {q:'Can I shade it myself?',a:'Yes! Tap the parts of the strip to raise the water to the mark.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways to read the gauge. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Your turn. This time the water tops the staff and climbs a second rod.',
        ask:[{q:'What if it goes past the top?',a:'Count the whole rods first, then the tenths. One whole rod and six tenths is 1.6.'}]},
      {sel:'#mk-key',say:'These are my rules for reading a tenth.',
        ask:[{q:'Where do the tenths go?',a:'Just after the dot. The whole rods go before it, the tenths after it.'}]},
      {sel:'#mk-worked',say:'Read this one slowly. It is written two ways.',
        ask:[{q:'Why two ways?',a:'To show they agree: a fraction over ten, and a decimal in the tenths place.'}]},
      {sel:'#mk-reads',say:'Read the gauge, then write it two ways.',
        ask:[{q:'What are the two ways again?',a:'The fraction, parts over ten, and the decimal, the tenths after the dot.'}]},
      {sel:'#mk-fix',say:'Joost made a mistake in the log. Can you find it?',
        ask:[{q:'What did he do wrong?',a:'He read six marks as six whole rods. Each mark is one tenth of a single rod.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'One whole, split into ten. Count the parts filled, out of ten, and write them after the dot.'}]},
      {sel:'#mk-prove',say:'Prove it! Is six tenths the same as 0.6?',
        ask:[{q:'What makes a good proof?',a:'Show both on the same staff: six of ten parts, and 0.6 in the tenths place. Same point.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function TS(m,cfg){return OAOKit.tenthsStrip(m,cfg);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function head(m,text){var h=document.createElement('h5');h.className='cw-round';h.innerHTML=text;m.appendChild(h);return h;}
/* generic numeric ask (reused for the bonus) */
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
    var m=(mistakes||[]).filter(function(x){return norm(x.v)===norm(inp.value);})[0];f.querySelector('.ag-fb').textContent='✗';msg.className='ok-msg hint';msg.textContent=m?m.text:(hint||'Not yet. Count the parts out of ten.');};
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

/* small static tenths picture: `whole` full rods + a 1x10 strip with `t` parts shaded (for Study It, One Picture) */
var NAVY='#0E2A4A',BLUE='#1A6B8E',SKY='#55C8E8';
function strip(whole,t,alt){var cell=20,H=40,pad=6,sw=cell*10,ww=whole*(cell*0.5+2);
  var W=pad*2+ww+(whole>0?14:0)+sw,x0=pad,g='';
  for(var i=0;i<whole;i++){g+='<rect x="'+(x0+i*(cell*0.5+2))+'" y="'+pad+'" width="'+(cell*0.5)+'" height="'+H+'" fill="'+BLUE+'" stroke="'+NAVY+'" stroke-width="2"/>';}
  if(whole>0){g+='<text x="'+(x0+ww+6)+'" y="'+(pad+H/2+6)+'" font-family="Nunito" font-weight="900" font-size="18" fill="'+BLUE+'">+</text>';x0+=ww+14;}
  g+='<rect x="'+x0+'" y="'+pad+'" width="'+sw+'" height="'+H+'" fill="#fff" stroke="'+NAVY+'" stroke-width="2"/>';
  for(var c=0;c<10;c++){if(c<t)g+='<rect x="'+(x0+c*cell)+'" y="'+pad+'" width="'+cell+'" height="'+H+'" fill="'+SKY+'"/>';g+='<line x1="'+(x0+c*cell)+'" y1="'+pad+'" x2="'+(x0+c*cell)+'" y2="'+(pad+H)+'" stroke="#9fb9c8" stroke-width="1"/>';}
  return '<svg viewBox="0 0 '+W+' '+(H+pad*2)+'" class="mk-svg" role="img" aria-label="'+(alt||('A strip of one rod in ten parts, '+t+' shaded'+(whole>0?', with '+whole+' whole rods before it':'')))+'">'+g+'</svg>';}

/* Warm-Up · Mental Math: ten tenths make one whole; how many more tenths fill the rod? (make ten, a known idea) */
function modelMental(m){
  OAOKit.mentalMath(m,{key:'g4-4-12-01-mm',name:'Make ten',
    how:'Ten tenths fill one whole rod. If some parts are under water, count on to ten to find how many more reach the top.',
    example:{q:'3 + ? = 10',steps:['3 and what make 10?','3 + 7 = 10.','So 7 more tenths reach the top.']},
    problems:[{q:'6 + ? = 10',a:4,hint:'6 and 4 make 10.'},
              {q:'2 + ? = 10',a:8,hint:'2 and 8 make 10.'},
              {q:'7 + ? = 10',a:3,hint:'7 and 3 make 10.'}]});
}
/* Warm-Up · Think: the gauge at the sixth mark (0.6). Shade to the water, then write the decimal. */
function modelThink(m){
  TS(m,{key:'g4-4-12-01-think',mode:'shade',level:0.6,unit:'rod',askDecimal:true,
    todo:'<b>The gauge.</b> The water is at the <b>sixth mark of ten</b>. Tap the strip to raise the water to the sixth mark, then write it as a decimal.',
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-12-01-think'))setJob('j1',m);
  /* payoff after the Think is solved: above half, and the two forms */
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={above:'Before you read it, you thought the water was ABOVE half. You were right!',
            half:'Before you read it, you thought the water was right AT half.',
            below:'Before you read it, you thought the water was BELOW half.',
            unsure:'Before you read it, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 One reading, two ways</div>'
    +'<div style="text-align:center">'+strip(0,6,'The gauge: six of ten parts shaded')+'</div>'
    +'<p style="text-align:center;font-weight:800;">Six of ten parts under water: <b><span class="frac"><span class="num">6</span><span class="den">10</span></span> = 0.6</b> of a rod. More than five of ten, so above half.</p>'
    +'<p class="cw-same-q"><b>Think:</b> The fraction and the decimal mark the same point on the staff. How are they the same? How are they different?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-12-01-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Simon Stevin:</b> '+PRED[pr.id]+' The water is at six tenths, 0.6 of a rod. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'sim',true);}
  (function wait(){if(done('g4-4-12-01-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: the water tops the staff, one whole rod and six tenths (1.6). Read it two ways. */
function modelGuided(m){
  TS(m,{key:'g4-4-12-01-guided',mode:'read',level:1.6,unit:'rod',
    todo:'<b>Your turn.</b> The water climbed past the top of the staff: it covers <b>one whole rod and six more parts</b> of the next. Write the whole rods, the tenths, and the decimal.'});
}
/* Lesson · Job 2 (On your own, in Practice together): read two gauges, 0.2 then 2.6. */
function modelReads(m){
  var a=sub(m),b=sub(m);
  head(a,'Round 1 · The water is low');
  head(b,'Round 2 · Past the top');
  b.hidden=!done('g4-4-12-01-reads-a');var made=false;
  function both(){if(done('g4-4-12-01-reads-a')&&done('g4-4-12-01-reads-b'))setJob('j2',m);}
  function mkB(){if(made)return;made=true;b.hidden=false;
    TS(b,{key:'g4-4-12-01-reads-b',mode:'read',level:2.6,unit:'rod',
      todo:'The water covers <b>two whole rods and six more parts</b>. Write the whole rods, the tenths, and the decimal.',onDone:both});}
  TS(a,{key:'g4-4-12-01-reads-a',mode:'read',level:0.2,unit:'rod',
    todo:'The water stands at the <b>second mark of ten</b>, not yet one whole rod. Write the parts over ten and the decimal.',
    onDone:function(){mkB();both();}});
  if(done('g4-4-12-01-reads-a'))mkB();
  both();
}
/* Lesson · Job 3: Joost read six marks as six whole rods. Fix the log: 6/10 rod = 0.6 rod. */
function modelFix(m){
  TS(m,{key:'g4-4-12-01-fix',mode:'read',level:0.6,unit:'rod',claim:'Joost\'s log reads: "Water level = 6 rods."',
    todo:'Joost read the <b>sixth mark</b> as six whole rods. The staff is one rod split into ten. Write the real level: the parts over ten, and the decimal.',
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: six tenths is 0.6 (two ways on the same staff). */
function modelProve(m){
  m.insertAdjacentHTML('beforeend','<div style="text-align:center">'+strip(0,6,'A strip of one rod, six of ten parts shaded')+'</div>');
  TS(m,{key:'g4-4-12-01-prove',mode:'read',level:0.6,unit:'rod',
    todo:'The water is at the <b>sixth mark</b>. Write it as a fraction over ten and as a decimal. Same point, two ways.'});
}
/* Show What You Know · the optional bonus: place value of 0.6 (tenths, not six wholes, not hundredths) */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): what does 0.6 mean?</div>'
    +'<p>The water reads <b>0.6</b> of a rod. Let\'s be sure what that means.</p>'
    +'<div style="text-align:center">'+strip(0,6,'Six of ten parts shaded')+'</div>';
  var g=sub(wrap);
  asks(g,'g4-4-12-01-bonus',[
    {q:'How many tenths are shaded?',a:6,u:'tenths',m:[{v:60,text:'Just count the shaded parts out of ten. Six of them are under water.'}],hint:'Count the shaded parts out of ten.'},
    {q:'How many tenths fill one whole rod?',a:10,u:'tenths',m:[{v:1,text:'One whole, yes, but how many tenth-parts is that? Ten of them.'}],hint:'The whole rod is split into ten equal parts.'},
    {q:'Write 0.6 as a fraction. The numerator over 10 is',a:6,u:'/ 10',m:[{v:10,text:'The numerator is the shaded parts. Six are shaded.'}],hint:'0.6 means six of the ten parts: 6/10.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.12.01', key:'g4-4-12-01', title:'Tenths, Part 1', unit:12, level:'The Rising Water', standard:'MA.4.FR.1.1', boss:null,
  problem:{title:'Read a Scale Split Into Ten',text:'Each job reads the canal gauge: one whole rod, split into ten parts. Simon Stevin writes each water level two ways, a fraction over ten and a decimal. Each job below uses today\'s math.',jobWord:'Gauge job',jobsTitle:'Gauge jobs'},
  jobs:[
    {id:'j1',t:'Read the water on the gauge',w:'Warm-Up · The Rising Water',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Read two gauges, two ways each',w:'Lesson · Read the Gauge',go:'#mk-reads',tab:'learn',coins:0},
    {id:'j3',t:'Fix Joost\'s log',w:'Lesson · Joost\'s Log',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .cw-same36',i:0,rungs:['Tap the strip to raise the water. Each tap adds one tenth.',
      'Stop at the sixth mark: six of the ten parts under water. That is six tenths.',
      'Six tenths is written 0.6: a six in the tenths place, just after the dot.']},
    {sel:'#mk-guided .ts-ask',rungs:['First, how many whole rods are full? One whole rod.',
      'Then the tenths: six more parts of the next rod. Six tenths.',
      'Write the whole rod, then the dot, then the tenths: 1.6.']},
    {sel:'#mk-reads .cw-round',i:0,inside:false,rungs:['Count the shaded parts out of ten.',
      'Round 1: two parts, 2/10, 0.2. Round 2: two whole rods and six parts.',
      'Two whole rods and six tenths is 2.6.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['The staff is ONE rod, split into ten. Six marks is not six whole rods.',
      'Six of the ten parts is six tenths of one rod.',
      'Six tenths is 6/10, and as a decimal, 0.6.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['Count the shaded parts out of ten.',
      'Two of ten parts: the fraction is 2/10.',
      'Two tenths as a decimal is 0.2.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['Count the whole rods first, then the extra tenths.',
      'Two whole rods and six tenths.',
      'Write it as 2.6: the whole rods, the dot, then the tenths.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','staff','gauge','water','ten','parts','mark','marks','tenth','tenths','rod','six','0.6','6/10','split']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','does','past','more','whole']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['atlas','felix','hazel','cora','count','parts','ten','fraction','decimal','over ten','tenths','point','dot']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['rods','whole','six rods','counted','marks','should','wrong','not whole','read']},
                                 {label:'the fix',words:['tenth','tenths','0.6','6/10','part','parts','one rod','split','ten','decimal']}]},
    'journal-big':{min:12,chips:[{label:'one whole, split into ten',words:['whole','ten','parts','split','tenth','tenths','each']},
                                 {label:'write it two ways',words:['fraction','over ten','/10','decimal','dot','point','tenths place','0.']},
                                 {label:'an example of your own',words:['rod','0.','/10','tenths','=']}]},
    'journal-prove':{min:12,chips:[{label:'the fraction',words:['6/10','six tenths','over ten','parts','numerator']},
                                   {label:'the decimal',words:['0.6','point six','tenths place','dot','after the dot']},
                                   {label:'what it shows',words:['same','same point','equal','both','two ways','one reading']}]}},
  bigIdea:'A tenth is one part of a whole that has been split into ten equal parts. To read a scale split into ten, count how many of the ten parts are filled. Write that over ten for the fraction, and write the same number of tenths just after the dot for the decimal. Six of ten parts is 6/10, and as a decimal it is 0.6. When a measure passes one whole, the whole units go before the dot and the tenths go after it: one whole rod and two tenths is 1.2.',
  words:[{w:'tenth',d:'one part of a whole that is split into ten equal parts'},
         {w:'decimal',d:'a way to write parts of a whole using a dot; the first place after the dot is tenths'},
         {w:'decimal point',d:'the dot that separates whole units from the tenths'}],
  intendedWrong:['Water level: 6 rods'],
  models:{mental:bind(modelMental),think:bind(modelThink),guided:bind(modelGuided),reads:bind(modelReads),
          fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/12-01/", "clips": {"34c289e4": "sim-34c289e4.mp3?v=f4838155", "44ef7572": "sim-44ef7572.mp3?v=d12ae476", "b00231b5": "sim-b00231b5.mp3?v=4cdd3462", "c1a785dd": "sim-c1a785dd.mp3?v=17bc3a99", "568d5024": "sim-568d5024.mp3?v=d8353b54", "f99c6831": "sim-f99c6831.mp3?v=106615c7", "7c12c2e4": "sim-7c12c2e4.mp3?v=09fdff22", "e0c645a0": "sim-e0c645a0.mp3?v=6b92dee0", "8fdb317c": "sim-8fdb317c.mp3?v=a82a395c", "4c046b6d": "sim-4c046b6d.mp3?v=4e8aaec1", "94d55fd9": "sim-94d55fd9.mp3?v=adf7b599", "aaf20c97": "sim-aaf20c97.mp3?v=0c6fefc0", "f5e2a08c": "sim-f5e2a08c.mp3?v=08ea283e", "d8139dd5": "sim-d8139dd5.mp3?v=1f74666e", "a8725cfc": "sim-a8725cfc.mp3?v=c89e1244", "07105f7c": "sim-07105f7c.mp3?v=0ba337ef", "a360f657": "joost-a360f657.mp3?v=42c18565", "3e9112f6": "joost-3e9112f6.mp3?v=4ec87bda", "184fe424": "joost-184fe424.mp3?v=5f26cc79", "949d4f9b": "joost-949d4f9b.mp3?v=88f900dc", "9c81cfe7": "joost-9c81cfe7.mp3?v=9a60bdda", "84029803": "joost-84029803.mp3?v=b33c8e8c"}};

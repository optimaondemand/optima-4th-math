/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/12-08 — edit there, not here */
window.PQ_VIDEO={"lesson": "12.08", "grade": 4, "prefix": "g4math-12-08", "manifestKey": "g4math-12-08", "title": "Rounding Decimals", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: neighbors, halfway, and which side you fall on (produced: Claire + Stevin)", "title": "Rounding: Which Mark Is It Nearest To?", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Neighbors and halfway", "tag": "2.67", "title": "Stake both, then find the fence", "col": "#1A6B8E", "body": "Halfway decides which neighbor wins."}, {"label": "Exactly halfway", "tag": "7.5", "title": "The rule everyone keeps", "col": "#2a6f87", "body": "Halfway always rounds up."}], "script": "[Stevin] Goedemorgen. The city will not read my hundredths. It wants a number a clerk can carry across town in his head. So I must give it the nearest mark instead of the exact one.\n\n[ON SCREEN: Neighbors and halfway]\nHere is a reading of two point six seven rods, and the city wants tenths.\n\nFirst, the two neighbors. Which tenths does it lie between? Watch the line: two point six below it, and two point seven above it. Stake them both. One of those two will be the answer.\n\nNow the fence between them. Halfway between two point six and two point seven is two point six five. Mark it.\n\nAnd now look. The reading sits past the halfway mark. It is nearer to two point seven than to two point six. So it rounds up: two point seven.\n\nIf it had sat before the halfway mark, it would round down instead.\n\n[ON SCREEN: Exactly halfway]\nHere is the awkward one. A reading of seven point five rods, and the city wants whole rods.\n\nThe neighbors are seven and eight. Halfway between them is seven point five, and the reading lands exactly on it. It is not nearer to either one.\n\nSo we keep a rule: exactly halfway rounds up. Seven point five becomes eight. The rule is not cleverness, it is agreement. Every clerk in the city follows it, so every report says the same thing.\n\nAnd watch which question is asked. The same reading can be rounded to the nearest tenth or to the nearest whole rod, and the neighbors change with the question.\n\n[Stevin] Stake the neighbors, mark halfway, see which side you fall on. Your turn first: five point six rods, to the nearest whole rod."}}};
/* Lesson 4.12.08 · Rounding Decimals · the classical-guide layer (Simon Stevin, Leiden ~1585)
   The city wants round numbers. Stake the two neighbors, mark the halfway tick, see which side the depth falls on.
   Centerpiece: OAOKit.tenthsLine in round mode — the student stakes the neighbors and finds halfway themselves;
   nothing is pre-marked and the line never says which way it goes.
   Planning table v2: MA.5.NSO.1.5, Grade Fit "Preview" (rounding decimals is a Grade 5 standard).
   The IP wins: 6.26 · 12.7 · 5.97 · 1.55 · 4.05 · 3.5 · 6.89 · 3.42 · 23.78 are never rounded where students are taught. */
var CW_DATA = {
  key:'g4-4-12-08', room:'leiden',
  place:{t1:'LEIDEN · ~1585'},
  windows:{
    /* Warm-Up opener: the city's messenger wants the depth in tenths, not hundredths. */
    city:{title:'The City\'s Messenger', sub:'Round numbers, not exact ones', play:'Meet the messenger',
      alt:'The great sluice with the gauge standing in the water, and a city messenger waiting on the quay with a sealed order in his hand.',
      people:['sim'],
      objects:[{id:'line',kind:'line',x:66,y:96,w:200,h:16,at:4,name:'the measuring line'},
               {id:'order',kind:'note',x:206,y:62,w:28,h:20,name:'the city\'s order'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'order',label:'The city\'s order',x:200,y:54,w:42,h:36,zoom:1.7,
         card:'<b class="h">The city\'s order</b>Report the depth at the great sluice. In tenths of a rod, says the clerk. No hundredths.',
         lines:['Report the depth at the great sluice. In tenths of a rod, no hundredths.']},
        {id:'line',label:'The measuring line',x:60,y:88,w:212,h:30,zoom:1.5,
         card:'<b class="h">The measuring line</b>This stretch runs from 8.3 to 8.4, cut into ten steps. The gauge reads four steps along.',
         lines:['From 8.3 to 8.4, cut into ten steps. The gauge reads four steps along.']}],
      script:[
        {w:'sim',t:'Goedemorgen. A messenger from the city, and he will not wait while I write out hundredths.'},
        {explore:{need:2}},
        {narr:'Joost comes up from the gauge with the reading chalked on a slate.'},
        {enter:'joost'},
        {w:'joost',t:'Eight point three four rods, Master. But the order says tenths only. Do I just cross out the four?'},
        {card:'<b class="h">The city\'s order</b><span class="hand">Depth at the great sluice.<br>In TENTHS of a rod.</span>'},
        {focus:['line']},{tags:['line:name']},
        {w:'sim',t:'Crossing out is not reporting. We must give the city the nearest tenth, and say which it is.'},
        {w:'joost',t:'Nearest to what? There are tenths on both sides of it.'},
        {w:'sim',t:'Exactly so. Two neighbors, one on each side. Stake them, then find the point halfway between.',wonder:'If the mark sits between two tenths, how can you tell which one it is nearer to?'},
        {prompt:'The gauge reads 8.34 rods. Which tenth do you think it is nearest to?',save:'predict',choice:[
          {id:'low',say:'8.3',then:[{w:'sim',t:'Stake the neighbors and find halfway, and we shall know.'}]},
          {id:'high',say:'8.4',then:[{w:'sim',t:'Perhaps. Count the steps on each side before you say.'}]},
          {id:'middle',say:'It is right in the middle.',then:[{w:'sim',t:'Then mark the halfway tick and see whether the gauge sits on it.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'sim',t:'Good. The halfway mark will settle it.'}]}]},
        {w:'sim',t:'Stake the two tenths, mark halfway, and tell the messenger.'}],
      end:{task:'Stake the two neighbors of <b>8.34</b>, mark the halfway tick, and round it to the nearest tenth.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the line ↓'}}},

    /* Lesson, before Find and Fix: Joost rounded 4.72 to the nearest whole when the city asked for tenths. */
    report:{title:'Joost\'s Report', sub:'Five rods, when the city asked for tenths', play:'Back to the sluice',
      alt:'The half-written report lying on the lock wall with the measuring line beside it, the gauge reading a little past 4.7.',
      people:['sim','joost'],
      objects:[{id:'line',kind:'line',x:66,y:96,w:200,h:16,at:2,name:'the measuring line'},
               {id:'order',kind:'note',x:206,y:62,w:28,h:20,name:'the report'}],
      script:[
        {w:'joost',t:'Finished! Four point seven two rods. I rounded it to five rods and sealed it.'},
        {card:'<b class="h">Joost\'s report</b><span class="hand">Depth: 5 rods<br>(from 4.72)</span>'},
        {focus:['line']},{tags:['line:name']},
        {w:'sim',t:'Five rods is a good answer. It is the answer to a different question.'},
        {w:'joost',t:'A different question? I rounded it, as you taught me.'},
        {w:'sim',t:'To the nearest whole rod, yes. The city asked for the nearest tenth. Different neighbors entirely.',wonder:'If the question changes from whole rods to tenths, what changes on the line?'},
        {w:'sim',t:'Stake the tenths this time, and write it again.'}],
      end:{task:'Find Joost\'s mistake, then round 4.72 to the nearest tenth.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to the report ↓'}}},

    /* Show What You Know, at the end: the report goes to the city, and the unit closes. */
    wrap:{title:'The Report Goes to the City', sub:'Nearest, not exact', play:'Back to the quay',
      alt:'The sealed report handed to the messenger on the quay in the late light, Stevin and Joost beside the gauge, the canal calm.',
      people:['sim','joost'],
      objects:[{id:'line',kind:'line',x:66,y:96,w:200,h:16,at:5,name:'the measuring line'}],
      script:[
        {w:'joost',t:'Sealed and sent. Every depth to the nearest tenth, and the awkward one too.'},
        {w:'sim',t:'The one that sat exactly on halfway. What did you do with it?'},
        {w:'joost',t:'Sent it up. Halfway goes up, you said, so that everyone writes the same answer.'},
        {card:'<b class="h">The halfway rule</b><span class="hand">exactly halfway → round UP<br>so every clerk agrees</span>'},
        {w:'sim',t:'Just so. A rule that is only useful if we all keep it the same way.'},
        {w:'sim',t:'Tenths, hundredths, compared, ordered and rounded. That is the whole of my little book. Goed gedaan.'}],
      end:{lead:'📜 The unit is done',task:'You can read, write, compare and round a decimal. Next comes your summative for the unit.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'sim',name:'Simon Stevin',role:'Engineer and writer',ride:'gauge',
    hello:'Goedemorgen! The city wants its report today. I am up here if you need me.',
    top:'Goedemorgen!',bottom:'Goed gedaan! Well done!',
    decor:[{at:0.45,kind:'rod',say:'My brass rod. Even I do not carry every hundredth in my head: for most work, the nearest tenth is enough.'}],
    tabs:{
      warmup:{say:'Warm up first. Today an exact depth has to be given as a round one.',
        ask:[{q:'Why round at all?',a:'Because a report has to be read, remembered and acted on. The nearest tenth is enough to open a gate.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Neighbors first, then halfway, then decide.',
        ask:[{q:'What if it lands on halfway?',a:'It rounds up. That is the rule, so that every clerk writes the same answer.'}]}},
    spots:[
      {sel:'.fluency-box',say:'The twelves, to warm up. Quick facts before the messenger leaves.',
        ask:[{q:'Why the twelves?',a:'Just a quick warm-up for your facts. The rounding comes right after.'}]},
      {sel:'#mk-mental',say:'Rounding whole numbers to the nearest ten. The same three steps, with bigger neighbors.',
        ask:[{q:'Is it really the same?',a:'Yes. Two neighbors, a halfway point, and whichever side you fall on.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s report jobs. Each one gives the city a round number.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Click the tick below the mark and the tick above it. Then click the tick halfway between.',
        ask:[{q:'Which ticks are the neighbors?',a:'The two ends of the stretch: the tenth below the mark and the tenth above it.'},
             {q:'How do I find halfway?',a:'Count the same number of steps in from each neighbor. On a stretch of ten steps, halfway is the fifth.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways to settle it. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Your turn. Now the city wants whole rods instead of tenths.',
        ask:[{q:'What changes?',a:'The neighbors. They are whole rods now, so the line runs from one whole mark to the next.'}]},
      {sel:'#mk-key',say:'These are my three steps for rounding a depth.',
        ask:[{q:'Why mark halfway?',a:'Because halfway is the fence between the two answers. Which side you fall on settles it.'}]},
      {sel:'#mk-worked',say:'Read this one slowly. The same reading is settled two ways.',
        ask:[{q:'Why is 9.48 nearer 9.5?',a:'It is eight steps past 9.4 but only two steps short of 9.5.'}]},
      {sel:'#mk-reads',say:'Two more readings for the report. The second lands on the halfway tick itself.',
        ask:[{q:'What do I do with an exact halfway?',a:'Round it up. That is the rule everyone keeps, so every report agrees.'}]},
      {sel:'#mk-fix',say:'Joost answered a different question. Can you find it?',
        ask:[{q:'What did he do wrong?',a:'He rounded to the nearest whole rod when the city asked for the nearest tenth.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Stake the two neighbors, mark halfway, and see which side the depth falls on.'}]},
      {sel:'#mk-prove',say:'Prove it! Where does 2.45 go, up or down?',
        ask:[{q:'What makes a good proof?',a:'Show the neighbors and the halfway tick, and say which rule settles a depth that lands exactly on it.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function TL(m,cfg){return OAOKit.tenthsLine(m,cfg);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function head(m,text){var h=document.createElement('h5');h.className='cw-round';h.innerHTML=text;m.appendChild(h);return h;}
function ask1(el,q,answer,mistakes,unit,onok,hint,keep){
  var f=document.createElement('form');f.className='ag-ask';
  f.innerHTML='<label>'+q+' <input type="text" autocomplete="off" aria-label="'+q.replace(/<[^>]+>/g,'')+'"> <span class="ag-u">'+(unit||'')+'</span></label> <button class="ok-btn" type="submit">Check</button><span class="ag-fb" aria-live="polite"></span>';
  var msg=document.createElement('div');msg.className='ok-msg';el.appendChild(f);el.appendChild(msg);var inp=f.querySelector('input');
  var solved=false;function norm(v){return String(v).replace(/\s|,/g,'').replace(/^\./,'0.');}
  function okNow(){f.classList.add('ok');inp.disabled=true;f.querySelector('.ag-fb').textContent='✓';msg.className='ok-msg';msg.textContent='';}
  if(keep&&keep.get()!=null&&norm(keep.get())===norm(answer)){inp.value=keep.get();solved=true;okNow();}
  f.onsubmit=function(e){e.preventDefault();if(solved)return;if(keep)keep.set(inp.value);
    if(!inp.value.trim()){msg.className='ok-msg hint';msg.textContent='Type your answer.';return;}
    if(norm(inp.value)===norm(answer)){solved=true;okNow();onok&&onok();return;}
    var m=(mistakes||[]).filter(function(x){return norm(x.v)===norm(inp.value);})[0];
    f.querySelector('.ag-fb').textContent='✗';msg.className='ok-msg hint';msg.textContent=m?m.text:(hint||'Not yet. Count the shaded groups and the groups in the whole board.');};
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

/* a static measuring line, the twin of the tool (ten equal steps, only the ends numbered) */
var NAVY='#0E2A4A',BLUE='#1A6B8E',EDGE='#9fb9c8',RED='#9e4552';
function line(left,right,at,alt){var seg=20,pad=26,H=56,W=pad*2+seg*10,y=30,g='',i,x;
  g+='<line x1="'+pad+'" y1="'+y+'" x2="'+(pad+seg*10)+'" y2="'+y+'" stroke="'+NAVY+'" stroke-width="3"/>';
  for(i=0;i<=10;i++){x=pad+i*seg;var end=(i===0||i===10);
    g+='<line x1="'+x+'" y1="'+(y-(end?12:8))+'" x2="'+x+'" y2="'+(y+(end?12:8))+'" stroke="'+(end?NAVY:EDGE)+'" stroke-width="'+(end?3:2)+'"/>';}
  g+='<text x="'+pad+'" y="'+(y+26)+'" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="12" fill="'+NAVY+'">'+left+'</text>';
  g+='<text x="'+(pad+seg*10)+'" y="'+(y+26)+'" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="12" fill="'+NAVY+'">'+right+'</text>';
  if(at!=null){x=pad+at*seg;g+='<polygon points="'+x+','+(y-14)+' '+(x-5)+','+(y-24)+' '+(x+5)+','+(y-24)+'" fill="'+RED+'"/>';}
  return '<svg viewBox="0 0 '+W+' '+H+'" class="mk-svg" role="img" aria-label="'+(alt||('A measuring line from '+left+' to '+right))+'">'+g+'</svg>';}

/* Warm-Up · Mental Math: round whole numbers to the nearest ten (a known skill, the same three steps) */
function modelMental(m){
  OAOKit.mentalMath(m,{key:'g4-4-12-08-mm',name:'Nearest ten',
    how:'Find the two tens the number lies between, then see which one it is nearer to. Exactly halfway rounds up.',
    example:{q:'Round 38 to the nearest ten',steps:['It lies between 30 and 40.','Halfway is 35, and 38 is past it.','So 38 rounds up to 40.']},
    problems:[{q:'Round 47 to the nearest ten',a:50,hint:'Between 40 and 50, and past the halfway mark of 45.'},
              {q:'Round 83 to the nearest ten',a:80,hint:'Between 80 and 90, and before the halfway mark of 85.'},
              {q:'Round 65 to the nearest ten',a:70,hint:'Exactly halfway between 60 and 70, so it rounds up.'}]});
}
/* Warm-Up · Think: 8.34 to the nearest tenth (stake 8.3 and 8.4, halfway 8.35, before it -> 8.3) */
function modelThink(m){
  TL(m,{key:'g4-4-12-08-think',mode:'round',from:8.3,scale:0.01,unit:'rods',
    marks:[{id:'a',label:'A',at:8.34,fixed:true}],
    round:{at:8.34,to:'tenth',answer:8.3,span:10},
    todo:'<b>The city\'s report.</b> The gauge reads <b>8.34 rods</b> and the city wants tenths. Click the two neighbors it lies between, then click the tick halfway between them, then round it.',
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-12-08-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={low:'Before you staked it, you thought 8.34 was nearest 8.3. You were right!',
            high:'Before you staked it, you thought 8.34 was nearest 8.4.',
            middle:'Before you staked it, you thought 8.34 sat right in the middle.',
            unsure:'Before you staked it, you weren\'t sure which tenth was nearer.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 Two neighbors, one fence</div>'
    +'<div style="text-align:center">'+line('8.3','8.4',4,'A measuring line from 8.3 to 8.4 with a mark four steps along')+'</div>'
    +'<p style="text-align:center;font-weight:800;">8.34 is four steps past 8.3 and six steps short of 8.4. Halfway is 8.35, and the mark is before it: <b>8.3</b>.</p>'
    +'<p class="cw-same-q"><b>Think:</b> If the city had asked for whole rods instead, which two neighbors would you stake?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-12-08-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Simon Stevin:</b> '+PRED[pr.id]+' It falls before the halfway tick, so the nearest tenth is 8.3. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'sim',true);}
  (function wait(){if(done('g4-4-12-08-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: 5.6 to the nearest whole rod (neighbors 5 and 6, halfway 5.5, past it -> 6) */
function modelGuided(m){
  TL(m,{key:'g4-4-12-08-guided',mode:'round',from:5,scale:0.1,unit:'rods',
    marks:[{id:'a',label:'A',at:5.6,fixed:true}],
    round:{at:5.6,to:'whole rod',answer:6,span:10},
    todo:'<b>Your turn.</b> The reading is <b>5.6 rods</b> and the clerk wants <b>whole rods</b>. Click the two whole rods it lies between, then the halfway tick, then round it.'});
}
/* Lesson · Job 2: 1.83 to the nearest tenth, then 15.25 exactly on halfway */
function modelReads(m){
  var a=sub(m),b=sub(m);
  head(a,'Reading 1 · 1.83 rods, to the nearest tenth');
  head(b,'Reading 2 · 15.25 rods, to the nearest tenth');
  b.hidden=!done('g4-4-12-08-reads-a');var made=false;
  function both(){if(done('g4-4-12-08-reads-a')&&done('g4-4-12-08-reads-b'))setJob('j2',m);}
  function mkB(){if(made)return;made=true;b.hidden=false;
    TL(b,{key:'g4-4-12-08-reads-b',mode:'round',from:15.2,scale:0.01,unit:'rods',
      marks:[{id:'a',label:'A',at:15.25,fixed:true}],
      round:{at:15.25,to:'tenth',answer:15.3,span:10},
      todo:'This one lands in an awkward place. Stake the two neighbors, mark halfway, and look carefully at where the mark sits.',onDone:both});}
  TL(a,{key:'g4-4-12-08-reads-a',mode:'round',from:1.8,scale:0.01,unit:'rods',
    marks:[{id:'a',label:'A',at:1.83,fixed:true}],
    round:{at:1.83,to:'tenth',answer:1.8,span:10},
    todo:'Stake the two tenths that <b>1.83</b> lies between, mark the halfway tick, then round it.',
    onDone:function(){mkB();both();}});
  if(done('g4-4-12-08-reads-a'))mkB();
  both();
}
/* Lesson · Job 3: Joost rounded 4.72 to the nearest whole. The city asked for tenths: 4.7. */
function modelFix(m){
  TL(m,{key:'g4-4-12-08-fix',mode:'round',from:4.7,scale:0.01,unit:'rods',
    claim:'Joost\'s report reads: "Depth = 5 rods", from a gauge reading of 4.72. The city asked for the nearest TENTH.',
    marks:[{id:'a',label:'A',at:4.72,fixed:true}],
    round:{at:4.72,to:'tenth',answer:4.7,span:10},
    todo:'Stake the two <b>tenths</b> that 4.72 lies between, mark halfway, and round it the way the city asked.',
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: 2.45 sits exactly on halfway, so it rounds up to 2.5 */
function modelProve(m){
  TL(m,{key:'g4-4-12-08-prove',mode:'round',from:2.4,scale:0.01,unit:'rods',
    marks:[{id:'a',label:'A',at:2.45,fixed:true}],
    round:{at:2.45,to:'tenth',answer:2.5,span:10},
    todo:'Stake the two tenths that <b>2.45</b> lies between, mark the halfway tick, then say where it goes.'});
}
/* Show What You Know · the optional bonus: the same reading, rounded two ways */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): one reading, two questions</div>'
    +'<p>A gauge reads <b>7.62 rods</b>. The same number, rounded two different ways.</p>'
    +'<div style="text-align:center">'+line('7.6','7.7',2,'A measuring line from 7.6 to 7.7 with a mark two steps along')+'</div>';
  var g=sub(wrap);
  asks(g,'g4-4-12-08-bonus',[
    {q:'To the nearest tenth, 7.62 is',a:'7.6',u:'rods',m:[{v:'7.7',text:'Two steps past 7.6 is before the halfway tick at 7.65.'},{v:'8',text:'That is the nearest whole rod, not the nearest tenth.'}],hint:'Halfway is 7.65, and the mark is before it.'},
    {q:'The two whole rods it lies between are 7 and',a:'8',u:'rods',m:[{v:'7.7',text:'Whole rods, not tenths: the next whole number up.'}],hint:'Count up to the next whole number.'},
    {q:'To the nearest whole rod, 7.62 is',a:'8',u:'rods',m:[{v:'7',text:'Halfway between 7 and 8 is 7.5, and 7.62 is past it.'}],hint:'Halfway is 7.5, and the reading is past it.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.12.08', key:'g4-4-12-08', title:'Rounding Decimals', unit:12, level:'The City\'s Messenger', standard:'MA.5.NSO.1.5', boss:null,
  problem:{title:'Give the Nearest Mark',text:'Each job gives the city a round number instead of an exact one. Simon Stevin stakes the two neighbors, marks halfway, and sees which side the depth falls on. Each job below uses today\'s math.',jobWord:'Report job',jobsTitle:'Report jobs'},
  jobs:[
    {id:'j1',t:'Round the sluice depth for the city',w:'Warm-Up · The City\'s Messenger',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Finish the city\'s report',w:'Lesson · The City\'s Report',go:'#mk-reads',tab:'learn',coins:0},
    {id:'j3',t:'Fix Joost\'s report',w:'Lesson · Joost\'s Report',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .tl-note',i:0,rungs:['The two neighbors are the ends of this stretch: 8.3 and 8.4. Click both ticks.',
      'Halfway is the fifth step, 8.35. Click that tick too.',
      'The mark is four steps along, before halfway, so the nearest tenth is 8.3.']},
    {sel:'#mk-guided .tl-note',i:0,rungs:['This time the neighbors are whole rods: 5 and 6.',
      'Halfway between them is 5.5, the fifth step.',
      '5.6 is past halfway, so it rounds up to 6.']},
    {sel:'#mk-reads .cw-round',i:0,inside:false,rungs:['Reading 1: the neighbors are 1.8 and 1.9, and halfway is 1.85.',
      '1.83 is before halfway, so it rounds down to 1.8.',
      'Reading 2: 15.25 lands exactly on the halfway tick, and halfway rounds up: 15.3.']},
    {sel:'#mk-fix .tl-claim',i:0,inside:false,rungs:['The city asked for tenths, so the neighbors are 4.7 and 4.8.',
      'Halfway is 4.75, and 4.72 is before it.',
      'To the nearest tenth, 4.72 is 4.7. Five rods was the answer to a different question.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['The neighbors are 3.1 and 3.2.',
      'Halfway between them is 3.15.',
      '3.16 is just past halfway, so it rounds up to 3.2.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['The neighbors are the whole rods 6 and 7.',
      'Halfway between them is 6.5, and the reading lands exactly there.',
      'Exactly halfway rounds up, so 6.5 becomes 7.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','between','neighbors','neighbours','halfway','ticks','steps','mark','line','nearer','closer']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','exactly','middle','rule','up','down']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['atlas','felix','hazel','cora','neighbors','neighbours','halfway','steps','8.35','8.3','next place','nearer']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['whole','rods','5','tenth','tenths','different','question','asked','rounded']},
                                 {label:'the fix',words:['4.7','nearest tenth','neighbors','neighbours','4.75','halfway','before','down']}]},
    'journal-big':{min:12,chips:[{label:'the two neighbors',words:['between','neighbors','neighbours','two','marks','below','above','ends']},
                                 {label:'halfway decides it',words:['halfway','middle','before','past','up','down','nearer','fence']},
                                 {label:'an example of your own',words:['.','rounds','nearest','tenth','whole','=']}]},
    'journal-prove':{min:12,chips:[{label:'the neighbors',words:['2.4','2.5','between','tenths','neighbors','neighbours']},
                                   {label:'the halfway point',words:['2.45','halfway','exactly','on it','middle','fence']},
                                   {label:'the rule that settles it',words:['up','rounds up','rule','halfway rounds','2.5','everyone','same']}]}},
  bigIdea:'To round a depth is to give the nearest mark instead of the exact reading. Stake the two neighbors the depth lies between, mark the halfway point, and see which side of halfway the depth falls on: before halfway it goes down to the lower neighbor, and halfway or past it goes up. The neighbors depend on what is asked for: to the nearest tenth, 8.34 lies between 8.3 and 8.4 and rounds to 8.3; to the nearest whole rod, that same depth lies between 8 and 9 and rounds to 8. A depth that lands exactly on the halfway tick always rounds up.',
  words:[{w:'round',d:'to give the nearest mark instead of the exact number'},
         {w:'neighbors',d:'the two marks a number lies between'},
         {w:'halfway',d:'the point exactly between the two neighbors; it decides which way a number goes'}],
  intendedWrong:['Depth: 5 rods (from 4.72)'],
  models:{mental:bind(modelMental),think:bind(modelThink),guided:bind(modelGuided),reads:bind(modelReads),
          fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

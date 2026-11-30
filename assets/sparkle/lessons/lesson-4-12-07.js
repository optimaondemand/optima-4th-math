/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/12-07 — edit there, not here */
window.PQ_VIDEO={"lesson": "12.07", "grade": 4, "prefix": "g4math-12-07", "manifestKey": "g4math-12-07", "title": "Comparing and Ordering Decimals", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: walk the places, pad with a zero, read the line (produced: Claire + Stevin)", "title": "Which Depth Is Greater?", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Walk the places", "tag": "0.26 / 0.6", "title": "The first place that differs", "col": "#1A6B8E", "body": "Tenths are settled before hundredths."}, {"label": "Pad with a zero", "tag": "3.08 / 3.8", "title": "Same length, then compare", "col": "#2a6f87", "body": "A zero on the end adds nothing."}], "script": "[Stevin] Goedemorgen. The city asks one question about the dike: where is the water deepest? And every clerk who answers it wants to tell me that the longest number wins.\n\n[ON SCREEN: Walk the places]\nHere are two readings: zero point two six, and zero point six. One has more figures. Watch which fills more of the board.\n\nZero point two six: two whole columns and six single squares. Zero point six: six whole columns. Six columns is far more wood than two columns and six squares.\n\nSo compare the places, from the left. The ones are both zero. Then the tenths: two against six. Six tenths is more. Stop there. Nothing in the hundredths place can win it back, because every hundredth is a tiny piece.\n\nZero point six is greater than zero point two six.\n\n[ON SCREEN: Pad with a zero]\nNow a harder pair: three point zero eight, and three point eight.\n\nThey are not the same length, so pad the short one. Three point eight becomes three point eight zero. Nothing changed: a zero on the end adds no water.\n\nNow walk them. Ones: three and three, the same. Tenths: zero against eight. Eight tenths wins at once.\n\nThree point zero eight is less than three point eight.\n\nAnd on the measuring line, the same answer: zoom in until both marks lie between the same two ticks, and the mark further to the right is the greater depth.\n\n[Stevin] Walk the places, pad with a zero, and never trust a long number. Your turn first: four point three against four point two seven."}}};
/* Lesson 4.12.07 · Comparing and Ordering Decimals · the classical-guide layer (Simon Stevin, Leiden ~1585)
   Three dike sections, one log. Walk the places from the left, pad with a zero so both numbers are the same length,
   and on the line the mark further to the right is the greater depth. Centerpiece: OAOKit.tenthsLine zoomed into one
   tenth, so every step is a hundredth the student can count.
   The IP wins: 0.7/0.5 · 0.23/0.32 · 1.40/1.4 · 2.05/2.5 · 0.7/0.65 · 0.3/0.30 · 1.8/1.85 · the three ordering sets ·
   14.7/14.07/14.70 are never settled where students are taught. */
var CW_DATA = {
  key:'g4-4-12-07', room:'leiden',
  place:{t1:'LEIDEN · ~1585'},
  windows:{
    /* Warm-Up opener: two dike sections measured, and the longer-looking number is not the deeper one. */
    dikes:{title:'Two Dike Sections', sub:'The longer number is not the deeper water', play:'Walk the dike',
      alt:'Two cuts in the dike seen from the path between them, water standing in both, a measuring line stretched along the bank with marks between 2.5 and 2.6.',
      people:['sim'],
      objects:[{id:'line',kind:'line',x:66,y:96,w:200,h:16,at:10,name:'the measuring line'},
               {id:'log',kind:'note',x:206,y:62,w:28,h:20,name:'the dike log'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'line',label:'The measuring line',x:60,y:88,w:212,h:30,zoom:1.5,
         card:'<b class="h">The measuring line</b>This stretch runs from the 2.5 mark to the 2.6 mark, cut into ten steps. Each step is one hundredth of a rod.',
         lines:['From 2.5 to 2.6, cut into ten steps. Each step is one hundredth.']},
        {id:'log',label:'The dike log',x:200,y:54,w:42,h:36,zoom:1.6,
         card:'<b class="h">The dike log</b>North section: 2.6 rods. East section: 2.51 rods. One of them must be rung as the deeper.',
         lines:['North, two point six. East, two point five one. Which do we ring?']}],
      script:[
        {w:'sim',t:'Goedemorgen. Two sections measured before breakfast, and the city wants the deeper one rung.'},
        {explore:{need:2}},
        {narr:'Joost runs a finger down the log, then stops.'},
        {enter:'joost'},
        {w:'joost',t:'The east section, surely. Two point five one. It has more figures in it than two point six.'},
        {card:'<b class="h">The dike log</b><span class="hand">North: 2.6 rods<br>East: 2.51 rods</span>'},
        {focus:['line']},{tags:['line:name']},
        {w:'sim',t:'More figures, yes. More water, we shall see. Both depths lie between two and a half and two point six.'},
        {w:'joost',t:'Then the line will not help. They are so close together.'},
        {w:'sim',t:'Then we zoom in. This stretch is one tenth, cut into ten steps, and every step is a hundredth.',wonder:'If both marks lie between the same two ticks, which one is the deeper water?'},
        {prompt:'Two point six against two point five one. Which do you think is the deeper water?',save:'predict',choice:[
          {id:'north',say:'2.6, the north section.',then:[{w:'sim',t:'Let us set both marks on the line and look.'}]},
          {id:'east',say:'2.51, the east section.',then:[{w:'sim',t:'Because it is longer? Careful. Length of a number is not depth of water.'}]},
          {id:'equal',say:'They are the same.',then:[{w:'sim',t:'Set them both on the line. If they are equal, the marks will land together.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'sim',t:'Good. The line will settle it.'}]}]},
        {w:'sim',t:'Drag each mark to its place, then tell me which is greater.'}],
      end:{task:'Put <b>2.6</b> and <b>2.51</b> on the line, then pick the sign that makes the statement true.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the line ↓'}}},

    /* Lesson, before Find and Fix: Joost ringed 5.16 over 5.2. */
    log:{title:'Joost\'s Dike Log', sub:'Sixteen beats two?', play:'Back to the dike',
      alt:'The dike log open on a flat stone with one reading ringed in ink, the measuring line stretched beside it between the 5.1 and 5.2 marks.',
      people:['sim','joost'],
      objects:[{id:'line',kind:'line',x:66,y:96,w:200,h:16,at:6,name:'the measuring line'},
               {id:'log',kind:'note',x:206,y:62,w:28,h:20,name:'the dike log'}],
      script:[
        {w:'joost',t:'I have ringed the deepest section already, Master. Five point one six, over five point two.'},
        {card:'<b class="h">Joost\'s ringed line</b><span class="hand">(5.16) rods &nbsp; … &nbsp; 5.2 rods<br>"sixteen beats two"</span>'},
        {focus:['line']},{tags:['line:name']},
        {w:'sim',t:'Sixteen what, and two what? Read the places, not the figures.'},
        {w:'joost',t:'One tenth and six hundredths… against two tenths.'},
        {w:'sim',t:'And the tenths place is settled before the hundredths place is even read.',wonder:'If 5.2 were written 5.20, which number would look greater then?'},
        {w:'sim',t:'Put both on the line and ring the right one.'}],
      end:{task:'Find Joost\'s mistake, then settle which section is really deeper.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to the log ↓'}}},

    /* Show What You Know, at the end: the log is in order, least to greatest. */
    wrap:{title:'The Log Is in Order', sub:'Least to greatest, place by place', play:'Back to the dike',
      alt:'The finished dike log on the stone in the late afternoon, the readings copied out in order, the measuring line coiled beside it.',
      people:['sim','joost'],
      objects:[{id:'line',kind:'line',x:66,y:96,w:200,h:16,at:4,name:'the measuring line'}],
      script:[
        {w:'joost',t:'Every section in order, least to greatest. And not one of them went by how long it was written.'},
        {w:'sim',t:'The places settle it. Walk from the left and stop at the first difference.'},
        {w:'joost',t:'And when one number is short, I pad it with a zero.'},
        {card:'<b class="h">Padding changes nothing</b><span class="hand">1.6 &nbsp;=&nbsp; 1.60<br>the same tick on the line</span>'},
        {w:'sim',t:'A zero on the end adds no water. It only makes both numbers the same length, so your eye can walk them.'},
        {w:'sim',t:'Tomorrow the city asks for round numbers, not exact ones. Goed gedaan.'}],
      end:{lead:'📜 Depths compared',task:'You compared and ordered depths place by place. Next you round a depth to the nearest mark.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'sim',name:'Simon Stevin',role:'Engineer and writer',ride:'gauge',
    hello:'Goedemorgen! Out on the dike today. I am up here if you need me.',
    top:'Goedemorgen!',bottom:'Goed gedaan! Well done!',
    decor:[{at:0.45,kind:'rod',say:'My brass rod. Hold two measures against it and the greater one always reaches further. Numbers should behave the same way.'}],
    tabs:{
      warmup:{say:'Warm up first. Today two depths look alike and only one is deeper.',
        ask:[{q:'Why is comparing hard here?',a:'Because a longer number looks bigger. The places decide it, not the length.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Pad them to the same length, then walk the places.',
        ask:[{q:'Does padding change the number?',a:'No. 1.6 and 1.60 are the same depth. The zero only lines the places up.'}]}},
    spots:[
      {sel:'.fluency-box',say:'The nines, to warm up. Quick facts before we walk the dike.',
        ask:[{q:'Why the nines?',a:'Just a quick warm-up for your facts. The comparing comes right after.'}]},
      {sel:'#mk-mental',say:'Comparing whole numbers. Walk the digits from the left and stop at the first difference.',
        ask:[{q:'Does that work for decimals too?',a:'Exactly the same way, as long as both numbers have the same number of places.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s dike jobs. Each one settles which depth is greater.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Drag each mark to its own tick, then look at which one is further right.',
        ask:[{q:'How do I find 2.51 on the line?',a:'The line starts at 2.5. One step further is 2.51.'},
             {q:'Why only ten steps?',a:'Because we have zoomed into one tenth. Each step of this line is one hundredth.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways to settle it. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Your turn. The west section against the south.',
        ask:[{q:'Where do these two sit?',a:'Both between 4.2 and 4.3, so the line is zoomed in there.'}]},
      {sel:'#mk-key',say:'These are my rules for comparing two depths.',
        ask:[{q:'Why pad with a zero?',a:'So both numbers have the same number of places and your eye can walk them together.'}]},
      {sel:'#mk-worked',say:'Read this one slowly. Two clerks wrote the same depth two ways.',
        ask:[{q:'Is 1.60 more than 1.6?',a:'No. The zero adds no water. Both marks land on the very same tick.'}]},
      {sel:'#mk-reads',say:'One more pair, then three readings to put in order.',
        ask:[{q:'How do I order three?',a:'Place all three on the line, then read them off from left to right.'}]},
      {sel:'#mk-fix',say:'Joost ringed the wrong section. Can you find the trouble?',
        ask:[{q:'What did he do wrong?',a:'He compared 16 with 2 as if they were whole numbers. The tenths place settles it first: 1 against 2.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Walk the places from the left, pad with a zero, and stop at the first place that differs.'}]},
      {sel:'#mk-prove',say:'Prove it! Is 1.6 really less than 1.60?',
        ask:[{q:'What makes a good proof?',a:'Put both on the line and show they land on the same tick, then walk the places and find no difference.'}]}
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

/* Warm-Up · Mental Math: compare whole numbers place by place (a known skill) */
function modelMental(m){
  OAOKit.mentalMath(m,{key:'g4-4-12-07-mm',name:'Walk the places',
    how:'Line the numbers up and walk the digits from the left. Stop at the first place where they differ, and write the greater number.',
    example:{q:'Which is greater: 318 or 381?',steps:['Hundreds: 3 and 3, the same.','Tens: 1 against 8. Eight tens is more.','381 is greater.']},
    problems:[{q:'Which is greater: 472 or 427?',a:472,hint:'The tens place: 7 against 2.'},
              {q:'Which is greater: 630 or 638?',a:638,hint:'The ones place: 0 against 8.'},
              {q:'Which is greater: 85 or 850?',a:850,hint:'One has hundreds and the other has none.'}]});
}
/* Warm-Up · Think: 2.6 against 2.51, zoomed into the tenth between 2.5 and 2.6 */
function modelThink(m){
  TL(m,{key:'g4-4-12-07-think',mode:'compare',from:2.5,scale:0.01,unit:'rods',
    marks:[{id:'a',label:'A',at:2.6},{id:'b',label:'B',at:2.51}],
    todo:'<b>Two dike sections.</b> Mark <b>A</b> is the north section, <b>2.6 rods</b>. Mark <b>B</b> is the east section, <b>2.51 rods</b>. Drag each mark to its own tick, then pick the sign that makes the statement true.',
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-12-07-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={north:'Before you placed them, you thought the north section was deeper. You were right!',
            east:'Before you placed them, you thought the east section was deeper, because 2.51 is longer.',
            equal:'Before you placed them, you thought the two were the same.',
            unsure:'Before you placed them, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 One tenth, zoomed in</div>'
    +'<div style="text-align:center">'+line('2.5','2.6',1,'A measuring line from 2.5 to 2.6, a mark one step along')+'</div>'
    +'<p style="text-align:center;font-weight:800;">2.51 is one step past 2.5. 2.6 is the far end of the whole stretch. <b>2.6 &gt; 2.51</b></p>'
    +'<p class="cw-same-q"><b>Think:</b> Written as 2.60 and 2.51, which place settles it, and why does nothing after it matter?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-12-07-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Simon Stevin:</b> '+PRED[pr.id]+' Six tenths beats five tenths, so the north section is deeper. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'sim',true);}
  (function wait(){if(done('g4-4-12-07-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: 4.3 against 4.27 */
function modelGuided(m){
  TL(m,{key:'g4-4-12-07-guided',mode:'compare',from:4.2,scale:0.01,unit:'rods',
    marks:[{id:'a',label:'A',at:4.3},{id:'b',label:'B',at:4.27}],
    todo:'<b>Your turn.</b> Mark <b>A</b> is the west section, <b>4.3 rods</b>. Mark <b>B</b> is the south section, <b>4.27 rods</b>. Place both marks, then pick the sign.'});
}
/* Lesson · Job 2: compare 6.1 and 6.09, then order 3.? no — order 2.02, 2.05, 2.09 */
function modelReads(m){
  var a=sub(m),b=sub(m);
  head(a,'Pair · 6.1 against 6.09');
  head(b,'Order · three readings between 2.0 and 2.1');
  b.hidden=!done('g4-4-12-07-reads-a');var made=false;
  function both(){if(done('g4-4-12-07-reads-a')&&done('g4-4-12-07-reads-b'))setJob('j2',m);}
  function mkB(){if(made)return;made=true;b.hidden=false;
    TL(b,{key:'g4-4-12-07-reads-b',mode:'place',from:2.0,scale:0.01,unit:'rods',
      marks:[{id:'a',label:'A',at:2.05},{id:'b',label:'B',at:2.02},{id:'c',label:'C',at:2.09}],
      todo:'Three readings: <b>A is 2.05</b>, <b>B is 2.02</b>, <b>C is 2.09</b>. Drag each mark to its own tick, then write all three from least to greatest.',
      thenAsk:[{q:'Least to greatest (use commas):',a:'2.02,2.05,2.09',hint:'Read the marks off the line from left to right.'}],
      onDone:both});}
  TL(a,{key:'g4-4-12-07-reads-a',mode:'compare',from:6.0,scale:0.01,unit:'rods',
    marks:[{id:'a',label:'A',at:6.1},{id:'b',label:'B',at:6.09}],
    todo:'Mark <b>A</b> is the north cut, <b>6.1 rods</b>. Mark <b>B</b> is the south cut, <b>6.09 rods</b>. Place both marks, then pick the sign.',
    onDone:function(){mkB();both();}});
  if(done('g4-4-12-07-reads-a'))mkB();
  both();
}
/* Lesson · Job 3: Joost ringed 5.16 over 5.2. Settle it: 5.16 < 5.2. */
function modelFix(m){
  TL(m,{key:'g4-4-12-07-fix',mode:'compare',from:5.1,scale:0.01,unit:'rods',
    claim:'Joost ringed 5.16 rods as the deeper section, over 5.2 rods, because sixteen is more than two.',
    marks:[{id:'a',label:'A',at:5.16},{id:'b',label:'B',at:5.2}],
    todo:'Mark <b>A</b> is <b>5.16 rods</b> and mark <b>B</b> is <b>5.2 rods</b>. Place both marks, then pick the sign that makes the statement true.',
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: 1.6 and 1.60 land on the same tick */
function modelProve(m){
  TL(m,{key:'g4-4-12-07-prove',mode:'compare',from:1.5,scale:0.01,unit:'rods',
    marks:[{id:'a',label:'A',at:1.6},{id:'b',label:'B',at:1.6}],
    todo:'Mark <b>A</b> is <b>1.6 rods</b> and mark <b>B</b> is <b>1.60 rods</b>. Place both marks, then pick the sign that makes the statement true.'});
}
/* Show What You Know · the optional bonus: pad, then compare on paper */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): pad, then walk the places</div>'
    +'<p>No line this time. Pad the shorter number with a zero, then compare place by place.</p>';
  var g=sub(wrap);
  asks(g,'g4-4-12-07-bonus',[
    {q:'Write 8.4 with two places:',a:'8.40',m:[{v:'84',text:'Keep the dot where it is. Only add a zero on the end.'},{v:'8.04',text:'The zero goes on the END, after the tenths.'}],hint:'A zero on the end changes nothing but the length.'},
    {q:'Which is greater, 8.4 or 8.37? Write it:',a:'8.4',m:[{v:'8.37',text:'Compare the tenths first: 4 against 3.'}],hint:'8.40 against 8.37: the tenths place settles it.'},
    {q:'Which is greater, 0.09 or 0.1? Write it:',a:'0.1',m:[{v:'0.09',text:'Pad the short one: 0.10 against 0.09. One tenth beats no tenths.'}],hint:'Write 0.1 as 0.10 first.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.12.07', key:'g4-4-12-07', title:'Comparing and Ordering Decimals', unit:12, level:'Two Dike Sections', standard:'MA.4.NSO.1.5', boss:null,
  problem:{title:'Say Which Depth Is Greater',text:'Each job settles two readings from the dike log. Simon Stevin walks the places from the left and pads with a zero so both numbers are the same length. Each job below uses today\'s math.',jobWord:'Dike job',jobsTitle:'Dike jobs'},
  jobs:[
    {id:'j1',t:'Settle the first two sections',w:'Warm-Up · Two Dike Sections',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Finish the dike log',w:'Lesson · The Dike Log',go:'#mk-reads',tab:'learn',coins:0},
    {id:'j3',t:'Fix the ringed section',w:'Lesson · Joost\'s Dike Log',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .tl-note',i:0,rungs:['The line runs from 2.5 to 2.6. Each step is one hundredth.',
      '2.51 is one step past 2.5. 2.6 is the far end of the line.',
      'The mark further right is greater, so 2.6 is greater than 2.51.']},
    {sel:'#mk-guided .tl-note',i:0,rungs:['This line runs from 4.2 to 4.3, one hundredth to a step.',
      '4.27 is seven steps along. 4.3 is the far end.',
      '4.3 is further right, so 4.3 is greater than 4.27.']},
    {sel:'#mk-reads .cw-round',i:0,inside:false,rungs:['Pair: 6.09 is nine steps past 6.0, and 6.1 is the far end.',
      'Padded, that is 6.10 against 6.09: the tenths place settles it.',
      'Order: place all three, then read them off from left to right: 2.02, 2.05, 2.09.']},
    {sel:'#mk-fix .tl-claim',i:0,inside:false,rungs:['Pad the shorter number: 5.2 is 5.20.',
      'Now walk the places: ones are equal, then tenths, 1 against 2.',
      'Two tenths beats one tenth, so 5.16 is less than 5.2.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['Pad 7.4 so it has two places: 7.40.',
      'Walk the places: ones equal, then tenths, 4 against 3.',
      'Four tenths beats three tenths, so 7.4 is the greater depth.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['Pad them all to two places: 3.07, 3.10, 3.02.',
      'The ones are all 3, so look at the tenths: 0, 1, 0.',
      'Then the hundredths for the two with no tenths: 3.02, 3.07, 3.1.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','line','marks','close','steps','hundredth','right','left','zoom','between']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','longer','digits','greater','deeper']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['atlas','felix','hazel','cora','line','places','pad','zero','tenths','2.60','2.51','right']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['16','sixteen','two','longer','digits','whole numbers','ringed','wrong','5.16']},
                                 {label:'the fix',words:['5.2','5.20','tenths','place','pad','less','greater','settles']}]},
    'journal-big':{min:12,chips:[{label:'walk the places from the left',words:['places','left','first','differ','tenths','hundredths','ones','walk']},
                                 {label:'pad with a zero',words:['pad','zero','same length','0','1.60','2.60','end']},
                                 {label:'an example of your own',words:['>','<','=','.','greater','less']}]},
    'journal-prove':{min:12,chips:[{label:'where the marks landed',words:['same','tick','together','line','both','one place']},
                                   {label:'what the places say',words:['ones','tenths','hundredths','zero','no difference','equal','1.60','1.6']},
                                   {label:'what it shows',words:['equal','same','not greater','no water','adds nothing','=']}]}},
  bigIdea:'To compare two decimals, start at the left and walk the places: whole units, then tenths, then hundredths. The first place where the digits differ decides it, and nothing further to the right can change that. If one number has fewer places, pad it with a zero so both are the same length: 2.6 is the same as 2.60, so compare 2.60 with 2.51 and the tenths place settles it. On the measuring line, zoom in until both marks lie between the same two ticks; the mark further to the right is the greater depth. More digits never means more.',
  words:[{w:'compare',d:'to say which of two numbers is greater, or that they are equal'},
         {w:'pad with a zero',d:'to write a zero on the end so both decimals have the same number of places'},
         {w:'order',d:'to put numbers in line from least to greatest'}],
  intendedWrong:['(5.16) rods over 5.2 rods'],
  models:{mental:bind(modelMental),think:bind(modelThink),guided:bind(modelGuided),reads:bind(modelReads),
          fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/12-04 — edit there, not here */
window.PQ_VIDEO={"lesson": "12.04", "grade": 4, "prefix": "g4math-12-04", "manifestKey": "g4math-12-04", "title": "Hundredths, Part 2", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: the value of every digit, and one more of a place (produced: Claire + Stevin)", "title": "Every Digit, Its Own Value", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Name the pieces", "tag": "6.43", "title": "Wholes, tenths, hundredths", "col": "#1A6B8E", "body": "Each digit counts a different sized piece."}, {"label": "One more", "tag": "+0.01", "title": "One hundredth more", "col": "#2a6f87", "body": "And what happens when a place fills."}], "script": "[Stevin] Goedenavond. All night the watch writes the depth, and the water moves by the smallest pieces we have. To write it, I must know what every digit is worth.\n\n[ON SCREEN: Name the pieces]\nThe ledger reads six point four three rods. Three digits, and not one of them is worth what the others are.\n\nThe six stands before the dot. Six whole rods. Watch them fill: six complete boards.\n\nThe four is in the first place after the dot. That place is tenths. Four tenths is four whole columns of the working board.\n\nThe three is in the second place after the dot. That place is hundredths. Three hundredths is three single squares.\n\nSo six point four three is six, plus zero point four, plus zero point zero three. Take it apart, put it back together, and it is the same depth.\n\n[ON SCREEN: One more]\nNow the water rises one hundredth. Watch the board. One more square. Six point four four.\n\nAnd if it rises one tenth instead? A whole column fills. Six point five three. The tenths digit goes up by one, and the hundredths stay where they are.\n\nHere is the one to watch. The ledger reads six point nine nine, and one more hundredth goes in. The last square fills, so the whole board is full. A hundred hundredths make one whole rod. Seven. Not six point one hundred, because no place can hold a hundred. It fills, and passes one on.\n\n[Stevin] Every place is ten times the place on its right. Your turn first: one whole rod and fifty-two hundredths. Shade it and write it down."}}};
/* Lesson 4.12.04 · Hundredths, Part 2 · the classical-guide layer (Simon Stevin, Leiden water-works, ~1585)
   Every digit has its own value; one tenth more and one hundredth more; and the step where a hundred hundredths roll
   into one whole unit (3.99 + one hundredth = 4, never 3.100). Centerpiece: OAOKit.hundredthsBoard in step mode —
   the student drags one hundredth square at a time onto the board and watches it fill and roll over (by hand, Dec 2026).
   The IP wins: 2.35 · 1.07 · 3.60 · 75.84 · 4.97-5.01 · 1.20/1.25/1.30 · 0.7/0.8/0.9 · 7.09 · 3.56 · 7.68 · 500.84. */
var CW_DATA = {
  key:'g4-4-12-04', room:'leiden',
  place:{t1:'LEIDEN · ~1585'},
  windows:{
    /* Warm-Up opener: the night watch, the flood ledger, the water creeping up a hundredth at a time. */
    watch:{title:'The Night Watch', sub:'A hundredth at a time', play:'Climb up to the watch',
      alt:'The watch post above the sluice at night, a lantern on the rail. The flood ledger lies open on a board, and the hundred-square board is propped beside it, nearly full.',
      people:['sim'],
      objects:[{id:'board',kind:'board',x:118,y:58,w:50,h:50,cell:5,shaded:98,name:'the hundred-square board'},
               {id:'ledger',kind:'note',x:196,y:70,w:30,h:22,name:'the flood ledger'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'board',label:'The hundred-square board',x:110,y:50,w:66,h:66,zoom:1.6,
         card:'<b class="h">The hundred-square board</b>Three whole rods already measured, and this board nearly full: ninety-eight squares of the hundred.',
         lines:['Three whole rods measured, and this board is nearly full.']},
        {id:'ledger',label:'The flood ledger',x:190,y:62,w:42,h:36,zoom:1.6,
         card:'<b class="h">The flood ledger</b>Every line is a depth. The last one reads three point nine eight rods.',
         lines:['Every line in the ledger is a depth. The last reads three point nine eight.']}],
      script:[
        {w:'sim',t:'Goedenavond. Good evening. The water has not stopped rising, so we write it down all night.'},
        {explore:{need:2}},
        {narr:'The lantern swings. Joost comes up the ladder with wet sleeves.'},
        {enter:'joost'},
        {w:'joost',t:'Three point nine eight, Master. Only two squares of the board are still dry.'},
        {card:'<b class="h">The ledger</b><span class="hand">Last line: 3.98 rods<br>The water rises ONE HUNDREDTH at a time.</span>'},
        {focus:['board']},{tags:['board:name']},
        {w:'sim',t:'Then write the next line. One hundredth more: three point nine nine.'},
        {w:'joost',t:'And after that? There is only one square left. What comes after three point nine nine?'},
        {w:'sim',t:'Fill the last square and look at the board. Do not guess the number. Watch what the board does.',wonder:'When the last square of the board is filled, what has the water made?'},
        {prompt:'The ledger reads 3.99 and the water rises one more hundredth. What do you think the next line says?',save:'predict',choice:[
          {id:'four',say:'4',then:[{w:'sim',t:'Let us fill the last square and see what the board says.'}]},
          {id:'hundred',say:'3.100',then:[{w:'sim',t:'Careful. Can one place hold a hundred?'}]},
          {id:'ten',say:'3.10',then:[{w:'sim',t:'Hm. Is three point one zero more than three point nine nine, or less?'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'sim',t:'Good. The board will show you.'}]}]},
        {w:'sim',t:'Take the ledger and count the water up yourself.'}],
      end:{task:'Start at <b>3.98</b>. Add one hundredth, then another, then another, and write the ledger line each time.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the ledger ↓'}}},

    /* Lesson, before Find and Fix: Joost wrote two wholes and six hundredths as 2.6. */
    line:{title:'Joost\'s Ledger Line', sub:'Two point six?', play:'Back to the watch post',
      alt:'Joost writes in the flood ledger by lantern light, the hundred-square board beside him with six single squares shaded. Stevin reads the line.',
      people:['sim','joost'],
      objects:[{id:'board',kind:'board',x:118,y:58,w:50,h:50,cell:5,shaded:6,name:'the hundred-square board'},
               {id:'ledger',kind:'note',x:196,y:70,w:30,h:22,name:'the flood ledger'}],
      script:[
        {w:'joost',t:'The watch called down two whole rods and six hundredths. I wrote two point six.'},
        {card:'<b class="h">Joost\'s ledger line</b><span class="hand">Depth at midnight: 2.6 rods<br>— Joost</span>'},
        {focus:['board']},{tags:['board:name']},
        {w:'sim',t:'Look at the board. How many full columns did the watch see?'},
        {w:'joost',t:'None. Only six single squares, down in the corner.'},
        {w:'sim',t:'No full columns means no tenths. But your six is sitting in the tenths place.',wonder:'If there are no tenths at all, what has to hold the tenths place?'},
        {w:'sim',t:'Set the line right before the clerk reads it.'}],
      end:{task:'Find Joost\'s mistake, then write the real depth: the hundredths over a hundred, and the decimal.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to the ledger line ↓'}}},

    /* Show What You Know, at the end: the ledger closes; every place does the same job. */
    wrap:{title:'The Ledger Closes', sub:'Every place, ten times the next', play:'Back to the watch post',
      alt:'Dawn over the sluice. The flood ledger is closed on the rail, the lantern out, the hundred-square board leaning against it.',
      people:['sim','joost'],
      objects:[{id:'board',kind:'board',x:118,y:58,w:50,h:50,cell:5,shaded:47,name:'the hundred-square board'}],
      script:[
        {w:'joost',t:'The water held at last. A whole night of lines, and not one of them said three point one hundred.'},
        {w:'sim',t:'No place can hold ten of itself. It fills, and passes one on to its neighbor.'},
        {w:'joost',t:'Like ten ones making a ten.'},
        {card:'<b class="h">Every place, ten times the next</b><span class="hand">10 hundredths = 1 tenth<br>10 tenths = 1 whole rod</span>'},
        {w:'sim',t:'Exactly so. Ten hundredths fill one tenth, and ten tenths fill one whole rod. The same rule, all the way along.'},
        {w:'sim',t:'You wrote every digit in its own place all night. Goed gedaan.'}],
      end:{lead:'📜 Every digit, in its place',task:'You gave each digit its value and counted past a whole. Next you turn a decimal into a fraction.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'sim',name:'Simon Stevin',role:'Engineer and writer',ride:'gauge',
    hello:'Goedenavond! The night watch tonight. I am up here if you need me.',
    top:'Goedenavond!',bottom:'Goed gedaan! Well done!',
    decor:[{at:0.45,kind:'rod',say:'My brass rod. Ten notches, and each notch worth ten of the next cut. The places never change their habit.'}],
    tabs:{
      warmup:{say:'Warm up first. Tonight the water rises one hundredth at a time.',
        ask:[{q:'Why write it so often?',a:'Because a flood is read in small steps. A hundredth of a rod at the gate is a great deal of water.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Name the whole rods, then the tenths, then the hundredths.',
        ask:[{q:'What if a place is empty?',a:'A zero holds it. Two wholes and six hundredths is 2.06.'}]}},
    spots:[
      {sel:'.fluency-box',say:'The sixes, to warm up. Quick facts before the watch begins.',
        ask:[{q:'Why the sixes?',a:'Just a quick warm-up for your facts. The ledger comes right after.'}]},
      {sel:'#mk-mental',say:'Adding ten or one to a whole number. Watch the places that are already full of nines.',
        ask:[{q:'What happens at 395 + 10?',a:'The tens place is full, so it rolls over: 405. Decimals do the same thing.'}]},
      {sel:'.mk-board-mount',say:'These are tonight\'s ledger jobs. Each one names the pieces of a depth.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Drag one square onto the board, watch it, then write the line. Do not guess ahead.',
        ask:[{q:'What are the pieces?',a:'One small square is one hundredth. One column is one tenth. Drag one onto the board to add it, or drag it off to take it away.'},
             {q:'What happens when the board fills?',a:'It rolls into one whole rod and starts again at none. A hundred hundredths make one whole.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways to say what happened at the roll-over.',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Your turn. A whole rod, and part of the next one.',
        ask:[{q:'Do I shade the whole rod too?',a:'No. The whole rod is already beside the board. Shade only the part left over.'}]},
      {sel:'#mk-key',say:'These are my rules for reading every digit.',
        ask:[{q:'How much is the second place after the dot?',a:'Hundredths. One single square of the board.'}]},
      {sel:'#mk-worked',say:'Read this one slowly. Each digit is named, then the parts are added back together.',
        ask:[{q:'Why is the 2 in 7.25 worth 0.2?',a:'Because it sits in the tenths place, and two tenths is two whole columns of the board.'}]},
      {sel:'#mk-reads',say:'Two entries from the ledger. One has no tenths at all.',
        ask:[{q:'What if there are no tenths?',a:'A zero holds the tenths place, so the hundredths stay in their own place: 5.09.'}]},
      {sel:'#mk-fix',say:'Joost let the hundredths slide into the tenths place. Can you find it?',
        ask:[{q:'What did he do wrong?',a:'He wrote six hundredths as six tenths. With no full columns, a zero must hold the tenths place.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Every digit counts a different sized piece, and ten of any piece make one of the next size up.'}]},
      {sel:'#mk-prove',say:'Prove it! In 3.47, is the 7 really worth more than the 4?',
        ask:[{q:'What makes a good proof?',a:'Show what each digit counts on the board: the 4 is four whole columns, the 7 is seven single squares.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function HB(m,cfg){return OAOKit.hundredthsBoard(m,cfg);}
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
    f.querySelector('.ag-fb').textContent='✗';msg.className='ok-msg hint';msg.textContent=m?m.text:(hint||'Not yet. Name the whole rods, then the tenths, then the hundredths.');};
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

var NAVY='#0E2A4A',BLUE='#1A6B8E',SKY='#55C8E8';
function board(whole,h,alt){var cell=13,pad=6,side=cell*10,ws=34,g='',c,r,i,x0=pad;
  for(i=0;i<whole;i++){g+='<rect x="'+(x0+i*(ws+4))+'" y="'+(pad+(side-ws)/2)+'" width="'+ws+'" height="'+ws+'" fill="'+BLUE+'" stroke="'+NAVY+'" stroke-width="2"/>';}
  if(whole>0){g+='<text x="'+(x0+whole*(ws+4)+1)+'" y="'+(pad+side/2+6)+'" font-family="Nunito" font-weight="900" font-size="16" fill="'+BLUE+'">+</text>';x0+=whole*(ws+4)+14;}
  g+='<rect x="'+x0+'" y="'+pad+'" width="'+side+'" height="'+side+'" fill="#fff" stroke="'+NAVY+'" stroke-width="2"/>';
  for(c=0;c<10;c++){var full=h>=(c+1)*10;
    for(r=0;r<10;r++){if(c*10+r<h)g+='<rect x="'+(x0+c*cell)+'" y="'+(pad+r*cell)+'" width="'+cell+'" height="'+cell+'" fill="'+(full?BLUE:SKY)+'"/>';}}
  for(var k=0;k<=10;k++){g+='<line x1="'+(x0+k*cell)+'" y1="'+pad+'" x2="'+(x0+k*cell)+'" y2="'+(pad+side)+'" stroke="#9fb9c8" stroke-width="1"/>';
    g+='<line x1="'+x0+'" y1="'+(pad+k*cell)+'" x2="'+(x0+side)+'" y2="'+(pad+k*cell)+'" stroke="#9fb9c8" stroke-width="1"/>';}
  return '<svg viewBox="0 0 '+(x0+side+pad)+' '+(side+pad*2)+'" class="mk-svg" role="img" aria-label="'+(alt||(whole+' whole boards and '+h+' squares shaded'))+'">'+g+'</svg>';}

/* Warm-Up · Mental Math: ten of a place make one of the next, with whole numbers (a known skill) */
function modelMental(m){
  OAOKit.mentalMath(m,{key:'g4-4-12-04-mm',name:'One more, ten more',
    how:'Add one to the ones place, or ten to the tens place. When a place is already full of nines, it rolls over to the next place up.',
    example:{q:'297 + 10',steps:['The tens place already holds 9 tens.','Ten more fills it: 10 tens make 1 hundred.','297 + 10 = 307.']},
    problems:[{q:'236 + 10',a:246,hint:'Only the tens digit changes.'},
              {q:'487 + 1',a:488,hint:'Only the ones digit changes.'},
              {q:'395 + 10',a:405,hint:'9 tens and 1 more ten make a hundred. The hundreds digit goes up.'}]});
}
/* Warm-Up · Think: start at 3.98 and count up a hundredth at a time, over the whole (3.99, 4, 4.01) */
function modelThink(m){
  HB(m,{key:'g4-4-12-04-think',mode:'step',start:3.98,unit:'rods',
    todo:'<b>The flood ledger.</b> The last line reads <b>3.98 rods</b>. Drag one hundredth square at a time onto the board, and write each new ledger line.',
    seq:[{say:'Drag one small square onto the board, then write the new line.',q:'The new ledger line:',a:3.99,hint:'One more square. Ninety-eight and one more is ninety-nine.'},
         {say:'Drag one more small square onto the board. Watch it before you write.',q:'The board filled and rolled over. How many whole rods now?',a:4,hint:'A hundred hundredths make one whole rod. Count the whole boards.'},
         {say:'Drag one more small square onto the board.',q:'The new ledger line:',a:4.01,hint:'Four whole rods and one single square: a zero holds the tenths place.'}],
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-12-04-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={four:'Before you tried it, you thought the next line would be 4. You were right!',
            hundred:'Before you tried it, you thought the next line would be 3.100.',
            ten:'Before you tried it, you thought the next line would be 3.10.',
            unsure:'Before you tried it, you weren\'t sure what came next.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 The place that filled up</div>'
    +'<div style="text-align:center">'+board(4,0,'Four whole boards and an empty working board')+'</div>'
    +'<p style="text-align:center;font-weight:800;">3.99 and one hundredth more fills the board: a hundred hundredths make <b>one whole rod</b>. The ledger reads <b>4</b>.</p>'
    +'<p class="cw-same-q"><b>Think:</b> Where have you seen a full place roll over before, in whole numbers?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-12-04-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Simon Stevin:</b> '+PRED[pr.id]+' No place can hold a hundred: the board filled and made one whole rod, so the ledger reads 4. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'sim',true);}
  (function wait(){if(done('g4-4-12-04-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: one whole rod and 52 hundredths (1.52) */
function modelGuided(m){
  HB(m,{key:'g4-4-12-04-guided',mode:'shade',level:1.52,unit:'rods',
    todo:'<b>Your turn.</b> The morning depth is <b>one whole rod and 52 hundredths</b>. Shade the working board, then write the leftover part over a hundred and the whole depth as a decimal.'});
}
/* Lesson · Job 2: read two ledger entries — 5.09 (no tenths) then 3.24 */
function modelReads(m){
  var a=sub(m),b=sub(m);
  head(a,'Entry 1 · Watch the tenths place');
  head(b,'Entry 2 · Columns and squares');
  b.hidden=!done('g4-4-12-04-reads-a');var made=false;
  function both(){if(done('g4-4-12-04-reads-a')&&done('g4-4-12-04-reads-b'))setJob('j2',m);}
  function mkB(){if(made)return;made=true;b.hidden=false;
    HB(b,{key:'g4-4-12-04-reads-b',mode:'read',level:3.24,unit:'rods',
      todo:'Three whole rods, two full columns and four single squares. Write the leftover part over a hundred, and the whole depth.',onDone:both});}
  HB(a,{key:'g4-4-12-04-reads-a',mode:'read',level:5.09,unit:'rods',
    todo:'Five whole rods, and nine single squares with no full column at all. Write the leftover part over a hundred, and the whole depth.',
    onDone:function(){mkB();both();}});
  if(done('g4-4-12-04-reads-a'))mkB();
  both();
}
/* Lesson · Job 3: Joost wrote two wholes and six hundredths as 2.6. Fix the line: 2.06. */
function modelFix(m){
  HB(m,{key:'g4-4-12-04-fix',mode:'read',level:2.06,unit:'rods',claim:'Joost\'s ledger line reads: "Depth at midnight = 2.6 rods."',
    todo:'The watch saw <b>two whole rods and six single squares</b>, with no full column. Write the leftover part over a hundred, and the real depth.',
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: in 3.47 the 4 is worth more than the 7 */
function modelProve(m){
  HB(m,{key:'g4-4-12-04-prove',mode:'read',level:3.47,unit:'rods',
    todo:'The ledger reads <b>3.47 rods</b>. Write the leftover part over a hundred, and the depth. Then look at the board: the 4 is the full columns, the 7 is the single squares.'});
}
/* Show What You Know · the optional bonus: one tenth more, one hundredth less, and a step over a whole */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): one more, one less</div>'
    +'<p>The water moves a step at a time. Each question starts from the depth given.</p>';
  var g=sub(wrap);
  asks(g,'g4-4-12-04-bonus',[
    {q:'One tenth more than 4.26 is',a:'4.36',u:'rods',m:[{v:'4.27',text:'That is one hundredth more. A tenth is a whole column of ten squares.'}],hint:'The tenths digit goes up by one.'},
    {q:'One hundredth less than 4.26 is',a:'4.25',u:'rods',m:[{v:'4.16',text:'That takes away a whole column. One hundredth is a single square.'}],hint:'The hundredths digit goes down by one.'},
    {q:'One tenth more than 2.95 is',a:'3.05',u:'rods',m:[{v:'2.105',text:'A place cannot hold ten. Nine tenths and one more tenth fill a whole rod.'},{v:'2.96',text:'That is one hundredth more. A tenth is ten squares.'}],hint:'The tenths place is already at nine. What happens when it fills?'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.12.04', key:'g4-4-12-04', title:'Hundredths, Part 2', unit:12, level:'The Night Watch', standard:'MA.4.NSO.1.5', boss:null,
  problem:{title:'Give Every Digit Its Value',text:'Each job reads a depth from the flood ledger: whole rods, tenths and hundredths. Simon Stevin names what every digit counts. Each job below uses today\'s math.',jobWord:'Ledger job',jobsTitle:'Ledger jobs'},
  jobs:[
    {id:'j1',t:'Count the water up past a whole',w:'Warm-Up · The Night Watch',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Read two ledger entries',w:'Lesson · Read the Flood Ledger',go:'#mk-reads',tab:'learn',coins:0},
    {id:'j3',t:'Fix Joost\'s ledger line',w:'Lesson · Joost\'s Ledger Line',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .hb-steps',i:0,rungs:['Drag one small square onto the board and count the shaded squares again.',
      'At ninety-nine squares the ledger reads 3.99. One more fills the board.',
      'A full board is one whole rod, so the line reads 4. Then one more square makes 4.01.']},
    {sel:'#mk-guided .hb-count',i:0,rungs:['The whole rod is already beside the board. Shade only the leftover part.',
      'Five full columns is fifty squares, and two more makes fifty-two.',
      'One whole rod and 52/100 is written 1.52.']},
    {sel:'#mk-reads .cw-round',i:0,inside:false,rungs:['Entry 1: count the full columns. There are none, so there are no tenths.',
      'Nine single squares is nine hundredths, and a zero holds the tenths place: 5.09.',
      'Entry 2: two full columns and four squares is 24/100, so the depth is 3.24.']},
    {sel:'#mk-fix .hb-claim',i:0,inside:false,rungs:['Joost\'s 6 sits in the first place after the dot, which is tenths.',
      'The board has no full columns at all, so there are no tenths.',
      'Six hundredths needs a zero in the tenths place: 2.06.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['There is no full column, so there are no tenths.',
      'Three single squares is three hundredths: 3/100.',
      'Four whole rods and three hundredths is 4.03.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['One whole rod, two full columns and six squares.',
      'Two full columns is two tenths and six squares is six hundredths: 1.26.',
      'One hundredth more adds one single square: 1.27.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','board','full','squares','rolled','whole','fills','columns','98','99','hundredth']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','next','after','happens','place']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['atlas','felix','hazel','cora','full','trade','whole','roll','400','399','places','hundred']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['tenths place','2.6','six','tenths','no columns','wrong','slid','place']},
                                 {label:'the fix',words:['2.06','zero','holds','hundredths','6/100','real','two places']}]},
    'journal-big':{min:12,chips:[{label:'what each digit counts',words:['whole','tenths','hundredths','digit','place','value','column','square']},
                                 {label:'one more of a place',words:['more','less','one tenth','one hundredth','goes up','adds']},
                                 {label:'an example of your own',words:['.','=','+','rods','tenths','hundredths']}]},
    'journal-prove':{min:12,chips:[{label:'what the 4 is worth',words:['4','four','tenths','columns','0.4','forty']},
                                   {label:'what the 7 is worth',words:['7','seven','hundredths','squares','0.07']},
                                   {label:'which is more and why',words:['more','bigger','greater','place','than','because','worth']}]}},
  bigIdea:'In a decimal, every digit counts a different sized piece. The digits before the dot count whole units; the first place after the dot counts tenths, which are whole columns of the board; the second place counts hundredths, which are single squares. So 7.25 is seven wholes, two tenths and five hundredths, and it can be taken apart as 7 + 0.2 + 0.05. One hundredth more than 7.25 is 7.26, and one tenth more is 7.35. When a place fills up it rolls over to the next place up: one hundredth more than 3.99 is 4, not 3.100, because a hundred hundredths make one whole unit.',
  words:[{w:'place value',d:'what a digit is worth because of the place it sits in'},
         {w:'hundredths place',d:'the second place after the decimal point; one single square of the board'},
         {w:'roll over',d:'when a place fills up and makes one of the next size up, like ten tenths making one whole'}],
  intendedWrong:['Depth at midnight: 2.6 rods'],
  models:{mental:bind(modelMental),think:bind(modelThink),guided:bind(modelGuided),reads:bind(modelReads),
          fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

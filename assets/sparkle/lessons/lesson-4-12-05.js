/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/12-05 — edit there, not here */
window.PQ_VIDEO={"lesson": "12.05", "grade": 4, "prefix": "g4math-12-05", "manifestKey": "g4math-12-05", "title": "Expressing Decimals as a Fraction in Simplest Form", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: a decimal into a fraction, cut into the biggest equal groups (produced: Claire + Stevin)", "title": "From Decimal to Simplest Fraction", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Already a fraction", "tag": "0.2", "title": "The places name the bottom number", "col": "#1A6B8E", "body": "Tenths over ten, hundredths over a hundred."}, {"label": "Bigger groups", "tag": "0.35", "title": "Cut until the groups are biggest", "col": "#2a6f87", "body": "The same squares, counted in fives."}], "script": "[Stevin] Goedemorgen. The carpenters keep no hundredths. Their saws know halves and fifths. So when my ledger says a beam is a decimal long, I must tell it to them another way.\n\n[ON SCREEN: Already a fraction]\nA decimal is a fraction already. The places tell you the bottom number.\n\nHere is zero point two on the board. One place after the dot, so tenths. Watch the shading: two whole columns of the ten. Two tenths. Two over ten.\n\nNow cut the board by columns. Ten groups, two of them shaded. Can the groups be bigger? Try five groups, twenty squares each. The shaded part fills exactly one of them. One group of the five: one over five.\n\nNothing was added and nothing taken away. The same two columns are shaded. Only the groups changed size.\n\n[ON SCREEN: Bigger groups]\nNow a longer mark: zero point three five. Two places after the dot, so hundredths. Thirty-five squares out of a hundred. Thirty-five over one hundred.\n\nTry the biggest cut first. Halves? The cut line runs straight through the shaded part, so half a group is shaded. That will not do. Fifths? The same trouble.\n\nTry groups of five squares. Twenty groups on the board, and the shaded part fills seven of them, exactly. Seven over twenty.\n\nThat is simplest form: the biggest equal groups that still have whole groups shaded. And it is the same as dividing the top and the bottom by five.\n\n[Stevin] The wood never changes. Only the way we count it. Your turn first: a beam measures zero point six five. Cut it for the carpenter."}}};
/* Lesson 4.12.05 · Expressing Decimals as a Fraction in Simplest Form · the classical-guide layer
   (Simon Stevin, Leiden water-works, ~1585). The carpenters' guild cuts in halves, fifths and twentieths; Stevin's
   ledger is in hundredths. Centerpiece: OAOKit.hundredthsBoard in cut mode — the student shades the decimal, then cuts
   the board into the biggest equal groups that still keep whole groups shaded. That cut IS the simplest form.
   The IP wins: 0.7 · 0.23 · 0.05 · 0.4 · 1/20 · 2/5 · 0.5 · 0.25 · 0.75 · 0.8 · 0.6 · 2.4 · 1.75 · 0.6 m · 0.25 L. */
var CW_DATA = {
  key:'g4-4-12-05', room:'leiden',
  place:{t1:'LEIDEN · ~1585'},
  windows:{
    /* Warm-Up opener: the timber yard; the carpenters cannot use hundredths. */
    yard:{title:'The Timber Yard', sub:'The carpenters do not keep hundredths', play:'Over to the timber yard',
      alt:'The guild timber yard beside the canal: stacked beams, a saw trestle, wood shavings. Stevin holds his marked board against a long beam while a carpenter waits.',
      people:['sim'],
      objects:[{id:'board',kind:'board',x:118,y:58,w:50,h:50,cell:5,shaded:45,name:'the hundred-square board'},
               {id:'beam',kind:'stack',x:36,y:112,w:72,h:16,name:'the stacked beams'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'board',label:'The hundred-square board',x:110,y:50,w:66,h:66,zoom:1.6,
         card:'<b class="h">The hundred-square board</b>The beam measures forty-five of the hundred squares. In the ledger that is nought point four five.',
         lines:['Forty-five of the hundred squares. In my ledger, nought point four five.']},
        {id:'beam',label:'The stacked beams',x:30,y:104,w:84,h:32,zoom:1.5,
         card:'<b class="h">The stacked beams</b>Every one has to be cut to length. The saw marks are halves, fifths and twentieths of a rod.',
         lines:['Every beam is cut by saw marks: halves, fifths, twentieths.']}],
      script:[
        {w:'sim',t:'Goedemorgen. Today to the timber yard. The gate needs beams, and beams need exact lengths.'},
        {explore:{need:2}},
        {narr:'A carpenter sets down his saw and squints at Stevin\'s board.'},
        {enter:'joost'},
        {w:'joost',t:'Master, the carpenter says he cannot cut nought point four five. He asks for a fraction.'},
        {card:'<b class="h">The guild\'s saw marks</b><span class="hand">The carpenters cut in halves, fifths and twentieths.<br>They keep no hundredths.</span>'},
        {focus:['board']},{tags:['board:name']},
        {w:'sim',t:'Fairly asked. My hundredths are mine. His saw knows halves and fifths.'},
        {w:'joost',t:'But forty-five squares is forty-five hundredths. Is that not a fraction already?'},
        {w:'sim',t:'It is. Now we cut the board into bigger equal groups, until it is a fraction he can saw.',wonder:'If the board is cut into bigger equal groups, does the shaded amount change?'},
        {prompt:'The beam covers 45 of the hundred squares. Which cut do you think the carpenter can use?',save:'predict',choice:[
          {id:'half',say:'Halves.',then:[{w:'sim',t:'Half the board is fifty squares. Does forty-five reach it?'}]},
          {id:'fifth',say:'Fifths.',then:[{w:'sim',t:'A fifth of the board is twenty squares. Try the cut and watch the shaded edge.'}]},
          {id:'twent',say:'Twentieths.',then:[{w:'sim',t:'Each group would be five squares. See whether whole groups are shaded.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'sim',t:'Good. The board will show you which cuts fit.'}]}]},
        {w:'sim',t:'Shade the beam and try the cuts yourself.'}],
      end:{task:'Shade <b>0.45</b> on the board, then cut it into the biggest equal groups that keep whole groups shaded, and write the fraction.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the board ↓'}}},

    /* Lesson, before Find and Fix: Joost left 30/100 on the order slip. */
    slip:{title:'Joost\'s Order Slip', sub:'Thirty hundredths, sent back', play:'Back to the timber yard',
      alt:'The order slip pinned to a beam in the timber yard, the hundred-square board beside it with three full columns shaded. Joost looks worried.',
      people:['sim','joost'],
      objects:[{id:'board',kind:'board',x:118,y:58,w:50,h:50,cell:5,shaded:30,name:'the hundred-square board'},
               {id:'order',kind:'note',x:200,y:66,w:28,h:22,name:'the order slip'}],
      script:[
        {w:'joost',t:'The carpenter sent my slip back, Master. I wrote the batten as thirty hundredths, and that is true!'},
        {card:'<b class="h">Joost\'s order slip</b><span class="hand">Batten: 30/100 of a rod<br>— Joost</span>'},
        {focus:['board']},{tags:['board:name']},
        {w:'sim',t:'True, yes. Finished, no. Look at your own board. How many whole columns are shaded?'},
        {w:'joost',t:'Three. All three, right to the bottom.'},
        {w:'sim',t:'Then cut by columns, not by squares. Ten squares to a group, and three groups shaded.',wonder:'Does cutting the board into bigger groups change how much is shaded?'},
        {w:'sim',t:'Finish the slip, and the carpenter will cut today.'}],
      end:{task:'Shade 0.30, cut the board into the biggest equal groups, and write the fraction in simplest form.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to the order slip ↓'}}},

    /* Show What You Know, at the end: the order goes out in the guild's own fractions. */
    wrap:{title:'The Order Goes Out', sub:'Fractions the saw can make', play:'Back to the timber yard',
      alt:'The finished order nailed to the yard post at the end of the day, every length written as a fraction, the saw trestle quiet.',
      people:['sim','joost'],
      objects:[{id:'board',kind:'board',x:118,y:58,w:50,h:50,cell:5,shaded:90,name:'the hundred-square board'}],
      script:[
        {w:'joost',t:'Every length in the guild\'s own fractions. And not one of them changed when we cut the board.'},
        {w:'sim',t:'Nothing could change. The shaded part stayed as it was. Only the size of the groups changed.'},
        {w:'joost',t:'Nought point nine nought still troubles me. Nine columns shaded. Is that nine tenths?'},
        {card:'<b class="h">One length, two names</b><span class="hand">0.90 = 90/100 = 9/10<br>the same nine columns</span>'},
        {w:'sim',t:'Nine of the ten columns. Ninety of the hundred squares. The same wood either way.'},
        {w:'sim',t:'Tomorrow the guild sends us fractions, and we must put them in the ledger. Goed gedaan.'}],
      end:{lead:'📜 Decimals told as fractions',task:'You told decimals as fractions in simplest form. Next you go the other way, from fractions to decimals.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'sim',name:'Simon Stevin',role:'Engineer and writer',ride:'gauge',
    hello:'Goedemorgen! At the timber yard today. I am up here if you need me.',
    top:'Goedemorgen!',bottom:'Goed gedaan! Well done!',
    decor:[{at:0.45,kind:'rod',say:'My brass rod. The carpenters laugh at its ten notches and reach for their own marks instead.'}],
    tabs:{
      warmup:{say:'Warm up first. Today a decimal has to be told as a fraction a saw can cut.',
        ask:[{q:'Why not just give him the decimal?',a:'Because his marks are halves, fifths and twentieths. He cannot find a hundredth on his square.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Shade it, then cut it as big as the cuts will go.',
        ask:[{q:'How do I know it is simplest?',a:'When no bigger group still keeps whole groups shaded.'}]}},
    spots:[
      {sel:'.fluency-box',say:'The sevens, to warm up. Quick facts before the timber yard.',
        ask:[{q:'Why the sevens?',a:'Just a quick warm-up for your facts. The cutting comes right after.'}]},
      {sel:'#mk-mental',say:'Dividing by five. It tells you whether a cut into fives will work.',
        ask:[{q:'What does dividing by 5 have to do with cutting?',a:'If the shaded squares split into fives, groups of five keep whole groups shaded.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s timber-yard jobs. Each one turns a decimal into a fraction.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Shade the beam first. Then try a cut and look at the shaded edge.',
        ask:[{q:'How do I know a cut is wrong?',a:'If a cut line runs through the shaded part, that group is only half shaded. Try another size.'},
             {q:'Which cut should I try first?',a:'The biggest one. If it slices the shaded part, work down to smaller groups.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways to tell the carpenter. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Your turn. A second beam for the same gate.',
        ask:[{q:'Where do I start?',a:'Shade sixty-five squares, then look for the biggest equal groups that stay whole.'}]},
      {sel:'#mk-key',say:'These are my rules for telling a decimal as a fraction.',
        ask:[{q:'Why is 30/100 not finished?',a:'Because the board can be cut into bigger groups: ten squares to a column makes 3/10.'}]},
      {sel:'#mk-worked',say:'Read this one slowly. The same peg is told two ways.',
        ask:[{q:'Are the two ways different?',a:'No. Cutting the board and dividing top and bottom are the same move, seen two ways.'}]},
      {sel:'#mk-reads',say:'Two more lengths for the guild. The second runs past a whole rod.',
        ask:[{q:'What do I do with the whole rod?',a:'Write it first, then the fraction for the part left over.'}]},
      {sel:'#mk-fix',say:'Joost stopped too early. Can you finish his slip?',
        ask:[{q:'What did he leave undone?',a:'He wrote a true fraction but not the simplest one. Three whole columns is 3/10.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'A decimal is a fraction already. Cut it into the biggest equal groups and nothing changes but the counting.'}]},
      {sel:'#mk-prove',say:'Prove it! Is 0.90 really nine tenths?',
        ask:[{q:'What makes a good proof?',a:'Shade ninety squares, cut by columns, and count: nine of ten columns shaded.'}]}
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

/* Warm-Up · Mental Math: divide by five (a known fact family), the test for a cut into fives */
function modelMental(m){
  OAOKit.mentalMath(m,{key:'g4-4-12-05-mm',name:'Divide by 5',
    how:'A number of squares splits into groups of five only if dividing it by 5 comes out whole.',
    example:{q:'60 ÷ 5',steps:['How many fives in 60?','5, 10, 15 … 12 fives make 60.','60 ÷ 5 = 12.']},
    problems:[{q:'45 ÷ 5',a:9,hint:'Nine fives make 45.'},
              {q:'30 ÷ 5',a:6,hint:'Six fives make 30.'},
              {q:'85 ÷ 5',a:17,hint:'Ten fives make 50, and seven more fives make 35.'}]});
}
/* Warm-Up · Think: shade 0.45, cut into twentieths (groups of five) -> 9/20 */
function modelThink(m){
  HB(m,{key:'g4-4-12-05-think',mode:'cut',level:0.45,unit:'rod',unitLabel:'of a rod',
    todo:'<b>The carpenter\'s mark.</b> Shade <b>0.45</b> of the board. Then cut it into the biggest equal groups that still keep whole groups shaded, and write the fraction.',
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-12-05-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={half:'Before you cut it, you thought the carpenter could use halves.',
            fifth:'Before you cut it, you thought the carpenter could use fifths.',
            twent:'Before you cut it, you thought the carpenter could use twentieths. You were right!',
            unsure:'Before you cut it, you weren\'t sure which cut would fit.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 One beam, two names</div>'
    +'<div style="text-align:center">'+board(0,45,'A hundred-square board with forty-five squares shaded')+'</div>'
    +'<p style="text-align:center;font-weight:800;">0.45 of a rod: <b>45/100</b>, and in groups of five, <b>9/20</b>. The same forty-five squares.</p>'
    +'<p class="cw-same-q"><b>Think:</b> Halves and fifths both cut through the shaded part. Why does a group of five fit?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-12-05-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Simon Stevin:</b> '+PRED[pr.id]+' Fifty squares is half and twenty is a fifth, and forty-five is neither. Five squares to a group makes 9 of the 20 groups. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'sim',true);}
  (function wait(){if(done('g4-4-12-05-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: 0.65 -> 13/20 */
function modelGuided(m){
  HB(m,{key:'g4-4-12-05-guided',mode:'cut',level:0.65,unit:'rod',unitLabel:'of a rod',
    todo:'<b>Your turn.</b> The second beam measures <b>0.65 of a rod</b>. Shade it, cut it into the biggest equal groups you can, and write the fraction in simplest form.'});
}
/* Lesson · Job 2: 0.95 -> 19/20, then 1.2 -> 1 and 1/5 */
function modelReads(m){
  var a=sub(m),b=sub(m);
  head(a,'Length 1 · 0.95 of a rod');
  head(b,'Length 2 · 1.2 rods, past one whole');
  b.hidden=!done('g4-4-12-05-reads-a');var made=false;
  function both(){if(done('g4-4-12-05-reads-a')&&done('g4-4-12-05-reads-b'))setJob('j2',m);}
  function mkB(){if(made)return;made=true;b.hidden=false;
    HB(b,{key:'g4-4-12-05-reads-b',mode:'cut',level:1.2,unit:'rods',
      todo:'This length is <b>1.2 rods</b>: one whole rod and part of the next. Shade the leftover part, cut it as big as it will go, and write the fraction. Then write the whole rods.',
      cutAsk:[{q:'Whole rods, written before the fraction:',a:'1',hint:'Count the full board standing beside the working board.'}],onDone:both});}
  HB(a,{key:'g4-4-12-05-reads-a',mode:'cut',level:0.95,unit:'rod',unitLabel:'of a rod',
    todo:'Shade <b>0.95 of a rod</b>, cut it into the biggest equal groups that keep whole groups shaded, and write the fraction.',
    onDone:function(){mkB();both();}});
  if(done('g4-4-12-05-reads-a'))mkB();
  both();
}
/* Lesson · Job 3: Joost stopped at 30/100. Finish it: 3/10. */
function modelFix(m){
  HB(m,{key:'g4-4-12-05-fix',mode:'cut',level:0.30,unit:'rod',unitLabel:'of a rod',claim:'Joost\'s order slip reads: "Batten = 30/100 of a rod." The carpenter sent it back.',
    todo:'Shade <b>0.30</b> of the board. Then cut it into the biggest equal groups that keep whole groups shaded, and write the finished fraction.',
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: 0.90 is nine tenths */
function modelProve(m){
  HB(m,{key:'g4-4-12-05-prove',mode:'cut',level:0.90,unit:'rod',unitLabel:'of a rod',
    todo:'Shade <b>0.90</b> of the board, then cut it into the biggest equal groups that keep whole groups shaded, and write the fraction.'});
}
/* Show What You Know · the optional bonus: a decimal to simplest form without the board */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): without the board</div>'
    +'<p>A plank measures <b>0.85 of a rod</b>. Work it out in two steps, then check it against the picture.</p>'
    +'<div style="text-align:center">'+board(0,85,'A hundred-square board with eighty-five squares shaded')+'</div>';
  var g=sub(wrap);
  asks(g,'g4-4-12-05-bonus',[
    {q:'First write it over a hundred. The numerator is',a:'85',u:'/ 100',m:[{v:'8.5',text:'Count the shaded squares, not the columns.'}],hint:'Two places after the dot means hundredths.'},
    {q:'Both 85 and 100 split into fives. 85 ÷ 5 is',a:'17',m:[{v:'16',text:'Count the fives: ten fives make 50, seven more make 85.'}],hint:'Ten fives make 50, and seven more fives make 35.'},
    {q:'And 100 ÷ 5 is',a:'20',m:[{v:'25',text:'Five twenties make 100, so 100 ÷ 5 is 20.'}],hint:'How many fives make a hundred?'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.12.05', key:'g4-4-12-05', title:'Expressing Decimals as a Fraction in Simplest Form', unit:12, level:'The Timber Yard', standard:'MA.4.FR.1.2', boss:null,
  problem:{title:'Tell a Decimal as a Fraction',text:'Each job turns a decimal into a fraction the carpenters can saw. Simon Stevin cuts the board into the biggest equal groups that keep whole groups shaded. Each job below uses today\'s math.',jobWord:'Timber-yard job',jobsTitle:'Timber-yard jobs'},
  jobs:[
    {id:'j1',t:'Cut the carpenter\'s mark',w:'Warm-Up · The Timber Yard',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Fill the guild\'s order',w:'Lesson · The Guild\'s Order',go:'#mk-reads',tab:'learn',coins:0},
    {id:'j3',t:'Finish Joost\'s order slip',w:'Lesson · Joost\'s Order Slip',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .hb-cuts',i:0,rungs:['Shade forty-five squares first: four full columns and five more.',
      'Try the cuts. Halves and fifths both slice through the shaded part.',
      'Groups of five fit: nine of the twenty groups are shaded, so 9/20.']},
    {sel:'#mk-guided .hb-cuts',i:0,rungs:['Shade sixty-five squares: six full columns and five more.',
      'Groups of ten slice the shaded part, because five squares are left over.',
      'Groups of five fit: thirteen of the twenty groups, so 13/20.']},
    {sel:'#mk-reads .cw-round',i:0,inside:false,rungs:['Length 1: ninety-five squares. Only groups of five keep whole groups shaded.',
      'Nineteen of the twenty groups: 19/20.',
      'Length 2: one whole rod, and two full columns left over. Two of the ten columns is 1/5, so the measure is 1 and 1/5 rods.']},
    {sel:'#mk-fix .hb-claim',i:0,inside:false,rungs:['Thirty squares is three whole columns.',
      'A column is ten squares, so cut into ten groups, not a hundred.',
      'Three of the ten groups are shaded: 3/10.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['Fifty-five squares out of a hundred: 55/100.',
      'Both 55 and 100 split into fives.',
      '55 ÷ 5 is 11 and 100 ÷ 5 is 20, so the simplest form is 11/20.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['Two whole rods are full, and two columns of the next.',
      'Two of the ten columns is 2/10, and in bigger groups that is 1/5.',
      'The whole measure is 2 and 1/5 rods.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','cut','groups','shaded','board','lines','bigger','five','fives','same','squares']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','biggest','fit','change','simplest']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['atlas','felix','hazel','cora','45/100','9/20','fives','divide','groups','cut','halves']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'what he left undone',words:['30/100','not simplest','bigger','groups','stopped','columns','finished','hundredths']},
                                 {label:'the finished fraction',words:['3/10','ten','columns','three','simplest','tenths']}]},
    'journal-big':{min:12,chips:[{label:'a decimal is already a fraction',words:['tenths','hundredths','over','100','10','places','fraction']},
                                 {label:'cut into bigger groups',words:['cut','groups','biggest','simplest','same','shaded','divide','five']},
                                 {label:'an example of your own',words:['/','=','0.','rod','fraction']}]},
    'journal-prove':{min:12,chips:[{label:'what you shaded',words:['90','ninety','nine','columns','squares','0.90']},
                                   {label:'the cut you used',words:['columns','ten','groups','cut','9/10','tenths']},
                                   {label:'what it shows',words:['same','equal','both','names','amount','no different','wood']}]}},
  bigIdea:'Every decimal is already a fraction: one place after the dot is tenths and two places is hundredths, so 0.45 is 45 over 100. To tell it in simplest form, cut the board into the biggest equal groups that still have whole groups shaded, then count the shaded groups and the groups in the whole board. Groups of five turn 45 over 100 into 9 over 20. Nothing changes but the size of the groups: the same squares stay shaded. Past one whole, write the whole units and then the fraction, like 1 and 1 fifth rods.',
  words:[{w:'simplest form',d:'a fraction written with the biggest equal groups, so it cannot be grouped any bigger'},
         {w:'numerator',d:'the top number: how many groups are shaded'},
         {w:'denominator',d:'the bottom number: how many equal groups are in the whole'}],
  intendedWrong:['Batten: 30/100 of a rod'],
  models:{mental:bind(modelMental),think:bind(modelThink),guided:bind(modelGuided),reads:bind(modelReads),
          fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/12-03 — edit there, not here */
window.PQ_VIDEO={"lesson": "12.03", "grade": 4, "prefix": "g4math-12-03", "manifestKey": "g4math-12-03", "title": "Hundredths, Part 1", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: cut a tenth into ten, read hundredths off the board (produced: Claire + Stevin)", "title": "Hundredths: One Tenth, Cut Into Ten", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Cut again", "tag": "100 PARTS", "title": "A tenth cut into ten", "col": "#1A6B8E", "body": "One column of ten becomes ten rows of ten."}, {"label": "Two places", "tag": "0.43", "title": "Tenths, then hundredths", "col": "#2a6f87", "body": "The second place after the dot counts hundredths."}], "script": "[Stevin] Goedemorgen. Some things are too small for tenths. The water slipping under my gate is one of them. So I cut again. Watch what one tenth becomes.\n\n[ON SCREEN: Cut again]\nHere is one whole rod, cut into ten equal columns. Each column is one tenth, just as it was on the water gauge.\n\nNow cut one column into ten equal squares. Ten of these squares fill one column. Ten of them make one tenth.\n\nCut every column the same way, and the whole rod holds one hundred equal squares. Each small square is one hundredth of the rod.\n\n[ON SCREEN: Two places]\nNow a wet mark on the gate. Watch the shading. Four whole columns fill, and three more squares.\n\nCount every square: four columns is forty squares, and three more makes forty-three. Forty-three out of one hundred. We write that as a fraction: forty-three over one hundred.\n\nAs a decimal, hundredths need two places after the dot. The first place is tenths. The second place is hundredths. Four tenths and three hundredths is zero point four three.\n\nWatch out for a mark with no full column. Eight single squares is eight hundredths. There are no tenths at all, so a zero holds the tenths place: zero point zero eight. Not zero point eight, which would be eight whole columns.\n\nSo, to read a board of a hundred: count the full columns for the tenths, count the squares left over for the hundredths, and write them in those two places after the dot.\n\n[Stevin] Ten hundredths fill one column, and one column is one tenth. Your turn first: a gap covers fifty-two of the hundred squares. Shade it and write it down."}}};
/* Lesson 4.12.03 · Hundredths, Part 1 · the classical-guide layer (Simon Stevin, Leiden water-works, ~1585)
   One tenth cut into ten again: the hundredth. Write hundredths over a hundred and as a decimal with two places;
   ten hundredths fill one column, and one column is one tenth. Centerpiece: OAOKit.hundredthsBoard — the 12.01 rod
   stacked ten deep, so a tenth is the same width here as on the gauge.
   The IP wins: Kai's 7 squares -> 0.07 and the 3/10 = 0.3 = 0.30 pair are the IP's, never solved here. */
var CW_DATA = {
  key:'g4-4-12-03', room:'leiden',
  place:{t1:'LEIDEN · ~1585'},
  windows:{
    /* Warm-Up opener: the sluice gate leaks; the gap is smaller than a tenth, so each tenth is cut into ten. */
    gate:{title:'The Gap in the Gate', sub:'Smaller than one tenth', play:'Down to the sluice gate',
      alt:'The sluice gate at the water-works, closed against the canal. A thin line of water slips through a gap along the bottom sill. Stevin kneels with a marked board; Joost holds a lantern.',
      people:['sim'],
      objects:[{id:'board',kind:'board',x:120,y:62,w:50,h:50,cell:5,shaded:26,name:'the hundred-square board'},
               {id:'sill',kind:'stack',x:40,y:120,w:60,h:12,name:'the gate sill'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'board',label:'The hundred-square board',x:112,y:54,w:66,h:66,zoom:1.6,
         card:'<b class="h">The hundred-square board</b>One whole rod, cut into ten columns, and every column cut into ten again. One hundred equal squares.',
         lines:['One rod, cut into ten columns, and every column cut into ten again.']},
        {id:'sill',label:'The gate sill',x:34,y:112,w:72,h:26,zoom:1.5,
         card:'<b class="h">The gate sill</b>The gap runs along the bottom. It is far too thin to measure in tenths of a rod.',
         lines:['The gap along the sill is far too thin to measure in tenths.']}],
      script:[
        {w:'sim',t:'Goedemorgen. The gate is shut, and still the canal is losing water. Look along the bottom.'},
        {explore:{need:2}},
        {narr:'A thin bright line of water runs the length of the sill. Joost crouches with the lantern.'},
        {enter:'joost'},
        {w:'joost',t:'It is far thinner than one tenth of a rod, Master. Our tenths are too big to measure it.'},
        {card:'<b class="h">The board</b><span class="hand">Each tenth is cut into TEN again.<br>One whole rod = one hundred equal squares.</span>'},
        {focus:['board']},{tags:['board:name']},
        {w:'sim',t:'Then we cut again. Each tenth into ten. One hundred equal squares in one rod.'},
        {w:'joost',t:'A hundred! What do we call one of those tiny squares?'},
        {w:'sim',t:'A hundredth. One part of a hundred equal parts. The gap covers twenty-six of them.',wonder:'If one column of the board is one tenth, how many hundredths make one tenth?'},
        {prompt:'The gap covers 26 of the hundred squares. Is that more or less than one tenth of a rod?',save:'predict',choice:[
          {id:'more',say:'More than one tenth.',then:[{w:'sim',t:'Maybe. Watch how many whole columns the shading fills.'}]},
          {id:'less',say:'Less than one tenth.',then:[{w:'sim',t:'Maybe. One tenth is a whole column of the board.'}]},
          {id:'same',say:'Exactly one tenth.',then:[{w:'sim',t:'Maybe. A column holds ten squares. Is that twenty-six?'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'sim',t:'Good. Shade it first, then you will see.'}]}]},
        {w:'sim',t:'Shade the gap on the board, and let us read it.'}],
      end:{task:'Shade the gap: <b>26 of the hundred squares</b>. Then write it as a fraction over a hundred and as a decimal.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the board ↓'}}},

    /* Lesson, before Find and Fix: Joost wrote four shaded squares as 0.4. */
    note:{title:'Joost\'s Gate Book', sub:'Four tenths of a rod?', play:'Back to the gate',
      alt:'Joost holds the gate book open beside the hundred-square board, four single squares shaded on it. Stevin looks over his shoulder.',
      people:['sim','joost'],
      objects:[{id:'board',kind:'board',x:120,y:62,w:50,h:50,cell:5,shaded:4,name:'the hundred-square board'},
               {id:'bookpg',kind:'note',x:200,y:66,w:26,h:20,name:'the gate book'}],
      script:[
        {w:'joost',t:'The hairline gap at the hinge. Four squares. I wrote nought point four of a rod.'},
        {card:'<b class="h">Joost\'s gate book</b><span class="hand">Hinge gap: 0.4 of a rod<br>— Joost</span>'},
        {focus:['board']},{tags:['board:name']},
        {w:'sim',t:'Shade nought point four on the board for me. How much of it would be covered?'},
        {w:'joost',t:'Four tenths… that would be four whole columns. Nearly half the board!'},
        {w:'sim',t:'And your gap is four single squares. Four hundredths, not four tenths.',wonder:'How many times bigger is four tenths than four hundredths?'},
        {w:'sim',t:'Let us set the gate book right.'}],
      end:{task:'Find Joost\'s mistake, then write the real width: the squares over a hundred, and the decimal.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to the gate book ↓'}}},

    /* Show What You Know, at the end: the gate book is written in hundredths; ten hundredths fill one tenth. */
    wrap:{title:'The Gate Book Is Written', sub:'Ten hundredths fill one tenth', play:'Back to the gate',
      alt:'Stevin and Joost at the sluice gate in the late light, the gate book filled in, the hundred-square board propped against the sill.',
      people:['sim','joost'],
      objects:[{id:'board',kind:'board',x:120,y:62,w:50,h:50,cell:5,shaded:20,name:'the hundred-square board'}],
      script:[
        {w:'joost',t:'Every gap in the book, written in hundredths. Even the hairline one.'},
        {w:'sim',t:'And the board never changed. Only how finely we cut it.'},
        {w:'joost',t:'Here is one I still puzzle over. Two whole columns. Is that nought point two, or nought point two nought?'},
        {card:'<b class="h">One amount, two ways</b><span class="hand">2 columns = 20 hundredths<br>0.20 &nbsp;=&nbsp; 0.2</span>'},
        {w:'sim',t:'Both. Ten hundredths fill one column, and one column is one tenth. Two columns is twenty hundredths, and that is two tenths.'},
        {w:'sim',t:'The same amount of water, counted in smaller pieces. Goed gedaan.'}],
      end:{lead:'📜 Hundredths, read',task:'You cut a tenth into ten and wrote hundredths two ways. Next, every digit gets its own value.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'sim',name:'Simon Stevin',role:'Engineer and writer',ride:'gauge',
    hello:'Goedemorgen! Down at the gate today. I am up here if you need me.',
    top:'Goedemorgen!',bottom:'Goed gedaan! Well done!',
    decor:[{at:0.45,kind:'rod',say:'My brass rod, notched into ten. Today we cut each notch into ten again, and the squares are too small to notch at all.'}],
    tabs:{
      warmup:{say:'Warm up first. Today one tenth is cut into ten smaller parts.',
        ask:[{q:'Why cut a tenth again?',a:'Because some things are far smaller than a tenth. The gap in the gate is one of them.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Count the full columns first, then the single squares.',
        ask:[{q:'How many places does a hundredth need?',a:'Two after the dot. The first place is tenths, the second is hundredths.'}]}},
    spots:[
      {sel:'.fluency-box',say:'The fours, to warm up. Quick facts before we measure the gap.',
        ask:[{q:'Why the fours?',a:'Just a quick warm-up for your facts. The hundredths come right after.'}]},
      {sel:'#mk-mental',say:'A hundred squares fill the whole board. How many more do you need?',
        ask:[{q:'How do I make 100?',a:'Count on from the number you have to the next ten, then on to a hundred.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s gate jobs. Each one reads a board of a hundred squares.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Shade the gap, then count what you shaded: full columns first, then single squares.',
        ask:[{q:'How do I shade it?',a:'Tap a square, or hold and drag across them. Tapping a square fills everything up to it.'},
             {q:'Why do some squares turn darker?',a:'Because that column is full. Ten hundredths make one tenth, so a full column is a whole tenth.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways to read the board. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Your turn. A wider gap further along the sill.',
        ask:[{q:'What do I count first?',a:'The full columns. Each one is ten squares, so counting them first is quicker.'}]},
      {sel:'#mk-key',say:'These are my rules for hundredths.',
        ask:[{q:'Which place is hundredths?',a:'The second place after the dot. The first place is tenths.'}]},
      {sel:'#mk-worked',say:'Read this one slowly. The same board is read two ways.',
        ask:[{q:'Why is 61 squares 0.61?',a:'Six full columns is six tenths and one square is one hundredth: six in the tenths place, one in the hundredths place.'}]},
      {sel:'#mk-reads',say:'Two more wet marks on the gate. One is tiny.',
        ask:[{q:'What if there is no full column?',a:'Then there are no tenths, and a zero holds the tenths place: nine squares is 0.09.'}]},
      {sel:'#mk-fix',say:'Joost read single squares as whole columns. Can you find it?',
        ask:[{q:'What did he do wrong?',a:'He wrote four squares as four tenths. Four tenths would be four whole columns, ten times as much.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'One whole cut into a hundred; count the squares, write them over a hundred and with two places after the dot.'}]},
      {sel:'#mk-prove',say:'Prove it! Is 0.20 really the same as 0.2?',
        ask:[{q:'What makes a good proof?',a:'Shade two columns and count them two ways: twenty hundredths, and two tenths. One board, one amount.'}]}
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
    f.querySelector('.ag-fb').textContent='✗';msg.className='ok-msg hint';msg.textContent=m?m.text:(hint||'Not yet. Count the full columns, then the single squares.');};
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

/* a small static board, the twin of the tool (one tenth = one column, same colours) */
var NAVY='#0E2A4A',BLUE='#1A6B8E',SKY='#55C8E8';
function board(h,alt){var cell=14,pad=6,side=cell*10,g='',c,r;
  g+='<rect x="'+pad+'" y="'+pad+'" width="'+side+'" height="'+side+'" fill="#fff" stroke="'+NAVY+'" stroke-width="2"/>';
  for(c=0;c<10;c++){var full=h>=(c+1)*10;
    for(r=0;r<10;r++){if(c*10+r<h)g+='<rect x="'+(pad+c*cell)+'" y="'+(pad+r*cell)+'" width="'+cell+'" height="'+cell+'" fill="'+(full?BLUE:SKY)+'"/>';}}
  for(var k=0;k<=10;k++){g+='<line x1="'+(pad+k*cell)+'" y1="'+pad+'" x2="'+(pad+k*cell)+'" y2="'+(pad+side)+'" stroke="#9fb9c8" stroke-width="1"/>';
    g+='<line x1="'+pad+'" y1="'+(pad+k*cell)+'" x2="'+(pad+side)+'" y2="'+(pad+k*cell)+'" stroke="#9fb9c8" stroke-width="1"/>';}
  return '<svg viewBox="0 0 '+(side+pad*2)+' '+(side+pad*2)+'" class="mk-svg" role="img" aria-label="'+(alt||('A hundred-square board, '+h+' squares shaded'))+'">'+g+'</svg>';}

/* Warm-Up · Mental Math: make 100 (a known skill), the complement a full board needs */
function modelMental(m){
  OAOKit.mentalMath(m,{key:'g4-4-12-03-mm',name:'Make 100',
    how:'The whole board is one hundred squares. Count on from the squares you have to the next ten, then on to a hundred.',
    example:{q:'62 + ? = 100',steps:['62 and 8 make 70.','70 and 30 make 100.','8 and 30 is 38, so 62 + 38 = 100.']},
    problems:[{q:'40 + ? = 100',a:60,hint:'40 and 60 make 100.'},
              {q:'70 + ? = 100',a:30,hint:'70 and 30 make 100.'},
              {q:'25 + ? = 100',a:75,hint:'25 and 75 make 100.'}]});
}
/* Warm-Up · Think: shade the gap, 26 of the hundred squares (0.26) */
function modelThink(m){
  HB(m,{key:'g4-4-12-03-think',mode:'shade',level:0.26,unit:'rod',unitLabel:'of a rod',
    todo:'<b>The gap in the gate.</b> Shade <b>26 of the hundred squares</b>. Tap a square or drag across them. Then write the fraction and the decimal.',
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-12-03-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={more:'Before you shaded it, you thought the gap was MORE than one tenth. You were right!',
            less:'Before you shaded it, you thought the gap was LESS than one tenth.',
            same:'Before you shaded it, you thought the gap was EXACTLY one tenth.',
            unsure:'Before you shaded it, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 One gap, two ways</div>'
    +'<div style="text-align:center">'+board(26,'A hundred-square board with twenty-six squares shaded')+'</div>'
    +'<p style="text-align:center;font-weight:800;">26 of the hundred squares: <b>26/100 = 0.26</b> of a rod. Two full columns and six squares more.</p>'
    +'<p class="cw-same-q"><b>Think:</b> Two columns went dark as you shaded. What does one dark column stand for?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-12-03-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Simon Stevin:</b> '+PRED[pr.id]+' One tenth is one whole column, ten squares. The gap filled two columns and six squares more. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'sim',true);}
  (function wait(){if(done('g4-4-12-03-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: shade a wider gap, 52 of the hundred squares (0.52) */
function modelGuided(m){
  HB(m,{key:'g4-4-12-03-guided',mode:'shade',level:0.52,unit:'rod',unitLabel:'of a rod',
    todo:'<b>Your turn.</b> The gap further along the sill covers <b>52 of the hundred squares</b>. Shade it, then write the fraction over a hundred and the decimal.'});
}
/* Lesson · Job 2: read two boards — a tiny mark (0.09) then a wider one (0.35) */
function modelReads(m){
  var a=sub(m),b=sub(m);
  head(a,'Mark 1 · A tiny wet mark');
  head(b,'Mark 2 · Columns and squares');
  b.hidden=!done('g4-4-12-03-reads-a');var made=false;
  function both(){if(done('g4-4-12-03-reads-a')&&done('g4-4-12-03-reads-b'))setJob('j2',m);}
  function mkB(){if(made)return;made=true;b.hidden=false;
    HB(b,{key:'g4-4-12-03-reads-b',mode:'read',level:0.35,unit:'rod',unitLabel:'of a rod',
      todo:'This mark fills whole columns and some squares more. Write the squares over a hundred, and the decimal.',onDone:both});}
  HB(a,{key:'g4-4-12-03-reads-a',mode:'read',level:0.09,unit:'rod',unitLabel:'of a rod',
    todo:'This mark does not fill even one column. Write the squares over a hundred, and the decimal. Watch the tenths place.',
    onDone:function(){mkB();both();}});
  if(done('g4-4-12-03-reads-a'))mkB();
  both();
}
/* Lesson · Job 3: Joost wrote four shaded squares as 0.4. Fix the gate book: 0.04. */
function modelFix(m){
  HB(m,{key:'g4-4-12-03-fix',mode:'read',level:0.04,unit:'rod',unitLabel:'of a rod',claim:'Joost\'s gate book reads: "Hinge gap = 0.4 of a rod."',
    todo:'The hinge gap covers <b>four single squares</b>. Write the squares over a hundred, and the real decimal.',
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: two full columns are 20 hundredths and 2 tenths (0.20 = 0.2) */
function modelProve(m){
  HB(m,{key:'g4-4-12-03-prove',mode:'shade',level:0.20,unit:'rod',unitLabel:'of a rod',exactDecimal:true,
    todo:'Shade <b>two whole columns</b>. Then write the squares over a hundred, and the decimal with <b>two places</b>.'});
}
/* Show What You Know · the optional bonus: the value of each digit in 0.35 */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): what does 0.35 mean?</div>'
    +'<p>A wet mark reads <b>0.35</b> of a rod. Let\'s be sure what each digit counts.</p>'
    +'<div style="text-align:center">'+board(35,'A hundred-square board with thirty-five squares shaded')+'</div>';
  var g=sub(wrap);
  asks(g,'g4-4-12-03-bonus',[
    {q:'How many full columns are shaded?',a:3,u:'tenths',m:[{v:35,text:'That is every shaded square. A column holds ten of them.'}],hint:'Count the darker columns.'},
    {q:'How many single squares are left over?',a:5,u:'hundredths',m:[{v:30,text:'Those are the ones inside the full columns. Count only the leftovers.'}],hint:'After the full columns, how many squares remain?'},
    {q:'How many hundredths is that altogether?',a:35,u:'/ 100',m:[{v:8,text:'Three columns are not three squares. Each column is ten squares.'}],hint:'Three columns is thirty squares, and five more.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.12.03', key:'g4-4-12-03', title:'Hundredths, Part 1', unit:12, level:'The Gap in the Gate', standard:'MA.4.FR.1.1', boss:null,
  problem:{title:'Cut a Tenth Into Ten',text:'Each job reads a board of one hundred equal squares. Simon Stevin writes every gap in the gate as a fraction over a hundred and as a decimal. Each job below uses today\'s math.',jobWord:'Gate job',jobsTitle:'Gate jobs'},
  jobs:[
    {id:'j1',t:'Shade and read the gap',w:'Warm-Up · The Gap in the Gate',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Read two wet marks',w:'Lesson · Read the Gate Boards',go:'#mk-reads',tab:'learn',coins:0},
    {id:'j3',t:'Fix Joost\'s gate book',w:'Lesson · Joost\'s Gate Book',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .hb-count',i:0,rungs:['Tap a square to fill everything up to it, or drag across the board.',
      'Stop when 26 squares are shaded: two full columns and six more.',
      'Twenty-six of a hundred is 26/100, and as a decimal 0.26.']},
    {sel:'#mk-guided .hb-count',i:0,rungs:['Fill five whole columns first. That is fifty squares.',
      'Then two more squares in the next column.',
      'Fifty-two of a hundred is 52/100, and as a decimal 0.52.']},
    {sel:'#mk-reads .cw-round',i:0,inside:false,rungs:['Mark 1: there is no full column, so there are no tenths.',
      'Nine squares is nine hundredths. A zero holds the tenths place: 0.09.',
      'Mark 2: three full columns and five squares is 35/100, or 0.35.']},
    {sel:'#mk-fix .hb-claim',i:0,inside:false,rungs:['Picture 0.4 on this board: four whole columns, forty squares.',
      'Joost has four single squares, not four columns.',
      'Four squares is four hundredths: 4/100, written 0.04.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['Count the full columns: two of them, twenty squares.',
      'Then the squares left over: eight.',
      'Twenty-eight of a hundred is 28/100, written 0.28.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['There is no full column here, so there are no tenths.',
      'Six squares is six hundredths.',
      'Keep a zero in the tenths place: 0.06.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','board','squares','hundred','columns','ten','cut','small','gap','tiny','100']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','write','smaller','again','place']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['atlas','felix','hazel','cora','squares','columns','hundredths','tenths','0.26','26','decimal','count']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['0.4','tenths','columns','four','squares','wrong','too big','ten times','read']},
                                 {label:'the fix',words:['0.04','hundredths','4/100','two places','zero','tenths place','real']}]},
    'journal-big':{min:12,chips:[{label:'one whole cut into a hundred',words:['hundred','squares','cut','tenth','ten','whole','100']},
                                 {label:'write it two ways',words:['fraction','over a hundred','/100','decimal','two places','hundredths place','0.']},
                                 {label:'an example of your own',words:['0.','/100','squares','=','hundredths']}]},
    'journal-prove':{min:12,chips:[{label:'what you shaded',words:['two','columns','20','twenty','squares','20/100']},
                                   {label:'the two forms',words:['0.20','0.2','two tenths','twenty hundredths','decimal']},
                                   {label:'what it shows',words:['same','equal','both','amount','no bigger','more digits','not bigger']}]}},
  bigIdea:'A hundredth is one part of a whole that has been cut into one hundred equal parts, which is what happens when each tenth is cut into ten again. To read a board, count the small squares that are shaded and write them over a hundred; then write the same amount as a decimal with two places after the dot, because the second place is the hundredths place. Twenty-six squares is 26/100, which is 0.26. Ten hundredths fill one whole column, and one column is one tenth, so two full columns is 0.20, the same amount as 0.2.',
  words:[{w:'hundredth',d:'one part of a whole that is cut into one hundred equal parts'},
         {w:'hundredths place',d:'the second place after the decimal point; it counts the hundredths'},
         {w:'tenths place',d:'the first place after the decimal point; one tenth is a whole column of the board'}],
  intendedWrong:['Hinge gap: 0.4 of a rod'],
  models:{mental:bind(modelMental),think:bind(modelThink),guided:bind(modelGuided),reads:bind(modelReads),
          fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

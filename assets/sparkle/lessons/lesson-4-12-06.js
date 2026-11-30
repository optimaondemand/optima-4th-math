/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/12-06 — edit there, not here */
window.PQ_VIDEO={"lesson": "12.06", "grade": 4, "prefix": "g4math-12-06", "manifestKey": "g4math-12-06", "title": "Expressing Fractions as Decimals", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: a fraction cut on the board, then read as a decimal (produced: Claire + Stevin)", "title": "From a Fraction to a Decimal", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Cut and shade", "tag": "4/5", "title": "Five groups, four shaded", "col": "#1A6B8E", "body": "Then count the columns."}, {"label": "Rename it", "tag": "9/20", "title": "Twenty fives make a hundred", "col": "#2a6f87", "body": "The same part, written over a hundred."}], "script": "[Stevin] Goedemorgen. The carpenters write me fractions and my ledger keeps tenths. Neither of us will change our habits, so the board must do the work.\n\n[ON SCREEN: Cut and shade]\nHere is four fifths of a rod. The bottom number says five, so cut the whole board into five equal groups.\n\nWatch the cut lines. Five groups, and each group is twenty squares.\n\nNow shade the top number of groups: four of them. Watch the shading. Twenty, forty, sixty, eighty squares.\n\nEighty squares out of a hundred. And look what else happened: eight whole columns went dark. A whole column is one tenth, so this is eight tenths. Zero point eight.\n\nFour fifths and zero point eight shade exactly the same part of the board.\n\n[ON SCREEN: Rename it]\nHere is a harder one: nine twentieths. Cut into twenty groups, five squares each. Shade nine groups: forty-five squares.\n\nFour whole columns and five single squares. Four tenths and five hundredths. Zero point four five.\n\nThere is a second way to see it. Twenty fives make one hundred. So multiply the top and the bottom by five: nine twentieths becomes forty-five hundredths. Zero point four five again.\n\nWatch out for this mistake. Nine twentieths is not zero point nine. The nine counts twentieths, and a twentieth is a far smaller piece than a tenth. Cut the board and you can see it.\n\n[Stevin] Cut into the bottom number, shade the top number, then count the columns and squares. Your turn first: seven twentieths. Cut it and write it for the ledger."}}};
/* Lesson 4.12.06 · Expressing Fractions as Decimals · the classical-guide layer (Simon Stevin, Leiden ~1585)
   The guild's fractions go into Stevin's decimal ledger. Centerpiece: OAOKit.hundredthsBoard in frac mode — the
   student cuts the whole into the fraction's own groups, shades the numerator's groups, then reads the same shaded
   part in columns (tenths) and squares (hundredths).
   The IP wins: 3/10 · 47/100 · 9/100 · 8/10 · 1/2 · 3/4 · 1/5 · 2/5 · 1 1/4 · 2 1/2 · 3 7/10 · 4 9/100 · 1/4 = 0.25. */
var CW_DATA = {
  key:'g4-4-12-06', room:'leiden',
  place:{t1:'LEIDEN · ~1585'},
  windows:{
    /* Warm-Up opener: the guild's slips arrive, written in fifths, and the ledger keeps tenths. */
    guild:{title:'The Guild Writes Back', sub:'Fifths for a ledger of tenths', play:'Open the guild\'s slips',
      alt:'The counting room at the water-works: the ledger open on the table, a bundle of the carpenters\' paper slips beside it, and the hundred-square board propped against the inkstand.',
      people:['sim'],
      objects:[{id:'board',kind:'board',x:118,y:58,w:50,h:50,cell:5,shaded:60,name:'the hundred-square board'},
               {id:'slips',kind:'note',x:198,y:66,w:30,h:24,name:'the guild\'s slips'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'slips',label:'The guild\'s slips',x:192,y:58,w:44,h:40,zoom:1.7,
         card:'<b class="h">The guild\'s slips</b>Every length written as a fraction. The first one reads three fifths of a rod.',
         lines:['Every slip is a fraction. The first reads three fifths of a rod.']},
        {id:'board',label:'The hundred-square board',x:110,y:50,w:66,h:66,zoom:1.6,
         card:'<b class="h">The hundred-square board</b>One whole rod. It can be cut into fifths, or tenths, or hundredths: the whole stays the same size.',
         lines:['One whole rod. It can be cut into fifths, tenths or hundredths.']}],
      script:[
        {w:'sim',t:'Goedemorgen. The carpenters have answered, and every slip is in their own fractions.'},
        {explore:{need:2}},
        {narr:'Joost spreads the slips across the table and reaches for the pen.'},
        {enter:'joost'},
        {w:'joost',t:'Three fifths of a rod, this one says. The ledger has no column for fifths, Master.'},
        {card:'<b class="h">The first slip</b><span class="hand">Beam: 3/5 of a rod<br>— the guild of carpenters</span>'},
        {focus:['board']},{tags:['board:name']},
        {w:'sim',t:'Then cut the board into five equal groups, and shade three of them. The wood will tell us the decimal.'},
        {w:'joost',t:'Three fifths… so I write nought point three?'},
        {w:'sim',t:'Careful. The three counts fifths, and a fifth is not a tenth. Shade it and count the columns.',wonder:'If a fifth of the board is twenty squares, how many squares are three fifths?'},
        {prompt:'Three fifths of a rod. Do you think the decimal will be more or less than nought point three?',save:'predict',choice:[
          {id:'more',say:'More than 0.3.',then:[{w:'sim',t:'Let us shade it and count the columns.'}]},
          {id:'same',say:'Exactly 0.3.',then:[{w:'sim',t:'Hm. Is a fifth the same size as a tenth?'}]},
          {id:'less',say:'Less than 0.3.',then:[{w:'sim',t:'Shade three of the five groups and see how much of the board fills.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'sim',t:'Good. The board will show you.'}]}]},
        {w:'sim',t:'Cut, shade, and read it for the ledger.'}],
      end:{task:'Cut the board into <b>fifths</b>, shade <b>three</b> of them, and write the same amount as a decimal.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the board ↓'}}},

    /* Lesson, before Find and Fix: Joost copied 7/20 into the ledger as 0.7. */
    copy:{title:'Joost\'s Ledger Copy', sub:'Seven twentieths, written 0.7', play:'Back to the counting room',
      alt:'The ledger page under the lamp with a fresh line written in it, the guild slip beside it, and the board showing seven small groups shaded.',
      people:['sim','joost'],
      objects:[{id:'board',kind:'board',x:118,y:58,w:50,h:50,cell:5,shaded:35,name:'the hundred-square board'},
               {id:'ledger',kind:'note',x:198,y:70,w:30,h:22,name:'the ledger'}],
      script:[
        {w:'joost',t:'This slip reads seven twentieths. I copied it straight across: nought point seven.'},
        {card:'<b class="h">Joost\'s ledger line</b><span class="hand">Rail: 0.7 of a rod<br>from slip: 7/20</span>'},
        {focus:['board']},{tags:['board:name']},
        {w:'sim',t:'Shade nought point seven on the board. How much of it goes dark?'},
        {w:'joost',t:'Seven whole columns. Most of the board. But the slip only shaded a third of it…'},
        {w:'sim',t:'Because a twentieth is far smaller than a tenth. The seven counts the smaller pieces.',wonder:'If twenty groups fit in the whole, how many squares is one group?'},
        {w:'sim',t:'Cut it properly and write what the board says.'}],
      end:{task:'Find Joost\'s mistake, then write the real decimal for seven twentieths.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to the ledger ↓'}}},

    /* Show What You Know, at the end: both trades can read the same book. */
    wrap:{title:'Both Books Agree', sub:'Fractions one way, decimals the other', play:'Back to the counting room',
      alt:'Evening in the counting room: the ledger closed over the guild slips, the hundred-square board set aside, the lamp low.',
      people:['sim','joost'],
      objects:[{id:'board',kind:'board',x:118,y:58,w:50,h:50,cell:5,shaded:80,name:'the hundred-square board'}],
      script:[
        {w:'joost',t:'Every slip copied. The guild keeps its fractions and we keep our decimals, and no beam changed length.'},
        {w:'sim',t:'No beam could. We only counted the same wood in different groups.'},
        {w:'joost',t:'Four fifths still looks nothing like nought point eight to me.'},
        {card:'<b class="h">One length, two books</b><span class="hand">4/5 = 8/10 = 0.8<br>eight of the ten columns</span>'},
        {w:'sim',t:'Cut the board in five and shade four, and eight whole columns go dark. Eight tenths. Nought point eight.'},
        {w:'sim',t:'Tomorrow we must say which of two depths is the greater. Goed gedaan.'}],
      end:{lead:'📜 Fractions written as decimals',task:'You wrote the guild\'s fractions as decimals. Next you compare two decimals and say which is greater.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'sim',name:'Simon Stevin',role:'Engineer and writer',ride:'gauge',
    hello:'Goedemorgen! In the counting room today. I am up here if you need me.',
    top:'Goedemorgen!',bottom:'Goed gedaan! Well done!',
    decor:[{at:0.45,kind:'rod',say:'My brass rod, in ten notches. The guild\'s rule is cut in fifths. The same rod, counted two ways.'}],
    tabs:{
      warmup:{say:'Warm up first. Today a fraction has to go into a ledger of tenths.',
        ask:[{q:'Why not keep the fraction?',a:'Because every line in the ledger is added and compared. In tens that is easy work.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Cut into the bottom number, shade the top number.',
        ask:[{q:'Then what?',a:'Read the board: whole columns are tenths, single squares are hundredths.'}]}},
    spots:[
      {sel:'.fluency-box',say:'The eights, to warm up. Quick facts before the ledger.',
        ask:[{q:'Why the eights?',a:'Just a quick warm-up for your facts. The copying comes right after.'}]},
      {sel:'#mk-mental',say:'What do you multiply by to reach ten or a hundred? That number renames a fraction.',
        ask:[{q:'How does that help?',a:'Five twos make ten, so fifths can be written as tenths. Twenty fives make a hundred, so twentieths can be hundredths.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s ledger jobs. Each one turns a fraction into a decimal.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Cut into as many groups as the bottom number says, then shade the top number of groups.',
        ask:[{q:'Which number do I cut by?',a:'The bottom one. Three fifths means five groups on the board.'},
             {q:'How do I read the decimal?',a:'Count the whole columns for tenths, then any single squares for hundredths.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways to copy the slip. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Your turn. This slip is written in twentieths.',
        ask:[{q:'How big is one twentieth?',a:'Five squares, because twenty groups of five fill the hundred.'}]},
      {sel:'#mk-key',say:'These are my rules for writing a fraction as a decimal.',
        ask:[{q:'What does renaming mean?',a:'Writing the same fraction with ten or a hundred underneath, so it can be read as a decimal.'}]},
      {sel:'#mk-worked',say:'Read this one slowly. The same slip is copied two ways.',
        ask:[{q:'Why multiply by five?',a:'Because twenty fives make a hundred, so the bottom number becomes a hundred.'}]},
      {sel:'#mk-reads',say:'Two more slips. One is tiny; one runs past a whole rod.',
        ask:[{q:'What if no column fills?',a:'Then there are no tenths, and a zero holds the tenths place: six squares is 0.06.'}]},
      {sel:'#mk-fix',say:'Joost copied the top number straight across. Can you find the trouble?',
        ask:[{q:'What did he do wrong?',a:'He read seven twentieths as seven tenths. A twentieth is half the size of a tenth.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Cut the whole into the fraction\'s groups, shade them, then count the columns and squares.'}]},
      {sel:'#mk-prove',say:'Prove it! Is four fifths really nought point eight?',
        ask:[{q:'What makes a good proof?',a:'Cut into five, shade four, and count: eighty squares, eight whole columns, eight tenths.'}]}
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

/* Warm-Up · Mental Math: what do you multiply by to reach ten or a hundred (known facts) */
function modelMental(m){
  OAOKit.mentalMath(m,{key:'g4-4-12-06-mm',name:'Reach ten or a hundred',
    how:'Ask what a number must be multiplied by to reach ten or a hundred. That number renames a fraction with ten or a hundred underneath.',
    example:{q:'10 × ? = 100',steps:['How many tens make a hundred?','10, 20, 30 … ten of them.','10 × 10 = 100.']},
    problems:[{q:'5 × ? = 10',a:2,hint:'Two fives make ten.'},
              {q:'20 × ? = 100',a:5,hint:'Five twenties make a hundred.'},
              {q:'50 × ? = 100',a:2,hint:'Two fifties make a hundred.'}]});
}
/* Warm-Up · Think: cut into fifths, shade three (3/5 = 0.6) */
function modelThink(m){
  HB(m,{key:'g4-4-12-06-think',mode:'frac',level:0.6,frac:{n:3,d:5},unit:'rod',unitLabel:'of a rod',
    todo:'<b>The guild\'s slip.</b> The beam is <b>3/5 of a rod</b>. Cut the board into five equal groups, shade three of them, then write the same amount as a decimal.',
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-12-06-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={more:'Before you shaded it, you thought three fifths would be MORE than 0.3. You were right!',
            same:'Before you shaded it, you thought three fifths would be exactly 0.3.',
            less:'Before you shaded it, you thought three fifths would be LESS than 0.3.',
            unsure:'Before you shaded it, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 One beam, two books</div>'
    +'<div style="text-align:center">'+board(0,60,'A hundred-square board with six full columns shaded')+'</div>'
    +'<p style="text-align:center;font-weight:800;">Three of the five groups is sixty squares: six whole columns. <b>3/5 = 6/10 = 0.6</b> of a rod.</p>'
    +'<p class="cw-same-q"><b>Think:</b> One fifth filled two whole columns. What does that tell you about a fifth and a tenth?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-12-06-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Simon Stevin:</b> '+PRED[pr.id]+' A fifth is twice as big as a tenth, so three fifths is six tenths: 0.6. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'sim',true);}
  (function wait(){if(done('g4-4-12-06-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: 7/20 = 0.35 */
function modelGuided(m){
  HB(m,{key:'g4-4-12-06-guided',mode:'frac',level:0.35,frac:{n:7,d:20},unit:'rod',unitLabel:'of a rod',
    todo:'<b>Your turn.</b> The slip reads <b>7/20 of a rod</b>. Cut the board into twenty equal groups, shade seven of them, and write the decimal.'});
}
/* Lesson · Job 2: 3/50 = 0.06, then 1 and 3/5 = 1.6 */
function modelReads(m){
  var a=sub(m),b=sub(m);
  head(a,'Slip 1 · 3/50 of a rod');
  head(b,'Slip 2 · 1 and 3/5 rods');
  b.hidden=!done('g4-4-12-06-reads-a');var made=false;
  function both(){if(done('g4-4-12-06-reads-a')&&done('g4-4-12-06-reads-b'))setJob('j2',m);}
  function mkB(){if(made)return;made=true;b.hidden=false;
    HB(b,{key:'g4-4-12-06-reads-b',mode:'frac',level:1.6,frac:{n:3,d:5},unit:'rods',
      todo:'This slip reads <b>1 and 3/5 rods</b>. One whole rod stands beside the board. Cut the working board into fifths, shade three groups, and write the whole measure as a decimal.',onDone:both});}
  HB(a,{key:'g4-4-12-06-reads-a',mode:'frac',level:0.06,frac:{n:3,d:50},unit:'rod',unitLabel:'of a rod',
    todo:'This slip reads <b>3/50 of a rod</b>. Cut the board into fifty equal groups, shade three of them, and write the decimal. Watch the tenths place.',
    onDone:function(){mkB();both();}});
  if(done('g4-4-12-06-reads-a'))mkB();
  both();
}
/* Lesson · Job 3: Joost copied 7/20 as 0.7. Fix the ledger: 0.35. */
function modelFix(m){
  HB(m,{key:'g4-4-12-06-fix',mode:'frac',level:0.35,frac:{n:7,d:20},unit:'rod',unitLabel:'of a rod',claim:'Joost\'s ledger line reads: "Rail = 0.7 of a rod", copied from the slip 7/20.',
    todo:'Cut the board into <b>twenty</b> equal groups and shade <b>seven</b> of them. Then write the squares over a hundred, and the real decimal.',
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: 4/5 = 0.8 */
function modelProve(m){
  HB(m,{key:'g4-4-12-06-prove',mode:'frac',level:0.8,frac:{n:4,d:5},unit:'rod',unitLabel:'of a rod',
    todo:'Cut the board into <b>fifths</b> and shade <b>four</b> of them. Then write the squares over a hundred, and the decimal.'});
}
/* Show What You Know · the optional bonus: rename the bottom number, then write the decimal */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): rename the bottom number</div>'
    +'<p>A slip reads <b>9/20 of a rod</b>. Rename it with a hundred underneath, then read the decimal.</p>'
    +'<div style="text-align:center">'+board(0,45,'A hundred-square board with forty-five squares shaded')+'</div>';
  var g=sub(wrap);
  asks(g,'g4-4-12-06-bonus',[
    {q:'20 × ? = 100, so the renaming number is',a:'5',m:[{v:'10',text:'Ten twenties would make two hundred. Count the twenties in a hundred.'}],hint:'How many twenties make a hundred?'},
    {q:'Multiply the top by the same number: 9 × 5 is',a:'45',m:[{v:'14',text:'Multiply, do not add: nine fives.'}],hint:'Nine fives.'},
    {q:'So 9/20 as a decimal is',a:'0.45',u:'of a rod',m:[{v:'0.9',text:'That would be nine whole columns. Count the shaded squares instead.'},{v:'45',text:'Forty-five squares out of a hundred is less than one whole rod.'}],hint:'Forty-five hundredths.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.12.06', key:'g4-4-12-06', title:'Expressing Fractions as Decimals', unit:12, level:'The Guild Writes Back', standard:'MA.4.FR.1.2', boss:null,
  problem:{title:'Write a Fraction as a Decimal',text:'Each job copies a guild slip into the decimal ledger. Simon Stevin cuts the whole into the fraction\'s own groups, shades them, and reads the board in tenths and hundredths. Each job below uses today\'s math.',jobWord:'Ledger job',jobsTitle:'Ledger jobs'},
  jobs:[
    {id:'j1',t:'Copy the first guild slip',w:'Warm-Up · The Guild Writes Back',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Copy two more slips',w:'Lesson · Copy the Guild Slips',go:'#mk-reads',tab:'learn',coins:0},
    {id:'j3',t:'Fix Joost\'s ledger copy',w:'Lesson · Joost\'s Ledger Copy',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .hb-cuts',i:0,rungs:['Cut the board into five equal groups first: the bottom number says five.',
      'Each group is twenty squares. Shade three groups: sixty squares.',
      'Sixty squares is six whole columns, which is six tenths: 0.6.']},
    {sel:'#mk-guided .hb-cuts',i:0,rungs:['Twenty groups, so each group is five squares.',
      'Seven groups of five is thirty-five squares.',
      'Three whole columns and five squares: 0.35.']},
    {sel:'#mk-reads .cw-round',i:0,inside:false,rungs:['Slip 1: fifty groups means two squares in each group.',
      'Three groups is six squares, and no column fills, so 0.06.',
      'Slip 2: three of the five groups is sixty squares, six columns, and one whole rod stands beside it: 1.6.']},
    {sel:'#mk-fix .hb-claim',i:0,inside:false,rungs:['Picture 0.7 on the board: seven whole columns, seventy squares.',
      'Seven twentieths is seven groups of five squares: thirty-five.',
      'Thirty-five squares is three columns and five squares: 0.35.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['Each of the twenty groups is five squares.',
      'Seventeen groups of five is eighty-five squares.',
      'Eight whole columns and five squares: 0.85.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['Four of the five groups is eighty squares.',
      'Eighty squares is eight whole columns: 0.8.',
      'With the two whole rods, the measure is 2.8 rods.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','cut','five','groups','shaded','columns','sixty','board','twenty','bigger']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','decimal','fifth','tenth','same']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['atlas','felix','hazel','cora','cut','count','columns','rename','6/10','0.6','fifths','tenths']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['0.7','seven','tenths','twentieths','copied','straight','bigger','wrong']},
                                 {label:'the fix',words:['0.35','thirty-five','35/100','five squares','three columns','real']}]},
    'journal-big':{min:12,chips:[{label:'cut into the bottom number',words:['cut','groups','bottom','denominator','equal','whole']},
                                 {label:'read it in tenths and hundredths',words:['columns','squares','tenths','hundredths','decimal','read','0.']},
                                 {label:'an example of your own',words:['/','=','0.','rod','fraction','decimal']}]},
    'journal-prove':{min:12,chips:[{label:'what you cut and shaded',words:['five','groups','four','shaded','80','eighty','fifths']},
                                   {label:'what the board reads',words:['columns','eight','tenths','0.8','squares','80/100']},
                                   {label:'what it shows',words:['same','equal','both','names','amount','agree','length']}]}},
  bigIdea:'A fraction and a decimal can name the same shaded part of one whole. To write a fraction as a decimal, cut the whole into the bottom number of equal groups, shade the top number of those groups, then read the same shaded part in columns and squares: whole columns are tenths and single squares are hundredths. Three fifths shades sixty squares, which is six whole columns, so it is 0.6. You can also rename the fraction with ten or a hundred underneath: five twos make ten, so 3 fifths is 6 tenths; twenty fives make a hundred, so 7 twentieths is 35 hundredths, which is 0.35.',
  words:[{w:'rename',d:'to write the same fraction with a different bottom number, like 3 fifths as 6 tenths'},
         {w:'numerator',d:'the top number: how many groups are shaded'},
         {w:'denominator',d:'the bottom number: how many equal groups are in the whole'}],
  intendedWrong:['Rail: 0.7 of a rod'],
  models:{mental:bind(modelMental),think:bind(modelThink),guided:bind(modelGuided),reads:bind(modelReads),
          fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

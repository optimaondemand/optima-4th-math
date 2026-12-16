/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/13-05 — edit there, not here */
window.PQ_VIDEO={"lesson": "13.05", "grade": 4, "prefix": "g4math-13-05", "manifestKey": "g4math-13-05", "title": "Subtracting from 1 and 0.1", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: make change from one dollar on the coin mat (break the dollar, then a dime), then from 0.1 (produced: Claire + Stevin; Q4, AUDIO PENDING)", "title": "Change from One Coin", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Break twice", "tag": "1 − 0.47", "title": "One dollar, broken twice", "col": "#1A6B8E", "body": "10 dimes, then 9 dimes and 10 pennies."}, {"label": "From a dime", "tag": "0.1 − 0.08", "title": "0.1 is 0.10", "col": "#C2415B", "body": "A dime is 10 pennies. Count up to check."}], "script": "[Stevin] Goedemorgen. A merchant is paid with one whole coin and must give change. Every shop does this, every day.\n\n[ON SCREEN: Break twice]\nThe party store sells a gift bag for 0.47 dollars. Mia pays with one dollar. What is her change?\n\nWrite 1 as 1.00. Now there is a tenths place and a hundredths place to work with.\n\nThere are no pennies to pay with. Break the dollar into 10 dimes. Still no pennies, so break one dime into 10 pennies. Now the mat has 9 dimes and 10 pennies. Same dollar, smaller pieces.\n\nPay 7 pennies: 10 take 7 leaves 3. Pay 4 dimes: 9 take 4 leaves 5. The change is 0.53 dollars.\n\nCount up to check: 0.47 and 0.53 make 1.00. The hundredths make 10 and the tenths make 9, just like the mat.\n\nWatch out: don't take each digit from 10. That gives 0.63, and it forgets that one dime was broken.\n\n[ON SCREEN: From a dime]\nFrom 0.1, write 0.10. A dime is 10 pennies. 0.1 take 0.08: 10 pennies take 8 leaves 2. 0.02.\n\n[Stevin] Write the zeros, break, then take away. Your turn: a party hat for 0.18 dollars."}}};
/* Lesson 4.13.05 · Subtracting from 1 and 0.1 · the classical-guide layer (Simon Stevin, Plantijn's print shop, Leiden 1585)
   1 = 1.00 = 9 tenths and 10 hundredths; 0.1 = 0.10. Centerpiece: Party Store make-change (OAOKit.placeTray coin skin,
   take mode) linked to OAOKit.columnForm: paying a dime or a penny is refused until the student breaks the dollar or a dime,
   and each break strikes the column digits. Windows: change from one whole coin, in Stevin's tenths and hundredths.
   Q4 (week 25): scripts only, no voicing until Porter says. The IP wins: see notes.md. */
var CW_DATA = {
  key:'g4-4-13-05', room:'press',
  place:{t1:'LEIDEN · 1585'},
  windows:{
    /* Warm-Up opener: change from one whole coin. */
    coin:{title:'One Whole Coin', sub:'Change from a single coin', play:'Into the print shop',
      alt:'Plantijn\'s print shop. On the counting tray: one whole coin and nothing else. A note says a bookseller owes the shop for a sheet of paper.',
      people:['sim'],
      objects:[{id:'tray',kind:'tray',x:112,y:124,w:108,h:24,cell:3,whole:1,t:0,hd:0,name:'the counting tray'},
               {id:'sheet',kind:'note',x:228,y:100,w:22,h:16,name:'the bill'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'tray',label:'The counting tray',x:106,y:118,w:120,h:34,zoom:1.5,
         card:'<b class="h">One whole coin</b>No tenths. No hundredths. Just one whole.',
         lines:['One whole coin. Nothing smaller.']},
        {id:'sheet',label:'The bill',x:222,y:94,w:34,h:28,zoom:1.6,
         card:'<b class="h">The bill</b>One sheet of paper: 3 tenths and 5 hundredths of a coin.',
         lines:['A bill for three tenths and five hundredths.']}],
      script:[
        {w:'sim',t:'Goedemorgen. A bookseller pays for one sheet of paper with a single whole coin.'},
        {explore:{need:2}},
        {enter:'joost'},
        {w:'joost',t:'The sheet costs three tenths and five hundredths, Master. But the coin is whole. How do I give him change?'},
        {card:'<b class="h">The bill</b><span class="hand">Paid: 1 whole coin<br>Cost: 0.35<br>Change: ?</span>'},
        {focus:['tray']},{tags:['tray:name']},
        {w:'sim',t:'Break the whole into ten tenths. Then break one tenth into ten hundredths.',wonder:'After you break one tenth, how many tenths are left?'},
        {prompt:'Will the change be more than half a coin, or less?',save:'predict',choice:[
          {id:'more',say:'More than half a coin.',then:[{w:'sim',t:'Maybe. Count it out and see.'}]},
          {id:'less',say:'Less than half a coin.',then:[{w:'sim',t:'Maybe. Half a coin is five tenths.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'sim',t:'Good. The tray will show you.'}]}]},
        {w:'sim',t:'Mia has the same problem at the party store, with one dollar.'}],
      end:{task:'Mia pays for a <b>0.35</b> balloon with <b>$1</b>. Break the dollar, pay the store, and find her change.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the party store ↓'}}},

    /* Lesson, before Find and Fix: Joost took each digit from 10. */
    note:{title:'Each Digit from Ten', sub:'One tenth too many', play:'Back to the press',
      alt:'Joost holds a proof. The counting tray shows nine tenths and ten hundredths.',
      people:['sim','joost'],
      objects:[{id:'tray',kind:'tray',x:112,y:122,w:108,h:24,cell:3,whole:0,t:9,hd:10,name:'the counting tray'},
               {id:'sheet',kind:'note',x:228,y:100,w:22,h:16,name:'Joost\'s proof'}],
      script:[
        {w:'joost',t:'One coin, less four tenths and three hundredths. Ten take three is seven, ten take four is six. Change: nought point six seven.'},
        {card:'<b class="h">Joost\'s proof</b><span class="hand">1 − 0.43 = 0.67</span>'},
        {focus:['tray']},{tags:['tray:name']},
        {w:'sim',t:'Count the tray. When one tenth became ten hundredths, how many tenths were left?'},
        {w:'joost',t:'Nine. Not ten.'},
        {w:'sim',t:'So the tenths make nine, and the hundredths make ten.',wonder:'Count up from 0.43 to one whole. What do you get?'}],
      end:{task:'Ana made the same slip with her change. Find what she forgot and write the right change.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to Ana\'s change ↓'}}},

    /* Show What You Know, at the end: 9 tenths and 10 hundredths. */
    wrap:{title:'Nine and Ten', sub:'One whole, broken twice', play:'Back to the press',
      alt:'Stevin and Joost by the press in the evening, the counting tray showing nine tenths and ten hundredths.',
      people:['sim','joost'],
      objects:[{id:'tray',kind:'tray',x:112,y:122,w:108,h:24,cell:3,whole:0,t:9,hd:10,name:'the counting tray'}],
      script:[
        {w:'joost',t:'One whole is ten tenths. Or nine tenths and ten hundredths.'},
        {w:'sim',t:'The same coin. Only the pieces changed.'},
        {card:'<b class="h">One whole</b><span class="hand">1 = 10 tenths<br>1 = 9 tenths + 10 hundredths</span>'},
        {w:'joost',t:'And to check, I count up to one.'},
        {w:'sim',t:'Good. Next, we take away from any amount, not only from one.'}],
      end:{lead:'📜 Change, made',task:'You took amounts away from 1 and 0.1. Next, subtracting any hundredths.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'sim',name:'Simon Stevin',role:'Engineer and writer',ride:'gauge',
    hello:'Goedemorgen! Up here if you need me. Today, change from one coin.',
    top:'Goedemorgen!',bottom:'Goed gedaan! Well done!',
    decor:[{at:0.45,kind:'coinscale',say:'A merchant\'s balance for weighing coins. Merchants checked every coin they were paid.'}],
    tabs:{
      warmup:{say:'Warm up with make 10 and make 100.',
        ask:[{q:'Why make 100?',a:'Because a dollar is 100 pennies. Making 100 is making a dollar.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Write the zeros, then break.',
        ask:[{q:'How do I check?',a:'Count up from what you took away. You should reach 1, or 0.1.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Make 10 and make 100, to warm up.',
        ask:[{q:'What makes 100 with 80?',a:'20. Eight tens and two tens make ten tens.'}]},
      {sel:'#mk-mental',say:'Count up to the next ten, then on to 100.',
        ask:[{q:'Why count up?',a:'It is how a store counts out change.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s party-store jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Break the dollar, then a dime. Then pay.',
        ask:[{q:'Why can\'t I pay a dime?',a:'Mia has no dimes yet. Drag the dollar onto the dimes column to break it into 10 dimes first.'},
             {q:'Why break a dime too?',a:'To pay 5 pennies. A dime breaks into 10 pennies.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Your turn. Break, then pay.',
        ask:[{q:'How many breaks?',a:'Two: the dollar into dimes, then one dime into pennies.'}]},
      {sel:'#mk-key',say:'These are my rules for taking from one.',
        ask:[{q:'Why write 1 as 1.00?',a:'So there is a tenths place and a hundredths place to work with.'}]},
      {sel:'#mk-worked',say:'Read this one slowly. Break twice, then subtract.',
        ask:[{q:'Why 9 tenths?',a:'Ten tenths, and one of them was broken into hundredths. Nine are left.'}]},
      {sel:'#mk-pattern',say:'Find the pairs. Look for the pattern.',
        ask:[{q:'What is the pattern?',a:'Tenths make 9 and hundredths make 10. With no hundredths, the tenths make 10.'}]},
      {sel:'#mk-fix',say:'Ana took each digit from ten. Can you find it?',
        ask:[{q:'What did she forget?',a:'One tenth was broken into hundredths, so only 9 tenths were left.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Write 1 as 1.00, break it into 9 tenths and 10 hundredths, then take away.'}]},
      {sel:'#mk-prove',say:'Prove it! Why do the tenths make 9?',
        ask:[{q:'What makes a good proof?',a:'Show the two breaks on the mat and count the dimes that are left.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function head(m,text){var h=document.createElement('h5');h.className='cw-round';h.innerHTML=text;m.appendChild(h);return h;}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}
function pair(m,key,tray,col,onDone){
  var t=sub(m,'u13-tray'),c=sub(m,'u13-col');
  head(c,'Now write it in the column');
  return OAOKit.trayColumn(t,sub(c),Object.assign({key:key+'-tray',mode:'take',skin:'coins',hundredths:true,payWord:'Pay',start:{w:1}},tray),Object.assign({key:key,op:'-',a:'1.00',onDone:onDone},col));}

/* Warm-Up · Mental Math: count up to 100 (a known strategy) */
function modelMental(m){
  OAOKit.mentalMath(m,{key:'g4-4-13-05-mm',name:'Count Up to 100',
    how:'Count up to the next ten, then on to 100. Add the jumps.',
    example:{q:'63 + ? = 100',steps:['63 and 7 make 70.','70 and 30 make 100.','7 and 30 is 37.']},
    problems:[{q:'45 + ? = 100',a:55,hint:'45 and 5 make 50; 50 and 50 make 100.'},
              {q:'85 + ? = 100',a:15,hint:'85 and 5 make 90; 90 and 10 make 100.'},
              {q:'88 + ? = 100',a:12,hint:'88 and 2 make 90; 90 and 10 make 100.'}]});
}
/* Warm-Up · Think: change from $1 for 0.35 (0.65) */
function modelThink(m){
  pair(m,'g4-4-13-05-think',
    {todo:'<b>One coin.</b> Mia has <b>$1</b>. Pay the store <b>0.35</b>: 3 dimes and 5 pennies. Break the dollar (and a dime) first.',amt:{t:3,h:5}},
    {b:'0.35',okSay:'0.65 dollars in change. Count up to check: 0.35 + 0.65 = 1.00.',
     mistakes:[{v:'0.75',text:'Only 9 dimes are left after one dime is broken into pennies: 9 − 3 = 6.'},{v:'0.35',text:'0.35 is the price. The change is what is left.'}]},
    function(){setJob('j1',m);});
  if(done('g4-4-13-05-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={more:'Before you paid, you thought the change would be MORE than half a coin. You were right!',
            less:'Before you paid, you thought the change would be LESS than half a coin.',
            unsure:'Before you paid, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 Atlas\'s pattern</div>'
    +'<p style="text-align:center;font-weight:800;">0.35 + 0.65 = 1 &nbsp;·&nbsp; tenths 3 + 6 = 9 &nbsp;·&nbsp; hundredths 5 + 5 = 10</p>'
    +'<p class="cw-same-q"><b>Think:</b> Why do the tenths make 9, not 10?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-13-05-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Simon Stevin:</b> '+PRED[pr.id]+' Six tenths and five hundredths is more than five tenths. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'sim',true);}
  (function wait(){if(done('g4-4-13-05-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: change from $1 for 0.18 (0.82) */
function modelGuided(m){
  pair(m,'g4-4-13-05-guided',
    {todo:'<b>Your turn.</b> Leo has <b>$1</b>. Pay the store <b>0.18</b> for the party hat.',amt:{t:1,h:8}},
    {b:'0.18',okSay:'0.82 dollars in change.',mistakes:[{v:'0.92',text:'After breaking a dime into pennies, 9 dimes are left: 9 − 1 = 8.'}]});
}
/* Lesson · Job 2: Atlas's pattern: pairs that make 1 and 0.1 */
function modelPattern(m){
  OAOKit.asks(sub(m),'g4-4-13-05-pattern',[
    {q:'0.23 + ? = 1',a:'0.77',m:[{v:'0.87',text:'The tenths make 9, not 10: 2 + 7 = 9.'}],hint:'Hundredths: 3 + ? = 10. Tenths: 2 + ? = 9.'},
    {q:'0.81 + ? = 1',a:'0.19',m:[{v:'0.29',text:'The tenths make 9: 8 + 1 = 9.'}],hint:'Hundredths: 1 + ? = 10. Tenths: 8 + ? = 9.'},
    {q:'0.9 + ? = 1',a:'0.1',m:[{v:'0.01',text:'0.9 has no hundredths, so the tenths make 10: 9 + 1.'}],hint:'No hundredths here, so the tenths make 10.'},
    {q:'0.01 + ? = 0.1',a:'0.09',m:[{v:'0.9',text:'0.1 is 10 hundredths. 1 hundredth and 9 hundredths make 10.'}],hint:'Think of a dime as 10 pennies.'}],
    function(){setJob('j2',m);});
}
/* Lesson · Job 3: Ana says 1 − 0.43 = 0.67. The mat shows 0.57. */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Ana\'s change: "1 − 0.43 = 0.67"';m.appendChild(c);
  pair(m,'g4-4-13-05-fix',
    {todo:'Ana has <b>$1</b>. Pay <b>0.43</b> for the streamers.',amt:{t:4,h:3}},
    {b:'0.43',okSay:'0.57 dollars. Not 0.67.',mistakes:[{v:'0.67',text:'That is Ana\'s answer: she took 4 from 10 tenths. Only 9 tenths are left.'}]},
    function(){setJob('j3',m);});
}
/* Show What You Know · Prove It: 1 − 0.24 = 0.76 (Jo says 0.86) */
function modelProve(m){
  pair(m,'g4-4-13-05-prove',
    {todo:'Jo has <b>$1</b>. Pay <b>0.24</b> for the card.',amt:{t:2,h:4}},
    {b:'0.24',okSay:'0.76 dollars.',mistakes:[{v:'0.86',text:'That is Jo\'s answer. Count the dimes left after the breaks: 9, not 10.'}]});
}
/* Show What You Know · the optional bonus: subtract from 0.2 by splitting (0.2 − 0.04 = 0.16) */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): from two dimes</div>'
    +'<p>Mia has <b>0.2</b> dollars: 2 dimes. She pays <b>0.04</b>. Split 0.2 into 0.1 and 0.1, and take the 0.04 from one of them.</p>';
  OAOKit.asks(sub(wrap),'g4-4-13-05-bonus',[
    {q:'0.1 − 0.04 =',a:'0.06',hint:'0.1 is 10 pennies. 10 − 4.'},
    {q:'So 0.2 − 0.04 =',a:'0.16',m:[{v:'0.06',text:'Don\'t forget the other dime: 0.1 + 0.06.'}],hint:'One whole dime and 0.06 more.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.13.05', key:'g4-4-13-05', title:'Subtracting from 1 and 0.1', unit:13, level:'One Whole Coin', standard:'MA.4.NSO.2.7', boss:null,
  problem:{title:'Make Change',text:'Each job takes an amount away from one dollar (or one dime). Write the zeros, break, then take away. Each job below uses today\'s math.',jobWord:'Party-store job',jobsTitle:'Party-store jobs'},
  jobs:[
    {id:'j1',t:'Make Mia\'s change',w:'Warm-Up · One Coin',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Find Atlas\'s pairs',w:'Lesson · Atlas\'s Pattern',go:'#mk-pattern',tab:'learn',coins:0},
    {id:'j3',t:'Fix Ana\'s change',w:'Lesson · Ana\'s Change',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .pt-purse',i:0,inside:false,rungs:['Drag the dollar onto the dimes column, then one dime onto the pennies column.',
      'Now pay 3 dimes and 5 pennies.',
      'With other numbers: 1 − 0.61 is 9 − 6 = 3 tenths and 10 − 1 = 9 hundredths: 0.39.']},
    {sel:'#mk-guided .pt-purse',i:0,inside:false,rungs:['Break the dollar, then one dime.',
      'Pay 1 dime and 8 pennies. Write the new digits in the column: 0, 9 and 10.',
      'With other numbers: 1 − 0.32 = 0.68.']},
    {sel:'#mk-pattern .u13-asks',i:0,inside:false,rungs:['Hundredths make 10. Tenths make 9.',
      'For 0.9 there are no hundredths, so the tenths make 10.',
      '0.1 is 10 hundredths: what makes 10 with 1?']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Count up from 0.43: is it 0.67 to reach 1?',
      'After breaking one dime into pennies, only 9 dimes are left.',
      'Tenths: 9 − 4. Hundredths: 10 − 3.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['0.1 is the same as 0.10: 10 hundredths.',
      'Take 5 hundredths from 10 hundredths.',
      'With other numbers: 0.1 − 0.02 = 0.08.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['Write 1 as 1.00.',
      'Break: 9 tenths and 10 hundredths. Then subtract.',
      'With other numbers: 1 − 0.12 = 0.88. Count up to check.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','one','coin','dollar','35','0.35','no dimes','no pennies','whole']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','change','break','pay','cut']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['atlas','felix','hazel','cora','pattern','count up','drawer','zeros','1.00','0.65']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'what she forgot',words:['0.67','10 − 4','10-4','each digit','forgot','broke','broken','ten tenths']},
                                 {label:'the fix',words:['0.57','9 tenths','nine','9 − 4','9-4','count up']}]},
    'journal-big':{min:12,chips:[{label:'write the zeros',words:['1.00','0.10','zeros','write 1']},
                                 {label:'break it down',words:['break','9 tenths','10 hundredths','dimes','pennies','nine','ten']},
                                 {label:'an example of your own',words:['1 −','1 -','0.','=']}]},
    'journal-prove':{min:12,chips:[{label:'the breaks',words:['broke','break','dollar','dime','pennies','10 dimes']},
                                   {label:'the answer',words:['0.76']},
                                   {label:'why 9',words:['9','nine','one dime','left','not 10','0.86']}]}},
  bigIdea:'To subtract from 1, write it as 1.00 and break it down: 1 whole is 10 tenths, and one of those tenths is 10 hundredths, so 1 is the same as 9 tenths and 10 hundredths. To subtract from 0.1, write it as 0.10: 10 hundredths. Then take away and check by counting up. That is why numbers that make 1, like 0.35 and 0.65, have tenths that make 9 and hundredths that make 10.',
  words:[{w:'change',d:'the money you get back when you pay more than something costs'},
         {w:'count up',d:'start at the smaller number and add jumps until you reach the bigger one'}],
  intendedWrong:['1 − 0.43 = 0.67'],
  models:{mental:bind(modelMental),think:bind(modelThink),guided:bind(modelGuided),pattern:bind(modelPattern),
          fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/13-05/", "clips": {"bc3ca2ae": "sim-bc3ca2ae.mp3?v=8e227343", "558d4aef": "sim-558d4aef.mp3?v=12783d4c", "e7651e66": "sim-e7651e66.mp3?v=2699dc93", "4c71f4f7": "sim-4c71f4f7.mp3?v=71222620", "f887b05a": "sim-f887b05a.mp3?v=ad2b3943", "c1d8f716": "sim-c1d8f716.mp3?v=50d9d9f2", "a562307a": "sim-a562307a.mp3?v=810fd109", "343685db": "sim-343685db.mp3?v=58b62a29", "8b6440b4": "sim-8b6440b4.mp3?v=fddb2ba7", "093ff5a0": "sim-093ff5a0.mp3?v=7de7376d", "fbd85fc3": "sim-fbd85fc3.mp3?v=03493c51", "7b88e865": "sim-7b88e865.mp3?v=0d354683", "8537d16e": "joost-8537d16e.mp3?v=2ffd5042", "2f6229c5": "joost-2f6229c5.mp3?v=a2733bc0", "ed47d712": "joost-ed47d712.mp3?v=2a6dec53", "407f43be": "joost-407f43be.mp3?v=f3d91524", "e42e861a": "joost-e42e861a.mp3?v=02058b2f"}};

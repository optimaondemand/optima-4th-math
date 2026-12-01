/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/13-04 — edit there, not here */
window.PQ_VIDEO={"lesson": "13.04", "grade": 4, "prefix": "g4math-13-04", "manifestKey": "g4math-13-04", "title": "Adding Hundredths", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: add dollars, dimes and pennies on the Coin Mat, smallest place first, then in columns (produced: Claire + Stevin)", "title": "Pennies First: Adding Hundredths", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Coins are places", "tag": "0.58 + 0.37", "title": "Pennies, dimes, dollars", "col": "#1A6B8E", "body": "Hundredths, tenths, ones. Pennies first."}, {"label": "Two trades", "tag": "2.36 + 1.59", "title": "Smallest place first", "col": "#C2415B", "body": "Trade ten pennies, then ten dimes. Fill a 0 when a place is empty."}], "script": "[Stevin] Goedemorgen. In my book I asked for coins split into tenths and hundredths. Your dimes and pennies are exactly that.\n\n[ON SCREEN: Coins are places]\nA dollar is one whole. A dime is one tenth of a dollar. A penny is one hundredth of a dollar, because a hundred pennies make a dollar.\n\nThe mat has 0.58 dollars: five dimes and eight pennies. We add 0.37: three dimes and seven pennies.\n\nStart with the smallest coins, the pennies. Eight, and two more makes ten. Ten pennies make a dime, so trade them. Then five more pennies.\n\nNow the dimes: five, and the one we traded, and three more. Nine dimes and five pennies: 0.95 dollars.\n\nAnother way: 58 hundredths and 37 hundredths. 58 and 2 make 60, and 35 more make 95 hundredths. 0.95.\n\n[ON SCREEN: Two trades]\nIn columns: 2.36 and 1.59. Estimate first: about 2 and about 2 make about 4.\n\nLine up the points. Hundredths: six and nine make fifteen. Write 5, and trade ten hundredths for one tenth: a small 1 above the tenths.\n\nTenths: three and five and the 1 make nine. Ones: two and one make three. 3.95 dollars. Close to 4.\n\nIf one number has only tenths, like 2.4 plus 1.38, write 2.4 as 2.40. The zero keeps the 4 in the tenths place, over the 3.\n\nWatch out: seven pennies is 0.07, not 0.7. 0.7 would be seven dimes.\n\n[Stevin] Smallest place first, and ten makes one. Your turn first: two jars, 2.48 and 1.75 dollars."}}};
/* Lesson 4.13.04 · Adding Hundredths · the classical-guide layer (Simon Stevin, Plantijn's print shop, Leiden 1585)
   Smallest place first; 10 hundredths make 1 tenth, 10 tenths make 1 one. Centerpiece: the Coin Mat (OAOKit.placeTray,
   coin skin) linked to OAOKit.columnForm: dollars, dimes, pennies, each column headed by its Unit 12 picture (a dime is a
   column of the board, a penny a square). Windows: a merchant's account kept in tenths and hundredths, as De Thiende asked
   coins to be split (no country did so in 1585: said plainly). The IP wins: see notes.md. */
var CW_DATA = {
  key:'g4-4-13-04', room:'press',
  place:{t1:'LEIDEN · 1585'},
  windows:{
    /* Warm-Up opener: a merchant's account in tenths and hundredths of a guilder, the way Stevin's book asked. */
    purse:{title:'The Merchant\'s Account', sub:'Tenths and hundredths of a coin', play:'Into the print shop',
      alt:'Plantijn\'s print shop. A merchant\'s note lies on the counting tray, which now has three parts: wholes, tenths and hundredths. Three tenths and five hundredths are on it.',
      people:['sim'],
      objects:[{id:'tray',kind:'tray',x:112,y:124,w:108,h:24,cell:3,whole:0,t:3,hd:5,name:'the counting tray'},
               {id:'sheet',kind:'note',x:228,y:100,w:22,h:16,name:'the merchant\'s note'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'tray',label:'The counting tray',x:106,y:118,w:120,h:34,zoom:1.5,
         card:'<b class="h">Three parts now</b>Wholes, tenths, and hundredths. Ten hundredths make one tenth.',
         lines:['Wholes, tenths, and now hundredths.']},
        {id:'sheet',label:'The merchant\'s note',x:222,y:94,w:34,h:28,zoom:1.6,
         card:'<b class="h">The merchant\'s note</b>Two sums of money, written in tenths and hundredths of a guilder, the way Stevin\'s book asked.',
         lines:['A merchant\'s sums, in tenths and hundredths.']}],
      script:[
        {w:'sim',t:'Goedemorgen. In my book I asked that coins be split into tenths and hundredths. No country does that yet.'},
        {w:'sim',t:'But a merchant has let me try his account that way.'},
        {explore:{need:2}},
        {enter:'joost'},
        {w:'joost',t:'Two sums, Master. Three tenths and five hundredths, and four tenths and two hundredths.'},
        {card:'<b class="h">The merchant\'s note</b><span class="hand">0.35 + 0.42 = ?</span>'},
        {focus:['tray']},{tags:['tray:name']},
        {w:'sim',t:'Hundredths first, then tenths. Just as with whole numbers, the smallest place comes first.',wonder:'What will you do if the hundredths make ten or more?'},
        {prompt:'Will the two sums together make more than one whole coin, or less?',save:'predict',choice:[
          {id:'less',say:'Less than one whole coin.',then:[{w:'sim',t:'Maybe. Count and see.'}]},
          {id:'more',say:'More than one whole coin.',then:[{w:'sim',t:'Maybe. Ten tenths make a whole.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'sim',t:'Good. The tray will show you.'}]}]},
        {w:'sim',t:'Mia\'s class keeps its party money in dimes and pennies. Try it there.'}],
      end:{task:'Ana put <b>0.35</b> dollars in the jar. Put in Leo\'s <b>0.42</b>, then read the mat.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the coin mat ↓'}}},

    /* Lesson, before Find and Fix: Joost lined up 5 tenths under the hundredths. */
    note:{title:'The Crooked Column', sub:'Five tenths in the wrong place', play:'Back to the press',
      alt:'Joost holds a proof where the numbers are not lined up: the 5 sits under the hundredths.',
      people:['sim','joost'],
      objects:[{id:'tray',kind:'tray',x:112,y:122,w:108,h:24,cell:3,whole:0,t:7,hd:9,name:'the counting tray'},
               {id:'sheet',kind:'note',x:228,y:100,w:22,h:16,name:'Joost\'s proof'}],
      script:[
        {w:'joost',t:'Two tenths and nine hundredths, and five tenths. I wrote the five under the nine, and got thirty-four hundredths.'},
        {card:'<b class="h">Joost\'s proof</b><span class="hand">0.29 + 0.5 = 0.34</span>'},
        {focus:['tray']},{tags:['tray:name']},
        {w:'sim',t:'Five tenths are tenths. They go with the tenths, not the hundredths.'},
        {w:'joost',t:'So I line up the points, and write a nought where the hundredths are empty.'},
        {w:'sim',t:'Yes. Seven tenths and nine hundredths.',wonder:'Why does writing 0.5 as 0.50 keep the 5 in the right place?'}],
      end:{task:'Leo made the same slip counting the party jar. Find his mistake and write the real amount.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to the jar count ↓'}}},

    /* Show What You Know, at the end: smallest place first, ten makes one. */
    wrap:{title:'The Account Balances', sub:'Smallest place first', play:'Back to the press',
      alt:'Stevin and Joost by the press in the evening, the merchant\'s account finished.',
      people:['sim','joost'],
      objects:[{id:'tray',kind:'tray',x:112,y:122,w:108,h:24,cell:3,whole:1,t:2,hd:3,name:'the counting tray'}],
      script:[
        {w:'joost',t:'The merchant\'s account adds up, Master. Hundredths first, then tenths, then wholes.'},
        {w:'sim',t:'And every time a place reached ten, it passed one to the left.'},
        {card:'<b class="h">Every place</b><span class="hand">10 hundredths → 1 tenth<br>10 tenths → 1 whole</span>'},
        {w:'joost',t:'Will coins ever be split this way?'},
        {w:'sim',t:'I hope so. I will not see it. Next we make change from a single coin.'}],
      end:{lead:'📜 Hundredths, added',task:'You added hundredths, smallest place first. Next, making change from one coin.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'sim',name:'Simon Stevin',role:'Engineer and writer',ride:'gauge',
    hello:'Goedemorgen! Up here if you need me. Today, pennies and dimes.',
    top:'Goedemorgen!',bottom:'Goed gedaan! Well done!',
    decor:[{at:0.45,kind:'typeblock',say:'A block of type with my circled marks. I wrote a little circled number after each digit to name its place. You write a dot.'}],
    tabs:{
      warmup:{say:'Warm up with coins and two-digit adding.',
        ask:[{q:'How many pennies make a dime?',a:'Ten. And ten dimes make a dollar.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Smallest place first.',
        ask:[{q:'Which place do I add first?',a:'The hundredths. Then the tenths, then the ones.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Coins and two-digit adding, to warm up.',
        ask:[{q:'How many cents are 4 dimes and 6 pennies?',a:'40 cents and 6 cents: 46.'}]},
      {sel:'#mk-mental',say:'Ones first. If they make ten, the ten joins the tens.',
        ask:[{q:'Why add the ones first?',a:'Because a ten made by the ones has to join the tens before you add them.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s coin-jar jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Put Leo\'s coins on the mat: pennies first, then dimes.',
        ask:[{q:'How do I add a coin?',a:'Drag a coin from the purse onto its column. The purse shows what is still to put in.'},
             {q:'Why is a dime like a column?',a:'A dime is one tenth of a dollar, like one column of the hundred-square board.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Your turn. Two trades this time.',
        ask:[{q:'When do I trade?',a:'When ten pennies fill their slots, or ten dimes fill theirs.'}]},
      {sel:'#mk-key',say:'These are my rules for hundredths.',
        ask:[{q:'Why write 1.6 as 1.60?',a:'So both numbers have hundredths and the points line up.'}]},
      {sel:'#mk-worked',say:'Read this one slowly. Two trades.',
        ask:[{q:'Why is it 12 tenths?',a:'6 and 5 tenths, plus the 1 tenth traded from the hundredths.'}]},
      {sel:'#mk-ledger',say:'Tenths and hundredths together.',
        ask:[{q:'What is 7 tenths in hundredths?',a:'Seventy hundredths: seven columns of ten squares.'}]},
      {sel:'#mk-fix',say:'Leo put the tenths under the hundredths. Can you find it?',
        ask:[{q:'What did he do wrong?',a:'He added the 5 tenths to the 9 hundredths. Line up the points and write 0.5 as 0.50.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Smallest place first, and trade ten for one when a place fills.'}]},
      {sel:'#mk-prove',say:'Prove it! Why start with the hundredths?',
        ask:[{q:'What makes a good proof?',a:'Show what the pennies did, then what it changed in the dimes.'}]}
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
  return OAOKit.trayColumn(t,sub(c),Object.assign({key:key+'-tray',mode:'add',skin:'coins',hundredths:true},tray),Object.assign({key:key,op:'+',onDone:onDone},col));}

/* Warm-Up · Mental Math: two-digit adding with a trade (known from Grade 3) */
function modelMental(m){
  OAOKit.mentalMath(m,{key:'g4-4-13-04-mm',name:'Ones First',
    how:'Add the ones first. If they make ten or more, the ten joins the tens.',
    example:{q:'38 + 27 = ?',steps:['Ones: 8 + 7 = 15, so 5 ones and 1 ten.','Tens: 3 + 2 + 1 = 6.','65.']},
    problems:[{q:'47 + 28 = ?',a:75,hint:'7 + 8 = 15: write 5, carry 1 ten.'},
              {q:'56 + 35 = ?',a:91,hint:'6 + 5 = 11: write 1, carry 1 ten.'},
              {q:'29 + 64 = ?',a:93,hint:'9 + 4 = 13: write 3, carry 1 ten.'}]});
}
/* Warm-Up · Think: 0.35 + 0.42 on the Coin Mat (0.77) */
function modelThink(m){
  pair(m,'g4-4-13-04-think',
    {todo:'<b>The party jar.</b> The mat has Ana\'s <b>0.35</b> dollars. Put in Leo\'s <b>0.42</b>: 4 dimes and 2 pennies.',start:{t:3,h:5},amt:{t:4,h:2}},
    {a:'0.35',b:'0.42',okSay:'0.77 dollars: 7 dimes and 7 pennies.',
     mistakes:[{v:'7.7',text:'7.7 would be 7 whole dollars. Look at the mat: no dollars, just dimes and pennies.'},{v:'0.077',text:'Dollars and cents use two places after the point: 7 dimes, 7 pennies.'}]},
    function(){setJob('j1',m);});
  if(done('g4-4-13-04-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={less:'Before you counted, you thought the two sums would make LESS than one whole coin. You were right!',
            more:'Before you counted, you thought the two sums would make MORE than one whole coin.',
            unsure:'Before you counted, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 One amount, three ways</div>'
    +'<p style="text-align:center;font-weight:800;">7 dimes and 7 pennies &nbsp;=&nbsp; 77 cents &nbsp;=&nbsp; <b>0.77</b> dollars</p>'
    +'<p class="cw-same-q"><b>Think:</b> Which digit in 0.77 is the dimes, and which is the pennies?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-13-04-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Simon Stevin:</b> '+PRED[pr.id]+' Seven tenths and seven hundredths is less than one whole. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'sim',true);}
  (function wait(){if(done('g4-4-13-04-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: 2.48 + 1.75 (4.23), two trades */
function modelGuided(m){
  pair(m,'g4-4-13-04-guided',
    {todo:'<b>Your turn.</b> The mat has <b>2.48</b> dollars. Put on the other jar\'s <b>1.75</b>. Trade whenever a place fills.',start:{w:2,t:4,h:8},amt:{w:1,t:7,h:5}},
    {a:'2.48',b:'1.75',okSay:'4.23 dollars: two trades.',mistakes:[{v:'3.113',text:'Each place holds one digit. Trade ten pennies for a dime and ten dimes for a dollar.'},{v:'3.23',text:'You traded ten dimes for a dollar: add that 1 to the ones too.'}]});
}
/* Lesson · Job 2: the ledger: 7/10 + 2/100 on the board (0.72), then 1.6 + 0.25 in columns (fill the 0) */
function modelLedger(m){
  var a=sub(m),b=sub(m);
  head(a,'Line 1 · 7 tenths and 2 hundredths, on the board');
  head(b,'Line 2 · 1.6 and 0.25, in columns');
  function both(){if(done('g4-4-13-04-ledger-a')&&done('g4-4-13-04-ledger-b'))setJob('j2',m);}
  OAOKit.hundredthsBoard(sub(a),{key:'g4-4-13-04-ledger-a',mode:'shade',level:0.72,unit:'dollar',unitLabel:'of a dollar',
    todo:'Shade <b>7 whole columns</b> (7 tenths) and <b>2 more squares</b> (2 hundredths). Then write the total.',onDone:both});
  OAOKit.columnForm(sub(b),{key:'g4-4-13-04-ledger-b',a:'1.6',b:'0.25',op:'+',okSay:'1.85. The 0 kept the 6 in the tenths place.',
    mistakes:[{v:'1.81',text:'The 6 is tenths, not hundredths. Write 1.6 as 1.60 so the points line up.'}],onDone:both});
  both();
}
/* Lesson · Job 3: Leo wrote 0.29 + 0.5 = 0.34. The mat shows 0.79. */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Leo\'s jar count: "0.29 + 0.5 = 0.34"';m.appendChild(c);
  pair(m,'g4-4-13-04-fix',
    {todo:'The mat has <b>0.29</b> dollars. Put on Mia\'s <b>0.5</b> dollars: that is 5 dimes.',start:{t:2,h:9},amt:{t:5}},
    {a:'0.29',b:'0.5',okSay:'0.79 dollars. Not 0.34.',mistakes:[{v:'0.34',text:'That is Leo\'s answer: he added the 5 to the pennies. 0.5 is 5 dimes.'}]},
    function(){setJob('j3',m);});
}
/* Show What You Know · Prove It: 0.37 + 0.26 = 0.63 (start with the pennies) */
function modelProve(m){
  pair(m,'g4-4-13-04-prove',
    {todo:'The mat has <b>0.37</b>. Put on <b>0.26</b>: the pennies first. Trade when the pennies fill.',start:{t:3,h:7},amt:{t:2,h:6}},
    {a:'0.37',b:'0.26',okSay:'0.63.',mistakes:[{v:'0.513',text:'Each place holds one digit: 13 pennies is 1 dime and 3 pennies.'},{v:'0.53',text:'The pennies made a dime: add it to the dimes, 3 + 2 + 1.'}]});
}
/* Show What You Know · the optional bonus: 0.01 more and 0.1 more than 1.49 */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): one more coin</div>'
    +'<p>The jar has <b>1.49</b> dollars.</p>';
  OAOKit.asks(sub(wrap),'g4-4-13-04-bonus',[
    {q:'Add one penny (0.01 more). Now the jar has',a:'1.50',u:'dollars',m:[{v:'1.410',text:'Ten pennies make a dime: 9 + 1 pennies is a whole dime.'}],hint:'9 pennies and 1 more make 10: trade for a dime.'},
    {q:'Start again at 1.49 and add one dime (0.1 more). Now the jar has',a:'1.59',u:'dollars',m:[{v:'1.50',text:'A dime is a tenth: it goes with the dimes, not the pennies.'}],hint:'A dime changes the tenths digit.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.13.04', key:'g4-4-13-04', title:'Adding Hundredths', unit:13, level:'The Merchant\'s Account', standard:'MA.4.NSO.2.7', boss:null,
  problem:{title:'Pennies First',text:'Each job adds dollars, dimes and pennies: ones, tenths and hundredths. Smallest place first; trade ten for one. Each job below uses today\'s math.',jobWord:'Coin-jar job',jobsTitle:'Coin-jar jobs'},
  jobs:[
    {id:'j1',t:'Count the party jar',w:'Warm-Up · The Party Jar',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Write the ledger',w:'Lesson · The Coin Jar Ledger',go:'#mk-ledger',tab:'learn',coins:0},
    {id:'j3',t:'Fix Leo\'s jar count',w:'Lesson · Leo\'s Jar Count',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .pt-purse',i:0,inside:false,rungs:['Drag 2 pennies and 4 dimes from the purse onto the mat.',
      'Count the dimes for the tenths and the pennies for the hundredths.',
      'With other numbers: 0.21 + 0.46 is 6 dimes and 7 pennies: 0.67.']},
    {sel:'#mk-guided .pt-purse',i:0,inside:false,rungs:['Pennies first. When ten fill, trade them for a dime.',
      'Then dimes. When ten fill, trade them for a dollar.',
      'With other numbers: 1.48 + 2.37 is 3.85.']},
    {sel:'#mk-ledger .cw-round',i:0,inside:false,rungs:['Line 1: 7 whole columns is 70 squares. 2 more makes 72.',
      '72 hundredths is 0.72.',
      'Line 2: write 1.6 as 1.60, then add the hundredths, the tenths and the ones.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['0.5 is 5 dimes. Where do dimes go?',
      'Write 0.5 as 0.50 so the points line up.',
      'Pennies: 9 + 0. Dimes: 2 + 5.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['Hundredths first: 6 + 7. Ten or more?',
      'Trade ten hundredths for one tenth. Then the tenths.',
      'With other numbers: 0.19 + 0.34 is 13 hundredths and 4 tenths: 0.53.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['In all means add.',
      'Hundredths: 5 + 8. Trade. Tenths: 6 + 4 + 1. Trade again.',
      'With other numbers: 1.25 + 0.68 = 1.93.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','dimes','pennies','coins','0.35','0.42','cents','dollar']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','more','dollar','trade','add']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['atlas','felix','hazel','cora','pennies','dimes','cents','77','0.77','smallest']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['0.34','pennies','hundredths','wrong place','lined up','not lined','added the 5']},
                                 {label:'the fix',words:['0.79','dimes','tenths','0.50','line up','points','zero']}]},
    'journal-big':{min:12,chips:[{label:'coins are places',words:['dimes','pennies','dollars','tenths','hundredths','ones']},
                                 {label:'smallest place first, trade ten',words:['smallest','first','trade','ten','regroup','carry']},
                                 {label:'an example of your own',words:['0.','+','=','dollars']}]},
    'journal-prove':{min:12,chips:[{label:'what the pennies did',words:['pennies','13','thirteen','trade','dime','hundredths']},
                                   {label:'the answer',words:['0.63']},
                                   {label:'what it changed',words:['tenths','dimes','one more','extra','go back','change','6 dimes']}]}},
  bigIdea:'Add hundredths the way you add coins: pennies are hundredths, dimes are tenths and dollars are ones. Line up the decimal points, and write a 0 in an empty hundredths place so both numbers have the same places. Add the smallest place first; if a place makes ten or more, trade ten for one in the next place to the left and write that 1 above it. 0.35 + 0.42 is 7 dimes and 7 pennies: 0.77.',
  words:[{w:'hundredth',d:'one of 100 equal parts of a whole; a penny is one hundredth of a dollar'},
         {w:'hundredths place',d:'the second place after the decimal point'},
         {w:'dime',d:'a coin worth ten cents, one tenth of a dollar'}],
  intendedWrong:['0.29 + 0.5 = 0.34'],
  models:{mental:bind(modelMental),think:bind(modelThink),guided:bind(modelGuided),ledger:bind(modelLedger),
          fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/13-04/", "clips": {"4107908c": "sim-4107908c.mp3?v=1709f435", "4306e30f": "sim-4306e30f.mp3?v=ec840000", "d69c44f1": "sim-d69c44f1.mp3?v=a94f4b99", "9f3323a3": "sim-9f3323a3.mp3?v=3b2fc733", "74c05abb": "sim-74c05abb.mp3?v=6e79db52", "f887b05a": "sim-f887b05a.mp3?v=f20320dd", "5fabd405": "sim-5fabd405.mp3?v=f1de0069", "dbc22128": "sim-dbc22128.mp3?v=a24559b7", "1358fdec": "sim-1358fdec.mp3?v=3c76aa7b", "81d7666c": "sim-81d7666c.mp3?v=7a499eef", "f5240252": "sim-f5240252.mp3?v=6c75e779", "9ccd3574": "sim-9ccd3574.mp3?v=ae3a1dd5", "6cdbc55a": "sim-6cdbc55a.mp3?v=db51326a", "70f456d9": "joost-70f456d9.mp3?v=45895e49", "169a26ae": "joost-169a26ae.mp3?v=651ddb13", "06afce78": "joost-06afce78.mp3?v=083873e7", "614fd83e": "joost-614fd83e.mp3?v=a4edaf4f", "ec5c9607": "joost-ec5c9607.mp3?v=16c07131"}};

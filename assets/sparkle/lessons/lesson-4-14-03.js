/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/14-03 — edit there, not here */
window.PQ_VIDEO={"lesson": "14.03", "grade": 4, "prefix": "g4math-14-03", "manifestKey": "g4math-14-03", "title": "Multiplying Decimals by a Whole Number, Part 2", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: estimate, then hundredths, tenths and ones on the Group Builder and in columns (two trades, two little numbers), a check by breaking it apart, and zeros at the end (produced: Claire + Stevin; Q4, AUDIO PENDING)", "title": "Smallest Place First", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Three boxes", "tag": "2.58 × 3", "title": "Hundredths, tenths, ones", "col": "#1A6B8E", "body": "24 hundredths, 17 tenths: two trades."}, {"label": "Zeros at the end", "tag": "3.05 × 2", "title": "6.10 = 6.1", "col": "#C2415B", "body": "A zero in the middle stays. A zero at the end can go."}], "script": "[Stevin] Goedemorgen. At the mint, large coins are weighed to the hundredth. Today the groups have hundredths too.\n\n[ON SCREEN: Three boxes]\nCora packs 3 boxes of cookies. Each box weighs 2.58 kg. How much do they weigh?\n\nEstimate first: 2.58 is between 2 and 3, so the answer is between 6 and 9.\n\nIn columns, 2.58 on top, 3 below. Start with the smallest place.\n\nHundredths: 3 × 8 = 24 hundredths. Write 4, and a little 2 above the tenths.\n\nTenths: 3 × 5 = 15 tenths, plus the little 2 = 17 tenths. Write 7, and a little 1 above the ones.\n\nOnes: 3 × 2 = 6, plus 1 = 7. The point lines up: 7.74 kg. Between 6 and 9.\n\nCheck another way. Break 2.58 apart: 2 and 0.5 and 0.08. 3 × 2 = 6, 3 × 0.5 = 1.5, 3 × 0.08 = 0.24. Then 6 + 1.5 + 0.24 = 7.74. The same.\n\n[ON SCREEN: Zeros at the end]\n2 boxes of 3.05 kg. Hundredths: 10, so write 0 and carry 1. Tenths: 0 + 1 = 1. Ones: 6. The product is 6.10. The zero at the end can go: 6.1 kg. But the zero in 3.05 stays, because it holds the tenths place.\n\n[Stevin] Estimate, smallest place first, a little number for every trade. Your turn: four bags of trail mix."}}};
/* Lesson 4.14.03 · Multiplying Decimals by a Whole Number, Part 2 · the classical-guide layer (Simon Stevin, pictured at the mint)
   Groups with hundredths: estimate, hundredths first, trade into tenths, tenths, trade into ones, then the ones.
   Centerpiece: the Group Builder (three places) linked to the × column (OAOKit.groupColumn).
   Windows: three coins weighed to the hundredth (the same move as Hazel's three jars of honey). The IP wins: see notes.md.
   Honest history: De Thiende multiplies as whole numbers and then marks the product (the marks of the factors added); a
   tenth-mark times a whole number stays tenths, a hundredth-mark stays hundredths. No record that he visited the mint. */
var CW_DATA = {
  key:'g4-4-14-03', room:'mint',
  place:{t1:'DORDRECHT · 1585'},
  windows:{
    /* Warm-Up opener: three coins of one weight, weighed to the hundredth of an ounce. */
    coins:{title:'Weighed to the Hundredth', sub:'Three coins of one weight', play:'Into the mint',
      alt:'The mint of Holland in Dordrecht. On the counting table, three small trays each hold one whole rod, five tenth-pieces and eight hundredth-squares, the weight of one large coin.',
      people:['sim'],
      objects:[{id:'coins',kind:'plates',x:70,y:86,w:147,h:9,n:3,whole:1,t:5,hd:8,name:'3 coins'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'scale',label:'The fine weights',x:104,y:44,w:82,h:42,zoom:1.5,
         card:'<b class="h">Fine weighing</b>Large coins are weighed with great care. A little too much silver in every coin adds up fast.',
         lines:['A little too much silver in every coin adds up fast.']},
        {id:'door',label:'The mint\'s sign',x:288,y:26,w:30,h:24,zoom:1.8,
         card:'<b class="h">The sign over the door</b>A coin hangs over the door so everyone knows: money is made here.',
         lines:['A coin over the door: money is made here.']}],
      script:[
        {narr:'Picture Simon Stevin at the mint of Holland, in Dordrecht, on his third morning. Today the mint-master weighs large coins with great care.'},
        {w:'sim',t:'Goedemorgen. Tenths are not fine enough for large coins. Today we weigh to the hundredth.'},
        {explore:{need:2}},
        {enter:'joost'},
        {w:'joost',t:'Master, three large coins. Each one weighs one ounce, five tenths and eight hundredths. The mint-master wants all three.'},
        {card:'<b class="h">The mint-master\'s note</b><span class="hand">3 coins<br>each coin: 1 ounce, 5 tenths, 8 hundredths<br>all three together: ?</span>'},
        {focus:['coins']},{tags:['coins:name']},
        {w:'sim',t:'Three places now: wholes, tenths and hundredths. Begin with the smallest pieces.',wonder:'Three groups of eight hundredths is twenty-four hundredths. What can twenty of them trade for?'},
        {prompt:'Will the hundredths and the tenths both have to trade?',save:'predict',choice:[
          {id:'both',say:'Yes, both of them.',then:[{w:'sim',t:'Maybe. Watch the tenths after the hundredths trade into them.'}]},
          {id:'one',say:'Only the hundredths.',then:[{w:'sim',t:'Maybe. Fifteen tenths before the trade even comes. Count them.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'sim',t:'Good. Build the groups first, then you will see.'}]}]},
        {w:'sim',t:'The bake sale has three jars of honey, each the same weight. Try it there.'}],
      end:{task:'One jar of honey weighs <b>1.58 kg</b>. Build <b>3 jars</b>, then write how much the honey weighs.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the plates ↓'}}},

    /* Lesson, before Find and Fix: Joost wrote 3 × 1.27 as 3.621. */
    proof:{title:'Joost Writes It Down', sub:'A digit too many', play:'Back to the scale',
      alt:'Joost holds the mint\'s ledger beside three small trays on the counting table, each with one whole rod, two tenth-pieces and seven hundredth-squares. Stevin looks at the page.',
      people:['sim','joost'],
      objects:[{id:'coins',kind:'plates',x:80,y:86,w:111,h:9,n:3,whole:1,t:2,hd:7,name:'3 coins'},
               {id:'ledger',kind:'note',x:232,y:90,w:22,h:16,name:'the ledger'}],
      script:[
        {w:'joost',t:'Three more coins, Master, one ounce, two tenths and seven hundredths each. Three, six, twenty-one. I wrote three point six two one.'},
        {card:'<b class="h">Joost\'s ledger</b><span class="hand">3 × 1.27 = 3.621</span>'},
        {focus:['coins']},{tags:['coins:name']},
        {w:'sim',t:'Three places after the point? The coins were weighed to the hundredth. Where did a thousandth come from?'},
        {w:'joost',t:'Twenty-one hundredths. That is two tenths and one hundredth. I did not trade.'},
        {w:'sim',t:'One digit in each place. Trade the hundredths into tenths, then add the tenths.',wonder:'Six tenths and two more from the trade. How many tenths?'},
        {w:'sim',t:'Strike that line, Joost, and write it again.'}],
      end:{task:'Ana made the same slip on her ribbon card. Find her mistake and write the real length.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to the ribbon card ↓'}}},

    /* Show What You Know, at the end: the marks of the product; next, sharing a bar (division). */
    wrap:{title:'The Marks Add Up', sub:'Multiplying, finished', play:'Back to the scale',
      alt:'Stevin and Joost at the counting table in the evening light, a silver bar and the ledger beside the great scale.',
      people:['sim','joost'],
      objects:[{id:'ledger',kind:'note',x:150,y:86,w:26,h:20,name:'the ledger'}],
      script:[
        {w:'joost',t:'Every coin is in the ledger, Master. Hundredths, tenths, wholes, and a little number for each trade.'},
        {w:'sim',t:'In my book the rule is short. Multiply as with whole numbers, then give the product the right mark.'},
        {card:'<b class="h">Stevin\'s marks</b><span class="hand">1.58 is 158 hundredths.<br>158 × 3 = 474.<br>474 hundredths = 4.74</span>'},
        {w:'sim',t:'Hundredths times a whole number stay hundredths. You show it with two places after the point.'},
        {w:'joost',t:'Tomorrow the mint-master melts a bar and cuts it into equal coins.'},
        {w:'sim',t:'Then we turn it around. Not many groups into one amount, but one amount shared into equal groups.'}],
      end:{lead:'📜 Hundredths, multiplied',task:'You multiplied numbers with hundredths. Next, you share an amount into equal groups.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'sim',name:'Simon Stevin',role:'Engineer and writer',ride:'gauge',
    hello:'Goedemorgen! Up here if you need me. Today the groups have hundredths.',
    top:'Goedemorgen!',bottom:'Goed gedaan! Well done!',
    decor:[{at:0.45,kind:'thiende',say:'The title page of my book, The Tenth. One rule for multiplying, for every place.'}],
    tabs:{
      warmup:{say:'Warm up first. Then we weigh jars of honey.',
        ask:[{q:'What is 1.58 made of?',a:'1 whole, 5 tenths and 8 hundredths: one rod, 5 sky-blue pieces and 8 small squares.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Estimate, then smallest place first.',
        ask:[{q:'How do I estimate?',a:'Multiply the whole number below and the whole number above. 3 × 2.36 is between 3 × 2 and 3 × 3.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Quick facts: times tables, tenths and hundredths.',
        ask:[{q:'How many tenths are in 24 hundredths?',a:'Ten hundredths make one tenth, so 24 hundredths is 2 tenths and 4 hundredths.'}]},
      {sel:'#mk-mental',say:'Break the number apart, multiply each part, then add.',
        ask:[{q:'Why break it apart?',a:'Hundreds, tens and ones are each easy to multiply. Add the three answers.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s bake sale jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'One jar on plate 1: a rod, 5 tenths and 8 hundredths.',
        ask:[{q:'Which pieces do I trade first?',a:'The small squares. Ten hundredths make one tenth. Then see if the tenths make ten.'},
             {q:'How many trades?',a:'One for every ten pieces in a column. Count each column on the mat.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Your turn. Two trades, two little numbers.',
        ask:[{q:'Where do the little numbers go?',a:'The hundredths trade puts one above the tenths. The tenths trade puts one above the ones.'}]},
      {sel:'#mk-key',say:'These are my rules for hundredths.',
        ask:[{q:'Why does 5.04 keep its zero?',a:'The zero is in the middle, holding the tenths place. Only zeros at the very end can go.'}]},
      {sel:'#mk-worked',say:'Two ways to multiply, and zeros at the end.',
        ask:[{q:'Why can the zero in 7.10 go?',a:'7.10 is 7 wholes, 1 tenth and no hundredths. 7.1 says the same amount.'}]},
      {sel:'#mk-table',say:'Two orders, in columns. Hundredths first.',
        ask:[{q:'What if a place makes exactly ten?',a:'Write 0 in that place, and a little 1 above the next place to the left.'}]},
      {sel:'#mk-fix',say:'Ana wrote three digits after the point. Can you find it?',
        ask:[{q:'What did she do wrong?',a:'She wrote 12 hundredths in one place. 12 hundredths is 1 tenth and 2 hundredths: trade, then add.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Estimate, hundredths, tenths, ones, a little number for each trade, then check by breaking it apart.'}]},
      {sel:'#mk-prove',say:'Prove it! Is Leo right?',
        ask:[{q:'What makes a good proof?',a:'An estimate, the mat after the trades, and why 32 hundredths can\'t stay in one place.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function head(m,text){var h=document.createElement('h5');h.className='cw-round';h.innerHTML=text;m.appendChild(h);return h;}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}

/* Warm-Up · Mental Math: break apart a three-digit number (whole numbers: Unit 4) */
function modelMental(m){
  OAOKit.mentalMath(m,{key:'g4-4-14-03-mm',name:'Break It Apart',
    how:'Break the number into hundreds, tens and ones. Multiply each part, then add.',
    example:{q:'3 × 213 = ?',steps:['3 × 200 = 600.','3 × 10 = 30 and 3 × 3 = 9.','600 + 30 + 9 = 639.']},
    problems:[{q:'2 × 134 = ?',a:268,hint:'2 × 100, 2 × 30 and 2 × 4.'},
              {q:'3 × 112 = ?',a:336,hint:'3 × 100, 3 × 10 and 3 × 2.'},
              {q:'4 × 121 = ?',a:484,hint:'4 × 100, 4 × 20 and 4 × 1.'}]});
}
/* Warm-Up · Think: 3 jars of 1.58 kg (4.74 kg) */
function modelThink(m){
  OAOKit.groupTray(m,{key:'g4-4-14-03-think',groups:3,each:'1.58',unit:'kg',plate:'jar',
    todo:'<b>Three jars of honey.</b> One jar weighs <b>1.58 kg</b>. Build jar 1, copy it onto the other two, put every jar on the mat, and trade.',
    q:'The honey weighs',answer:'4.74',
    mistakes:[{v:'3.1524',text:'That writes 15 and 24 in single places. Look at the mat after the trades: 4 wholes, 7 tenths and 4 hundredths.'},{v:'4.54',text:'Did you add the 2 tenths that the hundredths traded for? Count the tenths on the mat.'},{v:'3.74',text:'Did you count the whole that the tenths traded for? Count the rods.'}],
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-14-03-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={both:'Before you built the jars, you thought both the hundredths and the tenths would trade. You were right!',
            one:'Before you built the jars, you thought only the hundredths would trade.',
            unsure:'Before you built the jars, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 Three jars, counted</div>'
    +'<p style="text-align:center;font-weight:800;">24 hundredths → 2 tenths and 4 hundredths. 15 tenths + 2 = 17 tenths → 1 whole and 7 tenths. 3 + 1 = 4 wholes: <b>4.74 kg</b>.</p>'
    +'<p class="cw-same-q"><b>Think:</b> why start with the hundredths, and not the wholes?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-14-03-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Simon Stevin:</b> '+PRED[pr.id]+' The hundredths traded into the tenths, and that made the tenths trade too. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'sim',true);}
  (function wait(){if(done('g4-4-14-03-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: 4 bags × 1.26 kg (5.04 kg), the mat and the columns together */
function modelGuided(m){
  var a=sub(m),b=sub(m);
  OAOKit.groupColumn(a,b,{key:'g4-4-14-03-guided',groups:4,each:'1.26',unit:'kg',plate:'bag',asks:[],
      todo:'<b>Your turn.</b> One bag of trail mix weighs <b>1.26 kg</b>. Build bag 1, copy it onto all 4, put them on the mat and trade.',
      readySay:'Every bag is on the mat. Now write 1.26 × 4 in columns below: the little numbers, then the product.'},
    {key:'g4-4-14-03-guided-col',a:'1.26',b:4,unit:'kg',okSay:'5.04 kg. The zero in the middle holds the tenths place.',
      mistakes:[{v:'4.824',text:'Only one digit fits in each place. 24 hundredths: write 4 and a little 2 above the tenths.'},{v:'5.4',text:'Look at the tenths: 8 tenths and 2 more make 10 tenths. That trades to 1 whole and 0 tenths: write the 0.'},{v:'4.04',text:'Did you add the little 1 above the ones? 4 × 1 = 4, plus 1.'}]});
}
/* Lesson · Job 2: the honey table in columns: 2.47 × 3 (7.41) and 0.75 × 4 (3.00 = 3) */
function modelTable(m){
  var a=sub(m),b=sub(m),c=sub(m);
  head(a,'Order 1 · 3 bottles of syrup, 2.47 L each');
  head(b,'Order 2 · 4 jars of jam, 0.75 kg each');
  function all(){if(done('g4-4-14-03-table-a')&&done('g4-4-14-03-table-b')&&done('g4-4-14-03-table-c'))setJob('j2',m);}
  OAOKit.columnForm(sub(a),{key:'g4-4-14-03-table-a',a:'2.47',b:3,op:'×',unit:'L',okSay:'7.41 L. Two trades, two little numbers.',
    mistakes:[{v:'6.1221',text:'Only one digit fits in each place. Trade the 21 hundredths: write 1 and a little 2 above the tenths.'}],onDone:all});
  OAOKit.columnForm(sub(b),{key:'g4-4-14-03-table-b',a:'0.75',b:4,op:'×',unit:'kg',okSay:'3.00 kg. Now drop the zeros at the end.',onDone:all});
  head(c,'Write the jam with no zeros at the end');
  OAOKit.asks(sub(c),'g4-4-14-03-table-c',[{q:'3.00 kg =',a:'3',u:'kg',exact:true,
    m:[{v:'3.0',text:'Right amount, and one more zero can go: no tenths and no hundredths. Write just the wholes.'},{v:'3.00',text:'Right amount. Both zeros at the end can go. Write just the wholes.'},{v:'0.3',text:'That moves the point. 3.00 is 3 wholes: drop the zeros at the end.'}],hint:'3 wholes, no tenths, no hundredths.'}],all);
  all();
}
/* Lesson · Job 3: Ana wrote 2 × 3.46 = 6.812. The mat shows 6.92. */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Ana\'s ribbon card: "2 × 3.46 = 6.812 m. 2 × 3 = 6, 2 × 4 = 8 and 2 × 6 = 12."';m.appendChild(c);
  OAOKit.groupTray(sub(m),{key:'g4-4-14-03-fix',groups:2,each:'3.46',unit:'m',plate:'ribbon',
    todo:'Build <b>2 ribbons</b> of <b>3.46 m</b>. Put them on the mat, trade, then answer.',
    asks:[{q:'Estimate: 2 × 3.46 is between 6 and',a:'8',u:'m',hint:'2 × 3 = 6 and 2 × 4 = ?'},
          {q:'Ana really used',a:'6.92',u:'m',m:[{v:'6.812',text:'That is Ana\'s answer: three digits after the point. 12 hundredths make 1 tenth and 2 hundredths.'}]}],
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: 4 × 1.18 = 4.72 (Leo says 4.432) */
function modelProve(m){
  OAOKit.groupTray(m,{key:'g4-4-14-03-prove',groups:4,each:'1.18',unit:'',plate:'plate',
    todo:'Build <b>4 plates</b> with <b>1.18</b> on each. Put them on the mat, trade, then answer.',
    asks:[{q:'Estimate: 4 × 1.18 is between 4 and',a:'8',u:'',hint:'4 × 1 = 4 and 4 × 2 = ?'},
          {q:'4 × 1.18 =',a:'4.72',u:'',m:[{v:'4.432',text:'That is Leo\'s answer. 32 hundredths make 3 tenths and 2 hundredths.'}]}]});
}
/* Show What You Know · the optional bonus: two steps (4 × 0.85 = 3.4, then 3.4 + 0.6 = 4) */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): the jam box</div>'
    +'<p>Each jar of jam weighs <b>0.85 kg</b>. Mia packs <b>4 jars</b> in a box. The empty box weighs <b>0.6 kg</b>.</p>';
  OAOKit.asks(sub(wrap),'g4-4-14-03-bonus',[
    {q:'How much do the 4 jars weigh? (No zeros at the end.)',a:'3.4',u:'kg',exact:true,m:[{v:'3.40',text:'Right amount. The zero at the end can go.'}],hint:'4 groups of 8 tenths and 5 hundredths.'},
    {q:'How much does the full box weigh?',a:'4',u:'kg',hint:'Add the box to your first answer.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.14.03', key:'g4-4-14-03', title:'Multiplying Decimals by a Whole Number, Part 2', unit:14, level:'Weighed to the Hundredth', standard:'MA.5.NSO.2.4', boss:null,
  problem:{title:'Hundredths Too',text:'Each job multiplies an amount with hundredths for the class bake sale. Each job below uses today\'s math.',jobWord:'Bake sale job',jobsTitle:'Bake sale jobs'},
  jobs:[
    {id:'j1',t:'Weigh the three jars of honey',w:'Warm-Up · Three Jars of Honey',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Work the honey table in columns',w:'Lesson · The Honey Table',go:'#mk-table',tab:'learn',coins:0},
    {id:'j3',t:'Fix Ana\'s ribbon card',w:'Lesson · Ana\'s Ribbon Card',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .gb-plates',i:0,rungs:['1.58 kg is 1 whole, 5 tenths and 8 hundredths: a rod, 5 sky-blue pieces and 8 small squares on jar 1.',
      'Copy jar 1, put every jar on the mat, then trade the small squares first, then the tenths.',
      'With other numbers: 2 jars of 1.27 kg make 2 wholes, 4 tenths and 14 hundredths: trade to 2.54 kg.']},
    {sel:'#mk-guided .gb-plates',i:0,rungs:['1.26 kg is 1 whole, 2 tenths and 6 hundredths on bag 1.',
      'After the trades, write the little numbers: one above the tenths, one above the ones.',
      'With other numbers: 1.55 × 2: 10 hundredths, write 0 and a little 1; 10 tenths + 1 = 11, write 1 and a little 1; 2 + 1 = 3: 3.10 = 3.1.']},
    {sel:'#mk-table .cw-round',i:0,inside:false,rungs:['Order 1: hundredths first. 3 × 7 hundredths = 21 hundredths.',
      'Write 1 and a little 2 above the tenths. Then 3 × 4 tenths = 12, plus 2 = 14 tenths.',
      'Order 2: 4 × 5 hundredths = 20 hundredths. Write 0 and a little 2. Keep going, then drop the zeros at the end.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Count the places after the point: 3.46 has two. How many does Ana\'s answer have?',
      '2 × 6 hundredths = 12 hundredths: 1 tenth and 2 hundredths. Write 2, and a little 1 above the tenths.',
      'Then 2 × 4 tenths = 8, plus 1. Then 2 × 3 ones.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['Estimate: 3 × 2 = 6 and 3 × 3 = ?',
      'Hundredths first: 3 × 6 = 18 hundredths. Write 8 and a little 1.',
      'With other numbers: 3 × 1.21 = 3.63.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['How many groups? 4 ribbons. How long is each? 2.35 m.',
      '4 × 5 hundredths = 20 hundredths: write 0, a little 2. 4 × 3 tenths = 12, plus 2 = 14 tenths.',
      'Drop the zero at the end. With other numbers: 2 × 1.65 = 3.30 = 3.3.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','jar','jars','rod','tenths','hundredths','squares','1.58','3','three','same']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','trade','heavy','kg','more']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['cora','felix','atlas','hazel','estimate','hundredths','break','trade','4.74','apart']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['6.812','12 hundredths','one place','three digits','did not trade','didn\'t trade','wrong']},
                                 {label:'the fix',words:['6.92','trade','1 tenth','one tenth','9 tenths','estimate','between']}]},
    'journal-big':{min:12,chips:[{label:'estimate first',words:['estimate','between','about','close']},
                                 {label:'smallest place first, then trade',words:['hundredths','tenths','trade','little','carry','first','smallest']},
                                 {label:'an example of your own',words:['.','×','=','kg','m','L']}]},
    'journal-prove':{min:12,chips:[{label:'your estimate',words:['estimate','between','4','8','about']},
                                   {label:'the answer',words:['4.72','4 wholes','four wholes']},
                                   {label:'why Leo is wrong',words:['4.432','32 hundredths','one place','trade','wrong','not right','one digit']}]}},
  bigIdea:'To multiply a number with hundredths by a whole number, estimate first. Multiply the hundredths, then the tenths, then the ones. Each time a place makes ten or more, trade: write one digit, and a little number above the next place to the left. Line up the point. Check by breaking the number into ones, tenths and hundredths. Zeros at the very end can go.',
  words:[{w:'estimate',d:'a careful guess; 3 × 1.58 is between 3 × 1 and 3 × 2'},
         {w:'break it apart',d:'split a number into its places, like 1.58 = 1 + 0.5 + 0.08, and multiply each part'},
         {w:'little number',d:'the small number written above a place: how many you traded into it'},
         {w:'hundredth',d:'one of a hundred equal parts of a whole; ten hundredths make one tenth'}],
  intendedWrong:['2 × 3.46 = 6.812','3 × 1.27 = 3.621','4 × 1.18 = 4.432','3 × 1.58 is not 3.1524'],
  models:{mental:bind(modelMental),think:bind(modelThink),guided:bind(modelGuided),table:bind(modelTable),
          fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/14-03/", "clips": {"a55fff80": "sim-a55fff80.mp3?v=a6a023e6", "511d7150": "sim-511d7150.mp3?v=45666dcf", "4a3aff84": "sim-4a3aff84.mp3?v=d4c201a6", "b28e6883": "sim-b28e6883.mp3?v=7950d365", "d9a8ebef": "sim-d9a8ebef.mp3?v=9416aa92", "abd3d6d9": "sim-abd3d6d9.mp3?v=7b2f9339", "cbd17099": "sim-cbd17099.mp3?v=d9b8cc38", "9b1693a9": "sim-9b1693a9.mp3?v=e2448a1c", "4f5b0bf9": "sim-4f5b0bf9.mp3?v=31e27512", "a4c5ede0": "sim-a4c5ede0.mp3?v=bc5fa199", "ac5eab1e": "sim-ac5eab1e.mp3?v=442c6dfd", "b38dfaec": "sim-b38dfaec.mp3?v=0f8eb181", "076d0bc1": "sim-076d0bc1.mp3?v=48dfd622", "f7b0e922": "sim-f7b0e922.mp3?v=b44f39dc", "2697c88a": "joost-2697c88a.mp3?v=a034d45c", "0f629d39": "joost-0f629d39.mp3?v=a372f1ea", "2bf3eb16": "joost-2bf3eb16.mp3?v=6e399f83", "947235a7": "joost-947235a7.mp3?v=0d38d9bd", "70408edd": "joost-70408edd.mp3?v=f12c7945"}};

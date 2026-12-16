/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/14-02 — edit there, not here */
window.PQ_VIDEO={"lesson": "14.02", "grade": 4, "prefix": "g4math-14-02", "manifestKey": "g4math-14-02", "title": "Multiplying Decimals by a Whole Number, Part 1", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: estimate, then ones and tenths on the Group Builder and in columns (tenths first, trade, the little number, then the ones), and a product that ends in zero (produced: Claire + Stevin; Q4, AUDIO PENDING)", "title": "Tenths First, Then Ones", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Three trays", "tag": "3.6 × 3", "title": "Estimate, tenths, trade, ones", "col": "#1A6B8E", "body": "18 tenths: write 8, carry 1. Then 9 + 1 = 10."}, {"label": "Ends in zero", "tag": "1.6 × 5", "title": "8.0 = 8", "col": "#C2415B", "body": "30 tenths trade for 3 wholes. 0 tenths left."}], "script": "[Stevin] Goedemorgen. At the mint, the bars have whole pounds and tenths. Today we multiply both.\n\n[ON SCREEN: Three trays]\nHazel brings 3 trays of cookies. Each tray weighs 3.6 kg. How much do they weigh in all?\n\nEstimate first. 3.6 is between 3 and 4. 3 × 3 = 9 and 3 × 4 = 12, so the answer is between 9 and 12.\n\nIn columns, write 3.6 on top and 3 below, under the tenths.\n\nTenths first. 3 × 6 tenths = 18 tenths. Only one digit fits in the tenths place, so trade: 10 tenths make 1 whole. Write 8 in the tenths, and a little 1 above the ones.\n\nThen the ones. 3 × 3 = 9, plus the little 1 = 10. That is 1 ten and 0 ones. The point goes right under the point: 10.8 kg. And 10.8 is between 9 and 12.\n\nAnother way: 3.6 is 36 tenths. 3 × 36 = 108, so 108 tenths, which is 10.8.\n\n[ON SCREEN: Ends in zero]\nNow 5 bags of 1.6 kg. 5 × 6 tenths = 30 tenths: write 0, carry 3. 5 × 1 = 5, plus 3 = 8. The product is 8.0. No tenths are left, so the zero at the end can go: 8 kg.\n\nWatch out: never write 18 tenths in one place. Trade first.\n\n[Stevin] Estimate, tenths first, trade, then the ones. Your turn: four pitchers of lemonade."}}};
/* Lesson 4.14.02 · Multiplying Decimals by a Whole Number, Part 1 · the classical-guide layer (Simon Stevin, pictured at the mint)
   Groups of ones and tenths: estimate, tenths first, trade ten tenths for a whole (the little number), then the ones.
   Centerpiece: the Group Builder linked to the × column (OAOKit.groupColumn): every trade on the mat opens the carry box.
   Windows: three silver bars of one weight (the same move as Leo's three bags of apples). The IP wins: see notes.md.
   Honest history: De Thiende's rule for multiplying is "multiply as whole numbers, then mark the product" (18 × 3 = 54,
   marked as tenths); Stevin wrote circled marks, not a point. No record that he visited the Dordrecht mint. */
var CW_DATA = {
  key:'g4-4-14-02', room:'mint',
  place:{t1:'DORDRECHT · 1585'},
  windows:{
    /* Warm-Up opener: three silver bars, each one pound and 8 tenths, weighed as one amount. */
    bars:{title:'Three Silver Bars', sub:'Wholes and tenths together', play:'Into the mint',
      alt:'The mint of Holland in Dordrecht. On the long counting table, three small trays each hold one whole rod and eight tenth-pieces, the weight of one silver bar.',
      people:['sim'],
      objects:[{id:'bars',kind:'plates',x:86,y:86,w:102,h:9,n:3,whole:1,t:8,name:'3 bars'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'shelf',label:'The silver bars',x:6,y:56,w:56,h:20,zoom:1.6,
         card:'<b class="h">Bars of silver</b>Silver comes to the mint in bars. Each bar is weighed before it is melted and cut into coins.',
         lines:['Each bar is weighed before it is melted and cut into coins.']},
        {id:'box',label:'The strongbox',x:226,y:100,w:44,h:34,zoom:1.6,
         card:'<b class="h">The strongbox</b>Finished coins wait here, counted into bags, until they leave the mint.',
         lines:['Finished coins wait in here, counted into bags.']}],
      script:[
        {narr:'Picture Simon Stevin back at the mint of Holland, in Dordrecht. Today the silver comes in bars, and every bar weighs the same.'},
        {w:'sim',t:'Goedemorgen. Yesterday we weighed small blanks, only tenths. Today each piece has whole ones too.'},
        {explore:{need:2}},
        {enter:'joost'},
        {w:'joost',t:'Master, three silver bars came in. Each one weighs one pound and eight tenths. The mint-master wants all three in one number.'},
        {card:'<b class="h">The mint-master\'s note</b><span class="hand">3 bars<br>each bar: 1 pound and 8 tenths<br>all three together: ?</span>'},
        {focus:['bars']},{tags:['bars:name']},
        {w:'sim',t:'First, a guess you can trust. Each bar is between one pound and two. So three bars are between three pounds and six.',wonder:'Three groups of eight tenths is twenty-four tenths. Can twenty-four tenths stay in the tenths place?'},
        {prompt:'Three bars of one pound and eight tenths. Closer to 3 pounds, or closer to 6?',save:'predict',choice:[
          {id:'six',say:'Closer to 6 pounds.',then:[{w:'sim',t:'Maybe. Eight tenths is nearly a whole. Count to be sure.'}]},
          {id:'three',say:'Closer to 3 pounds.',then:[{w:'sim',t:'Maybe. Count the tenths, and see how many wholes they make.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'sim',t:'Good. Build the groups first, then you will see.'}]}]},
        {w:'sim',t:'The bake sale has three bags of apples, each the same weight. Try it there.'}],
      end:{task:'One bag of apples weighs <b>1.8 kg</b>. Build <b>3 bags</b>, then write how much the apples weigh.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the plates ↓'}}},

    /* Lesson, before Find and Fix: Joost wrote 3 × 1.9 as 3.27. */
    proof:{title:'Joost Writes It Down', sub:'Twenty-seven tenths in one place?', play:'Back to the scale',
      alt:'Joost holds the mint\'s ledger beside three small trays on the counting table, each with one whole rod and nine tenth-pieces. Stevin looks at the page.',
      people:['sim','joost'],
      objects:[{id:'bars',kind:'plates',x:80,y:86,w:111,h:9,n:3,whole:1,t:9,name:'3 bars'},
               {id:'ledger',kind:'note',x:232,y:90,w:22,h:16,name:'the ledger'}],
      script:[
        {w:'joost',t:'Three more bars, Master, one pound and nine tenths each. Three times one is three, and three times nine is twenty-seven. I wrote three point two seven.'},
        {card:'<b class="h">Joost\'s ledger</b><span class="hand">3 × 1.9 = 3.27</span>'},
        {focus:['bars']},{tags:['bars:name']},
        {w:'sim',t:'Each bar is almost two pounds. Three of them must be almost six. Your number is barely more than three.'},
        {w:'joost',t:'Twenty-seven tenths. That is two whole pounds and seven tenths. I left them all in one place.'},
        {w:'sim',t:'Only one digit fits in each place. Trade the tenths first, then add the wholes you traded to the ones.',wonder:'Three wholes, and two more from the trade. How many wholes?'},
        {w:'sim',t:'Strike that line, Joost, and write it again.'}],
      end:{task:'Ana made the same slip on her price card. Find her mistake and write the real weight.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to the price card ↓'}}},

    /* Show What You Know, at the end: how Stevin multiplied (as whole numbers, then the mark). */
    wrap:{title:'Multiply, Then Mark', sub:'Stevin\'s second rule', play:'Back to the scale',
      alt:'Stevin and Joost at the counting table in the evening light, the ledger open beside the great scale.',
      people:['sim','joost'],
      objects:[{id:'ledger',kind:'note',x:150,y:86,w:26,h:20,name:'the ledger'}],
      script:[
        {w:'joost',t:'Every bar is in the ledger, Master. Tenths first, trade, then the wholes.'},
        {w:'sim',t:'In my book I do it a little differently, and it comes to the same thing. I multiply as with whole numbers: eighteen times three is fifty-four.'},
        {card:'<b class="h">Stevin\'s way</b><span class="hand">1.8 is 18 tenths.<br>18 × 3 = 54.<br>54 tenths = 5.4</span>'},
        {w:'sim',t:'Then I mark the product: fifty-four tenths. You write five point four. The point sits where my mark said tenths.'},
        {w:'joost',t:'Tomorrow the mint-master wants the coins weighed to the hundredth.'},
        {w:'sim',t:'Then we start with the hundredths, trade into tenths, and trade again into wholes.'}],
      end:{lead:'📜 Ones and tenths, multiplied',task:'You multiplied ones and tenths and wrote it in columns. Next, the groups have hundredths too.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'sim',name:'Simon Stevin',role:'Engineer and writer',ride:'gauge',
    hello:'Goedemorgen! Up here if you need me. Today the groups have whole ones too.',
    top:'Goedemorgen!',bottom:'Goed gedaan! Well done!',
    decor:[{at:0.45,kind:'thiende',say:'The title page of my book, The Tenth. Its rule for multiplying fits on one page.'}],
    tabs:{
      warmup:{say:'Warm up first. Then we build bags of apples.',
        ask:[{q:'What is 1.8 made of?',a:'One whole and 8 tenths: one long rod and 8 sky-blue pieces.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Estimate first, every time.',
        ask:[{q:'How do I estimate?',a:'Multiply the whole number below and the whole number above. 3 × 2.8 is between 3 × 2 and 3 × 3.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Quick facts: times tables, and tenths into wholes.',
        ask:[{q:'How many wholes are in 30 tenths?',a:'Ten tenths make one whole, so 30 tenths make 3 wholes.'}]},
      {sel:'#mk-mental',say:'Tens times the number, ones times the number, then add.',
        ask:[{q:'Why does splitting help?',a:'Tens and ones are each easy to multiply. Adding the two answers gives the whole product.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s bake sale jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'One bag on plate 1: one rod and eight tenths.',
        ask:[{q:'How do I trade?',a:'When the tenths column has ten or more, drag a tenth onto the wholes column. Ten tenths become one whole.'},
             {q:'How many trades?',a:'One trade for every ten tenths. Count the tenths on the mat first.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Your turn. The mat and the columns move together.',
        ask:[{q:'Where does the little number go?',a:'Above the ones. It is how many wholes you traded from the tenths.'}]},
      {sel:'#mk-key',say:'These are my rules for ones and tenths.',
        ask:[{q:'Why trade before the ones?',a:'Because the tenths can make new wholes. You add them to the ones after you multiply.'}]},
      {sel:'#mk-worked',say:'Read this one slowly. Watch the zero at the end.',
        ask:[{q:'Why is 7.0 the same as 7?',a:'7.0 is 7 wholes and 0 tenths. No tenths, so it is just 7.'}]},
      {sel:'#mk-table',say:'Two orders, in columns. Tenths first.',
        ask:[{q:'What is the box on the far left for?',a:'The tens digit. When the ones make ten or more, the product has tens.'}]},
      {sel:'#mk-fix',say:'Ana put 28 tenths in one place. Can you find it?',
        ask:[{q:'What did she do wrong?',a:'She wrote 4 × 7 = 28 right after the point. 28 tenths must be traded: 2 wholes and 8 tenths.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Estimate, tenths first, trade and write the little number, then the ones.'}]},
      {sel:'#mk-prove',say:'Prove it! Is Leo right?',
        ask:[{q:'What makes a good proof?',a:'An estimate, the mat after the trade, and why 12 tenths can\'t stay in one place.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function head(m,text){var h=document.createElement('h5');h.className='cw-round';h.innerHTML=text;m.appendChild(h);return h;}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}

/* Warm-Up · Mental Math: split the big number (whole numbers: Unit 4) */
function modelMental(m){
  OAOKit.mentalMath(m,{key:'g4-4-14-02-mm',name:'Tens Times, Ones Times',
    how:'Multiply the tens, multiply the ones, then add the two answers.',
    example:{q:'2 × 34 = ?',steps:['2 × 30 = 60.','2 × 4 = 8.','60 + 8 = 68.']},
    problems:[{q:'4 × 15 = ?',a:60,hint:'4 × 10 = 40 and 4 × 5 = 20.'},
              {q:'3 × 19 = ?',a:57,hint:'3 × 10 = 30 and 3 × 9 = 27.'},
              {q:'6 × 13 = ?',a:78,hint:'6 × 10 = 60 and 6 × 3 = 18.'}]});
}
/* Warm-Up · Think: 3 bags of 1.8 kg (5.4 kg) */
function modelThink(m){
  OAOKit.groupTray(m,{key:'g4-4-14-02-think',groups:3,each:'1.8',unit:'kg',plate:'bag',
    todo:'<b>Three bags of apples.</b> One bag weighs <b>1.8 kg</b>. Build bag 1, copy it onto the other two, put every bag on the mat, and trade.',
    q:'The apples weigh',answer:'5.4',
    mistakes:[{v:'3.24',text:'That leaves 24 tenths in one place. Look at the mat: after the trade there are 5 wholes and 4 tenths.'},{v:'54',text:'54 kg would be far too heavy. You counted 54 tenths: 5 wholes and 4 tenths.'},{v:'3.4',text:'Did you count the 2 wholes you traded from the tenths? Count the rods on the mat.'}],
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-14-02-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={six:'Before you built the bags, you thought they would be closer to 6 kg. You were right!',
            three:'Before you built the bags, you thought they would be closer to 3 kg.',
            unsure:'Before you built the bags, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 Three bags, counted</div>'
    +'<p style="text-align:center;font-weight:800;">3 wholes and 24 tenths. Trade 20 tenths for 2 wholes: 5 wholes and 4 tenths, <b>5.4 kg</b>.</p>'
    +'<p class="cw-same-q"><b>Think:</b> why did the 24 tenths not stay as 24 in the tenths place?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-14-02-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Simon Stevin:</b> '+PRED[pr.id]+' 5.4 is between 3 and 6, and closer to 6. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'sim',true);}
  (function wait(){if(done('g4-4-14-02-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: 4 pitchers × 2.3 L (9.2 L), the mat and the columns together */
function modelGuided(m){
  var a=sub(m),b=sub(m);
  OAOKit.groupColumn(a,b,{key:'g4-4-14-02-guided',groups:4,each:'2.3',unit:'L',plate:'pitcher',asks:[],
      todo:'<b>Your turn.</b> One pitcher holds <b>2.3 L</b>. Build pitcher 1, copy it onto all 4, put them on the mat and trade.',
      readySay:'Every pitcher is on the mat. Now write 2.3 × 4 in columns below: the little number, then the product.'},
    {key:'g4-4-14-02-guided-col',a:'2.3',b:4,unit:'L',okSay:'9.2 L. Tenths, trade, then ones.',
      mistakes:[{v:'8.12',text:'12 tenths can\'t stay in one place. Trade 10 of them: write 2 tenths and a little 1 above the ones.'},{v:'8.2',text:'Did you add the little 1 you carried into the ones? 4 × 2 = 8, plus 1.'}]});
}
/* Lesson · Job 2: the weighing table in columns: 4.7 × 3 (14.1) and 2.5 × 6 (15.0 = 15) */
function modelTable(m){
  var a=sub(m),b=sub(m),c=sub(m);
  head(a,'Order 1 · 3 bags of flour, 4.7 kg each');
  head(b,'Order 2 · 6 jugs of milk, 2.5 L each');
  function all(){if(done('g4-4-14-02-table-a')&&done('g4-4-14-02-table-b')&&done('g4-4-14-02-table-c'))setJob('j2',m);}
  OAOKit.columnForm(sub(a),{key:'g4-4-14-02-table-a',a:'4.7',b:3,op:'×',unit:'kg',okSay:'14.1 kg. The ones made 14: a tens digit.',
    mistakes:[{v:'12.21',text:'21 tenths can\'t stay in one place. Trade: 1 tenth stays, and a little 2 goes above the ones.'}],onDone:all});
  OAOKit.columnForm(sub(b),{key:'g4-4-14-02-table-b',a:'2.5',b:6,op:'×',unit:'L',okSay:'15.0 L. Now drop the zero at the end.',onDone:all});
  head(c,'Write the milk with no zero at the end');
  OAOKit.asks(sub(c),'g4-4-14-02-table-c',[{q:'15.0 L =',a:'15',u:'L',m:[{v:'1.5',text:'That moves the point. 15.0 is 15 wholes and 0 tenths: just drop the 0 at the very end.'},{v:'15.0',text:'That is right, but the zero at the end can go. Write it with no zero.'}],hint:'15 wholes and no tenths.',exact:true}],all);
  all();
}
/* Lesson · Job 3: Ana wrote 4 × 2.7 = 8.28. The mat shows 10.8. */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Ana\'s price card: "4 × 2.7 = 8.28 kg. 4 × 2 = 8 and 4 × 7 = 28."';m.appendChild(c);
  OAOKit.groupTray(sub(m),{key:'g4-4-14-02-fix',groups:4,each:'2.7',unit:'kg',plate:'loaf',plates:'loaves',
    todo:'Build <b>4 loaves</b> with <b>2.7 kg</b> each. Put them on the mat, trade, then answer.',
    asks:[{q:'Estimate: 4 × 2.7 is between 8 and',a:'12',u:'kg',hint:'4 × 2 = 8 and 4 × 3 = ?'},
          {q:'The loaves really weigh',a:'10.8',u:'kg',m:[{v:'8.28',text:'That is Ana\'s answer, and it is far from your estimate. 28 tenths make 2 wholes and 8 tenths.'}]}],
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: 2 × 4.6 = 9.2 (Leo says 8.12) */
function modelProve(m){
  OAOKit.groupTray(m,{key:'g4-4-14-02-prove',groups:2,each:'4.6',unit:'',plate:'plate',
    todo:'Build <b>2 plates</b> with <b>4.6</b> on each. Put them on the mat, trade, then answer.',
    asks:[{q:'Estimate: 2 × 4.6 is between 8 and',a:'10',u:'',hint:'2 × 4 = 8 and 2 × 5 = ?'},
          {q:'2 × 4.6 =',a:'9.2',u:'',m:[{v:'8.12',text:'That is Leo\'s answer. 12 tenths make 1 whole and 2 tenths.'}]}]});
}
/* Show What You Know · the optional bonus: two steps (6 × 1.2 = 7.2, then 8 − 7.2 = 0.8) */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): the pie apples</div>'
    +'<p>Each apple pie needs <b>1.2 kg</b> of apples. The class bakes <b>6 pies</b>. They bought an <b>8 kg</b> box of apples.</p>';
  OAOKit.asks(sub(wrap),'g4-4-14-02-bonus',[
    {q:'How many kilograms of apples do the 6 pies need?',a:'7.2',u:'kg',hint:'6 groups of 1 whole and 2 tenths.'},
    {q:'How many kilograms of apples are left over?',a:'0.8',u:'kg',hint:'Start from 8 kg and take away your first answer.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.14.02', key:'g4-4-14-02', title:'Multiplying Decimals by a Whole Number, Part 1', unit:14, level:'Three Silver Bars', standard:'MA.5.NSO.2.4', boss:null,
  problem:{title:'Ones and Tenths',text:'Each job multiplies a weight or an amount with ones and tenths for the class bake sale. Each job below uses today\'s math.',jobWord:'Bake sale job',jobsTitle:'Bake sale jobs'},
  jobs:[
    {id:'j1',t:'Weigh the three bags of apples',w:'Warm-Up · Three Bags of Apples',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Work the weighing table in columns',w:'Lesson · The Weighing Table',go:'#mk-table',tab:'learn',coins:0},
    {id:'j3',t:'Fix Ana\'s price card',w:'Lesson · Ana\'s Price Card',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .gb-plates',i:0,rungs:['1.8 kg is one whole and 8 tenths: one rod and 8 sky-blue pieces on bag 1.',
      'Copy bag 1, put every bag on the mat, then trade ten tenths for a whole, as many times as you can.',
      'With other numbers: 2 bags of 1.6 kg make 2 wholes and 12 tenths, which trade to 3 wholes and 2 tenths: 3.2 kg.']},
    {sel:'#mk-guided .gb-plates',i:0,rungs:['2.3 L is 2 wholes and 3 tenths on pitcher 1.',
      'After the trade, write the tenths digit, and the number of wholes you traded in the small box above the ones.',
      'With other numbers: 1.4 × 3: 12 tenths, write 2 and a little 1; 3 × 1 = 3, plus 1 is 4: 4.2.']},
    {sel:'#mk-table .cw-round',i:0,inside:false,rungs:['Order 1: tenths first. 3 × 7 tenths = 21 tenths.',
      '21 tenths: write 1 in the tenths and a little 2 above the ones. Then 3 × 4 = 12, plus 2.',
      'Order 2: 6 × 5 tenths = 30 tenths: write 0 and a little 3. Then 6 × 2 = 12, plus 3.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Estimate: 4 × 2 = 8 and 4 × 3 = 12. Is 8.28 near that middle?',
      '4 × 7 tenths = 28 tenths. That is 2 wholes and 8 tenths, not 28 in one place.',
      'Then 4 × 1 = 4, plus the 2 wholes you traded.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['Estimate: 3 × 2 = 6 and 3 × 3 = ?',
      'Tenths first: 3 × 8 tenths = 24 tenths. Write 4 and a little 2.',
      'With other numbers: 2 × 1.7: 14 tenths, write 4 and a little 1; 2 + 1 = 3: 3.4.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['How many groups? 6 jugs. How much in each? 1.5 L.',
      '6 × 5 tenths = 30 tenths = 3 wholes. 6 × 1 = 6, plus 3.',
      'The product ends in .0, so drop the zero. With other numbers: 4 × 2.5 = 10.0 = 10.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','bag','bags','plate','rod','whole','tenths','1.8','3','three','same']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','more','trade','heavy','kg']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['cora','felix','atlas','hazel','estimate','tenths','trade','18','54','5.4','rods']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['8.28','28 tenths','one place','did not trade','didn\'t trade','forgot','wrong']},
                                 {label:'the fix',words:['10.8','trade','2 wholes','two wholes','8 tenths','estimate','between']}]},
    'journal-big':{min:12,chips:[{label:'estimate first',words:['estimate','between','about','close']},
                                 {label:'tenths first, then trade',words:['tenths','trade','little','carry','ten','first']},
                                 {label:'an example of your own',words:['.','×','=','kg','L']}]},
    'journal-prove':{min:12,chips:[{label:'your estimate',words:['estimate','between','8','10','about']},
                                   {label:'the answer',words:['9.2','9 wholes','nine wholes']},
                                   {label:'why Leo is wrong',words:['8.12','12 tenths','one place','trade','wrong','not right','one digit']}]}},
  bigIdea:'To multiply a number with ones and tenths by a whole number, estimate first. Multiply the tenths, and trade ten tenths for one whole: write the tenths digit and a little number above the ones. Then multiply the ones and add the little number. In columns the decimal goes on top and the point stays lined up. A zero at the very end can go.',
  words:[{w:'estimate',d:'a careful guess; 3 × 1.8 is between 3 × 1 and 3 × 2'},
         {w:'little number',d:'the small number written above a column: how many you traded into that place, like the 2 wholes from 24 tenths'},
         {w:'trade',d:'swap ten of one piece for one of the next bigger piece, like 10 tenths for 1 whole'},
         {w:'product',d:'the answer to a multiplication; the product of 3 and 1.8 is 5.4'}],
  intendedWrong:['4 × 2.7 = 8.28','3 × 1.9 = 3.27','2 × 4.6 = 8.12','3 × 1.8 is not 3.24'],
  models:{mental:bind(modelMental),think:bind(modelThink),guided:bind(modelGuided),table:bind(modelTable),
          fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/14-02/", "clips": {"4dd47987": "sim-4dd47987.mp3?v=4fb46ee8", "14d5c0ae": "sim-14d5c0ae.mp3?v=854d8191", "dbb05dcc": "sim-dbb05dcc.mp3?v=66b71105", "0df4555f": "sim-0df4555f.mp3?v=78007f89", "d9a8ebef": "sim-d9a8ebef.mp3?v=4dfd2ea1", "aeccb00c": "sim-aeccb00c.mp3?v=0553e708", "ec5bc887": "sim-ec5bc887.mp3?v=0cc88580", "503b70dc": "sim-503b70dc.mp3?v=47e2ae24", "4f5b0bf9": "sim-4f5b0bf9.mp3?v=86bd4296", "2ac20b9d": "sim-2ac20b9d.mp3?v=ed92f652", "49635499": "sim-49635499.mp3?v=512654a1", "3ab644f6": "sim-3ab644f6.mp3?v=c9b83a30", "44d6e265": "sim-44d6e265.mp3?v=f4d452cc", "fdc57dd5": "sim-fdc57dd5.mp3?v=acca1842", "0910b1a8": "joost-0910b1a8.mp3?v=7f81c794", "187eca46": "joost-187eca46.mp3?v=b3bd9e70", "0b479a35": "joost-0b479a35.mp3?v=fe65dd2b", "0882e71f": "joost-0882e71f.mp3?v=1f6ba2bd", "f9ec9c32": "joost-f9ec9c32.mp3?v=79b3122a"}};

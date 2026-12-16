/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/14-04 — edit there, not here */
window.PQ_VIDEO={"lesson": "14.04", "grade": 4, "prefix": "g4math-14-04", "manifestKey": "g4math-14-04", "title": "Dividing Tenths and Hundredths", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: share tenths on the Share Mat (deal them out, break the whole that can't go round), then hundredths, and check by multiplying (produced: Claire + Stevin; Q4, AUDIO PENDING)", "title": "Share It, Break It, Check It", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Break the whole", "tag": "1.8 ÷ 3", "title": "18 tenths into 3 bags", "col": "#1A6B8E", "body": "One whole can't go to 3 bags: break it."}, {"label": "Hundredths", "tag": "0.35 ÷ 7", "title": "35 hundredths into 7", "col": "#C2415B", "body": "Break the tenths, then deal."}], "script": "[Stevin] Goedemorgen. At the mint, one bar of silver becomes many equal coins. Today we share.\n\n[ON SCREEN: Break the whole]\nThe bake sale has 1.8 kg of raisins left. Cora shares them equally into 3 bags. How much goes in each bag?\n\nOn the mat: 1 whole and 8 tenths. Deal the whole? One whole can't go to 3 bags. So break it: drag the whole onto the tenths column, and it becomes 10 tenths. Now there are 18 tenths.\n\nSay it: 18 tenths shared by 3. 18 ÷ 3 = 6. Deal them out, one to each bag, until the mat is empty. Each bag holds 6 tenths: 0.6 kg.\n\nCheck by multiplying: 3 × 0.6 = 1.8. The bags put back together make what we started with.\n\nWatch out: the answer is not 0.06. Check it: 3 × 0.06 is only 0.18.\n\n[ON SCREEN: Hundredths]\nNow 0.35 kg of chocolate chips for 7 cookies. 0.35 is 3 tenths and 5 hundredths. 3 tenths can't go to 7 cookies, so break them: 30 hundredths, and 5 more, 35 hundredths. 35 ÷ 7 = 5, so each cookie gets 5 hundredths: 0.05 kg. Check: 7 × 0.05 = 0.35.\n\nSame fact, a different place. Say it in tenths or hundredths, and the division fact does the rest.\n\n[Stevin] Share it, break it when you must, and check by multiplying. Your turn: granola for two bags."}}};
/* Lesson 4.14.04 · Dividing Tenths and Hundredths · the classical-guide layer (Simon Stevin, pictured at the mint)
   Sharing tenths and hundredths: say it in tenths, use the division fact, keep the place; break a piece that can't go
   round; check by multiplying. Centerpiece: the Share Mat (OAOKit.shareTray), all by hand.
   Windows: a small bar of silver cut into equal coins (the same move as Leo's nuts shared into bags). The IP wins: see
   notes.md. Honest history: De Thiende's fourth rule is dividing; Stevin divided as with whole numbers and then marked
   the quotient. No record that he visited the Dordrecht mint: the windows say "picture him there". */
var CW_DATA = {
  key:'g4-4-14-04', room:'mint',
  place:{t1:'DORDRECHT · 1585'},
  windows:{
    /* Warm-Up opener: a bar of six tenths of a pound, cut into three equal coins. */
    bar:{title:'One Bar, Three Coins', sub:'Sharing a bar of silver', play:'Into the mint',
      alt:'The mint of Holland in Dordrecht. On the counting table, one small tray holds six tenth-pieces, the weight of a silver bar. Beside it stand three empty trays for the coins.',
      people:['sim'],
      objects:[{id:'bar',kind:'plates',x:72,y:86,w:30,h:9,n:1,t:6,name:'the bar'},
               {id:'coins',kind:'plates',x:150,y:86,w:66,h:9,n:3,t:0,name:'3 coins'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'shelf',label:'The silver bars',x:6,y:56,w:56,h:20,zoom:1.6,
         card:'<b class="h">Bars to coins</b>A bar of silver is melted and cut into coins. Every coin must weigh the same.',
         lines:['A bar is cut into coins, and every coin must weigh the same.']},
        {id:'scale',label:'The great scale',x:104,y:44,w:82,h:42,zoom:1.5,
         card:'<b class="h">Checking the coins</b>After cutting, the coins are weighed together. Together they must weigh what the bar weighed.',
         lines:['Together, the coins must weigh what the bar weighed.']}],
      script:[
        {narr:'Picture Simon Stevin at the mint of Holland, in Dordrecht. Until now he multiplied. Today the mint does the opposite: one bar becomes many coins.'},
        {w:'sim',t:'Goedemorgen. My book has a fourth rule: dividing. Today we share one amount into equal parts.'},
        {explore:{need:2}},
        {enter:'joost'},
        {w:'joost',t:'Master, a small bar of six tenths of a pound. The mint-master wants it cut into three coins, all the same weight.'},
        {card:'<b class="h">The mint-master\'s note</b><span class="hand">1 bar: 6 tenths of a pound<br>cut into 3 equal coins<br>each coin: ?</span>'},
        {focus:['bar','coins']},{tags:['bar:name','coins:name']},
        {w:'sim',t:'Six tenths, shared three ways. Deal them out like cards, one to each coin, around and around.',wonder:'Six apples shared by three is two apples each. What is six tenths shared by three?'},
        {prompt:'Each coin will weigh about how much?',save:'predict',choice:[
          {id:'tenths',say:'A few tenths of a pound.',then:[{w:'sim',t:'Maybe. Deal them out and count.'}]},
          {id:'whole',say:'More than a whole pound.',then:[{w:'sim',t:'Hmm. The whole bar is less than one pound. Can a piece of it be more?'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'sim',t:'Good. Share them first, then you will see.'}]}]},
        {w:'sim',t:'The bake sale is packing up its nuts into bags. Try it there.'}],
      end:{task:'Leo has <b>0.6 kg</b> of nuts. Share them into <b>3 bags</b>, then write how much is in each bag.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the mat ↓'}}},

    /* Lesson, before Find and Fix: Joost wrote 4.5 ÷ 9 as 0.05. */
    proof:{title:'Joost Writes It Down', sub:'Five hundredths?', play:'Back to the scale',
      alt:'Joost holds the mint\'s ledger beside a tray with four whole rods and five tenth-pieces and nine empty trays. Stevin looks at the page.',
      people:['sim','joost'],
      objects:[{id:'bar',kind:'plates',x:56,y:86,w:48,h:9,n:1,whole:4,t:5,name:'the bar'},
               {id:'coins',kind:'plates',x:150,y:86,w:90,h:9,n:9,t:0,name:'9 coins'},
               {id:'ledger',kind:'note',x:248,y:92,w:20,h:14,name:'the ledger'}],
      script:[
        {w:'joost',t:'A bigger bar, Master: four pounds and five tenths, cut into nine coins. Forty-five divided by nine is five. I wrote nought point nought five.'},
        {card:'<b class="h">Joost\'s ledger</b><span class="hand">4.5 ÷ 9 = 0.05</span>'},
        {focus:['bar','coins']},{tags:['bar:name','coins:name']},
        {w:'sim',t:'Check it by putting the coins back together. Nine coins of five hundredths make forty-five hundredths. Is that the bar?'},
        {w:'joost',t:'No. The bar was four pounds and five tenths. Forty-five tenths, not hundredths.'},
        {w:'sim',t:'You shared tenths, so each coin holds tenths. Five tenths of a pound.',wonder:'How many tenths are in four wholes and five tenths?'},
        {w:'sim',t:'Strike that line, Joost, and multiply back every time.'}],
      end:{task:'Ana made the same slip on her frosting card. Find her mistake and write the real amount.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to the frosting card ↓'}}},

    /* Show What You Know, at the end: honest history about Stevin's rule for dividing. */
    wrap:{title:'The Coins Weigh the Same', sub:'Stevin\'s fourth rule', play:'Back to the scale',
      alt:'Stevin and Joost at the counting table in the evening light, a row of equal coins beside the great scale.',
      people:['sim','joost'],
      objects:[{id:'coins',kind:'plates',x:96,y:86,w:96,h:9,n:4,t:3,name:'equal coins'}],
      script:[
        {w:'joost',t:'Every coin weighs the same, Master. And put back together, they weigh what the bar weighed.'},
        {w:'sim',t:'That is the check. Dividing undoes multiplying, so multiply back.'},
        {card:'<b class="h">Stevin\'s fourth rule</b><span class="hand">Divide as with whole numbers.<br>Then mark what you counted.<br>21 tenths ÷ 3 = 7 tenths.</span>'},
        {w:'sim',t:'In my book I divide as with whole numbers and then give the answer its mark. Tenths shared stay tenths.'},
        {w:'joost',t:'Tomorrow the mint-master brings a bar with whole pounds and tenths, and a longer way to write it.'},
        {w:'sim',t:'Then we share the wholes first, and write each step down the page.'}],
      end:{lead:'📜 Tenths, shared',task:'You shared tenths and hundredths. Next, there are wholes to share too, written as long division.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'sim',name:'Simon Stevin',role:'Engineer and writer',ride:'gauge',
    hello:'Goedemorgen! Up here if you need me. Today we share.',
    top:'Goedemorgen!',bottom:'Goed gedaan! Well done!',
    decor:[{at:0.45,kind:'thiende',say:'The title page of my book, The Tenth. Its fourth rule is dividing.'}],
    tabs:{
      warmup:{say:'Warm up first. Then we share nuts into bags.',
        ask:[{q:'What does share equally mean?',a:'Every bag gets the same amount, and nothing is left over.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Check every answer by multiplying.',
        ask:[{q:'How do I check?',a:'Multiply your answer by the number of groups. You should get back the amount you started with.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Quick facts: division, and breaking a piece into ten.',
        ask:[{q:'How many tenths are in 1.4?',a:'One whole is 10 tenths, and 4 more: 14 tenths.'}]},
      {sel:'#mk-mental',say:'Think of the times fact that goes with it.',
        ask:[{q:'Why use a times fact?',a:'Division undoes multiplication. If 8 × 6 = 48, then 48 ÷ 8 = 6.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s packing jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Deal the tenths out like cards.',
        ask:[{q:'How do I deal one to every bag?',a:'Drag a piece onto the yellow strip above the bags. Each bag gets one.'},
             {q:'Can I put one in a single bag?',a:'Yes. Drag the piece onto that bag.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Your turn. One whole, two bags.',
        ask:[{q:'How do I break the whole?',a:'Drag the whole rod onto the tenths column. It becomes 10 tenths.'}]},
      {sel:'#mk-key',say:'These are my rules for sharing tenths.',
        ask:[{q:'Why check by multiplying?',a:'If every bag is the same, the bags together must make what you started with.'}]},
      {sel:'#mk-worked',say:'One fact, three places. Read across.',
        ask:[{q:'Why is every answer a 3?',a:'Each row is 6 of something shared by 2. Only the size of the something changes.'}]},
      {sel:'#mk-table',say:'Same fact, a new place each time.',
        ask:[{q:'How do I start?',a:'Say it: 3.2 is 32 tenths. 32 ÷ 4 = 8, so 8 tenths.'}]},
      {sel:'#mk-fix',say:'Ana wrote hundredths for tenths. Can you find it?',
        ask:[{q:'How do I catch it?',a:'Multiply back: 8 × 0.06 = 0.48, not 4.8. That shows the place is wrong.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Say it in tenths, use the fact, break a piece if you must, and check by multiplying.'}]},
      {sel:'#mk-prove',say:'Prove it! Is Leo right?',
        ask:[{q:'What makes a good proof?',a:'Share it on the mat. Say what you did with the whole, and check by multiplying.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}

/* Warm-Up · Mental Math: think multiplication (division facts: Grade 3) */
function modelMental(m){
  OAOKit.mentalMath(m,{key:'g4-4-14-04-mm',name:'Think Multiplication',
    how:'To divide, ask: what times the divisor gives the number?',
    example:{q:'24 ÷ 4 = ?',steps:['4 × what = 24?','4 × 6 = 24.','So 24 ÷ 4 = 6.']},
    problems:[{q:'35 ÷ 5 = ?',a:7,hint:'5 × what = 35?'},
              {q:'48 ÷ 8 = ?',a:6,hint:'8 × what = 48?'},
              {q:'63 ÷ 7 = ?',a:9,hint:'7 × what = 63?'}]});
}
/* Warm-Up · Think: 0.6 kg into 3 bags (0.2 kg) */
function modelThink(m){
  OAOKit.shareTray(m,{key:'g4-4-14-04-think',groups:3,amount:'0.6',unit:'kg',bag:'bag',
    todo:'<b>Bags of nuts.</b> Leo has <b>0.6 kg</b> of nuts. Share them equally into <b>3 bags</b>.',
    q:'In each bag:',answer:'0.2',
    mistakes:[{v:'2',text:'2 kg in one small bag? The whole bowl is less than 1 kg. Look in one bag: 2 tenths.'},{v:'0.02',text:'0.02 is 2 hundredths, a pinch. Each bag holds 2 sky-blue tenths.'}],
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-14-04-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={tenths:'Before you shared, you thought each coin would be a few tenths. You were right!',
            whole:'Before you shared, you thought each coin would be more than a whole pound.',
            unsure:'Before you shared, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 Three bags, checked</div>'
    +'<p style="text-align:center;font-weight:800;">6 tenths ÷ 3 = 2 tenths in each bag: <b>0.2 kg</b>. Check: 3 × 0.2 = 0.6. ✓</p>'
    +'<p class="cw-same-q"><b>Think:</b> 6 ÷ 3 = 2. Why does the same fact work for tenths?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-14-04-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Simon Stevin:</b> '+PRED[pr.id]+' A share of something smaller than a whole is smaller still. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'sim',true);}
  (function wait(){if(done('g4-4-14-04-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: 1.4 kg into 2 bags (0.7 kg): the whole must be broken */
function modelGuided(m){
  OAOKit.shareTray(m,{key:'g4-4-14-04-guided',groups:2,amount:'1.4',unit:'kg',bag:'bag',
    todo:'<b>Your turn.</b> Share <b>1.4 kg</b> of granola equally into <b>2 bags</b>.',
    asks:[{q:'In each bag:',a:'0.7',u:'kg',m:[{v:'0.07',text:'Check it: 2 × 0.07 = 0.14, not 1.4. Each bag holds 7 tenths.'},{v:'7',text:'7 kg is more than the whole amount. Each bag holds 7 sky-blue tenths.'}]},
          {q:'Check: 2 × your answer =',a:'1.4',u:'kg',hint:'Multiply 2 by what is in one bag.'}]});
}
/* Lesson · Job 2: the packing list: 3.2 ÷ 4, 0.32 ÷ 4, 2.7 ÷ 3, 0.27 ÷ 3 */
function modelTable(m){
  OAOKit.asks(sub(m),'g4-4-14-04-table',[
    {q:'32 ÷ 4 = 8, so 3.2 ÷ 4 =',a:'0.8',m:[{v:'0.08',text:'3.2 is 32 tenths, not hundredths. 32 tenths ÷ 4 = 8 tenths.'},{v:'8',text:'8 is far more than 3.2. You shared tenths: 8 tenths.'}],hint:'3.2 is 32 tenths.'},
    {q:'0.32 ÷ 4 =',a:'0.08',m:[{v:'0.8',text:'0.32 is 32 hundredths. Check: 4 × 0.8 = 3.2, not 0.32.'}],hint:'0.32 is 32 hundredths.'},
    {q:'27 ÷ 3 = 9, so 2.7 ÷ 3 =',a:'0.9',m:[{v:'0.09',text:'2.7 is 27 tenths. 27 tenths ÷ 3 = 9 tenths.'}],hint:'2.7 is 27 tenths.'},
    {q:'0.27 ÷ 3 =',a:'0.09',m:[{v:'0.9',text:'0.27 is 27 hundredths. Check: 3 × 0.9 = 2.7, not 0.27.'}],hint:'0.27 is 27 hundredths.'}],
    function(){setJob('j2',m);});
  if(done('g4-4-14-04-table'))setJob('j2',m);
}
/* Lesson · Job 3: Ana wrote 4.8 ÷ 8 = 0.06. The mat shows 0.6. */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Ana\'s frosting card: "4.8 ÷ 8 = 0.06 kg on each cake"';m.appendChild(c);
  OAOKit.shareTray(sub(m),{key:'g4-4-14-04-fix',groups:8,amount:'4.8',unit:'kg',bag:'cake',
    todo:'Share <b>4.8 kg</b> of frosting equally among <b>8 cakes</b>. Break the wholes first: 4 wholes can\'t go round 8 cakes.',
    asks:[{q:'On each cake:',a:'0.6',u:'kg',m:[{v:'0.06',text:'That is Ana\'s answer. Check: 8 × 0.06 = 0.48, not 4.8. Each cake holds 6 tenths.'}]},
          {q:'Check: 8 × your answer =',a:'4.8',u:'kg',hint:'8 groups of 6 tenths.'}],
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: 1.2 ÷ 6 = 0.2 (Leo says it can't be done) */
function modelProve(m){
  OAOKit.shareTray(m,{key:'g4-4-14-04-prove',groups:6,amount:'1.2',unit:'',bag:'bag',
    todo:'Share <b>1.2</b> equally into <b>6 bags</b>.',
    asks:[{q:'1.2 ÷ 6 =',a:'0.2',u:'',m:[{v:'0.02',text:'Check: 6 × 0.02 = 0.12, not 1.2. Each bag holds 2 tenths.'},{v:'2',text:'2 is more than the whole amount. Each bag holds 2 tenths.'}]},
          {q:'Check: 6 × your answer =',a:'1.2',u:'',hint:'6 groups of 2 tenths.'}]});
}
/* Show What You Know · the optional bonus: two steps (1.8 ÷ 6 = 0.3, then 2 × 0.3 = 0.6) */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): the pretzel bags</div>'
    +'<p>There is <b>1.8 kg</b> of pretzels left. Felix shares it equally into <b>6 bags</b>. Then Hazel buys <b>2</b> of the bags.</p>';
  OAOKit.asks(sub(wrap),'g4-4-14-04-bonus',[
    {q:'How much is in one bag?',a:'0.3',u:'kg',m:[{v:'0.03',text:'1.8 is 18 tenths. 18 tenths ÷ 6 = 3 tenths.'}],hint:'1.8 is 18 tenths.'},
    {q:'How much do Hazel\'s 2 bags hold?',a:'0.6',u:'kg',hint:'2 groups of your first answer.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.14.04', key:'g4-4-14-04', title:'Dividing Tenths and Hundredths', unit:14, level:'One Bar, Three Coins', standard:'MA.5.NSO.2.4', boss:null,
  problem:{title:'Share It Equally',text:'Each job shares an amount of tenths or hundredths equally as the bake sale packs up. Each job below uses today\'s math.',jobWord:'Packing job',jobsTitle:'Packing jobs'},
  jobs:[
    {id:'j1',t:'Share the nuts into bags',w:'Warm-Up · Bags of Nuts',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Fill in the packing list',w:'Lesson · Same Fact, New Place',go:'#mk-table',tab:'learn',coins:0},
    {id:'j3',t:'Fix Ana\'s frosting card',w:'Lesson · Ana\'s Frosting Card',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .sh-bags',i:0,rungs:['Drag a sky-blue tenth onto the yellow strip: every bag gets one.',
      'Keep dealing until the mat is empty. Then count the tenths in one bag.',
      'With other numbers: 0.8 shared into 4 bags is 2 tenths each, 0.2.']},
    {sel:'#mk-guided .sh-bags',i:0,rungs:['One whole can\'t go to 2 bags. Drag the whole rod onto the tenths column to break it.',
      'Now there are 14 tenths. Deal them out two at a time, one to each bag.',
      'With other numbers: 1.8 shared by 2 is 18 tenths ÷ 2 = 9 tenths, 0.9.']},
    {sel:'#mk-table .u13-asks',i:0,inside:false,rungs:['Say it in tenths: 3.2 is 32 tenths.',
      '32 ÷ 4 = 8, so 32 tenths ÷ 4 = 8 tenths. Write 8 tenths as a decimal.',
      'With other numbers: 1.8 shared by 2 is 18 tenths ÷ 2, which is 9 tenths, 0.9.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Multiply back: 8 × 0.06 = ? Is that 4.8?',
      '4.8 is 48 tenths. 48 ÷ 8 = 6, so each cake gets 6 tenths.',
      'Tenths go in the first place after the point: 0.6, not 0.06.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['Say it in hundredths: 0.36 is 36 hundredths.',
      '36 ÷ 4 = 9, so each share is 9 hundredths.',
      'With other numbers: 0.63 shared by 7 is 63 hundredths ÷ 7, which is 9 hundredths, 0.09. Check: 7 × 0.09 = 0.63.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['How many cups? 8. How much to share? 2.4 L.',
      '2.4 is 24 tenths. 24 ÷ 8 = 3.',
      'With other numbers: 1.6 L into 8 cups is 16 tenths ÷ 8 = 2 tenths, 0.2 L.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','nuts','bags','bag','tenth','tenths','0.6','3','three','share','pieces']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','each','equal','less','more','kg']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['felix','hazel','atlas','cora','tenths','deal','6 ÷ 3','0.2','multiply','backward','sense']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['0.06','hundredths','second place','wrong','too small','tiny','0.48']},
                                 {label:'the fix',words:['0.6','6 tenths','48 tenths','tenths','check','multiply','8 × 0.6']}]},
    'journal-big':{min:12,chips:[{label:'say it in tenths or hundredths',words:['tenths','hundredths','say','place']},
                                 {label:'break and share',words:['break','share','deal','equal','ten','smaller']},
                                 {label:'check by multiplying',words:['check','multiply','×','back']}]},
    'journal-prove':{min:12,chips:[{label:'what you did with the whole',words:['break','broke','10 tenths','ten tenths','12 tenths','smaller']},
                                   {label:'the answer',words:['0.2','2 tenths','two tenths']},
                                   {label:'the check',words:['6 × 0.2','check','multiply','1.2','wrong','can be done']}]}},
  bigIdea:'To share tenths or hundredths, say the amount in tenths or hundredths: 0.6 ÷ 3 is 6 tenths ÷ 3. Use the division fact and keep the place: 2 tenths, 0.2. If a piece can\'t go around, break it into ten smaller pieces and keep sharing. Check by multiplying: the number of groups times one group is the amount you started with.',
  words:[{w:'share',d:'split an amount so every group gets the same and nothing is left over'},
         {w:'divide',d:'share an amount into equal groups; 0.6 ÷ 3 means share 0.6 into 3 equal groups'},
         {w:'break',d:'swap one piece for ten of the next smaller piece; 1 whole breaks into 10 tenths'},
         {w:'check by multiplying',d:'multiply one group by the number of groups; you should get back the amount you started with'}],
  intendedWrong:['4.8 ÷ 8 = 0.06','4.5 ÷ 9 = 0.05','1.6 ÷ 2 is not 0.08'],
  models:{mental:bind(modelMental),think:bind(modelThink),guided:bind(modelGuided),table:bind(modelTable),
          fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/14-04/", "clips": {"cc64a8c2": "sim-cc64a8c2.mp3?v=c6d04b70", "0dd16953": "sim-0dd16953.mp3?v=1afe5140", "63fb1e5e": "sim-63fb1e5e.mp3?v=007ba69c", "494449f7": "sim-494449f7.mp3?v=2db29e9a", "df561465": "sim-df561465.mp3?v=03d89dea", "5bbf1432": "sim-5bbf1432.mp3?v=e30390ea", "9934bf29": "sim-9934bf29.mp3?v=a9f6c499", "1d391afe": "sim-1d391afe.mp3?v=f5e23320", "86df0946": "sim-86df0946.mp3?v=6e596f9b", "f2987583": "sim-f2987583.mp3?v=39d0c516", "2812aeb4": "sim-2812aeb4.mp3?v=fe606a67", "d8e8c184": "sim-d8e8c184.mp3?v=fdd4b299", "722feba9": "sim-722feba9.mp3?v=be0ab9c9", "76ebf5b1": "sim-76ebf5b1.mp3?v=051f647f", "ee740c2c": "joost-ee740c2c.mp3?v=e983eeb9", "a39bc1bb": "joost-a39bc1bb.mp3?v=a21ccb0e", "9fff5e2f": "joost-9fff5e2f.mp3?v=97777e27", "afbdb280": "joost-afbdb280.mp3?v=2a704632", "0cdd25c0": "joost-0cdd25c0.mp3?v=2d387080"}};

/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/14-05 — edit there, not here */
window.PQ_VIDEO={"lesson": "14.05", "grade": 4, "prefix": "g4math-14-05", "manifestKey": "g4math-14-05", "title": "Dividing Decimals by a Whole Number, Part 1", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: share ones and tenths on the Share Mat, break the leftover ones, and write the same steps as long division; then a 0 on top when the ones can't go round (produced: Claire + Stevin; Q4, AUDIO PENDING)", "title": "Share, Break, Bring Down", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Leftover ones", "tag": "5.6 ÷ 4", "title": "1 each, 1 left: break it", "col": "#1A6B8E", "body": "16 tenths ÷ 4 = 4 tenths."}, {"label": "A zero on top", "tag": "5.4 ÷ 6", "title": "5 ones can't go round 6", "col": "#C2415B", "body": "0 on top, then 54 tenths ÷ 6."}], "script": "[Stevin] Goedemorgen. At the mint, a bar is cut into equal coins, and not one grain of silver is thrown away. Today we share the leftovers.\n\n[ON SCREEN: Leftover ones]\nThe bake sale has 5.6 kg of cookies left. Felix packs them equally into 4 boxes.\n\nEstimate first: 4 × 1 = 4 and 4 × 2 = 8, so each box gets between 1 kg and 2 kg.\n\nOn the mat, share the ones: 5 ones, 4 boxes. Each box gets 1. In long division, write 1 on top, over the ones. 4 × 1 = 4 used. 5 take away 4: 1 one is left over.\n\nOne whole can't go to 4 boxes. Break it into 10 tenths. On paper, bring down the 6: now there are 16 tenths.\n\nShare the tenths: 16 ÷ 4 = 4. Write 4 on top, over the tenths, with the point right above the point. 4 × 4 = 16 used, 0 left. Each box gets 1.4 kg. Between 1 and 2.\n\nCheck by multiplying: 4 × 1.4 = 5.6.\n\nWatch out: 1.1 is not the answer. That throws away the leftover one. Check it: 4 × 1.1 is only 4.4.\n\n[ON SCREEN: A zero on top]\nNow 5.4 kg into 6 boxes. 5 ones can't go round 6 boxes. Write 0 on top for the ones. 0 used, 5 left. Break them: 50 tenths, and bring down the 4: 54 tenths. 54 ÷ 6 = 9. Each box gets 0.9 kg.\n\n[Stevin] Share, break the leftovers, bring down, and check. Your turn: dough in four bowls."}}};
/* Lesson 4.14.05 · Dividing Decimals by a Whole Number, Part 1 · the classical-guide layer (Simon Stevin, pictured at the mint)
   Ones and tenths shared: estimate, share the ones, break the leftover ones into tenths, share the tenths, check.
   Centerpiece: the Share Mat linked to the long division form (OAOKit.shareDiv): share by hand, then write the same steps.
   Windows: a bar of five pounds and seven tenths cut into three coins (the same move as Leo's apples). The IP wins: see
   notes.md. Honest history: De Thiende divides as with whole numbers (57 ÷ 3 = 19) and marks the quotient (tenths).
   Long division written in steps is older than Stevin. No record that he visited the Dordrecht mint. */
var CW_DATA = {
  key:'g4-4-14-05', room:'mint',
  place:{t1:'DORDRECHT · 1585'},
  windows:{
    /* Warm-Up opener: a bar of 5 pounds and 7 tenths, cut into 3 equal coins: two pounds are left over after the first share. */
    ingot:{title:'Two Pounds Left Over', sub:'Sharing a bar with wholes', play:'Into the mint',
      alt:'The mint of Holland in Dordrecht. On the counting table, one tray holds five whole rods and seven tenth-pieces, the weight of a silver bar. Beside it stand three empty trays for the coins.',
      people:['sim'],
      objects:[{id:'bar',kind:'plates',x:52,y:86,w:60,h:9,n:1,whole:5,t:7,name:'the bar'},
               {id:'coins',kind:'plates',x:150,y:86,w:72,h:9,n:3,t:0,name:'3 coins'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'box',label:'The strongbox',x:226,y:100,w:44,h:34,zoom:1.6,
         card:'<b class="h">Nothing goes missing</b>Every grain of silver is counted. Silver left over is never thrown away.',
         lines:['Every grain of silver is counted. None is thrown away.']},
        {id:'scale',label:'The great scale',x:104,y:44,w:82,h:42,zoom:1.5,
         card:'<b class="h">The check</b>The coins together must weigh what the bar weighed.',
         lines:['The coins together must weigh what the bar weighed.']}],
      script:[
        {narr:'Picture Simon Stevin at the mint of Holland, in Dordrecht. Today\'s bar has whole pounds and tenths, and it must be cut into three equal coins.'},
        {w:'sim',t:'Goedemorgen. Yesterday every piece could go round. Today some wholes will be left over.'},
        {explore:{need:2}},
        {enter:'joost'},
        {w:'joost',t:'Master, a bar of five pounds and seven tenths. Three coins. Each coin gets one pound, and then two pounds are left over.'},
        {card:'<b class="h">The mint-master\'s note</b><span class="hand">1 bar: 5 pounds, 7 tenths<br>cut into 3 equal coins<br>each coin: ?</span>'},
        {focus:['bar','coins']},{tags:['bar:name','coins:name']},
        {w:'sim',t:'Two pounds can\'t go to three coins. But two pounds are twenty tenths. Those can.',wonder:'Twenty tenths and the seven tenths on the bar. How many tenths is that?'},
        {prompt:'Each coin will weigh…',save:'predict',choice:[
          {id:'between',say:'Between 1 and 2 pounds.',then:[{w:'sim',t:'Maybe. Three coins of one pound is three. Three of two pounds is six.'}]},
          {id:'two',say:'More than 2 pounds.',then:[{w:'sim',t:'Hmm. Three coins of two pounds would be six. The bar is less.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'sim',t:'Good. Share it first, then you will see.'}]}]},
        {w:'sim',t:'The bake sale has leftover apples to share. Try it there.'}],
      end:{task:'There is <b>5.7 kg</b> of apples. Share them into <b>3 bags</b>, then write how much is in each bag.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the mat ↓'}}},

    /* Lesson, before Find and Fix: Joost forgot the leftover whole (7.8 ÷ 3 written 2.2). */
    proof:{title:'Joost Writes It Down', sub:'A pound gone missing', play:'Back to the scale',
      alt:'Joost holds the mint\'s ledger beside a tray with seven whole rods and eight tenth-pieces and three empty trays. Stevin looks at the page.',
      people:['sim','joost'],
      objects:[{id:'bar',kind:'plates',x:52,y:86,w:70,h:9,n:1,whole:7,t:8,name:'the bar'},
               {id:'coins',kind:'plates',x:150,y:86,w:72,h:9,n:3,t:0,name:'3 coins'},
               {id:'ledger',kind:'note',x:248,y:92,w:20,h:14,name:'the ledger'}],
      script:[
        {w:'joost',t:'Seven pounds and eight tenths into three coins, Master. Seven divided by three is two. Eight divided by three is two. I wrote two point two.'},
        {card:'<b class="h">Joost\'s ledger</b><span class="hand">7.8 ÷ 3 = 2.2</span>'},
        {focus:['bar','coins']},{tags:['bar:name','coins:name']},
        {w:'sim',t:'Put the coins back on the scale. Three coins of two pounds and two tenths make six pounds and six tenths. The bar was seven and eight.'},
        {w:'joost',t:'A pound and two tenths are missing. The pound left over after the wholes. I never broke it.'},
        {w:'sim',t:'Break the leftover pound into ten tenths, and share those too. Then check by multiplying.',wonder:'Ten tenths and eight more. How many tenths go to each coin?'},
        {w:'sim',t:'Strike that line, Joost, and write it again.'}],
      end:{task:'Ana forgot the leftovers on her card too. Find her mistake and write the real amount.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to the leftover card ↓'}}},

    /* Show What You Know, at the end: honest history about long division. */
    wrap:{title:'Nothing Left Over', sub:'Stevin\'s way to divide', play:'Back to the scale',
      alt:'Stevin and Joost at the counting table in the evening light, three equal coins beside the great scale.',
      people:['sim','joost'],
      objects:[{id:'coins',kind:'plates',x:96,y:86,w:96,h:9,n:3,whole:2,t:4,name:'equal coins'}],
      script:[
        {w:'joost',t:'The coins balance the bar, Master. Every leftover pound was broken and shared.'},
        {w:'sim',t:'Long division is older than my book. Merchants wrote their steps down the page long before me.'},
        {card:'<b class="h">Stevin\'s way</b><span class="hand">5.7 is 57 tenths.<br>57 ÷ 3 = 19.<br>19 tenths = 1.9</span>'},
        {w:'sim',t:'My book only adds this: divide as with whole numbers, then mark what you counted. Tenths shared stay tenths.'},
        {w:'joost',t:'Tomorrow the mint-master weighs to the hundredth again.'},
        {w:'sim',t:'Then one more place to share, and one more break.'}],
      end:{lead:'📜 Leftovers, shared',task:'You shared ones and tenths in long division. Next, the amounts have hundredths too.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'sim',name:'Simon Stevin',role:'Engineer and writer',ride:'gauge',
    hello:'Goedemorgen! Up here if you need me. Today we share the leftovers.',
    top:'Goedemorgen!',bottom:'Goed gedaan! Well done!',
    decor:[{at:0.45,kind:'thiende',say:'The title page of my book, The Tenth. Divide as with whole numbers, then mark the answer.'}],
    tabs:{
      warmup:{say:'Warm up first. Then we share the last of the apples.',
        ask:[{q:'What is a leftover?',a:'What is still on the mat after every group got the same amount.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Estimate, share, break, check.',
        ask:[{q:'How do I check?',a:'Multiply your answer by the number of groups. You should get back the amount you started with.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Quick facts with leftovers, and breaking ones into tenths.',
        ask:[{q:'How many tenths are 2 ones?',a:'Each one is 10 tenths, so 2 ones are 20 tenths.'}]},
      {sel:'#mk-mental',say:'Split the number into two parts you can each divide.',
        ask:[{q:'How do I pick the parts?',a:'Pick a part that is easy to divide, like 60 for ÷ 6. Then divide what is left.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s leftover jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Deal the wholes first. Then look at what is left.',
        ask:[{q:'What do I do with the 2 leftover wholes?',a:'Break them: drag a whole onto the tenths column. It becomes 10 tenths.'},
             {q:'How do I deal one to every bag?',a:'Drag a piece onto the yellow strip above the bags.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Your turn. The mat first, then the long division.',
        ask:[{q:'How do I bring a digit down?',a:'Drag it from the top row down into the yellow box next to what is left.'}]},
      {sel:'#mk-key',say:'These are my rules for long division.',
        ask:[{q:'Where does the point go on top?',a:'Right above the point in the amount you are sharing.'}]},
      {sel:'#mk-worked',say:'Read this one slowly. Watch the 0 on top.',
        ask:[{q:'Why is there a 0 on top?',a:'3 ones can\'t go round 5 jars, so each jar gets 0 ones. The 3 ones break into tenths.'}]},
      {sel:'#mk-table',say:'Two shares, in long division.',
        ask:[{q:'What if the ones can\'t go round?',a:'Write 0 on top for the ones. 0 used, and all the ones are left to break.'}]},
      {sel:'#mk-fix',say:'Ana forgot something. Can you find it?',
        ask:[{q:'How do I catch it?',a:'Multiply back: 3 × 2.1 = 6.3, not 8.4. Some pretzels went missing.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Share the ones, break the leftovers, share the tenths, and check by multiplying.'}]},
      {sel:'#mk-prove',say:'Prove it! Is Leo right?',
        ask:[{q:'What makes a good proof?',a:'Share it on the mat, say what happened to the leftover ones, and multiply back.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function head(m,text){var h=document.createElement('h5');h.className='cw-round';h.innerHTML=text;m.appendChild(h);return h;}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}

/* Warm-Up · Mental Math: split the number to divide (whole numbers: Unit 5) */
function modelMental(m){
  OAOKit.mentalMath(m,{key:'g4-4-14-05-mm',name:'Split to Divide',
    how:'Split the number into two parts you can each divide. Divide each part, then add.',
    example:{q:'78 ÷ 6 = ?',steps:['78 = 60 + 18.','60 ÷ 6 = 10 and 18 ÷ 6 = 3.','10 + 3 = 13.']},
    problems:[{q:'84 ÷ 4 = ?',a:21,hint:'80 ÷ 4 and 4 ÷ 4.'},
              {q:'96 ÷ 3 = ?',a:32,hint:'90 ÷ 3 and 6 ÷ 3.'},
              {q:'75 ÷ 5 = ?',a:15,hint:'50 ÷ 5 and 25 ÷ 5.'}]});
}
/* Warm-Up · Think: 5.7 kg into 3 bags (1.9 kg): the 2 leftover wholes break into tenths */
function modelThink(m){
  OAOKit.shareTray(m,{key:'g4-4-14-05-think',groups:3,amount:'5.7',unit:'kg',bag:'bag',
    todo:'<b>The last of the apples.</b> Share <b>5.7 kg</b> equally into <b>3 bags</b>.',
    q:'In each bag:',answer:'1.9',
    mistakes:[{v:'1.2',text:'That forgets the 2 leftover wholes. Look in one bag: 1 whole and 9 tenths.'},{v:'19',text:'19 kg is more than all the apples. Each bag holds 1 whole and 9 tenths.'}],
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-14-05-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={between:'Before you shared, you thought each coin would be between 1 and 2 pounds. You were right!',
            two:'Before you shared, you thought each coin would be more than 2 pounds.',
            unsure:'Before you shared, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 Three bags, checked</div>'
    +'<p style="text-align:center;font-weight:800;">1 whole each, 2 wholes left → 20 tenths + 7 tenths = 27 tenths → 9 tenths each: <b>1.9 kg</b>. Check: 3 × 1.9 = 5.7. ✓</p>'
    +'<p class="cw-same-q"><b>Think:</b> what would have happened to the apples if you never broke the 2 leftover wholes?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-14-05-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Simon Stevin:</b> '+PRED[pr.id]+' 1.9 is between 1 and 2. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'sim',true);}
  (function wait(){if(done('g4-4-14-05-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: 7.2 ÷ 4 (1.8) on the mat, then the same steps as long division */
function modelGuided(m){
  var a=sub(m),b=sub(m);
  OAOKit.shareDiv(a,b,{key:'g4-4-14-05-guided',groups:4,amount:'7.2',unit:'kg',bag:'bowl',
      todo:'<b>Your turn.</b> Share <b>7.2 kg</b> of dough equally into <b>4 bowls</b>. Then write it as long division.'},
    {key:'g4-4-14-05-guided-ld',a:'7.2',b:4,unit:'kg',okSay:'1.8 kg in each bowl. Check: 4 × 1.8 = 7.2.',
      mistakes:[{v:'1.2',text:'That forgets the 3 leftover ones. Break them into 30 tenths and bring down the 2: 32 tenths.'}]});
}
/* Lesson · Job 2: long division: 9.6 ÷ 4 (2.4) and 4.2 ÷ 6 (0.7, a 0 on top) */
function modelTable(m){
  var a=sub(m),b=sub(m);
  head(a,'Share 1 · 9.6 kg of flour into 4 tubs');
  head(b,'Share 2 · 4.2 L of juice into 6 jugs');
  function all(){if(done('g4-4-14-05-table-a')&&done('g4-4-14-05-table-b'))setJob('j2',m);}
  OAOKit.longDiv(sub(a),{key:'g4-4-14-05-table-a',a:'9.6',b:4,unit:'kg',okSay:'2.4 kg in each tub. Check: 4 × 2.4 = 9.6.',
    mistakes:[{v:'2.1',text:'That forgets the leftover one. 9 ones shared by 4 is 2 each, and 1 is left: break it into 10 tenths and bring down the 6.'}],onDone:all});
  OAOKit.longDiv(sub(b),{key:'g4-4-14-05-table-b',a:'4.2',b:6,unit:'L',okSay:'0.7 L in each jug. The 0 on top says no whole liters.',
    mistakes:[{v:'7',text:'The 7 is tenths: write 0 on top for the ones, then the point, then 7.'}],onDone:all});
  all();
}
/* Lesson · Job 3: Ana wrote 8.4 ÷ 3 = 2.1. The mat shows 2.8. */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Ana\'s leftover card: "8.4 ÷ 3 = 2.1. 8 ÷ 3 is 2, and 4 ÷ 3 is 1."';m.appendChild(c);
  OAOKit.shareTray(sub(m),{key:'g4-4-14-05-fix',groups:3,amount:'8.4',unit:'kg',bag:'tin',
    todo:'Share <b>8.4 kg</b> of pretzels equally into <b>3 tins</b>.',
    asks:[{q:'In each tin:',a:'2.8',u:'kg',m:[{v:'2.1',text:'That is Ana\'s answer. Check: 3 × 2.1 = 6.3, not 8.4. She forgot the 2 leftover wholes.'}]},
          {q:'Check: 3 × your answer =',a:'8.4',u:'kg',hint:'3 groups of 2 wholes and 8 tenths.'}],
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: 6.4 ÷ 4 = 1.6 (Leo says 1.1) */
function modelProve(m){
  OAOKit.shareTray(m,{key:'g4-4-14-05-prove',groups:4,amount:'6.4',unit:'',bag:'bag',
    todo:'Share <b>6.4</b> equally into <b>4 bags</b>.',
    asks:[{q:'6.4 ÷ 4 =',a:'1.6',u:'',m:[{v:'1.1',text:'That is Leo\'s answer. Check: 4 × 1.1 = 4.4, not 6.4. The 2 leftover ones went missing.'}]},
          {q:'Check: 4 × your answer =',a:'6.4',u:'',hint:'4 groups of 1 whole and 6 tenths.'}]});
}
/* Show What You Know · the optional bonus: two steps (5.1 ÷ 3 = 1.7, then 2 × 1.7 = 3.4) */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): the lemonade jugs</div>'
    +'<p>There is <b>5.1 L</b> of lemonade left. Cora pours it equally into <b>3 jugs</b>. Then 2 jugs go to the teachers\' room.</p>';
  OAOKit.asks(sub(wrap),'g4-4-14-05-bonus',[
    {q:'How much is in one jug?',a:'1.7',u:'L',m:[{v:'1.1',text:'5 ÷ 3 is 1 with 2 left over. Break the 2 ones: 21 tenths ÷ 3.'}],hint:'5 ones ÷ 3, then break the leftovers.'},
    {q:'How much goes to the teachers\' room?',a:'3.4',u:'L',hint:'2 groups of your first answer.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.14.05', key:'g4-4-14-05', title:'Dividing Decimals by a Whole Number, Part 1', unit:14, level:'Two Pounds Left Over', standard:'MA.5.NSO.2.4', boss:null,
  problem:{title:'Share the Leftovers',text:'Each job shares an amount with ones and tenths equally. Each job below uses today\'s math.',jobWord:'Leftover job',jobsTitle:'Leftover jobs'},
  jobs:[
    {id:'j1',t:'Share the last of the apples',w:'Warm-Up · The Last of the Apples',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Work the leftover table in long division',w:'Lesson · The Leftover Table',go:'#mk-table',tab:'learn',coins:0},
    {id:'j3',t:'Fix Ana\'s leftover card',w:'Lesson · Ana\'s Leftover Card',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .sh-bags',i:0,rungs:['Drag a whole onto the yellow strip: every bag gets one.',
      'Two wholes are left: they can\'t go round 3 bags. Drag each onto the tenths column to break it, then keep dealing tenths.',
      'With other numbers: 4.5 into 3 bags is 1 whole each, then 15 tenths ÷ 3 = 5 tenths: 1.5.']},
    {sel:'#mk-guided .sh-bags',i:0,rungs:['Deal the wholes first: one round. Then 3 wholes are left.',
      'Break the 3 wholes into 30 tenths. With the 2 tenths, that is 32 tenths to deal.',
      'With other numbers: 5.2 into 2 bowls is 2 wholes each, 1 left, then 12 tenths ÷ 2 = 6: 2.6.']},
    {sel:'#mk-table .cw-round',i:0,inside:false,rungs:['Share 1: 9 ones shared by 4 is 2 each. 4 × 2 = 8 used. 1 left.',
      'Bring down the 6: 16 tenths. 16 ÷ 4 = 4.',
      'Share 2: 4 ones can\'t go round 6 jugs. Write 0 on top, 0 used, 4 left. Bring down the 2: 42 tenths.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Multiply back: 3 × 2.1 = ? Is that 8.4?',
      '8 wholes shared by 3 is 2 each, and 2 wholes are left. Those 2 wholes are 20 tenths.',
      '20 tenths and 4 more are 24 tenths. 24 ÷ 3 = 8.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['6 ones can\'t go round 7 groups. Write 0 on top for the ones.',
      'Break the 6 ones: 60 tenths and 3 more, 63 tenths. 63 ÷ 7 = ?',
      'With other numbers: 2.4 ÷ 6 = 0.4. Check: 6 × 0.4 = 2.4.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['7 pieces. 9.8 m to share.',
      '9 ones ÷ 7 = 1 with 2 left. 2 ones and 8 tenths are 28 tenths.',
      'With other numbers: 6.9 m into 3 pieces is 2.3 m each.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','apples','bags','wholes','tenths','5.7','3','three','left','share']},
                                   {label:'I wonder',words:['wonder','how','why','what','if','left over','leftover','break','each','more','less']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['cora','felix','atlas','hazel','estimate','break','tenths','27','1.9','57','left']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'what Ana forgot',words:['forgot','leftover','left over','2 wholes','two wholes','left','6.3']},
                                 {label:'the fix',words:['2.8','break','24 tenths','tenths','check','multiply','3 × 2.8']}]},
    'journal-big':{min:12,chips:[{label:'share the ones first',words:['ones','wholes','first','share','estimate']},
                                 {label:'break the leftovers',words:['break','leftover','left over','tenths','bring down']},
                                 {label:'check by multiplying',words:['check','multiply','×','back']}]},
    'journal-prove':{min:12,chips:[{label:'the leftover ones',words:['left','leftover','left over','2 ones','two ones','break','broke','20 tenths']},
                                   {label:'the answer',words:['1.6','16 tenths','6 tenths']},
                                   {label:'the check',words:['4 × 1.1','4.4','check','multiply','4 × 1.6','6.4','wrong']}]}},
  bigIdea:'To divide a number with ones and tenths, estimate first. Share the ones and write how many each group gets on top. Break the ones that are left over into tenths, bring down the tenths, and share them. If the ones can\'t go round, write 0 on top for the ones. The point on top goes right above the point below. Check by multiplying.',
  words:[{w:'leftover',d:'what is still there after every group got the same; leftover ones are broken into tenths'},
         {w:'long division',d:'a way to write sharing one place at a time: share, write what is used, see what is left, bring down'},
         {w:'bring down',d:'move the next digit down next to what is left, so it can be shared too'},
         {w:'estimate',d:'a careful guess; 5.7 ÷ 3 is between 1 and 2'}],
  intendedWrong:['8.4 ÷ 3 = 2.1','7.8 ÷ 3 = 2.2','6.4 ÷ 4 = 1.1','5.7 ÷ 3 is not 1.2'],
  models:{mental:bind(modelMental),think:bind(modelThink),guided:bind(modelGuided),table:bind(modelTable),
          fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/14-05/", "clips": {"0bc22e35": "sim-0bc22e35.mp3?v=56af8356", "348da237": "sim-348da237.mp3?v=a3f7e8e0", "875b2fa9": "sim-875b2fa9.mp3?v=fb177293", "3e493833": "sim-3e493833.mp3?v=afbedf58", "e0d2e9c2": "sim-e0d2e9c2.mp3?v=40971a9e", "6b10201d": "sim-6b10201d.mp3?v=a8015e9a", "98c8d512": "sim-98c8d512.mp3?v=e7a98f67", "4c00eb8f": "sim-4c00eb8f.mp3?v=d57bd115", "4f5b0bf9": "sim-4f5b0bf9.mp3?v=98542cbd", "78b02b57": "sim-78b02b57.mp3?v=8b7be200", "9de618f4": "sim-9de618f4.mp3?v=96c57131", "c62d1d4c": "sim-c62d1d4c.mp3?v=d81cb936", "3f6c7b06": "sim-3f6c7b06.mp3?v=18bb512d", "a0571b07": "sim-a0571b07.mp3?v=c35150dc", "0bf6b039": "joost-0bf6b039.mp3?v=28f8fc29", "e682bf2c": "joost-e682bf2c.mp3?v=06861b7b", "158afc88": "joost-158afc88.mp3?v=4ab2967a", "c7a749af": "joost-c7a749af.mp3?v=af8df799", "6b0b8d02": "joost-6b0b8d02.mp3?v=96e1a636"}};

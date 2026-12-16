/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/14-06 — edit there, not here */
window.PQ_VIDEO={"lesson": "14.06", "grade": 4, "prefix": "g4math-14-06", "manifestKey": "g4math-14-06", "title": "Dividing Decimals by a Whole Number, Part 2", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: share ones, tenths and hundredths on the Share Mat with two breaks, the same steps as long division, and a 0 on top when the ones can't go round (produced: Claire + Stevin; Q4, AUDIO PENDING)", "title": "Every Place, Every Leftover", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Two breaks", "tag": "8.64 ÷ 3", "title": "Ones, tenths, hundredths", "col": "#1A6B8E", "body": "2 left, then 2 left again: break both."}, {"label": "A zero on top", "tag": "1.35 ÷ 5", "title": "1 one can't go round 5", "col": "#C2415B", "body": "0 on top, then 13 tenths, then 35 hundredths."}], "script": "[Stevin] Goedemorgen. At the mint, the finest bars are weighed to the hundredth, and every hundredth is shared. Today, so is yours.\n\n[ON SCREEN: Two breaks]\nThe bake sale has 8.64 kg of oats left. Atlas shares it equally into 3 bins.\n\nEstimate: 3 × 2 = 6 and 3 × 3 = 9, so each bin gets between 2 kg and 3 kg.\n\nOnes: 8 ones shared by 3 is 2 each. Write 2 on top. 6 used, 2 left.\n\nBreak the 2 ones into tenths and bring down the 6: 26 tenths. Shared by 3 is 8 each. Write 8 on top, after the point. 24 used, 2 left again.\n\nDon't stop. Break the 2 tenths into hundredths and bring down the 4: 24 hundredths. Shared by 3 is 8 each. Write 8. 24 used, nothing left.\n\nEach bin gets 2.88 kg. Between 2 and 3. Check: 3 × 2.88 = 8.64.\n\nWatch out: stopping at 2.8 leaves 24 hundredths on the mat. Check it: 3 × 2.8 is only 8.4.\n\n[ON SCREEN: A zero on top]\nNow 1.35 kg shared by 5. 1 one can't go round 5 bins: write 0 on top. Break it: 13 tenths, 2 each, 3 left. Break again: 35 hundredths, 7 each. Each bin gets 0.27 kg.\n\n[Stevin] Share, break, share, break, share. Never stop while anything is left. Your turn: sugar in two tins."}}};
/* Lesson 4.14.06 · Dividing Decimals by a Whole Number, Part 2 · the classical-guide layer (Simon Stevin, pictured at the mint)
   Ones, tenths and hundredths shared: share, break, share, break, share; a 0 on top when a place can't go round; never
   stop while something is left. Centerpiece: the Share Mat (three places) linked to long division (OAOKit.shareDiv).
   Windows: a fine bar of six pounds, two tenths and four hundredths cut into four coins (the same move as Mia's flour).
   The IP wins: see notes.md. Honest history: De Thiende divides as with whole numbers (624 ÷ 4 = 156) and marks the
   quotient as hundredths. No record that Stevin visited the Dordrecht mint: the windows say "picture him there". */
var CW_DATA = {
  key:'g4-4-14-06', room:'mint',
  place:{t1:'DORDRECHT · 1585'},
  windows:{
    /* Warm-Up opener: a fine bar weighed to the hundredth, cut into 4 equal coins: leftovers twice. */
    fine:{title:'Weighed to the Hundredth', sub:'Sharing a fine bar', play:'Into the mint',
      alt:'The mint of Holland in Dordrecht. On the counting table, one tray holds six whole rods, two tenth-pieces and four hundredth-squares, the weight of a fine silver bar. Beside it stand four empty trays for the coins.',
      people:['sim'],
      objects:[{id:'bar',kind:'plates',x:46,y:86,w:72,h:9,n:1,whole:6,t:2,hd:4,name:'the bar'},
               {id:'coins',kind:'plates',x:150,y:86,w:80,h:9,n:4,t:0,name:'4 coins'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'scale',label:'The fine weights',x:104,y:44,w:82,h:42,zoom:1.5,
         card:'<b class="h">Fine weighing</b>For the best coins, the mint weighs to the hundredth. Nothing smaller goes unweighed.',
         lines:['For the best coins, the mint weighs to the hundredth.']},
        {id:'shelf',label:'The silver shelf',x:6,y:26,w:56,h:50,zoom:1.5,
         card:'<b class="h">Fine silver</b>A fine bar is worth more than a rough one, so every hundredth of it is shared.',
         lines:['A fine bar is worth a lot, so every hundredth of it is shared.']}],
      script:[
        {narr:'Picture Simon Stevin at the mint of Holland, in Dordrecht. The mint-master brings a fine bar, weighed to the hundredth of a pound.'},
        {w:'sim',t:'Goedemorgen. Yesterday we shared wholes and tenths. Today there are hundredths, and leftovers twice.'},
        {explore:{need:2}},
        {enter:'joost'},
        {w:'joost',t:'Master, six pounds, two tenths and four hundredths. Four coins. After the wholes, two pounds are left. After the tenths, something is left again.'},
        {card:'<b class="h">The mint-master\'s note</b><span class="hand">1 fine bar: 6 pounds, 2 tenths, 4 hundredths<br>cut into 4 equal coins<br>each coin: ?</span>'},
        {focus:['bar','coins']},{tags:['bar:name','coins:name']},
        {w:'sim',t:'Then we break again. Leftover tenths become hundredths, and hundredths can be shared.',wonder:'Two tenths left, and four hundredths on the bar. How many hundredths is that?'},
        {prompt:'Each coin will weigh…',save:'predict',choice:[
          {id:'between',say:'Between 1 and 2 pounds.',then:[{w:'sim',t:'Maybe. Four coins of one pound is four. Four of two pounds is eight.'}]},
          {id:'less',say:'Less than 1 pound.',then:[{w:'sim',t:'Hmm. Four coins of one pound would be only four. The bar is more.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'sim',t:'Good. Share it first, then you will see.'}]}]},
        {w:'sim',t:'The bake sale has flour to share into bags. Try it there.'}],
      end:{task:'There is <b>6.24 kg</b> of flour. Share it into <b>4 bags</b>, then write how much is in each bag.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the mat ↓'}}},

    /* Lesson, before Find and Fix: Joost stopped with hundredths left (5.34 ÷ 3 written 1.7). */
    proof:{title:'Joost Writes It Down', sub:'Stopped too soon', play:'Back to the scale',
      alt:'Joost holds the mint\'s ledger beside a tray with five whole rods, three tenth-pieces and four hundredth-squares, and three empty trays. Stevin looks at the page.',
      people:['sim','joost'],
      objects:[{id:'bar',kind:'plates',x:46,y:86,w:66,h:9,n:1,whole:5,t:3,hd:4,name:'the bar'},
               {id:'coins',kind:'plates',x:150,y:86,w:72,h:9,n:3,t:0,name:'3 coins'},
               {id:'ledger',kind:'note',x:248,y:92,w:20,h:14,name:'the ledger'}],
      script:[
        {w:'joost',t:'Five pounds, three tenths and four hundredths into three coins, Master. One pound each, then seven tenths each. Two tenths were left, too small to share. I wrote one point seven.'},
        {card:'<b class="h">Joost\'s ledger</b><span class="hand">5.34 ÷ 3 = 1.7</span>'},
        {focus:['bar','coins']},{tags:['bar:name','coins:name']},
        {w:'sim',t:'Put the coins on the scale. Three coins of one pound and seven tenths make five pounds and one tenth. The bar was five and thirty-four hundredths.'},
        {w:'joost',t:'Twenty-four hundredths are missing. The two tenths I left behind, and the four hundredths.'},
        {w:'sim',t:'Two tenths are twenty hundredths. With the four, that is twenty-four. Those can be shared.',wonder:'Twenty-four hundredths shared by three coins. How many each?'},
        {w:'sim',t:'Never stop while something is left, Joost. Write it again.'}],
      end:{task:'Ana stopped too soon on her supply card too. Find her mistake and write the real amount.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to the supply card ↓'}}},

    /* Show What You Know, at the end: what if something is left after the last digit? (looks to 4.14.07) */
    wrap:{title:'Down to the Hundredth', sub:'And one more question', play:'Back to the scale',
      alt:'Stevin and Joost at the counting table in the evening light, four equal coins beside the great scale.',
      people:['sim','joost'],
      objects:[{id:'coins',kind:'plates',x:90,y:86,w:110,h:9,n:4,whole:1,t:5,hd:6,name:'equal coins'}],
      script:[
        {w:'joost',t:'Four equal coins, Master. Each place shared, and every leftover broken into the next.'},
        {w:'sim',t:'In my book it is the same work. 624 hundredths shared by 4 is 156 hundredths. The mark says hundredths.'},
        {card:'<b class="h">Stevin\'s way</b><span class="hand">6.24 is 624 hundredths.<br>624 ÷ 4 = 156.<br>156 hundredths = 1.56</span>'},
        {w:'joost',t:'Master, what if something is still left after the hundredths, and there are no more digits?'},
        {w:'sim',t:'A fine question. My book says the places never end: after hundredths come thousandths.'},
        {w:'sim',t:'Tomorrow we write a nought and keep sharing.'}],
      end:{lead:'📜 Hundredths, shared',task:'You shared ones, tenths and hundredths. Next, something is left after the last digit.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'sim',name:'Simon Stevin',role:'Engineer and writer',ride:'gauge',
    hello:'Goedemorgen! Up here if you need me. Today we share down to the hundredths.',
    top:'Goedemorgen!',bottom:'Goed gedaan! Well done!',
    decor:[{at:0.45,kind:'thiende',say:'The title page of my book, The Tenth. Every place breaks into ten of the next.'}],
    tabs:{
      warmup:{say:'Warm up first. Then we share the flour.',
        ask:[{q:'How many hundredths are in 1 tenth?',a:'Ten. A tenth breaks into 10 hundredths.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Don\'t stop while anything is left.',
        ask:[{q:'How do I check?',a:'Multiply your answer by the number of groups. You should get back the amount you started with.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Quick facts, and breaking tenths into hundredths.',
        ask:[{q:'How many hundredths are 2 tenths and 4 hundredths?',a:'2 tenths are 20 hundredths. With 4 more, 24 hundredths.'}]},
      {sel:'#mk-mental',say:'Split the big number into parts you can each divide.',
        ask:[{q:'How do I pick the parts?',a:'Pick a big part that is easy to divide, like 120 for ÷ 4. Then divide what is left.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s supply jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Share the wholes, then the tenths, then the hundredths.',
        ask:[{q:'What do I do with leftover tenths?',a:'Break them: drag a tenth onto the hundredths column. It becomes 10 hundredths.'},
             {q:'When do I stop?',a:'When the mat is empty and every bag holds the same.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Your turn. Two breaks, then the long division.',
        ask:[{q:'How do I bring a digit down?',a:'Drag it from the top row down into the yellow box next to what is left.'}]},
      {sel:'#mk-key',say:'These are my rules for sharing hundredths.',
        ask:[{q:'Why not stop at 1.5?',a:'Because 2 tenths and 4 hundredths are still on the mat. They break into 24 hundredths, and those can be shared.'}]},
      {sel:'#mk-worked',say:'A 0 on top, then two shares.',
        ask:[{q:'Why is there a 0 on top?',a:'2 ones can\'t go round 4 boxes, so each box gets 0 ones. The ones break into tenths.'}]},
      {sel:'#mk-table',say:'Two shares, all the way to the hundredths.',
        ask:[{q:'What if the ones can\'t go round?',a:'Write 0 on top for the ones. 0 used, and all the ones are left to break.'}]},
      {sel:'#mk-fix',say:'Ana stopped too soon. Can you find it?',
        ask:[{q:'How do I catch it?',a:'Multiply back: 4 × 1.8 = 7.2, not 7.56. Some rice never got shared.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Share one place at a time, break every leftover into the next place, and check by multiplying.'}]},
      {sel:'#mk-prove',say:'Prove it! Is Leo right?',
        ask:[{q:'What makes a good proof?',a:'Share it all on the mat, say what you did with the 15 hundredths, and multiply back.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function head(m,text){var h=document.createElement('h5');h.className='cw-round';h.innerHTML=text;m.appendChild(h);return h;}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}

/* Warm-Up · Mental Math: split a three-digit number to divide (whole numbers: Unit 5) */
function modelMental(m){
  OAOKit.mentalMath(m,{key:'g4-4-14-06-mm',name:'Split to Divide',
    how:'Split the number into two parts you can each divide. Divide each part, then add.',
    example:{q:'248 ÷ 8 = ?',steps:['248 = 240 + 8.','240 ÷ 8 = 30 and 8 ÷ 8 = 1.','30 + 1 = 31.']},
    problems:[{q:'132 ÷ 4 = ?',a:33,hint:'120 ÷ 4 and 12 ÷ 4.'},
              {q:'156 ÷ 3 = ?',a:52,hint:'150 ÷ 3 and 6 ÷ 3.'},
              {q:'215 ÷ 5 = ?',a:43,hint:'200 ÷ 5 and 15 ÷ 5.'}]});
}
/* Warm-Up · Think: 6.24 kg into 4 bags (1.56 kg): leftovers twice */
function modelThink(m){
  OAOKit.shareTray(m,{key:'g4-4-14-06-think',groups:4,amount:'6.24',unit:'kg',bag:'bag',
    todo:'<b>Four bags of flour.</b> Share <b>6.24 kg</b> equally into <b>4 bags</b>.',
    q:'In each bag:',answer:'1.56',
    mistakes:[{v:'1.5',text:'Look at one bag: there are small squares in it too. 1 whole, 5 tenths and 6 hundredths.'}],
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-14-06-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={between:'Before you shared, you thought each coin would be between 1 and 2 pounds. You were right!',
            less:'Before you shared, you thought each coin would be less than 1 pound.',
            unsure:'Before you shared, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 Four bags, checked</div>'
    +'<p style="text-align:center;font-weight:800;">1 whole each, 2 left → 22 tenths: 5 each, 2 left → 24 hundredths: 6 each. <b>1.56 kg</b>. Check: 4 × 1.56 = 6.24. ✓</p>'
    +'<p class="cw-same-q"><b>Think:</b> why did you have to break pieces two times?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-14-06-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Simon Stevin:</b> '+PRED[pr.id]+' 1.56 is between 1 and 2. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'sim',true);}
  (function wait(){if(done('g4-4-14-06-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: 7.38 ÷ 2 (3.69) on the mat, then the same steps as long division */
function modelGuided(m){
  var a=sub(m),b=sub(m);
  OAOKit.shareDiv(a,b,{key:'g4-4-14-06-guided',groups:2,amount:'7.38',unit:'kg',bag:'tin',
      todo:'<b>Your turn.</b> Share <b>7.38 kg</b> of sugar equally into <b>2 tins</b>. Then write it as long division.'},
    {key:'g4-4-14-06-guided-ld',a:'7.38',b:2,unit:'kg',okSay:'3.69 kg in each tin. Check: 2 × 3.69 = 7.38.',
      mistakes:[{v:'3.6',text:'Something is still left after the tenths: 1 tenth and 8 hundredths are 18 hundredths. Share them too.'}]});
}
/* Lesson · Job 2: long division: 9.12 ÷ 4 (2.28) and 3.15 ÷ 5 (0.63, a 0 on top) */
function modelTable(m){
  var a=sub(m),b=sub(m);
  head(a,'Share 1 · 9.12 L of milk into 4 jugs');
  head(b,'Share 2 · 3.15 kg of nuts into 5 bags');
  function all(){if(done('g4-4-14-06-table-a')&&done('g4-4-14-06-table-b'))setJob('j2',m);}
  OAOKit.longDiv(sub(a),{key:'g4-4-14-06-table-a',a:'9.12',b:4,unit:'L',okSay:'2.28 L in each jug. Check: 4 × 2.28 = 9.12.',
    mistakes:[{v:'2.2',text:'Something is left after the tenths: 3 tenths and 2 hundredths are 32 hundredths. Share them too.'}],onDone:all});
  OAOKit.longDiv(sub(b),{key:'g4-4-14-06-table-b',a:'3.15',b:5,unit:'kg',okSay:'0.63 kg in each bag. The 0 on top says no whole kilograms.',
    mistakes:[{v:'6.3',text:'3 ones can\'t go round 5 bags: write 0 on top for the ones, then the point.'}],onDone:all});
  all();
}
/* Lesson · Job 3: Ana wrote 7.56 ÷ 4 = 1.8 and stopped. The mat shows 1.89. */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Ana\'s supply card: "7.56 ÷ 4 = 1.8. The 3 tenths and 6 hundredths left are too small to share."';m.appendChild(c);
  OAOKit.shareTray(sub(m),{key:'g4-4-14-06-fix',groups:4,amount:'7.56',unit:'kg',bag:'bag',
    todo:'Share <b>7.56 kg</b> of rice equally into <b>4 bags</b>, all the way to the hundredths.',
    asks:[{q:'In each bag:',a:'1.89',u:'kg',m:[{v:'1.8',text:'That is Ana\'s answer. Check: 4 × 1.8 = 7.2, not 7.56. The 36 hundredths left can be shared: 9 each.'}]},
          {q:'Check: 4 × your answer =',a:'7.56',u:'kg',hint:'4 groups of 1 whole, 8 tenths and 9 hundredths.'}],
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: 6.15 ÷ 5 = 1.23 (Leo stops at 1.2) */
function modelProve(m){
  OAOKit.shareTray(m,{key:'g4-4-14-06-prove',groups:5,amount:'6.15',unit:'',bag:'bag',
    todo:'Share <b>6.15</b> equally into <b>5 bags</b>, all the way to the hundredths.',
    asks:[{q:'6.15 ÷ 5 =',a:'1.23',u:'',m:[{v:'1.2',text:'That is Leo\'s answer. Check: 5 × 1.2 = 6, not 6.15. The 15 hundredths can go round 5 bags.'}]},
          {q:'Check: 5 × your answer =',a:'6.15',u:'',hint:'5 groups of 1 whole, 2 tenths and 3 hundredths.'}]});
}
/* Show What You Know · the optional bonus: two steps (5.46 ÷ 6 = 0.91, then 4 × 0.91 = 3.64) */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): the honey jars</div>'
    +'<p>There is <b>5.46 kg</b> of honey left. Hazel shares it equally into <b>6 jars</b>. Then she sells <b>4</b> of the jars.</p>';
  OAOKit.asks(sub(wrap),'g4-4-14-06-bonus',[
    {q:'How much is in one jar?',a:'0.91',u:'kg',m:[{v:'9.1',text:'5 ones can\'t go round 6 jars: 0 ones each. The answer is less than 1.'}],hint:'5 ones can\'t go round 6. Write 0 on top, then share 54 tenths.'},
    {q:'How much honey did she sell?',a:'3.64',u:'kg',hint:'4 groups of your first answer.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.14.06', key:'g4-4-14-06', title:'Dividing Decimals by a Whole Number, Part 2', unit:14, level:'Weighed to the Hundredth', standard:'MA.5.NSO.2.4', boss:null,
  problem:{title:'Share Every Place',text:'Each job shares an amount with ones, tenths and hundredths equally. Each job below uses today\'s math.',jobWord:'Supply job',jobsTitle:'Supply jobs'},
  jobs:[
    {id:'j1',t:'Share the flour into bags',w:'Warm-Up · Four Bags of Flour',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Work the supply table in long division',w:'Lesson · The Supply Table',go:'#mk-table',tab:'learn',coins:0},
    {id:'j3',t:'Fix Ana\'s supply card',w:'Lesson · Ana\'s Supply Card',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .sh-bags',i:0,rungs:['Deal the wholes: one round. Then 2 wholes are left.',
      'Break the 2 wholes into tenths and deal. Then break the 2 leftover tenths into hundredths and deal.',
      'With other numbers: 5.25 into 3 bags is 1.75: 1 whole, 22 tenths → 7 each, 15 hundredths → 5 each.']},
    {sel:'#mk-guided .sh-bags',i:0,rungs:['7 wholes into 2 tins: 3 each, 1 left. Break it.',
      '13 tenths: 6 each, 1 left. Break it too: 18 hundredths.',
      'With other numbers: 5.14 into 2 tins is 2.57.']},
    {sel:'#mk-table .cw-round',i:0,inside:false,rungs:['Share 1: 9 ones shared by 4 is 2 each, 1 left. Bring down the 1: 11 tenths.',
      '11 tenths shared by 4 is 2 each, 3 left. Bring down the 2: 32 hundredths.',
      'Share 2: 3 ones can\'t go round 5 bags. Write 0 on top, then 31 tenths.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Multiply back: 4 × 1.8 = ? Is that 7.56?',
      '3 tenths are 30 hundredths. With 6 more, 36 hundredths.',
      '36 hundredths shared by 4 is 9 each. So each bag gets 1.89.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['4 ones can\'t go round 6 groups. Write 0 on top.',
      '49 tenths shared by 6 is 8 each, 1 left. Break it: 12 hundredths.',
      'With other numbers: 2.58 ÷ 6 = 0.43. Check: 6 × 0.43 = 2.58.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['4 pieces. 9.84 m to share.',
      '9 ones shared by 4 is 2 each, 1 left. 18 tenths: 4 each, 2 left. 24 hundredths: 6 each.',
      'With other numbers: 6.72 m into 3 pieces is 2.24 m each.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','flour','bags','wholes','tenths','hundredths','6.24','4','four','left','share']},
                                   {label:'I wonder',words:['wonder','how','why','what','if','left over','leftover','break','each','stop','more','less']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['cora','felix','atlas','hazel','estimate','break','hundredths','624','1.56','156','left']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'what went wrong',words:['stopped','stop','too soon','left','leftover','left over','7.2','didn\'t share','did not share']},
                                 {label:'the fix',words:['1.89','break','36 hundredths','hundredths','check','multiply','4 × 1.89']}]},
    'journal-big':{min:12,chips:[{label:'one place at a time',words:['ones','tenths','hundredths','place','one at a time','first']},
                                 {label:'break every leftover',words:['break','leftover','left over','bring down','until','never stop','nothing left']},
                                 {label:'check by multiplying',words:['check','multiply','×','back']}]},
    'journal-prove':{min:12,chips:[{label:'the leftover hundredths',words:['15 hundredths','hundredths','left','leftover','share','3 each','three each']},
                                   {label:'the answer',words:['1.23','123']},
                                   {label:'the check',words:['5 × 1.2','check','multiply','5 × 1.23','6.15','wrong']}]}},
  bigIdea:'To divide a number with hundredths, estimate first, then share one place at a time: ones, tenths, hundredths. Whatever is left after a place breaks into ten of the next place and is brought down with it. If a place can\'t go round, write 0 on top for it. Don\'t stop while anything is left. Check by multiplying.',
  words:[{w:'leftover',d:'what is still there after every group got the same; leftover tenths break into hundredths'},
         {w:'bring down',d:'move the next digit down next to what is left, so it can be shared too'},
         {w:'hundredth',d:'one of a hundred equal parts of a whole; ten hundredths make one tenth'},
         {w:'estimate',d:'a careful guess; 6.24 ÷ 4 is between 1 and 2'}],
  intendedWrong:['7.56 ÷ 4 = 1.8','5.34 ÷ 3 = 1.7','6.15 ÷ 5 = 1.2'],
  models:{mental:bind(modelMental),think:bind(modelThink),guided:bind(modelGuided),table:bind(modelTable),
          fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/14-06/", "clips": {"fc6f8457": "sim-fc6f8457.mp3?v=dfb024e2", "0a0da249": "sim-0a0da249.mp3?v=dcfd14a9", "ea162b28": "sim-ea162b28.mp3?v=ad296d92", "33c27c6e": "sim-33c27c6e.mp3?v=82dce583", "e0d2e9c2": "sim-e0d2e9c2.mp3?v=b7b9c854", "69308986": "sim-69308986.mp3?v=b1d4a43f", "741a1bfc": "sim-741a1bfc.mp3?v=a5dd70df", "f8800a37": "sim-f8800a37.mp3?v=066840a4", "88d3132b": "sim-88d3132b.mp3?v=c4f45c7a", "26dd27aa": "sim-26dd27aa.mp3?v=dc861bd8", "da831ce4": "sim-da831ce4.mp3?v=0a3de211", "11625cec": "sim-11625cec.mp3?v=07f6b3c3", "3720b86a": "sim-3720b86a.mp3?v=e221fa8a", "c086be18": "sim-c086be18.mp3?v=dd3bebbc", "75ad4c46": "joost-75ad4c46.mp3?v=fd474a05", "e1cf0451": "joost-e1cf0451.mp3?v=670f679d", "e66a34c5": "joost-e66a34c5.mp3?v=238894d2", "caf3d423": "joost-caf3d423.mp3?v=ee7b03cd", "e9fa8f18": "joost-e9fa8f18.mp3?v=ecc35f09"}};

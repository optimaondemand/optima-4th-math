/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/14-07 — edit there, not here */
window.PQ_VIDEO={"lesson": "14.07", "grade": 4, "prefix": "g4math-14-07", "manifestKey": "g4math-14-07", "title": "Dividing Decimals by a Whole Number, Part 3", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: something left after the last digit: write a 0, bring it down and keep sharing; then a whole number shared with a written 0 (produced: Claire + Stevin; Q4, AUDIO PENDING)", "title": "Write a Zero, Keep Sharing", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "After the last digit", "tag": "7.4 ÷ 4", "title": "7.4 = 7.40", "col": "#1A6B8E", "body": "2 tenths left: write a 0, 20 hundredths."}, {"label": "A whole number", "tag": "8 ÷ 5", "title": "8 = 8.0", "col": "#C2415B", "body": "3 left: write the point and a 0."}], "script": "[Stevin] Goedemorgen. At the end of the day at the mint, not one grain of silver may be left on the table. Today, nothing is left over.\n\n[ON SCREEN: After the last digit]\nThe bake sale has 7.4 kg of flour left. Hazel shares it equally into 4 bins.\n\nOnes: 7 shared by 4 is 1 each. 4 used, 3 left. Break them and bring down the 4: 34 tenths. Shared by 4 is 8 each. 32 used, 2 tenths left.\n\nThe amount has no more digits. Do we stop? No. 7.4 is the same as 7.40. Write a 0 after the 4. It doesn't change the amount; it gives the leftover a place to go.\n\nBring down the 0: 20 hundredths. Shared by 4 is 5 each. Nothing left. Each bin gets 1.85 kg.\n\nCheck: 4 × 1.85 = 7.40, and 7.40 is 7.4.\n\nWatch out: '1.8 with 2 left over' leaves flour on the table. Check it: 4 × 1.8 is only 7.2.\n\n[ON SCREEN: A whole number]\nNow 8 m of ribbon cut into 5 equal pieces. Write 8 as 8.0. 8 shared by 5 is 1 each, 3 left. Bring down the 0: 30 tenths, 6 each. Each piece is 1.6 m.\n\n[Stevin] When something is left, write a 0, bring it down, and keep sharing. Your turn: peanuts in four bags."}}};
/* Lesson 4.14.07 · Dividing Decimals by a Whole Number, Part 3 · the classical-guide layer (Simon Stevin, pictured at the mint)
   Something left after the last digit: write a 0 (6.3 = 6.30) and keep sharing; whole numbers too (7 = 7.0 = 7.00).
   Centerpiece: the Share Mat linked to long division with a written 0 (OAOKit.shareDiv + longDiv pad).
   Windows: the last bar of the day, shared until no silver is left (the same move as Ana's lemonade); the wrap closes
   Unit 14: the four rules of De Thiende are done. Honest history: Stevin's places never end (tenths, hundredths,
   thousandths …); he asked for coins and measures in tens, and decimal coins came later (the United States, 1792).
   No record that he visited the Dordrecht mint: the windows say "picture him there". The IP wins: see notes.md. */
var CW_DATA = {
  key:'g4-4-14-07', room:'mint',
  place:{t1:'DORDRECHT · 1585'},
  windows:{
    /* Warm-Up opener: the last bar, 6 pounds and 3 tenths, into 2 coins: 1 tenth left after the last digit. */
    last:{title:'The Last Bar of the Day', sub:'Nothing wasted', play:'Into the mint',
      alt:'The mint of Holland in Dordrecht in the late afternoon. On the counting table, one tray holds six whole rods and three tenth-pieces, the last silver bar of the day. Beside it stand two empty trays for the coins.',
      people:['sim'],
      objects:[{id:'bar',kind:'plates',x:52,y:86,w:60,h:9,n:1,whole:6,t:3,name:'the last bar'},
               {id:'coins',kind:'plates',x:150,y:86,w:50,h:9,n:2,t:0,name:'2 coins'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'scale',label:'The fine weights',x:104,y:44,w:82,h:42,zoom:1.5,
         card:'<b class="h">The smallest weights</b>The mint has weights smaller than any coin, so even a sliver of silver can be weighed.',
         lines:['Even a sliver of silver can be weighed here.']},
        {id:'box',label:'The strongbox',x:226,y:100,w:44,h:34,zoom:1.6,
         card:'<b class="h">The day\'s work</b>At the end of the day, every coin is counted into the strongbox. Not one grain of silver may be left on the table.',
         lines:['At the end of the day, not one grain of silver may be left on the table.']}],
      script:[
        {narr:'Picture Simon Stevin at the mint of Holland, in Dordrecht, at the end of the day. One last bar is waiting.'},
        {w:'sim',t:'Goedemorgen, though it is nearly evening. One last bar: six pounds and three tenths, cut into two coins.'},
        {explore:{need:2}},
        {enter:'joost'},
        {w:'joost',t:'Three pounds each, Master, then one tenth each. And one tenth is left over. There are no hundredths on the bar, so we stop?'},
        {card:'<b class="h">The mint-master\'s note</b><span class="hand">The last bar: 6 pounds, 3 tenths<br>cut into 2 equal coins<br>nothing may be left: ?</span>'},
        {focus:['bar','coins']},{tags:['bar:name','coins:name']},
        {w:'sim',t:'The bar has no hundredths digit, but it has hundredths. Six pounds and three tenths is six pounds and thirty hundredths.',wonder:'One tenth left over. How many hundredths is that?'},
        {prompt:'Can the last tenth be shared?',save:'predict',choice:[
          {id:'yes',say:'Yes, somehow.',then:[{w:'sim',t:'Maybe. Break it on the mat and see what it becomes.'}]},
          {id:'no',say:'No, we have to stop.',then:[{w:'sim',t:'Hmm. Then a tenth of a pound of silver stays on the table. Look closer.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'sim',t:'Good. Share it first, then you will see.'}]}]},
        {w:'sim',t:'The bake sale has its last lemonade to share. Try it there.'}],
      end:{task:'There is <b>6.3 L</b> of lemonade. Share it into <b>2 jugs</b>, then write how much is in each jug.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the mat ↓'}}},

    /* Lesson, before Find and Fix: Joost stopped with 1 left over (9.3 ÷ 2 written 4.6 with 1 left). */
    proof:{title:'Joost Writes It Down', sub:'One left over', play:'Back to the scale',
      alt:'Joost holds the mint\'s ledger beside a tray with nine whole rods and three tenth-pieces and two empty trays. Stevin looks at the page.',
      people:['sim','joost'],
      objects:[{id:'bar',kind:'plates',x:46,y:86,w:72,h:9,n:1,whole:9,t:3,name:'the bar'},
               {id:'coins',kind:'plates',x:150,y:86,w:50,h:9,n:2,t:0,name:'2 coins'},
               {id:'ledger',kind:'note',x:248,y:92,w:20,h:14,name:'the ledger'}],
      script:[
        {w:'joost',t:'Nine pounds and three tenths into two coins, Master. Four pounds each, then six tenths each, and one tenth left over. I wrote four point six, one left.'},
        {card:'<b class="h">Joost\'s ledger</b><span class="hand">9.3 ÷ 2 = 4.6, 1 left over</span>'},
        {focus:['bar','coins']},{tags:['bar:name','coins:name']},
        {w:'sim',t:'And the tenth that is left? Is it thrown in the river?'},
        {w:'joost',t:'No, Master. It is ten hundredths. Nine point three is nine point three nought.'},
        {w:'sim',t:'Then write the nought, bring it down, and share the ten hundredths.',wonder:'Ten hundredths shared by two coins. How many each?'},
        {w:'sim',t:'Write it again, Joost, with nothing left over.'}],
      end:{task:'Ana stopped with one left over on her card too. Find her mistake and write the real amount.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to the last card ↓'}}},

    /* Show What You Know, at the end: the four rules are done; honest history (the coins came later). */
    wrap:{title:'The Tenth, Finished', sub:'Four rules, and what came after', play:'Back to the scale',
      alt:'Stevin and Joost at the counting table at dusk, two equal coins beside the great scale, the strongbox closed.',
      people:['sim','joost'],
      objects:[{id:'coins',kind:'plates',x:110,y:86,w:70,h:9,n:2,whole:3,t:1,hd:5,name:'2 equal coins'}],
      script:[
        {w:'joost',t:'The last bar is shared, Master, and not one grain is left on the table.'},
        {w:'sim',t:'Then my little book is finished. Adding, taking away, multiplying, dividing. Four rules for tenths.'},
        {card:'<b class="h">De Thiende, 1585</b><span class="hand">1. Add  2. Subtract<br>3. Multiply  4. Divide<br>Work as with whole numbers, then mark the place.</span>'},
        {w:'sim',t:'I asked for coins and measures cut in tens. I never saw it happen. About two hundred years later, a new country made its money in tens.'},
        {w:'joost',t:'Dollars, dimes and cents.'},
        {w:'sim',t:'And now you can share any amount of them, to the last hundredth. Goed gedaan.'}],
      end:{lead:'📜 Unit 14, finished',task:'You multiplied and divided decimals, and wrote zeros so nothing was left over. Next comes the Unit 14 test.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'sim',name:'Simon Stevin',role:'Engineer and writer',ride:'gauge',
    hello:'Goedemorgen! Up here if you need me. Today nothing is left over.',
    top:'Goedemorgen!',bottom:'Goed gedaan! Well done!',
    decor:[{at:0.45,kind:'thiende',say:'The title page of my book, The Tenth. Today we finish its fourth rule.'}],
    tabs:{
      warmup:{say:'Warm up first. Then we share the last of the lemonade.',
        ask:[{q:'Is 6.3 the same as 6.30?',a:'Yes. 3 tenths is 30 hundredths. The 0 adds nothing; it only shows the hundredths place.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Nothing left over.',
        ask:[{q:'How do I check?',a:'Multiply your answer by the number of groups. You should get back the amount you started with.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Quick facts, and zeros that change nothing.',
        ask:[{q:'How many hundredths are in 0.6?',a:'6 tenths are 60 hundredths. 0.6 = 0.60.'}]},
      {sel:'#mk-mental',say:'To share by 2, halve it.',
        ask:[{q:'How do I halve 38?',a:'Half of 30 is 15, half of 8 is 4. 15 + 4 = 19.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s last-day jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Share every place. The last tenth can break too.',
        ask:[{q:'What do I do with the last tenth?',a:'Drag it onto the hundredths column. It becomes 10 hundredths, and those can be shared.'},
             {q:'When do I stop?',a:'When the mat is empty and every jug holds the same.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Your turn. The mat, then long division with a 0.',
        ask:[{q:'Where does the 0 go?',a:'In the dashed box right after the 8. Type 0, then drag it down when you need it.'}]},
      {sel:'#mk-key',say:'These are my rules for the last leftover.',
        ask:[{q:'Why doesn\'t the 0 change the amount?',a:'6.30 means 6 wholes, 3 tenths and 0 hundredths. That is still 6.3.'}]},
      {sel:'#mk-worked',say:'A whole number, with two zeros written in.',
        ask:[{q:'Why write 3 as 3.00?',a:'So the leftovers have tenths and hundredths places to go into. 3.00 is still 3.'}]},
      {sel:'#mk-table',say:'Two shares. Write a 0 when something is left.',
        ask:[{q:'How do I start 7 ÷ 2?',a:'Write 7 as 7.0. 7 ones shared by 2 is 3 each, 1 left. Bring down the 0: 10 tenths.'}]},
      {sel:'#mk-fix',say:'Ana stopped with one left over. Can you find it?',
        ask:[{q:'How do I catch it?',a:'Multiply back: 2 × 2.5 = 5, not 5.1. A tenth of the granola was never shared.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'When something is left after the last digit, write a 0 and keep sharing. Then check.'}]},
      {sel:'#mk-prove',say:'Prove it! Is Leo right?',
        ask:[{q:'What makes a good proof?',a:'Share it all on the mat, say what the last tenth became, and multiply back.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function head(m,text){var h=document.createElement('h5');h.className='cw-round';h.innerHTML=text;m.appendChild(h);return h;}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}

/* Warm-Up · Mental Math: halving (dividing by 2: Grade 3–4) */
function modelMental(m){
  OAOKit.mentalMath(m,{key:'g4-4-14-07-mm',name:'Halve It',
    how:'To share by 2, halve the tens and halve the ones, then add.',
    example:{q:'52 ÷ 2 = ?',steps:['Half of 50 is 25.','Half of 2 is 1.','25 + 1 = 26.']},
    problems:[{q:'38 ÷ 2 = ?',a:19,hint:'Half of 30 and half of 8.'},
              {q:'76 ÷ 2 = ?',a:38,hint:'Half of 70 and half of 6.'},
              {q:'94 ÷ 2 = ?',a:47,hint:'Half of 90 and half of 4.'}]});
}
/* Warm-Up · Think: 6.3 L into 2 jugs (3.15 L): the last tenth breaks into hundredths */
function modelThink(m){
  OAOKit.shareTray(m,{key:'g4-4-14-07-think',groups:2,amount:'6.3',unit:'L',bag:'jug',hundredths:true,
    todo:'<b>The last of the lemonade.</b> Share <b>6.3 L</b> equally into <b>2 jugs</b>, until the mat is empty.',
    q:'In each jug:',answer:'3.15',
    mistakes:[{v:'3.1',text:'Look in one jug: there are small squares in it too. 3 wholes, 1 tenth and 5 hundredths.'},{v:'3.5',text:'The 5 is hundredths: 3 wholes, 1 tenth, 5 hundredths.'}],
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-14-07-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={yes:'Before you shared, you thought the last tenth could be shared somehow. You were right!',
            no:'Before you shared, you thought you had to stop.',
            unsure:'Before you shared, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 Two jugs, checked</div>'
    +'<p style="text-align:center;font-weight:800;">3 wholes each, 1 tenth each, 1 tenth left → 10 hundredths: 5 each. <b>3.15 L</b>. Check: 2 × 3.15 = 6.30 = 6.3. ✓</p>'
    +'<p class="cw-same-q"><b>Think:</b> 6.3 has no hundredths digit. Where did the hundredths come from?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-14-07-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Simon Stevin:</b> '+PRED[pr.id]+' The last tenth became ten hundredths. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'sim',true);}
  (function wait(){if(done('g4-4-14-07-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: 5.8 ÷ 4 (1.45) on the mat, then long division with a 0 written after the 8 */
function modelGuided(m){
  var a=sub(m),b=sub(m);
  OAOKit.shareDiv(a,b,{key:'g4-4-14-07-guided',groups:4,amount:'5.8',unit:'kg',bag:'bag',hundredths:true,
      todo:'<b>Your turn.</b> Share <b>5.8 kg</b> of peanuts equally into <b>4 bags</b>, until the mat is empty. Then write it as long division.'},
    {key:'g4-4-14-07-guided-ld',a:'5.8',b:4,pad:1,unit:'kg',okSay:'1.45 kg in each bag. Check: 4 × 1.45 = 5.80 = 5.8.',
      mistakes:[{v:'1.4',text:'2 tenths are still left. Write a 0 after the 8, bring it down: 20 hundredths.'}]});
}
/* Lesson · Job 2: long division with a written 0: 9.1 ÷ 2 (4.55) and 7 ÷ 2 (3.5) */
function modelTable(m){
  var a=sub(m),b=sub(m);
  head(a,'Share 1 · 9.1 L of milk into 2 jugs');
  head(b,'Share 2 · 7 m of string into 2 pieces');
  function all(){if(done('g4-4-14-07-table-a')&&done('g4-4-14-07-table-b'))setJob('j2',m);}
  OAOKit.longDiv(sub(a),{key:'g4-4-14-07-table-a',a:'9.1',b:2,pad:1,unit:'L',okSay:'4.55 L in each jug. Check: 2 × 4.55 = 9.10 = 9.1.',
    mistakes:[{v:'4.5',text:'1 tenth is still left. Write a 0 after the 1, bring it down: 10 hundredths.'}],onDone:all});
  OAOKit.longDiv(sub(b),{key:'g4-4-14-07-table-b',a:'7',b:2,pad:1,unit:'m',okSay:'3.5 m each. 7 = 7.0, and the 0 let the last meter be shared.',
    mistakes:[{v:'3',text:'1 meter is still left. Write 7 as 7.0: bring down the 0, 10 tenths.'}],onDone:all});
  all();
}
/* Lesson · Job 3: Ana wrote 5.1 ÷ 2 = 2.5 with 1 left. The mat shows 2.55. */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Ana\'s last card: "5.1 ÷ 2 = 2.5 with 1 left over. 5.1 has no hundredths, so I have to stop."';m.appendChild(c);
  OAOKit.shareTray(sub(m),{key:'g4-4-14-07-fix',groups:2,amount:'5.1',unit:'kg',bag:'bag',hundredths:true,
    todo:'Share <b>5.1 kg</b> of granola equally into <b>2 bags</b>, until the mat is empty.',
    asks:[{q:'In each bag:',a:'2.55',u:'kg',m:[{v:'2.5',text:'That is Ana\'s answer. Check: 2 × 2.5 = 5, not 5.1. The last tenth is 10 hundredths: 5 each.'}]},
          {q:'Check: 2 × your answer =',a:'5.1',u:'kg',hint:'2 groups of 2 wholes, 5 tenths and 5 hundredths.'}],
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: 8.5 ÷ 2 = 4.25 (Leo stops at 4.2 with 1 left) */
function modelProve(m){
  OAOKit.shareTray(m,{key:'g4-4-14-07-prove',groups:2,amount:'8.5',unit:'',bag:'bag',hundredths:true,
    todo:'Share <b>8.5</b> equally into <b>2 bags</b>, until the mat is empty.',
    asks:[{q:'8.5 ÷ 2 =',a:'4.25',u:'',m:[{v:'4.2',text:'That is Leo\'s answer. Check: 2 × 4.2 = 8.4, not 8.5. The last tenth can be shared as hundredths.'}]},
          {q:'Check: 2 × your answer =',a:'8.5',u:'',hint:'2 groups of 4 wholes, 2 tenths and 5 hundredths.'}]});
}
/* Show What You Know · the optional bonus: two steps (4.6 ÷ 4 = 1.15, then 2 × 1.15 = 2.3) */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): the last apples</div>'
    +'<p>There is <b>4.6 kg</b> of apples left. Leo shares them equally into <b>4 baskets</b>. Then he gives <b>2</b> baskets to the school kitchen.</p>';
  OAOKit.asks(sub(wrap),'g4-4-14-07-bonus',[
    {q:'How much is in one basket?',a:'1.15',u:'kg',m:[{v:'1.1',text:'2 tenths are left after the tenths. Write a 0 and share 20 hundredths.'}],hint:'4.6 = 4.60. Share every place.'},
    {q:'How much goes to the kitchen?',a:'2.3',u:'kg',hint:'2 groups of your first answer.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.14.07', key:'g4-4-14-07', title:'Dividing Decimals by a Whole Number, Part 3', unit:14, level:'The Last Bar of the Day', standard:'MA.5.NSO.2.4', boss:null,
  problem:{title:'Nothing Left Over',text:'Each job shares an amount until nothing is left, even after the last digit. Each job below uses today\'s math.',jobWord:'Last-day job',jobsTitle:'Last-day jobs'},
  jobs:[
    {id:'j1',t:'Share the last of the lemonade',w:'Warm-Up · The Last of the Lemonade',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Work the last-day table in long division',w:'Lesson · The Last-Day Table',go:'#mk-table',tab:'learn',coins:0},
    {id:'j3',t:'Fix Ana\'s last card',w:'Lesson · Ana\'s Last Card',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .sh-bags',i:0,rungs:['Deal the wholes: 3 rounds. Then deal the tenths: 1 round, and 1 tenth is left.',
      'Drag the last tenth onto the hundredths column. It becomes 10 hundredths. Deal those.',
      'With other numbers: 8.3 into 2 jugs is 4.15: 4 wholes each, 1 tenth each, 1 tenth left → 10 hundredths, 5 each.']},
    {sel:'#mk-guided .sh-bags',i:0,rungs:['5 wholes into 4 bags: 1 each, 1 left. Break it: 18 tenths.',
      '18 tenths: 4 each, 2 left. Break them into hundredths: 20 hundredths.',
      'With other numbers: 2.6 into 4 bags is 0.65.']},
    {sel:'#mk-table .cw-round',i:0,inside:false,rungs:['Share 1: 9 ones shared by 2 is 4 each, 1 left. Bring down the 1: 11 tenths.',
      '11 tenths shared by 2 is 5 each, 1 left. Type 0 in the dashed box and drag it down: 10 hundredths.',
      'Share 2: 7 ones shared by 2 is 3 each, 1 left. Type 0 after the 7, bring it down: 10 tenths.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Multiply back: 2 × 2.5 = ? Is that 5.1?',
      '5.1 is the same as 5.10. The tenth that is left is 10 hundredths.',
      '10 hundredths shared by 2 is 5 each. So each bag gets 2.55.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['3 ones can\'t go round 5 groups. Write 0 on top.',
      '38 tenths shared by 5 is 7 each, 3 left. Write a 0 after the 8: 30 hundredths.',
      'With other numbers: 2.2 ÷ 5 = 0.44. Check: 5 × 0.44 = 2.20 = 2.2.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['4 pieces. Write 13 as 13.00.',
      '13 ÷ 4 is 3 each, 1 left. 10 tenths: 2 each, 2 left. 20 hundredths: 5 each.',
      'With other numbers: 2 m into 8 pieces is 0.25 m each.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','lemonade','jugs','wholes','tenths','hundredths','6.3','2','two','left','share']},
                                   {label:'I wonder',words:['wonder','how','why','what','if','left over','leftover','stop','zero','each','hundredths']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['cora','felix','atlas','hazel','zero','0','6.30','630','3.15','break','squares']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'what went wrong',words:['stopped','stop','left','leftover','left over','5.10','zero','0']},
                                 {label:'the fix',words:['2.55','hundredths','10 hundredths','break','check','multiply','2 × 2.55']}]},
    'journal-big':{min:12,chips:[{label:'write a 0',words:['zero','0','6.30','7.0','7.00','write']},
                                 {label:'keep sharing',words:['keep','share','leftover','left over','hundredths','nothing left','until']},
                                 {label:'the amount stays the same',words:['same','does not change','doesn\'t change','still','check','multiply']}]},
    'journal-prove':{min:12,chips:[{label:'the last tenth',words:['tenth','10 hundredths','ten hundredths','break','broke','8.50','zero','0']},
                                   {label:'the answer',words:['4.25','425']},
                                   {label:'the check',words:['2 × 4.2','8.4','check','multiply','2 × 4.25','8.5','wrong']}]}},
  bigIdea:'When something is left after the last digit, write a 0 after it and keep sharing: 6.3 = 6.30, and the leftover tenth becomes 10 hundredths that can be shared. A zero at the end never changes the amount; it only gives the leftover a place to go. A whole number works the same way: 7 = 7.0 = 7.00. Keep going until nothing is left, then check by multiplying.',
  words:[{w:'leftover',d:'what is still there after every group got the same; a leftover tenth breaks into hundredths'},
         {w:'write a 0',d:'put a 0 after the last digit (6.3 = 6.30) so the leftover has a place to go; the amount stays the same'},
         {w:'bring down',d:'move the next digit, or a 0 you wrote, down next to what is left'},
         {w:'check by multiplying',d:'multiply one group by the number of groups; you should get back the amount you started with'}],
  intendedWrong:['5.1 ÷ 2 = 2.5','9.3 ÷ 2 = 4.6','8.5 ÷ 2 = 4.2'],
  models:{mental:bind(modelMental),think:bind(modelThink),guided:bind(modelGuided),table:bind(modelTable),
          fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/14-07/", "clips": {"e2787090": "sim-e2787090.mp3?v=85211b95", "0c6c674b": "sim-0c6c674b.mp3?v=f33bc3e9", "043fce79": "sim-043fce79.mp3?v=b1d80bef", "2b453074": "sim-2b453074.mp3?v=f4861bf7", "e0d2e9c2": "sim-e0d2e9c2.mp3?v=de3d0b03", "c097587a": "sim-c097587a.mp3?v=496c04e9", "55278b72": "sim-55278b72.mp3?v=5cc35876", "72aabcf4": "sim-72aabcf4.mp3?v=f6252011", "e8c13bff": "sim-e8c13bff.mp3?v=7dff10f4", "1e7f2eb3": "sim-1e7f2eb3.mp3?v=4c0cfe6e", "b4977fc6": "sim-b4977fc6.mp3?v=fd9d0cfe", "e265c67b": "sim-e265c67b.mp3?v=907c1484", "cefbdcee": "sim-cefbdcee.mp3?v=7318f15e", "d90b0fd0": "sim-d90b0fd0.mp3?v=2e865cae", "894d684a": "joost-894d684a.mp3?v=f88bf025", "662f8ef0": "joost-662f8ef0.mp3?v=b159a730", "ecd2183b": "joost-ecd2183b.mp3?v=1aaed1ba", "251980ef": "joost-251980ef.mp3?v=c9f340ec", "11d45149": "joost-11d45149.mp3?v=0a35070b"}};

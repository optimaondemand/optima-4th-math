/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/14-01 — edit there, not here */
window.PQ_VIDEO={"lesson": "14.01", "grade": 4, "prefix": "g4math-14-01", "manifestKey": "g4math-14-01", "title": "Multiplying Tenths and Hundredths", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: equal groups of tenths on the Group Builder (build one plate, copy it, trade ten tenths for a whole), then the same fact in hundredths (produced: Claire + Stevin; Q4, AUDIO PENDING)", "title": "Groups of Tenths", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Three jars", "tag": "3 × 0.8", "title": "3 groups of 8 tenths", "col": "#1A6B8E", "body": "24 tenths: trade ten for a whole, twice."}, {"label": "Hundredths", "tag": "3 × 0.08", "title": "3 groups of 8 hundredths", "col": "#C2415B", "body": "24 hundredths: 2 tenths and 4 hundredths."}], "script": "[Stevin] Goedemorgen. At the mint, every coin is weighed. Today we weigh many things of the same size, all at once.\n\n[ON SCREEN: Three jars]\nFelix fills 3 jars with honey for the bake sale. Each jar holds 0.8 kg. How much honey is that?\n\nSay it as groups: 3 groups of 8 tenths. Build one plate with 8 tenths. Drag it onto the other two plates to copy it.\n\nNow put every plate on the mat. 3 × 8 = 24, so there are 24 tenths. Ten tenths trade for one whole. Trade, and trade again. 2 wholes and 4 tenths: 2.4 kg.\n\nCheck: each jar is almost 1 kg, so three jars are almost 3 kg. 2.4 kg makes sense.\n\nWatch out: 3 × 8 = 24 does not make 0.24 here. You counted tenths, so the answer is 24 tenths.\n\n[ON SCREEN: Hundredths]\nNow 3 spoons of sprinkles, 0.08 kg each. 3 groups of 8 hundredths is 24 hundredths. Ten hundredths trade for one tenth, twice: 2 tenths and 4 hundredths. 0.24 kg.\n\nSame digits, a different place. The fact comes from the times table. The place comes from what is in each group.\n\n[Stevin] Say it as groups, multiply, keep the place, and trade. Your turn: muffins with nuts on top."}}};
/* Lesson 4.14.01 · Multiplying Tenths and Hundredths · the classical-guide layer (Simon Stevin, pictured at the mint, Dordrecht)
   Equal groups of tenths are counted like equal groups of anything: 3 groups of 6 tenths is 18 tenths, 1.8.
   Centerpiece: the Group Builder (OAOKit.groupTray): build one plate, copy it, put every plate on the mat, trade ten for one.
   Windows: the mint's silver blanks weighed in tenths (the same move as Mia's three batches). The IP wins: see notes.md.
   Honest history: Stevin wrote De Thiende (1585) for people like mint-masters and argued that weights should be cut into
   tenths. There is no record that he visited the mint in Dordrecht; the windows say "picture him there". His rule for
   multiplying: work as with whole numbers, then the product keeps the mark that says tenths. */
var CW_DATA = {
  key:'g4-4-14-01', room:'mint',
  place:{t1:'DORDRECHT · 1585'},
  windows:{
    /* Warm-Up opener: three silver blanks, each six tenths of an ounce, weighed as one amount. */
    weights:{title:'Three Silver Blanks', sub:'One weight for all three', play:'Into the mint',
      alt:'The mint of Holland in Dordrecht. Brick walls, coin bags and silver bars on the shelves, and a great balance scale on a long counting table. Three small trays stand on the table, each holding six tenth-pieces.',
      people:['sim'],
      objects:[{id:'blanks',kind:'plates',x:84,y:86,w:84,h:9,n:3,t:6,name:'3 blanks'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'scale',label:'The great scale',x:104,y:44,w:82,h:42,zoom:1.5,
         card:'<b class="h">The mint\'s scale</b>Every coin is weighed before it is struck. Too light, and the coin cheats the buyer. Too heavy, and it wastes silver.',
         lines:['Every coin is weighed here. Too light cheats the buyer. Too heavy wastes silver.']},
        {id:'shelf',label:'The silver shelf',x:6,y:26,w:56,h:50,zoom:1.5,
         card:'<b class="h">Bags and bars</b>Silver comes in as bars. It leaves as coins, counted into bags.',
         lines:['Silver comes in as bars and leaves as coins, counted into bags.']}],
      script:[
        {narr:'Picture Simon Stevin on a visit to the mint of Holland, in the town of Dordrecht. He wrote his little book, The Tenth, for people like the mint-masters who work here.'},
        {w:'sim',t:'Goedemorgen. My book shows how to add and take away tenths. Now comes its second half: multiplying.'},
        {explore:{need:2}},
        {enter:'joost'},
        {w:'joost',t:'Master, the mint-master cut three silver blanks. Each one weighs six tenths of an ounce. He wants one weight for all three.'},
        {card:'<b class="h">The mint-master\'s note</b><span class="hand">3 blanks<br>each one: 6 tenths of an ounce<br>all three together: ?</span>'},
        {focus:['blanks']},{tags:['blanks:name']},
        {w:'sim',t:'Three groups of six tenths. Count them the way you count three groups of six coins.',wonder:'Three groups of 6 apples is 18 apples. What is three groups of 6 tenths?'},
        {prompt:'All three blanks on the scale together. More than one whole ounce, or less?',save:'predict',choice:[
          {id:'more',say:'More than one whole ounce.',then:[{w:'sim',t:'Maybe. Ten tenths make one whole ounce. Count them.'}]},
          {id:'less',say:'Less than one whole ounce.',then:[{w:'sim',t:'Maybe. Each blank is small. Count all the tenths first.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'sim',t:'Good. Build the groups first, then you will see.'}]}]},
        {w:'sim',t:'The bake sale has the same problem with sugar. Try it there.'}],
      end:{task:'One batch of lemon bars needs <b>0.6 kg</b> of sugar. Build <b>3 batches</b>, then write how much sugar in all.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the plates ↓'}}},

    /* Lesson, before Find and Fix: Joost wrote 7 groups of 2 tenths as 0.14. */
    proof:{title:'Joost Writes It Down', sub:'Fourteen hundredths?', play:'Back to the scale',
      alt:'Joost holds the mint\'s ledger beside seven small trays on the counting table, each with two tenth-pieces. Stevin looks at the page.',
      people:['sim','joost'],
      objects:[{id:'trays',kind:'plates',x:80,y:86,w:118,h:9,n:7,t:2,name:'7 blanks'},
               {id:'ledger',kind:'note',x:232,y:90,w:22,h:16,name:'the ledger'}],
      script:[
        {w:'joost',t:'I wrote the next weighing in the ledger, Master. Seven blanks, two tenths of an ounce each. I wrote nought point one four.'},
        {card:'<b class="h">Joost\'s ledger</b><span class="hand">7 × 0.2 = 0.14</span>'},
        {focus:['trays']},{tags:['trays:name']},
        {w:'sim',t:'Fourteen hundredths of an ounce? That is a pinch of silver dust. Look at the trays.'},
        {w:'joost',t:'Seven groups of two tenths. Fourteen tenths. That is more than one whole ounce.'},
        {w:'sim',t:'Tenths times a whole number make tenths. Fourteen tenths is one whole and four tenths.',wonder:'Where does a 1 go when you have fourteen tenths?'},
        {w:'sim',t:'Strike that line, Joost, and write it again.'}],
      end:{task:'Ana made the same slip on her recipe card. Find her mistake and write the real amount.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to the recipe card ↓'}}},

    /* Show What You Know, at the end: honest history about Stevin's rule and his marks. */
    wrap:{title:'The Weights Are Written', sub:'How Stevin wrote a product', play:'Back to the scale',
      alt:'Stevin and Joost at the counting table in the evening light, the ledger open beside the great scale.',
      people:['sim','joost'],
      objects:[{id:'ledger',kind:'note',x:150,y:86,w:26,h:20,name:'the ledger'}],
      script:[
        {w:'joost',t:'Every weight is in the ledger, Master. Groups of tenths, counted like groups of anything.'},
        {w:'sim',t:'Good. Now the honest part. My book did not invent multiplying tenths. Merchants and astronomers worked with tenths before me.'},
        {card:'<b class="h">Stevin\'s rule for multiplying</b><span class="hand">Multiply as with whole numbers.<br>Then keep the mark that says what you counted.<br>Tenths times a whole number: tenths.</span>'},
        {w:'sim',t:'I wrote a small circled one after a digit to mean tenths. You write a point. The idea is the same.'},
        {w:'joost',t:'Tomorrow the bars are bigger: whole ounces and tenths together.'},
        {w:'sim',t:'Then we multiply the whole ounces too, and write it in columns.'}],
      end:{lead:'📜 Tenths, multiplied',task:'You multiplied tenths and hundredths by making equal groups. Next, each group has whole ones too.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'sim',name:'Simon Stevin',role:'Engineer and writer',ride:'gauge',
    hello:'Goedemorgen! Up here if you need me. Today we multiply tenths.',
    top:'Goedemorgen!',bottom:'Goed gedaan! Well done!',
    decor:[{at:0.45,kind:'thiende',say:'The title page of my book, The Tenth. Its second half is multiplying and dividing.'}],
    tabs:{
      warmup:{say:'Warm up first. Then we build equal groups.',
        ask:[{q:'What is an equal group?',a:'Groups that all hold the same amount, like 3 plates with 0.6 kg of sugar on each.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Say each one as groups first.',
        ask:[{q:'How do I check my answer?',a:'Ask if it makes sense. Is each group less than one whole? Then a few groups can\'t make a huge amount.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Quick facts: times tables, and trading ten for one.',
        ask:[{q:'How many tenths are in 1 whole?',a:'Ten. Ten tenths trade for one whole.'}]},
      {sel:'#mk-mental',say:'Split the big number, multiply each part, then add.',
        ask:[{q:'Why split it?',a:'Tens and ones are easy to multiply on their own. Then you add the two answers.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s bake sale jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Build one plate, copy it, then put every plate on the mat.',
        ask:[{q:'How do I copy a plate?',a:'Drag the little "drag" tab on plate 1 onto an empty plate. Do it once for each empty plate.'},
             {q:'How many pieces go on plate 1?',a:'One batch needs 0.6 kg. How many tenths is 0.6?'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Your turn. Hundredths this time.',
        ask:[{q:'Which piece is a hundredth?',a:'The small square. Ten of them trade for one sky-blue tenth.'}]},
      {sel:'#mk-key',say:'These are my rules for groups of tenths.',
        ask:[{q:'Why keep the place?',a:'Because you counted tenths. 18 tenths is still tenths until you trade ten of them for a whole.'}]},
      {sel:'#mk-worked',say:'Read across each row. Only the place moves.',
        ask:[{q:'Why are all the digits 1 and 8?',a:'Each row is 9 groups of 2 of something. 9 × 2 = 18 every time. Only the size of the something changes.'}]},
      {sel:'#mk-table',say:'One fact, a new place each time.',
        ask:[{q:'How do I start?',a:'Say it as groups: 6 groups of 6 tenths. Multiply 6 × 6, and keep the word tenths.'}]},
      {sel:'#mk-fix',say:'Ana wrote hundredths for tenths. Can you find it?',
        ask:[{q:'What did she do wrong?',a:'6 groups of 2 tenths is 12 tenths. She wrote 12 hundredths instead.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Say it as groups, multiply like a times fact, keep the place, and trade ten for one.'}]},
      {sel:'#mk-prove',say:'Prove it! Is Leo right?',
        ask:[{q:'What makes a good proof?',a:'Build the plates and count. Then say what 0.27 would look like, and why it is too small.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function head(m,text){var h=document.createElement('h5');h.className='cw-round';h.innerHTML=text;m.appendChild(h);return h;}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}

/* Warm-Up · Mental Math: split the big number (whole numbers only: Unit 4) */
function modelMental(m){
  OAOKit.mentalMath(m,{key:'g4-4-14-01-mm',name:'Split the Big Number',
    how:'Split the bigger number into tens and ones. Multiply each part, then add the two answers.',
    example:{q:'3 × 21 = ?',steps:['Split 21 into 20 and 1.','3 × 20 = 60 and 3 × 1 = 3.','60 + 3 = 63.']},
    problems:[{q:'4 × 12 = ?',a:48,hint:'4 × 10 = 40 and 4 × 2 = 8.'},
              {q:'3 × 23 = ?',a:69,hint:'3 × 20 = 60 and 3 × 3 = 9.'},
              {q:'5 × 13 = ?',a:65,hint:'5 × 10 = 50 and 5 × 3 = 15.'}]});
}
/* Warm-Up · Think: 3 batches of 0.6 kg (1.8 kg) */
function modelThink(m){
  OAOKit.groupTray(m,{key:'g4-4-14-01-think',groups:3,each:'0.6',unit:'kg',plate:'batch',
    todo:'<b>Three batches.</b> One batch of lemon bars needs <b>0.6 kg</b> of sugar. Build batch 1, copy it onto the other two, then put every batch on the mat.',
    q:'Sugar in all:',answer:'1.8',
    mistakes:[{v:'0.18',text:'0.18 is 18 hundredths, a tiny amount. You counted 18 tenths: a whole rod and 8 tenths.'},{v:'18',text:'18 kg would be nine big bags of sugar. Look at the mat: 1 whole and 8 tenths.'}],
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-14-01-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={more:'Before you built the plates, you thought all three would make MORE than one whole. You were right!',
            less:'Before you built the plates, you thought all three would make LESS than one whole.',
            unsure:'Before you built the plates, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 Three groups, counted</div>'
    +'<p style="text-align:center;font-weight:800;">3 groups of 6 tenths = 18 tenths = 1 whole and 8 tenths: <b>1.8 kg</b>.</p>'
    +'<p class="cw-same-q"><b>Think:</b> 3 × 6 = 18. Why does the same fact work for tenths?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-14-01-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Simon Stevin:</b> '+PRED[pr.id]+' Eighteen tenths is ten tenths, one whole, and eight more. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'sim',true);}
  (function wait(){if(done('g4-4-14-01-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: 8 muffins × 0.03 kg of nuts (0.24 kg) */
function modelGuided(m){
  OAOKit.groupTray(m,{key:'g4-4-14-01-guided',groups:8,each:'0.03',unit:'kg',plate:'cup',
    todo:'<b>Your turn.</b> Each muffin gets <b>0.03 kg</b> of nuts. Build muffin cup 1, copy it onto all 8 cups, then put every cup on the mat.',
    q:'Nuts in all:',answer:'0.24',
    mistakes:[{v:'2.4',text:'2.4 kg would be more than two whole kilograms. You counted hundredths: small squares.'},{v:'0.024',text:'There is no place that small on the mat. 24 hundredths is 2 tenths and 4 hundredths.'}]});
}
/* Lesson · Job 2: same fact, new place: 6 × 0.6, 6 × 0.06, 5 × 0.7, 5 × 0.07 */
function modelTable(m){
  OAOKit.asks(sub(m),'g4-4-14-01-table',[
    {q:'6 × 6 = 36, so 6 × 0.6 =',a:'3.6',m:[{v:'0.36',text:'6 groups of 6 tenths is 36 tenths. Ten tenths make a whole: 36 tenths is 3 wholes and 6 tenths.'}],hint:'6 groups of 6 tenths is 36 tenths. Trade tens of them for wholes.'},
    {q:'6 × 0.06 =',a:'0.36',m:[{v:'3.6',text:'These are hundredths: 36 hundredths is 3 tenths and 6 hundredths.'}],hint:'6 groups of 6 hundredths is 36 hundredths.'},
    {q:'5 × 7 = 35, so 5 × 0.7 =',a:'3.5',m:[{v:'0.35',text:'5 groups of 7 tenths is 35 tenths: 3 wholes and 5 tenths.'}],hint:'5 groups of 7 tenths is 35 tenths.'},
    {q:'5 × 0.07 =',a:'0.35',m:[{v:'3.5',text:'These are hundredths: 35 hundredths is 3 tenths and 5 hundredths.'}],hint:'5 groups of 7 hundredths is 35 hundredths.'}],
    function(){setJob('j2',m);});
  if(done('g4-4-14-01-table'))setJob('j2',m);
}
/* Lesson · Job 3: Ana wrote 6 × 0.2 = 0.12. The mat shows 1.2. */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Ana\'s recipe card: "6 × 0.2 = 0.12 kg of butter"';m.appendChild(c);
  OAOKit.groupTray(sub(m),{key:'g4-4-14-01-fix',groups:6,each:'0.2',unit:'kg',plate:'batch',
    todo:'Build <b>6 batches</b> with <b>0.2 kg</b> of butter on each. Put them on the mat, then write the real amount.',
    q:'Butter in all:',answer:'1.2',
    mistakes:[{v:'0.12',text:'That is Ana\'s answer: 12 hundredths. The mat shows tenths. Count them, and trade ten of them.'}],
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: 3 × 0.9 = 2.7 (Leo says 0.27) */
function modelProve(m){
  OAOKit.groupTray(m,{key:'g4-4-14-01-prove',groups:3,each:'0.9',unit:'',plate:'plate',
    todo:'Build <b>3 plates</b> with <b>0.9</b> on each. Put them on the mat, trade, then write the product.',
    q:'3 × 0.9 =',answer:'2.7',
    mistakes:[{v:'0.27',text:'That is Leo\'s answer. Look at the mat: whole rods, not small squares.'}]});
}
/* Show What You Know · the optional bonus: two steps (4 × 0.7 = 2.8, then 3 − 2.8 = 0.2) */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): the brownie trays</div>'
    +'<p>Mia makes <b>4 trays</b> of brownies. Each tray needs <b>0.7 kg</b> of chocolate. She has a <b>3 kg</b> box of chocolate.</p>';
  OAOKit.asks(sub(wrap),'g4-4-14-01-bonus',[
    {q:'How much chocolate do the 4 trays need?',a:'2.8',u:'kg',m:[{v:'0.28',text:'4 groups of 7 tenths is 28 tenths: 2 wholes and 8 tenths.'}],hint:'4 groups of 7 tenths.'},
    {q:'How much chocolate is left in the box?',a:'0.2',u:'kg',hint:'Start from 3 kg and take away your first answer.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.14.01', key:'g4-4-14-01', title:'Multiplying Tenths and Hundredths', unit:14, level:'Three Silver Blanks', standard:'MA.5.NSO.2.4', boss:null,
  problem:{title:'Equal Groups',text:'Each job makes equal groups of tenths or hundredths for the class bake sale. Each job below uses today\'s math.',jobWord:'Bake sale job',jobsTitle:'Bake sale jobs'},
  jobs:[
    {id:'j1',t:'Build the three batches',w:'Warm-Up · Three Batches',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Fill in the price board',w:'Lesson · Same Fact, New Place',go:'#mk-table',tab:'learn',coins:0},
    {id:'j3',t:'Fix Ana\'s recipe card',w:'Lesson · Ana\'s Recipe Card',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .gb-plates',i:0,rungs:['One batch needs 0.6 kg. That is 6 tenths: drag 6 sky-blue pieces onto batch 1.',
      'Drag batch 1 onto each empty batch. Then drag every batch onto the mat, and trade ten tenths for one whole.',
      'With other numbers: 4 groups of 2 tenths is 8 tenths, written 0.8.']},
    {sel:'#mk-guided .gb-plates',i:0,rungs:['0.03 kg is 3 hundredths: three small squares on cup 1.',
      'After every cup is on the mat, count the small squares. Trade ten of them for one tenth.',
      'With other numbers: 6 groups of 4 hundredths is 24 hundredths, written 0.24.']},
    {sel:'#mk-table .u13-asks',i:0,inside:false,rungs:['Say the first one as groups: 6 groups of 6 tenths.',
      '6 × 6 = 36, so it is 36 tenths. Ten tenths make a whole.',
      'With other numbers: 4 groups of 8 tenths is 32 tenths, 3.2.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Say it as groups: 6 groups of 2 tenths. Tenths or hundredths?',
      '6 × 2 = 12, so it is 12 tenths. Trade ten of them for one whole.',
      'Tenths go in the first place after the point: 1.2, not 0.12.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['Say it as groups: 8 groups of 4 tenths.',
      '8 × 4 = 32, so 32 tenths. How many wholes is that?',
      'With other numbers: 8 groups of 3 tenths is 24 tenths, 2.4.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['How many groups? 9 cupcakes. What is in each? 5 hundredths.',
      '9 × 5 = 45, so 45 hundredths. That is 4 tenths and 5 hundredths.',
      'With other numbers: 7 cups with 0.04 kg each is 28 hundredths, 0.28 kg.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','plate','plates','batch','pieces','tenth','tenths','sugar','0.6','3','three','same']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','more','less','whole','kilogram','kg']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['felix','hazel','atlas','cora','groups','plates','tenths','3 × 6','18','1.8','trade','sense']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['0.12','hundredths','second place','wrong','tiny','too small','12 hundredths']},
                                 {label:'the fix',words:['1.2','12 tenths','tenths','one whole','1 whole','trade','first place']}]},
    'journal-big':{min:12,chips:[{label:'say it as groups',words:['groups','group','plates','equal','times','×']},
                                 {label:'keep the place and trade',words:['tenths','hundredths','place','trade','ten','whole','keep']},
                                 {label:'an example of your own',words:['0.','×','=','kg']}]},
    'journal-prove':{min:12,chips:[{label:'what you built',words:['3 plates','three plates','plates','groups','9 tenths','nine tenths','27 tenths','mat']},
                                   {label:'the answer',words:['2.7','27 tenths','two wholes','2 wholes']},
                                   {label:'why Leo is wrong',words:['0.27','hundredths','tiny','wrong','not right','too small','squares']}]}},
  bigIdea:'To multiply tenths or hundredths by a whole number, say it as equal groups: 3 × 0.6 is 3 groups of 6 tenths. Multiply like a times-table fact and keep the place, so 3 groups of 6 tenths is 18 tenths. When you have ten of a kind, trade: 18 tenths is 1 whole and 8 tenths, 1.8. Check that the answer makes sense.',
  words:[{w:'equal groups',d:'groups that all hold the same amount; 3 plates with 0.6 kg on each are 3 equal groups'},
         {w:'product',d:'the answer to a multiplication; the product of 3 and 0.6 is 1.8'},
         {w:'trade',d:'swap ten small pieces for one of the next bigger piece; the amount stays the same'},
         {w:'kilogram',d:'a unit for how heavy something is; a big bag of sugar is about 2 kg'}],
  intendedWrong:['6 × 0.2 = 0.12','7 × 0.2 = 0.14','3 × 0.9 = 0.27','3 × 0.6 is not 0.18'],
  models:{mental:bind(modelMental),think:bind(modelThink),guided:bind(modelGuided),table:bind(modelTable),
          fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/14-01/", "clips": {"1542b825": "sim-1542b825.mp3?v=117e2cbd", "2fa5b039": "sim-2fa5b039.mp3?v=71599d52", "163858cf": "sim-163858cf.mp3?v=68e6a39a", "214b1595": "sim-214b1595.mp3?v=bd450bd4", "d9a8ebef": "sim-d9a8ebef.mp3?v=852c252b", "a9aaeaeb": "sim-a9aaeaeb.mp3?v=ad44a2c6", "670c5a34": "sim-670c5a34.mp3?v=1ef2baa7", "0ad614dd": "sim-0ad614dd.mp3?v=febb10cc", "4f5b0bf9": "sim-4f5b0bf9.mp3?v=275f813a", "de991611": "sim-de991611.mp3?v=3b5837b6", "392bd842": "sim-392bd842.mp3?v=6c663ed7", "ed789a91": "sim-ed789a91.mp3?v=855e8e8a", "e0dcab1e": "sim-e0dcab1e.mp3?v=b24bbca2", "469c4a7d": "sim-469c4a7d.mp3?v=6a088f11", "ba3ce2f6": "joost-ba3ce2f6.mp3?v=1ae83c5b", "84c78607": "joost-84c78607.mp3?v=9f55eb96", "e7f48dd2": "joost-e7f48dd2.mp3?v=bdda02c5", "81e5abed": "joost-81e5abed.mp3?v=2cb0cb6d", "e112d65f": "joost-e112d65f.mp3?v=3d3f2ccf"}};

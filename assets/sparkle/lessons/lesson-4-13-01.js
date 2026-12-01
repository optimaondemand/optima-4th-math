/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/13-01 — edit there, not here */
window.PQ_VIDEO={"lesson": "13.01", "grade": 4, "prefix": "g4math-13-01", "manifestKey": "g4math-13-01", "title": "Adding and Subtracting Tenths", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: count tenths in the Punch Pitcher, then in columns (produced: Claire + Stevin)", "title": "Tenths Add Up Like Anything Else", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Count the tenths", "tag": "1.6 + 1.2", "title": "Pour and count", "col": "#1A6B8E", "body": "Whole liters with whole liters, tenths with tenths."}, {"label": "Line up the points", "tag": "COLUMNS", "title": "Ones over ones, tenths over tenths", "col": "#C2415B", "body": "Tenths first, then ones."}], "script": "[Stevin] Goedemorgen. In my little book, The Tenth, the first rule is adding tenths. The good news: you already know how. Watch.\n\n[ON SCREEN: Count the tenths]\nHere is a pitcher marked in ten equal bands. Ten bands make one liter, so each band is one tenth of a liter.\n\nThe punch table has 1.6 liters: one full pitcher, and six bands in the next. Leo pours in 1.2 liters more.\n\nHow many ones? How many tenths? Pour the whole liter first. Now two full pitchers. Then the tenths, one band at a time: six bands, and two more, makes eight bands.\n\nTwo whole liters and eight tenths. We write that 2.8 liters. Six tenths and two tenths make eight tenths, just as six and two make eight.\n\n[ON SCREEN: Line up the points]\nNow the same thing in columns. Write 1.6, and 1.2 under it, with the decimal points lined up. The ones sit over the ones, and the tenths over the tenths.\n\nAdd the tenths: six and two make eight. Add the ones: one and one make two. Bring the point straight down: 2.8.\n\nTaking away works the same way. 3.9 liters, and 1.7 liters poured out. Tenths: nine take away seven is two. Ones: three take away one is two. That leaves 2.2 liters.\n\nWatch out: four tenths and one tenth is five tenths, 0.5. Not 0.05. That would be five hundredths, just a few drops.\n\nDoes it make sense? Two small amounts make a small amount. Count the tenths, keep ones with ones, and line up the points.\n\n[Stevin] Tenths are counted like anything else. Your turn first: the punch table has 4.1 liters. Pour in 1.6 liters more."}}};
/* Lesson 4.13.01 · Adding and Subtracting Tenths · the classical-guide layer (Simon Stevin, Plantijn's print shop, Leiden 1585)
   Tenths add and subtract like anything else you count. Centerpiece: the Punch Pitcher (OAOKit.tenthsStrip mode 'pour'),
   the Unit 12 gauge stood upright: ten bands make one liter. Windows: a wine-gauger's two casks (the same move as Mia's
   two juices). The IP wins: see notes.md. Honest history: Stevin wrote De Thiende (1585) to show that tenths are worked
   "with whole numbers"; he did not invent decimal fractions, and he wrote a circled 1 after a digit, not a dot. */
var CW_DATA = {
  key:'g4-4-13-01', room:'press',
  place:{t1:'LEIDEN · 1585'},
  windows:{
    /* Warm-Up opener: the wine-gauger's two casks, 3 tenths and 4 tenths, to be told as one number. */
    casks:{title:'The Gauger\'s Two Casks', sub:'One number for both', play:'Into the print shop',
      alt:'Plantijn\'s print shop in Leiden. Printed pages dry on a line under the beams, and a wooden press stands by the door. Two small casks wait on the floor, each with a measuring rod standing in it, marked in ten equal parts.',
      people:['sim'],
      objects:[{id:'cask1',kind:'staff',x:118,y:84,w:10,h:60,parts:10,level:3,name:'cask 1'},
               {id:'cask2',kind:'staff',x:158,y:84,w:10,h:60,parts:10,level:4,name:'cask 2'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'book',label:'The proof sheets',x:30,y:20,w:96,h:24,zoom:1.5,
         card:'<b class="h">De Thiende · The Tenth</b>Stevin\'s little book, printed here in 1585. Its first rule is how to add tenths. Its second is how to subtract them.',
         lines:['My little book. Its first rule is how to add tenths.']},
        {id:'cask1',label:'The two casks',x:108,y:78,w:72,h:70,zoom:1.5,
         card:'<b class="h">The gauger\'s casks</b>Each rod is marked in ten equal parts. One cask is filled to 3 marks, the other to 4.',
         lines:['Each cask is marked in ten. Three marks here, four there.']}],
      script:[
        {w:'sim',t:'Goedemorgen. I am Simon Stevin, and this is the print shop where my little book is being made. It is called The Tenth.'},
        {w:'sim',t:'It shows how to work with tenths. Its first two rules are adding them and taking them away.'},
        {explore:{need:2}},
        {narr:'A wine-gauger has left two small casks by the press. A measuring rod stands in each one.'},
        {enter:'joost'},
        {w:'joost',t:'The gauger wants one number for both casks, Master. Three tenths in this one, four tenths in that one.'},
        {card:'<b class="h">The gauger\'s note</b><span class="hand">Cask 1: 3 tenths<br>Cask 2: 4 tenths<br>Both together: ?</span>'},
        {focus:['cask1','cask2']},{tags:['cask1:name','cask2:name']},
        {w:'sim',t:'Then we pour them into one cask and count the tenths.',wonder:'Three tenths and four tenths. How is that like three apples and four apples?'},
        {prompt:'Both casks go into one cask. Will it hold more than one whole cask, or less?',save:'predict',choice:[
          {id:'less',say:'Less than one whole cask.',then:[{w:'sim',t:'Maybe. Count the marks as they fill.'}]},
          {id:'more',say:'More than one whole cask.',then:[{w:'sim',t:'Maybe. A whole cask is all ten marks.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'sim',t:'Good. Pour it first, then you will see.'}]}]},
        {w:'sim',t:'Mia\'s class has the same problem with their punch. Try it there.'}],
      end:{task:'Mia\'s pitcher has <b>0.3 L</b>. Pour in <b>0.4 L</b>, then write how much juice there is.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the pitcher ↓'}}},

    /* Lesson, before Find and Fix: Joost set 2 tenths + 5 tenths in type as 0.07. */
    proof:{title:'Joost Sets the Type', sub:'Seven hundredths?', play:'Back to the press',
      alt:'Joost holds a printed proof sheet beside a cask whose measuring rod is filled to seven of its ten marks. Stevin looks at the sheet.',
      people:['sim','joost'],
      objects:[{id:'cask',kind:'staff',x:138,y:84,w:10,h:60,parts:10,level:7,name:'the cask'},
               {id:'sheet',kind:'note',x:180,y:96,w:22,h:16,name:'Joost\'s proof'}],
      script:[
        {w:'joost',t:'I set the gauger\'s sum in type, Master. Two tenths and five tenths. I printed nought point nought seven.'},
        {card:'<b class="h">Joost\'s proof</b><span class="hand">0.2 + 0.5 = 0.07</span>'},
        {focus:['cask']},{tags:['cask:name']},
        {w:'sim',t:'Seven hundredths? That is a few drops. Look at the cask.'},
        {w:'joost',t:'Seven of the ten marks are full. That is most of the cask.'},
        {w:'sim',t:'Tenths and tenths make tenths. Seven tenths, not seven hundredths.',wonder:'Which place after the point holds tenths: the first one, or the second?'},
        {w:'sim',t:'Pull that line, Joost, and set it again.'}],
      end:{task:'Ana made the same slip on Mia\'s punch card. Find her mistake and write the real amount.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to the punch card ↓'}}},

    /* Show What You Know, at the end: the page is set; honest history about tenths and the dot. */
    wrap:{title:'The Page Is Set', sub:'How Stevin wrote a tenth', play:'Back to the press',
      alt:'Stevin and Joost by the press in the evening light, a printed page of De Thiende pinned to the drying line.',
      people:['sim','joost'],
      objects:[{id:'sheet',kind:'note',x:150,y:96,w:26,h:20,name:'the printed page'}],
      script:[
        {w:'joost',t:'The page is set, Master. Every sum in tenths, worked just like whole numbers.'},
        {w:'sim',t:'Good. Now the honest part. I did not invent tenths. Others used them long before me.'},
        {card:'<b class="h">How Stevin wrote it</b><span class="hand">Stevin: 7 with a small circled 1 after it<br>Today: 0.7<br>The dot came about thirty years later.</span>'},
        {w:'sim',t:'And I did not write a dot. I put a small circled one after the seven to say it counts tenths.'},
        {w:'joost',t:'The dot is quicker to set in type.'},
        {w:'sim',t:'Perhaps. Tomorrow the gauger brings bigger casks. Some will spill past a whole one.'}],
      end:{lead:'📜 Tenths, added',task:'You added and subtracted tenths by counting them. Next, the tenths add up to ten or more.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'sim',name:'Simon Stevin',role:'Engineer and writer',ride:'gauge',
    hello:'Goedemorgen! Up here if you need me. Today we add tenths.',
    top:'Goedemorgen!',bottom:'Goed gedaan! Well done!',
    decor:[{at:0.45,kind:'thiende',say:'The title page of my book, The Tenth. It was printed right here, in 1585.'}],
    tabs:{
      warmup:{say:'Warm up first. Then we pour tenths together.',
        ask:[{q:'What is a tenth of a liter?',a:'One of ten equal bands in a one-liter pitcher. Ten of them fill the pitcher.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Ones with ones, tenths with tenths.',
        ask:[{q:'How do I check my answer?',a:'Ask if it makes sense. Two small amounts can\'t make a big one.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Quick facts: tenths, and small adding and taking away.',
        ask:[{q:'How many tenths are in 1.8?',a:'One whole is ten tenths. Ten and eight more.'}]},
      {sel:'#mk-mental',say:'Same places together: tens with tens, ones with ones.',
        ask:[{q:'Why add the same places?',a:'Because tens and ones are different sizes. You can only count things of the same size together.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s punch jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Pour one tenth at a time, and count the bands.',
        ask:[{q:'How do I pour?',a:'Drag a 0.1 L cup from the shelf into the pitchers, once for each tenth. One band fills each time.'},
             {q:'Why is the first pitcher only three bands full?',a:'It already has 0.3 L of orange juice: three tenths of a liter.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Your turn. Pour the whole liter, then the tenths.',
        ask:[{q:'What do I count first?',a:'The full pitchers. Each one is a whole liter. Then the bands in the last pitcher.'}]},
      {sel:'#mk-key',say:'These are my rules for tenths.',
        ask:[{q:'Why line up the points?',a:'So the tenths sit over the tenths and the ones over the ones.'}]},
      {sel:'#mk-worked',say:'Read this one slowly. Add first, then subtract.',
        ask:[{q:'Why is the answer so small?',a:'The guests drank most of the punch. Less than half a liter is left.'}]},
      {sel:'#mk-table',say:'Two pitchers, in columns. Tenths first.',
        ask:[{q:'What goes in the little boxes on top?',a:'Nothing today. Those are for when ten tenths have to be traded. That comes next lesson.'}]},
      {sel:'#mk-fix',say:'Ana wrote hundredths for tenths. Can you find it?',
        ask:[{q:'What did she do wrong?',a:'She put the 7 in the second place after the point, the hundredths place. Tenths go in the first place.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Count the tenths like anything else, and keep ones with ones and tenths with tenths.'}]},
      {sel:'#mk-prove',say:'Prove it! Is Leo right?',
        ask:[{q:'What makes a good proof?',a:'Pour it and count the bands. Then say what 0.06 L would look like.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function head(m,text){var h=document.createElement('h5');h.className='cw-round';h.innerHTML=text;m.appendChild(h);return h;}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}
var NAVY='#0E2A4A',BLUE='#1A6B8E',SKY='#55C8E8';
function jug(t,alt){var g='',band=12,w=34,pad=6;g+='<rect x="'+pad+'" y="'+(pad+10)+'" width="'+w+'" height="120" fill="#fff" stroke="'+NAVY+'" stroke-width="2"/>';
  for(var b=0;b<t;b++)g+='<rect x="'+(pad+1)+'" y="'+(pad+10+120-(b+1)*band)+'" width="'+(w-2)+'" height="'+band+'" fill="'+SKY+'"/>';
  for(var k=1;k<10;k++)g+='<line x1="'+pad+'" y1="'+(pad+10+k*band)+'" x2="'+(pad+w)+'" y2="'+(pad+10+k*band)+'" stroke="#9fb9c8"/>';
  return '<svg viewBox="0 0 46 142" class="mk-svg" style="max-width:70px" role="img" aria-label="'+alt+'">'+g+'</svg>';}

/* Warm-Up · Mental Math: same places together (two-digit adding and taking away, no regrouping: known from Grade 2) */
function modelMental(m){
  OAOKit.mentalMath(m,{key:'g4-4-13-01-mm',name:'Same Places Together',
    how:'Add or take away the tens with the tens and the ones with the ones.',
    example:{q:'53 + 24 = ?',steps:['Tens: 5 tens and 2 tens make 7 tens.','Ones: 3 and 4 make 7.','7 tens and 7 ones: 77.']},
    problems:[{q:'32 + 45 = ?',a:77,hint:'3 tens and 4 tens, then 2 and 5.'},
              {q:'61 + 27 = ?',a:88,hint:'6 tens and 2 tens, then 1 and 7.'},
              {q:'85 − 42 = ?',a:43,hint:'8 tens take away 4 tens, then 5 take away 2.'}]});
}
/* Warm-Up · Think: 0.3 L + 0.4 L in the Punch Pitcher (0.7 L) */
function modelThink(m){
  OAOKit.tenthsStrip(m,{key:'g4-4-13-01-think',mode:'pour',unit:'L',
    todo:'<b>Party punch.</b> The pitcher has <b>0.3 L</b> of orange juice. Pour in <b>0.4 L</b> of cranberry, one tenth at a time.',
    rounds:[{title:'Orange and cranberry',start:0.3,change:0.4,say:'Pour 0.4 L of cranberry juice into the pitcher.',q:'The pitcher has',answer:'0.7',
      mistakes:[{v:'0.07',text:'0.07 is seven hundredths, a few drops. Look at the pitcher: seven of the ten bands are full.'},{v:'7',text:'7 liters would fill seven whole pitchers. You have one pitcher, not full.'}]}],
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-13-01-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={less:'Before you poured, you thought both casks would make LESS than one whole. You were right!',
            more:'Before you poured, you thought both casks would make MORE than one whole.',
            unsure:'Before you poured, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 One pitcher, counted</div>'
    +'<div style="text-align:center">'+jug(7,'A pitcher with seven of ten bands filled')+'</div>'
    +'<p style="text-align:center;font-weight:800;">3 tenths + 4 tenths = 7 tenths of a liter: <b>0.7 L</b>.</p>'
    +'<p class="cw-same-q"><b>Think:</b> 3 + 4 = 7. Why does the same fact work for tenths?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-13-01-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Simon Stevin:</b> '+PRED[pr.id]+' Seven tenths is seven of the ten bands, less than one whole liter. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'sim',true);}
  (function wait(){if(done('g4-4-13-01-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: 4.1 L + 1.6 L of lemonade (5.7 L) */
function modelGuided(m){
  OAOKit.tenthsStrip(m,{key:'g4-4-13-01-guided',mode:'pour',unit:'L',
    todo:'<b>Your turn.</b> The punch table has <b>4.1 L</b> of lemonade. Pour in <b>1.6 L</b>: the whole liter first, then the tenths.',
    rounds:[{title:'Lemonade',start:4.1,change:1.6,say:'Pour in 1.6 L of lemonade.',q:'The pitchers hold',answer:'5.7',
      mistakes:[{v:'4.7',text:'You counted the tenths. Did you count the whole liter you poured? Count the full pitchers.'},{v:'5.07',text:'Seven bands is seven tenths: the 7 goes right after the point.'}]}]});
}
/* Lesson · Job 2: the punch table in columns: 6.4 + 2.3 and 9.7 − 5.2 */
function modelTable(m){
  var a=sub(m),b=sub(m);
  head(a,'Pitcher 1 · 6.4 L of punch, and 2.3 L more poured in');
  head(b,'Pitcher 2 · 9.7 L of water, and 5.2 L poured out');
  function both(){if(done('g4-4-13-01-table-a')&&done('g4-4-13-01-table-b'))setJob('j2',m);}
  OAOKit.columnForm(sub(a),{key:'g4-4-13-01-table-a',a:'6.4',b:'2.3',op:'+',unit:'L',okSay:'8.7 L. Tenths, then ones.',
    mistakes:[{v:'0.87',text:'The 8 is whole liters: it goes before the point.'}],onDone:both});
  OAOKit.columnForm(sub(b),{key:'g4-4-13-01-table-b',a:'9.7',b:'5.2',op:'-',unit:'L',okSay:'4.5 L. Tenths, then ones.',onDone:both});
  both();
}
/* Lesson · Job 3: Ana wrote 0.2 L + 0.5 L = 0.07 L. The pitcher shows 0.7 L. */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Ana\'s punch card: "0.2 L + 0.5 L = 0.07 L"';m.appendChild(c);
  OAOKit.tenthsStrip(sub(m),{key:'g4-4-13-01-fix',mode:'pour',unit:'L',
    todo:'The pitcher already has <b>0.2 L</b>. Pour in <b>0.5 L</b>, then write the real amount.',
    rounds:[{title:'Ana\'s pitcher',start:0.2,change:0.5,say:'Pour in 0.5 L.',q:'The pitcher really has',answer:'0.7',
      mistakes:[{v:'0.07',text:'That is Ana\'s answer. Count the bands: seven of ten. Seven tenths.'}]}],
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: 0.2 L + 0.4 L = 0.6 L (Leo says 0.06 L) */
function modelProve(m){
  OAOKit.tenthsStrip(m,{key:'g4-4-13-01-prove',mode:'pour',unit:'L',
    todo:'The pitcher has <b>0.2 L</b>. Pour in <b>0.4 L</b>. Then write what the pitcher holds.',
    rounds:[{title:'Leo\'s claim',start:0.2,change:0.4,say:'Pour in 0.4 L.',q:'The pitcher holds',answer:'0.6',
      mistakes:[{v:'0.06',text:'That is Leo\'s answer. Six bands of ten is six tenths.'}]}]});
}
/* Show What You Know · the optional bonus: two steps (2.1 + 3.4 = 5.5, then 5.5 − 1.2 = 4.3) */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): the big punch bowl</div>'
    +'<p>The punch bowl has <b>2.1 L</b>. Mia adds <b>3.4 L</b> of juice. Then the guests drink <b>1.2 L</b>.</p>';
  OAOKit.asks(sub(wrap),'g4-4-13-01-bonus',[
    {q:'How much punch after Mia adds the juice?',a:'5.5',u:'L',m:[{v:'0.55',text:'5 whole liters and 5 tenths: the whole liters go before the point.'}],hint:'Tenths: 1 + 4. Ones: 2 + 3.'},
    {q:'How much is left after the guests drink?',a:'4.3',u:'L',hint:'Start from your first answer. Tenths: 5 − 2. Ones: 5 − 1.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.13.01', key:'g4-4-13-01', title:'Adding and Subtracting Tenths', unit:13, level:'The Gauger\'s Two Casks', standard:'MA.4.NSO.2.7', boss:null,
  problem:{title:'Count the Tenths',text:'Each job pours tenths of a liter in or out of Mia\'s party pitchers. Each job below uses today\'s math.',jobWord:'Punch job',jobsTitle:'Punch jobs'},
  jobs:[
    {id:'j1',t:'Pour the party punch',w:'Warm-Up · Party Punch',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Work the punch table in columns',w:'Lesson · The Punch Table',go:'#mk-table',tab:'learn',coins:0},
    {id:'j3',t:'Fix Ana\'s punch card',w:'Lesson · Ana\'s Punch Card',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .pp-row',i:0,rungs:['Drag the 0.1 L cup into the pitchers four times. Watch the bands fill.',
      'Count all the full bands: the three that were there and the four you poured.',
      'With other numbers: 0.1 L and 0.4 L make 5 tenths of a liter, written 0.5 L.']},
    {sel:'#mk-guided .pp-row',i:0,rungs:['Drag the 1 L jug in once for the whole liter, then the 0.1 L cup six times.',
      'Count the full pitchers: those are the whole liters. Then count the bands in the last pitcher.',
      'With other numbers: 3.2 L and 1.4 L make 4 whole liters and 6 tenths: 4.6 L.']},
    {sel:'#mk-table .cw-round',i:0,inside:false,rungs:['Pitcher 1: tenths first. 4 tenths and 3 tenths.',
      'Then the ones: 6 and 2. Write the answer with the point lined up.',
      'Pitcher 2: tenths 7 − 2, then ones 9 − 5.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Pour the 0.5 L and look at the pitcher. Is it a few drops, or most of a liter?',
      'Seven of ten bands are full. That is seven tenths.',
      'Tenths go in the first place after the point: 0.7, not 0.07.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['Tenths first: 2 tenths and 5 tenths.',
      'Then the ones: 2 and 4.',
      'With other numbers: 3.1 + 1.6 is 4 ones and 7 tenths, 4.7.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['Water left means take away: start with 8.6 L.',
      'Tenths: 6 − 4. Ones: 8 − 3.',
      'With other numbers: 7.9 L − 2.5 L leaves 5.4 L.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','pitcher','bands','ten','tenth','tenths','liter','juice','0.3','0.4','fill']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','more','less','whole','add']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['atlas','felix','hazel','cora','count','bands','tenths','3 + 4','7','0.7','apples','sense']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['0.07','hundredths','second place','wrong','tiny','drops','too small']},
                                 {label:'the fix',words:['0.7','tenths','seven tenths','first place','bands','seven of ten']}]},
    'journal-big':{min:12,chips:[{label:'count the tenths',words:['count','tenths','like','apples','same way','3 + 4']},
                                 {label:'ones with ones, tenths with tenths',words:['ones','tenths','line up','points','decimal point','columns']},
                                 {label:'an example of your own',words:['0.','+','−','-','=','L']}]},
    'journal-prove':{min:12,chips:[{label:'what you poured',words:['0.2','0.4','poured','bands','six','6']},
                                   {label:'the answer',words:['0.6','six tenths','tenths']},
                                   {label:'why Leo is wrong',words:['0.06','hundredths','drops','tiny','wrong','not right','too small']}]}},
  bigIdea:'Tenths add and subtract the same way as anything else you count: 3 tenths and 4 tenths make 7 tenths, so 0.3 + 0.4 = 0.7. Put ones with ones and tenths with tenths, and line up the decimal points when you write the numbers in columns. Add or subtract the tenths, then the ones, and check that the answer makes sense.',
  words:[{w:'tenth',d:'one of ten equal parts of a whole; one band of a one-liter pitcher is a tenth of a liter'},
         {w:'decimal point',d:'the dot between the ones and the tenths'},
         {w:'line up',d:'write numbers in columns so the decimal points sit right on top of each other'},
         {w:'liter',d:'a unit for measuring liquid; a big water bottle holds about one liter'}],
  intendedWrong:['0.2 L + 0.5 L = 0.07 L','0.2 + 0.5 = 0.07','0.2 + 0.4 = 0.06'],
  models:{mental:bind(modelMental),think:bind(modelThink),guided:bind(modelGuided),table:bind(modelTable),
          fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/13-01/", "clips": {"067a5bf1": "sim-067a5bf1.mp3?v=add50750", "4b59ce0e": "sim-4b59ce0e.mp3?v=7401a779", "78f8fa46": "sim-78f8fa46.mp3?v=c2dd72a8", "8ea71d43": "sim-8ea71d43.mp3?v=1df7336a", "41fcf3bc": "sim-41fcf3bc.mp3?v=c39b2f6f", "44724e67": "sim-44724e67.mp3?v=b474f687", "ccc668c1": "sim-ccc668c1.mp3?v=3f4e90b7", "01438a7c": "sim-01438a7c.mp3?v=77db6d87", "74d741fd": "sim-74d741fd.mp3?v=c4daf928", "9c092217": "sim-9c092217.mp3?v=d2e04d14", "76a79b52": "sim-76a79b52.mp3?v=bfea5025", "6cdab6c6": "sim-6cdab6c6.mp3?v=0c5142b7", "868e7dbc": "sim-868e7dbc.mp3?v=3fb3fe2e", "6f7a516d": "sim-6f7a516d.mp3?v=5481be1a", "8f277e27": "sim-8f277e27.mp3?v=86c8b025", "560bcda8": "joost-560bcda8.mp3?v=7fc6c022", "3d1b9344": "joost-3d1b9344.mp3?v=06fc6312", "c74b183f": "joost-c74b183f.mp3?v=f7ac0db5", "e822c98f": "joost-e822c98f.mp3?v=855bbb9e", "6ab6a84a": "joost-6ab6a84a.mp3?v=8639da20"}};

/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/13-03 — edit there, not here */
window.PQ_VIDEO={"lesson": "13.03", "grade": 4, "prefix": "g4math-13-03", "manifestKey": "g4math-13-03", "title": "Subtracting Tenths with Regrouping", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: break one whole into ten tenths on the tray, then in columns (produced: Claire + Stevin)", "title": "Break a Whole into Ten Tenths", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Break a whole", "tag": "6.3 − 2.8", "title": "Not enough tenths: break", "col": "#1A6B8E", "body": "1 whole → 10 tenths. Same amount."}, {"label": "Cross out", "tag": "COLUMNS", "title": "New digits above", "col": "#C2415B", "body": "One less whole, ten more tenths. Add to check."}], "script": "[Stevin] Goedemorgen. Today a cask must give out more tenths than it has loose. A whole cask poured into ten small jugs is still the same wine.\n\n[ON SCREEN: Break a whole]\nThe tray has 6.3 liters: six whole liters and three loose tenths. We need to pour out 2.8 liters.\n\nFirst, estimate: about 6 take away about 3 is about 3.\n\nStart with the tenths. Are there enough tenths to take away? There are three, and we need eight. Not enough.\n\nSo break one whole liter into ten tenths. Now there are five wholes, and thirteen tenths. The same punch, in smaller pieces.\n\nPour out eight tenths: thirteen take away eight leaves five. Pour out two wholes: five take away two leaves three. 3.5 liters left.\n\n[ON SCREEN: Cross out]\nIn columns, write 6.3, and 2.8 under it, points lined up. Three tenths is not enough for eight, so regroup. Cross out the 6 and write 5. Cross out the 3 and write 13.\n\nTenths: 13 take away 8 is 5. Ones: 5 take away 2 is 3. Bring down the point: 3.5. Close to our estimate.\n\nAnother way: 6.3 is 63 tenths, and 2.8 is 28 tenths. Take away 30 tenths, then give back 2: 35 tenths, which is 3.5.\n\nCheck by adding: 3.5 and 2.8. Five and eight tenths make thirteen, trade, and the ones make six: 6.3. That is where we started.\n\nWatch out: never flip the digits. In 2.3 take away 0.8, do not do 8 take away 3. Break a whole: 13 take away 8 is 5 tenths, and 1 whole is left. 1.5.\n\n[Stevin] Same wine, smaller jugs. Your turn first: 8.1 liters on the tray, and 3.4 liters to pour out."}}};
/* Lesson 4.13.03 · Subtracting Tenths with Regrouping · the classical-guide layer (Simon Stevin, Plantijn's print shop, Leiden 1585)
   Not enough tenths? Break one whole into ten tenths. Centerpiece: the Break-a-Liter Tray (OAOKit.placeTray take mode)
   linked to OAOKit.columnForm (OAOKit.trayColumn): pouring out stops when the loose tenths run out until the student breaks
   a liter, and the break strikes the ones and tenths digits in the column. Windows: a cask must give more than its loose
   tenths (the same move as Mia's pitcher). The IP wins: see notes.md. */
var CW_DATA = {
  key:'g4-4-13-03', room:'press',
  place:{t1:'LEIDEN · 1585'},
  windows:{
    /* Warm-Up opener: the gauger must draw off 5 tenths from a cask showing 1 whole and 3 tenths. */
    short:{title:'Not Enough Tenths', sub:'A cask runs short', play:'Into the print shop',
      alt:'Plantijn\'s print shop. The counting tray on the floor holds one whole cask and three loose tenths. Ten small empty jugs stand beside it in a row.',
      people:['sim'],
      objects:[{id:'tray',kind:'tray',x:120,y:128,w:72,h:20,cell:3,whole:1,t:3,name:'the counting tray'},
               {id:'jugs',kind:'stack',x:200,y:132,w:30,h:12,name:'ten small jugs'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'tray',label:'The counting tray',x:114,y:122,w:84,h:30,zoom:1.6,
         card:'<b class="h">The counting tray</b>One whole cask and three loose tenths.',
         lines:['One whole cask, and three loose tenths.']},
        {id:'jugs',label:'The small jugs',x:194,y:124,w:42,h:26,zoom:1.6,
         card:'<b class="h">Ten small jugs</b>Each holds one tenth of a cask. Ten of them hold a whole cask.',
         lines:['Ten small jugs. Each one holds a tenth.']}],
      script:[
        {w:'sim',t:'Goedemorgen. Today the gauger must draw wine out of a cask, not pour it in.'},
        {explore:{need:2}},
        {enter:'joost'},
        {w:'joost',t:'He needs five tenths drawn off, Master. But there are only three loose tenths.'},
        {card:'<b class="h">The gauger\'s note</b><span class="hand">In the cask: 1 whole and 3 tenths<br>Draw off: 5 tenths<br>Left: ?</span>'},
        {focus:['tray','jugs']},{tags:['tray:name','jugs:name']},
        {w:'sim',t:'Then pour the whole cask into the ten small jugs. The same wine, in smaller pieces.',wonder:'One whole and three tenths. How many tenths is that in all?'},
        {prompt:'After drawing off five tenths, will there be more than one whole cask left, or less?',save:'predict',choice:[
          {id:'less',say:'Less than one whole cask.',then:[{w:'sim',t:'Maybe. Break it and count.'}]},
          {id:'more',say:'More than one whole cask.',then:[{w:'sim',t:'Maybe. Remember, we are taking some away.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'sim',t:'Good. The tray will show you.'}]}]},
        {w:'sim',t:'Mia\'s class has the same problem with their punch.'}],
      end:{task:'Mia\'s pitcher has <b>1.3 L</b>. Pour out <b>0.5 L</b>, and break a liter when the tenths run out.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the tray ↓'}}},

    /* Lesson, before Find and Fix: Joost flipped the tenths (6 − 1 instead of 11 − 6). */
    note:{title:'The Flipped Digits', sub:'Six take away one?', play:'Back to the press',
      alt:'Joost holds a proof sheet. The counting tray shows three wholes and one loose tenth.',
      people:['sim','joost'],
      objects:[{id:'tray',kind:'tray',x:128,y:122,w:72,h:24,cell:3,whole:3,t:1,name:'the counting tray'},
               {id:'sheet',kind:'note',x:210,y:100,w:22,h:16,name:'Joost\'s proof'}],
      script:[
        {w:'joost',t:'Three and one tenth, take away one and six tenths. One take away six won\'t go, so I did six take away one.'},
        {card:'<b class="h">Joost\'s proof</b><span class="hand">3.1 − 1.6 = 2.5</span>'},
        {focus:['tray']},{tags:['tray:name']},
        {w:'sim',t:'You flipped them. The six tenths must come out of the cask, not the other way.'},
        {w:'joost',t:'But there is only one loose tenth.'},
        {w:'sim',t:'Then break a whole into ten tenths. Now there are eleven.',wonder:'Eleven tenths take away six tenths. How many are left?'},
        {w:'sim',t:'Add back to check, Joost. Always.'}],
      end:{task:'Nora made the same slip on a punch card. Find her mistake and write the real amount.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to the punch card ↓'}}},

    /* Show What You Know, at the end: breaking is trading backward. */
    wrap:{title:'Same Wine, Smaller Pieces', sub:'Breaking is trading backward', play:'Back to the press',
      alt:'Stevin and Joost by the press in the evening. Ten small jugs stand in a row next to the empty cask.',
      people:['sim','joost'],
      objects:[{id:'tray',kind:'tray',x:140,y:120,w:72,h:24,cell:3,whole:0,t:13,name:'the counting tray'}],
      script:[
        {w:'joost',t:'Yesterday ten tenths became one whole. Today one whole became ten tenths.'},
        {w:'sim',t:'The same trade, backward. The amount never changes, only the size of the pieces.'},
        {card:'<b class="h">Both ways</b><span class="hand">Adding: 10 tenths → 1 whole<br>Taking away: 1 whole → 10 tenths</span>'},
        {w:'joost',t:'And we check by adding back.'},
        {w:'sim',t:'Good. Tomorrow a merchant comes with an account in tenths and hundredths, as I asked coins to be split in my book.'}],
      end:{lead:'📜 Tenths, broken',task:'You broke a whole into ten tenths to subtract. Next, hundredths, like pennies.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'sim',name:'Simon Stevin',role:'Engineer and writer',ride:'gauge',
    hello:'Goedemorgen! Up here if you need me. Today a cask runs short.',
    top:'Goedemorgen!',bottom:'Goed gedaan! Well done!',
    decor:[{at:0.45,kind:'tap',say:'A cask tap. Turn it and the wine runs out, one measure at a time.'}],
    tabs:{
      warmup:{say:'Warm up by taking away from teen numbers.',
        ask:[{q:'Why teen numbers?',a:'Because after you break a whole, you take away from a number of tenths in the teens.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Enough tenths? If not, break a whole.',
        ask:[{q:'How do I check?',a:'Add your answer to the amount you took away. You should get back the start.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Take away from teens, to warm up.',
        ask:[{q:'What is 13 − 8?',a:'Take 3 to get to ten, then 5 more. 5.'}]},
      {sel:'#mk-mental',say:'Take away down to ten, then the rest.',
        ask:[{q:'Why stop at ten?',a:'Ten is easy to take away from. It is like breaking a whole into tenths.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s short-cask jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Pour out one tenth at a time. When they run out, break a liter.',
        ask:[{q:'Why can\'t I pour out more?',a:'There are no loose tenths left. Drag a liter onto the tenths column to break it into 10, then keep pouring.'},
             {q:'What are the new boxes in the column?',a:'The new digits after the break: one less whole, ten more tenths.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Your turn. Pour out the whole liters and the tenths.',
        ask:[{q:'When do I break a liter?',a:'When you need more tenths than are loose on the tray.'}]},
      {sel:'#mk-key',say:'These are my rules for breaking a whole.',
        ask:[{q:'Why cross out the digits?',a:'Because the pieces changed: one less whole, ten more tenths. You write the new numbers above.'}]},
      {sel:'#mk-worked',say:'Read this one slowly. Break, subtract, check.',
        ask:[{q:'Why is it 5 ones and 12 tenths?',a:'One of the 6 wholes was broken into 10 tenths: 5 wholes, and 2 + 10 tenths.'}]},
      {sel:'#mk-table',say:'Two streamers. Break only when you must.',
        ask:[{q:'How do I know if I need to break?',a:'Compare the tenths: if the top tenths digit is smaller, break a whole.'}]},
      {sel:'#mk-fix',say:'Nora flipped the digits. Can you find it?',
        ask:[{q:'What did she do wrong?',a:'She took 1 from 6 instead of 6 from 1. She should break a whole: 11 − 6.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Not enough tenths? Break a whole into ten tenths. Same amount, smaller pieces.'}]},
      {sel:'#mk-prove',say:'Prove it! Can pouring out leave more?',
        ask:[{q:'What makes a good proof?',a:'Show the break on the tray, then compare Jack\'s answer with what you started with.'}]}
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
  return OAOKit.trayColumn(t,sub(c),Object.assign({key:key+'-tray',mode:'take'},tray),Object.assign({key:key,op:'-',onDone:onDone},col));}

/* Warm-Up · Mental Math: take away down to ten (a known strategy, Grade 2–3) */
function modelMental(m){
  OAOKit.mentalMath(m,{key:'g4-4-13-03-mm',name:'Down to Ten',
    how:'Take away enough to get down to ten, then take away the rest.',
    example:{q:'14 − 6 = ?',steps:['14 take away 4 is 10.','6 is 4 and 2.','10 take away 2 is 8.']},
    problems:[{q:'12 − 7 = ?',a:5,hint:'12 take away 2 is 10; 7 is 2 and 5.'},
              {q:'15 − 8 = ?',a:7,hint:'15 take away 5 is 10; 8 is 5 and 3.'},
              {q:'13 − 9 = ?',a:4,hint:'13 take away 3 is 10; 9 is 3 and 6.'}]});
}
/* Warm-Up · Think: 1.3 L − 0.5 L on the Break-a-Liter Tray (0.8 L) */
function modelThink(m){
  pair(m,'g4-4-13-03-think',
    {todo:'<b>Not enough tenths.</b> The tray has <b>1.3 L</b>. Pour out <b>0.5 L</b>. When the loose tenths run out, break a liter.',start:{w:1,t:3},amt:{t:5}},
    {a:'1.3',b:'0.5',unit:'L',okSay:'0.8 L. Check: 0.8 + 0.5 = 1.3.',
     mistakes:[{v:'1.2',text:'That flips the digits: 5 − 3. The 5 tenths must come out of the 3. Break a liter first.'},{v:'0.2',text:'After the break there are 13 tenths, not 3. 13 − 5.'}]},
    function(){setJob('j1',m);});
  if(done('g4-4-13-03-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={less:'Before you poured, you thought there would be LESS than one whole liter left. You were right!',
            more:'Before you poured, you thought there would be MORE than one whole liter left.',
            unsure:'Before you poured, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 Same amount, new pieces</div>'
    +'<p style="text-align:center;font-weight:800;">1 whole and 3 tenths = 13 tenths &nbsp;·&nbsp; 13 tenths − 5 tenths = 8 tenths = <b>0.8 L</b></p>'
    +'<p class="cw-same-q"><b>Think:</b> Did breaking the liter change how much punch there was?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-13-03-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Simon Stevin:</b> '+PRED[pr.id]+' Eight tenths is less than one whole. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'sim',true);}
  (function wait(){if(done('g4-4-13-03-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: 8.1 L − 3.4 L (4.7 L) */
function modelGuided(m){
  pair(m,'g4-4-13-03-guided',
    {todo:'<b>Your turn.</b> The tray has <b>8.1 L</b>. Pour out <b>3.4 L</b>: the whole liters and the tenths. Break a liter when you run short.',start:{w:8,t:1},amt:{w:3,t:4}},
    {a:'8.1',b:'3.4',unit:'L',okSay:'4.7 L. Check: 4.7 + 3.4 = 8.1.',mistakes:[{v:'5.3',text:'That flips the tenths: 4 − 1. The 4 tenths come out of the 1. Break a liter first.'},{v:'5.7',text:'You broke a liter, so there are 7 wholes now, not 8: 7 − 3.'}]});
}
/* Lesson · Job 2: the streamer table: 9.1 − 4.6 and 8 − 2.7 (fill the 0), break a whole by dragging the top digit */
function modelTable(m){
  var a=sub(m),b=sub(m);
  head(a,'Streamer 1 · 9.1 m, and 4.6 m cut off');
  head(b,'Streamer 2 · 8 m, and 2.7 m cut off');
  function both(){if(done('g4-4-13-03-table-a')&&done('g4-4-13-03-table-b'))setJob('j2',m);}
  OAOKit.columnForm(sub(a),{key:'g4-4-13-03-table-a',a:'9.1',b:'4.6',op:'-',unit:'m',okSay:'4.5 m. Check: 4.5 + 4.6 = 9.1.',
    mistakes:[{v:'5.5',text:'That flips the tenths. Break a whole: 11 tenths take away 6.'}],onDone:both});
  OAOKit.columnForm(sub(b),{key:'g4-4-13-03-table-b',a:'8',b:'2.7',op:'-',unit:'m',okSay:'5.3 m. The 0 held the tenths place.',onDone:both});
  both();
}
/* Lesson · Job 3: Nora wrote 3.1 − 1.6 = 2.5. The tray shows 1.5. */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Nora\'s punch card: "3.1 L − 1.6 L = 2.5 L left"';m.appendChild(c);
  pair(m,'g4-4-13-03-fix',
    {todo:'The tray has <b>3.1 L</b>. Pour out <b>1.6 L</b>. Break a liter when you run short.',start:{w:3,t:1},amt:{w:1,t:6}},
    {a:'3.1',b:'1.6',unit:'L',okSay:'1.5 L. Not 2.5.',mistakes:[{v:'2.5',text:'That is Nora\'s answer: she flipped 6 and 1. Check: 2.5 + 1.6 is 4.1, not 3.1.'}]},
    function(){setJob('j3',m);});
}
/* Show What You Know · Prove It: 1.1 − 0.6 = 0.5 (Jack flips to 1.5) */
function modelProve(m){
  pair(m,'g4-4-13-03-prove',
    {todo:'The tray has <b>1.1 L</b>. Pour out <b>0.6 L</b>. Break the liter when the tenths run out.',start:{w:1,t:1},amt:{t:6}},
    {a:'1.1',b:'0.6',unit:'L',okSay:'0.5 L.',mistakes:[{v:'1.5',text:'That is Jack\'s answer, and it is MORE than the 1.1 L you started with.'}]});
}
/* Show What You Know · the optional bonus: two subtractions in a row (7.4 − 2.6 = 4.8, then − 1.9 = 2.9) */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): two pours</div>'
    +'<p>The punch bowl has <b>7.4 L</b>. The first guests drink <b>2.6 L</b>. Then the next guests drink <b>1.9 L</b>.</p>';
  OAOKit.asks(sub(wrap),'g4-4-13-03-bonus',[
    {q:'How much is left after the first guests?',a:'4.8',u:'L',m:[{v:'5.2',text:'That flips the tenths: 6 − 4. Break a whole: 14 tenths take away 6.'}],hint:'4 tenths, and 6 to take away: break a whole.'},
    {q:'How much is left after the next guests?',a:'2.9',u:'L',m:[{v:'3.1',text:'That flips the tenths: 9 − 8. Break a whole: 18 tenths take away 9.'}],hint:'Start from your first answer. 8 tenths, 9 to take away: break a whole.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.13.03', key:'g4-4-13-03', title:'Subtracting Tenths with Regrouping', unit:13, level:'Not Enough Tenths', standard:'MA.4.NSO.2.7', boss:null,
  problem:{title:'Break a Whole',text:'Each job takes tenths away when there aren\'t enough loose ones. Break one whole into ten tenths, and write it in columns. Each job below uses today\'s math.',jobWord:'Short-cask job',jobsTitle:'Short-cask jobs'},
  jobs:[
    {id:'j1',t:'Pour out the punch and break a liter',w:'Warm-Up · Not Enough Tenths',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Subtract the streamers in columns',w:'Lesson · The Streamer Table',go:'#mk-table',tab:'learn',coins:0},
    {id:'j3',t:'Fix Nora\'s punch card',w:'Lesson · Nora\'s Punch Card',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .pt-purse',i:0,inside:false,rungs:['Drag tenths to the bowl until the loose tenths run out.',
      'Then drag a liter onto the tenths column to break it, and pour out the rest.',
      'With other numbers: 4.1 − 2.3: break a whole, 11 − 3 = 8 tenths, 3 − 2 = 1 whole: 1.8.']},
    {sel:'#mk-guided .pt-purse',i:0,inside:false,rungs:['Pour out the 3 whole liters, then the tenths.',
      'When the tenths run out, break a liter. Write the new digits in the boxes the column opens.',
      'With other numbers: 7.3 − 2.9 is 13 − 9 = 4 tenths and 6 − 2 = 4 wholes: 4.4.']},
    {sel:'#mk-table .cw-round',i:0,inside:false,rungs:['Streamer 1: 1 tenth on top and 6 to take away. Drag the 9 onto the tenths to break a whole.',
      'Write 8 above the 9 and 11 above the 1. Then 11 − 6 and 8 − 4.',
      'Streamer 2: write a 0 in the empty tenths place, then break a whole.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Add back: 2.5 + 1.6. Is that 3.1?',
      'There is 1 tenth on top and 6 to take away. Break a whole: 11 tenths.',
      '11 − 6 = 5 tenths, and 2 − 1 = 1 whole.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['Tenths first: 3 on top, 7 to take away. Enough?',
      'Break a whole: 4 ones and 13 tenths.',
      'With other numbers: 4.2 − 1.8 is 12 − 8 = 4 tenths and 3 − 1 = 2: 2.4.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['What he drank = what he started with − what was left.',
      '1 tenth on top, 4 to take away: break a whole into 10 tenths.',
      'With other numbers: 2.4 − 0.9 = 1.5. Check: 1.5 + 0.9 = 2.4.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','3','three','tenths','not enough','0.5','five','whole','liter']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','break','take','left','enough']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['atlas','felix','hazel','cora','break','13 tenths','add back','cups','same amount']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['2.5','flipped','6 − 1','6-1','6 take away 1','backward','wrong','turned']},
                                 {label:'the fix',words:['1.5','break','11','eleven','whole','regroup','add back']}]},
    'journal-big':{min:12,chips:[{label:'break a whole into ten tenths',words:['break','ten tenths','10 tenths','whole','regroup']},
                                 {label:'same amount, smaller pieces',words:['same','amount','pieces','13 tenths','doesn\'t change','does not change']},
                                 {label:'an example of your own',words:['0.','−','-','=','tenths']}]},
    'journal-prove':{min:12,chips:[{label:'what you broke',words:['broke','break','whole','ten tenths','11','eleven']},
                                   {label:'the answer',words:['0.5','five tenths','half']},
                                   {label:'why Jack is wrong',words:['1.5','more','bigger','flipped','started','can\'t','cannot']}]}},
  bigIdea:'When there aren\'t enough tenths on top to take away, regroup: break one whole into ten tenths. It is the same amount in smaller pieces, so 1.3 is also 13 tenths. Cross out the ones digit and write one less, cross out the tenths digit and write ten more, then subtract the tenths and the ones. 13 tenths take away 5 tenths is 8 tenths, so 1.3 − 0.5 = 0.8. Check by adding: 0.8 + 0.5 = 1.3.',
  words:[{w:'regroup',d:'here, break 1 whole into 10 tenths so there are enough tenths to take away'},
         {w:'difference',d:'the answer to a subtraction problem'},
         {w:'check by adding',d:'add your answer to the amount you took away; you should get back the number you started with'}],
  intendedWrong:['3.1 L − 1.6 L = 2.5 L left','3.1 − 1.6 = 2.5'],
  models:{mental:bind(modelMental),think:bind(modelThink),guided:bind(modelGuided),table:bind(modelTable),
          fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/13-03/", "clips": {"b4c26daa": "sim-b4c26daa.mp3?v=f6445a88", "3117cfd7": "sim-3117cfd7.mp3?v=4a87aea0", "78552d4a": "sim-78552d4a.mp3?v=521dc149", "5657c7af": "sim-5657c7af.mp3?v=54ad1707", "f887b05a": "sim-f887b05a.mp3?v=58b516b5", "ed0c300f": "sim-ed0c300f.mp3?v=4708dbd1", "87f51f20": "sim-87f51f20.mp3?v=a221eeac", "1cbcc53a": "sim-1cbcc53a.mp3?v=b3b8d009", "2b05ffa1": "sim-2b05ffa1.mp3?v=15953d72", "38fb0b7f": "sim-38fb0b7f.mp3?v=2226253d", "0fdb9dd0": "sim-0fdb9dd0.mp3?v=3318e75a", "5bac7134": "sim-5bac7134.mp3?v=3768a632", "de50ed5c": "sim-de50ed5c.mp3?v=bb557cc0", "7f8aa010": "joost-7f8aa010.mp3?v=bc1de9b0", "d479dcf7": "joost-d479dcf7.mp3?v=e82686e4", "86e28504": "joost-86e28504.mp3?v=82c2f7ce", "98da9129": "joost-98da9129.mp3?v=08fb647d", "a27f8bfa": "joost-a27f8bfa.mp3?v=695cb2ae"}};

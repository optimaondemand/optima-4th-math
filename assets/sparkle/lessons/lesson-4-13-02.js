/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/13-02 — edit there, not here */
window.PQ_VIDEO={"lesson": "13.02", "grade": 4, "prefix": "g4math-13-02", "manifestKey": "g4math-13-02", "title": "Adding Tenths with Regrouping", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: trade ten tenths for one whole on the Trade Tray, then in columns (produced: Claire + Stevin)", "title": "Ten Tenths Make One Whole", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Trade", "tag": "1.7 + 0.8", "title": "Ten slots fill: trade", "col": "#1A6B8E", "body": "10 tenths → 1 whole liter."}, {"label": "The carried 1", "tag": "4.6 + 2.7", "title": "Write the 1 above the ones", "col": "#C2415B", "body": "Estimate, add the tenths, trade, add the ones."}], "script": "[Stevin] Goedemorgen. Yesterday the tenths never reached ten. Today they spill past a whole. Do you know what to do with ten tenths?\n\n[ON SCREEN: Trade]\nThe tray has 1.7 liters: one whole liter, and seven loose tenths in the ten small slots. We pour in 0.8 liters more.\n\nPour one tenth at a time. Eight, nine, ten. All ten slots are full. The tray will not take another tenth until we trade.\n\nTen tenths fill one whole liter. So trade them: ten tenths go, and one whole liter joins the wholes. Now pour the last five tenths.\n\nTwo whole liters and five tenths: 2.5 liters. Another way to see it: 17 tenths and 8 tenths make 25 tenths, and 25 tenths is 2 wholes and 5 tenths.\n\n[ON SCREEN: The carried 1]\nNow in columns: 4.6 and 2.7. First, estimate: about 5 and about 3 make about 8.\n\nLine up the decimal points. Add the tenths: six and seven make thirteen tenths. Thirteen is too many for one place, so trade ten tenths for one whole. Write the 3 in the tenths place, and a small 1 above the ones.\n\nAdd the ones: one, four and two make seven. Bring down the point: 7.3 liters. Close to our estimate of 8. Makes sense.\n\nWatch out: the tenths place holds one digit. 0.9 plus 0.7 is not 0.16. That is sixteen hundredths, far less than a liter. It is 1.6.\n\n[Stevin] Ten in one place makes one in the next. Your turn first: 5.8 liters, and 1.4 liters more. Pour, and trade."}}};
/* Lesson 4.13.02 · Adding Tenths with Regrouping · the classical-guide layer (Simon Stevin, Plantijn's print shop, Leiden 1585)
   Ten tenths make one whole: trade them, and the traded 1 lands above the ones. Centerpiece: the Trade Tray
   (OAOKit.placeTray add mode) linked to OAOKit.columnForm (OAOKit.trayColumn): pouring stops at ten slots until the
   student trades, and the trade opens the carry box. Windows: the gauger's casks spill past one whole (the same move as
   Mia's two juices). The IP wins: see notes.md. */
var CW_DATA = {
  key:'g4-4-13-02', room:'press',
  place:{t1:'LEIDEN · 1585'},
  windows:{
    /* Warm-Up opener: 6 tenths and 7 tenths spill past one whole cask. */
    spill:{title:'Past One Whole', sub:'The gauger\'s casks spill over', play:'Into the print shop',
      alt:'Plantijn\'s print shop. Two casks with measuring rods stand by the press, one filled to six of its ten marks, the other to seven. A counting tray lies on the floor beside them: one long slot for wholes and ten small slots for tenths.',
      people:['sim'],
      objects:[{id:'cask1',kind:'staff',x:112,y:84,w:10,h:60,parts:10,level:6,name:'cask 1'},
               {id:'cask2',kind:'staff',x:146,y:84,w:10,h:60,parts:10,level:7,name:'cask 2'},
               {id:'tray',kind:'tray',x:176,y:130,w:72,h:20,cell:3,whole:0,t:0,name:'the counting tray'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'cask1',label:'The two casks',x:104,y:78,w:62,h:70,zoom:1.5,
         card:'<b class="h">The gauger\'s casks</b>Six marks in one, seven in the other. Each mark is one tenth of a cask.',
         lines:['Six tenths here, seven tenths there.']},
        {id:'tray',label:'The counting tray',x:172,y:124,w:80,h:30,zoom:1.6,
         card:'<b class="h">The counting tray</b>One slot for whole casks, and ten small slots for tenths. Only ten tenths fit.',
         lines:['Ten small slots for tenths. No more than ten fit.']}],
      script:[
        {w:'sim',t:'Goedemorgen. The gauger is back, and today his casks are fuller.'},
        {explore:{need:2}},
        {enter:'joost'},
        {w:'joost',t:'Six tenths and seven tenths, Master. But one cask only holds ten tenths.'},
        {card:'<b class="h">The gauger\'s note</b><span class="hand">Cask 1: 6 tenths<br>Cask 2: 7 tenths<br>Both together: ?</span>'},
        {focus:['cask1','cask2','tray']},{tags:['tray:name']},
        {w:'sim',t:'Then the tenths spill past one whole. Count them on the tray, and see what to do when it fills.',wonder:'Ten ones make one ten. What do ten tenths make?'},
        {prompt:'Six tenths and seven tenths. Will they fill more than one whole cask, or less?',save:'predict',choice:[
          {id:'more',say:'More than one whole cask.',then:[{w:'sim',t:'Maybe. Count them and see.'}]},
          {id:'less',say:'Less than one whole cask.',then:[{w:'sim',t:'Maybe. Ten tenths fill one whole cask.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'sim',t:'Good. The tray will show you.'}]}]},
        {w:'sim',t:'Mia\'s class has the same overflow with their punch.'}],
      end:{task:'Put <b>0.6 L</b> on the tray, pour in <b>0.7 L</b>, and trade when the ten slots fill.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the tray ↓'}}},

    /* Lesson, before Find and Fix: Joost wrote 14 tenths after the point (3.14). */
    note:{title:'Fourteen Tenths', sub:'Too many for one place', play:'Back to the press',
      alt:'Joost holds a proof sheet. Beside him the counting tray is full: ten tenths in the slots and four more waiting.',
      people:['sim','joost'],
      objects:[{id:'tray',kind:'tray',x:128,y:118,w:72,h:28,cell:3,whole:3,t:14,name:'the counting tray'},
               {id:'sheet',kind:'note',x:210,y:100,w:22,h:16,name:'Joost\'s proof'}],
      script:[
        {w:'joost',t:'Two and eight tenths, and one and six tenths. I wrote three, and then fourteen tenths after the point.'},
        {card:'<b class="h">Joost\'s proof</b><span class="hand">2.8 + 1.6 = 3.14</span>'},
        {focus:['tray']},{tags:['tray:name']},
        {w:'sim',t:'Fourteen tenths do not fit in one place. Look at the tray: ten slots, and four tenths left waiting.'},
        {w:'joost',t:'So ten of them must be traded for a whole.'},
        {w:'sim',t:'Yes. One whole moves over to the ones, and four tenths stay.',wonder:'With the traded whole, how many ones are there now?'},
        {w:'sim',t:'Set the line again, Joost.'}],
      end:{task:'Jack made the same slip on a ribbon card. Find his mistake and write the real length.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to the ribbon card ↓'}}},

    /* Show What You Know, at the end: ten in any place passes one to its left. */
    wrap:{title:'Ten Makes One', sub:'The same rule in every place', play:'Back to the press',
      alt:'Stevin and Joost by the press in the evening. The counting tray shows one whole and three tenths.',
      people:['sim','joost'],
      objects:[{id:'tray',kind:'tray',x:140,y:120,w:72,h:20,cell:3,whole:1,t:3,name:'the counting tray'}],
      script:[
        {w:'joost',t:'Ten tenths make one whole, and the whole moves over to the ones.'},
        {w:'sim',t:'Just as ten ones make a ten. My book says the same rule works in every place.'},
        {card:'<b class="h">Every place</b><span class="hand">10 tenths → 1 one<br>10 ones → 1 ten</span>'},
        {w:'joost',t:'Then adding tenths is no harder than adding whole numbers.'},
        {w:'sim',t:'That is the whole point of the book. Tomorrow a cask runs short when we pour out of it.'}],
      end:{lead:'📜 Tenths, traded',task:'You traded ten tenths for one whole. Next, you break one whole into ten tenths.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'sim',name:'Simon Stevin',role:'Engineer and writer',ride:'gauge',
    hello:'Goedemorgen! Up here if you need me. Today the tenths spill over.',
    top:'Goedemorgen!',bottom:'Goed gedaan! Well done!',
    decor:[{at:0.45,kind:'gaugerod',say:'A wine-gauger\'s rod. He dips it in a cask and reads how full it is, mark by mark.'}],
    tabs:{
      warmup:{say:'Warm up with make ten. You will need it today.',
        ask:[{q:'Why make ten?',a:'Because ten tenths make a whole. Making ten tells you when to trade.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Ten or more tenths? Trade.',
        ask:[{q:'How do I know when to trade?',a:'Add the tenths first. If they make ten or more, trade ten of them for one whole.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Make ten, to warm up.',
        ask:[{q:'What is 8 + 5 as ten and more?',a:'8 and 2 make 10, and 3 are left: 10 and 3.'}]},
      {sel:'#mk-mental',say:'Make ten first, then add what is left.',
        ask:[{q:'Why make ten first?',a:'Because ten is easy to add on to. It is the same as trading on the tray.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s overflow jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Pour the tenths onto the tray. When the slots fill, trade.',
        ask:[{q:'Why can\'t I pour any more?',a:'All ten slots are full. Drag the ten tenths onto the liters column to trade them, then keep pouring.'},
             {q:'What goes in the box above the ones?',a:'The 1 you traded. It opens when you trade.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Your turn. Pour the whole liter, then the tenths.',
        ask:[{q:'When do I trade?',a:'When the ten tenths slots are full. Then pour the rest.'}]},
      {sel:'#mk-key',say:'These are my rules for trading tenths.',
        ask:[{q:'Why write a small 1 above the ones?',a:'It is the whole you traded. You add it in with the ones.'}]},
      {sel:'#mk-worked',say:'Read this one slowly. Estimate, then trade.',
        ask:[{q:'Why is the answer close to 4?',a:'About 1 and about 3 make about 4. The exact answer is 4.2.'}]},
      {sel:'#mk-table',say:'Two ribbons, in columns. One has a whole number.',
        ask:[{q:'Where does the 4 go?',a:'In the ones place. It has no tenths, so write a 0 in its tenths place: 4.0.'}]},
      {sel:'#mk-fix',say:'Jack kept fourteen tenths in one place. Can you find it?',
        ask:[{q:'What did he do wrong?',a:'He wrote 14 after the point. Ten of those tenths should have been traded for a whole.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Ten tenths make one whole: trade them, and add the traded 1 with the ones.'}]},
      {sel:'#mk-prove',say:'Prove it! Can the tenths place hold fourteen?',
        ask:[{q:'What makes a good proof?',a:'Show the trade on the tray, then say what 0.14 would really mean.'}]}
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
  return OAOKit.trayColumn(t,sub(c),Object.assign({key:key+'-tray'},tray),Object.assign({key:key,onDone:onDone},col));}

/* Warm-Up · Mental Math: make ten (a known strategy, Grade 2–3) */
function modelMental(m){
  OAOKit.mentalMath(m,{key:'g4-4-13-02-mm',name:'Make Ten First',
    how:'Take enough from the second number to make ten, then add what is left.',
    example:{q:'9 + 6 = ?',steps:['9 needs 1 to make 10.','6 is 1 and 5.','10 and 5 is 15.']},
    problems:[{q:'8 + 6 = ?',a:14,hint:'8 needs 2 to make 10; 6 is 2 and 4.'},
              {q:'7 + 5 = ?',a:12,hint:'7 needs 3 to make 10; 5 is 3 and 2.'},
              {q:'9 + 8 = ?',a:17,hint:'9 needs 1 to make 10; 8 is 1 and 7.'}]});
}
/* Warm-Up · Think: 0.6 L + 0.7 L on the Trade Tray (1.3 L) */
function modelThink(m){
  pair(m,'g4-4-13-02-think',
    {todo:'<b>More than a liter?</b> The tray has <b>0.6 L</b>. Pour in <b>0.7 L</b> of grape juice. When the ten slots fill, trade.',start:{t:6},amt:{t:7}},
    {a:'0.6',b:'0.7',op:'+',unit:'L',okSay:'1.3 L: 13 tenths is 1 whole and 3 tenths.',
     mistakes:[{v:'0.13',text:'0.13 is 13 hundredths, much less than a liter. The tray shows a whole liter and 3 tenths.'},{v:'13',text:'13 whole liters would fill 13 pitchers. Look at the tray.'}]},
    function(){setJob('j1',m);});
  if(done('g4-4-13-02-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={more:'Before you counted, you thought both casks would make MORE than one whole. You were right!',
            less:'Before you counted, you thought both casks would make LESS than one whole.',
            unsure:'Before you counted, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 One amount, two ways</div>'
    +'<p style="text-align:center;font-weight:800;">13 tenths &nbsp;=&nbsp; 1 whole and 3 tenths &nbsp;=&nbsp; <b>1.3 L</b></p>'
    +'<p class="cw-same-q"><b>Think:</b> Jack said 0.13. Why can\'t 13 fit in the tenths place?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-13-02-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Simon Stevin:</b> '+PRED[pr.id]+' Thirteen tenths filled the ten slots and three more: one whole and three tenths. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'sim',true);}
  (function wait(){if(done('g4-4-13-02-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: 5.8 L + 1.4 L (7.2 L) */
function modelGuided(m){
  pair(m,'g4-4-13-02-guided',
    {todo:'<b>Your turn.</b> The tray has <b>5.8 L</b>. Pour in <b>1.4 L</b>: the whole liter and the tenths. Trade when the slots fill.',start:{w:5,t:8},amt:{w:1,t:4}},
    {a:'5.8',b:'1.4',op:'+',unit:'L',okSay:'7.2 L.',mistakes:[{v:'6.12',text:'12 tenths can\'t stay in one place: trade ten of them for a whole.'},{v:'6.2',text:'Add the 1 you traded to the ones too: 1 + 5 + 1.'}]});
}
/* Lesson · Job 2: the ribbon table in columns: 3.5 + 2.8 and 4 + 2.6 (fill the 0) */
function modelTable(m){
  var a=sub(m),b=sub(m);
  head(a,'Ribbon 1 · 3.5 m and 2.8 m');
  head(b,'Ribbon 2 · 4 m and 2.6 m');
  function both(){if(done('g4-4-13-02-table-a')&&done('g4-4-13-02-table-b'))setJob('j2',m);}
  OAOKit.columnForm(sub(a),{key:'g4-4-13-02-table-a',a:'3.5',b:'2.8',op:'+',unit:'m',okSay:'6.3 m.',
    mistakes:[{v:'5.13',text:'13 tenths can\'t stay in the tenths place: trade ten of them for one whole.'}],onDone:both});
  OAOKit.columnForm(sub(b),{key:'g4-4-13-02-table-b',a:'4',b:'2.6',op:'+',unit:'m',okSay:'6.6 m. The 0 held the tenths place.',onDone:both});
  both();
}
/* Lesson · Job 3: Jack wrote 2.8 + 1.6 = 3.14. The tray shows 4.4. */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Jack\'s ribbon card: "2.8 m + 1.6 m = 3.14 m"';m.appendChild(c);
  pair(m,'g4-4-13-02-fix',
    {todo:'The tray has <b>2.8</b>. Put on <b>1.6</b> more. Trade when the slots fill.',unit:'m',names:['meters','tenths'],one:['meter','tenth'],start:{w:2,t:8},amt:{w:1,t:6}},
    {a:'2.8',b:'1.6',op:'+',unit:'m',okSay:'4.4 m. Not 3.14.',mistakes:[{v:'3.14',text:'That is Jack\'s answer. 14 tenths can\'t stay in one place.'},{v:'3.4',text:'You traded, so add the 1 to the ones too: 1 + 2 + 1.'}]},
    function(){setJob('j3',m);});
}
/* Show What You Know · Prove It: 0.9 + 0.5 = 1.4 (Leo says 0.14) */
function modelProve(m){
  pair(m,'g4-4-13-02-prove',
    {todo:'The tray has <b>0.9 L</b>. Pour in <b>0.5 L</b>. Trade when the slots fill.',start:{t:9},amt:{t:5}},
    {a:'0.9',b:'0.5',op:'+',unit:'L',okSay:'1.4 L.',mistakes:[{v:'0.14',text:'That is Leo\'s answer: 14 hundredths. The tray shows a whole liter and 4 tenths.'}]});
}
/* Show What You Know · the optional bonus: three amounts (1.2 + 2.6 + 0.9 = 4.7) */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): three bottles</div>'
    +'<p>Three bottles of juice hold <b>1.2 L</b>, <b>2.6 L</b> and <b>0.9 L</b>. Add all the tenths first, then the ones.</p>';
  OAOKit.asks(sub(wrap),'g4-4-13-02-bonus',[
    {q:'All the tenths together: how many tenths?',a:'17',u:'tenths',hint:'2 + 6 + 9.'},
    {q:'How much juice in all?',a:'4.7',u:'L',m:[{v:'3.17',text:'17 tenths is 1 whole and 7 tenths. Trade, then add the ones.'}],hint:'17 tenths is 1 whole and 7 tenths. Ones: 1 + 2 + 1.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.13.02', key:'g4-4-13-02', title:'Adding Tenths with Regrouping', unit:13, level:'Past One Whole', standard:'MA.4.NSO.2.7', boss:null,
  problem:{title:'Trade Ten Tenths',text:'Each job adds tenths that make ten or more. Trade ten tenths for one whole, and write it in columns. Each job below uses today\'s math.',jobWord:'Overflow job',jobsTitle:'Overflow jobs'},
  jobs:[
    {id:'j1',t:'Pour the juice and trade',w:'Warm-Up · More Than a Liter?',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Add the ribbons in columns',w:'Lesson · The Ribbon Table',go:'#mk-table',tab:'learn',coins:0},
    {id:'j3',t:'Fix Jack\'s ribbon card',w:'Lesson · Jack\'s Ribbon Card',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .pt-purse',i:0,inside:false,rungs:['Drag tenths onto the tenths column until the ten slots are full.',
      'Then drag the ten tenths onto the liters column to trade, and pour the rest.',
      'With other numbers: 0.7 L and 0.5 L make 12 tenths, which is 1 whole and 2 tenths: 1.2 L.']},
    {sel:'#mk-guided .pt-purse',i:0,inside:false,rungs:['Pour the whole liter first, then the tenths.',
      'When the slots fill, trade. Write the 1 you traded above the ones.',
      'With other numbers: 3.6 + 1.5 is 11 tenths, 1 whole and 1 tenth, and 4 ones and the traded 1: 5.1.']},
    {sel:'#mk-table .cw-round',i:0,inside:false,rungs:['Ribbon 1: tenths 5 + 8. More than 9? Trade.',
      'Write the tenths left over, and a 1 above the ones.',
      'Ribbon 2: write a 0 in the empty tenths place, then add.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Estimate: about 3 m and about 2 m. Is 3.14 about 5?',
      'Tenths: 8 + 6 = 14. Fourteen tenths is 1 whole and 4 tenths.',
      'Write 4 in the tenths place and carry the 1 to the ones.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['Tenths first: 7 + 5. Is that ten or more?',
      'Trade ten tenths: write the tenths left over, and a 1 above the ones.',
      'With other numbers: 2.8 + 1.4 is 12 tenths, so 4.2.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['Each amount is close to 1 m. About how far is that together?',
      'Tenths: 8 + 9. Trade ten of them for a whole meter.',
      'With other numbers: 0.7 m + 0.6 m is 13 tenths, 1.3 m.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','0.6','0.7','half','more','tenths','liter','juice','both']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','more than','less','whole','0.13','1.3']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['atlas','felix','hazel','cora','trade','estimate','slots','one digit','13 tenths','1.3']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['3.14','14','fourteen','one place','did not trade','didn\'t trade','forgot','wrong']},
                                 {label:'the fix',words:['4.4','trade','whole','1 whole','carry','4 tenths','regroup']}]},
    'journal-big':{min:12,chips:[{label:'ten tenths make a whole',words:['ten tenths','10 tenths','whole','trade','regroup','one']},
                                 {label:'write the traded 1',words:['1','above','ones','carry','small 1']},
                                 {label:'an example of your own',words:['0.','+','=','tenths']}]},
    'journal-prove':{min:12,chips:[{label:'what you traded',words:['traded','trade','ten tenths','10','whole','slots']},
                                   {label:'the answer',words:['1.4','one whole','4 tenths']},
                                   {label:'why 0.14 is wrong',words:['0.14','hundredths','one digit','too small','less than','wrong']}]}},
  bigIdea:'When you add tenths and they make ten or more, regroup: trade ten tenths for one whole, because the tenths place holds only one digit. Write the tenths left over in the tenths place, write a small 1 above the ones for the whole you traded, then add the ones. Six tenths and seven tenths make 13 tenths, which is 1 whole and 3 tenths: 1.3. Estimate first to check the answer is about the right size.',
  words:[{w:'regroup',d:'trade ten of something small for one of something bigger, like 10 tenths for 1 whole'},
         {w:'estimate',d:'a smart guess about how big the answer should be'},
         {w:'sum',d:'the answer to an addition problem'}],
  intendedWrong:['2.8 m + 1.6 m = 3.14 m','2.8 + 1.6 = 3.14'],
  models:{mental:bind(modelMental),think:bind(modelThink),guided:bind(modelGuided),table:bind(modelTable),
          fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/13-02/", "clips": {"99835f62": "sim-99835f62.mp3?v=c6fe023b", "942c2967": "sim-942c2967.mp3?v=ef3e98aa", "ee47c273": "sim-ee47c273.mp3?v=4983681a", "d9a96aeb": "sim-d9a96aeb.mp3?v=0792f509", "f887b05a": "sim-f887b05a.mp3?v=c608f564", "03355c62": "sim-03355c62.mp3?v=a636d957", "4fddb65b": "sim-4fddb65b.mp3?v=697b8335", "0979d139": "sim-0979d139.mp3?v=85b25ab6", "7e9c8dbc": "sim-7e9c8dbc.mp3?v=fe5b9f46", "ca7567f5": "sim-ca7567f5.mp3?v=228244e1", "b3061eb8": "sim-b3061eb8.mp3?v=59914c8a", "5c59502f": "sim-5c59502f.mp3?v=abdcda95", "d8d60d97": "sim-d8d60d97.mp3?v=f2258282", "b345d478": "joost-b345d478.mp3?v=abea7841", "073b5787": "joost-073b5787.mp3?v=ab922fb9", "a5d08aeb": "joost-a5d08aeb.mp3?v=5f2c9b6e", "bd944c70": "joost-bd944c70.mp3?v=8f8f4611", "67408ae8": "joost-67408ae8.mp3?v=ea078815"}};

/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/13-06 — edit there, not here */
window.PQ_VIDEO={"lesson": "13.06", "grade": 4, "prefix": "g4math-13-06", "manifestKey": "g4math-13-06", "title": "Subtracting Hundredths", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: subtract hundredths in columns, breaking a tenth then a one; fill in the zero; check by adding (produced: Claire + Stevin; Q4, AUDIO PENDING)", "title": "How Much Farther: Subtracting Hundredths", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Two breaks", "tag": "5.14 − 2.67", "title": "Hundredths, then tenths", "col": "#1A6B8E", "body": "Break a tenth, then a one."}, {"label": "Fill the zero", "tag": "5.2 − 2.63", "title": "5.2 is 5.20", "col": "#C2415B", "body": "An empty place holds a 0. Never copy the bottom digit down."}], "script": "[Stevin] Goedemorgen. In my book I asked for every measure to be split in tens. Then taking one length from another is the same work at every place.\n\n[ON SCREEN: Two breaks]\nAt Field Day, Kai threw a beanbag 5.14 meters and Ana threw it 2.67 meters. How much farther did Kai throw? That asks for the difference: 5.14 take away 2.67.\n\nEstimate first: about 5 take away about 3 is about 2.\n\nLine up the decimal points. Start with the hundredths: 4 take away 7? Not enough. Break a tenth into 10 hundredths. The 1 tenth becomes 0, and the 4 hundredths become 14. 14 take away 7 is 7.\n\nTenths: 0 take away 6? Not enough. Break a one into 10 tenths. The 5 ones become 4, and the tenths become 10. 10 take away 6 is 4.\n\nOnes: 4 take away 2 is 2. Kai threw 2.47 meters farther. Close to 2.\n\nCheck by adding: 2.47 and 2.67 make 5.14. Or count up on a tape: 2.67 to 2.70, to 3, to 5, to 5.14.\n\n[ON SCREEN: Fill the zero]\nNow 5.2 take away 2.63. 5.2 has no hundredths digit. Write it as 5.20. The zero doesn't change the number; it gives you a place to break into.\n\nHundredths: 0 take away 3. Break a tenth: 10 take away 3 is 7. Tenths: 1 take away 6. Break a one: 11 take away 6 is 5. Ones: 4 take away 2 is 2. 2.57.\n\nWatch out: don't copy the 3 down because the top place looks empty. It isn't empty. It holds a 0.\n\n[Stevin] Fill the zeros, hundredths first, break when you must. Your turn: the sack race, 3.26 and 1.49."}}};
/* Lesson 4.13.06 · Subtracting Hundredths · the classical-guide layer (Simon Stevin, Plantijn's print shop, Leiden 1585)
   How much farther? Two ways: hop up the Long Jump Tape (OAOKit.tenthsLine mode 'hop': drag the hopper; the big tape snaps to tenths,
   the up-close tenth to hundredths; the student adds the hops) and subtract in columns (OAOKit.columnForm: break by dragging a top digit, 0 boxes). Windows: two lengths of cloth
   measured with a rod split into tenths and hundredths (the decimal measure Stevin asked for), Joost copies the bottom digit
   down, the length is checked by adding. Q4 (week 25): scripts only. The October page was built on the IP's numbers;
   everything here is new. The IP wins: see notes.md. */
var CW_DATA = {
  key:'g4-4-13-06', room:'press',
  place:{t1:'LEIDEN · 1585'},
  windows:{
    /* Warm-Up opener: two lengths of cloth, how much longer? */
    lengths:{title:'Two Lengths of Cloth', sub:'How much longer?', play:'Into the print shop',
      alt:'Plantijn\'s print shop. A measuring rod marked in tenths lies on the bench. A cloth merchant\'s note is pinned beside it.',
      people:['sim'],
      objects:[{id:'rod',kind:'line',x:100,y:126,w:120,h:16,at:7,name:'the measuring rod'},
               {id:'sheet',kind:'note',x:228,y:100,w:22,h:16,name:'the cloth merchant\'s note'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'rod',label:'The measuring rod',x:94,y:116,w:132,h:30,zoom:1.5,
         card:'<b class="h">A rod split in tens</b>One ell, cut into ten tenths. Each tenth could be cut into ten hundredths.',
         lines:['One ell, split into tenths.']},
        {id:'sheet',label:'The merchant\'s note',x:222,y:94,w:34,h:28,zoom:1.6,
         card:'<b class="h">The cloth merchant\'s note</b><span class="hand">Blue cloth: 3.31 ells<br>Red cloth: 1.76 ells<br>How much longer?</span>',
         lines:['Two lengths of cloth.']}],
      script:[
        {w:'sim',t:'Goedemorgen. A cloth merchant measured two lengths of cloth, the way I asked: in tenths and hundredths.'},
        {explore:{need:2}},
        {enter:'joost'},
        {w:'joost',t:'An ell is a cloth measure, Master. No one cuts it into hundredths.'},
        {w:'sim',t:'Not yet. In my book I asked for every measure to be split in tens. This merchant tried it.'},
        {card:'<b class="h">How Stevin wrote it</b>He put a small circled number after each digit to name its place. We write a decimal point instead.'},
        {focus:['rod']},{tags:['rod:name']},
        {w:'sim',t:'Start at the short length. Step to the next tenth, then the next whole ell, then the rest.',wonder:'From 1.76, how far is it to the next tenth?'},
        {prompt:'Is the blue cloth more than 2 ells longer, or less?',save:'predict',choice:[
          {id:'less',say:'Less than 2 ells longer.',then:[{w:'sim',t:'Maybe. Count it up and see.'}]},
          {id:'more',say:'More than 2 ells longer.',then:[{w:'sim',t:'Maybe. 3.31 is close to 3, and 1.76 is close to 2.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'sim',t:'Good. The rod will show you.'}]}]},
        {w:'sim',t:'Mia\'s class has the same question at Field Day, in meters.'}],
      end:{task:'Mia jumped <b>3.31 m</b> and Leo jumped <b>1.76 m</b>. Hop up the tape, then subtract in columns.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the long jump ↓'}}},

    /* Lesson, before Find and Fix: Joost copies the bottom digit down. */
    note:{title:'The Copied Digit', sub:'Nothing on top?', play:'Back to the press',
      alt:'Joost holds a proof sheet next to the measuring rod.',
      people:['sim','joost'],
      objects:[{id:'rod',kind:'line',x:100,y:126,w:120,h:16,at:3,name:'the measuring rod'},
               {id:'sheet',kind:'note',x:228,y:100,w:22,h:16,name:'Joost\'s proof'}],
      script:[
        {w:'joost',t:'Four and three tenths, less one and eighty-six hundredths. There are no hundredths on top, so I wrote the six down.'},
        {card:'<b class="h">Joost\'s proof</b><span class="hand">4.3 − 1.86 = 2.56</span>'},
        {w:'sim',t:'An empty place is not empty, Joost. It holds a nought. Four and three tenths is four and thirty hundredths.'},
        {focus:['rod']},{tags:['rod:name']},
        {w:'joost',t:'Then the hundredths are nought take away six. I must break a tenth.'},
        {w:'sim',t:'Yes. And add back to check.',wonder:'Does 2.56 + 1.86 make 4.30?'}],
      end:{task:'Nico copied the 6 down too. Find his mistake and write the real difference.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to Nico\'s score card ↓'}}},

    /* Show What You Know, at the end: check by adding. */
    wrap:{title:'Checked by Adding', sub:'The length comes back', play:'Back to the press',
      alt:'Stevin and Joost by the press in the evening, the measuring rod and a finished proof on the bench.',
      people:['sim','joost'],
      objects:[{id:'rod',kind:'line',x:100,y:126,w:120,h:16,name:'the measuring rod'}],
      script:[
        {w:'joost',t:'Two and forty-four hundredths, and one and eighty-six hundredths. Together: four and thirty hundredths.'},
        {w:'sim',t:'The whole length comes back. That is how you know.'},
        {card:'<b class="h">Checked</b><span class="hand">4.30 − 1.86 = 2.44<br>2.44 + 1.86 = 4.30 ✓</span>'},
        {w:'joost',t:'Tenths and hundredths of an ell. Will people ever measure like this?'},
        {w:'sim',t:'Measures and money, both. Next, money.'}],
      end:{lead:'📜 The length is checked',task:'You subtracted hundredths and checked by adding. Next, money, decimals and fractions.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'sim',name:'Simon Stevin',role:'Engineer and writer',ride:'gauge',
    hello:'Goedemorgen! Up here if you need me. Today, how much farther.',
    top:'Goedemorgen!',bottom:'Goed gedaan! Well done!',
    decor:[{at:0.45,kind:'chain',say:'A surveyor\'s measuring chain. I wrote my book for surveyors too: every length in tenths and hundredths.'}],
    tabs:{
      warmup:{say:'Warm up with teen take-aways.',
        ask:[{q:'Why teen facts?',a:'After a break, a place can hold a teen, like 11 hundredths. Then you take away from it.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Fill the zeros, then break.',
        ask:[{q:'How do I check?',a:'Add your answer to the number you took away. You should get the top number back.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Teen take-aways, to warm up.',
        ask:[{q:'What is 13 − 6?',a:'7. Take 3 to get to 10, then 3 more.'}]},
      {sel:'#mk-mental',say:'Count up to the next ten, then on.',
        ask:[{q:'Why count up?',a:'It is the same as hopping up a tape. It finds the difference.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s Field Day jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Hop up the tape. Then try the column.',
        ask:[{q:'Which hop first?',a:'Small hops to the next tenth: 1.76 to 1.80. Then 0.1 hops to the next whole meter.'},
             {q:'Do the two ways match?',a:'They should. Both find the difference.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Your turn. Hundredths first.',
        ask:[{q:'How do I break?',a:'When a top digit is too small, drag the top digit to its left onto it. One of those becomes ten of these.'}]},
      {sel:'#mk-key',say:'These are my rules for hundredths.',
        ask:[{q:'Why fill in a zero?',a:'An empty place has no hundredths. The 0 says so, and gives you a place to break into.'}]},
      {sel:'#mk-worked',say:'Read this one slowly. Two breaks in a row.',
        ask:[{q:'Why break a one first?',a:'There are no tenths to break. So a one becomes 10 tenths, then a tenth becomes 10 hundredths.'}]},
      {sel:'#mk-field',say:'Fill the zeros first. Then break.',
        ask:[{q:'Where does the 0 go?',a:'In the empty place on top: 7.5 is 7.50, and 5 is 5.00.'}]},
      {sel:'#mk-fix',say:'Nico copied the 6 down. Can you find it?',
        ask:[{q:'What did he do wrong?',a:'4.3 is 4.30. The hundredths are 0 − 6, so he must break a tenth.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Line up the points, fill in zeros, start with the hundredths and break when you must.'}]},
      {sel:'#mk-prove',say:'Prove it! Why fill in the zero?',
        ask:[{q:'What makes a good proof?',a:'Show the column with the 0 and the break, then add Max\'s answer back to see it fail.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function head(m,text){var h=document.createElement('h5');h.className='cw-round';h.innerHTML=text;m.appendChild(h);return h;}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}
function col(m,key,a,b,more,onDone){return OAOKit.columnForm(sub(m,'u13-col'),Object.assign({key:key,a:a,b:b,op:'-',unit:'m',onDone:onDone},more));}

/* Warm-Up · Mental Math: count up to find a difference (a known strategy, Grade 2–3) */
function modelMental(m){
  OAOKit.mentalMath(m,{key:'g4-4-13-06-mm',name:'Count Up',
    how:'Hop from the smaller number to the next ten, then on to the bigger number. Add the hops.',
    example:{q:'62 − 37 = ?',steps:['37 and 3 make 40.','40 and 22 make 62.','3 and 22 is 25.']},
    problems:[{q:'83 − 48 = ?',a:35,hint:'48 and 2 make 50; 50 and 33 make 83.'},
              {q:'71 − 26 = ?',a:45,hint:'26 and 4 make 30; 30 and 41 make 71.'},
              {q:'54 − 17 = ?',a:37,hint:'17 and 3 make 20; 20 and 34 make 54.'}]});
}
/* Warm-Up · Think: 3.31 − 1.76 two ways: the Long Jump Tape, then the column (1.55) */
function modelThink(m){
  var a=sub(m),b=sub(m);
  head(a,'Way 1 · Hop up the tape');
  head(b,'Way 2 · Subtract in columns');
  function both(){if(done('g4-4-13-06-tape')&&done('g4-4-13-06-think'))setJob('j1',m);}
  OAOKit.tenthsLine(sub(a,'u13-tape'),{mode:'hop',key:'g4-4-13-06-tape',lo:1,hi:4,from:1.76,to:3.31,names:{from:'Leo',to:'Mia'},unit:'m',
    todo:'Start at <b>Leo\'s mark</b>. Hop up to <b>Mia\'s mark</b>: small hops to the next tenth, then bigger ones. The tape won\'t let you hop past her mark.',
    q:'Add up your hops. How much farther did Mia jump?',answer:'1.55',
    mistakes:[{v:'2.45',text:'Look at your hops again: 0.04, then the tenths, then 1 whole meter, then the rest.'},{v:'1.65',text:'Count the 0.1 hops again. From 1.80 to 2.00 is 2 of them.'}],
    hint:'Add the hops: the 0.01 hops, the 0.1 hops and the 1 m hop.',onDone:both});
  col(b,'g4-4-13-06-think','3.31','1.76',{okSay:'1.55 m, the same as the tape. Check: 1.55 + 1.76 = 3.31.',
    mistakes:[{v:'2.45',text:'That takes the smaller digit from the bigger one in each place. Break a tenth: 11 − 6.'},{v:'1.65',text:'After you broke a tenth, the tenths went down by one. Then break a one: 12 − 7.'}]},both);
  both();
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={less:'Before you measured, you thought the difference was LESS than 2. You were right!',
            more:'Before you measured, you thought the difference was MORE than 2.',
            unsure:'Before you measured, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 Two ways, one answer</div>'
    +'<p style="text-align:center;font-weight:800;">Hops: 0.04 + 0.2 + 1 + 0.31 = 1.55 &nbsp;·&nbsp; Column: 3.31 − 1.76 = 1.55</p>'
    +'<p class="cw-same-q"><b>Think:</b> Which way would you pick for 4.03 − 3.98? Why?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-13-06-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Simon Stevin:</b> '+PRED[pr.id]+' The difference is 1.55: a bit more than one and a half. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'sim',true);}
  (function wait(){if(done('g4-4-13-06-tape')&&done('g4-4-13-06-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: 3.26 − 1.49 (1.77) */
function modelGuided(m){
  col(m,'g4-4-13-06-guided','3.26','1.49',{okSay:'1.77 m. Check: 1.77 + 1.49 = 3.26.',
    mistakes:[{v:'2.23',text:'That takes the smaller digit from the bigger one. 6 hundredths, 9 to take away: break a tenth.'},
              {v:'1.87',text:'You broke a tenth, so the 2 tenths became 1. Then break a one: 11 − 4.'}]});
}
/* Lesson · Job 2: the Field Day board: 7.5 − 3.26 and 5 − 1.38, fill the zeros first */
function modelField(m){
  var a=sub(m),b=sub(m);
  head(a,'Ball throw · 7.5 m and 3.26 m');
  head(b,'Finish line tape · 5 m, and 1.38 m cut off');
  function both(){if(done('g4-4-13-06-field-a')&&done('g4-4-13-06-field-b'))setJob('j2',m);}
  col(a,'g4-4-13-06-field-a','7.5','3.26',{okSay:'4.24 m farther. Add back to check.',
    mistakes:[{v:'4.36',text:'The 6 was copied down. 7.5 is 7.50: 0 − 6 needs a break.'}]},both);
  col(b,'g4-4-13-06-field-b','5','1.38',{okSay:'3.62 m left. Two zeros, two breaks.',
    mistakes:[{v:'4.38',text:'5 is 5.00. The tenths and hundredths are 0, so break a one, then a tenth.'}]},both);
  both();
}
/* Lesson · Job 3: Nico wrote 4.3 − 1.86 = 2.56 (copied the 6 down). The column shows 2.44. */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Nico\'s score card: "4.3 − 1.86 = 2.56 m farther"';m.appendChild(c);
  col(m,'g4-4-13-06-fix','4.3','1.86',{okSay:'2.44 m. Not 2.56.',
    mistakes:[{v:'2.56',text:'That is Nico\'s answer: he copied the 6 down. Check: 2.56 + 1.86 is 4.42, not 4.30.'}]},function(){setJob('j3',m);});
}
/* Show What You Know · Prove It: 3.5 − 1.28 = 2.22 (Max copies the 8 down: 2.38) */
function modelProve(m){
  col(m,'g4-4-13-06-prove','3.5','1.28',{unit:'',okSay:'2.22.',
    mistakes:[{v:'2.38',text:'That is Max\'s answer. Add back: 2.38 + 1.28 is 3.66, not 3.50.'}]});
}
/* Show What You Know · the optional bonus: two steps (3.31 + 0.25 = 3.56, then 4 − 3.56 = 0.44) */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): the 4-meter line</div>'
    +'<p>Mia\'s next jump is <b>0.25 m</b> farther than her 3.31 m jump. The coach has a line at <b>4 m</b>.</p>';
  OAOKit.asks(sub(wrap),'g4-4-13-06-bonus',[
    {q:'How far is Mia\'s next jump?',a:'3.56',u:'m',hint:'Add: 3.31 + 0.25.'},
    {q:'How much short of the 4 m line is it?',a:'0.44',u:'m',m:[{v:'1.44',text:'4 is 4.00. Break a one into tenths: the ones become 3, and 3 − 3 = 0.'}],hint:'4.00 − 3.56: break a one, then a tenth.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.13.06', key:'g4-4-13-06', title:'Subtracting Hundredths', unit:13, level:'How Much Farther', standard:'MA.4.NSO.2.7', boss:null,
  problem:{title:'How Much Farther',text:'Each job finds a difference in meters. Fill in the zeros, break when a top digit is too small, and check by adding. Each job below uses today\'s math.',jobWord:'Field Day job',jobsTitle:'Field Day jobs'},
  jobs:[
    {id:'j1',t:'Measure the long jump two ways',w:'Warm-Up · The Long Jump',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Fill the zeros on the Field Day board',w:'Lesson · The Field Day Board',go:'#mk-field',tab:'learn',coins:0},
    {id:'j3',t:'Fix Nico\'s score card',w:'Lesson · Nico\'s Score Card',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .lj-log',i:0,inside:false,rungs:['Drag the hopper in the up-close tenth from 1.76 to the end, 1.80.',
      'Then on the big tape to 2.00, to 3.00, to 3.30, and up close to 3.31. Add the hops.',
      'With other numbers: 2.15 − 1.37: 0.03 + 0.6 + 0.15 = 0.78.']},
    {sel:'#mk-guided .cf',i:0,inside:false,rungs:['Hundredths: 6 on top, 9 to take away. Drag the tenths digit onto the hundredths to break.',
      'Tenths: after the break there is 1 tenth on top and 4 to take away. Break a one.',
      'With other numbers: 4.12 − 2.58 = 1.54. Check by adding.']},
    {sel:'#mk-field .cw-round',i:0,inside:false,rungs:['Type 0 in each empty box first: 7.50 and 5.00.',
      'Ball throw: 0 − 6 in the hundredths. Break a tenth.',
      'Finish line: no tenths to break. Break a one into 10 tenths, then a tenth into 10 hundredths.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Add back: 2.56 + 1.86. Is that 4.30?',
      '4.3 is 4.30. The hundredths are 0 − 6: break a tenth.',
      'Hundredths 10 − 6. Tenths 2 − 8: break a one, 12 − 8. Ones 3 − 1.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['Hundredths first: 4 on top, 7 to take away. Enough?',
      'Break a tenth: 7 tenths and 14 hundredths.',
      'With other numbers: 3.52 − 1.86 = 1.66.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['How much taller = the taller one − the shorter one.',
      'Fill in the zero: 2.5 = 2.50. Then break a tenth, and a one.',
      'With other numbers: 4.5 − 0.95 = 3.55. Check: 3.55 + 0.95 = 4.5.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','3.31','1.76','farther','longer','tape','mia','leo','hundredths']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','much','farther','difference']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['atlas','felix','hazel','cora','count up','hop','tape','zeros','break']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['2.56','copied','brought down','6 down','no hundredths','blank','skipped']},
                                 {label:'the fix',words:['2.44','4.30','zero','0','break','add back']}]},
    'journal-big':{min:12,chips:[{label:'line up and fill the zeros',words:['line up','point','zero','zeros','0','same places']},
                                 {label:'break when you must',words:['break','tenth','one','hundredths','regroup','too small']},
                                 {label:'an example of your own',words:['.','−','-','=']}]},
    'journal-prove':{min:12,chips:[{label:'the zero',words:['3.50','zero','0','no hundredths','empty']},
                                   {label:'the answer',words:['2.22']},
                                   {label:'why Max is wrong',words:['2.38','3.66','copied','brought','add back','check']}]}},
  bigIdea:'To subtract hundredths, line up the decimal points and fill in zeros so both numbers have the same places. Start with the hundredths. If a top digit is too small, break a tenth into 10 hundredths, or a one into 10 tenths. Then subtract each place. 3.31 − 1.76 = 1.55. Check by adding: 1.55 + 1.76 = 3.31, or count up on a tape.',
  words:[{w:'how much farther',d:'a question that asks for the difference between two distances'},
         {w:'count up',d:'start at the smaller number and hop to the bigger one; add up the hops'},
         {w:'fill in zeros',d:'write a 0 in each empty place so both numbers have the same places; 7.5 and 7.50 are the same amount'}],
  intendedWrong:['4.3 − 1.86 = 2.56 m farther','4.3 − 1.86 = 2.56'],
  models:{mental:bind(modelMental),think:bind(modelThink),guided:bind(modelGuided),field:bind(modelField),
          fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/13-06/", "clips": {"f4f4ef5b": "sim-f4f4ef5b.mp3?v=6e603773", "f0e3f260": "sim-f0e3f260.mp3?v=2639c8b9", "5cb6dbe1": "sim-5cb6dbe1.mp3?v=a42c2227", "bdb96519": "sim-bdb96519.mp3?v=95d611cb", "39248b79": "sim-39248b79.mp3?v=e2686bea", "fed44001": "sim-fed44001.mp3?v=7966fa04", "ff1d4df6": "sim-ff1d4df6.mp3?v=9f90d6d6", "aaf3449a": "sim-aaf3449a.mp3?v=7a12072e", "478cf4bd": "sim-478cf4bd.mp3?v=8c49b91f", "48cae5ef": "sim-48cae5ef.mp3?v=b85be076", "a7b1f6fa": "sim-a7b1f6fa.mp3?v=0d551752", "19498ce7": "sim-19498ce7.mp3?v=97e705d9", "f36d710a": "sim-f36d710a.mp3?v=1fc3e594", "cf7afb91": "joost-cf7afb91.mp3?v=53c5a773", "4491c04e": "joost-4491c04e.mp3?v=2af4a2a8", "43bf7a5a": "joost-43bf7a5a.mp3?v=5cf92ccc", "d9e2f517": "joost-d9e2f517.mp3?v=92f78ca7", "f206be44": "joost-f206be44.mp3?v=d911c72f"}};

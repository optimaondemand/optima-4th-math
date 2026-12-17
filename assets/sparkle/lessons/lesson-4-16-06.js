/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/16-06 — edit there, not here */
window.PQ_VIDEO={"lesson": "16.06", "grade": 4, "prefix": "g4math-16-06", "manifestKey": "g4math-16-06", "title": "Symmetrical Figures and Patterns", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: partners the same distance from the line; across and slanted lines; count from the line, not the edge; flip, not slide; fold to check (produced: Claire + Abu'l-Wafa)", "title": "Every Square Has a Partner", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Partners", "tag": "📏", "title": "Count from the line", "col": "#E0703A", "body": "The same distance on the other side."}, {"label": "Flip, not slide", "tag": "🪞", "title": "A mirror image", "col": "#1A6B8E", "body": "Near stays near, far stays far."}], "script": "[Abu'l-Wafa] Peace be with you. The carvers of Baghdad finish one half of a panel, then make the other half match. Here is how to finish any symmetrical figure.\n\n[ON SCREEN: Partners]\nEvery shaded square needs a partner on the other side of the line of symmetry. Where? The same distance from the line. If the line goes up and down, stay in the same row. Count the squares from your square to the line, then count the same number past the line, and shade.\n\nIf the line goes across, stay in the same column and count rows instead. If the line is slanted, fold the paper and see where each square lands.\n\nCareful! Count from the line, not from the edge of the paper. The line is not always in the middle.\n\n[ON SCREEN: Flip, not slide]\nA copy slid across the line is not a mirror image. In a mirror image, squares near the line stay near it, and squares far away stay far away.\n\nWhen you finish, fold on the line. Every shaded square should land on its partner.\n\nYour turn: finish the windows and flags of the model town."}}};
/* Lesson 4.16.06 · Symmetrical Figures and Patterns · the classical-guide layer (Abu'l-Wafa, pictured with the craftsmen of Baghdad)
   Give every shaded square its partner: on the other side of the line, the same distance from the line (same row for a
   line up and down, same column for a line across; fold for a slanted line). Count from the line, not the edge. A flip,
   not a slide.
   Centerpiece: OAOKit.lineBoard ('mirror': grid paper; click or drag to shade the open side; drag along the dashed line
   to fold the done half over, see-through; click the paper to unfold; ✓ Check my figure).
   Windows: Layla's tracing slid instead of flipped, the chalk line that isn't in the middle of the panel, the finished
   panel (the end of Unit 16). The IP wins.
   Honest history: Abu'l-Wafa (940-998) wrote, after 990, a book of the geometric constructions craftsmen need, and he
   met with the artisans of Baghdad; he wrote that both the geometers and the craftsmen had made mistakes with squares.
   The windows picture one of those meetings; the scenes are imagined. Layla is made up. */
var CW_DATA = {
  key:'g4-4-16-06', room:'baghdad',
  place:{t1:'BAGHDAD · ABOUT 990'},
  windows:{
    /* Warm-Up opener: Layla traced half a pattern and slid the tracing over. Is a slide a mirror image? */
    panel:{title:'A Tracing, Slid', sub:'The carved screen', play:'Into the workshop',
      alt:'The craftsmen\'s workshop in Baghdad. A carved wooden screen is half finished; Layla holds a paper tracing of the finished half beside the plain half.',
      people:['wafa'],
      objects:[{id:'scr',kind:'segs',x:124,y:72,w:48,h:34,segs:[[126,74,170,74],[170,74,170,104],[170,104,126,104],[126,104,126,74],[148,72,148,106,'#E0703A'],[130,80,140,80],[134,86,144,86],[138,92,146,92]],name:'the half-carved screen'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'panel',label:'The tile panel',x:20,y:24,w:56,h:60,zoom:1.5,
         card:'<b class="h">The tile panel</b>A pattern of tiles that matches on both sides of its middle line.',
         lines:['Look at the middle line. Each tile on one side has a twin on the other.']},
        {id:'board',label:'The dust board',x:226,y:64,w:52,h:36,zoom:1.5,
         card:'<b class="h">The dust board</b>A tray of fine sand to draw in with a stick. Wipe it smooth and draw again.',
         lines:['A tray of fine sand to draw in. Wipe it, and draw again.']}],
      script:[
        {narr:'Picture Abu\'l-Wafa, about the year 990, meeting again with the craftsmen of Baghdad.'},
        {w:'wafa',t:'Peace be with you. You have found lines of symmetry. Today you finish what is half done.'},
        {explore:{need:2}},
        {enter:'layla'},
        {w:'layla',t:'Master, I traced the finished half of the screen and slid my tracing across the line. Now both halves are the same!'},
        {focus:['scr']},{tags:['scr:name']},
        {w:'wafa',t:'The same, Layla, or a mirror image? Fold your paper on the line. Does each mark land on its twin?',wonder:'Is a slid copy a mirror image?'},
        {prompt:'Layla slid her tracing across the line. Will the finished screen be symmetrical?',save:'predict',choice:[
          {id:'flip',say:'No. The tracing must be flipped over the line, not slid.',then:[{w:'wafa',t:'Yes. A mirror image flips. A slide keeps left on the left.'}]},
          {id:'slide',say:'Yes. Both halves have the same marks now.',then:[{w:'wafa',t:'The same marks, but in the wrong places. The near ones end up far. Fold it and see.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'wafa',t:'Then fold it on the line. The paper will tell you.'}]}]},
        {w:'wafa',t:'The model town has a window with the same trouble. Try it there.'}],
      end:{task:'Theo finished the bakery\'s window by copying the left half and sliding it over. Fold it on the line: <b>is Theo right</b>?',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the bakery window ↓'}}},

    /* Lesson, before Find and Fix: count from the line, not from the edge. */
    proof:{title:'Not in the Middle', sub:'The chalk line', play:'Back to the bench',
      alt:'Layla measures a wooden panel from its edges. Abu\'l-Wafa points to the chalk line, which is closer to one side.',
      people:['wafa','layla'],
      objects:[{id:'ch',kind:'segs',x:226,y:64,w:46,h:38,segs:[[228,66,270,66],[270,66,270,100],[270,100,228,100],[228,100,228,66],[240,64,240,102,'#E0703A']],name:'the panel and its chalk line'}],
      script:[
        {w:'layla',t:'Master, I measured each carving from the left edge, and its twin the same distance from the right edge. But the twins don\'t match!'},
        {focus:['ch']},{tags:['ch:name']},
        {w:'wafa',t:'Where is the chalk line, Layla? In the middle of the panel?'},
        {w:'layla',t:'No, it is nearer the left. So the edges don\'t help me.'},
        {w:'wafa',t:'Measure from the line, always. The line is the mirror, not the edge of the wood.',wonder:'Why count from the line and not the edge?'}],
      end:{task:'Leo counted from the edges of the library banner. Fold it to check, and fix his note.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to Leo\'s note ↓'}}},

    /* Show What You Know, at the end: honest history and the end of Unit 16. */
    wrap:{title:'The Finished Screen', sub:'The end of the meetings', play:'Back to the bench',
      alt:'Evening in the workshop. The carved screen is finished on both sides of its line. Abu\'l-Wafa and Layla look at it together.',
      people:['wafa','layla'],
      objects:[{id:'scr',kind:'segs',x:132,y:66,w:52,h:42,segs:[[134,68,182,68],[182,68,182,106],[182,106,134,106],[134,106,134,68],[158,66,158,108,'#E0703A'],[140,76,150,76],[166,76,176,76],[144,86,152,86],[164,86,172,86],[148,96,154,96],[162,96,168,96]],name:'the finished screen'}],
      script:[
        {w:'layla',t:'Master, the screen is finished. Every carving has its twin, just as far from the line.'},
        {card:'<b class="h">Honest history</b><span class="hand">Abu\'l-Wafa met with the craftsmen of Baghdad.<br>He wrote that both the geometers and<br>the craftsmen had made mistakes with squares.</span>'},
        {focus:['scr']},{tags:['scr:name']},
        {w:'wafa',t:'Square corners, lines that never meet, shapes and their names, and now symmetry. The craftsmen will use them all.'},
        {w:'layla',t:'And the geometers learned from the craftsmen too.'},
        {w:'wafa',t:'Yes. Each can catch the other\'s mistakes. Peace be with you, Layla.'}],
      end:{lead:'🪞 A mirror image',task:'You finished symmetrical figures by counting from the line. Next comes the Unit 16 review, then Cuboids.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'wafa',name:'Abu\'l-Wafa',role:'Geometer of Baghdad',
    hello:'Peace be with you! Up here if you need me. Today you finish symmetrical figures.',
    top:'Peace be with you!',bottom:'Well done!',
    decor:[{at:0.45,kind:'compass',say:'My compass: it carries a distance from one side of a line to the other.'}],
    tabs:{
      warmup:{say:'Warm up first. Then fold Theo\'s window.',
        ask:[{q:'What is a mirror image?',a:'A figure flipped over a line. Near stays near the line, far stays far.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Count from the line each time.',
        ask:[{q:'Where is a square\'s partner?',a:'On the other side of the line, the same distance from the line.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Quick facts to warm up.',
        ask:[{q:'Why doubles today?',a:'A finished figure has a partner for every square: double the squares on one side.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s model town jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Fold the window on the dashed line, then decide.',
        ask:[{q:'How do I fold?',a:'Press on the dashed line outside the grid and drag along it. Click the paper to unfold it.'},
             {q:'What am I looking for?',a:'Does every shaded square land on a shaded square? Lone squares mean it doesn\'t match.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Click a square to shade it. Click again to erase.',
        ask:[{q:'Can I shade many at once?',a:'Yes. Press on a square and drag across the row.'}]},
      {sel:'#mk-key',say:'The partner rule. Count from the line.',
        ask:[{q:'Why not count from the edge?',a:'The line might not be in the middle. The line is the mirror.'}]},
      {sel:'#mk-worked',say:'The garden gate, finished row by row.',
        ask:[{q:'Why are both sides 6 squares?',a:'Every square has one partner. But equal counts alone don\'t prove it: fold to check.'}]},
      {sel:'#mk-table',say:'Three patterns. Watch which way each line goes.',
        ask:[{q:'How do I do the slanted line?',a:'Fold first. Each shaded square lands where its partner goes.'}]},
      {sel:'#mk-fix',say:'Leo counted from the edges. Where is the line?',
        ask:[{q:'What did he get wrong?',a:'The line is not in the middle, so counting from the edges puts the partners in the wrong place.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Give every square a partner the same distance from the line, then fold to check.'}]},
      {sel:'#mk-prove',say:'Prove it! Finish the clock tower window.',
        ask:[{q:'What makes a good proof?',a:'How you found each partner, and what the fold showed.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}
var SAIL=[[1,3],[2,2],[2,3],[3,1],[3,2],[3,3],[5,1],[5,2],[5,3],[5,4]];

/* Warm-Up · Think: Theo slid a copy of the left half of the bakery window. Fold it: symmetrical? */
function modelThink(m){
  OAOKit.lineBoard(m,{key:'g4-4-16-06-think',mode:'mirror',
    todo:'<b>Theo\'s bakery window</b>: he slid a copy of the left half over to the right. Fold the paper on the dashed line, then decide.',
    rounds:[{cols:10,rows:7,line:{v:5},given:SAIL,pre:SAIL.map(function(a){return [a[0],a[1]+5];}),judge:true,sym:false,
      task:'<b>The bakery window.</b> Is it symmetrical about the dashed line?',
      yes:'Not symmetrical. When the paper folds, the squares next to the line land on empty paper. Theo slid a copy instead of flipping it.'}],
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-16-06-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={flip:'Before you folded, you said a copy must be flipped, not slid. You were right!',
            slide:'Before you folded, you thought the same marks on both sides would be enough.',
            unsure:'Before you folded, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 Theo\'s window, folded</div>'
    +'<p style="text-align:center;font-weight:800;">Theo\'s copy has the same squares, but in the wrong places. The squares next to the line need partners next to the line. A mirror image flips; a copy only slides.</p>'
    +'<p class="cw-same-q"><b>Think:</b> the square right next to the line on the left. Where should its partner be?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-16-06-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Abu\'l-Wafa:</b> '+PRED[pr.id]+' Near squares stay near the line, far squares stay far. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'wafa',true);}
  (function wait(){if(done('g4-4-16-06-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: two lines up and down, one across */
function modelGuided(m){
  OAOKit.lineBoard(m,{key:'g4-4-16-06-guided',mode:'mirror',
    rounds:[{cols:8,rows:6,line:{v:4},given:[[1,1],[2,0],[2,1],[2,2],[2,3],[3,1],[4,3]],task:'<b>The key sign</b>: the line goes up and down.'},
            {cols:10,rows:7,line:{v:5},given:[[1,0],[2,1],[3,2],[3,3],[4,3],[4,4],[5,4]],task:'<b>The bird flag</b>: the line goes up and down.'},
            {cols:9,rows:8,line:{h:4},given:[[1,4],[2,3],[2,5],[3,2],[3,4],[3,6]],task:'<b>The lantern</b>: this line goes across. Finish the bottom half.'}]});
}
/* Lesson · Job 2: across, up and down off the middle (then count), slanted */
function modelTable(m){
  OAOKit.lineBoard(m,{key:'g4-4-16-06-table',mode:'mirror',
    rounds:[{cols:10,rows:6,line:{h:3},given:[[0,6],[1,1],[1,5],[1,7],[2,0],[2,2],[2,3],[2,4],[2,5],[2,8]],task:'<b>The fish sign</b>: the line goes across.'},
            {cols:9,rows:6,line:{v:3},given:[[0,2],[1,1],[2,0],[2,2],[3,1],[4,2],[5,0]],task:'<b>The shop window</b>: the line is not in the middle.',
             q:'Shaded squares in the finished window:',a:14,hint:'Count the shaded squares on both sides.'},
            {cols:7,rows:7,line:{d:1},given:[[1,0],[3,0],[3,1],[4,2],[5,1],[6,3],[6,5]],task:'<b>The corner tile</b>: the line is slanted. Fold first, then shade.'}],
    onDone:function(){setJob('j2',m);}});
  if(done('g4-4-16-06-table'))setJob('j2',m);
}
/* Lesson · Job 3: Leo counted from the edges of the banner; the line is not in the middle */
var BAN=[[1,3],[2,2],[2,3],[3,1],[3,2],[4,0],[5,3]];
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Leo\'s note: "I counted from the edges. Each square is as far from the right edge as its partner is from the left edge."';m.appendChild(c);
  OAOKit.lineBoard(sub(m),{key:'g4-4-16-06-fix',mode:'mirror',
    rounds:[{cols:10,rows:6,line:{v:4},given:BAN,pre:BAN.map(function(a){return [a[0],9-a[1]];}),
      task:'<b>The library banner</b>, finished by Leo. Fold it to check, then fix it.',
      yes:'Fixed. Every square is now just as far from the line as its partner. Leo counted from the edges, but the line isn\'t in the middle.'}],
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: the clock tower window, a line across */
function modelProve(m){
  OAOKit.lineBoard(m,{key:'g4-4-16-06-prove',mode:'mirror',
    rounds:[{cols:9,rows:8,line:{h:4},given:[[0,4],[1,1],[1,4],[1,7],[2,2],[2,3],[2,5],[2,6],[3,4]],task:'<b>The clock tower window.</b>'}]});
}
/* Show What You Know · the optional bonus */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): partners</div><p>Picture the line.</p>';
  OAOKit.asks(sub(wrap),'g4-4-16-06-bonus',[
    {q:'A line of symmetry goes across. A shaded square is 4 rows above the line. How many rows below the line is its partner?',a:'4',hint:'The same distance from the line, on the other side.'},
    {q:'Layla\'s panel has 11 carved squares on the finished side, none on the line. How many carved squares will the whole panel have?',a:'22',hint:'Every square gets one partner.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.16.06', key:'g4-4-16-06', title:'Symmetrical Figures and Patterns', unit:16, level:'A Mirror Image', standard:'MA.3.GR.1.3', boss:null,
  problem:{title:'The Last Patterns',text:'Each job finishes a pattern for the class model town. Each job below uses today\'s math.',jobWord:'Model town job',jobsTitle:'Model town jobs'},
  jobs:[
    {id:'j1',t:'Fold Theo\'s window',w:'Warm-Up · Theo\'s Bakery Window',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Finish three patterns',w:'Lesson · Finish the Town\'s Patterns',go:'#mk-table',tab:'learn',coins:0},
    {id:'j3',t:'Fix Leo\'s note',w:'Lesson · Leo\'s Note',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .lb-wrap',i:0,rungs:['Press on the dashed line above the grid, drag down along it, and let go.',
      'Look at the folded paper. Does every shaded square land on a shaded square?',
      'Find the square right next to the line on the left. Is its partner right next to the line on the right?']},
    {sel:'#mk-guided .lb-wrap',i:0,rungs:['Start with the squares next to the line. Their partners are next to the line too.',
      'Pick a square, count the squares to the line, then count the same number past it.',
      'For the line that goes across, count rows up to the line, then the same rows down.']},
    {sel:'#mk-table .lb-wrap',i:0,inside:false,rungs:['First check which way the line goes.',
      'The shop window\'s line is not in the middle. Count from the line, not the edge.',
      'For the slanted line, fold first and see where each square lands.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Fold Leo\'s banner on the line. Where do his squares land?',
      'Is the line in the middle of the paper?',
      'Count from the line: a square 1 away on the left needs a partner 1 away on the right.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['The partner is on the other side of the line.',
      'It is the same distance from the line.',
      'A line that goes up and down keeps the partner in the same row.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['Every shaded square gets one partner.',
      'So the other half has the same number of squares.',
      'Add the two halves together.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','copy','slid','slide','same','squares','line','side']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','fold','match','symmetrical','flip']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['felix','hazel','atlas','cora','fold','flip','count','near']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['leo','edge','edges','not in the middle','middle']},
                                 {label:'the fix',words:['from the line','the line','count','partner','same distance','fold']}]},
    'journal-big':{min:12,chips:[{label:'partners',words:['partner','same distance','other side','across','mirror']},
                                 {label:'from the line',words:['line','count','not the edge','row','column']},
                                 {label:'an example of your own',words:['flag','window','tile','sign','banner','letter','pattern','screen','heart','star']}]},
    'journal-prove':{min:12,chips:[{label:'how you found partners',words:['partner','count','rows','row','same distance','below','above']},
                                   {label:'the fold',words:['fold','landed','land','match','on top']},
                                   {label:'why',words:['because','so','line']}]}},
  bigIdea:'To finish a symmetrical figure, give every shaded square a partner on the other side of the line, the same distance from the line. Count from the line, not from the edge. Then fold on the line to check that every square lands on its partner.',
  words:[{w:'partner',d:'the square on the other side of the line, the same distance from the line'},
         {w:'mirror image',d:'a figure flipped over a line: near stays near, far stays far'},
         {w:'line of symmetry',d:'a fold line that makes two halves match exactly'}],
  intendedWrong:['I counted from the edges'],
  models:{think:bind(modelThink),guided:bind(modelGuided),table:bind(modelTable),fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/16-06/", "clips": {"1c35e1fb": "wafa-1c35e1fb.mp3?v=4aeafcfc", "f18383b3": "wafa-f18383b3.mp3?v=cf1ca91d", "df704044": "wafa-df704044.mp3?v=a2174109", "adcb7070": "wafa-adcb7070.mp3?v=bfbdda42", "38b99eb4": "wafa-38b99eb4.mp3?v=d5d81814", "e0494361": "wafa-e0494361.mp3?v=9d3a6bf2", "81314c57": "wafa-81314c57.mp3?v=8bf4a2ca", "4ce8679d": "wafa-4ce8679d.mp3?v=a07884be", "5de168b2": "wafa-5de168b2.mp3?v=d6780aa5", "097499e8": "wafa-097499e8.mp3?v=58ef3148", "d92851b0": "wafa-d92851b0.mp3?v=c7d90105", "d707489b": "wafa-d707489b.mp3?v=7da5d715", "196bafdb": "layla-196bafdb.mp3?v=bd4983a8", "26bcd121": "layla-26bcd121.mp3?v=c1ab1a14", "62d25d73": "layla-62d25d73.mp3?v=bbd36139", "ab8aec1a": "layla-ab8aec1a.mp3?v=c4aa644d", "8930fc82": "layla-8930fc82.mp3?v=7b3057ab"}};

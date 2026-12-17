/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/16-05 — edit there, not here */
window.PQ_VIDEO={"lesson": "16.05", "grade": 4, "prefix": "g4math-16-05", "manifestKey": "g4math-16-05", "title": "Lines of Symmetry", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: the fold test; same size and shape is not enough; every way, slanted folds too; count the folds that match (produced: Claire + Abu'l-Wafa)", "title": "Folds That Match", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "The fold test", "tag": "📄", "title": "Halves that land", "col": "#E0703A", "body": "Every edge, every corner."}, {"label": "Every way", "tag": "🔎", "title": "Straight and slanted", "col": "#1A6B8E", "body": "Count the folds that match."}], "script": "[Abu'l-Wafa] Peace be with you. The tile-makers of Baghdad want patterns that balance. Here is how to test a shape for balance: fold it.\n\n[ON SCREEN: The fold test]\nFold a shape along a line. If the two halves match exactly, with every edge and every corner landing on the other half, the fold line is a line of symmetry. If any paper sticks out, it is not.\n\nCareful! Two pieces can be the same size and shape and still not match. If you have to turn one piece around to make it fit, the fold will not work. A fold flips a half over; it never turns it. So fold, don't just compare.\n\n[ON SCREEN: Every way]\nNow find them all. Fold up and down. Fold across. Then lean the fold: corner to corner, and side to side. A slanted line of symmetry counts too.\n\nA triangle with just two equal sides folds to match one way, through the corner between those sides. A triangle with no equal sides never matches.\n\nCount the folds that match. A shape can have many lines of symmetry, one, or none.\n\nYour turn: fold the flags and signs of the model town."}}};
/* Lesson 4.16.05 · Lines of Symmetry · the classical-guide layer (Abu'l-Wafa, pictured with the craftsmen of Baghdad)
   A line of symmetry is a fold line that makes two halves match exactly. Fold every way (up and down, across, on a slant);
   a shape can have many lines, one, or none. Two pieces the same size and shape are not enough.
   Centerpiece: OAOKit.lineBoard ('fold': drag a fold line across a paper shape; let go and the paper folds; crease it or
   unfold it; check the creases, then type how many).
   Windows: Layla's paper pattern cut into two same-shaped pieces (is the cut a line of symmetry?), her six-sided tile
   folded on a slant, the carvers' half-finished panel. The IP wins.
   Honest history: Abu'l-Wafa (940-998) wrote, after 990, a book of the geometric constructions craftsmen need, with ways
   to draw shapes whose sides are all equal, like a six-sided tile, with a straightedge and a compass. The windows picture
   one of his meetings with the artisans; the scenes are imagined. Layla is made up. */
var CW_DATA = {
  key:'g4-4-16-05', room:'baghdad',
  place:{t1:'BAGHDAD · ABOUT 990'},
  windows:{
    /* Warm-Up opener: a paper pattern cut into two pieces of the same size and shape. Is the cut a line of symmetry? */
    tile:{title:'Two Pieces, One Shape', sub:'The paper pattern', play:'Into the workshop',
      alt:'The craftsmen\'s workshop in Baghdad. On the bench lie two paper pieces of the same size and shape, cut from one step-shaped pattern.',
      people:['wafa'],
      objects:[{id:'pat',kind:'segs',x:124,y:76,w:48,h:28,segs:[[126,80,146,80],[146,80,146,90],[146,90,166,90],[166,90,166,100],[166,100,146,100],[146,100,146,90],[146,90,126,90],[126,90,126,80],[146,76,146,104,'#9e4552']],name:'the paper pattern'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'panel',label:'The tile panel',x:20,y:24,w:56,h:60,zoom:1.5,
         card:'<b class="h">The tile panel</b>Every tile in the panel was drawn on paper first, then cut.',
         lines:['Each tile was drawn on paper first. A fold shows if it balances.']},
        {id:'board',label:'The dust board',x:226,y:64,w:52,h:36,zoom:1.5,
         card:'<b class="h">The dust board</b>A tray of fine sand to draw in with a stick. Wipe it smooth and draw again.',
         lines:['A tray of fine sand to draw in. Wipe it, and draw again.']}],
      script:[
        {narr:'Picture Abu\'l-Wafa, about the year 990, meeting again with the craftsmen of Baghdad.'},
        {w:'wafa',t:'Peace be with you. You have named shapes by their clues. Today, a question of balance.'},
        {explore:{need:2}},
        {enter:'layla'},
        {w:'layla',t:'Master, I cut my paper pattern into two pieces. They are exactly the same size and shape. So the cut is a line of symmetry!'},
        {focus:['pat']},{tags:['pat:name']},
        {w:'wafa',t:'The same size and shape, Layla. But fold the paper along your cut. Will one half lie exactly on the other?',wonder:'Is the same size and shape enough?'},
        {prompt:'Layla\'s two pieces are the same size and shape. Is her cut a line of symmetry?',save:'predict',choice:[
          {id:'fold',say:'Fold it along the cut first. Only a fold that matches is a line of symmetry.',then:[{w:'wafa',t:'Yes. A fold does not guess.'}]},
          {id:'same',say:'Yes. Two pieces the same size and shape always match.',then:[{w:'wafa',t:'Turn one piece around, and it fits. But a fold flips a piece over; it never turns it. Fold it and see.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'wafa',t:'Then fold it. The paper will tell you.'}]}]},
        {w:'wafa',t:'The model town has the same question about a flag. Try it there.'}],
      end:{task:'Wren says the pencil line on the step flag is a line of symmetry, because it cuts the flag into two pieces the same size and shape. Fold it: <b>is Wren right</b>?',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the step flag ↓'}}},

    /* Lesson, before Find and Fix: folds that lean. */
    proof:{title:'Folds That Lean', sub:'The six-sided tile', play:'Back to the bench',
      alt:'Layla holds up a paper six-sided tile with two creases, one up and down and one across. Abu\'l-Wafa tilts his hand to show a slanted fold.',
      people:['wafa','layla'],
      objects:[{id:'hex',kind:'segs',x:226,y:64,w:44,h:38,segs:[[236,66,260,66],[260,66,270,83],[270,83,260,100],[260,100,236,100],[236,100,226,83],[226,83,236,66]],name:'Layla\'s six-sided tile'}],
      script:[
        {w:'layla',t:'Master, I folded this tile up and down, and then across. Both folds match. So that is all of them.'},
        {focus:['hex']},{tags:['hex:name']},
        {w:'wafa',t:'Must a fold stand up straight, or lie flat? Lean it. Fold from one corner to the corner across from it.'},
        {w:'layla',t:'Corner to corner, the halves match too! A fold on a slant still counts.'},
        {w:'wafa',t:'Every fold that matches is a line of symmetry, however it leans. Try them all before you count.',wonder:'How many folds lean and still match?'}],
      end:{task:'Leo stopped after two folds on the fountain\'s six-sided tile. Fold it every way and fix his note.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to Leo\'s note ↓'}}},

    /* Show What You Know, at the end: honest history and the step to finishing a symmetrical pattern. */
    wrap:{title:'Half a Panel', sub:'The carvers\' pattern', play:'Back to the bench',
      alt:'Evening in the workshop. A carved wooden panel is finished on one side of a chalk line; the other side is still plain wood.',
      people:['wafa','layla'],
      objects:[{id:'pan',kind:'segs',x:132,y:66,w:52,h:42,segs:[[134,68,182,68],[182,68,182,106],[182,106,134,106],[134,106,134,68],[158,66,158,108,'#9e4552'],[140,76,150,86],[150,86,140,96]],name:'the half-carved panel'}],
      script:[
        {w:'layla',t:'Master, the carvers finished one side of this panel. They want the other side to match, as if folded along the chalk line.'},
        {card:'<b class="h">Honest history</b><span class="hand">Abu\'l-Wafa\'s book for craftsmen shows<br>how to draw shapes with all sides equal,<br>like a six-sided tile, with a straightedge<br>and a compass.</span>'},
        {focus:['pan']},{tags:['pan:name']},
        {w:'wafa',t:'Then every point on the carved side needs a partner on the plain side, just as far from the line.'},
        {w:'layla',t:'So the line of symmetry comes first, and the second half grows from it.'},
        {w:'wafa',t:'Yes. Next time, you finish the other half.'}],
      end:{lead:'🪞 Folds that match',task:'You found lines of symmetry by folding. Next: finishing the other half of a symmetrical figure.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'wafa',name:'Abu\'l-Wafa',role:'Geometer of Baghdad',
    hello:'Peace be with you! Up here if you need me. Today you fold shapes to test their balance.',
    top:'Peace be with you!',bottom:'Well done!',
    decor:[{at:0.45,kind:'compass',say:'My compass: with it I draw a six-sided tile whose sides are all equal.'}],
    tabs:{
      warmup:{say:'Warm up first. Then fold Wren\'s step flag.',
        ask:[{q:'What is a line of symmetry?',a:'A fold line that makes the two halves match exactly.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Picture each fold first.',
        ask:[{q:'Can a shape have no line of symmetry?',a:'Yes. If no fold makes the halves match, it has none.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Quick facts to warm up.',
        ask:[{q:'Why halves and doubles today?',a:'A line of symmetry splits a shape into two halves that match.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s model town jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Drag along the pencil line to fold the flag, then look.',
        ask:[{q:'How do I fold?',a:'Press beside the paper, drag across it along the pencil line, and let go. The paper folds over.'},
             {q:'How do I decide?',a:'Look at the folded paper. If paper sticks out past the other half, the halves don\'t match.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Fold every way: up and down, across, on a slant.',
        ask:[{q:'What is a crease?',a:'When a fold matches, crease it. The dashed crease stays on the paper, so you can count it.'}]},
      {sel:'#mk-key',say:'The fold test. Every edge and corner must land.',
        ask:[{q:'Why isn\'t the same size and shape enough?',a:'One piece may have to be turned around to fit. A fold only flips; it never turns.'}]},
      {sel:'#mk-worked',say:'Four letters, already folded.',
        ask:[{q:'Why does N have none?',a:'Its two halves fit only if you turn one around. No fold makes them land on each other.'}]},
      {sel:'#mk-table',say:'Fold three new town pieces.',
        ask:[{q:'How do I know I found them all?',a:'Try up and down, across, and every slant, corner to corner and side to side. Then check your creases.'}]},
      {sel:'#mk-fix',say:'Leo stopped too soon. Lean the fold.',
        ask:[{q:'What did he get wrong?',a:'He only tried two ways. Folds on a slant match too, so the tile has more lines of symmetry.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Fold every way, and count only the folds where the halves match exactly.'}]},
      {sel:'#mk-prove',say:'Prove it! Fold the long banner every way.',
        ask:[{q:'What makes a good proof?',a:'What you looked for after each fold, and why some folds matched and others didn\'t.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}
/* a shape turned by deg (clockwise on the screen) about (0, 0), then moved to (cx, cy) */
function turn(P,deg,cx,cy){var a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return P.map(function(p){return [cx+p[0]*c-p[1]*s,cy+p[0]*s+p[1]*c];});}
function reg(n,R,cx,cy,deg){var P=[];for(var i=0;i<n;i++){var a=(deg+i*360/n)*Math.PI/180;P.push([cx+R*Math.cos(a),cy-R*Math.sin(a)]);}return P;}
var STEP=[[140,90],[260,90],[260,150],[320,150],[320,210],[200,210],[200,150],[140,150]];

/* Warm-Up · Think: Wren's step flag. Her pencil line cuts it into two pieces of the same size and shape. Does the fold match? */
function modelThink(m){
  OAOKit.lineBoard(m,{key:'g4-4-16-05-think',mode:'fold',
    todo:'<b>Wren\'s step flag</b> has a pencil line down its middle. Fold the flag along the pencil line, then decide.',
    rounds:[{pts:STEP,given:[230,40,230,260],name:'the step flag',task:'<b>The step flag.</b> Is the pencil line a line of symmetry?',
      yes:'Paper sticks out at both ends, so the pencil line is not a line of symmetry. The two pieces are the same size and shape, but one is turned around. Wren was wrong.'}],
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-16-05-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={fold:'Before you folded, you said only a fold can tell. You were right!',
            same:'Before you folded, you thought two pieces the same size and shape always match.',
            unsure:'Before you folded, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 The step flag, folded</div>'
    +'<p style="text-align:center;font-weight:800;">The two pieces are the same size and shape, but the fold doesn\'t lay one on the other. Paper sticks out, so the pencil line is not a line of symmetry.</p>'
    +'<p class="cw-same-q"><b>Think:</b> how could you turn one piece so it fits on the other? Why doesn\'t the fold do that?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-16-05-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Abu\'l-Wafa:</b> '+PRED[pr.id]+' A fold flips a half over; it never turns it. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'wafa',true);}
  (function wait(){if(done('g4-4-16-05-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: a triangle with just 2 equal sides (1), a kite on a slant (1, slanted), a triangle with no equal sides (0) */
function modelGuided(m){
  OAOKit.lineBoard(m,{key:'g4-4-16-05-guided',mode:'fold',
    rounds:[{pts:[[230,40],[310,250],[150,250]],name:'a triangle with 2 equal sides',task:'<b>The roof sign</b>: a triangle with 2 equal sides.'},
            {pts:turn([[0,-100],[60,-30],[0,110],[-60,-30]],30,230,150),name:'a kite on a slant',task:'<b>The kite</b>, flying on a slant.'},
            {pts:[[120,240],[340,220],[190,60]],name:'a triangle with no equal sides',task:'<b>The pennant</b>: a triangle with no equal sides.',
             yes:'No fold matches: 0 lines of symmetry.'}]});
}
/* Lesson · Job 2: the plus tile (4, two slanted), the corner lot with equal arms (1, slanted), the ramp (0) */
function modelTable(m){
  OAOKit.lineBoard(m,{key:'g4-4-16-05-table',mode:'fold',
    rounds:[{pts:[[200,60],[260,60],[260,120],[320,120],[320,180],[260,180],[260,240],[200,240],[200,180],[140,180],[140,120],[200,120]],name:'the plus tile',task:'<b>The plaza tile</b>, shaped like a plus sign.'},
            {pts:[[140,60],[200,60],[200,180],[320,180],[320,240],[140,240]],name:'the corner lot',task:'<b>The corner lot</b>: two arms the same length.'},
            {pts:[[130,240],[330,240],[330,70],[130,170]],name:'the ramp',task:'<b>The ramp</b>.',yes:'No fold matches: the ramp has 0 lines of symmetry.'}],
    onDone:function(){setJob('j2',m);}});
  if(done('g4-4-16-05-table'))setJob('j2',m);
}
/* Lesson · Job 3: Leo's "two lines" six-sided tile (6: two straight, four slanted) */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Leo\'s note: "I folded it up and down, and across. Both match, so it has 2 lines of symmetry."';m.appendChild(c);
  OAOKit.lineBoard(sub(m),{key:'g4-4-16-05-fix',mode:'fold',
    rounds:[{pts:reg(6,110,230,150,0),name:'the fountain\'s six-sided tile',task:'<b>The fountain\'s six-sided tile.</b> Fold it every way before you count.',
      yes:'6 lines of symmetry: up and down, across, and four on a slant. Leo stopped after two.'}],
    onDone:function(){setJob('j3',m);}});
}
/* Show What You Know · Prove It: the long banner (2: up and down, across; corner-to-corner folds don't match) */
function modelProve(m){
  OAOKit.lineBoard(m,{key:'g4-4-16-05-prove',mode:'fold',
    rounds:[{pts:[[100,150],[160,90],[300,90],[360,150],[300,210],[160,210]],name:'the long banner',task:'<b>The long banner.</b>'}]});
}
/* Show What You Know · the optional bonus */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): counting folds</div><p>Picture the folds.</p>';
  OAOKit.asks(sub(wrap),'g4-4-16-05-bonus',[
    {q:'An eight-sided tile has every side equal. A fold through each pair of opposite corners matches (4 pairs), and so does a fold through each pair of opposite sides (4 pairs). How many lines of symmetry?',a:'8',hint:'Add the corner-to-corner folds and the side-to-side folds.'},
    {q:'Every fold of a flag leaves paper sticking out. How many lines of symmetry does it have?',a:'0',hint:'Only a fold that matches counts.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.16.05', key:'g4-4-16-05', title:'Lines of Symmetry', unit:16, level:'Folds That Match', standard:'MA.3.GR.1.3', boss:null,
  problem:{title:'Balanced Flags and Signs',text:'Each job tests pieces for the class model town. Each job below uses today\'s math.',jobWord:'Model town job',jobsTitle:'Model town jobs'},
  jobs:[
    {id:'j1',t:'Fold Wren\'s step flag',w:'Warm-Up · Wren\'s Step Flag',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Fold three new pieces',w:'Lesson · Fold the Town\'s Pieces',go:'#mk-table',tab:'learn',coins:0},
    {id:'j3',t:'Fix Leo\'s note',w:'Lesson · Leo\'s Note',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .lb-wrap',i:0,rungs:['Press beside the flag on the pencil line, drag along it right across the flag, and let go.',
      'Look at the folded flag. Does any paper stick out past the other half?',
      'Same size and shape is not enough. The halves must land on each other when folded.']},
    {sel:'#mk-guided .lb-wrap',i:0,rungs:['Fold up and down first, then across.',
      'Then lean the fold: from a corner to the corner or side across from it.',
      'Crease only the folds where nothing sticks out, then count the creases.']},
    {sel:'#mk-table .lb-wrap',i:0,inside:false,rungs:['Try every way: up and down, across, and on a slant.',
      'Slanted folds hide. Try corner to corner on every piece.',
      'If no fold matches after you have tried several, the count is 0.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['Leo tried two ways. Are there others?',
      'Fold from one corner to the corner across from it.',
      'Then fold from the middle of one side to the middle of the side across from it.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['Picture folding the sign up and down.',
      'Then picture folding it across. Would the long side land on the short side?',
      'Count only the folds where the halves land exactly on each other.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['Think of Wren\'s step flag.',
      'Did its two pieces, the same size and shape, match when folded?',
      'A fold flips a piece over. If you have to turn a piece to fit it, the fold doesn\'t match.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','step','pencil','line','same','piece','shape','flag','half','halves']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','fold','match','symmetry']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['felix','hazel','atlas','cora','fold','mirror','corner','turned']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['leo','two','2','only','stopped','up and down','across']},
                                 {label:'the fix',words:['slant','slanted','corner','lean','6','six','more','diagonal']}]},
    'journal-big':{min:12,chips:[{label:'the fold test',words:['fold','match','halves','land','exactly','sticks out']},
                                 {label:'every way',words:['every way','slant','across','up and down','corner','count']},
                                 {label:'an example of your own',words:['letter','flag','tile','sign','kite','leaf','heart','star','butterfly','paper']}]},
    'journal-prove':{min:12,chips:[{label:'what you looked for',words:['match','sticks out','land','edge','corner','exactly']},
                                   {label:'the folds',words:['up and down','across','corner','slant','2','two']},
                                   {label:'why',words:['because','so','didn\'t','did not','only']}]}},
  bigIdea:'A line of symmetry is a fold line that makes two halves match exactly. Fold every way, up and down, across and on a slant, and count the folds that match. A shape can have many lines of symmetry, one, or none.',
  words:[{w:'line of symmetry',d:'a fold line that makes two halves match exactly'},
         {w:'symmetrical',d:'having at least one line of symmetry'},
         {w:'fold line',d:'the line a shape is folded along'},
         {w:'slanted',d:'leaning: not straight up and down, and not straight across'}],
  intendedWrong:['so it has 2 lines of symmetry'],
  models:{think:bind(modelThink),guided:bind(modelGuided),table:bind(modelTable),fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/16-05/", "clips": {"6c2bffce": "wafa-6c2bffce.mp3?v=2dbe9fec", "53f8cbc4": "wafa-53f8cbc4.mp3?v=09bf67ee", "1a69ab6a": "wafa-1a69ab6a.mp3?v=999e3327", "10748d59": "wafa-10748d59.mp3?v=bed02da0", "b41baad0": "wafa-b41baad0.mp3?v=0acb19fa", "32dfeb17": "wafa-32dfeb17.mp3?v=1994128b", "3e4f2897": "wafa-3e4f2897.mp3?v=660cd165", "7d848091": "wafa-7d848091.mp3?v=29bf5085", "af4d796b": "wafa-af4d796b.mp3?v=0581a957", "3c3a591b": "wafa-3c3a591b.mp3?v=0074310f", "9bca1eac": "wafa-9bca1eac.mp3?v=d6b28d0c", "d707489b": "wafa-d707489b.mp3?v=18dd283c", "8beac4e6": "layla-8beac4e6.mp3?v=cd6d960a", "edd68539": "layla-edd68539.mp3?v=8d76de5c", "96c92469": "layla-96c92469.mp3?v=19f0c38b", "75567365": "layla-75567365.mp3?v=a6b561e5", "d8d72aad": "layla-d8d72aad.mp3?v=79658c5e"}};

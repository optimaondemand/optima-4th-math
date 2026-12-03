/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/11-05 — edit there, not here */
window.PQ_VIDEO={"lesson": "11.05", "grade": 4, "prefix": "g4math-11-05", "manifestKey": "g4math-11-05", "title": "Perimeter, Part 2", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: walk a shape that bends, then slide the sides out (produced: Claire + Leonardo)", "title": "Walk a Shape That Bends: Perimeter of Composite Figures", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "The hound pen", "tag": "WALK", "title": "10 ft by 5 ft, a 3 by 2 corner", "col": "#3A6B9A", "body": "Find the two missing sides, then add all six."}, {"label": "Slide it out", "tag": "SLIDE", "title": "Out to the 10 by 5 rectangle", "col": "#9E4552", "body": "The area changes, but the perimeter does not."}], "script": "[Leonardo] The Duke's hounds need a pen, and the old well sits right in the corner of it. The fence must bend around the well, so some of its sides carry no number at all. Could you tell him how much fence to buy before a single post goes in?\n\n[ON SCREEN: The hound pen]\nThe Duke's hound pen bends around the old well, so it is not a plain rectangle. A corner is cut out. Let's find the fence around it.\n\nHere is the pen, drawn to scale. It is shaped like an L. Walk the edge with me.\n\nThe bottom is 10 feet, the left side 5 feet. But two sides carry no number.\n\nThe whole top would be 10, but 3 feet is cut away, so the top is 10 minus 3, which is 7.\n\nThe side by the well would be 5, but 2 is cut away, so it is 5 minus 2, which is 3.\n\nAdd every side once: 10 plus 5 plus 7 plus 2 plus 3 plus 3 is 30 feet. Do not skip the two short sides.\n\n[ON SCREEN: Slide it out]\nA quicker way: slide the two cut sides out to the corner. Now it is one whole rectangle, 10 by 5.\n\nThe ground inside got bigger, but the fence is the same. 10 plus 5 is 15, doubled is 30. Move the sides out, and the area changes, but the perimeter does not.\n\nWatch the units. 10 times 5 is 50 square feet, the ground inside. That is not the fence. The fence is 30 feet, a length.\n\nSo: find each missing side, then add every side once. Or slide the sides out to the rectangle around it, where the fence is just as long.\n\n[Leonardo] The same fence as a full pen, and a corner kept for the well. Ben fatto. Your turn first: a pen 8 feet by 5 feet, with a 2 by 2 corner cut for a tree. Find the fence all the way around."}}};
/* Lesson 4.11.05 · Perimeter Part 2 (composite figures) · the classical-guide layer (Leonardo da Vinci, Milan 1495)
   Dimensions 4B Ch 11 Lesson 5 (perimeter of composite figures. M1: find each missing side, then add all six.
   M2: slide the cut sides out to the bounding rectangle — the area changes, the perimeter does not) + the IP (the IP wins).
   The IP leans on M2 (Q2, Q4 compare to the bounding rectangle; Q5 area changes, perimeter does not; Q6 the area-for-
   perimeter mistake). No IP problem and no single IP fact (7-3, 5-2, L 7x5/3x2 = 24, bounding 7x5 = 24, T 12x3/4x5 = 40,
   stairs 3x(2x2) in 6x6 = 24, L-rug 8x6/3x2 P 28 area 42 ribbon 28) appears where students are taught.
   The tool is the Perimeter Walker (OAOKit.perimeterWalker): walk every side (M1), then slide the cut sides out (M2). */
var CW_DATA = {
  key:'g4-4-11-05', room:'court',
  place:{t1:'MILAN, ITALY · 1495'},
  windows:{
    /* Warm-Up opener: the lower courtyard with the old well. The guide's Think: a pen that bends around the well. */
    well:{title:'The Old Well', sub:'A pen that bends around a corner', play:'Step into the courtyard',
      alt:'The lower courtyard of the Duke of Milan\'s castle, early light. An old stone well stands near the wall under a little wooden roof. Nearby, stakes and twine mark out where a pen for the hunting hounds will go. Bernardo carries an armful of stakes.',
      people:['leo'],
      objects:[{id:'plot',kind:'plot',x:104,y:120,w:68,h:12,name:'the staked pen'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'well',label:'The old well',x:195,y:66,w:42,h:52,zoom:1.5,
         card:'<b class="h">The old well</b>It has stood in this yard longer than the kennels. The pen has to go around it, so one corner of the pen is cut away.',
         lines:['That is the old well. The hounds\' pen has to bend around it.']},
        {id:'stakes',label:'The staked pen',x:104,y:116,w:72,h:20,zoom:1.6,
         card:'<b class="h">The staked ground</b>Stakes and twine show where the fence will go. Most of it is a rectangle, with one corner cut out for the well.',
         lines:['The fence follows the stakes, all the way around.']}],
      script:[
        {w:'leo',t:'Buongiorno! Down to the lower yard today. The Duke\'s hounds need a pen of their own.'},
        {explore:{need:2}},
        {narr:'Gravel and barking. Bernardo jogs up with an armful of stakes.'},
        {enter:'bern'},
        {w:'bern',t:'Master Leonardo! The pen cannot be a plain rectangle. The old well sits right in one corner.'},
        {card:'<b class="h">The kennel-master\'s board</b><span class="hand">The pen must bend around the well.<br>Some sides have no number.<br>How much fence is needed?</span>'},
        {focus:['plot']},{tags:['plot:name']},
        {w:'leo',t:'So the fence turns a corner around the old well. A bite taken out of one corner of the pen.'},
        {w:'bern',t:'So I just leave a square gap for the well?'},
        {w:'leo',t:'Two new little sides appear where we cut the corner.',wonder:'When we cut a corner out, do those two new sides add fence, or not?'},
        {prompt:'Does bending around the well need more fence, the same, or less than a straight rectangle pen the same size? Pick what you think now.',save:'predict',choice:[
          {id:'more',say:'More fence.',then:[{w:'leo',t:'Maybe. There are two extra sides now.'}]},
          {id:'same',say:'The same.',then:[{w:'leo',t:'Maybe. Let\'s see if that can be true.'}]},
          {id:'less',say:'Less fence.',then:[{w:'leo',t:'Maybe. The pen is a little smaller inside.'}]},
          {id:'unsure',say:'I\'m not sure yet.',then:[{w:'leo',t:'Good. "Not sure yet" is a fine place to start.'}]}]},
        {w:'leo',t:'Let\'s walk every side and find out.'}],
      end:{task:'Find the fence all the way around the pen. It is <b>10 ft</b> along the bottom and <b>6 ft</b> up the side, with a <b>4 ft by 2 ft</b> corner cut out for the well.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the pen ↓'}}},

    /* Lesson, before Find and Fix: Bernardo multiplied the two sides and called it the fence (area for perimeter) */
    note:{title:'Bernardo\'s Note', sub:'Seventy feet of fence?', play:'Back to the courtyard',
      alt:'Bernardo holds a note beside an L-shaped pen staked out in the courtyard, the well in its cut corner. A short run of fence stands along the bottom.',
      people:['leo','bern'],
      objects:[{id:'plot',kind:'plot',x:104,y:120,w:68,h:12,name:'the kennel boy\'s pen'}],
      script:[
        {w:'bern',t:'Master, I found the fence for the kennel boy\'s L-pen. Ten by seven. Seventy feet!'},
        {card:'<b class="h">Bernardo\'s note</b><span class="hand">Pen: 10 ft by 7 ft.<br>10 × 7 = 70.<br>Fence: 70 ft.<br>— Bernardo</span>'},
        {focus:['plot']},{tags:['plot:name']},
        {w:'leo',t:'Seventy. You multiplied the two sides. That gives the ground inside the pen, not the fence around it.'},
        {w:'bern',t:'But I want the fence, not the ground!'},
        {w:'leo',t:'The fence walks the edge. The ground fills the middle.',wonder:'Which one did ten times seven give us: the fence, or the ground inside?'},
        {w:'leo',t:'And the pen bends around the well, so two sides are missing from your note. Let\'s fix it together.'}],
      end:{task:'Find Bernardo\'s mistake, then find the real fence around the L-pen.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to the note ↓'}}},

    /* Show What You Know, at the end: the pen is built; it closes area and perimeter for Unit 11 */
    wrap:{title:'The Pen Is Built', sub:'Same fence, and a corner for the well', play:'Back to the courtyard',
      alt:'Leonardo and Bernardo beside the finished L-shaped hound pen in the courtyard, the fence bending neatly around the old well in the corner, in the evening light.',
      people:['leo','bern'],
      objects:[{id:'plot',kind:'plot',x:104,y:120,w:68,h:12,name:'the hounds\' pen'}],
      script:[
        {w:'bern',t:'Done! The fence bends right around the well, and it closed up at the end.'},
        {w:'leo',t:'And it used the same fence as a full rectangle pen. The corner we cut for the well cost us nothing.'},
        {w:'bern',t:'How can less ground need the same fence?'},
        {card:'<b class="h">The two pens</b><span class="hand">Bent pen: 32 ft of fence, 52 sq ft inside.<br>Full rectangle pen: 32 ft of fence, 60 sq ft inside.</span>'},
        {w:'leo',t:'The sides we moved in along the top, we moved down along the side. The walk around is just as long.'},
        {w:'leo',t:'You have measured ground and edge all through this garden now. That is area, and that is perimeter. Ben fatto.'}],
      end:{lead:'📜 Unit 11 done',task:'You have found area and perimeter of rectangles, squares, and shapes that bend. Next you put them together in the Unit 11 practice.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  /* the guide on the lift: a tip for the part of the page you are on, and a question to ask him. Hints, never answers. */
  guide:{who:'leo',name:'Leonardo',role:'Painter and inventor',ride:'lift',
    hello:'Buongiorno! That means good morning. I am up here if you need me.',
    top:'Buongiorno!',bottom:'Ben fatto! Well done!',
    /* one keepsake per lesson (11.01 Mona Lisa, 11.02 flying machine, 11.03 notebook, 11.04 clay horse) */
    decor:[{at:0.45,kind:'lyre',say:'My silver lyre, shaped like a horse\'s head. I played it for the Duke the day I came to Milan.'}],
    tabs:{
      warmup:{say:'Warm up your brain first. Count carefully today: some sides carry no number.',
        ask:[{q:'Why are there take-aways in the facts?',a:'To find a side with no number, you take the cut away from the whole side. That is a subtraction.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Ask yourself each time: around the edge, or inside?',
        ask:[{q:'How do I know which units to use?',a:'Walking the edge is perimeter, in plain units. Covering the inside is area, in square units.'}]}},
    spots:[
      {sel:'.fluency-box',say:'The sevens, and some take-aways. You will use the take-aways to find a missing side.',
        ask:[{q:'Why take-aways?',a:'A cut corner makes a side shorter. You subtract the cut from the whole side to find it.'}]},
      {sel:'#mk-mental',say:'Make tens as you add. A pen can have five or six sides to add up.',
        ask:[{q:'Why make tens?',a:'Grouping the sides into tens keeps a long sum easy. 4 and 6 make a ten.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s pen jobs. Each one bends around something.',
        ask:[{q:'Do I have to do the jobs in order?',a:'Yes, please. Each job gets you ready for the next one.'}]},
      {sel:'#mk-think',say:'Find the two missing sides first, then walk every side.',
        ask:[{q:'How do I find a missing side?',a:'Look at the whole side, then take the cut away. 10 take away 4 is the top.'},
             {q:'Can I walk the sides myself?',a:'Yes! Tap each side on the picture to walk it. Find the "?" sides first.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways to find the fence. Which is like yours?',
        ask:[{q:'Which way is the right way?',a:'All of them work. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Your turn. One step at a time.',
        ask:[{q:'Where do I start?',a:'Find the two sides with no number first. Then add all six.'}]},
      {sel:'#mk-key',say:'These are my measuring rules for a shape that bends.',
        ask:[{q:'Why does sliding the sides out keep the fence the same?',a:'A side you move in along the top, you move down along the side. The walk around does not get shorter.'}]},
      {sel:'#mk-worked',say:'Read this one slowly. It is solved two ways.',
        ask:[{q:'Why are there two ways?',a:'To show they agree. Add every side, or slide the sides out to the rectangle around it.'}]},
      {sel:'#mk-walk',say:'Walk every side once. Then slide them out to a rectangle.',
        ask:[{q:'What does the slide show?',a:'That the bent pen and the rectangle around it use the same fence.'}]},
      {sel:'#mk-shapes',say:'A T and a staircase. Count every side, and do not miss the little ones.',
        ask:[{q:'How many sides does a T have?',a:'Eight. Two of them are the shoulders of the top bar, where numbers are missing.'}]},
      {sel:'#mk-mix',say:'One pen, two questions: around it, and inside it.',
        ask:[{q:'What is the difference again?',a:'Around the edge is perimeter, in plain units. Covering the inside is area, in square units.'}]},
      {sel:'#mk-fix',say:'Bernardo made a mistake. Can you find it?',
        ask:[{q:'What did he do wrong?',a:'He multiplied the two sides. That is the ground inside, not the fence around the edge.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'Find each missing side, then add every side. Or slide the sides out to the rectangle around it.'}]},
      {sel:'#mk-prove',say:'Prove it! Does a bent pen really save fence?',
        ask:[{q:'What makes a good proof?',a:'Show both: the bent pen and the full rectangle. If the fence is the same, you have proved it.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function PW(m,cfg){return OAOKit.perimeterWalker(m,cfg);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function head(m,text){var h=document.createElement('h5');h.className='cw-round';h.innerHTML=text;m.appendChild(h);return h;}
var FT={s:'ft',one:'foot',many:'feet'},M={s:'m',one:'meter',many:'meters'},CM={s:'cm',one:'centimeter',many:'centimeters'};
function ask1(el,q,answer,mistakes,unit,onok,hint,keep){
  var f=document.createElement('form');f.className='ag-ask';
  f.innerHTML='<label>'+q+' <input type="text" inputmode="numeric" autocomplete="off" aria-label="'+q.replace(/<[^>]+>/g,'')+'"> <span class="ag-u">'+(unit||'')+'</span></label> <button class="ok-btn" type="submit">Check</button><span class="ag-fb" aria-live="polite"></span>';
  var msg=document.createElement('div');msg.className='ok-msg';el.appendChild(f);el.appendChild(msg);var inp=f.querySelector('input');
  var solved=false;function okNow(){f.classList.add('ok');inp.disabled=true;f.querySelector('.ag-fb').textContent='✓';msg.className='ok-msg';msg.textContent='';}
  if(keep&&keep.get()!=null&&+keep.get()===answer){inp.value=keep.get();solved=true;okNow();}
  f.onsubmit=function(e){e.preventDefault();if(solved)return;if(keep)keep.set(inp.value);var v=+String(inp.value).replace(/[,\s]/g,'');if(!inp.value.trim()){msg.className='ok-msg hint';msg.textContent='Type a number.';return;}
    if(v===answer){solved=true;okNow();onok&&onok();return;}
    var m=(mistakes||[]).filter(function(x){return x.v===v;})[0];f.querySelector('.ag-fb').textContent='✗';msg.className='ok-msg hint';msg.textContent=m?m.text:(hint||'Not yet. Look at the picture again.');};
  return f;}
function store(key){var st=OAOKit._ls(key,{})||{};return {st:st,save:function(){OAOKit._lsSet(key,st);},keep:function(k){return {get:function(){return st[k];},set:function(v){st[k]=v;OAOKit._lsSet(key,st);}};}};}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}
function asks(m,key,list,onAll){
  var S=store(key),n=0,el=sub(m,'cw-asks');
  list.forEach(function(q,i){
    ask1(el,q.q,q.a,q.m,q.u,function(){n++;if(n>=list.length){S.st.done=true;S.save();if(onAll)onAll();}},q.hint,S.keep('b'+i));
    if(S.keep('b'+i).get()!=null&&+S.keep('b'+i).get()===q.a)n++;});
  if(n>=list.length){S.st.done=true;S.save();if(onAll)onAll();}
  return el;}

/* ── small figure helpers: composite shapes to scale, labelled sides, "?" on a missing side ── */
var NAVY='#0E1C42',GRASS='#EAF6EC',WELL='#5B7BA6',MISS='#9E4552',Z=16;
function T(px,py,s,col,size){return '<text x="'+px+'" y="'+py+'" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="'+(size||12)+'" fill="'+(col||NAVY)+'">'+s+'</text>';}
function svgWrap(w,h,alt,inner){return '<svg viewBox="0 0 '+w+' '+h+'" class="mk-svg" role="img" aria-label="'+alt+'">'+inner+'</svg>';}
/* an L: bounding bw x bh, a corner notch nw x nh in the TOP-RIGHT (the well). o.hideTop / o.hideRight show "?" */
function lsvg(bw,bh,nw,nh,o){o=o||{};var u=o.u||'ft',PAD=28,W=PAD*2+bw*Z,H=PAD*2+bh*Z,topP=bw-nw,rightP=bh-nh;
  var X=function(v){return PAD+v*Z;},Y=function(v){return PAD+v*Z;};
  var pts=[[0,0],[topP,0],[topP,nh],[bw,nh],[bw,bh],[0,bh]];
  var d='M'+pts.map(function(p){return X(p[0])+' '+Y(p[1]);}).join(' L')+' Z',g='<path d="'+d+'" fill="'+GRASS+'" stroke="'+NAVY+'" stroke-width="3"/>';
  g+=T(X(topP/2),Y(0)-10,o.hideTop?'?':topP+' '+u,o.hideTop?MISS:NAVY);
  g+=T(X(topP+nw/2),Y(0)-10,nw+' '+u,WELL);
  g+=T(X(0)-12,Y(bh/2)+4,bh+' '+u);
  g+=T(X(bw/2),Y(bh)+18,bw+' '+u);
  g+=T(X(bw)+14,Y(nh/2)+4,nh+' '+u,WELL);
  g+=T(X(bw)+14,Y(nh+rightP/2)+4,o.hideRight?'?':rightP+' '+u,o.hideRight?MISS:NAVY);
  if(o.well)g+='<circle cx="'+X(topP+nw/2)+'" cy="'+Y(nh/2)+'" r="'+(Math.min(nw,nh)*Z/2-3)+'" fill="#DCE7F3" stroke="'+WELL+'" stroke-width="1.5"/>';
  return svgWrap(W,H,o.alt||('An L shape '+bw+' by '+bh+' with a '+nw+' by '+nh+' corner cut out'),g);}
/* a plain rectangle, labelled */
function rsvg(w,h,o){o=o||{};var u=o.u||'ft',PAD=28,W=PAD*2+w*Z,H=PAD*2+h*Z,X=function(v){return PAD+v*Z;},Y=function(v){return PAD+v*Z;};
  var g='<rect x="'+X(0)+'" y="'+Y(0)+'" width="'+w*Z+'" height="'+h*Z+'" fill="'+(o.fill||GRASS)+'" stroke="'+NAVY+'" stroke-width="3"/>';
  g+=T(X(w/2),Y(0)-10,w+' '+u);g+=T(X(w/2),Y(h)+18,w+' '+u);g+=T(X(0)-12,Y(h/2)+4,h+' '+u);g+=T(X(w)+14,Y(h/2)+4,h+' '+u);
  return svgWrap(W,H,o.alt||('A rectangle '+w+' by '+h),g);}
/* a T: top bar bw x bh, stem sw x sh centred below. o.hideShoulder shows "?" on the two shoulder pieces */
function tsvg(bw,bh,sw,sh,o){o=o||{};var u=o.u||'ft',PAD=28,W=PAD*2+bw*Z,H=PAD*2+(bh+sh)*Z,sh0=(bw-sw)/2;
  var X=function(v){return PAD+v*Z;},Y=function(v){return PAD+v*Z;};
  var pts=[[0,0],[bw,0],[bw,bh],[sh0+sw,bh],[sh0+sw,bh+sh],[sh0,bh+sh],[sh0,bh],[0,bh]];
  var d='M'+pts.map(function(p){return X(p[0])+' '+Y(p[1]);}).join(' L')+' Z',g='<path d="'+d+'" fill="'+GRASS+'" stroke="'+NAVY+'" stroke-width="3"/>';
  g+=T(X(bw/2),Y(0)-10,bw+' '+u);
  g+=T(X(0)-12,Y(bh/2)+4,bh+' '+u);g+=T(X(bw)+14,Y(bh/2)+4,bh+' '+u);
  g+=T(X(sh0/2),Y(bh)+14,o.hideShoulder?'?':sh0+' '+u,o.hideShoulder?MISS:NAVY);
  g+=T(X(sh0+sw+sh0/2),Y(bh)+14,o.hideShoulder?'?':sh0+' '+u,o.hideShoulder?MISS:NAVY);
  g+=T(X(sh0)-12,Y(bh+sh/2)+4,sh+' '+u);g+=T(X(sh0+sw)+12,Y(bh+sh/2)+4,sh+' '+u);
  g+=T(X(bw/2),Y(bh+sh)+18,sw+' '+u);
  return svgWrap(W,H,o.alt||('A T shape, a bar '+bw+' by '+bh+' with a stem '+sw+' by '+sh),g);}
/* a staircase of n steps, each step w x h, falling from top-left; sits in an (n*w) x (n*h) square */
function stairsvg(n,sw,sh,o){o=o||{};var u=o.u||'ft',PAD=28,TW=n*sw,TH=n*sh,W=PAD*2+TW*Z,H=PAD*2+TH*Z;
  var X=function(v){return PAD+v*Z;},Y=function(v){return PAD+v*Z;},pts=[[0,0],[sw,0]];
  for(var i=1;i<n;i++){pts.push([i*sw,i*sh]);pts.push([(i+1)*sw,i*sh]);}
  pts.push([TW,TH]);pts.push([0,TH]);
  var d='M'+pts.map(function(p){return X(p[0])+' '+Y(p[1]);}).join(' L')+' Z',g='<path d="'+d+'" fill="'+GRASS+'" stroke="'+NAVY+'" stroke-width="3"/>';
  g+=T(X(TW/2),Y(TH)+18,TW+' '+u);g+=T(X(0)-12,Y(TH/2)+4,TH+' '+u);
  for(var k=0;k<n;k++){g+=T(X(k*sw+sw/2),Y(k*sh)-6,sw+'',WELL,11);g+=T(X((k+1)*sw)+10,Y(k*sh+sh/2)+4,sh+'',WELL,11);}
  return svgWrap(W,H,o.alt||('A staircase of '+n+' steps, each '+sw+' by '+sh),g);}

/* Warm-Up · Mental Math: add a string of sides by making tens (a known idea; the move a long perimeter needs) */
function modelMental(m){
  OAOKit.mentalMath(m,{key:'g4-4-11-05-mm',name:'Make tens as you add',
    how:'To add a string of side lengths, look for two that make ten. Add those first, then put the tens together.',
    example:{q:'4 + 6 + 3 + 7',steps:['4 and 6 make 10.','3 and 7 make 10.','10 + 10 = 20.']},
    problems:[{q:'9 + 6 + 1 + 4',a:20,hint:'9 and 1 make 10. 6 and 4 make 10. Then 10 + 10.'},
              {q:'8 + 5 + 2 + 5',a:20,hint:'8 and 2 make 10. 5 and 5 make 10. Then 10 + 10.'},
              {q:'7 + 6 + 3 + 4',a:20,hint:'7 and 3 make 10. 6 and 4 make 10. Then 10 + 10.'}]});
}
/* Warm-Up · Think: the hounds' pen, 10 ft by 6 ft, a 4 by 2 corner for the well. Walk every side (M1). */
function modelThink(m){
  PW(m,{key:'g4-4-11-05-think',unit:FT,mode:'walk',bw:10,bh:6,notch:{w:4,h:2},name:'pen',wellName:'well',cell:26,
    todo:'<b>The hounds\' pen.</b> It is 10 ft along the bottom and 6 ft up the side, with a 4 ft by 2 ft corner cut out for the well. Find the two missing sides, then tap each side to walk it.',
    onDone:function(){setJob('j1',m);}});
  if(done('g4-4-11-05-think'))setJob('j1',m);
  /* the payoff, only after the Think is solved: the bent pen uses the SAME fence as a full rectangle pen */
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={more:'Before you worked it out, you thought the bent pen would need MORE fence.',
            same:'Before you worked it out, you thought it would need the SAME fence. You were right!',
            less:'Before you worked it out, you thought the bent pen would need LESS fence.',
            unsure:'Before you worked it out, you weren\'t sure.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 The same 32 feet of fence, two pens</div>'
    +'<div class="cw-two"><div>'+lsvg(10,6,4,2,{well:true,alt:'The bent pen, 10 by 6 with a 4 by 2 corner for the well'})+'<p><b>Bent pen:</b> the fence is 10 + 6 + 6 + 2 + 4 + 4 = <b>32 ft</b>. The ground inside is <b>52 square feet</b>.</p></div>'
    +'<div>'+rsvg(10,6,{fill:'#FFF1BF',alt:'A full rectangle pen, 10 by 6'})+'<p><b>Full rectangle pen:</b> the fence is 10 + 6 + 10 + 6 = <b>32 ft</b>. The ground inside is <b>60 square feet</b>.</p></div></div>'
    +'<p class="cw-same-q"><b>Think:</b> The fence is exactly the same. What changed? What stayed the same?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-11-05-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Leonardo:</b> '+PRED[pr.id]+' Both pens use 32 feet of fence. The bent one just holds a little less ground. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'leo',true);}
  (function wait(){if(done('g4-4-11-05-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn (the tool's own gates): a pen 8 ft by 5 ft, a 2 by 2 corner for a tree */
function modelGuided(m){
  PW(m,{key:'g4-4-11-05-guided',unit:FT,mode:'walk',bw:8,bh:5,notch:{w:2,h:2},name:'tree pen',wellName:'tree',cell:26,
    todo:'<b>Step 1.</b> Find the missing top side. <b>Step 2.</b> Find the missing side by the tree. <b>Step 3.</b> Tap every side to walk it, then add all six.',
    doneText:'The fence is 26 feet all the way around. 8 + 5 + 6 + 2 + 2 + 3 = 26.'});
}
/* Lesson · Job 2: walk every side (M1), then slide the cut sides out to the bounding rectangle (M2). IP 1 and IP 2. */
function modelWalk(m){
  var a=sub(m),b=sub(m);
  head(a,'Round 1 · Walk every side');
  head(b,'Round 2 · Slide the sides out');
  var ga=sub(a),gb=sub(b);
  b.hidden=!done('g4-4-11-05-walk-a');var made=false;
  function both(){if(done('g4-4-11-05-walk-a')&&done('g4-4-11-05-walk-b'))setJob('j2',m);}
  function mkB(){if(made)return;made=true;b.hidden=false;
    PW(gb,{key:'g4-4-11-05-walk-b',unit:FT,mode:'slide',bw:11,bh:6,notch:{w:3,h:2},name:'pen',wellName:'well',cell:24,
      todo:'The same pen. Drag the two cut sides out to the corner, then find the fence around the whole rectangle.',
      onDone:both});}
  PW(ga,{key:'g4-4-11-05-walk-a',unit:FT,mode:'walk',bw:11,bh:6,notch:{w:3,h:2},name:'pen',wellName:'well',cell:24,
    todo:'A pen 11 ft by 6 ft, a 3 by 2 corner for the well. Find the two missing sides, tap every side to walk it, then add all six.',
    onDone:function(){mkB();both();}});
  if(done('g4-4-11-05-walk-a'))mkB();
  both();
}
/* Lesson · Job 3: a T (8 sides) and a staircase (count the sides). IP 3 and IP 4. On paper, with a picture. */
function modelShapes(m){
  var a=sub(m),b=sub(m);
  head(a,'Round 1 · A T-shaped kennel roof');
  a.insertAdjacentHTML('beforeend','<p class="cw-round-note">The top bar is <b>8 ft</b> wide and <b>2 ft</b> tall. The stem hangs down the middle, <b>2 ft</b> wide and <b>3 ft</b> tall.</p>'+tsvg(8,2,2,3,{hideShoulder:true}));
  var gb=sub(b);b.hidden=!done('g4-4-11-05-shapes-a');var made=false;
  function both(){if(done('g4-4-11-05-shapes-a')&&done('g4-4-11-05-shapes-b'))setJob('j3',m);}
  function mkB(){if(made)return;made=true;b.hidden=false;
    head(gb,'Round 2 · A staircase of 2 steps');
    gb.insertAdjacentHTML('beforeend','<p class="cw-round-note">A ramp of <b>2 equal steps</b>, each step <b>2 ft</b> wide and <b>2 ft</b> tall. It fits in a 4 ft by 4 ft square.</p>'+stairsvg(2,2,2));
    asks(gb,'g4-4-11-05-shapes-b',[
      {q:'How many sides does the staircase have?',a:6,u:'sides',m:[{v:4,text:'Count every turn. Each step makes two more sides.'}],hint:'Walk it: bottom, up, in, up, in, down. Count each straight piece.'},
      {q:'Add all the sides. The edge all the way around =',a:16,u:'ft',m:[{v:8,text:'That is only the two long sides. Add the little step sides too.'}],hint:'The step tops add up to 4 (the width), and the step sides add up to 4 (the height). Plus the bottom 4 and the tall side 4.'},
      {q:'The 4 by 4 square around it: 4 + 4 doubled =',a:16,u:'ft',m:[{v:16,text:''}],hint:'4 + 4 = 8, doubled is 16. Notice it matches the staircase!'}],both);}
  asks(a,'g4-4-11-05-shapes-a',[
    {q:'Each missing shoulder of the bar: (8 − 2) ÷ 2 =',a:3,u:'ft',m:[{v:6,text:'That is 8 − 2, what BOTH shoulders share. Split it in two.'}],hint:'Take the stem width from the bar width, then share between the two shoulders.'},
    {q:'Add all 8 sides. The edge all the way around =',a:26,u:'ft',m:[{v:16,text:'16 is 8 × 2, the ground in the top bar. The edge is the distance around.'},{v:22,text:'You missed two sides. A T has 8: two shoulders, the stem\'s three sides, and the bar\'s top and two ends.'}],hint:'8 + 2 + 3 + 3 + 2 + 3 + 3 + 2.'}],mkB);
  if(done('g4-4-11-05-shapes-a'))mkB();
  both();
}
/* Lesson · Job 4: around it and inside it (IP 5: perimeter AND area, then a ribbon) */
function modelMix(m){
  m.insertAdjacentHTML('beforeend','<p class="cw-round-note">An L-shaped pen, <b>9 ft</b> by <b>4 ft</b>, with a <b>3 ft by 2 ft</b> corner cut for the well.</p>'+lsvg(9,4,3,2,{well:true}));
  asks(m,'g4-4-11-05-mix',[
    {q:'The ground inside the pen: 9 × 4 − 3 × 2 =',a:30,u:'sq ft',m:[{v:36,text:'That is the whole 9 × 4. The well corner is cut out, so take the 3 × 2 away.'},{v:26,text:'26 is the fence around the edge. The ground inside is length × width, minus the cut.'}],hint:'9 × 4 = 36, then take the 3 × 2 = 6 corner away.'},
    {q:'The fence around the pen (add all six sides) =',a:26,u:'ft',m:[{v:30,text:'30 is the ground inside, in square feet. The fence is the distance around the edge.'}],hint:'9 + 4 + 6 + 2 + 3 + 2. The missing top is 9 − 3 = 6, the missing side is 4 − 2 = 2.'},
    {q:'A ribbon along the whole edge needs how many feet?',a:26,u:'ft',m:[{v:30,text:'The ribbon follows the edge, like the fence. That is the perimeter, not the ground.'}],hint:'The ribbon goes all the way around the edge. Same as the fence.'}],
    function(){setJob('j4',m);});
}
/* Lesson · Job 5: Bernardo used length × width for the fence (IP 6). Find the mistake, then the real fence. */
function modelFix(m){
  m.insertAdjacentHTML('beforeend','<p class="cw-round-note">Bernardo\'s L-pen is <b>10 ft</b> by <b>7 ft</b>, with a <b>3 ft by 2 ft</b> corner cut for the well. His note says the fence is <b>10 × 7 = 70 ft</b>.</p>'+lsvg(10,7,3,2,{well:true,hideTop:true,hideRight:true}));
  asks(m,'g4-4-11-05-fix',[
    {q:'The missing top side: 10 − 3 =',a:7,u:'ft',m:[{v:13,text:'The corner is cut OUT, so the top is shorter. Subtract: 10 − 3.'}],hint:'Take the cut away from the whole top.'},
    {q:'The missing side by the well: 7 − 2 =',a:5,u:'ft',m:[{v:9,text:'The corner is cut OUT, so that side is shorter. Subtract: 7 − 2.'}],hint:'Take the cut away from the whole side.'},
    {q:'The real fence, all six sides =',a:34,u:'ft',m:[{v:70,text:'70 is 10 × 7, the ground inside a full rectangle, in square feet. That is Bernardo\'s mistake. The fence adds the six sides.'},{v:64,text:'64 is the ground inside the bent pen. The fence is the distance around the edge.'}],hint:'10 + 7 + 7 + 2 + 3 + 5.'}],
    function(){setJob('j5',m);});
}
/* Show What You Know · the optional bonus: a corner cut keeps the fence; a bite from the middle of a side adds two sides */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): corner or middle?</div>'
    +'<p>Two pens start from the same <b>8 ft by 6 ft</b> rectangle. Pen A has a <b>2 by 2</b> corner cut out for a post. Pen B has a <b>2 by 2</b> bite taken out of the <b>middle of the top</b>, for a gate. '
    +'<b>Which one needs more fence?</b></p>'
    +'<div class="cw-two"><div>'+lsvg(8,6,2,2,{alt:'Pen A, 8 by 6 with a 2 by 2 corner cut'})+'<p class="cw-cap">Pen A: a corner cut</p></div>'
    +'<div><svg viewBox="0 0 184 160" class="mk-svg" role="img" aria-label="Pen B, 8 by 6 with a 2 by 2 bite out of the middle of the top"><path d="M28 28 L92 28 L92 60 L124 60 L124 28 L156 28 L156 124 L28 124 Z" fill="#EAF6EC" stroke="#0E1C42" stroke-width="3"/><text x="92" y="18" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="12" fill="#0E1C42">8 ft</text><text x="92" y="142" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="12" fill="#0E1C42">8 ft</text><text x="16" y="80" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="12" fill="#0E1C42">6 ft</text></svg><p class="cw-cap">Pen B: a middle bite</p></div></div>';
  var g=sub(wrap);
  asks(g,'g4-4-11-05-bonus',[
    {q:'Pen A, the corner cut. The fence =',a:28,u:'ft',m:[{v:24,text:'Do not drop the two little cut sides. They still count. The corner cut fence equals the full 8 by 6.'}],hint:'A corner cut slides out to the full 8 by 6: 8 + 6 doubled.'},
    {q:'Pen B, the middle bite. The fence =',a:32,u:'ft',m:[{v:28,text:'A bite from the middle of a side adds TWO new side walls. Count them: start from 28 and add the two 2-ft walls.'}],hint:'Start from 28 (the full rectangle). The middle bite adds the two side walls of the slot: + 2 + 2.'},
    {q:'How many more feet of fence does Pen B need than Pen A?',a:4,u:'ft',m:[{v:0,text:'They are not the same. A middle bite adds fence; a corner cut does not.'}],hint:'32 − 28.'}]);
}
/* Show What You Know · Prove It: does a bent pen save fence? */
function modelProve(m){
  m.insertAdjacentHTML('beforeend','<p class="cw-round-note">Leonardo stakes a pen <b>9 ft by 6 ft</b> with a <b>3 ft by 3 ft</b> corner cut for the well, next to a full rectangle pen <b>9 ft by 6 ft</b>.</p>'+lsvg(9,6,3,3,{well:true}));
  asks(m,'g4-4-11-05-prove',[
    {q:'The bent pen\'s fence (all six sides) =',a:30,u:'ft',m:[{v:45,text:'45 is the ground inside. The fence is the distance around the edge.'}],hint:'9 + 6 + 6 + 3 + 3 + 3. The missing sides are 9 − 3 = 6 and 6 − 3 = 3.'},
    {q:'The full rectangle pen, 9 by 6: its fence =',a:30,u:'ft',m:[{v:54,text:'54 is 9 × 6, the ground inside. The fence is 9 + 6 doubled.'}],hint:'9 + 6 = 15, doubled is 30.'},
    {q:'The bent pen\'s ground: 9 × 6 − 3 × 3 =',a:45,u:'sq ft',m:[{v:54,text:'Take the 3 × 3 = 9 corner away from 9 × 6 = 54.'}],hint:'54 take away the 3 × 3 = 9 corner.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.11.05', key:'g4-4-11-05', title:'Perimeter, Part 2', unit:11, level:'The Hounds\' Pen', standard:'MA.4.GR.2.1', boss:null,
  problem:{title:'Walk Every Side, Even the Missing Ones',text:'Each job has a pen, a roof or a rug that bends around a corner. Leonardo finds the missing sides, then walks every side once. Each job below uses today\'s math.',jobWord:'Pen job',jobsTitle:'Pen jobs'},
  jobs:[
    {id:'j1',t:'Find the fence around the hounds\' pen',w:'Warm-Up · The Old Well',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Walk every side, then slide the sides out',w:'Lesson · Walk and Slide',go:'#mk-walk',tab:'learn',coins:0},
    {id:'j3',t:'A T-shaped roof and a staircase',w:'Lesson · A T and a Staircase',go:'#mk-shapes',tab:'learn',coins:0},
    {id:'j4',t:'Find what goes around a pen and what it holds',w:'Lesson · Around It and Inside It',go:'#mk-mix',tab:'learn',coins:0},
    {id:'j5',t:'Fix Bernardo\'s note',w:'Lesson · Bernardo\'s Note',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .cw-same36',i:0,rungs:['Find the two missing sides first: take the cut away from each whole side.',
      'The top is 10 − 4 = 6. The side by the well is 6 − 2 = 4. Now add all six sides.',
      'Here are different numbers: a pen 8 by 5 with a 2 by 2 corner. The sides are 8, 5, 6, 2, 2, 3, and add to 26.']},
    {sel:'#mk-guided .ok-do',rungs:['The whole top is 8, and 2 is cut for the tree. 8 − 2 is the top.',
      'The whole side is 5, and 2 is cut. 5 − 2 is the side by the tree. Now add all six.',
      'Here are different numbers: a 7 by 4 pen with a 2 by 2 corner. Sides 7, 4, 5, 2, 2, 2, add to 22.']},
    {sel:'#mk-walk .cw-round',i:0,inside:false,rungs:['Walk the bottom and the left first, then the two cut sides and the two missing ones.',
      'When you slide the cut sides out, the shape becomes a full rectangle, but the fence does not move.',
      'Here are different numbers: a 9 by 5 pen with a 3 by 2 corner. Every way, the fence is 9 + 5 doubled = 28.']},
    {sel:'#mk-shapes .cw-round-note',i:0,inside:false,rungs:['A T has 8 sides. The two shoulders of the bar have no number: subtract to find them.',
      'Each shoulder is (bar − stem) ÷ 2. Then add all 8 sides.',
      'Here are different numbers: a T with a 6-wide bar and a 2-wide stem has shoulders of (6 − 2) ÷ 2 = 2.']},
    {sel:'#mk-mix .cw-round-note',i:0,inside:false,rungs:['Two questions: one about the edge, one about the ground inside.',
      'Inside: the whole 9 × 4, take the 3 × 2 corner away. Edge: add all six sides.',
      'Here are different numbers: a 7 by 4 L with a 2 by 2 corner holds 24 square feet and has 22 feet of fence.']},
    {sel:'#mk-fix .cw-round-note',i:0,inside:false,rungs:['Bernardo multiplied the two sides. That gives square feet, not fence.',
      'The fence adds the six sides of the bent pen. Find the two missing sides first.',
      'Here are different numbers: a 9 by 5 L with a 2 by 2 corner has a fence of 9 + 5 doubled = 28, not 45.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['Find the two missing sides: take the cut away from each whole side.',
      'Then add all six sides. The bounding rectangle\'s fence is the same.',
      'Here are different numbers: a 7 by 4 L with a 2 by 2 corner. Sides 7, 4, 5, 2, 2, 2, add to 22.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['Two questions: around the edge, and the ground inside.',
      'Inside: the whole rectangle, take the corner away. Edge: add every side.',
      'Here are different numbers: a 6 by 4 L with a 2 by 2 corner holds 20 square feet and has 20 feet of fence.']},
    {sel:'#tab-assignment .q-block',i:2,inside:true,rungs:['A T has 8 sides. Find the two missing shoulders first.',
      'Each shoulder is (bar − stem) ÷ 2. Then add all 8 sides.',
      'Here are different numbers: a T with a 6-wide bar, 2-wide stem has shoulders of 2, and its edge is 20.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','well','corner','cut','bend','bends','pen','fence','10','6','4','2','side','sides','missing','no number','?']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','does','more','less','same']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['atlas','felix','hazel','cora','subtract','take away','missing','add','slide','slid','rectangle','bounding','walk','walked','sides']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['multiplied','times','×','area','ground','inside','square','70','should','wrong','not the fence']},
                                 {label:'the fix',words:['add','sides','six','perimeter','edge','around','34','missing']}]},
    'journal-big':{min:12,chips:[{label:'find the missing sides',words:['missing','subtract','take away','cut','whole side','minus','−','no number']},
                                 {label:'add every side / slide out',words:['add','every side','all six','perimeter','slide','slid','bounding','rectangle','around','edge']},
                                 {label:'an example of your own',words:['ft','in','cm','m','foot','feet','=','+']}]},
    'journal-prove':{min:12,chips:[{label:'the bent pen',words:['30','bent','45','9','6','3']},
                                   {label:'the rectangle pen',words:['30','rectangle','full','54','9','6']},
                                   {label:'what it shows',words:['same fence','same perimeter','less ground','different','area','not less','not the same','wrong','bigger','smaller']}]}},
  bigIdea:'The perimeter of a shape that bends is the distance all the way around it. Some sides carry no number, so find each missing side first by taking the cut away from the whole side, then add every side once. You can also slide the cut sides out to the rectangle that boxes the shape: the ground inside changes, but the fence is the same. Perimeter is a length, so the answer is in plain units, never square units.',
  words:[{w:'perimeter',d:'the distance all the way around the edge of a shape'},
         {w:'bounding rectangle',d:'the smallest rectangle a shape fits inside. A shape that bends has corners cut out of its bounding rectangle'},
         {w:'missing side',d:'a side with no number on it. Find it by taking the cut away from the whole side'}],
  intendedWrong:['10 × 7 = 70','Fence: 70 ft'],
  models:{mental:bind(modelMental),think:bind(modelThink),guided:bind(modelGuided),walk:bind(modelWalk),shapes:bind(modelShapes),
          mix:bind(modelMix),fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/11-05/", "clips": {"587c53b0": "leo-587c53b0.mp3?v=63f9b8bc", "33a7d97f": "leo-33a7d97f.mp3?v=111b10ff", "8f34b715": "leo-8f34b715.mp3?v=8cb86bc6", "fa54d007": "leo-fa54d007.mp3?v=b1952f19", "551182b8": "leo-551182b8.mp3?v=fdb87507", "24cc3e3c": "leo-24cc3e3c.mp3?v=279a751d", "7fbc106d": "leo-7fbc106d.mp3?v=5cb5dd8e", "35729d83": "leo-35729d83.mp3?v=d5d8ac28", "cd94aea0": "leo-cd94aea0.mp3?v=d2b178f2", "c37b2949": "leo-c37b2949.mp3?v=05563fe3", "8a9e90e8": "leo-8a9e90e8.mp3?v=88699980", "2061877e": "leo-2061877e.mp3?v=3985a491", "296cfeaa": "leo-296cfeaa.mp3?v=584ae0d8", "411b2b14": "leo-411b2b14.mp3?v=215f106d", "eebe56c8": "leo-eebe56c8.mp3?v=dd1333a3", "859aaf77": "leo-859aaf77.mp3?v=c7e13252", "1c5db218": "bern-1c5db218.mp3?v=56c3e452", "6844d3e5": "bern-6844d3e5.mp3?v=2812b69c", "efd57018": "bern-efd57018.mp3?v=5db48118", "63be0554": "bern-63be0554.mp3?v=a1cafd4d", "c5417a65": "bern-c5417a65.mp3?v=2f57beb8", "9b3a0317": "bern-9b3a0317.mp3?v=b61489aa"}};

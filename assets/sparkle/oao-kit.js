/* ═══ OAO MATH KIT · Disc Mat + Bar Strip ═══
   Shared, lesson-agnostic. A lesson calls OAOKit.discMat(el, cfg) or OAOKit.barStrip(el, cfg) with its own numbers.
   Design rules (audit, Oct 2026): plain pieces, always to scale, labels on the model, one line of directions,
   live symbols beside the model, drag AND tap, fixed place-value colors (1,000 violet · 100 blue · 10 green · 1 orange). */
/* the journal's record of typed answers (Dec 2026 audit): an answered ask row is cleared from its tool once solved, so
   Gather My Answers never saw it. Every ask row now writes its question and answer to oao.asklog:<page>, keyed by the
   model it sits in ([data-mk-model]); cw-layer.js lists them under each job in the journal. */
function OAOKit_askLog(el,label,val,unit){try{var m=el&&el.closest&&el.closest('[data-mk-model]');if(!m)return;
  var k='oao.asklog:'+(location.pathname.split('/').pop()||''),L=JSON.parse(localStorage.getItem(k)||'{}'),n=m.getAttribute('data-mk-model'),
      t=String(label).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
  (L[n]=L[n]||{})[t]=String(val).trim()+(unit?' '+String(unit).replace(/<[^>]+>/g,'').trim():'');localStorage.setItem(k,JSON.stringify(L));}catch(e){}}
var OAOKit = (function(){
'use strict';
function fmt(n){return Number(n).toLocaleString('en-US');}
function $(s,r){return (r||document).querySelector(s);} function $$(s,r){return [].slice.call((r||document).querySelectorAll(s));}
function ls(k,d){if(!k)return d;try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}}
function lsSet(k,v){if(!k)return;try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
/* soft sounds (WebAudio, no files; respects the game's mute) */
function tone(f,d,type,v,w){try{if(localStorage.getItem('oao.pq.mute')==='true')return;}catch(e){}var a=window.__okAC||(window.__okAC=new (window.AudioContext||window.webkitAudioContext)());
  var o=a.createOscillator(),g=a.createGain();o.type=type||'triangle';o.frequency.value=f;var s=a.currentTime+(w||0);g.gain.setValueAtTime(v||0.05,s);g.gain.exponentialRampToValueAtTime(0.0001,s+d);o.connect(g);g.connect(a.destination);o.start(s);o.stop(s+d+0.02);}
var snd={click:function(){tone(520,0.06,'triangle',0.05);},merge:function(){tone(440,0.08,'triangle',0.05);tone(660,0.12,'triangle',0.05,0.08);},
  split:function(){for(var i=0;i<4;i++)tone(800-i*90,0.05,'triangle',0.04,i*0.04);},no:function(){tone(200,0.12,'square',0.03);},
  done:function(){[523,659,784,1047].forEach(function(f,i){tone(f,0.14,'triangle',0.05,i*0.08);});}};

/* ───────── drag + tap helper ───────── */
var DROP='.ok-col,.ok-zone,.ok-bar,.ok-tray,.ok-barrow,.ok-plat,.ok-pourrow';
function draggable(el,payload,onDrop,onTap){
  var sx,sy,ghost=null,moved=false,over=null,id=null;
  el.addEventListener('pointerdown',function(e){if(e.button>0)return;sx=e.clientX;sy=e.clientY;moved=false;id=e.pointerId;try{el.setPointerCapture(id);}catch(x){}e.preventDefault();});
  el.addEventListener('pointermove',function(e){if(id!==e.pointerId)return;
    if(!moved&&Math.hypot(e.clientX-sx,e.clientY-sy)>6){moved=true;ghost=el.cloneNode(true);ghost.classList.add('ok-ghost');ghost.classList.remove('lift');document.body.appendChild(ghost);el.classList.add('lift');}
    if(ghost){ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';var t=document.elementFromPoint(e.clientX,e.clientY);t=t&&t.closest(DROP);if(t!==over){if(over)over.classList.remove('over');over=t;if(over&&!over.classList.contains('ok-tray'))over.classList.add('over');}}});
  function end(e){if(id!==e.pointerId)return;id=null;if(over)over.classList.remove('over');
    if(ghost){ghost.remove();ghost=null;el.classList.remove('lift');var t=document.elementFromPoint(e.clientX,e.clientY);onDrop(t,payload(),e);}
    else if(!moved&&onTap&&e.type==='pointerup')onTap(payload());over=null;}
  el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);
  el.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&onTap){e.preventDefault();onTap(payload());}});
}
function fly(fromRect,toRect,el,delay){if(reduce||!fromRect||!toRect)return;var c=el.cloneNode(true);c.classList.add('ok-fly');c.style.left=fromRect.left+'px';c.style.top=fromRect.top+'px';c.style.width=fromRect.width+'px';c.style.height=fromRect.height+'px';c.style.margin='0';
  document.body.appendChild(c);setTimeout(function(){c.style.transform='translate('+(toRect.left-fromRect.left)+'px,'+(toRect.top-fromRect.top)+'px)';},20+(delay||0));setTimeout(function(){c.remove();},520+(delay||0));}

/* ═══════════ DISC MAT ═══════════
   cfg = { places:[1000,100,10,1], unit:'mL', headSub:{1000:'1,000 mL'}, start:{1000:0,…}, tray:true,
           zone:{kind:'convert'|'away', title, place, accept:[…], label:(p)=>'1 L', total:(z)=>html},
           steps:[{text, done:(st,api)=>bool}], sym:(st,api)=>html, key:'localStorage key', onDone, onChange }
   By hand (Dec 2026, Porter: no Trade / Break / Move buttons): a disc dragged to the next column up goes into that
   column's bundle ring, one at a time; at 10 they snap into 1 bigger disc (drag one out of the ring to take it back). A
   disc dragged to the next column down breaks into 10. Discs are dragged into the zone. An `adds` amount is a card
   (e.g. "Plank 2") the student drags onto the mat. Keyboard: Enter on a column's last disc puts it in the ring above
   (or breaks it when there is no column above); Delete moves it to the zone. */
var NAMES={1000:'Thousands',100:'Hundreds',10:'Tens',1:'Ones'};
function discMat(root,cfg){
  var P=cfg.places, key=cfg.key, saved=ls(key,null);
  /* optional wording for unit mats: names {p:['meter','meters']}, short {p:'m'}, discLabel(p) */
  function one(p){return cfg.names?cfg.names[p][0]:NAMES[p].toLowerCase().replace(/s$/,'');} function many(p){return cfg.names?cfg.names[p][1]:NAMES[p].toLowerCase();}
  function dl(p){return cfg.discLabel?cfg.discLabel(p):fmt(p);}
  var st=saved||{c:{},z:{},doneFired:false};P.forEach(function(p){if(st.c[p]==null)st.c[p]=(cfg.start&&cfg.start[p])||0;if(st.z[p]==null)st.z[p]=0;});
  st.ring=st.ring||{};P.forEach(function(p){st.ring[p]=Math.min(st.ring[p]||0,st.c[p]);});   /* discs of place p waiting in the ring of the column above; still counted in st.c[p] */
  var api={value:function(){return P.reduce(function(s,p){return s+p*st.c[p];},0);},zoneValue:function(){return P.reduce(function(s,p){return s+p*st.z[p];},0);},st:st,fmt:fmt};
  root.classList.add('ok-tool');
  root.innerHTML='<p class="ok-do" aria-live="polite"></p>'+(cfg.groups?'<div class="ok-groups" style="grid-template-columns:'+cfg.groups.map(function(g){return g.span+'fr';}).join(' ')+'">'+cfg.groups.map(function(g){return '<span>'+g.label+'</span>';}).join('')+'</div>':'')+'<div class="ok-matwrap"><div class="ok-mat" style="grid-template-columns:repeat('+P.length+',1fr)">'+
    P.map(function(p){return '<div class="ok-col" data-p="'+p+'"><div class="ok-head"><b><span class="ok-full">'+(cfg.names?cfg.names[p][1]:NAMES[p])+'</span><span class="ok-short">'+((cfg.short&&cfg.short[p])||{1000:'Th',100:'H',10:'T',1:'O'}[p])+'</span></b><span>'+((cfg.headSub&&cfg.headSub[p])||fmt(p)+(cfg.unit?' '+cfg.unit:''))+'</span></div><div class="ok-count">0</div><div class="ok-well" style="--per:'+(cfg.perRow||2)+'"></div><div class="ok-colbtns"></div></div>';}).join('')+
    '</div>'+(cfg.zone?'<div class="ok-zone '+(cfg.zone.kind==='away'?'away':'')+'"><h5>'+cfg.zone.title+'</h5><div class="ok-zwell"></div><div class="ok-ztot"></div></div>':'')+'</div>'+
    (cfg.tray?'<div class="ok-tray"><span class="lbl">Drag a disc onto the mat (or tap it):</span>'+P.map(function(p){return '<span class="ok-src"><span class="ok-disc'+(p>=1000?' small':'')+'" data-p="'+p+'" data-src="1" tabindex="0" role="button" aria-label="Add '+(cfg.names?'a '+one(p):'a '+fmt(p)+' disc')+'">'+dl(p)+'</span></span>';}).join('')+'</div>':'')+
    '<div class="ok-sym" aria-live="polite"></div><div class="ok-msg" aria-live="polite"></div><div class="ok-row">'+(cfg.adds?'<span class="ok-addcard" tabindex="0" role="button"></span>':'')+'<button class="ok-btn ok-reset" type="button">↺ Start over</button></div>';
  var msg=$('.ok-msg',root);
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.textContent=t||'';}
  function save(){lsSet(key,st);}
  function colOf(p){return $('.ok-col[data-p="'+p+'"]',root);}
  function bigger(p){return P.indexOf(p*10)>=0?p*10:null;} function smaller(p){return P.indexOf(p/10)>=0?p/10:null;}
  /* actions */
  function add(p){if(st.c[p]>=19){say('That column is full. Trade 10 of them for 1 bigger disc.','hint');snd.no();return;}st.c[p]++;snd.click();after({pop:[p]});}
  function remove(p){if(cfg.noRemove){say('Keep every disc on the mat for this one.','hint');snd.no();render();return;}st.c[p]--;st.ring[p]=Math.min(st.ring[p],st.c[p]);snd.click();after({});}
  function toRing(p){var b=bigger(p);if(!b)return;if(st.c[p]-st.ring[p]<=0){render();return;}st.ring[p]++;
    if(st.ring[p]>=10){st.ring[p]=0;return group(p);}
    snd.click();after({});say(st.ring[p]+' in the bundle ring. A bundle closes at 10 '+many(p)+'.','');}
  function fromRing(p){if(!st.ring[p])return;st.ring[p]--;snd.click();after({});say('');}
  function group(p){var b=bigger(p);if(!b){say('There\'s no bigger column on this mat.','hint');snd.no();render();return;}
    if(st.c[p]<10){say('You need 10 '+many(p)+' to make 1 '+one(b)+'. You have '+st.c[p]+'.','hint');snd.no();render();return;}
    var from=$$('.ok-well .ok-disc',colOf(p)).slice(-10).map(function(d){return d.getBoundingClientRect();}),tmpl=$('.ok-well .ok-disc',colOf(p));
    st.c[p]-=10;st.c[b]++;snd.merge();after({pop:[b],flyFrom:from,flyTo:b,tmpl:tmpl});say('10 '+many(p)+' → 1 '+one(b)+'. Same amount, fewer pieces.','good');}
  function brk(p){var s=smaller(p);if(!s){say('There\'s no smaller column on this mat.','hint');snd.no();render();return;}if(!st.c[p])return;
    if(st.c[s]+10>19){say('Trade some '+many(s)+' first. That column is too full.','hint');snd.no();return;}
    var src=$$('.ok-well .ok-disc',colOf(p)).slice(-1)[0];var r=src&&src.getBoundingClientRect();
    st.c[p]--;st.c[s]+=10;snd.split();after({popMany:[s,10],flyFrom:r?[r]:null,flyTo:s,tmpl:src});say('1 '+one(p)+' → 10 '+many(s)+'. Same amount, more pieces.','good');}
  function toZone(p){var z=cfg.zone;if(!z)return;if(st.c[p]-st.ring[p]<=0&&st.ring[p])st.ring[p]--;if(z.accept&&z.accept.indexOf(p)<0){say(z.wrong?z.wrong(p,api):'That disc doesn\'t go there.','hint');snd.no();render();return;}
    if(z.max&&api.zoneValue()+p>z.max){say(z.over?z.over(api):'That\'s too much.','hint');snd.no();render();return;}
    st.c[p]--;st.z[p]++;snd.click();after({});}
  function fromZone(p){st.z[p]--;st.c[p]++;snd.click();after({});}
  function dropDisc(target,pl){
    if(!target){if(pl.from==='col')remove(pl.p);render();return;}
    var col=target.closest('.ok-col'),zone=target.closest('.ok-zone'),tray=target.closest('.ok-tray');
    if(pl.from==='src'){if(col||target.closest('.ok-mat'))add(pl.p);return;}
    if(pl.from==='zone'){if(col||target.closest('.ok-mat')){fromZone(pl.p);}return;}
    if(pl.from==='ring'){if(col&&+col.dataset.p===pl.p*10){render();return;}return fromRing(pl.p);}
    if(zone){toZone(pl.p);return;}
    if(col){var q=+col.dataset.p;if(q===pl.p){render();return;}if(q===pl.p*10)return toRing(pl.p);if(q===pl.p/10)return brk(pl.p);
      say(q>pl.p?'Trade one column at a time: 10 of these make 1 in the next column.':'Break one column at a time: 1 of these makes 10 in the next column.','hint');snd.no();render();return;}
    if(tray||!target.closest('.ok-tool'))return remove(pl.p);
    render();
  }
  /* render */
  var last={};
  function after(anim){save();render(anim);if(cfg.onChange)cfg.onChange(api);}
  function render(anim){anim=anim||{};
    P.forEach(function(p){var col=colOf(p),w=$('.ok-well',col),n=st.c[p]-st.ring[p];
      w.innerHTML='';for(var i=0;i<n;i++){var d=document.createElement('span');d.className='ok-disc'+(p>=1000?' small':'');d.dataset.p=p;d.textContent=dl(p);d.tabIndex=-1;
        if(anim.pop&&anim.pop.indexOf(p)>=0&&i===n-1&&!anim.flyFrom)d.classList.add('ok-in');
        if(anim.popMany&&anim.popMany[0]===p&&i>=n-anim.popMany[1]){d.classList.add('ok-in');d.style.animationDelay=((i-(n-anim.popMany[1]))*35+(anim.flyFrom?380:0))+'ms';}
        if(anim.flyTo===p&&anim.pop&&i===n-1){d.style.visibility='hidden';(function(dd){setTimeout(function(){dd.style.visibility='';dd.classList.add('ok-in');},reduce?0:470);})(d);}
        if(i===n-1){d.tabIndex=0;d.setAttribute('role','button');d.setAttribute('aria-label',dl(p)+'. '+(bigger(p)?'Drag it to the '+many(bigger(p))+' column to put it in the bundle ring':'')+(smaller(p)?(bigger(p)?'; ':'')+'drag it to the '+many(smaller(p))+' column to break it into 10':'')+'. Enter does the same.');
          d.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();bigger(p)?toRing(p):brk(p);}else if((e.key==='Delete'||e.key==='Backspace')&&cfg.zone){e.preventDefault();toZone(p);}};}
        (function(dd){draggable(dd,function(){return {p:p,from:'col'};},dropDisc,null);})(d);w.appendChild(d);}
      $('.ok-count',col).textContent=st.c[p];col.classList.toggle('full',st.c[p]>=10&&!!bigger(p));
      var bb=$('.ok-colbtns',col);bb.innerHTML='';
      /* this column's bundle ring holds the discs of the column below, until there are 10 */
      var sm=smaller(p);if(sm){var rg=st.ring[sm];var ring=document.createElement('div');ring.className='ok-ring'+(rg?' on':'');
        ring.innerHTML='<span class="ok-ring-l">bundle ring · '+rg+' '+(rg===1?one(sm):many(sm))+'</span><span class="ok-ring-w"></span>';
        for(var j=0;j<rg;j++){var rd=document.createElement('span');rd.className='ok-disc'+(sm>=1000?' small':'');rd.dataset.p=sm;rd.textContent=dl(sm);
          (function(dd,pp){draggable(dd,function(){return {p:pp,from:'ring'};},dropDisc,null);})(rd,sm);$('.ok-ring-w',ring).appendChild(rd);}
        bb.appendChild(ring);}
    });
    if(anim.flyFrom&&anim.tmpl){var tw=$('.ok-well',colOf(anim.flyTo)),tl=$$('.ok-disc',tw);var tr=(tl[tl.length-1]||tw).getBoundingClientRect();anim.flyFrom.forEach(function(r,i){fly(r,tr,anim.tmpl,i*25);});}
    if(cfg.zone){var zw=$('.ok-zwell',root);zw.innerHTML='';P.forEach(function(p){for(var i=0;i<st.z[p];i++){var d=document.createElement('span');d.className='ok-disc'+(cfg.zone.kind==='convert'?' conv':'')+(p>=1000?' small':'');d.dataset.p=p;
        d.textContent=cfg.zone.label?cfg.zone.label(p):fmt(p);(function(dd){draggable(dd,function(){return {p:p,from:'zone'};},dropDisc,null);})(d);zw.appendChild(d);}});
      $('.ok-ztot',root).innerHTML=cfg.zone.total?cfg.zone.total(api):fmt(api.zoneValue());}
    $('.ok-sym',root).innerHTML=cfg.sym?cfg.sym(api):defaultSym();
    if(cfg.adds){var ab=$('.ok-addcard',root),na=cfg.adds[st.adds||0];ab.hidden=!na;if(na){ab.textContent=na.card||na.label.replace(/^\+\s*/,'');ab.setAttribute('aria-label',(na.card||na.label.replace(/^\+\s*/,''))+'. Drag it onto the mat, or press Enter.');}}
    // steps
    var steps=cfg.steps||[],i=0;while(i<steps.length&&steps[i].done(st,api))i++;
    var doEl=$('.ok-do',root);
    if(i<steps.length){doEl.innerHTML=(steps.length>1?'<span class="ok-step">Step '+(i+1)+' of '+steps.length+'</span>':'')+steps[i].text;}
    else{doEl.innerHTML='<span class="ok-step" style="background:#1E8C5A">Done</span>'+(cfg.doneText||'Nice work.');
      if(!st.doneFired){st.doneFired=true;save();snd.done();say(cfg.doneMsg||'',cfg.doneMsg?'good':'');if(cfg.onDone)cfg.onDone(api,root);}}
  }
  function defaultSym(){var v=api.value();var parts=P.filter(function(p){return st.c[p];}).map(function(p){var cls={1000:'k',100:'h',10:'t',1:'o'}[p];return '<span class="'+cls+'">'+fmt(st.c[p]*p)+'</span>';});
    return '<span class="big">'+fmt(v)+(cfg.unit?' '+cfg.unit:'')+'</span>'+(parts.length>1?'<span class="exp">= '+parts.join(' + ')+'</span>':'');}
  $$('.ok-tray .ok-disc',root).forEach(function(d){var p=+d.dataset.p;draggable(d,function(){return {p:p,from:'src'};},dropDisc,function(){add(p);});});
  $('.ok-reset',root).onclick=function(){P.forEach(function(p){st.c[p]=(cfg.start&&cfg.start[p])||0;st.z[p]=0;st.ring[p]=0;});st.adds=0;st.doneFired=false;say('');after({});};
  if(cfg.adds){var addCard=$('.ok-addcard',root);
    draggable(addCard,function(){return {card:1};},function(t){if(t&&(t.closest('.ok-mat')||t.closest('.ok-col')))addNext();else render();},null);
    addCard.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();addNext();}};}
  function addNext(){var a=cfg.adds[st.adds||0];if(!a)return;
      if(a.when&&!a.when(st,api)){say(a.notYet||'Finish the step above first.','hint');snd.no();return;}
      if(P.some(function(p){return st.c[p]+((a.of&&a.of[p])||0)>19;})){say('A column is too full. Trade 10 small pieces for 1 bigger one first.','hint');snd.no();return;}
      var pops=[];P.forEach(function(p){var n=(a.of&&a.of[p])||0;if(n){st.c[p]+=n;pops.push(p);}});st.adds=(st.adds||0)+1;snd.merge();say(a.said||'','good');after({pop:pops});}
  render();
  if(st.doneFired&&cfg.onDone&&cfg.restoreDone)cfg.onDone(api,root);
  return api;
}

/* ═══════════ BAR STRIP ═══════════
   One or more bars on a shared, to-scale axis. Students drag (or tap) equal pieces onto a bar until it reaches its target.
   row = {label, target, max, unit, pieces:[value…], pieceLabel:(v)=>'10 cm', ticks:{every, major}, scale:[values], scaleLabel:(v)=>str,
          bigLabel:'1 m', doneLine:(row)=>html}
   cfg = { rounds:[row…]  (one bar at a time with round tabs)  OR  rows:[row…] (all bars together, compare),
           key, intro, onRound(i), onDone } */
function colorOf(v,unitBase){var n=v/(unitBase||1);return n>=1000?1000:n>=100?100:n>=10?10:1;}
function barStrip(root,cfg){
  var compare=!!cfg.rows, rows=cfg.rows||cfg.rounds, key=cfg.key;
  var st=ls(key,null)||{cur:0,fill:rows.map(function(){return [];}),won:rows.map(function(){return false;}),doneFired:false};
  root.classList.add('ok-tool');
  root.innerHTML=(cfg.rounds?'<div class="ok-rounds" role="tablist">'+rows.map(function(r,i){return '<button type="button" data-i="'+i+'">'+r.name+'</button>';}).join('')+'</div>':'')+
    '<p class="ok-do" aria-live="polite"></p><div class="ok-bars"></div><div class="ok-sym" aria-live="polite"></div><div class="ok-msg" aria-live="polite"></div><div class="ok-row"><button class="ok-btn ok-reset" type="button">↺ Start over</button></div>';
  var msg=$('.ok-msg',root);function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.textContent=t||'';}
  function save(){lsSet(key,st);}
  function sum(i){return st.fill[i].reduce(function(a,b){return a+b;},0);}
  function visible(){return compare?rows.map(function(r,i){return i;}):[st.cur];}
  function place(i,v){var r=rows[i];if(st.won[i]&&!compare){say('This bar is full. Try the next round.','');return;}
    if(sum(i)+v>r.target){say(r.overMsg||('That piece would go past '+r.bigLabel+'.'),'hint');snd.no();render();return;}
    st.fill[i].push(v);snd.click();
    if(sum(i)===r.target&&!st.won[i]){st.won[i]=true;snd.done();if(cfg.onRound)cfg.onRound(i,root);}
    save();render({pop:i});check();}
  function undo(){var vis=visible();for(var k=vis.length-1;k>=0;k--){var i=vis[k];if(st.fill[i].length){st.fill[i].pop();st.won[i]=sum(i)===rows[i].target;save();render();return;}}}
  function check(){if(st.won.every(Boolean)&&!st.doneFired){st.doneFired=true;save();if(cfg.onDone)cfg.onDone(root);render();}}
  function render(anim){anim=anim||{};
    if(cfg.rounds)$$('.ok-rounds button',root).forEach(function(b,k){b.classList.toggle('on',k===st.cur);b.classList.toggle('won',!!st.won[k]);b.setAttribute('aria-selected',k===st.cur);});
    var bars=$('.ok-bars',root);bars.innerHTML='';
    var bw=Math.max(200,bars.clientWidth-12);visible().forEach(function(i){var r=rows[i],s=sum(i),max=r.max||r.target;
      var row=document.createElement('div');row.className='ok-barrow';row.dataset.i=i;
      var ticks='';if(r.ticks){for(var t=r.ticks.every;t<max;t+=r.ticks.every){var maj=r.ticks.major&&t%r.ticks.major===0;ticks+='<i'+(maj?' class="maj"':'')+' style="left:'+(t/max*100)+'%;height:'+(maj?'45%':'22%')+'"></i>';}}
      var pieces=st.fill[i].map(function(v,k){var w=v/max*100;var lab=(r.pieceLabel?r.pieceLabel(v):fmt(v)+' '+r.unit);return '<span class="ok-piece'+(k%2?' alt':'')+(anim.pop===i&&k===st.fill[i].length-1?' ok-in':'')+'" data-c="'+colorOf(v,r.base)+'" style="width:'+w+'%" title="'+lab+'">'+(w/100*bw>=46?lab:'')+'</span>';}).join('');
      var targetMark=r.max&&r.max!==r.target&&!r.hideTarget?'<i style="position:absolute;top:-3px;bottom:-3px;left:'+(r.target/max*100)+'%;width:0;border-left:3px dashed #2B3040"></i>':'';
      row.innerHTML='<div class="ok-barlab"><span>'+r.label+'</span><span class="val">'+fmt(s)+' '+r.unit+(r.target!==s?(r.hideTarget?'':' <span style="color:#8A90A6;font-size:14px">of '+fmt(r.target)+' '+r.unit+'</span>'):' ✓')+'</span></div>'+
        '<div class="ok-bar'+(st.won[i]?' done':'')+'" data-i="'+i+'" style="width:'+(compare&&r.width?r.width:'100%')+'"><div class="ok-ticks">'+ticks+'</div><div class="ok-fill">'+pieces+'</div>'+targetMark+'</div>'+
        (r.scale?'<div class="ok-scale">'+r.scale.map(function(v){return '<span style="left:'+(v/max*100)+'%">'+(r.scaleLabel?r.scaleLabel(v):fmt(v))+'</span>';}).join('')+'</div>':'')+
        '<div class="ok-tray" style="margin-top:8px"><span class="lbl">'+(r.trayText||'Drag a piece onto the bar (or tap it):')+'</span>'+r.pieces.map(function(v){var w=Math.max(58,Math.round(v/max*(bars.clientWidth||560)));return '<span class="ok-src-piece" data-c="'+colorOf(v,r.base)+'" data-v="'+v+'" data-i="'+i+'" tabindex="0" role="button" aria-label="Add a '+(r.pieceLabel?r.pieceLabel(v):fmt(v)+' '+r.unit)+' piece" style="width:'+w+'px">'+(w>=40?(r.pieceLabel?r.pieceLabel(v):fmt(v)+' '+r.unit):'')+'</span>';}).join('')+'</div>';
      bars.appendChild(row);
      $$('.ok-src-piece',row).forEach(function(pc){var v=+pc.dataset.v;draggable(pc,function(){return {v:v,i:i};},function(target,pl){var b=target&&target.closest('.ok-barrow');if(b&&+b.dataset.i===pl.i)place(pl.i,pl.v);else if(b){say('That piece belongs on its own bar.','hint');snd.no();}},function(pl){place(pl.i,pl.v);});});
      $$('.ok-piece',row).forEach(function(pc,k){draggable(pc,function(){return {k:k,i:i};},function(target,pl){if(!target||!target.closest('.ok-barrow')){st.fill[pl.i].splice(pl.k,1);if(!compare)st.won[pl.i]=sum(pl.i)===rows[pl.i].target;save();render();}else render();},null);});
    });
    var cur=compare?null:rows[st.cur];
    var doEl=$('.ok-do',root),symEl=$('.ok-sym',root);
    if(compare){doEl.innerHTML=cfg.intro||'';symEl.innerHTML=cfg.sym?cfg.sym(rows.map(function(r,i){return sum(i);}),st):'';}
    else{var s=sum(st.cur),n=st.fill[st.cur].length,pv=cur.pieces[0];
      doEl.innerHTML=st.won[st.cur]?'<span class="ok-step" style="background:#1E8C5A">Full</span>'+cur.doneText:cur.text;
      symEl.innerHTML='<span class="big">'+n+' × '+(cur.pieceLabel?cur.pieceLabel(pv):fmt(pv)+' '+cur.unit)+' = '+fmt(s)+' '+cur.unit+'</span>'+(st.won[st.cur]?'<span class="exp">= '+cur.bigLabel+'</span>':'');
      if(st.won[st.cur]&&st.cur<rows.length-1&&!$('.ok-next',root)){var nb=document.createElement('button');nb.className='ok-btn ok-next';nb.type='button';nb.textContent='Next round →';nb.onclick=function(){st.cur++;save();say('');render();};$('.ok-row',root).appendChild(nb);}
      if((!st.won[st.cur]||st.cur>=rows.length-1)&&$('.ok-next',root))$('.ok-next',root).remove();}
  }
  if(cfg.rounds)$$('.ok-rounds button',root).forEach(function(b){b.onclick=function(){st.cur=+b.dataset.i;save();say('');render();};});
  $('.ok-reset',root).onclick=function(){visible().forEach(function(i){st.fill[i]=[];st.won[i]=false;});st.doneFired=false;save();say('');render();};
  render();
  return {state:st,sum:sum};
}
return {discMat:discMat,barStrip:barStrip,fmt:fmt,_draggable:draggable,_snd:snd,_ls:ls,_lsSet:lsSet,_fly:fly,_reduce:reduce};
})();

/* ═══ OAO MATH KIT, part 2 · Stamp Signs · Story Bar Model · Number Bond · Mental Math · Bonus Quest ═══
   Same rules as the Disc Mat and Bar Strip: plain pieces, labels on the model, one line of directions,
   drag AND tap, live symbols, gentle hints that point where to look, no motion under reduced motion. */
(function(K){
'use strict';
var fmt=K.fmt,draggable=K._draggable,snd=K._snd,ls=K._ls,lsSet=K._lsSet;
function $(s,r){return (r||document).querySelector(s);} function $$(s,r){return [].slice.call((r||document).querySelectorAll(s));}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function num(v){var t=String(v==null?'':v).replace(/[,\s]/g,'');return t===''||isNaN(+t)?null:+t;}
function todo(lines){return lines&&lines.length?'<div class="mk-todo"><b>What to do</b><ol>'+lines.map(function(l){return '<li>'+l+'</li>';}).join('')+'</ol></div>':'';}

/* ═══════════ STAMP SIGNS ═══════════
   cfg = { key, todo:[…], signs:[{id, stall, q, ans, svg}], stamps:['×10','×100','×1,000'],
           miss:(sign)=>text, doneText, onStamp(signEl), onDone(root) } */
function stamps(m,cfg){
  var S=cfg.signs,st=ls(cfg.key,{})||{},sel=null,done={};
  m.innerHTML=todo(cfg.todo||['Look at each picture. How many of the small unit fit inside the big one?','Drag a stamp onto the sign it matches, or tap a stamp and then tap the sign.'])+
   '<div class="mk-signs">'+S.map(function(s){return '<div class="mk-sign" data-id="'+s.id+'" data-ans="'+esc(s.ans)+'" tabindex="0" role="button" aria-label="'+esc(s.stall+': '+s.q)+'"><div class="stall">'+s.stall+'</div>'+(s.svg||'')+'<div class="q">'+s.q+'</div><div class="slot">?</div></div>';}).join('')+'</div>'+
   '<div class="mk-stamps">'+(cfg.stamps||S.map(function(s){return s.ans;})).map(function(v){return '<button class="mk-stamp" type="button" data-v="'+esc(v)+'" aria-label="Stamp '+esc(v)+'"><span class="h"></span><span class="f">'+v+'</span></button>';}).join('')+'</div>'+
   '<div class="mk-fb" aria-live="polite"></div>';
  var fb=$('.mk-fb',m);
  Object.keys(st).forEach(function(k){var s=$('.mk-sign[data-id="'+k+'"]',m);if(!s)return;s.classList.add('ok');$('.slot',s).textContent=s.dataset.ans;done[k]=1;});
  function finish(){if(Object.keys(done).length===S.length){fb.className='mk-fb good';fb.textContent=cfg.doneText||'All signs stamped.';if(!st._fired){st._fired=1;lsSet(cfg.key,st);}if(cfg.onDone)cfg.onDone(m);}}
  function clearSel(){sel=null;$$('.mk-stamp',m).forEach(function(b){b.classList.remove('sel');});$$('.mk-sign',m).forEach(function(s){s.classList.remove('ready');});}
  function drop(sign,v){if(!sign||sign.classList.contains('ok'))return;
    if(v===sign.dataset.ans){sign.classList.add('ok');$('.slot',sign).textContent=v;snd.merge();done[sign.dataset.id]=1;st[sign.dataset.id]=1;lsSet(cfg.key,st);if(cfg.onStamp)cfg.onStamp(sign);
      var left=S.length-Object.keys(done).length;fb.className='mk-fb good';fb.textContent=left?'Stamped! '+left+' to go.':'';finish();}
    else{sign.classList.remove('no');void sign.offsetWidth;sign.classList.add('no');snd.no();fb.className='mk-fb hint';
      var s=S.filter(function(z){return z.id===sign.dataset.id;})[0];fb.textContent=cfg.miss?cfg.miss(s):'Not that stamp. Look at the '+s.stall.toLowerCase()+' picture again.';}
    clearSel();}
  $$('.mk-sign',m).forEach(function(s){s.addEventListener('click',function(){if(sel)drop(s,sel);});s.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&sel){e.preventDefault();drop(s,sel);}});});
  $$('.mk-stamp',m).forEach(function(b){
    draggable(b,function(){return b.dataset.v;},function(t,v){drop(t&&t.closest('.mk-sign'),v);},function(v){var was=sel===v;clearSel();if(!was){sel=v;b.classList.add('sel');$$('.mk-sign:not(.ok)',m).forEach(function(s){s.classList.add('ready');});fb.className='mk-fb';fb.textContent='Now tap the sign that needs '+v+'.';}});
  });
  if(Object.keys(done).length===S.length)finish();
  return {done:function(){return Object.keys(done).length===S.length;}};
}

/* ═══════════ STORY BAR MODEL ("draw the story") ═══════════
   Students tap (or drag) each fact in the story onto the part of the bar it describes, find the "?", then answer.
   cfg = { key, kind:'part-whole'|'compare', unit:'m',
           story:[ 'plain text', {t:'Amy\'s road is 1 km long.', put:'whole', label:'1 km = 1,000 m'}, … ],
           units:['m','cm'] + answer:[4,95] + rate:100 → two answer boxes; mistakes are matched on the total in the small unit
           part-whole → whole:{label}, parts:[{id:'p0', value:400, name:'already driven'}, {id:'p1', value:600, name:'still to go', unknown:true}]
           compare    → bars:[{id:'b0', name:'Amy', value:900}, {id:'b1', name:'Mo', value:600}], diff:{value:300, unknown:true}
           question, answer, accept:[…], mistakes:[{value:1400, text:'…'}], hint, sym:'1,000 − 400 = 600', doneText, onDone(root) }
   Ids you can `put` onto: 'whole', each part id, each bar id, 'diff'. */
function barModel(m,cfg){
  var key=cfg.key,st=ls(key,null)||{placed:{},answered:false,ans:''};st.placed=st.placed||{};
  var chunks=cfg.story.map(function(c,i){return typeof c==='string'?{t:c}:Object.assign({i:i},c);});
  var facts=chunks.filter(function(c){return c.put;});
  var sel=null,unit=cfg.unit?' '+cfg.unit:'';
  var segs=[];
  if(cfg.kind==='compare'){cfg.bars.forEach(function(b){segs.push(b.id);});if(cfg.diff)segs.push('diff');}
  else{segs.push('whole');cfg.parts.forEach(function(p){segs.push(p.id);});}
  m.innerHTML=todo(cfg.todo||['Tap a fact in the story, then tap the part of the bar it tells about. You can drag it there too.','When every fact is on the bar, find the <b>?</b> and answer the question.'])+
    '<div class="bm-story"></div><div class="bm-model" aria-label="Bar model"></div><div class="bm-ask"></div><div class="ok-msg" aria-live="polite"></div>';
  var storyEl=$('.bm-story',m),modelEl=$('.bm-model',m),askEl=$('.bm-ask',m),msg=$('.ok-msg',m);
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.textContent=t||'';}
  function save(){lsSet(key,st);}
  function allPlaced(){return facts.every(function(f){return st.placed[f.i];});}
  function segLabel(id){var f=facts.filter(function(x){return x.put===id&&st.placed[x.i];})[0];return f?(f.label||f.t):'';}
  function isUnknown(id){if(id==='diff')return cfg.diff&&cfg.diff.unknown;var p=(cfg.parts||cfg.bars||[]).filter(function(z){return z.id===id;})[0];return p&&p.unknown;}
  function render(){
    storyEl.innerHTML='<p>'+chunks.map(function(c){if(!c.put)return esc(c.t)+' ';var on=st.placed[c.i];return '<button type="button" class="bm-fact'+(on?' used':'')+(sel===c.i?' sel':'')+'" data-i="'+c.i+'"'+(on?' disabled':'')+'>'+esc(c.t)+'</button> ';}).join('')+'</p>';
    var h='';
    if(cfg.kind==='compare'){
      var max=Math.max.apply(null,cfg.bars.map(function(b){return b.value;}));
      cfg.bars.forEach(function(b,k){var w=b.value/max*100;
        h+='<div class="bm-row"><div class="bm-name">'+esc(b.name)+'</div><div class="bm-track"><div class="bm-seg bm-c'+k+(st.placed&&segLabel(b.id)?' filled':'')+'" data-seg="'+b.id+'" style="width:'+w+'%">'+(segLabel(b.id)?esc(segLabel(b.id)):(isUnknown(b.id)&&allPlaced()?'<b class="bm-q">?</b>':'<span class="bm-empty">tap here</span>'))+'</div>';
        if(cfg.diff&&k===cfg.bars.length-1){var lo=Math.min.apply(null,cfg.bars.map(function(z){return z.value;}));var dw=(max-lo)/max*100;
          h+='<div class="bm-seg bm-diff'+(segLabel('diff')?' filled':'')+'" data-seg="diff" style="left:'+(lo/max*100)+'%;width:'+dw+'%">'+(segLabel('diff')?esc(segLabel('diff')):(isUnknown('diff')&&allPlaced()?'<b class="bm-q">?</b>':'<span class="bm-empty">tap here</span>'))+'</div>';}
        h+='</div></div>';});
    }else{
      var tot=cfg.parts.reduce(function(a,p){return a+p.value;},0);
      h+='<div class="bm-row"><div class="bm-name">'+esc(cfg.whole&&cfg.whole.name||'whole')+'</div><div class="bm-track"><div class="bm-brace bm-seg'+(segLabel('whole')?' filled':'')+'" data-seg="whole" style="width:100%">'+(segLabel('whole')?esc(segLabel('whole')):(cfg.whole&&cfg.whole.unknown&&allPlaced()?'<b class="bm-q">?</b>':'<span class="bm-empty">tap here</span>'))+'</div></div></div>';
      h+='<div class="bm-row"><div class="bm-name">'+esc(cfg.partsName||'parts')+'</div><div class="bm-track bm-split">'+cfg.parts.map(function(p,k){return '<div class="bm-seg bm-c'+k+(segLabel(p.id)?' filled':'')+'" data-seg="'+p.id+'" style="width:'+(p.value/tot*100)+'%"><span class="bm-pn">'+esc(p.name||'')+'</span>'+(segLabel(p.id)?esc(segLabel(p.id)):(p.unknown&&allPlaced()?'<b class="bm-q">?</b>':'<span class="bm-empty">tap here</span>'))+'</div>';}).join('')+'</div></div>';
    }
    modelEl.innerHTML=h;
    $$('.bm-fact',storyEl).forEach(function(b){var i=+b.dataset.i;if(b.disabled)return;
      draggable(b,function(){return i;},function(t,ii){var s=t&&t.closest('.bm-seg');if(s)put(ii,s.dataset.seg);},function(ii){sel=sel===ii?null:ii;render();if(sel!=null)say('Now tap the part of the bar this fact tells about.','');});});
    $$('.bm-seg',modelEl).forEach(function(s){s.setAttribute('tabindex','0');s.setAttribute('role','button');
      s.onclick=function(){if(sel!=null)put(sel,s.dataset.seg);else if(!allPlaced())say('First tap a fact in the story.','hint');};
      s.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();s.onclick();}};});
    if(allPlaced()){
      var U=cfg.units,sa=st.ans||(U?[]:'');
      askEl.innerHTML='<p class="bm-qtext">'+esc(cfg.question)+'</p><form class="bm-form">'+(U?U.map(function(u,k){return '<input type="text" inputmode="numeric" autocomplete="off" aria-label="Your answer, '+esc(u)+'" value="'+esc(sa[k]||'')+'"><span class="bm-u">'+esc(u)+'</span>';}).join(''):'<input type="text" inputmode="numeric" autocomplete="off" aria-label="Your answer" value="'+esc(sa)+'">'+(cfg.unit?'<span class="bm-u">'+esc(cfg.unit)+'</span>':''))+'<button type="submit" class="ok-btn">Check</button></form>'+(st.answered?'<div class="ok-sym"><span class="big">'+esc(cfg.sym||'')+'</span></div>':'');
      var f=$('form',askEl),inp=$('input',f);
      f.onsubmit=function(e){e.preventDefault();var v,ok,ins=$$('input',f);
        if(U){var vs=ins.map(function(x){return num(x.value);});st.ans=ins.map(function(x){return x.value;});save();
          if(vs.some(function(x){return x==null;})){say('Type a number in each box.','hint');return;}
          var rate=cfg.rate||100;v=vs[0]*rate+vs[1];var want=cfg.answer[0]*rate+cfg.answer[1];
          ok=vs[0]===cfg.answer[0]&&vs[1]===cfg.answer[1];
          if(!ok&&v===want&&cfg.anyForm){st.answered=true;save();snd.done();say(cfg.anyFormText||cfg.doneText||'Yes! That is the right amount.','good');render();if(cfg.onDone&&!st.fired){st.fired=1;save();cfg.onDone(m);}return;}
          if(!ok&&v===want){snd.no();say('That\'s the right amount! But '+fmt(vs[1])+' '+U[1]+' is '+fmt(rate)+' '+U[1]+' or more. Can you trade '+fmt(rate)+' '+U[1]+' for 1 '+U[0]+'?','hint');return;}}
        else{v=num(inp.value);st.ans=inp.value;save();
          if(v==null){say('Type a number first.','hint');return;}
          ok=[cfg.answer].concat(cfg.accept||[]).some(function(a){return num(a)===v;});}
        if(ok){st.answered=true;save();snd.done();say(cfg.doneText||'Yes! The bar model shows it.','good');render();if(cfg.onDone&&!st.fired){st.fired=1;save();cfg.onDone(m);}return;}
        var mk=(cfg.mistakes||[]).filter(function(z){return num(z.value)===v;})[0];snd.no();say(mk?mk.text:(cfg.hint||'Look at the bar again. Is the ? the whole bar or one part?'),'hint');};
      if(st.answered)$$('input',f).forEach(function(x){x.disabled=true;});
    }else askEl.innerHTML='';
  }
  function put(i,seg){var f=facts.filter(function(x){return x.i===i;})[0];if(!f)return;
    if(f.put!==seg){snd.no();say(f.miss||'Read that fact again. Which part of the bar does it tell about?','hint');sel=null;render();return;}
    st.placed[i]=1;sel=null;snd.merge();save();say(allPlaced()?'Every fact is on the bar. Find the ?':'Good. Place the next fact.','good');render();}
  render();
  return {state:st};
}

/* ═══════════ NUMBER BOND ═══════════
   cfg = { key, text, rounds:[{whole:46, parts:[1,45], hide:'whole'|0|1, unit:'', note:'…'}], onRound(i,root), onDone(root) } */
function numberBond(m,cfg){
  var st=ls(cfg.key,null)||{cur:0,won:[]};var R=cfg.rounds;
  m.innerHTML=(cfg.text?'<p class="nb-text">'+cfg.text+'</p>':'')+'<div class="nb-wrap"></div><div class="ok-msg" aria-live="polite"></div><div class="nb-nav"></div>';
  var wrap=$('.nb-wrap',m),msg=$('.ok-msg',m),nav=$('.nb-nav',m);
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.textContent=t||'';}
  function circ(cls,val,hidden,i){var u=R[i].unit?'<small>'+esc(R[i].unit)+'</small>':'';
    return '<div class="nb-c '+cls+(hidden&&!st.won[i]?' nb-hide':'')+'">'+(hidden&&!st.won[i]?'<input type="text" inputmode="numeric" aria-label="Missing number" autocomplete="off">':'<span>'+fmt(val)+'</span>')+u+'</div>';}
  function render(){var i=st.cur,r=R[i];
    wrap.innerHTML='<div class="nb"><svg class="nb-lines" viewBox="0 0 300 150" aria-hidden="true"><path d="M150 52 L70 112 M150 52 L230 112" stroke="#3B2417" stroke-width="4"/></svg>'+
      circ('nb-whole',r.whole,r.hide==='whole',i)+circ('nb-p0',r.parts[0],r.hide===0,i)+circ('nb-p1',r.parts[1],r.hide===1,i)+'</div>'+
      '<div class="nb-eq">'+(st.won[i]?fmt(r.whole)+' = '+fmt(r.parts[0])+' + '+fmt(r.parts[1])+(r.note?'<small>'+esc(r.note)+'</small>':''):'Find the missing number.')+'</div>';
    var inp=$('input',wrap);
    if(inp){inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();check(inp);}});}
    nav.innerHTML='<span class="nb-count">Bond '+(i+1)+' of '+R.length+'</span>'+(inp?'<button type="button" class="ok-btn nb-check">Check</button>':'')+(st.won[i]&&i<R.length-1?'<button type="button" class="ok-btn ok-next">Next bond →</button>':'');
    var c=$('.nb-check',nav);if(c)c.onclick=function(){check(inp);};
    var n=$('.ok-next',nav);if(n)n.onclick=function(){st.cur++;lsSet(cfg.key,st);say('');render();};
  }
  function check(inp){var r=R[st.cur],v=num(inp.value),want=r.hide==='whole'?r.whole:r.parts[r.hide];
    if(v==null){say('Type a number.','hint');return;}
    if(v===want){st.won[st.cur]=true;lsSet(cfg.key,st);snd.merge();say(st.cur===R.length-1?(cfg.doneText||'All bonds done!'):'Yes!','good');if(cfg.onRound)cfg.onRound(st.cur,m);render();
      if(st.won.filter(Boolean).length===R.length&&cfg.onDone&&!st.fired){st.fired=1;lsSet(cfg.key,st);cfg.onDone(m);}}
    else{snd.no();say(r.hide==='whole'?'The whole is both parts put together. Add them.':'The two parts make the whole. What goes with '+fmt(r.parts[r.hide===0?1:0])+' to make '+fmt(r.whole)+'?','hint');}}
  render();return {state:st};
}

/* ═══════════ MENTAL MATH WARM-UP ═══════════
   One strategy, shown once with a number bond, then 4–6 quick problems.
   cfg = { key, name:'Make a hundred', how:'one sentence', example:{q:'99 + 46', bond:{whole:46, parts:[1,45]}, steps:['99 + 1 = 100','100 + 45 = 145']},
           problems:[{q:'98 + 37', a:135, hint:'Take 2 from 37 to make 100.'}], onRight(i,el), onDone(root) }
   a problem may add lead:'1 m' (before the box) and post:'cm' (after it): 60 cm + 55 cm = 1 m [__] cm
   or the box in the middle: {pre:'65 cm +', post:'cm = 1 m', a:35}
   or a two-unit answer: {q:'60 cm + 55 cm', units:['m','cm'], a:[1,15], rate:100} → '60 cm + 55 cm = ?' then [__] m [__] cm */
function mentalMath(m,cfg){
  var st=ls(cfg.key,null)||{a:{},ok:{}};var P=cfg.problems,ex=cfg.example||{};
  var bond=ex.bond?'<div class="mm-bond" aria-label="'+fmt(ex.bond.whole)+' splits into '+fmt(ex.bond.parts[0])+' and '+fmt(ex.bond.parts[1])+'"><span class="w">'+fmt(ex.bond.whole)+'</span><svg viewBox="0 0 80 26" aria-hidden="true"><path d="M40 2 L14 24 M40 2 L66 24" stroke="#3B2417" stroke-width="3"/></svg><span class="p">'+fmt(ex.bond.parts[0])+'</span><span class="p">'+fmt(ex.bond.parts[1])+'</span></div>':'';
  m.innerHTML='<div class="mm-card"><div class="mm-name">🧠 Mental math: '+esc(cfg.name)+'</div><p class="mm-how">'+cfg.how+'</p>'+
    (ex.q?'<div class="mm-ex"><div class="mm-q">'+esc(ex.q)+'</div>'+bond+'<ol class="mm-steps">'+(ex.steps||[]).map(function(s){return '<li>'+esc(s)+'</li>';}).join('')+'</ol></div>':'')+'</div>'+
    '<div class="mm-probs">'+P.map(function(p,i){var id='mm-'+cfg.key+'-'+i;
      if(p.units){var sv=st.a[i]||[];return '<form class="mm-p mm-two" data-i="'+i+'"><div class="mm-q2">'+esc(p.q)+' = ?</div><div class="mm-ins">'+
        p.units.map(function(u,k){return '<input id="'+id+(k?'-'+k:'')+'" type="text" inputmode="numeric" autocomplete="off" aria-label="'+esc(p.q)+', '+(u==='m'?'meters':u==='cm'?'centimeters':u)+'" value="'+esc(sv[k]||'')+'"><span class="mm-u">'+esc(u)+'</span>';}).join('')+
        '<button type="submit" class="ok-btn">Check</button></div><span class="mm-fb" aria-live="polite"></span></form>';}
      if(p.pre)return '<form class="mm-p" data-i="'+i+'"><span class="mm-eq"><label for="'+id+'">'+esc(p.pre)+'</label><input id="'+id+'" type="text" inputmode="numeric" autocomplete="off" aria-label="'+esc(p.pre+' ? '+(p.post||''))+'" value="'+esc(st.a[i]||'')+'"><span class="mm-post">'+esc(p.post||'')+'</span></span><button type="submit" class="ok-btn">Check</button><span class="mm-fb" aria-live="polite"></span></form>';
      /* cfg.work:'bond' (Bethany, 3 Nov 2026): when the strategy is a number bond, every problem gets its own blank bond to use:
         the whole is given, the two parts are blank, and each part has a blank "× n =" under it. Optional help; only the answer is checked. */
      if(cfg.work==='bond'){var mt=/(\d+)\s*([×x÷])\s*(\d+)/.exec(p.q)||[],wh=p.whole||+mt[1],by=p.by||+mt[3],op=mt[2]==='÷'?'÷':'×',w=(st.w||{})[i]||{};
        var bi=function(k,lab){return '<input class="mm-sm" data-k="'+k+'" type="text" inputmode="numeric" autocomplete="off" aria-label="'+esc(lab)+'" value="'+esc(w[k]||'')+'">';};
        return '<form class="mm-p mm-bondp" data-i="'+i+'"><div class="mm-work" role="group" aria-label="Number bond for '+esc(p.q)+' (optional)">'+
          '<div class="mm-bond mm-bond-in"><span class="w">'+fmt(wh)+'</span><svg viewBox="0 0 80 26" aria-hidden="true"><path d="M40 2 L14 24 M40 2 L66 24" stroke="#3B2417" stroke-width="3"/></svg>'+
          '<span class="pc">'+bi('p0','first part of '+wh)+'<span class="mm-x">'+op+' '+fmt(by)+' =</span>'+bi('q0','first part '+(op==='÷'?'divided by ':'times ')+by)+'</span>'+
          '<span class="pc">'+bi('p1','second part of '+wh)+'<span class="mm-x">'+op+' '+fmt(by)+' =</span>'+bi('q1','second part '+(op==='÷'?'divided by ':'times ')+by)+'</span></div></div>'+
          '<div class="mm-row"><label for="'+id+'">'+esc(p.q)+' =</label><input class="mm-ans" id="'+id+'" type="text" inputmode="numeric" autocomplete="off" value="'+esc(st.a[i]||'')+'"><button type="submit" class="ok-btn">Check</button></div><span class="mm-fb" aria-live="polite"></span></form>';}
      return '<form class="mm-p" data-i="'+i+'"><label for="'+id+'">'+esc(p.q)+' ='+(p.lead?' '+esc(p.lead):'')+'</label><input id="'+id+'" type="text" inputmode="numeric" autocomplete="off" value="'+esc(st.a[i]||'')+'">'+(p.post?'<span class="mm-post">'+esc(p.post)+'</span>':'')+'<button type="submit" class="ok-btn">Check</button><span class="mm-fb" aria-live="polite"></span></form>';}).join('')+'</div>';
  $$('.mm-p',m).forEach(function(f){var i=+f.dataset.i,all=$$('input',f),ins=$$('input.mm-ans',f),fb=$('.mm-fb',f),p=P[i];if(!ins.length)ins=all;
    if(f.classList.contains('mm-bondp')){var mt=/(\d+)\s*([×x÷])\s*(\d+)/.exec(p.q)||[],wh=p.whole||+mt[1],by=p.by||+mt[3],dv=mt[2]==='÷',W=function(k){return $('[data-k="'+k+'"]',f);};
      var paint=function(){var a=num(W('p0').value),b=num(W('p1').value),split=a!=null&&b!=null&&a+b===wh;
        W('p0').classList.toggle('good',split);W('p1').classList.toggle('good',split);
        ['0','1'].forEach(function(k){var pt=num(W('p'+k).value),q=num(W('q'+k).value);W('q'+k).classList.toggle('good',pt!=null&&q!=null&&(dv?q*by===pt:q===pt*by));});};
      $$('.mm-sm',f).forEach(function(x){x.addEventListener('input',function(){st.w=st.w||{};var o=st.w[i]=st.w[i]||{};o[x.dataset.k]=x.value;lsSet(cfg.key,st);paint();});});paint();}
    function mark(){f.classList.add('ok');all.forEach(function(x){x.disabled=true;});fb.textContent='✓';}
    function miss(t){snd.no();f.classList.remove('no');void f.offsetWidth;f.classList.add('no');fb.textContent=t;}
    if(st.ok[i])mark();
    f.onsubmit=function(e){e.preventDefault();
      if(p.units){var vs=ins.map(function(x){return num(x.value);});st.a[i]=ins.map(function(x){return x.value;});lsSet(cfg.key,st);
        if(vs.some(function(v){return v==null;}))return miss('Type a number in each box.');
        var ok=vs.every(function(v,k){return v===p.a[k];});
        if(!ok){var rate=p.rate||100,tot=vs[0]*rate+vs[1],want=p.a[0]*rate+p.a[1];
          if(tot===want&&vs[1]>=rate)return miss('Right amount, but '+fmt(vs[1])+' '+p.units[1]+' is too many. Trade each '+fmt(rate)+' '+p.units[1]+' for 1 '+p.units[0]+'.');
          return miss(p.hint||('Try the strategy: '+cfg.name.toLowerCase()+'.'));}}
      else{var v=num(ins[0].value);st.a[i]=ins[0].value;lsSet(cfg.key,st);if(v==null)return miss('Type a number.');if(v!==p.a)return miss(p.hint||('Try the strategy: '+cfg.name.toLowerCase()+'.'));}
      st.ok[i]=1;lsSet(cfg.key,st);snd.merge();mark();if(cfg.onRight)cfg.onRight(i,f);
      if(Object.keys(st.ok).length===P.length&&cfg.onDone&&!st.fired){st.fired=1;lsSet(cfg.key,st);cfg.onDone(m);}};});
  return {state:st};
}

/* ═══════════ BONUS QUEST (optional challenge, the teacher's guide "Extend") ═══════════
   cfg = { key, title, text (html), answer, accept:[…], unit, hint, explain (html), onDone(root) } */
function challenge(m,cfg){
  var st=ls(cfg.key,null)||{ans:'',done:false,miss:0};
  m.innerHTML='<details class="ch-card"'+(st.done?' open':'')+'><summary><span class="ch-star">★</span> '+esc(cfg.title||'Bonus quest')+' <span class="ch-opt">optional · for when you want a harder one</span></summary>'+
    '<div class="ch-body"><div class="ch-text">'+cfg.text+'</div><form class="ch-form"><input type="text" inputmode="numeric" autocomplete="off" aria-label="Bonus answer" value="'+esc(st.ans)+'">'+(cfg.unit?'<span class="bm-u">'+esc(cfg.unit)+'</span>':'')+'<button type="submit" class="ok-btn">Check</button><button type="button" class="ok-btn ch-hint" hidden>Hint</button></form><div class="ok-msg" aria-live="polite"></div><div class="ch-explain"'+(st.done?'':' hidden')+'>'+(cfg.explain||'')+'</div></div></details>';
  var f=$('form',m),inp=$('input',f),msg=$('.ok-msg',m),hb=$('.ch-hint',m),exp=$('.ch-explain',m);
  if(st.done){inp.disabled=true;msg.className='ok-msg good';msg.textContent=(/quest/i.test(cfg.title||'Bonus quest')?'Bonus quest complete!':'Bonus complete!');}
  if(st.miss&&!st.done)hb.hidden=false;
  hb.onclick=function(){msg.className='ok-msg hint';msg.textContent=cfg.hint||'';};
  f.onsubmit=function(e){e.preventDefault();var v=num(inp.value);st.ans=inp.value;lsSet(cfg.key,st);if(v==null){msg.className='ok-msg hint';msg.textContent='Type a number.';return;}
    if([cfg.answer].concat(cfg.accept||[]).some(function(a){return num(a)===v;})){st.done=true;lsSet(cfg.key,st);snd.done();inp.disabled=true;msg.className='ok-msg good';msg.textContent=(/quest/i.test(cfg.title||'Bonus quest')?'Bonus quest complete!':'Bonus complete!');exp.hidden=false;if(cfg.onDone)cfg.onDone(m);}
    else{st.miss=(st.miss||0)+1;lsSet(cfg.key,st);snd.no();hb.hidden=false;msg.className='ok-msg hint';msg.textContent='Not yet. Try again, or tap Hint.';}};
  return {state:st};
}

/* ═══════════ TWO-UNIT MAT ═══════════
   A Disc Mat for amounts with two units (1 m 65 cm, 2 L 750 mL, 6 kg 5 g). The big unit is one column; the small unit
   is split into place-value pieces so students trade 10 small for 1 bigger, and 1 big = cfg.big small (100 or 1,000).
   cfg = discMat cfg + { big:100, bigUnit:'m', smallUnit:'cm', places:[100,10,1], names, short, discLabel,
           adds:[{label:'+ Add plank 2', of:{100:1,10:6,1:5}, when:(st,api)=>bool, notYet, said}], lead:(api)=>html } */
function unitMat(root,cfg){
  var big=cfg.big,bu=cfg.bigUnit,su=cfg.smallUnit;
  function split(api){var b=api.st.c[big]||0;return [b,api.value()-b*big];}
  var c2={};for(var k in cfg)c2[k]=cfg[k];
  if(!c2.groups)c2.groups=[{label:bu,span:1},{label:su,span:cfg.places.length-1}];
  if(!c2.sym)c2.sym=function(api){var x=split(api),v=api.value();
    var s=(cfg.lead?cfg.lead(api):'')+'<span class="big">'+x[0]+' '+bu+' '+fmt(x[1])+' '+su+'</span>';
    if(x[1]>=big)s+='<span class="exp warn">'+fmt(x[1])+' '+su+' is more than 1 '+bu+'. Trade to regroup.</span>';
    else if(v)s+='<span class="exp">= '+fmt(v)+' '+su+' in all</span>';
    return s;};
  var api=K.discMat(root,c2);root.classList.add('ok-unitmat');
  api.big=function(){return split(api)[0];};api.small=function(){return split(api)[1];};
  api.regrouped=function(){return split(api)[1]<big;};
  return api;
}
/* ═══════════ TRADE MAT (any rate: 12 in = 1 ft, 16 oz = 1 lb, 60 s = 1 min) ═══════════
   Two columns (the big unit and the small unit) and a trade rate that is not a power of ten. Students build an amount,
   trade `rate` small discs for 1 big one (or break 1 big into `rate` small), and take an amount away into the take-away box,
   so adding and subtracting with a trade is hands-on. Big discs are green (data-p 10), small discs orange (data-p 1).
   By hand (Dec 2026, Porter: no Trade / Break / Take away buttons): small discs dragged to the big column gather in the
   bundle ring, one at a time; at `rate` they snap into 1 big disc (drag one out of the ring to take it back). A big disc
   dragged onto the small column breaks into `rate` small ones. Discs dragged into the take-away box are taken away.
   Keyboard: Enter on a small disc puts it in the ring, on a big disc breaks it; Delete moves it to the take-away box.
   cfg = { key, rate:12, big:{unit:'ft', name:['foot','feet']}, small:{unit:'in', name:['inch','inches']},
           start:{big:0, small:0}, tray:true, perRow:{big:2, small:4}, noBreak, noAdd,
           zone:{title:'Take away', btn:'Take away 1 →', want:{big:2, small:6}, over:(api)=>text},   // optional take-away box
           steps:[{text, done:(st,api)=>bool}], sym:(api)=>html, doneText, doneMsg, onDone(api,root), onChange(api) } */
function tradeMat(root,cfg){
  var R=cfg.rate,B=cfg.big,Sm=cfg.small,key=cfg.key,Z=cfg.zone;
  var st=ls(key,null)||{b:(cfg.start&&cfg.start.big)||0,s:(cfg.start&&cfg.start.small)||0,zb:0,zs:0,doneFired:false};
  st.ring=Math.min(st.ring||0,st.s);   /* small discs waiting in the bundle ring; they still count in st.s until the bundle closes */
  var CAP=2*R-1;
  function nm(u,n){return n===1?u.name[0]:u.name[1];}
  function amt(b,s){return b+' '+B.unit+' '+s+' '+Sm.unit;}
  var api={st:st,fmt:fmt,value:function(){return st.b*R+st.s;},zoneValue:function(){return st.zb*R+st.zs;},text:function(){return amt(st.b,st.s);},zoneText:function(){return amt(st.zb,st.zs);},rate:R};
  root.classList.add('ok-tool');root.classList.add('ok-trademat');
  root.innerHTML='<p class="ok-do" aria-live="polite"></p><div class="ok-matwrap"><div class="ok-mat" style="grid-template-columns:1fr 1fr">'
    +[['10',B,'big'],['1',Sm,'small']].map(function(c){var u=c[1];return '<div class="ok-col" data-p="'+c[0]+'" data-k="'+c[2]+'"><div class="ok-head"><b><span class="ok-full">'+esc(u.name[1])+'</span><span class="ok-short">'+esc(u.unit)+'</span></b><span>'+(c[2]==='big'?'1 '+esc(u.unit)+' = '+R+' '+esc(Sm.unit):'1 '+esc(u.unit)+' each')+'</span></div><div class="ok-count">0</div><div class="ok-well" style="--per:'+((cfg.perRow||{})[c[2]]||(c[2]==='big'?2:4))+'"></div><div class="ok-colbtns"></div></div>';}).join('')
    +'</div>'+(Z?'<div class="ok-zone away"><h5>'+Z.title+'</h5><div class="ok-zwell"></div><div class="ok-ztot"></div></div>':'')+'</div>'
    +(cfg.tray!==false?'<div class="ok-tray"><span class="lbl">'+(cfg.trayText||'Drag a disc onto the mat (or tap it):')+'</span><span class="ok-src"><span class="ok-disc" data-p="10" data-k="big" data-src="1" tabindex="0" role="button" aria-label="Add 1 '+esc(B.name[0])+'">1 '+esc(B.unit)+'</span></span><span class="ok-src"><span class="ok-disc" data-p="1" data-k="small" data-src="1" tabindex="0" role="button" aria-label="Add 1 '+esc(Sm.name[0])+'">1 '+esc(Sm.unit)+'</span></span></div>':'')
    +'<div class="ok-sym" aria-live="polite"></div><div class="ok-msg" aria-live="polite"></div><div class="ok-row"><button class="ok-btn ok-reset" type="button">↺ Start over</button></div>';
  var msg=$('.ok-msg',root);
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.textContent=t||'';}
  function save(){lsSet(key,st);}
  function col(k){return $('.ok-col[data-k="'+k+'"]',root);}
  function add(k){if(cfg.noAdd){say(cfg.noAddText||'This one starts with the amount already built. Trade, break or take away instead.','hint');snd.no();render();return;}
    if(k==='small'&&st.s>=CAP){say('That column is full. Trade '+R+' '+Sm.name[1]+' for 1 '+B.name[0]+'.','hint');snd.no();return;}
    if(k==='big'&&st.b>=19){say('That column is full.','hint');snd.no();return;}
    st[k==='big'?'b':'s']++;snd.click();after({pop:k});}
  function remove(k){if(cfg.noRemove){say('Keep every disc on the mat for this one.','hint');snd.no();render();return;}st[k==='big'?'b':'s']--;st.ring=Math.min(st.ring,st.s);snd.click();after({});}
  function toRing(){if(st.s-st.ring<=0){render();return;}st.ring++;
    if(st.ring>=R){st.ring=0;return trade();}
    snd.click();after({});say(st.ring+' in the bundle ring. A bundle closes at '+R+' '+Sm.name[1]+'.','');}
  function fromRing(){if(!st.ring)return;st.ring--;snd.click();after({});say('');}
  function trade(){if(st.s<R){say('You need '+R+' '+Sm.name[1]+' to make 1 '+B.name[0]+'. You have '+st.s+'.','hint');snd.no();render();return;}
    var from=$$('.ok-well .ok-disc',col('small')).slice(-R).map(function(d){return d.getBoundingClientRect();}),tmpl=$('.ok-well .ok-disc',col('small'));
    st.s-=R;st.b++;snd.merge();after({pop:'big',flyFrom:from,flyTo:'big',tmpl:tmpl});say(R+' '+Sm.name[1]+' → 1 '+B.name[0]+'. Same amount, fewer pieces.','good');}
  function brk(){if(!st.b)return;if(st.s+R>CAP){say('Trade some '+Sm.name[1]+' first. That column is too full.','hint');snd.no();return;}
    var src=$$('.ok-well .ok-disc',col('big')).slice(-1)[0];var r=src&&src.getBoundingClientRect();
    st.b--;st.s+=R;snd.split();after({popMany:['small',R],flyFrom:r?[r]:null,flyTo:'small',tmpl:src});say('1 '+B.name[0]+' → '+R+' '+Sm.name[1]+'. Same amount, more pieces.','good');}
  function toZone(k){if(!Z)return;var want=Z.want;if(k==='small'&&st.s-st.ring<=0&&st.ring)st.ring--;
    if(want){var nb=st.zb+(k==='big'?1:0),ns=st.zs+(k==='small'?1:0);
      if(nb>want.big||ns>want.small){say(Z.over?Z.over(api,k):'That is more than you need to take away. Take away exactly '+amt(want.big,want.small)+'.','hint');snd.no();render();return;}}
    if(k==='big'){if(!st.b)return;st.b--;st.zb++;}else{if(!st.s){say('There are no '+Sm.name[1]+' to take. Break 1 '+B.name[0]+' into '+R+' '+Sm.name[1]+' first.','hint');snd.no();render();return;}st.s--;st.zs++;}
    snd.click();after({});}
  function fromZone(k){if(k==='big'){st.zb--;st.b++;}else{st.zs--;st.s++;}snd.click();after({});}
  function dropDisc(target,pl){
    if(!target){if(pl.from==='col')remove(pl.k);render();return;}
    var c=target.closest('.ok-col'),zone=target.closest('.ok-zone'),tray=target.closest('.ok-tray');
    if(pl.from==='src'){if(c||target.closest('.ok-mat'))add(pl.k);return;}
    if(pl.from==='zone'){if(c||target.closest('.ok-mat'))fromZone(pl.k);return;}
    if(pl.from==='ring'){if(c&&c.dataset.k==='big'){render();return;}if(c||target.closest('.ok-mat')||target.closest('.ok-tray')||!target.closest('.ok-tool'))return fromRing();render();return;}
    if(zone){toZone(pl.k);return;}
    if(c){var q=c.dataset.k;if(q===pl.k){render();return;}if(pl.k==='small'&&q==='big')return toRing();if(pl.k==='big'&&q==='small')return brk();}
    if(tray||!target.closest('.ok-tool'))return remove(pl.k);
    render();
  }
  function after(anim){save();render(anim);if(cfg.onChange)cfg.onChange(api);}
  function render(anim){anim=anim||{};
    [['big','b','10'],['small','s','1']].forEach(function(c){var k=c[0],n=st[c[1]]-(k==='small'?st.ring:0),cEl=col(k),w=$('.ok-well',cEl),u=k==='big'?B:Sm;
      w.innerHTML='';for(var i=0;i<n;i++){var d=document.createElement('span');d.className='ok-disc';d.dataset.p=c[2];d.dataset.k=k;d.textContent='1 '+u.unit;d.tabIndex=-1;
        if(anim.pop===k&&i===n-1&&!anim.flyFrom)d.classList.add('ok-in');
        if(anim.popMany&&anim.popMany[0]===k&&i>=n-anim.popMany[1]){d.classList.add('ok-in');d.style.animationDelay=((i-(n-anim.popMany[1]))*35+(anim.flyFrom?380:0))+'ms';}
        if(anim.flyTo===k&&anim.pop===k&&i===n-1){d.style.visibility='hidden';(function(dd){setTimeout(function(){dd.style.visibility='';dd.classList.add('ok-in');},K._reduce?0:470);})(d);}
        if(i===n-1){d.tabIndex=0;d.setAttribute('role','button');d.setAttribute('aria-label','1 '+u.name[0]+'. '+(k==='small'?'Drag it to the '+B.name[1]+' side to put it in the bundle ring':'Drag it to the '+Sm.name[1]+' side to break it into '+R+' '+Sm.name[1])+(Z?', or into the take-away box':'')+'. Enter does the same; Delete takes it away.');
          d.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();k==='small'?toRing():brk();}else if((e.key==='Delete'||e.key==='Backspace')&&Z){e.preventDefault();toZone(k);}};}
        (function(dd){draggable(dd,function(){return {k:k,from:'col'};},dropDisc,null);})(d);w.appendChild(d);}
      $('.ok-count',cEl).textContent=st[c[1]];cEl.classList.toggle('full',k==='small'&&st.s>=R);
      var bb=$('.ok-colbtns',cEl);bb.innerHTML='';
      /* the bundle ring lives in the big column: small discs gather here until there are R of them */
      if(k==='big'){var ring=document.createElement('div');ring.className='ok-ring'+(st.ring?' on':'');ring.setAttribute('aria-live','polite');
        ring.innerHTML='<span class="ok-ring-l">bundle ring · '+st.ring+' '+esc(nm(Sm,st.ring))+'</span><span class="ok-ring-w"></span>';
        for(var j=0;j<st.ring;j++){var rd=document.createElement('span');rd.className='ok-disc';rd.dataset.p='1';rd.dataset.k='small';rd.textContent='1 '+Sm.unit;
          draggable(rd,function(){return {k:'small',from:'ring'};},dropDisc,null);$('.ok-ring-w',ring).appendChild(rd);}
        bb.appendChild(ring);}
    });
    if(anim.flyFrom&&anim.tmpl){var tw=$('.ok-well',col(anim.flyTo)),tl=$$('.ok-disc',tw);var tr=(tl[tl.length-1]||tw).getBoundingClientRect();anim.flyFrom.forEach(function(r,i){K._fly(r,tr,anim.tmpl,i*25);});}
    if(Z){var zw=$('.ok-zwell',root);zw.innerHTML='';[['big',st.zb,'10',B],['small',st.zs,'1',Sm]].forEach(function(c){for(var i=0;i<c[1];i++){var d=document.createElement('span');d.className='ok-disc';d.dataset.p=c[2];d.dataset.k=c[0];d.textContent='1 '+c[3].unit;(function(dd,k){draggable(dd,function(){return {k:k,from:'zone'};},dropDisc,null);})(d,c[0]);zw.appendChild(d);}});
      $('.ok-ztot',root).innerHTML=Z.total?Z.total(api):(st.zb||st.zs?amt(st.zb,st.zs):'');}
    $('.ok-sym',root).innerHTML=cfg.sym?cfg.sym(api):defaultSym();
    var steps=cfg.steps||[],i=0;while(i<steps.length&&steps[i].done(st,api))i++;
    var doEl=$('.ok-do',root);
    if(i<steps.length){doEl.innerHTML=(steps.length>1?'<span class="ok-step">Step '+(i+1)+' of '+steps.length+'</span>':'')+steps[i].text;}
    else{doEl.innerHTML='<span class="ok-step" style="background:#1E8C5A">Done</span>'+(cfg.doneText||'Nice work.');
      if(!st.doneFired){st.doneFired=true;save();snd.done();say(cfg.doneMsg||'',cfg.doneMsg?'good':'');if(cfg.onDone)cfg.onDone(api,root);}}
  }
  function defaultSym(){var s='<span class="big">'+amt(st.b,st.s)+'</span>';
    if(st.s>=R)s+='<span class="exp warn">'+st.s+' '+Sm.name[1]+' is '+R+' or more. Trade '+R+' '+Sm.name[1]+' for 1 '+B.name[0]+'.</span>';
    else if(st.b||st.s)s+='<span class="exp">= '+fmt(api.value())+' '+Sm.unit+' in all</span>';
    return s;}
  $$('.ok-tray .ok-disc',root).forEach(function(d){var k=d.dataset.k;draggable(d,function(){return {k:k,from:'src'};},dropDisc,function(){add(k);});});
  $('.ok-reset',root).onclick=function(){st.b=(cfg.start&&cfg.start.big)||0;st.s=(cfg.start&&cfg.start.small)||0;st.zb=0;st.zs=0;st.ring=0;st.doneFired=false;say('');after({});};
  render();
  if(st.doneFired&&cfg.onDone&&cfg.restoreDone)cfg.onDone(api,root);
  return api;
}

/* ═══════════ STORE SCALE (a platform scale with a dial) ═══════════
   Weighing with two units (1 lb = 16 oz). The dial shows whole big units with a small tick for every small unit, so
   students SEE that 16 ounce marks fill a pound. Two kinds of round:
   · weights: drag (or tap) 1-lb and 1-oz weights onto the platform; the needle moves to the total. A round is done when the
     total reaches its target (any mix of weights). Earlier rounds can leave a dashed "ghost" needle for a fair compare.
   · read: an item sits on the platform at a fixed weight (`at`); students read the dial.
   Either kind can end with an answer form (`ask`). The reading under the dial is hidden unless `showReading:true`,
   so the model never gives the answer away.
   cfg = { key, rate:16, big:{unit:'lb',name:['pound','pounds']}, small:{unit:'oz',name:['ounce','ounces']},
           rounds:[{name, text, doneText, max (big units on the dial), item, itemLabel, at | target, ghost:[round indexes],
                    weights:['big','small'], showReading, cap (most small weights), ask:{q, units:['lb','oz'], answer:[2,10],
                    mistakes:[{v:[..], text}], hint, doneText}}],
           onRound(i, root), onDone(root) } */
function scale(root,cfg){
  var R=cfg.rate||16,B=cfg.big||{unit:'lb',name:['pound','pounds']},Sm=cfg.small||{unit:'oz',name:['ounce','ounces']},rounds=cfg.rounds,key=cfg.key;
  var st=ls(key,null)||{cur:0,w:rounds.map(function(){return {b:0,s:0};}),won:rounds.map(function(){return false;}),a:rounds.map(function(){return [];}),fired:false};
  if(!st.help)st.help=rounds.map(function(){return 0;});
  root.classList.add('ok-tool');root.classList.add('ok-wscale');
  root.innerHTML=(rounds.length>1?'<div class="ok-rounds" role="tablist">'+rounds.map(function(r,i){return '<button type="button" data-i="'+i+'">'+esc(r.name)+'</button>';}).join('')+'</div>':'')+
    '<p class="ok-do" aria-live="polite"></p><div class="ok-scalebox"><div class="ok-plat" aria-label="The scale platform"></div><svg class="ok-dial" viewBox="0 0 420 236" role="img"></svg></div>'+
    '<div class="ok-dialkey"><span><i class="k-big"></i>a number = 1 more '+esc(B.name[0])+'</span>'+(R%2===0?'<span><i class="k-mid"></i>middle mark = '+(R/2)+' '+esc(Sm.name[1])+' past it</span>':'')+'<span><i class="k-sm"></i>each small mark = 1 '+esc(Sm.name[0])+'</span></div><div class="ok-helprow"></div>'+
    '<div class="ok-tray"></div><div class="ok-sym" aria-live="polite"></div><div class="ok-scale-ask"></div><div class="ok-msg" aria-live="polite"></div>'+
    '<div class="ok-row"><button class="ok-btn ok-reset" type="button">↺ Start over</button></div>';
  var msg=$('.ok-msg',root),dial=$('.ok-dial',root),plat=$('.ok-plat',root),tray=$('.ok-tray',root),askEl=$('.ok-scale-ask',root);
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.innerHTML=t||'';}
  function save(){lsSet(key,st);}
  function amt(v){var b=Math.floor(v/R),s=v%R;return b+' '+B.unit+' '+s+' '+Sm.unit;}
  function wn(n,u){return n+' one-'+u.name[0]+' weight'+(n===1?'':'s');}
  function onScale(w){if(!w.b&&!w.s)return 'Nothing on the scale yet.';return 'On the scale: '+[w.b?wn(w.b,B):'',w.s?wn(w.s,Sm):''].filter(Boolean).join(' and ')+'.';}
  function total(i){var r=rounds[i];return r.at!=null?r.at:st.w[i].b*R+st.w[i].s;}
  function cx(){return 210;} function cy(){return 206;}
  function ang(v,max){return Math.PI-(v/(max*R))*Math.PI;}
  function pt(a,rad){return [cx()+rad*Math.cos(a),cy()-rad*Math.sin(a)];}
  function needle(v,max,cls,col){var a=ang(Math.min(v,max*R),max),p=pt(a,150),deg=-(a*180/Math.PI)+180;
    return '<g class="'+cls+'"><line x1="'+cx()+'" y1="'+cy()+'" x2="'+cx()+'" y2="'+(cy()-150)+'" transform="rotate('+(deg-90).toFixed(2)+' '+cx()+' '+cy()+')" stroke="'+col+'" stroke-width="'+(cls==='ok-ghost-n'?3:4)+'" stroke-linecap="round"'+(cls==='ok-ghost-n'?' stroke-dasharray="7 5"':'')+'/></g>';}
  function drawDial(i){var r=rounds[i],max=r.max,n=max*R,s='<rect x="6" y="6" width="408" height="224" rx="18" fill="#FFF8EF" stroke="#3B2417" stroke-width="4"/>';
    s+='<path d="M'+(cx()-176)+' '+cy()+' A176 176 0 0 1 '+(cx()+176)+' '+cy()+'" fill="#FFFFFF" stroke="#3B2417" stroke-width="3"/>';
    // marks the needle has passed since the last whole big unit light up orange: numbered while a round teaches counting
    // (countMarks), lit only when the student asks for the helper on a reading round
    var tv=total(i),lit=(r.countMarks||st.help[i])&&tv>0,lb=tv%R===0?tv-R:Math.floor(tv/R)*R;
    for(var k=0;k<=n;k++){var a=ang(k,max),big=k%R===0,mid=!big&&R%2===0&&k%(R/2)===0,len=big?26:mid?17:10,p1=pt(a,172),p2=pt(a,172-len),on=lit&&k>lb&&k<=tv;
      s+='<line class="'+(big||mid?'mj':'mn')+'" x1="'+p1[0].toFixed(1)+'" y1="'+p1[1].toFixed(1)+'" x2="'+p2[0].toFixed(1)+'" y2="'+p2[1].toFixed(1)+'" stroke="'+(on?'#E07B39':'#2B3040')+'" stroke-width="'+(on?(big?4:3):(big?3:mid?2:1.3))+'"/>';
      if(on&&r.countMarks){var pc=pt(a,max>1?146:150);s+='<text x="'+pc[0].toFixed(1)+'" y="'+(pc[1]+4).toFixed(1)+'" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="'+(max>1?11:13)+'" fill="#C2601F">'+(k-lb)+'</text>';}
      if(big){var pl=pt(a,124);s+='<text x="'+pl[0].toFixed(1)+'" y="'+(pl[1]+6).toFixed(1)+'" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="'+(max>4?16:19)+'" fill="#1E8C5A">'+(k?k/R+' '+B.unit:'0')+'</text>';}}
    (r.ghost||[]).forEach(function(g){if(st.won[g]||rounds[g].at!=null)s+=needle(total(g),max,'ok-ghost-n','#8A90A6');});
    s+=needle(total(i),max,'ok-needle','#D8344A')+'<circle cx="'+cx()+'" cy="'+cy()+'" r="10" fill="#3B2417"/><circle cx="'+cx()+'" cy="'+cy()+'" r="4" fill="#F5C518"/>';
    var lab=(r.ghost||[]).filter(function(g){return st.won[g];}).map(function(g){return rounds[g].item;});
    if(lab.length)s+='<text x="20" y="30" font-family="Nunito,sans-serif" font-weight="800" font-size="14" fill="#6B7290">dashed needle: '+esc(lab.join(', '))+'</text>';
    dial.innerHTML=s;dial.setAttribute('aria-label','A scale dial from 0 to '+max+' '+B.name[1]+'. Each '+B.name[0]+' has '+R+' small marks, one for each '+Sm.name[0]+'.'+(r.showReading?' The needle points to '+amt(total(i))+'.':''));}
  function add(k){var i=st.cur,r=rounds[i],w=st.w[i];if(st.won[i]&&r.target!=null)return;
    var v=total(i)+(k==='big'?R:1);
    if(r.target!=null&&v>r.target){say(r.overMsg||'That is heavier than the '+esc(r.item)+'. Drag one off, or try a smaller weight.','hint');snd.no();render();return;}
    if(v>r.max*R){say('The scale only goes up to '+r.max+' '+B.unit+'.','hint');snd.no();return;}
    if(k==='small'&&w.s>=(r.cap||47)){say('That is a lot of ounce weights! '+R+' '+Sm.name[1]+' weigh the same as 1 '+B.name[0]+'.','hint');snd.no();return;}
    w[k==='big'?'b':'s']++;snd.click();say('');
    if(r.target!=null&&total(i)===r.target&&!st.won[i]){if(!r.ask)win(i);else{snd.done();}}
    save();render({pop:k});}
  function remove(k){var w=st.w[st.cur];if(!w[k==='big'?'b':'s'])return;w[k==='big'?'b':'s']--;snd.click();save();render();}
  function win(i){st.won[i]=true;snd.done();save();if(cfg.onRound)cfg.onRound(i,root);
    if(st.won.every(Boolean)&&!st.fired){st.fired=true;save();if(cfg.onDone)cfg.onDone(root);}render();}
  function askReady(i){var r=rounds[i];return r.at!=null||total(i)===r.target;}
  function render(anim){anim=anim||{};var i=st.cur,r=rounds[i],w=st.w[i];
    if(rounds.length>1)$$('.ok-rounds button',root).forEach(function(b,k){b.classList.toggle('on',k===i);b.classList.toggle('won',!!st.won[k]);b.setAttribute('aria-selected',k===i);});
    $('.ok-do',root).innerHTML=st.won[i]?'<span class="ok-step" style="background:#1E8C5A">Done</span>'+(r.doneText||''):r.text;
    drawDial(i);
    var ph='';if(r.at!=null)ph='<span class="ok-item">'+esc(r.itemLabel||r.item)+'</span>';
    else{if(r.itemLabel)ph+='<span class="ok-item ghosty">'+esc(r.itemLabel)+'</span>';
      for(var b=0;b<w.b;b++)ph+='<span class="ok-disc ok-wt big'+(anim.pop==='big'&&b===w.b-1?' ok-in':'')+'" data-p="10" data-k="big" tabindex="0" role="button" aria-label="Take off a 1 '+B.name[0]+' weight">1 '+esc(B.unit)+'</span>';
      for(var c=0;c<w.s;c++)ph+='<span class="ok-disc ok-wt small'+(anim.pop==='small'&&c===w.s-1?' ok-in':'')+'" data-p="1" data-k="small" tabindex="0" role="button" aria-label="Take off a 1 '+Sm.name[0]+' weight">1 '+esc(Sm.unit)+'</span>';
      if(!w.b&&!w.s&&!r.itemLabel)ph+='<span class="ok-plat-empty">Put weights here</span>';}
    plat.innerHTML=ph;
    $$('.ok-wt',plat).forEach(function(d){var k=d.dataset.k;draggable(d,function(){return {k:k,from:'plat'};},function(t,pl){if(!t||!t.closest('.ok-plat'))remove(pl.k);else render();},function(pl){remove(pl.k);});});
    var ws=r.at!=null?[]:(r.weights||['big','small']);
    tray.style.display=ws.length?'':'none';
    tray.innerHTML=ws.length?'<span class="lbl">'+(r.trayText||'Drag a weight onto the scale (or tap it):')+'</span>'+ws.map(function(k){var u=k==='big'?B:Sm;return '<span class="ok-src"><span class="ok-disc ok-wt '+k+'" data-p="'+(k==='big'?10:1)+'" data-k="'+k+'" data-src="1" tabindex="0" role="button" aria-label="Add a 1 '+u.name[0]+' weight">1 '+esc(u.unit)+'</span>'+(k==='big'?'<small>= '+R+' '+esc(Sm.unit)+'</small>':'')+'</span>';}).join(''):'';
    $$('.ok-tray .ok-wt',root).forEach(function(d){var k=d.dataset.k;draggable(d,function(){return {k:k,from:'src'};},function(t,pl){if(t&&t.closest('.ok-scalebox'))add(pl.k);},function(pl){add(pl.k);});});
    var v=total(i);
    $('.ok-sym',root).innerHTML=r.sym?r.sym(v,st,i):(r.showReading?'<span class="big">'+amt(v)+'</span><span class="exp">= '+fmt(v)+' '+Sm.unit+'</span>':
      (r.at!=null?'<span class="exp">Find the last '+esc(B.name[0])+' number the needle passed. Then count the small marks after it.</span>':'<span class="exp">'+onScale(w)+(r.target!=null&&v===r.target&&r.reachText?' '+r.reachText:'')+'</span>'));
    var hr=$('.ok-helprow',root);hr.innerHTML='';
    if(!r.countMarks&&(r.at!=null||r.ask)&&!st.help[i]&&v>0){var hb=document.createElement('button');hb.type='button';hb.className='ok-btn ok-help';hb.textContent='💡 Light up the marks after the last '+B.name[0];
      hb.onclick=function(){st.help[st.cur]=1;save();render();};hr.appendChild(hb);}
    // the answer form
    if(r.ask&&askReady(i)){var A=r.ask,sa=st.a[i]||[];
      if(!askEl.dataset.r||askEl.dataset.r!==String(i)){askEl.dataset.r=i;
        askEl.innerHTML='<form class="bm-form mk-two"><span class="mk-two-q">'+A.q+'</span>'+A.units.map(function(u,k){return '<input type="text" inputmode="numeric" autocomplete="off" aria-label="'+esc(A.q.replace(/<[^>]+>/g,''))+' '+(u===B.unit?B.name[1]:u===Sm.unit?Sm.name[1]:u)+'" value="'+esc(sa[k]||'')+'"><span class="bm-u">'+esc(u)+'</span>';}).join('')+'<button type="submit" class="ok-btn">Check</button></form>';
        var f=$('form',askEl),ins=$$('input',f);
        if(st.won[i])ins.forEach(function(x){x.disabled=true;});
        f.onsubmit=function(e){e.preventDefault();if(st.won[st.cur])return;var vs=ins.map(function(x){return num(x.value);});st.a[st.cur]=ins.map(function(x){return x.value;});save();
          if(vs.some(function(x){return x==null;}))return say('Type a number in each box.','hint');
          if(vs.every(function(x,k){return x===A.answer[k];})){ins.forEach(function(x){x.disabled=true;});say(A.doneText||'Yes!','good');win(st.cur);return;}
          snd.no();var mk=(A.mistakes||[]).filter(function(z){return z.v.every(function(x,k){return x===vs[k];});})[0];
          if(mk)return say(mk.text,'hint');
          if(A.units.length===2&&vs[0]*R+vs[1]===A.answer[0]*R+A.answer[1])return say('That is the right weight! But '+vs[1]+' '+Sm.unit+' is '+R+' or more. Trade '+R+' '+Sm.name[1]+' for 1 '+B.name[0]+'.','hint');
          say(A.hint||'Look at the dial again: count the big numbers first, then the small marks.','hint');};}
    }else{askEl.innerHTML='';askEl.dataset.r='';}
    var nx=$('.ok-next',root);
    if(st.won[i]&&i<rounds.length-1){if(!nx){nx=document.createElement('button');nx.className='ok-btn ok-next';nx.type='button';nx.textContent='Next →';nx.onclick=function(){st.cur++;save();say('');askEl.dataset.r='';render();};$('.ok-row',root).appendChild(nx);}}
    else if(nx)nx.remove();
  }
  if(rounds.length>1)$$('.ok-rounds button',root).forEach(function(b){b.onclick=function(){st.cur=+b.dataset.i;save();say('');askEl.dataset.r='';render();};});
  $('.ok-reset',root).onclick=function(){var i=st.cur;st.w[i]={b:0,s:0};st.won[i]=false;st.a[i]=[];st.help[i]=0;st.fired=st.won.every(Boolean)&&st.fired;save();say('');askEl.dataset.r='';render();};
  render();
  return {state:st,total:total};
}
/* ═══════════ POUR STATION ═══════════  (capacity: two containers at a time, drawn to scale by height)
   cfg = { key, rounds:[{ name, text, doneText,
             big:{unit:'qt',name:['quart','quarts'],what:'quart bottle'}, small:{…}, rate:2,
             mode:'fill'  → one empty big container; pour from an endless small source until it is full
             mode:'up'    → start.small full small containers (+ start.big full big ones); pour them into big containers
                            (one at a time, or "Fill a whole …" once one is done by hand); leftovers stay small
             mode:'down'  → start.big full big containers (+ start.small full small ones); tap/drag a big one to pour it out
             start:{big, small}, ask:{q, units, answer, mistakes:[{v,text}], hint, doneText}, sym(info) }], onRound, onDone } */
function pour(root,cfg){
  var rounds=cfg.rounds,key=cfg.key;
  function init(r){var s=r.start||{};return r.mode==='fill'?{full:0,cur:0,left:0,poured:0}:r.mode==='up'?{full:s.big||0,cur:0,left:s.small||0,open:false,poured:0}:{full:s.big||0,cur:0,left:s.small||0,poured:0};}
  var st=ls(key,null);if(!st||!st.p||st.p.length!==rounds.length)st={cur:0,p:rounds.map(init),won:rounds.map(function(){return false;}),a:rounds.map(function(){return [];}),fired:false};
  root.classList.add('ok-tool');root.classList.add('ok-pour');
  root.innerHTML=(rounds.length>1?'<div class="ok-rounds" role="tablist">'+rounds.map(function(r,i){return '<button type="button" data-i="'+i+'">'+esc(r.name)+'</button>';}).join('')+'</div>':'')+
    '<p class="ok-do" aria-live="polite"></p><div class="ok-pourbox"><div class="ok-pourrow ok-pr-big" aria-label="Big containers"></div><div class="ok-pourrow ok-pr-small" aria-label="Small containers"></div></div>'+
    '<div class="ok-sym" aria-live="polite"></div><div class="ok-pour-ask"></div><div class="ok-msg" aria-live="polite"></div>'+
    '<div class="ok-row"><button class="ok-btn ok-reset" type="button">↺ Start over</button></div>';
  var msg=$('.ok-msg',root),rowB=$('.ok-pr-big',root),rowS=$('.ok-pr-small',root),askEl=$('.ok-pour-ask',root);
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.innerHTML=t||'';}
  function save(){lsSet(key,st);}
  function nm(u,n){return n===1?u.name[0]:u.name[1];}
  function cnt(n,u){return n+' '+nm(u,n);}
  function hs(r){var h=Math.max(16,Math.min(56,Math.round(150/r.rate)));return {s:h,b:h*r.rate};}
  function vessel(u,h,lvl,rate,cls,lab,extra){ // lvl = small units inside (0..rate) for a big one, 0/1 for a small one
    var pct=Math.round(100*lvl/rate);
    return '<span class="ok-vsl '+cls+'" style="height:'+h+'px" '+(extra||'')+'><span class="ok-vfill" style="height:'+pct+'%"></span>'+
      (rate>1?'<span class="ok-vticks" style="background-size:100% '+(100/rate)+'%"></span>':'')+'<span class="ok-vlab">'+esc(lab)+'</span></span>';}
  function info(i){var r=rounds[i],p=st.p[i];return {r:r,p:p,smallTotal:p.full*r.rate+p.cur+p.left,doneUp:r.mode==='up'&&!p.cur&&p.left<r.rate,doneDown:r.mode==='down'&&!p.full};}
  function finished(i){var r=rounds[i],p=st.p[i];return r.mode==='fill'?p.cur===r.rate:r.mode==='up'?(!p.cur&&p.left<r.rate):!p.full;}
  function pourSmall(){var i=st.cur,r=rounds[i],p=st.p[i];if(r.mode==='up'&&p.left&&!p.cur&&p.left<r.rate){say('Only '+cnt(p.left,r.small)+' left. That is not enough to fill another '+r.big.name[0]+', so they stay as '+r.small.name[1]+'.','hint');snd.no();return;}if(st.won[i]||finished(i))return;
    if(r.mode==='fill'){p.cur++;p.poured++;snd.click();say(p.cur===r.rate?'Full! The '+r.big.name[0]+' is filled to the top.':'');}
    else if(r.mode==='up'){if(!p.left)return;if(!p.cur&&p.left<r.rate){say('Only '+cnt(p.left,r.small)+' left. That is not enough to fill another '+r.big.name[0]+', so they stay as '+r.small.name[1]+'.','hint');snd.no();return;}
      p.left--;p.cur++;p.poured++;snd.click();say('');if(p.cur===r.rate){p.full++;p.cur=0;snd.split();say('That '+r.big.name[0]+' is full! '+(p.left>=r.rate?'Start the next one.':''));}}
    after();}
  function pourWhole(){var i=st.cur,r=rounds[i],p=st.p[i];if(r.mode!=='up'||st.won[i]||p.cur||p.left<r.rate)return;p.left-=r.rate;p.full++;p.poured+=r.rate;snd.split();say('');after();}
  function pourBig(){var i=st.cur,r=rounds[i],p=st.p[i];if(r.mode!=='down'||st.won[i]||!p.full)return;p.full--;p.left+=r.rate;p.poured++;snd.split();say('One '+r.big.name[0]+' poured out into '+r.rate+' '+r.small.name[1]+'.');after();}
  function after(){var i=st.cur,r=rounds[i];save();if(finished(i)&&!r.ask)win(i);else if(finished(i))snd.done();render();}
  function win(i){if(st.won[i])return;st.won[i]=true;save();if(cfg.onRound)cfg.onRound(i,root);
    if(st.won.every(Boolean)&&!st.fired){st.fired=true;save();if(cfg.onDone)cfg.onDone(root);}render();}
  function defSym(i){var r=rounds[i],p=st.p[i];
    if(r.mode==='fill')return '<span class="big">'+cnt(p.cur,r.small)+' poured in</span><span class="exp">'+(p.cur===r.rate?'The '+r.big.name[0]+' is full.':'Keep pouring until the '+r.big.name[0]+' is full.')+'</span>';
    if(r.mode==='up')return '<span class="big">'+p.full+' full '+nm(r.big,p.full)+(p.cur?' and 1 '+r.big.name[0]+' with '+cnt(p.cur,r.small)+' in it':'')+'</span><span class="exp">'+cnt(p.left,r.small)+' still to pour'+(finished(i)&&p.left?' (not enough for another '+r.big.name[0]+')':'')+'</span>';
    return '<span class="big">'+cnt(p.left,r.small)+(p.full?'':' in all')+'</span><span class="exp">'+(p.full?cnt(p.full,r.big)+' still to pour out':'Every '+r.big.name[0]+' is poured out.')+'</span>';}
  function render(){var i=st.cur,r=rounds[i],p=st.p[i],H=hs(r),k,b='',s='';
    if(rounds.length>1)$$('.ok-rounds button',root).forEach(function(x,j){x.classList.toggle('on',j===i);x.classList.toggle('won',!!st.won[j]);x.setAttribute('aria-selected',j===i);});
    $('.ok-do',root).innerHTML=st.won[i]?'<span class="ok-step" style="background:#1E8C5A">Done</span>'+(r.doneText||''):r.text;
    var BL='1 '+r.big.unit,SL='1 '+r.small.unit;
    if(r.mode==='fill')b=vessel(r.big,H.b,p.cur,r.rate,'big target','1 '+r.big.unit,'aria-label="'+esc('A '+r.big.name[0]+' with '+cnt(p.cur,r.small)+' in it')+'"');
    else if(r.mode==='up'){for(k=0;k<p.full;k++)b+=vessel(r.big,H.b,r.rate,r.rate,'big done',BL,'aria-label="A full '+esc(r.big.name[0])+'"');
      if(p.cur||(!finished(i)&&p.left))b+=vessel(r.big,H.b,p.cur,r.rate,'big target',BL,'aria-label="'+esc('A '+r.big.name[0]+' with '+cnt(p.cur,r.small)+' in it')+'"');
      if(!b)b='<span class="ok-plat-empty">Pour the '+esc(r.small.name[1])+' here</span>';}
    else{for(k=0;k<p.full;k++)b+=vessel(r.big,H.b,r.rate,r.rate,'big src',BL,'data-src="big" tabindex="0" role="button" aria-label="'+esc('Pour out a full '+r.big.name[0])+'"');
      if(!p.full)b='<span class="ok-plat-empty">All poured out.</span>';}
    rowB.innerHTML=b;rowB.style.minHeight=(H.b+30)+'px';
    if(r.mode==='fill'){s='<span class="ok-tap"><span class="ok-tap-lbl">Pour a '+esc(r.small.name[0])+':</span>'+vessel(r.small,H.s,1,1,'small src',SL,'data-src="small" tabindex="0" role="button" aria-label="'+esc('Pour 1 '+r.small.name[0])+'"')+'</span>';}
    else if(r.mode==='up'){for(k=0;k<p.left;k++)s+=vessel(r.small,H.s,1,1,'small src',SL,'data-src="small" tabindex="0" role="button" aria-label="'+esc('Pour 1 '+r.small.name[0]+' into the '+r.big.name[0])+'"');
      if(!p.left)s='<span class="ok-plat-empty">No '+esc(r.small.name[1])+' left to pour.</span>';}
    else{for(k=0;k<p.left;k++)s+=vessel(r.small,H.s,1,1,'small got',SL,'aria-label="A full '+esc(r.small.name[0])+'"');
      if(!p.left)s='<span class="ok-plat-empty">Pour a '+esc(r.big.name[0])+' out here</span>';}
    rowS.innerHTML=s;rowS.style.minHeight=(H.s+30)+'px';
    $$('.ok-vsl.src',root).forEach(function(d){var big=d.dataset.src==='big';draggable(d,function(){return {k:d.dataset.src};},function(t){if(!t)return render();if(!big&&t.closest('.ok-pr-big'))pourSmall();else if(big&&t.closest('.ok-pr-small'))pourBig();else render();},function(){big?pourBig():pourSmall();});});
    $('.ok-sym',root).innerHTML=r.sym?r.sym(info(i)):defSym(i);
    if(r.ask&&finished(i)){var A=r.ask,sa=st.a[i]||[];
      if(askEl.dataset.r!==String(i)){askEl.dataset.r=i;
        askEl.innerHTML='<form class="bm-form mk-two"><span class="mk-two-q">'+A.q+'</span>'+A.units.map(function(u,k){return '<input type="text" inputmode="numeric" autocomplete="off" aria-label="'+esc(A.q.replace(/<[^>]+>/g,'')+' '+u)+'" value="'+esc(sa[k]||'')+'"><span class="bm-u">'+esc(u)+'</span>';}).join('')+'<button type="submit" class="ok-btn">Check</button></form>';
        var f=$('form',askEl),ins=$$('input',f);if(st.won[i])ins.forEach(function(x){x.disabled=true;});
        f.onsubmit=function(e){e.preventDefault();if(st.won[st.cur])return;var vs=ins.map(function(x){return num(x.value);});st.a[st.cur]=ins.map(function(x){return x.value;});save();
          if(vs.some(function(x){return x==null;}))return say('Type a number in each box.','hint');
          if(vs.every(function(x,k){return x===A.answer[k];})){ins.forEach(function(x){x.disabled=true;});say(A.doneText||'Yes!','good');win(st.cur);return;}
          snd.no();var mk=(A.mistakes||[]).filter(function(z){return z.v.every(function(x,k){return x===vs[k];});})[0];
          say(mk?mk.text:(A.hint||'Count the containers again.'),'hint');};}
    }else{askEl.innerHTML='';askEl.dataset.r='';}
    var nx=$('.ok-next',root);
    if(st.won[i]&&i<rounds.length-1){if(!nx){nx=document.createElement('button');nx.className='ok-btn ok-next';nx.type='button';nx.textContent='Next →';nx.onclick=function(){st.cur++;save();say('');askEl.dataset.r='';render();};$('.ok-row',root).appendChild(nx);}}
    else if(nx)nx.remove();}
  if(rounds.length>1)$$('.ok-rounds button',root).forEach(function(b){b.onclick=function(){st.cur=+b.dataset.i;save();say('');askEl.dataset.r='';render();};});
  $('.ok-reset',root).onclick=function(){var i=st.cur;st.p[i]=init(rounds[i]);st.won[i]=false;st.a[i]=[];save();say('');askEl.dataset.r='';render();};
  render();
  return {state:st,info:info};
}
/* ═══════════ CLOCK HANDS ═══════════  (time: wind a hand around a face of `rate` ticks; every full turn is 1 big unit)
   cfg = { key, rounds:[{ name, text, doneText, rate:60, big:{unit:'h',name:['hour','hours']}, small:{unit:'min',name:[…]},
             face:'clock'|'day', target (small units to wind), start (small units already wound), show:'count'|'turns',
             steps:[1,5] (tap buttons), ask:{q, units, answer, mistakes:[{v,text}], hint, doneText} }], onRound, onDone }
   'count' shows how many small units are wound (going up: read the full turns); 'turns' shows full turns + the part past
   (going down: work out the total). Drag the long hand clockwise, or tap the buttons; "+1 full turn" after one turn by hand. */
function clock(root,cfg){
  var rounds=cfg.rounds,key=cfg.key;
  var st=ls(key,null);if(!st||!st.w||st.w.length!==rounds.length)st={cur:0,w:rounds.map(function(r){return r.start||0;}),hand:rounds.map(function(){return 0;}),won:rounds.map(function(){return false;}),a:rounds.map(function(){return [];}),fired:false};
  root.classList.add('ok-tool');root.classList.add('ok-clock');
  root.innerHTML=(rounds.length>1?'<div class="ok-rounds" role="tablist">'+rounds.map(function(r,i){return '<button type="button" data-i="'+i+'">'+esc(r.name)+'</button>';}).join('')+'</div>':'')+
    '<p class="ok-do" aria-live="polite"></p><div class="ok-clockbox"><svg class="ok-face" viewBox="0 0 300 300" role="img"></svg><div class="ok-turns" aria-live="polite"></div></div>'+
    '<div class="ok-row ok-clockbtns"></div><div class="ok-sym" aria-live="polite"></div><div class="ok-clock-ask"></div><div class="ok-msg" aria-live="polite"></div>'+
    '<div class="ok-row"><button class="ok-btn ok-reset" type="button">↺ Start over</button></div>';
  var face=$('.ok-face',root),turnsEl=$('.ok-turns',root),btns=$('.ok-clockbtns',root),msg=$('.ok-msg',root),askEl=$('.ok-clock-ask',root);
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.innerHTML=t||'';}
  function save(){lsSet(key,st);}
  function nm(u,n){return n===1?u.name[0]:u.name[1];}
  function R(){return rounds[st.cur];}
  function done(i){return st.w[i]===rounds[i].target;}
  function wind(n,fromDrag){var i=st.cur,r=rounds[i];if(st.won[i])return false;var v=st.w[i]+n,lo=r.start||0;
    if(v>r.target){if(!fromDrag){say(r.overMsg||(r.hideTarget?'That would go past one full turn. Wind a smaller step.':'That goes past '+r.target+' '+nm(r.small,r.target)+'. Wind a smaller step.'),'hint');snd.no();}return false;}
    if(v<lo)return false;
    var before=Math.floor(st.w[i]/r.rate),after=Math.floor(v/r.rate);st.w[i]=v;
    if(after>before){st.hand[i]=Math.max(st.hand[i],after-Math.floor(lo/r.rate));snd.split();say(r.hideTarget?'One full turn!':'One full turn! That is 1 '+r.big.name[0]+'.','good');}else{snd.click();if(!fromDrag)say('');}
    save();if(done(i)){if(!r.ask)win(i);else snd.done();}render();return true;}
  function win(i){if(st.won[i])return;st.won[i]=true;save();if(cfg.onRound)cfg.onRound(i,root);
    if(st.won.every(Boolean)&&!st.fired){st.fired=true;save();if(cfg.onDone)cfg.onDone(root);}render();}
  function pt(a,rad){return [150+rad*Math.sin(a),150-rad*Math.cos(a)];}
  function drawFace(){var r=R(),i=st.cur,w=st.w[i],n=r.rate,s='<circle cx="150" cy="150" r="140" fill="#FFF8EF" stroke="#3B2417" stroke-width="6"/>';
    var major=n===60?5:3;
    for(var k=0;k<n;k++){var a=k/n*2*Math.PI,big=k%major===0,p1=pt(a,132),p2=pt(a,big?116:124);
      s+='<line x1="'+p1[0].toFixed(1)+'" y1="'+p1[1].toFixed(1)+'" x2="'+p2[0].toFixed(1)+'" y2="'+p2[1].toFixed(1)+'" stroke="#2B3040" stroke-width="'+(big?3.5:1.6)+'"/>';
      if(big){var lab=r.face==='day'?String(k):(k===0?'12':String(k/5)),pl=pt(a,100);s+='<text x="'+pl[0].toFixed(1)+'" y="'+(pl[1]+7).toFixed(1)+'" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="'+(r.face==='day'?17:21)+'" fill="#1E3A6E">'+lab+'</text>';}}
    // the part of this turn already wound is shaded
    var part=w%n,fa=part/n*2*Math.PI;
    if(part){var e=pt(fa,60);s+='<path d="M150 150 L150 90 A60 60 0 '+(part>n/2?1:0)+' 1 '+e[0].toFixed(1)+' '+e[1].toFixed(1)+' Z" fill="rgba(224,123,57,.25)"/>';}
    var tip=pt(fa,112);
    s+='<line x1="150" y1="150" x2="'+tip[0].toFixed(1)+'" y2="'+tip[1].toFixed(1)+'" stroke="#D8344A" stroke-width="7" stroke-linecap="round" class="ok-hand"/>';
    s+='<circle cx="'+tip[0].toFixed(1)+'" cy="'+tip[1].toFixed(1)+'" r="13" fill="#D8344A" fill-opacity=".25" stroke="#D8344A" stroke-width="2" class="ok-grip"/>';
    s+='<circle cx="150" cy="150" r="9" fill="#3B2417"/><circle cx="150" cy="150" r="3.5" fill="#F5C518"/>';
    if(!r.hideRate)s+='<text x="150" y="196" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="13" fill="#6B7290">1 turn = '+n+' '+esc(r.small.name[1])+'</text>';
    face.innerHTML=s;face.setAttribute('aria-label','A '+(r.face==='day'?'day wheel':'clock face')+(r.hideRate?' with small marks all the way around.':' with '+n+' small marks. One full turn of the red hand is '+n+' '+r.small.name[1]+', or 1 '+r.big.name[0]+'.'));}
  function render(){var i=st.cur,r=R(),w=st.w[i],n=r.rate,turns=Math.floor(w/n),past=w%n;
    if(rounds.length>1)$$('.ok-rounds button',root).forEach(function(b,k){b.classList.toggle('on',k===i);b.classList.toggle('won',!!st.won[k]);b.setAttribute('aria-selected',k===i);});
    $('.ok-do',root).innerHTML=st.won[i]?'<span class="ok-step" style="background:#1E8C5A">Done</span>'+(r.doneText||''):r.text;
    drawFace();
    var ch='';for(var k=0;k<turns;k++)ch+='<span class="ok-turn" title="a full turn">1 '+esc(r.big.unit)+'</span>';
    turnsEl.innerHTML='<span class="lbl">Full turns:</span>'+(ch||'<span class="ok-plat-empty">none yet</span>');
    var b='';   /* Dec 2026 (Porter): no + 1 / + 5 buttons; the hand is wound by dragging. The whole-turn shortcut stays once one turn is wound by hand. */
    if(st.hand[i]>=1&&!st.won[i]&&w+n<=r.target)b+='<button type="button" class="ok-btn ok-wholeturn" data-n="'+n+'">+ 1 full turn ('+n+' '+esc(r.small.unit)+')</button>';
    btns.innerHTML=b;$$('button',btns).forEach(function(x){x.onclick=function(){wind(+x.dataset.n);};});
    $('.ok-sym',root).innerHTML=r.show==='count'?'<span class="big">'+w+' '+nm(r.small,w)+' wound</span><span class="exp">'+(r.hideTarget?(w===r.target?'One full turn!':'Keep going until the hand makes one full turn.'):'of '+r.target+' '+esc(r.small.name[1]))+'</span>':
      '<span class="big">'+turns+' full '+nm({name:['turn','turns']},turns)+' and '+past+' '+nm(r.small,past)+'</span><span class="exp">'+(w===r.target?'That is the whole time. ':'')+'Each full turn is 1 '+esc(r.big.name[0])+'.</span>';
    if(r.ask&&done(i)){var A=r.ask,sa=st.a[i]||[];
      if(askEl.dataset.r!==String(i)){askEl.dataset.r=i;
        askEl.innerHTML='<form class="bm-form mk-two"><span class="mk-two-q">'+A.q+'</span>'+A.units.map(function(u,k){return '<input type="text" inputmode="numeric" autocomplete="off" aria-label="'+esc(A.q.replace(/<[^>]+>/g,'')+' '+u)+'" value="'+esc(sa[k]||'')+'"><span class="bm-u">'+esc(u)+'</span>';}).join('')+'<button type="submit" class="ok-btn">Check</button></form>';
        var f=$('form',askEl),ins=$$('input',f);if(st.won[i])ins.forEach(function(x){x.disabled=true;});
        f.onsubmit=function(e){e.preventDefault();if(st.won[st.cur])return;var vs=ins.map(function(x){return num(x.value);});st.a[st.cur]=ins.map(function(x){return x.value;});save();
          if(vs.some(function(x){return x==null;}))return say('Type a number in each box.','hint');
          if(vs.every(function(x,k){return x===A.answer[k];})){ins.forEach(function(x){x.disabled=true;});say(A.doneText||'Yes!','good');win(st.cur);return;}
          snd.no();var mk=(A.mistakes||[]).filter(function(z){return z.v.every(function(x,k){return x===vs[k];});})[0];
          if(mk)return say(mk.text,'hint');
          var rr=R();if(A.units.length===2&&vs[0]*rr.rate+vs[1]===A.answer[0]*rr.rate+A.answer[1])return say('That is the right amount of time! But '+vs[1]+' '+A.units[1]+' is '+rr.rate+' or more. '+rr.rate+' of them make another '+rr.big.name[0]+'.','hint');
          say(A.hint||'Count the full turns, then the part past the last turn.','hint');};}
    }else{askEl.innerHTML='';askEl.dataset.r='';}
    var nx=$('.ok-next',root);
    if(st.won[i]&&i<rounds.length-1){if(!nx){nx=document.createElement('button');nx.className='ok-btn ok-next';nx.type='button';nx.textContent='Next →';nx.onclick=function(){st.cur++;save();say('');askEl.dataset.r='';render();};$$('.ok-row',root).pop().appendChild(nx);}}
    else if(nx)nx.remove();}
  // drag the hand: each tick the pointer passes clockwise winds 1 small unit
  var drag=null;
  function tickAt(e){var b=face.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2,a=Math.atan2(x,-y);if(a<0)a+=2*Math.PI;return Math.round(a/(2*Math.PI)*R().rate)%R().rate;}
  face.style.touchAction='none';
  face.addEventListener('pointerdown',function(e){if(st.won[st.cur])return;drag={t:tickAt(e),id:e.pointerId};try{face.setPointerCapture(e.pointerId);}catch(x){}e.preventDefault();});
  face.addEventListener('pointermove',function(e){if(!drag||drag.id!==e.pointerId)return;var n=R().rate,t=tickAt(e),d=((t-drag.t)%n+n)%n;if(d>n/2)d-=n;
    while(d>0){if(!wind(1,true))break;d--;drag.t=(drag.t+1)%n;}
    while(d<0){var i=st.cur;if(st.w[i]<=(R().start||0))break;st.w[i]--;d++;drag.t=(drag.t-1+n)%n;save();render();}});
  function end(e){if(drag&&drag.id===e.pointerId)drag=null;}
  face.addEventListener('pointerup',end);face.addEventListener('pointercancel',end);
  if(rounds.length>1)$$('.ok-rounds button',root).forEach(function(b){b.onclick=function(){st.cur=+b.dataset.i;save();say('');askEl.dataset.r='';render();};});
  $('.ok-reset',root).onclick=function(){var i=st.cur;st.w[i]=rounds[i].start||0;st.hand[i]=0;st.won[i]=false;st.a[i]=[];save();say('');askEl.dataset.r='';render();};
  render();
  return {state:st};
}
/* ═══════════ SCISSORS (Dec 2026, Porter: cut by hand, no "Cut into …" buttons) ═══════════
   Shared by the Ribbon Cutter and the Mixed-Number Splitter. The scissors sit in `tray`; the student carries them to the
   strip and drags them straight down across it at a tick mark. The cut snaps to the nearest of the strip's T ticks.
   opt = { band:()=>({x,y,w,h}) in svg units or null (nothing to cut), T:()=>ticks, cut:(k)=>void (k = 1 … T−1),
           say:(text)=>void, label, help } · K._cutLines draws the cuts (tap one to mend it: the tool listens for .ok-cutline)
   · K._evenParts(cuts,T) is the number of equal parts the cuts make, or 0 when the parts are not all the same size. */
K._evenParts=function(cuts,T){var c=cuts.slice().sort(function(a,b){return a-b;});if(!c.length)return 0;var n=c.length+1;if(T%n)return 0;
  for(var i=0;i<c.length;i++)if(c[i]!==(i+1)*T/n)return 0;return n;};
K._ticks=function(band,T,major){var o='';for(var k=1;k<T;k++){var x=band.x+band.w*k/T,big=major&&k%major===0;
    o+='<line x1="'+x.toFixed(1)+'" y1="'+band.y+'" x2="'+x.toFixed(1)+'" y2="'+(band.y+(big?12:7))+'" stroke="#8A7A66" stroke-width="'+(big?1.6:1)+'" pointer-events="none"/>';}return o;};
K._cutLines=function(band,T,cuts){return cuts.map(function(k){var x=(band.x+band.w*k/T).toFixed(1);
    return '<line x1="'+x+'" y1="'+(band.y-6)+'" x2="'+x+'" y2="'+(band.y+band.h+6)+'" stroke="#C0392B" stroke-width="3.5" stroke-dasharray="6 3" pointer-events="none"/>'
      /* the cut's knob sits above the strip, so tapping the parts never mends a cut by accident */
      +'<g class="ok-cutline" data-c="'+k+'" style="cursor:pointer" tabindex="0" role="button" aria-label="A cut. Tap its knob to mend it."><circle cx="'+x+'" cy="'+(band.y-12)+'" r="6" fill="#C0392B" stroke="#fff" stroke-width="1.5"/>'
      +'<rect x="'+(x-9)+'" y="'+(band.y-22)+'" width="18" height="18" fill="transparent"/></g>';}).join('');};
K._scissors=function(tray,svg,opt){
  tray.innerHTML='<span class="ok-scissors" tabindex="0" role="button" aria-label="'+(opt.label||'The scissors. Drag them straight down across the strip to cut it at a tick mark. Arrow keys pick a mark, Enter cuts.')+'">✂️</span>'
    +'<span class="ok-scissors-h">'+(opt.help||'Drag the scissors down across the strip to cut it. Tap a cut\'s red knob to mend it.')+'</span>';
  var sc=tray.querySelector('.ok-scissors'),dr=null,kk=0;
  function toSvg(e){var m=svg.getScreenCTM(),p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(m.inverse());}
  function prev(k){var o=svg.querySelector('.ok-cutprev');if(o)o.remove();var b=opt.band();if(k==null||!b)return;var x=b.x+b.w*k/opt.T();
    var l=document.createElementNS('http://www.w3.org/2000/svg','line');l.setAttribute('class','ok-cutprev');l.setAttribute('x1',x);l.setAttribute('x2',x);l.setAttribute('y1',b.y-8);l.setAttribute('y2',b.y+b.h+8);
    l.setAttribute('stroke','#C0392B');l.setAttribute('stroke-width','2');l.setAttribute('opacity','.6');l.setAttribute('pointer-events','none');svg.appendChild(l);}
  function pick(pts){var T=opt.T(),k=pts.length-1,lo=Infinity,hi=-Infinity;for(;k>=0;k--){lo=Math.min(lo,pts[k].u);hi=Math.max(hi,pts[k].u);if(hi-lo>0.6)break;}
    var run=pts.slice(k+1);if(run.length<2)return null;var vs=run.map(function(p){return p.v;});if(Math.max.apply(0,vs)-Math.min.apply(0,vs)<0.6)return null;
    var c=Math.round(run.reduce(function(a,p){return a+p.u;},0)/run.length);return c>=1&&c<T?c:null;}
  sc.addEventListener('pointerdown',function(e){if(e.button>0)return;e.preventDefault();if(!opt.band()){opt.say(opt.notYet||'There is nothing to cut yet.');return;}
    try{sc.setPointerCapture(e.pointerId);}catch(x){}var g=document.createElement('span');g.className='ok-scissors-ghost';g.textContent='✂️';document.body.appendChild(g);
    dr={id:e.pointerId,g:g,pts:[]};g.style.left=e.clientX+'px';g.style.top=e.clientY+'px';});
  sc.addEventListener('pointermove',function(e){if(!dr||e.pointerId!==dr.id)return;dr.g.style.left=e.clientX+'px';dr.g.style.top=e.clientY+'px';
    var b=opt.band(),q=toSvg(e);if(!b)return;var u=(q.x-b.x)/b.w*opt.T(),v=(q.y-b.y)/b.h;
    if(u>-0.5&&u<opt.T()+0.5&&v>-0.4&&v<1.4){dr.pts.push({u:u,v:v});prev(pick(dr.pts));}});
  function up(e){if(!dr||e.pointerId!==dr.id)return;var d=dr;dr=null;d.g.remove();prev(null);if(!d.pts.length)return;
    var k=pick(d.pts);if(k==null){K._snd.no();opt.say('Drag the scissors straight down across the strip, from the top edge to the bottom edge, at a tick mark.');return;}opt.cut(k);}
  sc.addEventListener('pointerup',up);sc.addEventListener('pointercancel',up);
  sc.addEventListener('keydown',function(e){var T=opt.T();if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();kk=Math.min(T-1,Math.max(1,(kk||0)+(e.key==='ArrowRight'?1:-1)));prev(kk);}
    else if(e.key==='Enter'||e.key===' '){e.preventDefault();if(kk&&opt.band()){opt.cut(kk);}prev(null);}else if(e.key==='Escape')prev(null);});
  sc.addEventListener('blur',function(){prev(null);});
};
(function(){if(document.getElementById('ok-sc-style'))return;var e=document.createElement('style');e.id='ok-sc-style';
  e.textContent='.ok-scissors{font-size:26px;line-height:1;cursor:grab;touch-action:none;user-select:none;border:2px solid #E8D8BF;border-radius:10px;padding:4px 10px;background:#fff}.ok-scissors:focus{outline:3px solid #2F6FDE}'
   +'.ok-scissors-h{font:800 13px Nunito,sans-serif;color:#3B2417}.ok-scissors-ghost{position:fixed;z-index:9999;pointer-events:none;font-size:30px;transform:translate(-50%,-85%) rotate(90deg)}'
   +'.ok-cutline:hover circle,.ok-cutline:focus circle{r:8;fill:#E74C3C}.ok-cutline:focus{outline:none}'
   +'.ok-wstack{display:inline-flex;align-items:center;gap:8px}.ok-wbar-src{display:inline-block;min-width:120px;padding:6px 12px;border-radius:6px;background:#1F8FB4;color:#fff;font:900 14px Nunito,sans-serif;border:3px solid #3B2417;cursor:grab;touch-action:none;text-align:center}.ok-wbar-src:focus{outline:3px solid #2F6FDE}'
   +'.ok-wstack.dz-hot,.ok-stripbox.dz-hot{outline:3px dashed #1F8FB4;outline-offset:2px}'
   +'.ok-ring{display:flex;flex-direction:column;align-items:center;gap:3px;width:100%;margin:2px 4px;padding:4px;border:2px dashed #C9BFB0;border-radius:999px;min-height:34px}.ok-ring.on{border-color:#E08A2E;background:#FFF5E8}'
   +'.ok-ring-l{font:800 11px Nunito,sans-serif;color:#6B5A44}.ok-ring-w{display:flex;flex-wrap:wrap;gap:2px;justify-content:center}.ok-ring-w .ok-disc{transform:scale(.8);margin:-3px}'
   +'.ok-addcard{display:inline-block;padding:7px 14px;border:2px dashed #3B2417;border-radius:10px;background:#FFF8EC;font:900 14px Nunito,sans-serif;color:#3B2417;cursor:grab;touch-action:none}.ok-addcard:focus{outline:3px solid #2F6FDE}.ok-addcard[hidden]{display:none}';
  (document.head||document.documentElement).appendChild(e);})();

/* ═══════════ RIBBON CUTTER (fractions of a unit) ═══════════
   One whole unit as a strip (1 ft, 1 lb, 1 h, 1 m, 1 L). Two modes:
   take: cut the strip into equal parts with the scissors (K._scissors: drag them down across the strip at a tick; the
         ticks are the lcm of round.cuts, e.g. 12 for [2,3,4,6,12]; tap a cut to mend it). When the cuts make equal parts,
         each part shows its small units; tap or drag across parts to take some. Live line: "5 of 6 parts · each part is
         2 in". Optional ask form for the total. (Dec 2026, Porter: no "Cut into …" buttons.)
   name: the strip shows `rate` small-unit marks; shade `shade` of them (tap or drag), write the fraction (part over whole,
         stacked boxes), then cut the strip with the scissors at the marks into bigger equal parts (every part all
         shaded or all plain) and write the simplest form. (No "Parts of …" buttons.)
   round = {name, mode:'take'|'name', text, doneText, rate, big:{unit,name:[one,many]}, small:{unit,name:[one,many]},
            take: num, den, cuts:[…], free (any cut allowed, no wrong-cut hint), ask:{q, units, answer, mistakes:[{v,text}], hint, doneText}
            name: shade, groups:[…], raw:{n,d}, answer:{n,d}, rawMistakes:[{n,d,text}], simpMistakes, hint }
   cfg = { key, rounds, onRound(i, root), onDone(root) } */
function ribbon(root,cfg){
  var rounds=cfg.rounds,key=cfg.key;
  var st=ls(key,null);if(!st||!st.cut||st.cut.length!==rounds.length)st={cur:0,cut:rounds.map(function(){return 0;}),on:rounds.map(function(){return [];}),raw:rounds.map(function(){return false;}),grp:rounds.map(function(){return 0;}),won:rounds.map(function(){return false;}),a:rounds.map(function(){return [];}),fired:false};
  if(!st.cuts||st.cuts.length!==rounds.length)st.cuts=rounds.map(function(){return [];});
  root.classList.add('ok-tool');root.classList.add('ok-ribbon');
  root.innerHTML=(rounds.length>1?'<div class="ok-rounds" role="tablist">'+rounds.map(function(r,i){return '<button type="button" data-i="'+i+'">'+esc(r.name)+'</button>';}).join('')+'</div>':'')+
    '<p class="ok-do" aria-live="polite"></p><div class="ok-row ok-cutbtns"></div><div class="ok-stripbox"><svg class="ok-strip" viewBox="0 0 640 110" role="img"></svg></div>'+
    '<div class="ok-sym" aria-live="polite"></div><div class="ok-ribbon-ask"></div><div class="ok-msg" aria-live="polite"></div>'+
    '<div class="ok-row"><button class="ok-btn ok-reset" type="button">↺ Start over</button></div>';
  var svg=$('.ok-strip',root),btns=$('.ok-cutbtns',root),msg=$('.ok-msg',root),askEl=$('.ok-ribbon-ask',root);
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.innerHTML=t||'';}
  function save(){lsSet(key,st);}
  function nm(u,n){return n===1?u.name[0]:u.name[1];}
  function R(){return rounds[st.cur];}
  function taken(i){return st.on[i].filter(Boolean).length;}
  function win(i){if(st.won[i])return;st.won[i]=true;save();snd.done();if(cfg.onRound)cfg.onRound(i,root);
    if(st.won.every(Boolean)&&!st.fired){st.fired=true;save();if(cfg.onDone)cfg.onDone(root);}render();}
  function frac(n,d){return '<span class="ok-frac"><b>'+n+'</b><i></i><b>'+d+'</b></span>';}
  function per(r){return r.rate/st.cut[st.cur];}
  function setOn(i,k,v){var r=rounds[i];if(st.won[i])return;var arr=st.on[i];if(!!arr[k]===!!v)return;
    if(v&&r.mode==='take'&&!r.free&&taken(i)>=r.num){say('You have '+r.num+' parts already. The top number says how many parts to take.','hint');snd.no();return;}
    if(v&&r.mode==='name'&&taken(i)>=r.shade){say('That is all '+r.shade+' '+nm(r.small,r.shade)+'. The strip is shaded for the whole scrap.','hint');snd.no();return;}
    arr[k]=!!v;snd.click();if(r.mode==='name'&&st.cuts[i].length)settle(i,true);save();render();
    if(r.mode==='take'&&!r.ask&&taken(i)===r.num&&st.cut[i]===r.den)win(i);}
  /* cutting by hand: the scissors' cuts decide the parts */
  function gcd(a,b){return b?gcd(b,a%b):a;}
  function TK(r){if(r.mode==='name')return r.rate;return (r.cuts||[2,3,4,6,12]).reduce(function(a,c){return a*c/gcd(a,c);},1);}
  function settle(i,quiet){var r=rounds[i],T=TK(r),n=K._evenParts(st.cuts[i],T);
    if(r.mode==='take'){st.cut[i]=n;st.on[i]=[];
      if(quiet)return;if(!n)return say(st.cuts[i].length?'Keep cutting: the parts are not all the same size yet. Tap a cut\'s red knob to mend it.':'','hint');
      if(!r.free&&n!==r.den){snd.no();return say((r.cutHint||'Look at the bottom number of the fraction. It tells how many equal parts to cut.')+' Your cuts make '+n+' equal parts.','hint');}
      return say('');}
    if(!st.cuts[i].length){st.grp[i]=0;if(!quiet)say('');return;}
    if(!n){st.grp[i]=0;if(!quiet)say('Keep cutting: the parts are not all the same size yet. Tap a cut\'s red knob to mend it.','hint');return;}
    var g=r.rate/n,ok=true;for(var q=0;q<n;q++){var on=0;for(var m=q*g;m<(q+1)*g;m++)if(st.on[i][m])on++;if(on&&on<g)ok=false;}
    if(!ok){st.grp[i]=0;if(!quiet){snd.no();say('Those parts don\'t fit: the shaded part ends in the middle of a part. Mend the cuts and try another size.','hint');}return;}
    st.grp[i]=g;if(!quiet)say('');}
  function band(){var i=st.cur,r=R();if(st.won[i])return null;if(r.mode==='name'&&!st.raw[i])return null;return {x:20,y:28,w:600,h:46};}
  function cutAt(k){var i=st.cur;if(st.cuts[i].indexOf(k)>=0){say('That mark is already cut. Tap a cut\'s red knob to mend it.','hint');return;}
    st.cuts[i].push(k);snd.split();settle(i);save();render();}
  function mend(k){var i=st.cur;if(st.won[i])return;st.cuts[i]=st.cuts[i].filter(function(c){return c!==k;});snd.click();settle(i);save();render();}
  function drawStrip(){var r=R(),i=st.cur,n=r.rate,W=600,X=20,Y=28,H=46,s='';
    s+='<text x="'+X+'" y="18" font-family="Nunito,sans-serif" font-weight="900" font-size="15" fill="#1E3A6E">1 '+esc(r.big.name[0])+' = '+n+' '+esc(r.small.name[1])+'</text>';
    if(r.mode==='take'){var c=st.cut[i];
      s+='<rect x="'+X+'" y="'+Y+'" width="'+W+'" height="'+H+'" rx="6" fill="#FFF3DE" stroke="#3B2417" stroke-width="3"/>';
      if(!c){s+='<text x="320" y="'+(Y+29)+'" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="16" fill="#6B7290">one whole '+esc(r.big.name[0])+' · cut it with the scissors</text>';}
      else{var pw=W/c,pv=n/c;for(var k=0;k<c;k++){var on=!!st.on[i][k],x=X+k*pw;
          s+='<rect class="ok-part" data-k="'+k+'" x="'+x.toFixed(1)+'" y="'+Y+'" width="'+pw.toFixed(1)+'" height="'+H+'" fill="'+(on?'#6B3FA0':'#FFF3DE')+'" stroke="#3B2417" stroke-width="3" tabindex="0" role="button" aria-label="part '+(k+1)+' of '+c+(on?', taken':'')+'"/>';
          var lab=(Number.isInteger(pv)?pv:Math.round(pv*10)/10)+' '+esc(r.small.unit);
          s+='<text x="'+(x+pw/2).toFixed(1)+'" y="'+(Y+29)+'" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="'+(c>10?12:15)+'" fill="'+(on?'#fff':'#3B2417')+'" pointer-events="none">'+(pw>30?lab:'')+'</text>';}
        s+='<text x="320" y="'+(Y+H+24)+'" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="14" fill="#4A5068">equal parts · tap a part to take it</text>';}
      var TT=TK(r);s+=K._ticks({x:X,y:Y,w:W,h:H},TT,TT>=20?(TT%5?4:5):0)+K._cutLines({x:X,y:Y,w:W,h:H},TT,st.won[i]?[]:st.cuts[i]);
    }else{var g=st.grp[i]||1,parts=n/g,pw2=W/parts,shaded=taken(i);
      // small marks
      for(var m=0;m<n;m++){var on2=!!st.on[i][m],mx=X+m*(W/n),mw=W/n;
        s+='<rect class="ok-mark" data-k="'+m+'" x="'+mx.toFixed(1)+'" y="'+Y+'" width="'+mw.toFixed(1)+'" height="'+H+'" fill="'+(on2?'#2DB87A':'#FFF3DE')+'" stroke="'+(g>1?'#C9BFB0':'#3B2417')+'" stroke-width="'+(g>1?1:(n>30?1:2))+'" tabindex="0" role="button" aria-label="'+esc(r.small.name[0])+' '+(m+1)+(on2?', shaded':'')+'"/>';}
      if(g>1){for(var q=0;q<parts;q++){var qx=X+q*pw2;s+='<rect x="'+qx.toFixed(1)+'" y="'+Y+'" width="'+pw2.toFixed(1)+'" height="'+H+'" fill="none" stroke="#3B2417" stroke-width="3" pointer-events="none"/>';
          if(pw2>34)s+='<text x="'+(qx+pw2/2).toFixed(1)+'" y="'+(Y+H+17)+'" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="12" fill="#4A5068">'+g+' '+esc(r.small.unit)+'</text>';}}
      s+='<rect x="'+X+'" y="'+Y+'" width="'+W+'" height="'+H+'" rx="6" fill="none" stroke="#3B2417" stroke-width="3" pointer-events="none"/>';
      if(st.raw[i]&&!st.won[i])s+=K._cutLines({x:X,y:Y,w:W,h:H},n,st.cuts[i]);
      s+='<text x="320" y="'+(Y+H+(g>1?38:24))+'" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="14" fill="#4A5068">'+(g>1?'equal parts of '+g+' '+esc(r.small.unit):st.raw[i]?'cut the strip into bigger equal parts with the scissors':n+' '+esc(r.small.name[1])+' · tap or drag to shade '+r.shade)+'</text>';}
    svg.innerHTML=s;svg.setAttribute('viewBox','0 0 640 '+(r.mode==='name'&&(st.grp[i]||1)>1?126:110));
    svg.setAttribute('data-rate',r.rate);svg.setAttribute('data-ticks',TK(r));svg.setAttribute('data-band',JSON.stringify({x:X,y:Y,w:W,h:H}));   /* for the plays (test/hand.js) */
    svg.setAttribute('aria-label',r.mode==='take'?'A strip for 1 '+r.big.name[0]+(st.cut[i]?' cut into '+st.cut[i]+' equal parts of '+per(r)+' '+r.small.name[1]+' each, '+taken(i)+' taken.':', not cut yet.'):'A strip for 1 '+r.big.name[0]+' with '+n+' '+r.small.name[1]+' marked, '+taken(i)+' shaded.');}
  function fracForm(id,q){return '<form class="bm-form mk-two ok-fracform" data-f="'+id+'"><span class="mk-two-q">'+q+'</span><span class="ok-frac ok-frac-in"><input type="text" inputmode="numeric" autocomplete="off" aria-label="top number"><i></i><input type="text" inputmode="numeric" autocomplete="off" aria-label="bottom number"></span><span class="bm-u">'+esc(R().big.unit)+'</span><button type="submit" class="ok-btn">Check</button></form>';}
  function render(){var i=st.cur,r=R(),n=r.rate;
    if(rounds.length>1)$$('.ok-rounds button',root).forEach(function(b,k){b.classList.toggle('on',k===i);b.classList.toggle('won',!!st.won[k]);b.setAttribute('aria-selected',k===i);});
    $('.ok-do',root).innerHTML=st.won[i]?'<span class="ok-step" style="background:#1E8C5A">Done</span>'+(r.doneText||''):r.text;
    var showSc=!st.won[i]&&(r.mode==='take'||st.raw[i]);btns.style.display=showSc?'':'none';
    if(showSc&&btns.dataset.m!==r.mode){btns.dataset.m=r.mode;K._scissors(btns,svg,{band:band,T:function(){return TK(R());},cut:cutAt,say:function(t){say(t,'hint');},
      help:r.mode==='take'?'Drag the scissors down across the strip at a tick mark to cut it. Tap a cut\'s red knob to mend it.':'Drag the scissors down across the strip at a mark to cut bigger equal parts. Tap a cut\'s red knob to mend it.'});}
    drawStrip();
    var sym=$('.ok-sym',root),t=taken(i);
    if(r.mode==='take'){var c=st.cut[i];
      sym.innerHTML=!c?'<span class="big">'+frac(r.num,r.den)+' of 1 '+esc(r.big.unit)+'</span><span class="exp">'+(r.free?'Try it any way you like.':'Cut the '+esc(r.big.name[0])+' into equal parts first.')+'</span>':
        '<span class="big">'+t+' of '+c+' parts</span><span class="exp">each part is '+per(r)+' '+nm(r.small,per(r))+(t?' · '+t+' × '+per(r)+' '+esc(r.small.unit):'')+'</span>';}
    else{var g=st.grp[i]||1;
      sym.innerHTML=g===1?'<span class="big">'+t+' of '+n+' '+esc(r.small.name[1])+' shaded</span><span class="exp">'+(st.raw[i]?'Now make bigger equal parts.':'part over whole, both in '+esc(r.small.name[1]))+'</span>':
        '<span class="big">'+(t/g)+' of '+(n/g)+' parts</span><span class="exp">parts of '+g+' '+esc(r.small.name[1])+'</span>';}
    // the ask
    var show='';
    if(r.mode==='take'&&r.ask&&(r.free?st.cut[i]>0:(st.cut[i]===r.den&&t===r.num)))show='ask';
    if(r.mode==='name'&&t===r.shade&&!st.raw[i])show='raw';
    if(r.mode==='name'&&st.raw[i]&&(st.grp[i]||1)>1)show='simp';
    if(st.won[i]&&r.mode==='name')show=(r.answer.n===r.raw.n&&r.answer.d===r.raw.d)?'raw':'simp';
    if(st.won[i]&&r.mode==='take'&&r.ask)show='ask';
    if(askEl.dataset.r!==i+':'+show){askEl.dataset.r=i+':'+show;askEl.innerHTML='';
      if(show==='ask'){var A=r.ask,sa=st.a[i]||[];
        askEl.innerHTML='<form class="bm-form mk-two"><span class="mk-two-q">'+A.q+'</span>'+A.units.map(function(u,k){return '<input type="text" inputmode="numeric" autocomplete="off" aria-label="'+esc(A.q.replace(/<[^>]+>/g,'')+' '+u)+'" value="'+esc(sa[k]||'')+'"><span class="bm-u">'+esc(u)+'</span>';}).join('')+'<button type="submit" class="ok-btn">Check</button></form>';
        var f=$('form',askEl),ins=$$('input',f);if(st.won[i])ins.forEach(function(x){x.disabled=true;});
        f.onsubmit=function(e){e.preventDefault();if(st.won[st.cur])return;var vs=ins.map(function(x){return num(x.value);});st.a[st.cur]=ins.map(function(x){return x.value;});save();
          if(vs.some(function(x){return x==null;}))return say('Type a number first.','hint');
          if(vs.every(function(x,k){return x===A.answer[k];})){ins.forEach(function(x){x.disabled=true;});say(A.doneText||'Yes!','good');win(st.cur);return;}
          snd.no();var mk=(A.mistakes||[]).filter(function(z){return z.v.every(function(x,k){return x===vs[k];});})[0];
          if(mk)return say(mk.text,'hint');say(A.hint||'Count the parts you took. Each one is '+per(R())+' '+R().small.name[1]+'.','hint');};}
      if(show==='raw'||show==='simp'){var simp=show==='simp';
        askEl.innerHTML=fracForm(show,simp?(r.simpQ||'In simplest form, the scrap is'):(r.rawQ||'Part over whole: the scrap is'));
        var f2=$('form',askEl),ii=$$('input',f2),sv=st.a[i]||[];if(sv[simp?2:0]!=null){ii[0].value=sv[simp?2:0]||'';ii[1].value=sv[simp?3:1]||'';}
        if(st.won[i])ii.forEach(function(x){x.disabled=true;});
        f2.onsubmit=function(e){e.preventDefault();var rr=R(),j=st.cur;if(st.won[j])return;var a=num(ii[0].value),d=num(ii[1].value);st.a[j]=st.a[j]||[];st.a[j][simp?2:0]=ii[0].value;st.a[j][simp?3:1]=ii[1].value;save();
          if(a==null||d==null)return say('Type the top number and the bottom number.','hint');
          if(!simp){if(a===rr.raw.n&&d===rr.raw.d){st.raw[j]=true;save();if(rr.answer.n===a&&rr.answer.d===d){ii.forEach(function(x){x.disabled=true;});say(rr.rawDone||('Yes: '+a+' '+rr.small.name[1]+' out of the '+d+' in 1 '+rr.big.name[0]+'. No bigger equal part fits both numbers, so it is already in simplest form.'),'good');win(j);return;}snd.done();say(rr.rawDone||('Yes: '+a+' '+rr.small.name[1]+' out of the '+d+' in 1 '+rr.big.name[0]+'. Now make bigger equal parts to find the simplest form.'),'good');render();return;}
            snd.no();var m1=(rr.rawMistakes||[]).filter(function(z){return z.n===a&&z.d===d;})[0];if(m1)return say(m1.text,'hint');
            if(a===rr.answer.n&&d===rr.answer.d)return say('That is the simplest form, and it is right! First write it the long way: the shaded '+rr.small.name[1]+' over all the '+rr.small.name[1]+' in 1 '+rr.big.name[0]+'.','hint');
            if(d===1)return say('The bottom number is the whole. The whole is 1 '+rr.big.name[0]+', but in '+rr.small.name[1]+': how many '+rr.small.name[1]+' is that?','hint');
            return say(rr.rawHint||('Top: how many '+rr.small.name[1]+' are shaded? Bottom: how many '+rr.small.name[1]+' make the whole '+rr.big.name[0]+'?'),'hint');}
          var g=st.grp[j];
          if(a===rr.answer.n&&d===rr.answer.d){ii.forEach(function(x){x.disabled=true;});say(rr.doneText2||('Yes! '+a+' of '+d+' equal parts. '+rr.raw.n+'/'+rr.raw.d+' and '+a+'/'+d+' name the same amount, and '+a+'/'+d+' is the simplest form.'),'good');win(j);return;}
          snd.no();var m2=(rr.simpMistakes||[]).filter(function(z){return z.n===a&&z.d===d;})[0];if(m2)return say(m2.text,'hint');
          if(a*rr.answer.d===d*rr.answer.n)return say(a+'/'+d+' is equal, but it is not the simplest form yet. Try bigger parts so fewer of them fill the strip.','hint');
          if(d===rr.rate/g&&a!==rr.shade/g)return say('Count the shaded parts on the strip now, not the '+rr.small.name[1]+'.','hint');
          return say(rr.simpHint||('Read the strip: how many parts are shaded, out of how many parts in all?'),'hint');};}}
    if(show==='simp'&&!st.won[i]&&(st.grp[i]||1)>1){/* a bigger group than the one that fits is nudged by the message */}
    var nx=$('.ok-next',root);
    if(st.won[i]&&i<rounds.length-1){if(!nx){nx=document.createElement('button');nx.className='ok-btn ok-next';nx.type='button';nx.textContent='Next →';nx.onclick=function(){st.cur++;save();say('');askEl.dataset.r='';render();};$$('.ok-row',root).pop().appendChild(nx);}}
    else if(nx)nx.remove();}
  // tap a part or mark; drag across several (pointer events)
  var paint=null;
  function hitAt(e){var el=document.elementFromPoint(e.clientX,e.clientY);return el&&svg.contains(el)&&(el.classList.contains('ok-part')||el.classList.contains('ok-mark'))?el:null;}
  svg.style.touchAction='none';
  svg.addEventListener('click',function(e){var l=e.target.closest&&e.target.closest('.ok-cutline');if(l)mend(+l.getAttribute('data-c'));});
  svg.addEventListener('keydown',function(e){var l=e.target.closest&&e.target.closest('.ok-cutline');if(l&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();mend(+l.getAttribute('data-c'));}},true);
  svg.addEventListener('pointerdown',function(e){var el=hitAt(e);if(!el)return;var k=+el.dataset.k,i=st.cur;paint={id:e.pointerId,v:!st.on[i][k],last:k};try{svg.setPointerCapture(e.pointerId);}catch(x){}e.preventDefault();setOn(i,k,paint.v);});
  svg.addEventListener('pointermove',function(e){if(!paint||paint.id!==e.pointerId)return;var el=hitAt(e);if(!el)return;var k=+el.dataset.k;if(k===paint.last)return;paint.last=k;setOn(st.cur,k,paint.v);});
  function end(e){if(paint&&paint.id===e.pointerId)paint=null;}
  svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);
  svg.addEventListener('keydown',function(e){if(e.key!=='Enter'&&e.key!==' ')return;var el=e.target;if(!el.dataset||el.dataset.k==null)return;e.preventDefault();setOn(st.cur,+el.dataset.k,!st.on[st.cur][+el.dataset.k]);});
  if(rounds.length>1)$$('.ok-rounds button',root).forEach(function(b){b.onclick=function(){st.cur=+b.dataset.i;save();say('');askEl.dataset.r='';render();};});
  $('.ok-reset',root).onclick=function(){var i=st.cur;st.cut[i]=0;st.cuts[i]=[];st.on[i]=[];st.raw[i]=false;st.grp[i]=0;st.won[i]=false;st.a[i]=[];save();say('');askEl.dataset.r='';render();};
  render();
  return {state:st};
}
/* ═══════════ MIXED-NUMBER SPLITTER (mixed numbers of a unit) ═══════════
   Whole-unit bars stacked to scale (each bar = 1 big unit = `rate` small units) and one more bar for the fraction part.
   By hand (Dec 2026, Porter: no remote buttons):
   split: a tag like 2 5/6 ft splits into whole units + a fraction of a unit. Drag whole-unit bars from the stack onto the
          shelf until the whole units match (drag one back to the stack to take it off), cut the last bar into equal
          parts with the scissors (K._scissors; ticks = lcm of round.cuts) and take some (tap or drag). Then the round's
          `asks` appear one after another (e.g. "2 5/6 ft = __ ft __ in", then "= __ in").
   group: `total` small units sit on a tape (same scale). Drag the bracket from the start of the tape along it: when it
          holds exactly `rate` units and is let go, they become a whole-unit bar (skip-counting, no division). The
          leftover goes over `rate` on one more bar: whole + stacked fraction boxes. If that fraction is not in simplest
          form, the scissors cut the leftover bar into bigger equal parts at its marks, then the simplest form is asked.
          `startWholes` puts whole bars there already (two-unit form like 5 ft 2 in → 5 1/6 ft).
   round = {name, mode:'split'|'group', text, doneText, rate, big:{unit,name:[one,many]}, small:{unit,name:[one,many]},
            split: w, n, d, cuts:[…], free (any wholes and any cut, no asks), asks:[{q, units, answer, mistakes:[{v,text}], hint, doneText}]
            group: total, startWholes, groups:[…], answer:{w,n,d}, rawMistakes:[{w,n,d,text}], simpMistakes, rawQ, simpQ }
   cfg = { key, rounds, onRound(i, root), onDone(root) } */
function splitter(root,cfg){
  var rounds=cfg.rounds,key=cfg.key,MAXW=7;
  function fresh(){return {cur:0,w:rounds.map(function(r){return r.mode==='group'?(r.startWholes||0):0;}),pile:rounds.map(function(r){return r.total||0;}),cut:rounds.map(function(){return 0;}),on:rounds.map(function(){return [];}),
    ask:rounds.map(function(){return 0;}),raw:rounds.map(function(){return false;}),grp:rounds.map(function(){return 0;}),won:rounds.map(function(){return false;}),a:rounds.map(function(){return {};}),fired:false};}
  var st=ls(key,null);if(!st||!st.pile||st.pile.length!==rounds.length)st=fresh();
  if(!st.cuts||st.cuts.length!==rounds.length)st.cuts=rounds.map(function(){return [];});
  root.classList.add('ok-tool','ok-ribbon','ok-splitter');
  root.innerHTML=(rounds.length>1?'<div class="ok-rounds" role="tablist">'+rounds.map(function(r,i){return '<button type="button" data-i="'+i+'">'+esc(r.name)+'</button>';}).join('')+'</div>':'')+
    '<p class="ok-do" aria-live="polite"></p><div class="ok-sp-tag"></div><div class="ok-row ok-sp-wbtns"></div><div class="ok-row ok-cutbtns"></div>'+
    '<div class="ok-stripbox"><svg class="ok-strip" viewBox="0 0 640 120" role="img"></svg></div>'+
    '<div class="ok-sym" aria-live="polite"></div><div class="ok-ribbon-ask ok-sp-ask"></div><div class="ok-msg" aria-live="polite"></div>'+
    '<div class="ok-row"><button class="ok-btn ok-reset" type="button">↺ Start over</button></div>';
  var svg=$('.ok-strip',root),wb=$('.ok-sp-wbtns',root),btns=$('.ok-cutbtns',root),msg=$('.ok-msg',root),askEl=$('.ok-sp-ask',root),tagEl=$('.ok-sp-tag',root);
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.innerHTML=t||'';}
  function save(){lsSet(key,st);}
  function nm(u,n){return n===1?u.name[0]:u.name[1];}
  function R(){return rounds[st.cur];}
  function taken(i){return st.on[i].filter(Boolean).length;}
  function frac(n,d){return '<span class="ok-frac"><b>'+n+'</b><i></i><b>'+d+'</b></span>';}
  function mixed(w,n,d,u){return '<span class="ok-mixed">'+(w?'<b>'+w+'</b>':'')+(n?frac(n,d):'')+' '+esc(u)+'</span>';}
  function gcd(a,b){return b?gcd(b,a%b):a;}
  function leftover(i){return st.pile[i];}
  function win(i){if(st.won[i])return;st.won[i]=true;save();snd.done();if(cfg.onRound)cfg.onRound(i,root);
    if(st.won.every(Boolean)&&!st.fired){st.fired=true;save();if(cfg.onDone)cfg.onDone(root);}render();}
  function ready(i){var r=rounds[i];return r.mode==='split'&&!r.free&&st.w[i]===r.w&&st.cut[i]===r.d&&taken(i)===r.n;}
  function addWhole(dx){var i=st.cur,r=R();if(st.won[i])return;var v=st.w[i]+dx;
    if(v<0)return;if(v>(r.free?6:r.w)){snd.no();say('The tag has only '+r.w+' whole '+nm(r.big,r.w)+'. The rest is the fraction part, on the last bar.','hint');return;}
    st.w[i]=v;save();snd.click();say('');render();}
  /* the scissors' cuts decide the parts of the last bar */
  function TK(r){if(r.mode==='group')return r.rate;return (r.cuts||[2,3,4,6,12]).reduce(function(a,c){return a*c/gcd(a,c);},1);}
  function settle(i,quiet){var r=rounds[i],T=TK(r),n=K._evenParts(st.cuts[i],T);
    if(r.mode==='split'){st.cut[i]=n;st.on[i]=[];if(quiet)return;
      if(!n)return say(st.cuts[i].length?'Keep cutting: the parts are not all the same size yet. Tap a cut\'s red knob to mend it.':'','hint');
      if(!r.free&&n!==r.d){snd.no();return say((r.cutHint||'Look at the bottom number of the fraction. It tells how many equal parts to cut the last '+r.big.name[0]+' into.')+' Your cuts make '+n+' equal parts.','hint');}
      return say('');}
    if(!st.cuts[i].length){st.grp[i]=0;return;}
    if(!n){st.grp[i]=0;if(!quiet)say('Keep cutting: the parts are not all the same size yet. Tap a cut\'s red knob to mend it.','hint');return;}
    var g=r.rate/n,lo=st.pile[i];
    if(lo%g){st.grp[i]=0;if(!quiet){snd.no();say('Those parts don\'t fit: the leftover ends in the middle of a part. Mend the cuts and try another size.','hint');}return;}
    st.grp[i]=g;if(!quiet)say('');}
  var BX=60,BW=560,BH0=32,BG=8,BY0=26;
  function band(){var i=st.cur,r=R();if(st.won[i])return null;var y=BY0+st.w[i]*(BH0+BG);
    if(r.mode==='split')return {x:BX,y:y,w:BW,h:BH0};
    if(st.raw[i]&&st.pile[i]<r.rate)return {x:BX,y:y,w:BW,h:BH0};return null;}
  function cutAt(k){var i=st.cur;if(st.cuts[i].indexOf(k)>=0){say('That mark is already cut. Tap a cut\'s red knob to mend it.','hint');return;}st.cuts[i].push(k);snd.split();settle(i);save();render();}
  function mend(k){var i=st.cur;if(st.won[i])return;st.cuts[i]=st.cuts[i].filter(function(c){return c!==k;});snd.click();settle(i);save();render();}
  function setOn(i,k,v){var r=rounds[i];if(st.won[i]||r.mode!=='split')return;var arr=st.on[i];if(!!arr[k]===!!v)return;
    if(v&&!r.free&&taken(i)>=r.n){say('You have '+r.n+' parts already. The top number says how many parts to take.','hint');snd.no();return;}
    arr[k]=!!v;snd.click();save();render();}
  function markOff(){var i=st.cur,r=R();if(st.won[i])return;
    if(st.pile[i]<r.rate){snd.no();say('Only '+st.pile[i]+' '+nm(r.small,st.pile[i])+' are left: not enough for another whole '+r.big.name[0]+'. They are the leftover.','hint');return;}
    st.pile[i]-=r.rate;st.w[i]++;save();snd.merge();say(st.pile[i]<r.rate?(st.pile[i]?st.pile[i]+' '+nm(r.small,st.pile[i])+' left over: not enough for another whole '+r.big.name[0]+'.':'No '+r.small.name[1]+' left over.'):'');render();}

  function bar(s,x,y,w,h,fill,label,lc){s.push('<rect x="'+x.toFixed(1)+'" y="'+y+'" width="'+w.toFixed(1)+'" height="'+h+'" rx="5" fill="'+fill+'" stroke="#3B2417" stroke-width="3"/>');
    if(label)s.push('<text x="'+(x+w/2).toFixed(1)+'" y="'+(y+h/2+5)+'" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="15" fill="'+(lc||'#fff')+'" pointer-events="none">'+label+'</text>');}
  function drawStrip(){var r=R(),i=st.cur,n=r.rate,W=560,X=60,BH=32,G=8,s=[],y=26;
    s.push('<text x="20" y="18" font-family="Nunito,sans-serif" font-weight="900" font-size="15" fill="#1E3A6E">Each bar is 1 '+esc(r.big.name[0])+' = '+n+' '+esc(r.small.name[1])+'</text>');
    // whole-unit bars
    for(var k=0;k<st.w[i];k++){s.push('<text x="20" y="'+(y+BH/2+5)+'" font-family="Nunito,sans-serif" font-weight="900" font-size="14" fill="#3B2417">1 '+esc(r.big.unit)+'</text>');
      bar(s,X,y,W,BH,'#1F8FB4',n+' '+esc(r.small.unit));
      if(r.mode==='split'&&!st.won[i])s.push('<rect class="ok-wbar" data-drag="wback" x="'+X+'" y="'+y+'" width="'+W+'" height="'+BH+'" fill="transparent" style="cursor:grab;touch-action:none" tabindex="0" role="button" aria-label="A whole '+esc(r.big.name[0])+' bar. Drag it back to the stack to take it off, or press Enter."/>');
      y+=BH+G;}
    if(r.mode==='split'){var c=st.cut[i];
      s.push('<text x="20" y="'+(y+BH/2+5)+'" font-family="Nunito,sans-serif" font-weight="900" font-size="14" fill="#C2601F">part</text>');
      if(!c){bar(s,X,y,W,BH,'#FFF3DE','one more '+esc(r.big.name[0])+' · cut it with the scissors','#6B7290');}
      else{var pw=W/c,pv=n/c;for(var q=0;q<c;q++){var on=!!st.on[i][q],px=X+q*pw;
          s.push('<rect class="ok-part" data-k="'+q+'" x="'+px.toFixed(1)+'" y="'+y+'" width="'+pw.toFixed(1)+'" height="'+BH+'" fill="'+(on?'#6B3FA0':'#FFF3DE')+'" stroke="#3B2417" stroke-width="3" tabindex="0" role="button" aria-label="part '+(q+1)+' of '+c+(on?', taken':'')+'"/>');
          if(pw>30)s.push('<text x="'+(px+pw/2).toFixed(1)+'" y="'+(y+BH/2+5)+'" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="'+(c>10?12:14)+'" fill="'+(on?'#fff':'#3B2417')+'" pointer-events="none">'+(Number.isInteger(pv)?pv:Math.round(pv*10)/10)+' '+esc(r.small.unit)+'</text>');}}
      var TT=TK(r);s.push(K._ticks({x:X,y:y,w:W,h:BH},TT,TT>=20?(TT%5?4:5):0));if(!st.won[i])s.push(K._cutLines({x:X,y:y,w:W,h:BH},TT,st.cuts[i]));
      y+=BH+G;}
    else{var lo=st.pile[i],mw=W/n;
      if(lo>=n){ // the tape of small units still to mark off, wrapped at one big unit per row (same scale)
        if(st.won[i])s.push('<text x="20" y="'+(y+BH/2+5)+'" font-family="Nunito,sans-serif" font-weight="900" font-size="14" fill="#2DB87A">tape</text>');   /* the bracket stands in that spot while there is work to do */
        for(var m=0;m<lo;m++){var row=Math.floor(m/n),col=m%n,inB=m<brk;s.push('<rect class="ok-tape" data-m="'+m+'" x="'+(X+col*mw).toFixed(1)+'" y="'+(y+row*(BH+G))+'" width="'+mw.toFixed(1)+'" height="'+BH+'" fill="'+(inB?'#F2B705':'#2DB87A')+'" stroke="'+(n>30?'#1E8C5A':'#3B2417')+'" stroke-width="'+(n>30?0.6:1.5)+'"/>');}
        /* the bracket: grab it at the start of the tape and drag it along */
        if(!st.won[i])s.push('<g class="ok-bracket" style="cursor:grab;touch-action:none" tabindex="0" role="button" aria-label="The bracket. Drag it along the tape until it holds one whole '+esc(r.big.name[0])+', then let go. Enter marks off the next whole."><rect x="'+(X-26)+'" y="'+(y-4)+'" width="22" height="'+(BH+8)+'" rx="5" fill="#FFF1BF" stroke="#B88600" stroke-width="2"/><text x="'+(X-15)+'" y="'+(y+BH/2+6)+'" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="16" fill="#8A6400" pointer-events="none">[</text></g>');
        if(brk)s.push('<text x="'+(X+W/2)+'" y="'+(y-6)+'" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="13" fill="#8A6400">the bracket holds '+brk+' '+esc(nm(r.small,brk))+'</text>');
        s.push('<text x="'+(X+W/2)+'" y="'+(y+Math.ceil(lo/n)*(BH+G)+10)+'" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="13" fill="#4A5068">'+lo+' '+esc(r.small.name[1])+' to mark off</text>');
        y+=Math.ceil(lo/n)*(BH+G)+16;}
      else{ // the leftover over one whole unit
        var g=st.grp[i]||1;s.push('<text x="20" y="'+(y+BH/2+5)+'" font-family="Nunito,sans-serif" font-weight="900" font-size="14" fill="#C2601F">part</text>');
        for(var m2=0;m2<n;m2++){var sh=m2<lo;s.push('<rect x="'+(X+m2*mw).toFixed(1)+'" y="'+y+'" width="'+mw.toFixed(1)+'" height="'+BH+'" fill="'+(sh?'#2DB87A':'#FFF3DE')+'" stroke="'+(g>1?'#C9BFB0':'#3B2417')+'" stroke-width="'+(g>1||n>30?0.8:1.5)+'"/>');}
        if(g>1)for(var q2=0;q2<n/g;q2++)s.push('<rect x="'+(X+q2*g*mw).toFixed(1)+'" y="'+y+'" width="'+(g*mw).toFixed(1)+'" height="'+BH+'" fill="none" stroke="#3B2417" stroke-width="3" pointer-events="none"/>');
        if(st.raw[i]&&!st.won[i])s.push(K._cutLines({x:X,y:y,w:W,h:BH},n,st.cuts[i]));
        s.push('<rect x="'+X+'" y="'+y+'" width="'+W+'" height="'+BH+'" rx="5" fill="none" stroke="#3B2417" stroke-width="3"/>');
        s.push('<text x="'+(X+W/2)+'" y="'+(y+BH+17)+'" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="13" fill="#4A5068">'+(g>1?'equal parts of '+g+' '+esc(r.small.unit):lo+' of the '+n+' '+esc(r.small.name[1])+' in one more '+esc(r.big.name[0]))+'</text>');
        y+=BH+26;}}
    svg.innerHTML=s.join('');svg.setAttribute('viewBox','0 0 640 '+Math.max(80,y));
    svg.setAttribute('data-rate',r.rate);svg.setAttribute('data-ticks',TK(r));var bb0=band();if(bb0)svg.setAttribute('data-band',JSON.stringify(bb0));   /* for the plays (test/hand.js) */
    svg.setAttribute('aria-label',st.w[i]+' whole '+nm(r.big,st.w[i])+(r.mode==='split'?(st.cut[i]?' and one more '+r.big.name[0]+' cut into '+st.cut[i]+' equal parts, '+taken(i)+' taken':' and one more '+r.big.name[0]+', not cut yet'):', '+st.pile[i]+' '+r.small.name[1]+(st.pile[i]>=r.rate?' still to mark off':' left over')));}
  function mixForm(id,q,unit){return '<form class="bm-form mk-two ok-fracform ok-mixform" data-f="'+id+'"><span class="mk-two-q">'+q+'</span><input type="text" inputmode="numeric" autocomplete="off" class="ok-mix-w" aria-label="whole '+esc(R().big.name[1])+'"><span class="ok-frac ok-frac-in"><input type="text" inputmode="numeric" autocomplete="off" aria-label="top number"><i></i><input type="text" inputmode="numeric" autocomplete="off" aria-label="bottom number"></span><span class="bm-u">'+esc(unit)+'</span><button type="submit" class="ok-btn">Check</button></form>';}
  function render(){var i=st.cur,r=R(),n=r.rate;
    if(rounds.length>1)$$('.ok-rounds button',root).forEach(function(b,k){b.classList.toggle('on',k===i);b.classList.toggle('won',!!st.won[k]);b.setAttribute('aria-selected',k===i);});
    $('.ok-do',root).innerHTML=st.won[i]?'<span class="ok-step" style="background:#1E8C5A">Done</span>'+(r.doneText||''):r.text;
    // the tag, split on a bond
    if(r.mode==='split')tagEl.innerHTML='<span class="ok-sp-whole">'+mixed(r.w,r.n,r.d,r.big.unit)+'</span><span class="ok-sp-legs" aria-hidden="true">⟋ ⟍</span><span class="ok-sp-parts"><span>'+r.w+' '+esc(r.big.unit)+'</span><span>'+frac(r.n,r.d)+' '+esc(r.big.unit)+'</span></span>';
    else tagEl.innerHTML='<span class="ok-sp-whole">'+(r.startWholes?r.startWholes+' '+esc(r.big.unit)+' '+r.total+' '+esc(r.small.unit):r.total+' '+esc(r.small.unit))+'</span><span class="ok-sp-legs" aria-hidden="true">⟋ ⟍</span><span class="ok-sp-parts"><span>whole '+esc(r.big.name[1])+'</span><span>leftover</span></span>';
    var w=(!st.won[i]&&r.mode==='split')?'<span class="ok-wstack" data-drop="stack"><span class="ok-wbar-src" data-drag="wbar" tabindex="0" role="button" aria-label="A whole '+esc(r.big.name[0])+' bar. Drag it onto the shelf, or press Enter.">1 '+esc(r.big.unit)+' · '+n+' '+esc(r.small.unit)+'</span><span class="ok-scissors-h">Drag a whole-'+esc(r.big.name[0])+' bar onto the shelf. Drag one back here to take it off.</span></span>':'';
    if(wb.dataset.w!==w){wb.dataset.w=w;wb.innerHTML=w;}wb.style.display=w?'':'none';
    var showSc=!st.won[i]&&(r.mode==='split'||(st.raw[i]&&st.pile[i]<n&&!(gcd(st.pile[i],n)===1||st.pile[i]===0)));btns.style.display=showSc?'':'none';
    if(showSc&&btns.dataset.m!==r.mode+i){btns.dataset.m=r.mode+i;K._scissors(btns,svg,{band:band,T:function(){return TK(R());},cut:cutAt,say:function(t){say(t,'hint');},
      help:r.mode==='split'?'Drag the scissors down across the last bar at a tick mark to cut it. Tap a cut\'s red knob to mend it.':'Drag the scissors down across the leftover bar at a mark to cut bigger equal parts. Tap a cut\'s red knob to mend it.'});}
    drawStrip();
    var sym=$('.ok-sym',root),t=taken(i);
    if(r.mode==='split'){var c=st.cut[i];
      sym.innerHTML='<span class="big">'+st.w[i]+' whole '+nm(r.big,st.w[i])+(c?' + '+t+' of '+c+' parts':'')+'</span><span class="exp">'+(st.w[i]?'each whole '+r.big.name[0]+' is '+n+' '+r.small.name[1]:'add the whole '+r.big.name[1]+' first')+(c?' · each part is '+(n/c)+' '+nm(r.small,n/c):'')+'</span>';}
    else{var g=st.grp[i]||1,lo=st.pile[i];
      sym.innerHTML=lo>=n?'<span class="big">'+st.w[i]+' whole '+nm(r.big,st.w[i])+' marked off</span><span class="exp">'+lo+' '+r.small.name[1]+' still on the tape</span>':
        '<span class="big">'+st.w[i]+' whole '+nm(r.big,st.w[i])+' + '+(g>1?(lo/g)+' of '+(n/g)+' parts':lo+' of '+n+' '+r.small.name[1])+'</span><span class="exp">'+(g>1?'parts of '+g+' '+r.small.name[1]:'the leftover over the whole '+r.big.name[0]+', in '+r.small.name[1])+'</span>';}
    // the ask
    var show='';
    if(r.mode==='split'&&(ready(i)||st.won[i])&&r.asks)show='ask'+Math.min(st.ask[i],r.asks.length-1);
    if(r.mode==='group'&&st.pile[i]<n){var simpleRaw=gcd(st.pile[i],n)===1||st.pile[i]===0;
      show=!st.raw[i]?'raw':st.won[i]?(simpleRaw?'raw':'simp'):(st.grp[i]||1)>1?'simp':'wait';}
    if(askEl.dataset.r!==i+':'+show){askEl.dataset.r=i+':'+show;askEl.innerHTML='';
      if(show.indexOf('ask')===0){var A=r.asks[+show.slice(3)],sa=st.a[i]['k'+show]||[];
        askEl.innerHTML='<form class="bm-form mk-two"><span class="mk-two-q">'+A.q+'</span>'+A.units.map(function(u,k){return '<input type="text" inputmode="numeric" autocomplete="off" aria-label="'+esc(A.q.replace(/<[^>]+>/g,'')+' '+u)+'" value="'+esc(sa[k]||'')+'"><span class="bm-u">'+esc(u)+'</span>';}).join('')+'<button type="submit" class="ok-btn">Check</button></form>';
        var f=$('form',askEl),ins=$$('input',f),ai=+show.slice(3);if(st.won[i]||st.ask[i]>ai)ins.forEach(function(x){x.disabled=true;});
        f.onsubmit=function(e){e.preventDefault();var j=st.cur;if(st.won[j])return;var vs=ins.map(function(x){return num(x.value);});st.a[j]['k'+show]=ins.map(function(x){return x.value;});save();
          if(vs.some(function(x){return x==null;}))return say(ins.length>1?'Type a number in each box.':'Type a number first.','hint');
          if(vs.every(function(x,k){return x===A.answer[k];})){ins.forEach(function(x){x.disabled=true;});say(A.doneText||'Yes!','good');
            if(ai<r.asks.length-1){st.ask[j]=ai+1;save();snd.done();askEl.dataset.r='';render();say(A.doneText||'Yes!','good');return;}
            st.ask[j]=r.asks.length;save();win(j);return;}
          snd.no();var m=(A.mistakes||[]).filter(function(z){return z.v.every(function(x,k){return x===vs[k];});})[0];
          if(m)return say(m.text,'hint');say(A.hint||'Count the whole '+R().big.name[1]+' and the parts you took.','hint');};
        // earlier asks of this round stay on screen, filled in
        for(var pa=ai-1;pa>=0;pa--){var P=r.asks[pa],sv=st.a[i]['kask'+pa]||P.answer;var old2=document.createElement('div');old2.className='ok-sp-old';
          old2.innerHTML='<div class="bm-form mk-two"><span class="mk-two-q">'+P.q+'</span>'+P.units.map(function(u,k){return '<input type="text" disabled value="'+esc(sv[k]!=null?sv[k]:P.answer[k])+'"><span class="bm-u">'+esc(u)+'</span>';}).join('')+'</div>';askEl.insertBefore(old2,askEl.firstChild);}}
      if(show==='raw'||show==='simp'){var simp=show==='simp',lo2=st.pile[i];
        askEl.innerHTML=mixForm(show,simp?(r.simpQ||'In simplest form:'):(r.rawQ||'Whole '+r.big.name[1]+', then the leftover over '+n+':'),r.big.unit);
        var f2=$('form',askEl),ii=$$('input',f2),sv2=st.a[i][show]||[];ii.forEach(function(x,k){x.value=sv2[k]||'';});
        if(st.won[i]){ii.forEach(function(x){x.disabled=true;});var ans=simp?[r.answer.w,r.answer.n,r.answer.d]:[st.w[i],lo2,n];ii.forEach(function(x,k){x.value=ans[k];});}
        else if(simp){var o=document.createElement('div');o.className='ok-sp-old';o.innerHTML='<div class="bm-form mk-two"><span class="mk-two-q">'+(r.rawQ||'Whole '+r.big.name[1]+', then the leftover over '+n+':')+'</span><span class="ok-mixed"><b>'+st.w[i]+'</b>'+frac(lo2,n)+' '+esc(r.big.unit)+'</span></div>';askEl.insertBefore(o,askEl.firstChild);}
        f2.onsubmit=function(e){e.preventDefault();var rr=R(),j=st.cur;if(st.won[j])return;var v=ii.map(function(x){return num(x.value);});st.a[j][show]=ii.map(function(x){return x.value;});save();
          if(v.some(function(x){return x==null;}))return say('Type the whole number, the top number and the bottom number.','hint');
          var lo3=st.pile[j],wh=st.w[j],A2=rr.answer;
          if(!simp){if(v[0]===wh&&v[1]===lo3&&v[2]===rr.rate){st.raw[j]=true;save();
              if(gcd(lo3,rr.rate)===1||lo3===0){ii.forEach(function(x){x.disabled=true;});say(rr.rawDone||('Yes: '+wh+' whole '+nm(rr.big,wh)+' and '+lo3+' '+nm(rr.small,lo3)+' out of the '+rr.rate+' in one more '+rr.big.name[0]+'. No bigger equal part fits both numbers, so it is already in simplest form.'),'good');win(j);return;}
              snd.done();say(rr.rawDone||('Yes: '+wh+' whole '+nm(rr.big,wh)+' and '+lo3+' out of '+rr.rate+'. Now make bigger equal parts to find the simplest form.'),'good');askEl.dataset.r='';render();return;}
            snd.no();var m1=(rr.rawMistakes||[]).filter(function(z){return z.w===v[0]&&z.n===v[1]&&z.d===v[2];})[0];if(m1)return say(m1.text,'hint');
            if(v[0]===A2.w&&v[1]===A2.n&&v[2]===A2.d)return say('That is the simplest form, and it is right! First write the leftover the long way: the '+rr.small.name[1]+' left over, out of the '+rr.rate+' in one whole '+rr.big.name[0]+'.','hint');
            if(v[0]!==wh)return say('The whole number is how many whole '+rr.big.name[1]+' you marked off: count the blue bars.','hint');
            if(v[2]===1||v[2]===rr.total||v[2]!==rr.rate)return say('The bottom number is the whole: one '+rr.big.name[0]+', written in '+rr.small.name[1]+'. How many '+rr.small.name[1]+' make 1 '+rr.big.name[0]+'?','hint');
            return say('Top: how many '+rr.small.name[1]+' are left over (green on the last bar)?','hint');}
          if(v[0]===A2.w&&v[1]===A2.n&&v[2]===A2.d){ii.forEach(function(x){x.disabled=true;});say(rr.doneText2||('Yes! '+A2.w+' and '+A2.n+' of '+A2.d+' equal parts. That is the simplest form.'),'good');win(j);return;}
          snd.no();var m2=(rr.simpMistakes||[]).filter(function(z){return z.w===v[0]&&z.n===v[1]&&z.d===v[2];})[0];if(m2)return say(m2.text,'hint');
          if(v[0]!==A2.w)return say('The whole '+rr.big.name[1]+' stay the same: '+wh+'. Only the leftover gets simpler.','hint');
          if(v[1]*A2.d===v[2]*A2.n)return say(frac(v[1],v[2])+' is equal, but it is not the simplest form yet. Try bigger parts so fewer of them fill the bar.','hint');
          return say('Read the last bar: how many parts are green, out of how many parts in all?','hint');};}}
    var nx=$('.ok-next',root);
    if(st.won[i]&&i<rounds.length-1){if(!nx){nx=document.createElement('button');nx.className='ok-btn ok-next';nx.type='button';nx.textContent='Next →';nx.onclick=function(){st.cur++;save();say('');askEl.dataset.r='';render();};$$('.ok-row',root).pop().appendChild(nx);}}
    else if(nx)nx.remove();}
  // tap a part; drag across several (pointer events)
  var paint=null;
  function hitAt(e){var el=document.elementFromPoint(e.clientX,e.clientY);return el&&svg.contains(el)&&el.classList.contains('ok-part')?el:null;}
  svg.style.touchAction='none';
  svg.addEventListener('click',function(e){var l=e.target.closest&&e.target.closest('.ok-cutline');if(l)mend(+l.getAttribute('data-c'));});
  /* the bracket along the tape: it holds every unit from the start of the tape up to the hand */
  var brk=0,bd=null;
  svg.addEventListener('pointerdown',function(e){var g=e.target.closest&&e.target.closest('.ok-bracket');if(!g)return;e.preventDefault();e.stopPropagation();
    try{svg.setPointerCapture(e.pointerId);}catch(x){}bd={id:e.pointerId};},true);
  svg.addEventListener('pointermove',function(e){if(!bd||e.pointerId!==bd.id)return;var el=document.elementFromPoint(e.clientX,e.clientY),t=el&&el.closest&&el.closest('.ok-tape');
    var nb=t?(+t.getAttribute('data-m')+1):brk;if(nb!==brk){brk=nb;drawStrip();}});
  function bEnd(e){if(!bd||e.pointerId!==bd.id)return;bd=null;var i=st.cur,r=R(),h=brk;brk=0;
    if(!h){drawStrip();return;}
    if(h===r.rate){markOff();return;}
    snd.no();drawStrip();say('The bracket held '+h+' '+nm(r.small,h)+'. One whole '+r.big.name[0]+' is exactly '+r.rate+' '+r.small.name[1]+'. Drag it again.','hint');}
  svg.addEventListener('pointerup',bEnd);svg.addEventListener('pointercancel',bEnd);
  svg.addEventListener('keydown',function(e){var t=e.target;if(!(e.key==='Enter'||e.key===' '))return;
    if(t.closest&&t.closest('.ok-bracket')){e.preventDefault();markOff();}
    else if(t.closest&&t.closest('.ok-cutline')){e.preventDefault();e.stopPropagation();mend(+t.closest('.ok-cutline').getAttribute('data-c'));}
    else if(t.closest&&t.closest('.ok-wbar')){e.preventDefault();e.stopPropagation();addWhole(-1);}},true);
  if(K._u13){K._u13.style();root.querySelector('.ok-stripbox').setAttribute('data-drop','shelf');
    K._u13.dnd(root,{ghost:function(el){var g=document.createElement('span');g.className='ok-wbar-src';g.textContent='1 '+R().big.unit;return g;},
      drop:function(el,t){var w=el.getAttribute('data-drag'),to=t&&t.getAttribute('data-drop');
        if(w==='wbar'){if(to==='shelf')addWhole(1);}else if(w==='wback'){if(to!=='shelf')addWhole(-1);}},
      key:function(el){if(el.getAttribute('data-drag')==='wbar')addWhole(1);}});}
  svg.addEventListener('pointerdown',function(e){var el=hitAt(e);if(!el)return;var k=+el.dataset.k,i=st.cur;paint={id:e.pointerId,v:!st.on[i][k],last:k};try{svg.setPointerCapture(e.pointerId);}catch(x){}e.preventDefault();setOn(i,k,paint.v);});
  svg.addEventListener('pointermove',function(e){if(!paint||paint.id!==e.pointerId)return;var el=hitAt(e);if(!el)return;var k=+el.dataset.k;if(k===paint.last)return;paint.last=k;setOn(st.cur,k,paint.v);});
  function end(e){if(paint&&paint.id===e.pointerId)paint=null;}
  svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);
  svg.addEventListener('keydown',function(e){if(e.key!=='Enter'&&e.key!==' ')return;var el=e.target;if(!el.dataset||el.dataset.k==null)return;e.preventDefault();setOn(st.cur,+el.dataset.k,!st.on[st.cur][+el.dataset.k]);});
  if(rounds.length>1)$$('.ok-rounds button',root).forEach(function(b){b.onclick=function(){st.cur=+b.dataset.i;save();say('');askEl.dataset.r='';render();};});
  $('.ok-reset',root).onclick=function(){var i=st.cur,r=R();st.w[i]=r.mode==='group'?(r.startWholes||0):0;st.pile[i]=r.total||0;st.cut[i]=0;st.cuts[i]=[];st.on[i]=[];st.ask[i]=0;st.raw[i]=false;st.grp[i]=0;st.won[i]=false;st.a[i]={};save();say('');askEl.dataset.r='';render();};
  render();
  return {state:st};
}
K.splitter=splitter;K.ribbon=ribbon;K.clock=clock;K.pour=pour;K.scale=scale;K.unitMat=unitMat;K.tradeMat=tradeMat;K.stamps=stamps;K.barModel=barModel;K.numberBond=numberBond;K.mentalMath=mentalMath;K.challenge=challenge;
})(OAOKit);

/* ═══ OAO MATH KIT, part 3 · Area Grid (Nov 2026, Unit 11) ═══
   Square tiles on a grid, the way Dimensions draws area: a plain panel outline, side lengths on dimension lines OUTSIDE the
   shape (← 1 ft 6 in →), unit tiles that students lay with their own hand (tap a square, or drag across squares).
   It looks like the library's Color Tiles: white grid squares, plain yellow tiles (#F2B705). The tile count never shows
   rows × columns for the student; they do that part.
   cfg = { key, unit:{s:'in',one:'inch',many:'inches'}, cols, rows, rect:{x,y,w,h} (in squares), dimW, dimH (labels; '?' allowed),
           split:{at, labels:['1 ft','6 in']}, mode:'cover'|'edge'|'free', showCount:true, todo:'one line of directions',
           check:(shape)=>({ok, text}) (free mode; shape = {n, w, h, rect}), record:true + need:n (free mode: collect different rectangles),
           ask:[{q, unit, answer, accept:[…], mistakes:[{v, text}], hint}], goalText, doneText, onGoal(root), onDone(root) }
   mode:'rows' (4.11.02, a missing side): the width is fixed (cols) and the other side is unknown. Students lay rows of the width
   until all n tiles are used (cfg.n), then count the rows. The outline grows with the rows they build, the unknown side shows
   cfg.dimH ('? ft'). A tile stack above the floor holds a row of tiles the width of the floor: drag it onto the floor and it
   slides in under the last full row; grab the grip beside the bottom row (⠿) and drag that row off the floor to lift it
   (Dec 2026: no buttons operate the floor). The count says tiles laid and left.
   It never shows the number of rows. areaText:'Area = 98 sq in' writes a given area inside the outline (Dimensions' picture). */
(function(K){
'use strict';
var snd=K._snd,ls=K._ls,lsSet=K._lsSet,fmt=K.fmt;
var NS='http://www.w3.org/2000/svg',TILE='#F2B705',TILE_D='#B98A00',LINE='#D9DEEA',NAVY='#0E1C42';
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function num(v){var t=String(v==null?'':v).replace(/[,\s]/g,'');return t===''||isNaN(+t)?null:+t;}
function S(tag,a,p){var e=document.createElementNS(NS,tag);for(var k in a){if(k==='text')e.textContent=a[k];else e.setAttribute(k,a[k]);}if(p)p.appendChild(e);return e;}
function agStyle(){if(document.getElementById('ag-style'))return;var e=document.createElement('style');e.id='ag-style';
  e.textContent='.ag-stack{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:6px 0 4px;padding:6px 10px;border:2px dashed #F2D27A;background:#FFFBEF;border-radius:10px;font:800 13px Nunito,sans-serif;color:#0E1C42}'
   +'.ag-stack.dz-hot{background:#FFF1BF}.ag-stack-n{color:#9E4552}'
   +'.ag-rowbar{display:inline-flex;gap:2px;padding:3px;border-radius:6px;cursor:grab;touch-action:none;min-height:16px}.ag-rowbar:focus{outline:3px solid #2F6FDE}'
   +'.ag-rowbar i{display:inline-block;background:#F2B705;border:1.2px solid #B98A00;border-radius:3px}.ag-rowbar.empty{opacity:.55}'
   +'.ag-wrap.dz-hot .ag-svg{outline:3px dashed #F2B705;outline-offset:2px}.ag-grip:focus rect{stroke:#2F6FDE;stroke-width:3}';
  document.head.appendChild(e);}
function areaGrid(root,cfg){
  var U=cfg.unit||{s:'',one:'unit',many:'units'},C=cfg.cols,Rw=cfg.rows,rect=cfg.rect||{x:0,y:0,w:C,h:Rw},mode=cfg.mode||'cover';
  var ROWS=mode==='rows',N=cfg.n||0;
  var st=ls(cfg.key,null)||{t:{},a:{},ok:{},found:[],goal:false,done:false};st.t=st.t||{};st.a=st.a||{};st.ok=st.ok||{};st.found=st.found||[];
  var cur={x:rect.x,y:rect.y},asks=cfg.ask||[];
  root.classList.add('ok-tool','ag');
  if(ROWS&&K._u13)K._u13.style();agStyle();
  root.innerHTML=(cfg.todo?'<p class="ok-do">'+cfg.todo+'</p>':'')+(ROWS?'<div class="ag-stack" data-drop="stack"><span class="ag-stack-h">🧱 Tile stack</span><span class="ag-rowbar" data-drag="row" tabindex="0" role="button" aria-label="A row of tiles from the stack. Drag it onto the floor, or press Enter to lay it."></span><span class="ag-stack-n"></span></div>':'')+'<div class="ag-wrap"'+(ROWS?' data-drop="floor"':'')+'><svg class="ag-svg" tabindex="0" role="application" aria-label="Grid of 1-'+esc(U.one)+' squares. Tap a square to lay a tile, or drag across squares. Arrow keys move, Space lays or lifts a tile."></svg></div>'+
    '<div class="ok-sym ag-sym" aria-live="polite"></div>'+(cfg.record?'<div class="ag-found"></div>':'')+
    (asks.length?'<div class="ag-asks">'+asks.map(function(q,i){return '<form class="ag-ask" data-i="'+i+'"><label>'+q.q+' <input type="text" inputmode="numeric" autocomplete="off" aria-label="'+esc(String(q.q).replace(/<[^>]+>/g,''))+'" value="'+esc(st.a[i]||'')+'"> <span class="ag-u">'+esc(q.unit||'')+'</span></label> <button class="ok-btn" type="submit">Check</button><span class="ag-fb" aria-live="polite"></span></form>';}).join('')+'</div>':'')+
    '<div class="ok-msg" aria-live="polite"></div><div class="ok-row"><button class="ok-btn ok-reset" type="button">↺ Clear the tiles</button></div>';
  var svg=root.querySelector('.ag-svg'),msg=root.querySelector('.ok-msg'),sym=root.querySelector('.ag-sym');
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.innerHTML=t||'';}
  function save(){lsSet(cfg.key,st);}
  function inRect(x,y){return x>=rect.x&&x<rect.x+rect.w&&y>=rect.y&&y<rect.y+rect.h;}
  function count(){return Object.keys(st.t).length;}
  function shape(){var ks=Object.keys(st.t);if(!ks.length)return {n:0,w:0,h:0,rect:false};var xs=ks.map(function(k){return +k.split('_')[0];}),ys=ks.map(function(k){return +k.split('_')[1];});
    var w=Math.max.apply(0,xs)-Math.min.apply(0,xs)+1,h=Math.max.apply(0,ys)-Math.min.apply(0,ys)+1;return {n:ks.length,w:w,h:h,rect:w*h===ks.length};}
  function goalMet(){var x,y;
    if(mode==='cover'){for(y=rect.y;y<rect.y+rect.h;y++)for(x=rect.x;x<rect.x+rect.w;x++)if(!st.t[x+'_'+y])return false;return true;}
    if(mode==='edge'){for(x=rect.x;x<rect.x+rect.w;x++)if(!st.t[x+'_'+rect.y])return false;for(y=rect.y;y<rect.y+rect.h;y++)if(!st.t[rect.x+'_'+y])return false;return true;}
    if(ROWS){var k=fullRows();return count()===N&&k*C===N;}
    if(cfg.record)return st.found.length>=(cfg.need||1);
    var r=cfg.check?cfg.check(shape()):{ok:false};return !!r.ok;}
  /* rows mode: how many rows from the top are full, with nothing below them */
  function fullRows(){var k=0;while(k<Rw){for(var x=0;x<C;x++)if(!st.t[x+'_'+k])return k;k++;}return k;}
  function usedRows(){var m=0;Object.keys(st.t).forEach(function(q){m=Math.max(m,+q.split('_')[1]+1);});return m;}
  function set(x,y,on){if(x<0||y<0||x>=C||y>=Rw)return false;var k=x+'_'+y;
    if(on&&ROWS&&N&&count()>=N){say(cfg.outText||('That is all '+N+' tiles. There are none left to lay.'),'hint');return false;}
    if(on&&mode!=='free'&&!ROWS&&!inRect(x,y)){say(cfg.offText||'Keep the tiles on the panel, inside the dark outline.','hint');return false;}
    if(on===!!st.t[k])return false;if(on)st.t[k]=1;else delete st.t[k];return true;}
  function after(){save();render();var was=st.goal;
    if(mode==='free'){var sh=shape();if(cfg.record&&sh.rect&&sh.n===cfg.n){var id=Math.min(sh.w,sh.h)+'x'+Math.max(sh.w,sh.h);
        if(st.found.indexOf(id)<0){st.found.push(id);snd.done();say('A new rectangle: <b>'+sh.w+' by '+sh.h+'</b>. It uses '+sh.n+' tiles. '+(st.found.length<(cfg.need||1)?'Clear the tiles and build a different one.':''),'good');save();renderFound();}
        else say('You already found '+sh.w+' by '+sh.h+'. Turning it sideways makes the same rectangle. Try different side lengths.','hint');}
      else if(cfg.check&&!cfg.record){var r=cfg.check(sh);if(r&&r.text)say(r.text,r.ok?'good':'hint');}}
    if(!was&&goalMet()){st.goal=true;save();snd.done();if(cfg.goalText)say(cfg.goalText,'good');if(cfg.onGoal)cfg.onGoal(root);}
    finish();}
  function finish(){if(st.done)return;var allAsk=asks.every(function(q,i){return st.ok[i];});
    if((st.goal||cfg.askOnly)&&allAsk){st.done=true;save();if(cfg.doneText)say(cfg.doneText,'good');if(cfg.onDone)cfg.onDone(root);}
    /* the numbers are right but the tiles aren't there yet: say what's left (audit, 3 Nov 2026) */
    else if(allAsk&&asks.length&&!st.goal&&!cfg.askOnly)say(cfg.needText||(mode==='edge'?'Your numbers are correct. Now show one row across the top and one column down the side.':'Your numbers are correct. Now cover the whole shape with tiles.'),'hint');}
  function renderFound(){var f=root.querySelector('.ag-found');if(!f)return;f.innerHTML='<b>Rectangles found ('+st.found.length+(cfg.need?' of '+cfg.need:'')+'):</b> '+
    (st.found.length?st.found.map(function(id){var p=id.split('x');return '<span class="ag-chip">'+p[0]+' '+U.s+' by '+p[1]+' '+U.s+'</span>';}).join(' '):'none yet');}
  var z=28,ML=58,MT=34,MB=cfg.split?30:12,MR=64;
  function render(){
    var avail=Math.max(260,(root.clientWidth||640)-8);z=Math.max(12,Math.min(cfg.cell||30,Math.floor((avail-ML-MR)/C)));
    var Wd=ML+C*z+MR,Ht=MT+Rw*z+MB;svg.setAttribute('viewBox','0 0 '+Wd+' '+Ht);svg.setAttribute('width',Wd);svg.style.maxWidth='100%';
    while(svg.firstChild)svg.removeChild(svg.firstChild);
    S('defs',{},svg).innerHTML='<marker id="agA'+cfg.key+'" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="'+NAVY+'"/></marker>';
    if(ROWS)rect={x:0,y:0,w:C,h:Math.max(1,usedRows())};
    var x,y;for(y=0;y<Rw;y++)for(x=0;x<C;x++){var on=inRect(x,y)||mode==='free'||ROWS;
      S('rect',{x:ML+x*z,y:MT+y*z,width:z,height:z,fill:on?'#fff':'#F1F2F5',stroke:LINE,'stroke-width':1.2,'data-c':x+'_'+y},svg);
      if(st.t[x+'_'+y])S('rect',{x:ML+x*z+2,y:MT+y*z+2,width:z-4,height:z-4,rx:Math.max(2,z/7),fill:TILE,stroke:TILE_D,'stroke-width':1.2,'data-c':x+'_'+y},svg);}
    if(mode!=='free'){var rx=ML+rect.x*z,ry=MT+rect.y*z,rw=rect.w*z,rh=rect.h*z,mk='url(#agA'+cfg.key+')';
      S('rect',{x:rx,y:ry,width:rw,height:rh,fill:'none',stroke:NAVY,'stroke-width':3,style:'pointer-events:none'},svg);
      S('line',{x1:rx,y1:ry-16,x2:rx+rw,y2:ry-16,stroke:NAVY,'stroke-width':1.6,'marker-start':mk,'marker-end':mk},svg);
      var lw=cfg.dimW||rect.w+' '+U.s;S('rect',{x:rx+rw/2-(lw.length*4+8),y:ry-26,width:lw.length*8+16,height:20,rx:4,fill:'#fff'},svg);
      S('text',{x:rx+rw/2,y:ry-11,'text-anchor':'middle','font-size':15,'font-weight':800,fill:NAVY,'font-family':'Nunito,Arial,sans-serif',text:lw},svg);
      S('line',{x1:rx+rw+16,y1:ry,x2:rx+rw+16,y2:ry+rh,stroke:NAVY,'stroke-width':1.6,'marker-start':mk,'marker-end':mk},svg);
      var lh=cfg.dimH||rect.h+' '+U.s;S('text',{x:rx+rw+24,y:ry+rh/2+5,'font-size':15,'font-weight':800,fill:NAVY,'font-family':'Nunito,Arial,sans-serif',text:lh},svg);
      if(cfg.areaText&&!ROWS){var aw=cfg.areaText.length*8+16;S('rect',{x:rx+rw/2-aw/2,y:ry+rh/2-13,width:aw,height:24,rx:5,fill:'#fff',stroke:NAVY,'stroke-width':1,style:'pointer-events:none'},svg);
        S('text',{x:rx+rw/2,y:ry+rh/2+5,'text-anchor':'middle','font-size':15,'font-weight':800,fill:NAVY,'font-family':'Nunito,Arial,sans-serif',style:'pointer-events:none',text:cfg.areaText},svg);}
      if(cfg.split){var sx=rx+cfg.split.at*z;S('line',{x1:sx,y1:ry-4,x2:sx,y2:ry+rh+4,stroke:'#9E4552','stroke-width':2.5,'stroke-dasharray':'5 4',style:'pointer-events:none'},svg);
        cfg.split.labels.forEach(function(lb,i){var a=i?sx:rx,b=i?rx+rw:sx;S('line',{x1:a,y1:ry+rh+12,x2:b,y2:ry+rh+12,stroke:'#9E4552','stroke-width':1.4,'marker-start':mk,'marker-end':mk},svg);
          S('text',{x:(a+b)/2,y:ry+rh+27,'text-anchor':'middle','font-size':13,'font-weight':800,fill:'#9E4552','font-family':'Nunito,Arial,sans-serif',text:lb},svg);});}}
    if(ROWS){var ur=usedRows();
      if(ur){var gy=MT+(ur-1)*z,gp=S('g',{class:'ag-grip','data-drag':'lift',tabindex:0,role:'button','aria-label':'The bottom row. Drag it off the floor to lift it back onto the stack, or press Enter.',style:'cursor:grab;touch-action:none'},svg);
        S('rect',{x:ML-34,y:gy+2,width:24,height:Math.max(14,z-4),rx:5,fill:'#FFF1BF',stroke:TILE_D,'stroke-width':1.4},gp);
        S('text',{x:ML-22,y:gy+z/2+5,'text-anchor':'middle','font-size':14,'font-weight':900,fill:TILE_D,'font-family':'Nunito,Arial,sans-serif',style:'pointer-events:none',text:'⠿'},gp);}
      var bar=root.querySelector('.ag-rowbar'),lft=N-count(),k2=Math.min(C,Math.max(0,lft)),tz=Math.max(10,z-2);
      bar.innerHTML=new Array(k2+1).join('<i style="width:'+tz+'px;height:'+tz+'px"></i>');bar.classList.toggle('empty',lft<C);
      root.querySelector('.ag-stack-n').textContent=lft>0?(lft<C?'Not enough for a whole row':''):'The stack is empty';}
    if(document.activeElement===svg)S('rect',{x:ML+cur.x*z+1,y:MT+cur.y*z+1,width:z-2,height:z-2,fill:'none',stroke:'#2F6FDE','stroke-width':3,style:'pointer-events:none'},svg);
    var n=count();sym.innerHTML=cfg.sym?cfg.sym(n,shape(),st):ROWS?'Tiles laid: <b>'+n+'</b> of '+N+' · tiles left: <b>'+(N-n)+'</b>':(cfg.showCount===false?'':'Tiles laid: <b>'+n+'</b>'+(n?' · each tile is 1 square '+esc(U.one):''));
  }
  function cellOf(e){var t=document.elementFromPoint(e.clientX,e.clientY);t=t&&t.closest&&t.closest('[data-c]');if(!t||!svg.contains(t))return null;var p=t.getAttribute('data-c').split('_');return {x:+p[0],y:+p[1]};}
  var paint=null,changed=false,last=null;
  svg.addEventListener('pointerdown',function(e){var c=cellOf(e);if(!c)return;e.preventDefault();try{svg.setPointerCapture(e.pointerId);}catch(x){}
    paint=!st.t[c.x+'_'+c.y];last=c;changed=set(c.x,c.y,paint)||changed;if(changed){snd.click();render();}});
  /* a fast swipe skips squares between two pointer events: fill every square on the line from the last one */
  svg.addEventListener('pointermove',function(e){if(paint===null)return;var c=cellOf(e);if(!c||!last||(c.x===last.x&&c.y===last.y))return;
    var n=Math.max(Math.abs(c.x-last.x),Math.abs(c.y-last.y)),any=false;
    for(var k=1;k<=n;k++){var x=Math.round(last.x+(c.x-last.x)*k/n),y=Math.round(last.y+(c.y-last.y)*k/n);if(set(x,y,paint))any=true;}
    last=c;if(any){changed=true;render();}});
  function up(){if(paint===null)return;paint=null;last=null;if(changed){changed=false;after();}}
  svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
  svg.addEventListener('keydown',function(e){var d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
    if(d){e.preventDefault();cur.x=Math.max(0,Math.min(C-1,cur.x+d[0]));cur.y=Math.max(0,Math.min(Rw-1,cur.y+d[1]));render();sr();return;}
    if(e.key===' '||e.key==='Enter'){e.preventDefault();if(set(cur.x,cur.y,!st.t[cur.x+'_'+cur.y])){snd.click();after();}sr();}});
  /* keyboard users hear where they are: row, column, tile or empty (audit, 3 Nov 2026) */
  var live=document.createElement('span');live.className='ok-sr';live.setAttribute('aria-live','polite');root.appendChild(live);
  function sr(){live.textContent='Row '+(cur.y+1)+', column '+(cur.x+1)+', '+(st.t[cur.x+'_'+cur.y]?'tile':'empty')+'.';}
  svg.addEventListener('focus',render);svg.addEventListener('blur',render);
  root.querySelector('.ok-reset').onclick=function(){st.t={};save();render();say('');};
  /* rows mode: the floor is built by hand. A row from the stack slides in under the last full row; the bottom row is
     lifted by its grip and dragged off the floor (Dec 2026, Porter: no remote buttons). */
  function layRow(){var y=fullRows();if(y>=Rw)return;var need=0;for(var x=0;x<C;x++)if(!st.t[x+'_'+y])need++;
    if(N&&count()+need>N){snd.no();say(cfg.outText||('Not enough tiles left for a whole row. There are '+(N-count())+' left.'),'hint');return;}
    for(x=0;x<C;x++)st.t[x+'_'+y]=1;snd.click();say('');after();}
  function liftRow(){var y=usedRows()-1;if(y<0)return;for(var x=0;x<C;x++)delete st.t[x+'_'+y];snd.click();say('');after();}
  if(ROWS&&K._u13)K._u13.dnd(root,{
    ghost:function(el){var g=document.createElement('span');g.className='ag-rowbar';var tz=Math.max(10,z-2),k=el.getAttribute('data-drag')==='row'?Math.min(C,N-count()):C;
      g.innerHTML=new Array(Math.max(1,k)+1).join('<i style="width:'+tz+'px;height:'+tz+'px"></i>');return g;},
    drop:function(el,t){var w=el.getAttribute('data-drag'),to=t&&t.getAttribute('data-drop');
      if(w==='row'){if(to==='floor')layRow();else say('Drop the row on the floor.','hint');}
      else if(w==='lift'){if(to==='floor'){render();say('Drag the row off the floor to lift it.','hint');}else liftRow();}},
    key:function(el){if(el.getAttribute('data-drag')==='row')layRow();else liftRow();}});
  [].forEach.call(root.querySelectorAll('.ag-ask'),function(f){var i=+f.dataset.i,q=asks[i],inp=f.querySelector('input'),fb=f.querySelector('.ag-fb');
    function mark(){f.classList.add('ok');inp.disabled=true;fb.textContent='✓';}
    if(st.ok[i])mark();
    f.onsubmit=function(e){e.preventDefault();var v=num(inp.value);st.a[i]=inp.value;save();
      if(v==null){fb.textContent='';say('Type a number.','hint');return;}
      if([q.answer].concat(q.accept||[]).some(function(a){return num(a)===v;})){st.ok[i]=true;save();mark();snd.done();say(q.right||'','good');if(q.onRight)q.onRight(root);finish();return;}
      var m=(q.mistakes||[]).filter(function(x){return [].concat(x.v).some(function(a){return num(a)===v;});})[0];snd.no();fb.textContent='✗';
      say(m?m.text:(q.hint||'Not yet. Check your work and try again.'),'hint');};});
  var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(render,120);});
  render();renderFound();if(st.done&&cfg.doneText)say(cfg.doneText,'good');
  return {state:st,count:count,shape:shape};
}
K.areaGrid=areaGrid;
})(OAOKit);

/* ═══ OAO MATH KIT, part 3b · Tile Mover (Dec 2026, Unit 11 · the 4.11.01 and 4.11.02 payoffs) ═══
   The same tiles, worked by hand (Porter, Dec 2026: no ▶ buttons that move the object for the student).
   mode:'reshape' (4.11.01) a strip of tiles (from:{w,h}) and an empty frame (to:{w,h}) below it. The strip is cut into
                  pieces one frame-row long; grab a piece and drag it into the frame, where it slides into the next empty
                  row. Drag a row of the frame back up to the strip to return it. Enter moves the next piece, Backspace
                  takes the last row back.
   mode:'turn'    (4.11.02) a floor (from:{w,h}) with a round handle on its corner: grab the handle and swing it, and the
                  whole floor turns with it, settling on the nearest quarter turn. Arrow keys turn it a quarter at a time.
   The count never changes: cfg.countText(state) writes the line under the picture (e.g. '56 tiles · 8 ft wide').
   cfg = { key, mode, from:{w,h}, to:{w,h} (reshape), T (tile size, default 16), label (aria), countText(st), onChange(st) } */
(function(K){
'use strict';
var snd=K._snd,ls=K._ls,lsSet=K._lsSet;
var NS='http://www.w3.org/2000/svg',TILE='#F2B705',TILE_D='#B88600',NAVY='#0E1C42',LINE='#D9DEEA';
function S(tag,a,p){var e=document.createElementNS(NS,tag);for(var k in a){if(k==='text')e.textContent=a[k];else e.setAttribute(k,a[k]);}if(p)p.appendChild(e);return e;}
function pt(svg,e){var m=svg.getScreenCTM();if(!m)return {x:0,y:0};var p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;p=p.matrixTransform(m.inverse());return {x:p.x,y:p.y};}
function tileMove(root,cfg){
  var mode=cfg.mode||'reshape',T=cfg.T||16,F=cfg.from,G=cfg.to||F,n=F.w*F.h;
  var st=ls(cfg.key,null)||{};
  root.classList.add('ok-tool','tm');root.innerHTML='';
  var svg=S('svg',{class:'tm-svg',tabindex:0,role:'application','aria-label':cfg.label||''},root);
  var cnt=document.createElement('div');cnt.className='cw-same-n tm-n';cnt.setAttribute('aria-live','polite');
  var row=document.createElement('div');row.className='cw-same-row';row.appendChild(cnt);root.appendChild(row);
  function save(){lsSet(cfg.key,st);}
  function tell(){cnt.textContent=cfg.countText?cfg.countText(st):n+' tiles';if(cfg.onChange)cfg.onChange(st);}
  if(mode==='reshape'){
    /* pieces: the strip read row by row, cut into lengths of the frame's width */
    var PW=G.w,NP=Math.ceil(n/PW),M=6,GAP=26,W=Math.max(F.w,G.w)*T+2*M,FX=M+(W-2*M-G.w*T)/2,SY=M,QY=M+F.h*T+GAP,H=QY+G.h*T+M;
    if(!st.at||st.at.length!==NP){st.at=[];for(var i=0;i<NP;i++)st.at.push(-1);}   /* -1 = in the strip, r = row r of the frame */
    svg.setAttribute('viewBox','0 0 '+W+' '+H);
    var stripX=M+(W-2*M-F.w*T)/2;
    function home(p){var k=p*PW;return {x:stripX+(k%F.w)*T,y:SY+Math.floor(k/F.w)*T};}
    function slot(r){return {x:FX,y:QY+r*T};}
    function len(p){return Math.min(PW,n-p*PW);}
    function draw(){while(svg.firstChild)svg.removeChild(svg.firstChild);
      /* the strip's place and the frame, as plain outlines */
      S('rect',{x:stripX,y:SY,width:F.w*T,height:F.h*T,fill:'none',stroke:LINE,'stroke-width':1.4,'stroke-dasharray':'4 3'},svg);
      for(var y=0;y<G.h;y++)for(var x=0;x<G.w;x++)S('rect',{x:FX+x*T,y:QY+y*T,width:T,height:T,fill:'#fff',stroke:LINE,'stroke-width':1},svg);
      S('rect',{x:FX,y:QY,width:G.w*T,height:G.h*T,fill:'none',stroke:NAVY,'stroke-width':2.2,class:'tm-frame'},svg);
      for(var p=0;p<NP;p++){var o=st.at[p]<0?home(p):slot(st.at[p]),g=S('g',{class:'tm-piece','data-p':p,style:'cursor:grab;touch-action:none'},svg);
        S('rect',{x:o.x,y:o.y,width:len(p)*T,height:T,fill:'transparent'},g);   /* the gaps between tiles grab too */
        for(var k=0;k<len(p);k++)S('rect',{x:o.x+k*T+1,y:o.y+1,width:T-2,height:T-2,rx:2,fill:TILE,stroke:TILE_D},g);}
      tell();}
    function nextRow(){var used=st.at.filter(function(r){return r>=0;});for(var r=0;r<G.h;r++)if(used.indexOf(r)<0)return r;return -1;}
    function toFrame(p){var r=nextRow();if(r<0)return false;st.at[p]=r;snd.click();save();draw();return true;}
    function toStrip(p){st.at[p]=-1;snd.click();save();draw();}
    var drag=null;
    svg.addEventListener('pointerdown',function(e){var g=e.target.closest&&e.target.closest('.tm-piece');if(!g)return;e.preventDefault();
      try{svg.setPointerCapture(e.pointerId);}catch(x){}var q=pt(svg,e);drag={p:+g.getAttribute('data-p'),g:g,x0:q.x,y0:q.y,id:e.pointerId};g.style.cursor='grabbing';});
    svg.addEventListener('pointermove',function(e){if(!drag||e.pointerId!==drag.id)return;var q=pt(svg,e);drag.g.setAttribute('transform','translate('+(q.x-drag.x0)+','+(q.y-drag.y0)+')');drag.y=q.y;});
    function up(e){if(!drag||e.pointerId!==drag.id)return;var d=drag;drag=null;var q=pt(svg,e),inFrame=q.y>=QY-T/2,was=st.at[d.p];
      if(was<0&&inFrame){if(!toFrame(d.p))draw();}
      else if(was>=0&&q.y<QY-T){toStrip(d.p);}
      else draw();}
    svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',function(){if(drag){drag=null;draw();}});
    svg.addEventListener('keydown',function(e){
      if(e.key==='Enter'||e.key===' '){e.preventDefault();var p=st.at.indexOf(-1);if(p>=0)toFrame(p);}
      else if(e.key==='Backspace'||e.key==='Delete'){e.preventDefault();var best=-1,bp=-1;st.at.forEach(function(r,i){if(r>best){best=r;bp=i;}});if(bp>=0)toStrip(bp);}});
    draw();
    return {state:st,moved:function(){return st.at.filter(function(r){return r>=0;}).length;},pieces:NP};
  }
  /* turn */
  var D=Math.max(F.w,F.h)*T,PAD=22,WW=D+2*PAD,cx=WW/2,cy=WW/2;
  svg.setAttribute('viewBox','0 0 '+WW+' '+WW);
  st.q=st.q||0;   /* quarter turns, 0..3 */
  var g=S('g',{class:'tm-floor'},svg),x0=cx-F.w*T/2,y0=cy-F.h*T/2;
  for(var k=0;k<n;k++)S('rect',{x:x0+(k%F.w)*T+1,y:y0+Math.floor(k/F.w)*T+1,width:T-2,height:T-2,rx:2,fill:TILE,stroke:TILE_D},g);
  S('rect',{x:x0,y:y0,width:F.w*T,height:F.h*T,fill:'none',stroke:NAVY,'stroke-width':2},g);
  var hd=S('g',{class:'tm-handle',style:'cursor:grab;touch-action:none'},g);
  S('circle',{cx:x0+F.w*T,cy:y0+F.h*T,r:10,fill:'#fff',stroke:NAVY,'stroke-width':2.4},hd);
  S('text',{x:x0+F.w*T,y:y0+F.h*T+4.5,'text-anchor':'middle','font-size':12,'font-weight':900,fill:NAVY,'font-family':'Nunito,Arial,sans-serif',style:'pointer-events:none',text:'↻'},hd);
  var ang=st.q*90;
  function setA(a){ang=a;g.setAttribute('transform','rotate('+a+' '+cx+' '+cy+')');}
  function settle(){var q=((Math.round(ang/90)%4)+4)%4,was=st.q;st.q=q;save();setA(q*90);if(q!==was)snd.merge();tell();}
  var turn=null;
  function angAt(e){var q=pt(svg,e);return Math.atan2(q.y-cy,q.x-cx)*180/Math.PI;}
  svg.addEventListener('pointerdown',function(e){if(!(e.target.closest&&e.target.closest('.tm-handle')))return;e.preventDefault();
    try{svg.setPointerCapture(e.pointerId);}catch(x){}turn={a0:angAt(e),b0:ang,id:e.pointerId};});
  svg.addEventListener('pointermove',function(e){if(!turn||e.pointerId!==turn.id)return;var d=angAt(e)-turn.a0;setA(turn.b0+d);});
  function end(e){if(!turn||e.pointerId!==turn.id)return;turn=null;settle();}
  svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);
  svg.addEventListener('keydown',function(e){var d={ArrowRight:90,ArrowDown:90,ArrowLeft:-90,ArrowUp:-90}[e.key];if(!d)return;e.preventDefault();setA(ang+d);settle();});
  setA(ang);tell();
  return {state:st,turns:function(){return st.q;}};
}
K.tileMove=tileMove;
})(OAOKit);

/* ═══ OAO MATH KIT, part 4 · Shape Cutter (Nov 2026, Unit 11 · 4.11.03 area of composite figures) ═══
   Dimensions 11-3: "see the rectangles". A shape drawn on graph paper, to scale, side lengths on dimension lines OUTSIDE it.
   mode:'split'  an L or T: students click a dashed grid line inside the shape to cut it; each part gets its own color and
                 letter. When every part is a rectangle, they type each part's sides and area, then the total.
                 ways:2 asks for a second, different split (same total). cuts:[…] + fixed:true draws given cuts (parts glued in a row).
   mode:'away'   a whole rectangle with cut-outs tinted a different color (a notch, a door): area of the whole first, then
                 the student grabs each cut-out and drags it out of the shape (it lands beside it), then its area, then
                 whole − cut-outs.
   mode:'border' an inner rectangle (a mirror) and a border p wide: four border strips lie in a tray under the picture (two
                 the height of the frame, two the width of the mirror). The student drags each strip against a side of the
                 mirror, where it snaps on, while the dimension lines grow as sums (2 + 8 + 2 in). Then outer sides, outer
                 area, inner area, border = outer − inner. (Dec 2026, Porter: no buttons that lay the border or lift out.)
   cfg = { key, unit:{s,one,many}, mode, cell, todo, w, h (split/away), holes:[{x,y,w,h,name}] (split: notches; away: cut-outs),
           dims:[{x1,y1,x2,y2,side:'top'|'bottom'|'left'|'right',text}] (split), dimW, dimH (away), parts (split, default 2),
           ways (split, default 1), cuts:['v4','h5'] + fixed, inner:{w,h,name}, p (border), innerName,
           ask:[{q, unit, answer, mistakes:[{v,text}], hint}] (replaces the built-in asks; shown right away), askNow,
           mistakes:{<ask id>:[{v,text}]}, goalText, doneText, onDone(root) }
   Built-in ask ids: split  'w<n>p<i>' (part i: two sides and an area), 'w<n>t' (total);
                     away   'whole', 'h<i>', 'left'; border 'ow','oh','oa','ia','bd'. */
(function(K){
'use strict';
var snd=K._snd,ls=K._ls,lsSet=K._lsSet;
var NS='http://www.w3.org/2000/svg',NAVY='#0E1C42',GRID='#E1E5EE',RUST='#9E4552',TILE='#F2B705',TILE_D='#B98A00';
var PART=['#FFE39A','#BFDDF6','#C9EBD3','#F1D3F0'],PART_D=['#9A7400','#2C5B88','#1E7A4E','#7E3A7C'],LET='ABCD';
var FONT='Nunito,Arial,sans-serif';
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function num(v){var t=String(v==null?'':v).replace(/[,\s]/g,'');return t===''||isNaN(+t)?null:+t;}
function S(tag,a,p){var e=document.createElementNS(NS,tag);for(var k in a){if(k==='text')e.textContent=a[k];else e.setAttribute(k,a[k]);}if(p)p.appendChild(e);return e;}

function scStyle(){if(document.getElementById('sc-style'))return;var e=document.createElement('style');e.id='sc-style';
  e.textContent='.sc-tray{display:flex;flex-wrap:wrap;align-items:flex-start;gap:12px;margin:8px 0;padding:8px 10px;border:2px dashed #F2D27A;background:#FFFBEF;border-radius:10px}'
   +'.sc-tray-h{flex-basis:100%;font:800 13px Nunito,sans-serif;color:#0E1C42}'
   +'.sc-strip{display:inline-block;cursor:grab;touch-action:none;padding:2px;border-radius:5px}.sc-strip:focus{outline:3px solid #2F6FDE}'
   +'.sc-strip-g{display:inline-grid;gap:1px}.sc-strip-g i{background:#F2B705;border:1px solid #B98A00;border-radius:2px}'
   +'.sc-wrap.dz-hot .sc-svg{outline:3px dashed #F2B705;outline-offset:2px}.sc-hole:focus rect{stroke:#2F6FDE;stroke-width:3}';
  document.head.appendChild(e);}
function shapeCutter(root,cfg){scStyle();
  var U=cfg.unit||{s:'',one:'unit',many:'units'},mode=cfg.mode||'split',key=cfg.key,us=U.s;
  var st=ls(key,null)||{};st.cuts=st.cuts||[];st.ways=st.ways||[];st.ok=st.ok||{};st.a=st.a||{};st.sides=st.sides||{};
  if(cfg.fixed)st.cuts=(cfg.cuts||[]).slice();
  function save(){lsSet(key,st);}
  var P=cfg.p||0,O,holes=cfg.holes||[],inner=null,GX,GY;
  if(mode==='border'){inner={x:P,y:P,w:cfg.inner.w,h:cfg.inner.h};O={x:0,y:0,w:inner.w+2*P,h:inner.h+2*P};GX=O.w;GY=O.h;}
  else{O={x:0,y:0,w:cfg.w,h:cfg.h};GX=O.w;GY=O.h;
    if(mode==='away'){GX=O.w+1+Math.max.apply(0,holes.map(function(h){return h.w;}));GY=Math.max(O.h,holes.reduce(function(a,h){return a+h.h+2;},0)-1);}}
  var WAYS=cfg.ways||1,PARTS=cfg.parts||2;
  root.classList.add('ok-tool','sc');
  root.innerHTML=(cfg.todo?'<p class="ok-do">'+cfg.todo+'</p>':'')+'<div class="sc-wrap"><svg class="sc-svg" role="img"></svg></div>'+
    '<div class="ok-sym sc-sym" aria-live="polite"></div><div class="sc-tools"></div><div class="ag-asks sc-asks"></div>'+
    '<div class="ok-msg" aria-live="polite"></div><div class="ok-row sc-row"></div>';
  var svg=root.querySelector('.sc-svg'),msg=root.querySelector('.ok-msg'),sym=root.querySelector('.sc-sym'),tools=root.querySelector('.sc-tools'),
      asksEl=root.querySelector('.sc-asks'),row=root.querySelector('.sc-row');
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.innerHTML=t||'';}

  /* ── cells ── */
  function inHole(x,y){return holes.some(function(h){return x>=h.x&&x<h.x+h.w&&y>=h.y&&y<h.y+h.h;});}
  function inShape(x,y){
    if(mode==='border'){if(x<0||y<0||x>=O.w||y>=O.h)return false;if(x>=inner.x&&x<inner.x+inner.w&&y>=inner.y&&y<inner.y+inner.h)return true;return border(x,y);}
    if(x<0||y<0||x>=O.w||y>=O.h)return false;return mode==='away'?true:!inHole(x,y);}
  function border(x,y){var L=st.sides;
    if(x<P)return !!L.left;if(x>=P+inner.w)return !!L.right;if(y<P)return !!L.top;if(y>=P+inner.h)return !!L.bottom;return false;}
  /* ── split: regions after the cuts ── */
  function blocked(a,b){return st.cuts.some(function(c){var v=c[0]==='v',n=+c.slice(1);
    return v?(a.y===b.y&&Math.min(a.x,b.x)+1===n&&Math.abs(a.x-b.x)===1):(a.x===b.x&&Math.min(a.y,b.y)+1===n&&Math.abs(a.y-b.y)===1);});}
  function regions(){var seen={},out=[];for(var y=0;y<O.h;y++)for(var x=0;x<O.w;x++){if(!inShape(x,y)||seen[x+'_'+y])continue;
      var q=[{x:x,y:y}],cs=[];seen[x+'_'+y]=1;while(q.length){var c=q.pop();cs.push(c);[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var n={x:c.x+d[0],y:c.y+d[1]};
        if(inShape(n.x,n.y)&&!seen[n.x+'_'+n.y]&&!blocked(c,n)){seen[n.x+'_'+n.y]=1;q.push(n);}});}
      var xs=cs.map(function(c){return c.x;}),ys=cs.map(function(c){return c.y;}),x0=Math.min.apply(0,xs),y0=Math.min.apply(0,ys),
          w=Math.max.apply(0,xs)-x0+1,h=Math.max.apply(0,ys)-y0+1;
      out.push({cells:cs,x:x0,y:y0,w:w,h:h,rect:w*h===cs.length});}
    return out;}
  function sig(){return st.cuts.slice().sort().join(',');}
  function wayN(){return st.ways.length;}
  function ready(){var R=regions();return R.length===PARTS&&R.every(function(r){return r.rect;});}
  /* cut candidates: interior grid lines that cross the shape */
  function candidates(){var out=[],x,y,k;
    for(x=1;x<O.w;x++){var seg=[];for(y=0;y<O.h;y++)if(inShape(x-1,y)&&inShape(x,y))seg.push(y);if(seg.length)out.push({id:'v'+x,v:true,n:x,a:Math.min.apply(0,seg),b:Math.max.apply(0,seg)+1});}
    for(y=1;y<O.h;y++){var sg=[];for(x=0;x<O.w;x++)if(inShape(x,y-1)&&inShape(x,y))sg.push(x);if(sg.length)out.push({id:'h'+y,v:false,n:y,a:Math.min.apply(0,sg),b:Math.max.apply(0,sg)+1});}
    return out;}

  /* ── drawing ── */
  var z=28,ML=66,MT=44,MR=74,MB=44;
  function dim(x1,y1,x2,y2,side,text,col){col=col||NAVY;var o=side==='top'||side==='left'?-18:18,mk='url(#scA'+key+')';
    if(side==='top'||side==='bottom'){var y=MT+y1*z+o;S('line',{x1:ML+x1*z,y1:y,x2:ML+x2*z,y2:y,stroke:col,'stroke-width':1.6,'marker-start':mk,'marker-end':mk},svg);
      var tw=String(text).length*8+14,cx=ML+(x1+x2)/2*z;S('rect',{x:cx-tw/2,y:y-11,width:tw,height:21,rx:4,fill:'#fff'},svg);
      S('text',{x:cx,y:y+5,'text-anchor':'middle','font-size':15,'font-weight':800,fill:col,'font-family':FONT,text:text},svg);}
    else{var x=ML+x1*z+o;S('line',{x1:x,y1:MT+y1*z,x2:x,y2:MT+y2*z,stroke:col,'stroke-width':1.6,'marker-start':mk,'marker-end':mk},svg);
      var ty=MT+(y1+y2)/2*z,t=S('text',{x:side==='left'?x-6:x+6,y:ty+5,'text-anchor':side==='left'?'end':'start','font-size':15,'font-weight':800,fill:col,'font-family':FONT,text:text},svg);
      S('rect',{x:side==='left'?x-12-String(text).length*8:x+2,y:ty-11,width:String(text).length*8+12,height:21,rx:4,fill:'#fff'},svg,t);svg.appendChild(t);}}
  function outline(test,col,wd,dash){var x,y;for(y=-1;y<=GY;y++)for(x=-1;x<=GX;x++){if(!test(x,y))continue;
      if(!test(x,y-1))S('line',{x1:ML+x*z,y1:MT+y*z,x2:ML+(x+1)*z,y2:MT+y*z,stroke:col,'stroke-width':wd,'stroke-linecap':'square','stroke-dasharray':dash||'',style:'pointer-events:none'},svg);
      if(!test(x,y+1))S('line',{x1:ML+x*z,y1:MT+(y+1)*z,x2:ML+(x+1)*z,y2:MT+(y+1)*z,stroke:col,'stroke-width':wd,'stroke-linecap':'square','stroke-dasharray':dash||'',style:'pointer-events:none'},svg);
      if(!test(x-1,y))S('line',{x1:ML+x*z,y1:MT+y*z,x2:ML+x*z,y2:MT+(y+1)*z,stroke:col,'stroke-width':wd,'stroke-linecap':'square','stroke-dasharray':dash||'',style:'pointer-events:none'},svg);
      if(!test(x+1,y))S('line',{x1:ML+(x+1)*z,y1:MT+y*z,x2:ML+(x+1)*z,y2:MT+(y+1)*z,stroke:col,'stroke-width':wd,'stroke-linecap':'square','stroke-dasharray':dash||'',style:'pointer-events:none'},svg);}}
  function render(){
    var lefts=mode==='border'?[(P+' + '+inner.h+' + '+P+' '+us)]:mode==='away'?[cfg.dimH||O.h+' '+us]:(cfg.dims||[]).filter(function(d){return d.side==='left';}).map(function(d){return d.text;});
    var rights=mode==='split'?(cfg.dims||[]).filter(function(d){return d.side==='right';}).map(function(d){return d.text;}):mode==='away'?holes.map(function(h){return h.dimH||h.h+' '+us;}):[];
    ML=Math.max(44,30+8*Math.max.apply(0,[0].concat(lefts.map(function(t){return String(t).length;}))));MR=Math.max(30,30+8*Math.max.apply(0,[0].concat(rights.map(function(t){return String(t).length;}))));
    var pad=cfg.pad!=null?cfg.pad:(mode==='border'?1:0);   /* border mode: graph paper past the outer edge, so it doesn't give the outer size away */
    var avail=Math.max(260,(root.clientWidth||640)-8);z=Math.max(12,Math.min(cfg.cell||30,Math.floor((avail-ML-MR)/(GX+2*pad))));
    ML+=pad*z;MR+=pad*z;MT=44+pad*z;var MB2=MB+pad*z;
    var Wd=ML+GX*z+MR,Ht=MT+GY*z+MB2;svg.setAttribute('viewBox','0 0 '+Wd+' '+Ht);svg.setAttribute('width',Wd);svg.style.maxWidth='100%';
    while(svg.firstChild)svg.removeChild(svg.firstChild);
    S('defs',{},svg).innerHTML='<marker id="scA'+key+'" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="'+NAVY+'"/></marker>';
    var x,y;
    /* graph paper */
    for(y=-pad;y<GY+pad;y++)for(x=-pad;x<GX+pad;x++)S('rect',{x:ML+x*z,y:MT+y*z,width:z,height:z,fill:'#fff',stroke:GRID,'stroke-width':1},svg);
    if(mode==='split')drawSplit();else if(mode==='away')drawAway();else drawBorder();
    sym.innerHTML=symText();
    svg.setAttribute('aria-label',ariaText());
  }
  function cellRect(x,y,fill,stroke){return S('rect',{x:ML+x*z,y:MT+y*z,width:z,height:z,fill:fill,stroke:stroke,'stroke-width':1,style:'pointer-events:none'},svg);}
  function drawSplit(){
    var R=regions(),many=R.length>1,cuts=candidates(),x,y;
    R.forEach(function(r,i){r.cells.forEach(function(c){cellRect(c.x,c.y,many?PART[i%4]:'#FFF1BF',many?'rgba(0,0,0,.12)':'#EAD27A');});});
    outline(function(a,b){return inShape(a,b);},NAVY,3);
    (cfg.dims||[]).forEach(function(d){dim(d.x1,d.y1,d.x2,d.y2,d.side,d.text);});
    cuts.forEach(function(c){var on=st.cuts.indexOf(c.id)>=0;
      var a=c.v?{x1:ML+c.n*z,y1:MT+c.a*z,x2:ML+c.n*z,y2:MT+c.b*z}:{x1:ML+c.a*z,y1:MT+c.n*z,x2:ML+c.b*z,y2:MT+c.n*z};
      var g=S('g',{'class':'sc-cut'+(on?' on':''),'data-cut':c.id,tabindex:cfg.fixed?-1:0,role:'button','aria-pressed':on?'true':'false',
        'aria-label':(on?'Remove the cut ':'Cut ')+(c.v?'down the line '+c.n+' '+U.many+' from the left':'across the line '+c.n+' '+U.many+' from the top')},svg);
      var hw=Math.max(14,z*.6);S('rect',c.v?{x:a.x1-hw/2,y:a.y1,width:hw,height:a.y2-a.y1,fill:'transparent','pointer-events':'all'}:{x:a.x1,y:a.y1-hw/2,width:a.x2-a.x1,height:hw,fill:'transparent','pointer-events':'all'},g);
      S('line',Object.assign({'class':'sc-cut-l',stroke:on?RUST:'#B4BED6','stroke-width':on?4:1.6,'stroke-dasharray':on?'8 5':'2 6'},a),g);});
    if(many)R.forEach(function(r,i){var cx=ML+(r.x+r.w/2)*z,cy=MT+(r.y+r.h/2)*z;
      S('circle',{cx:cx,cy:cy,r:15,fill:'#fff',stroke:PART_D[i%4],'stroke-width':2.5,style:'pointer-events:none'},svg);
      S('text',{x:cx,y:cy+6,'text-anchor':'middle','font-size':17,'font-weight':900,fill:PART_D[i%4],'font-family':FONT,style:'pointer-events:none',text:LET[i]},svg);});
  }
  function holeAt(x,y){for(var i=0;i<holes.length;i++){var h=holes[i];if(x>=h.x&&x<h.x+h.w&&y>=h.y&&y<h.y+h.h)return i;}return -1;}
  function drawAway(){st.lift=st.lift||{};if(st.lifted)holes.forEach(function(h,i){st.lift[i]=1;});
    for(var y=0;y<O.h;y++)for(var x=0;x<O.w;x++){var hi=holeAt(x,y);if(hi>=0&&st.lift[hi])continue;cellRect(x,y,hi>=0?'#F6D9DD':'#FFF1BF',hi>=0?'#E4A9B2':'#EAD27A');}
    outline(function(a,b){return a>=0&&b>=0&&a<O.w&&b<O.h;},NAVY,3);
    dim(0,0,O.w,0,'top',cfg.dimW||O.w+' '+us);dim(0,0,0,O.h,'left',cfg.dimH||O.h+' '+us);
    var oy=0;holes.forEach(function(hl,i){var lift=!!st.lift[i],hx=lift?O.w+1:hl.x,hy=lift?oy:hl.y;oy+=hl.h+2;
      if(!lift&&!st.done){var hg=S('g',{class:'sc-hole','data-hole':i,tabindex:0,role:'button','aria-label':'The '+(hl.name||'cut-out')+'. Drag it out of the shape, or press Enter.',style:'cursor:grab;touch-action:none'},svg);
        S('rect',{x:ML+hl.x*z,y:MT+hl.y*z,width:hl.w*z,height:hl.h*z,fill:'transparent'},hg);}
      if(lift){outline(function(a,b){return a>=hl.x&&a<hl.x+hl.w&&b>=hl.y&&b<hl.y+hl.h;},RUST,2,'6 4');
        for(var yy=0;yy<hl.h;yy++)for(var xx=0;xx<hl.w;xx++)cellRect(hx+xx,hy+yy,'#F6D9DD','#E4A9B2');}
      outline(function(a,b){return a>=hx&&a<hx+hl.w&&b>=hy&&b<hy+hl.h;},RUST,3);
      var t=S('text',{x:ML+(hx+hl.w/2)*z,y:MT+(hy+hl.h/2)*z+5,'text-anchor':'middle','font-size':Math.max(9,Math.min(15,z*.6,hl.w*z/(String(hl.name||'cut-out').length*.62))),'font-weight':900,fill:RUST,'font-family':FONT,style:'pointer-events:none',text:hl.name||'cut-out'},svg);
      if(lift){dim(hx,hy+hl.h,hx+hl.w,hy+hl.h,'bottom',hl.dimW||hl.w+' '+us,RUST);dim(hx+hl.w,hy,hx+hl.w,hy+hl.h,'right',hl.dimH||hl.h+' '+us,RUST);}
      else if(hl.showDims!==false&&cfg.holeDims){dim(hl.x,hl.y+hl.h,hl.x+hl.w,hl.y+hl.h,'bottom',hl.dimW||hl.w+' '+us,RUST);}});
  }
  function drawBorder(){var x,y,L=st.sides;
    for(y=0;y<O.h;y++)for(x=0;x<O.w;x++)if(border(x,y))S('rect',{x:ML+x*z+2,y:MT+y*z+2,width:z-4,height:z-4,rx:Math.max(2,z/7),fill:TILE,stroke:TILE_D,'stroke-width':1.2,style:'pointer-events:none'},svg);
    var ix=ML+inner.x*z,iy=MT+inner.y*z,iw=inner.w*z,ih=inner.h*z;
    S('rect',{x:ix,y:iy,width:iw,height:ih,fill:'#DCE7F3',stroke:'#5B7BA6','stroke-width':3,style:'pointer-events:none'},svg);
    S('line',{x1:ix+iw*.18,y1:iy+ih*.75,x2:ix+iw*.42,y2:iy+ih*.2,stroke:'#fff','stroke-width':5,'stroke-linecap':'round',opacity:.8,style:'pointer-events:none'},svg);
    S('text',{x:ix+iw/2,y:iy+ih/2+6,'text-anchor':'middle','font-size':16,'font-weight':900,fill:'#2C4A73','font-family':FONT,style:'pointer-events:none',text:cfg.innerName||'mirror'},svg);
    /* inner sides: inside the mirror, so the outside lines stay free for the outer sides */
    S('text',{x:ix+iw/2,y:iy+18,'text-anchor':'middle','font-size':14,'font-weight':800,fill:'#2C4A73','font-family':FONT,text:inner.w+' '+us},svg);
    S('text',{x:ix+8,y:iy+ih/2+30,'font-size':14,'font-weight':800,fill:'#2C4A73','font-family':FONT,text:inner.h+' '+us},svg);
    outline(function(a,b){return inShape(a,b);},NAVY,3);
    var any=L.left||L.right||L.top||L.bottom;if(!any)return;
    var x0=L.left?0:P,x1=L.right?O.w:P+inner.w;
    var wt=(L.left?P+' + ':'')+inner.w+(L.right?' + '+P:'')+' '+us,ht=(L.top?P+' + ':'')+inner.h+(L.bottom?' + '+P:'')+' '+us;
    dim(x0,0,x1,0,'top',wt);dim(0,(L.top?0:P),0,(L.bottom?O.h:P+inner.h),'left',ht);
  }
  function symText(){
    if(mode==='split'){var R=regions();if(!st.cuts.length)return 'Click a dashed line inside the shape to cut it.';
      return 'Parts: <b>'+R.length+'</b>'+(R.every(function(r){return r.rect;})?' · every part is a rectangle':' · <b>not every part is a rectangle yet</b>');}
    if(mode==='away')return st.lifted?'The '+esc(holes.map(function(h){return h.name;}).join(' and the '))+(holes.length>1?' are':' is')+' lifted out.':'';
    var n=0;for(var y=0;y<O.h;y++)for(var x=0;x<O.w;x++)if(border(x,y))n++;
    return 'Border tiles laid: <b>'+n+'</b>'+(n?' · each tile is 1 square '+esc(U.one):'');}
  function ariaText(){if(mode==='border')return 'A '+(cfg.innerName||'mirror')+' '+inner.w+' '+U.many+' by '+inner.h+' '+U.many+'. A border '+P+' '+U.many+' wide goes around it.';
    if(mode==='away')return 'A rectangle '+O.w+' '+U.many+' by '+O.h+' '+U.many+' with '+holes.map(function(h){return 'a '+h.name+' '+h.w+' by '+h.h;}).join(' and ')+' cut out.';
    return (cfg.alt||'A shape made of rectangles.')+' Each dashed line inside it can be clicked to cut the shape.';}

  /* ── asks ── */
  function form(id,q,answers,unit,opts){opts=opts||{};var f=document.createElement('form');f.className='ag-ask sc-ask';f.dataset.id=id;
    var parts=String(q).split('[]'),h='<label>';parts.forEach(function(p,i){h+=p;if(i<parts.length-1)h+=' <input type="text" inputmode="numeric" autocomplete="off" aria-label="'+esc((opts.labels&&opts.labels[i])||String(q).replace(/<[^>]+>/g,'').replace(/\[\]/g,'what number'))+'"> ';});
    h+=(unit?' <span class="ag-u">'+unit+'</span>':'')+'</label> <button class="ok-btn" type="submit">Check</button><span class="ag-fb" aria-live="polite"></span>';f.innerHTML=h;
    var ins=[].slice.call(f.querySelectorAll('input')),fb=f.querySelector('.ag-fb');
    (st.a[id]||[]).forEach(function(v,i){if(ins[i])ins[i].value=v;});
    function mark(){f.classList.add('ok');ins.forEach(function(i){i.disabled=true;});fb.textContent='✓';}
    if(st.ok[id])mark();
    f.onsubmit=function(e){e.preventDefault();if(st.ok[id])return;var vals=ins.map(function(i){return num(i.value);});st.a[id]=ins.map(function(i){return i.value;});save();
      if(vals.some(function(v){return v==null;})){fb.textContent='';say(ins.length>1?'Fill in every box.':'Type a number.','hint');return;}
      var good=opts.anyOrder?(vals[0]===answers[0]&&vals[1]===answers[1]||vals[0]===answers[1]&&vals[1]===answers[0])&&vals.slice(2).every(function(v,i){return v===answers[i+2];})
                            :vals.every(function(v,i){return v===answers[i];});
      if(good){st.ok[id]=1;save();mark();snd.done();say(opts.right||'','good');flow();return;}
      snd.no();fb.textContent='✗';var last=vals[vals.length-1],mm=((cfg.mistakes||{})[id]||[]).concat(opts.mistakes||[]).filter(function(m){return [].concat(m.v).indexOf(last)>=0;})[0];
      say(mm?mm.text:(typeof opts.hint==='function'?opts.hint(vals):opts.hint)||'Not yet. Look at the drawing again.','hint');};
    asksEl.appendChild(f);return f;}
  function has(id){return !!asksEl.querySelector('[data-id="'+id+'"]');}

  /* what to show next: asks open one at a time, the next one after the last is right */
  function flow(){
    if(cfg.ask&&(cfg.askNow||gate())){cfg.ask.forEach(function(q,i){var id='c'+i;if(!has(id)&&(i===0||st.ok['c'+(i-1)]))form(id,q.q+' []',[q.answer],q.unit,{mistakes:q.mistakes,hint:q.hint,right:q.right});});
      if(cfg.ask.every(function(q,i){return st.ok['c'+i];}))finish();return;}
    if(mode==='split')flowSplit();else if(mode==='away')flowAway();else flowBorder();}
  function gate(){if(mode==='split')return ready();if(mode==='away')return !!st.lifted;return ['left','right','top','bottom'].every(function(k){return st.sides[k];});}
  function flowSplit(){var n=wayN(),all=n>=WAYS;
    if(all&&!ready()){finish();return;}
    if(!all&&n&&st.ways.indexOf(sig())>=0){againBtn();return;}
    if(!ready()){asksEl.innerHTML='';return;}
    var R=regions(),pre='w'+(all?WAYS-1:n);
    for(var i=0;i<R.length;i++){var r=R[i],id=pre+'p'+i;if(!has(id))form(id,'Part <b class="sc-let" style="color:'+PART_D[i%4]+'">'+LET[i]+'</b> is [] '+us+' by [] '+us+'. Its area is []',[r.w,r.h,r.w*r.h],'square '+U.many,
        {anyOrder:true,labels:['Part '+LET[i]+', one side','Part '+LET[i]+', the other side','Part '+LET[i]+', area'],
         hint:function(v){return 'Find part '+LET[i]+'\'s two sides on the drawing. If a side has no label, it is part of a longer side: subtract. Then multiply.';}});
      if(!st.ok[id])return;}
    var tot=R.reduce(function(a,r){return a+r.w*r.h;},0),tid=pre+'t';
    if(!has(tid))form(tid,R.map(function(r,i){return LET[i];}).join(' + ')+' = []',[tot],'square '+U.many,{hint:'Add the areas of all the parts.',
      mistakes:[{v:O.w*O.h,text:'That is the area of the whole big rectangle, with the missing corner too. Add only the parts.'}]});
    if(!st.ok[tid])return;
    if(all){finish();return;}
    st.ways.push(sig());save();
    if(st.ways.length<WAYS){say((cfg.wayText||'The total is '+tot+' square '+U.many+'. Now cut the same shape a different way. Is the total the same?'),'good');againBtn();return;}
    finish();}
  function againBtn(){if(row.querySelector('.sc-again'))return;var b=document.createElement('button');b.type='button';b.className='ok-btn sc-again';b.textContent='✂️ Split it a different way';
    row.insertBefore(b,row.firstChild);b.onclick=function(){st.cuts=[];save();b.remove();asksEl.innerHTML='';say('');render();};}
  function flowAway(){var whole=O.w*O.h;
    if(!has('whole'))form('whole',(cfg.wholeName||'The whole rectangle')+': '+O.w+' × '+O.h+' = []',[whole],'square '+U.many,{hint:'Multiply the two outside sides.',
      mistakes:[{v:O.w+O.h,text:'That adds the sides. Area multiplies: length × width.'},{v:2*(O.w+O.h),text:'That is the distance around. Area is the square '+U.many+' that cover it.'}]});
    if(!st.ok.whole)return;
    if(!st.lifted){say('Now grab the '+holes.map(function(h){return h.name;}).join(' and the ')+' and drag '+(holes.length>1?'them':'it')+' out of the '+(cfg.wholeName||'shape').replace(/^The /,'').toLowerCase()+'.','hint');return;}
    var left=whole;for(var i=0;i<holes.length;i++){var h=holes[i],id='h'+i;left-=h.w*h.h;
      if(!has(id))form(id,'The '+h.name+': '+h.w+' × '+h.h+' = []',[h.w*h.h],'square '+U.many,{hint:'The '+h.name+' is a rectangle too. Multiply its two sides.'});if(!st.ok[id])return;}
    if(!has('left'))form('left',(cfg.leftName||'What is left')+': '+whole+' − '+holes.map(function(h){return h.w*h.h;}).join(' − ')+' = []',[left],'square '+U.many,{hint:'Subtract the cut-out from the whole.',
      mistakes:[{v:whole+holes.reduce(function(a,h){return a+h.w*h.h;},0),text:'That adds the cut-out on. The cut-out is NOT part of it: take it away.'}]});
    if(st.ok.left)finish();}
  function flowBorder(){var sides=['left','right','top','bottom'];
    if(!sides.every(function(k){return st.sides[k];}))return;
    var W=O.w,H=O.h,A=W*H,I=inner.w*inner.h;
    var q=[['ow','The outer length: '+P+' + '+inner.w+' + '+P+' = []',W,us,[{v:inner.w+P,text:'That adds the border on one side only. The border is on BOTH sides: '+P+' + '+inner.w+' + '+P+'.'}]],
           ['oh','The outer width: '+P+' + '+inner.h+' + '+P+' = []',H,us,[{v:inner.h+P,text:'That adds the border on one side only. The border is on BOTH sides: '+P+' + '+inner.h+' + '+P+'.'}]],
           ['oa','The outer area: '+W+' × '+H+' = []',A,'square '+U.many,[{v:W+H,text:'That adds the sides. Area multiplies.'}]],
           ['ia','The '+(cfg.innerName||'mirror')+': '+inner.w+' × '+inner.h+' = []',I,'square '+U.many,[]],
           ['bd','The border: '+A+' − '+I+' = []',A-I,'square '+U.many,[{v:A+I,text:'The '+(cfg.innerName||'mirror')+' is not part of the border. Subtract it.'}]]];
    for(var i=0;i<q.length;i++){if(!has(q[i][0]))form(q[i][0],q[i][1],[q[i][2]],q[i][3],{mistakes:q[i][4],hint:'Look at the drawing: the dimension lines show the sides.'});if(!st.ok[q[i][0]])return;}
    finish();}
  function finish(){if(st.done){return;}st.done=1;save();snd.done();if(cfg.doneText||cfg.goalText)say(cfg.doneText||cfg.goalText,'good');if(cfg.onDone)cfg.onDone(root);}

  /* ── controls ── */
  /* border: four strips in a tray, dragged against the mirror by hand */
  var STRIPS=[{id:'s0',v:true},{id:'s1',v:true},{id:'s2',v:false},{id:'s3',v:false}];
  function stripHTML(v,sz){var c=v?P:inner.w,r=v?O.h:P,t='';for(var k=0;k<c*r;k++)t+='<i></i>';
    return '<span class="sc-strip-g" style="grid-template-columns:repeat('+c+','+sz+'px);grid-auto-rows:'+sz+'px">'+t+'</span>';}
  function trayRender(){if(mode!=='border')return;st.used=st.used||{};
    var left=STRIPS.filter(function(q){return !st.used[q.id];}),tz=Math.max(8,Math.round(z*0.62));
    tools.innerHTML=left.length?'<div class="sc-tray" data-drop="tray"><span class="sc-tray-h">Border strips</span>'+left.map(function(q){
      return '<span class="sc-strip" data-drag="'+q.id+'" data-v="'+(q.v?1:0)+'" tabindex="0" role="button" aria-label="A border strip, '+P+' '+(P===1?U.one:U.many)+' wide, '+(q.v?'as tall as the whole frame':'as long as the '+(cfg.innerName||'mirror'))+'. Drag it against a side, or press Enter.">'+stripHTML(q.v,tz)+'</span>';}).join('')+'</div>':'';}
  function laySide(side,qid){if(st.sides[side]){say('There is already a strip on that side.','hint');snd.no();return false;}
    st.sides[side]=1;st.used=st.used||{};st.used[qid]=1;save();snd.merge();render();trayRender();
    var left=['left','right','top','bottom'].filter(function(k){return !st.sides[k];});
    say(left.length?'The border is '+P+' '+U.many+' wide on that side. '+left.length+' side'+(left.length>1?'s':'')+' to go.':'The border goes all the way around. Look at the outside lines: '+P+' is added on BOTH sides.',left.length?'':'good');flow();return true;}
  function gridAt(e){var m=svg.getScreenCTM(),p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;p=p.matrixTransform(m.inverse());return {x:(p.x-ML)/z,y:(p.y-MT)/z};}
  if(mode==='border'&&K._u13){K._u13.style();
    root.querySelector('.sc-wrap').setAttribute('data-drop','frame');
    K._u13.dnd(root,{
      ghost:function(el){var g=document.createElement('span');g.className='sc-strip';g.innerHTML=stripHTML(el.getAttribute('data-v')==='1',Math.max(8,z-2));return g;},
      drop:function(el,t,e){var v=el.getAttribute('data-v')==='1',q=el.getAttribute('data-drag');
        if(!t||t.getAttribute('data-drop')!=='frame'||!e)return;var g=gridAt(e),side=null;
        if(v&&g.y>-2&&g.y<O.h+2){if(g.x>-3&&g.x<P+1.5)side='left';else if(g.x>P+inner.w-1.5&&g.x<O.w+3)side='right';}
        if(!v&&g.x>-2&&g.x<O.w+2){if(g.y>-3&&g.y<P+1.5)side='top';else if(g.y>P+inner.h-1.5&&g.y<O.h+3)side='bottom';}
        if(!side){snd.no();say(v?'This strip stands up. Lay it right against the left or right side of the '+(cfg.innerName||'mirror')+'.':'This strip lies flat. Lay it right against the top or bottom of the '+(cfg.innerName||'mirror')+'.','hint');return;}
        laySide(side,q);},
      key:function(el){var v=el.getAttribute('data-v')==='1',sides=v?['left','right']:['top','bottom'],k=sides.filter(function(x){return !st.sides[x];})[0];if(k)laySide(k,el.getAttribute('data-drag'));}});
    trayRender();}
  /* away: grab a cut-out and drag it out of the shape (only once the whole is found) */
  if(mode==='away'){var hd=null;
    function liftHole(i){st.lift=st.lift||{};st.lift[i]=1;if(holes.every(function(h,k){return st.lift[k];}))st.lifted=1;save();snd.split();render();
      if(!st.lifted)say('The '+holes[i].name+' is out. Now the '+holes.filter(function(h,k){return !st.lift[k];}).map(function(h){return h.name;}).join(' and the ')+'.','good');else say('');flow();}
    svg.addEventListener('pointerdown',function(e){var g=e.target.closest&&e.target.closest('.sc-hole');if(!g||!svg.contains(g))return;e.preventDefault();
      if(!st.ok.whole){snd.no();say('Find the whole first, as if nothing were cut out. Then lift it out.','hint');return;}
      try{svg.setPointerCapture(e.pointerId);}catch(x){}hd={i:+g.getAttribute('data-hole'),g:g,a:gridAt(e),id:e.pointerId};g.style.cursor='grabbing';});
    svg.addEventListener('pointermove',function(e){if(!hd||e.pointerId!==hd.id)return;var b=gridAt(e);
      /* the cut-out itself rides along: its cells are redrawn under the hand */
      hd.g.setAttribute('transform','translate('+((b.x-hd.a.x)*z)+','+((b.y-hd.a.y)*z)+')');hd.b=b;
      if(!hd.ghost){hd.ghost=1;var h=holes[hd.i];for(var yy=0;yy<h.h;yy++)for(var xx=0;xx<h.w;xx++)S('rect',{x:ML+(h.x+xx)*z,y:MT+(h.y+yy)*z,width:z,height:z,fill:'#F6D9DD',stroke:RUST,'stroke-width':1},hd.g);}});
    function holeUp(e){if(!hd||e.pointerId!==hd.id)return;var d=hd;hd=null;var h=holes[d.i],b=d.b||d.a,dx=b.x-d.a.x,dy=b.y-d.a.y;
      var nx=h.x+dx,ny=h.y+dy,out=nx>=O.w-h.w/2||ny>=O.h-h.h/2||nx<=-h.w/2||ny<=-h.h/2;
      if(out)liftHole(d.i);else{render();say('Drag it all the way out of the '+(cfg.wholeName||'shape').replace(/^The /,'').toLowerCase()+'.','hint');}}
    svg.addEventListener('pointerup',holeUp);svg.addEventListener('pointercancel',holeUp);
    svg.addEventListener('keydown',function(e){if(e.key!=='Enter'&&e.key!==' ')return;var g=e.target.closest&&e.target.closest('.sc-hole');if(!g)return;e.preventDefault();
      if(!st.ok.whole){say('Find the whole first, as if nothing were cut out. Then lift it out.','hint');return;}liftHole(+g.getAttribute('data-hole'));});}
  if(mode==='split'&&!cfg.fixed){var rb=document.createElement('button');rb.type='button';rb.className='ok-btn ok-reset';rb.textContent='↺ Take away the cuts';row.appendChild(rb);
    rb.onclick=function(){if(st.done)return;st.cuts=[];save();asksEl.innerHTML='';say('');render();};}
  function toggle(id){if(cfg.fixed||st.done||row.querySelector('.sc-again'))return;
    var i=st.cuts.indexOf(id);if(i>=0)st.cuts.splice(i,1);else st.cuts.push(id);
    if(wayN()&&st.ways.indexOf(sig())>=0&&ready()){st.cuts.splice(st.cuts.indexOf(id),1);snd.no();save();render();say('You already split it that way. Try a cut along a different line.','hint');return;}
    save();snd.split();asksEl.innerHTML='';render();
    var R=regions();
    if(R.length>PARTS)say('That makes '+R.length+' parts. Here you need only '+PARTS+'. Click a red cut to take it away.','hint');
    else if(R.length>1&&!R.every(function(r){return r.rect;}))say('One part is not a rectangle yet. Look for a line that starts at the inside corner.','hint');
    else if(R.length===PARTS)say('Every part is a rectangle. Now find each part\'s area.','good');else say('');
    flow();}
  svg.addEventListener('click',function(e){var g=e.target.closest&&e.target.closest('.sc-cut');if(g)toggle(g.getAttribute('data-cut'));});
  svg.addEventListener('keydown',function(e){var g=e.target.closest&&e.target.closest('.sc-cut');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();var id=g.getAttribute('data-cut');toggle(id);
    var n=svg.querySelector('.sc-cut[data-cut="'+id+'"]');if(n)n.focus();}});
  var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(render,120);});
  render();
  /* rebuild asks from saved state (finished ways keep their record) */
  flow();if(st.done&&(cfg.doneText||cfg.goalText))say(cfg.doneText||cfg.goalText,'good');
  return {state:st,regions:regions,render:render};
}
K.shapeCutter=shapeCutter;
})(OAOKit);

/* ═══ OAO MATH KIT, part 5 · Fence Builder (Nov 2026, Unit 11 · 4.11.04 perimeter) ═══
   Dimensions 11-4: students build a fence with toothpicks, each one 1 unit long, and walk the distance around.
   Rails are laid ONE unit at a time along the edge of a garden drawn on graph paper, side lengths on dimension
   lines OUTSIDE it, the way Dimensions draws it. The tool never adds the sides up for them.
   Laying (Dec 2026, Porter: no remote buttons): grab the loose end of the fencing on the coil and drag it along an edge;
   one rail unrolls for each grid unit it passes, starting at a side's corner or at the end of the fence already on that
   side, and it carries on round a corner onto the next side. Drag the end back along the side to roll rails up, or drop
   a side's end knob on the coil to roll that whole side up. Keyboard: arrow keys pick a rail slot, Space lays the next
   rail or lifts the last one.
   mode:'walk'     the garden's two sides are given. Students lay rails all the way around, the running total ticks
                   up side by side, then they type the distance around.
   mode:'missing'  a set length of fencing (cfg.total) and ONE side given (cfg.known). The two short sides start at
                   nothing and GROW as rails are laid, so the garden closes only when the fencing runs out and the
                   two short sides match. The unknown sides show "?" until then.
   mode:'free'     no given sides: a fixed number of rails (cfg.rails) and students build any closed garden they
                   like. record:true + need:n collects the different gardens they make, with each one's area.
   cfg = { key, unit:{s,one,many}, mode, cell, todo, w, h (walk), total, known (missing), rails (free),
           maxSide, name ('garden'), ask:[{id,q,unit,answer,accept,mistakes,hint}] (replaces the built-in asks),
           mistakes:{<ask id>:[{v,text}]}, askNow, record, need, goalText, doneText, onGoal(root), onDone(root) }
   Built-in ask ids: walk 'p' · missing 'two', 'left', 'short'. */
(function(K){
'use strict';
var snd=K._snd,ls=K._ls,lsSet=K._lsSet;
var NS='http://www.w3.org/2000/svg',NAVY='#0E1C42',GRID='#E1E5EE',RUST='#9E4552';
var WOOD='#A2703F',WOOD_D='#6E4A26',GRASS='#EAF6EC',GRASS_L='#CFE8D5',FONT='Nunito,Arial,sans-serif';
var SIDE=['t','r','b','l'],SIDE_NAME={t:'the top',r:'the right side',b:'the bottom',l:'the left side'};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function num(v){var t=String(v==null?'':v).replace(/[,\s]/g,'');return t===''||isNaN(+t)?null:+t;}
function S(tag,a,p){var e=document.createElementNS(NS,tag);for(var k in a){if(k==='text')e.textContent=a[k];else e.setAttribute(k,a[k]);}if(p)p.appendChild(e);return e;}

function fenceBuilder(root,cfg){
  var U=cfg.unit||{s:'',one:'unit',many:'units'},mode=cfg.mode||'walk',NAME=cfg.name||'garden';
  var KNOWN=cfg.known||0,TOTAL=cfg.total||0,RAILS=cfg.rails||0;
  var CAP=cfg.maxSide||(mode==='missing'?Math.max(1,Math.floor((TOTAL-2*KNOWN)/2)+2)
                       :mode==='free'?Math.max(1,Math.floor(RAILS/2)-1):0);
  /* how many rail slots each side offers */
  var MAX={t:mode==='walk'?cfg.w:mode==='missing'?KNOWN:CAP,
           b:mode==='walk'?cfg.w:mode==='missing'?KNOWN:CAP,
           r:mode==='walk'?cfg.h:CAP, l:mode==='walk'?cfg.h:CAP};
  var SUPPLY=mode==='missing'?TOTAL:mode==='free'?RAILS:0;
  var st=ls(cfg.key,null)||{s:{t:0,r:0,b:0,l:0},a:{},ok:{},found:[],goal:false,done:false};
  st.s=st.s||{t:0,r:0,b:0,l:0};st.a=st.a||{};st.ok=st.ok||{};st.found=st.found||[];

  function amt(n){return n+' '+(n===1?U.one:U.many);}   /* "1 foot", not "1 feet" */
  function laid(){return st.s.t+st.s.r+st.s.b+st.s.l;}
  function left(){return SUPPLY-laid();}
  function curW(){return mode==='walk'?cfg.w:mode==='missing'?KNOWN:Math.max(1,Math.max(st.s.t,st.s.b));}
  function curH(){return mode==='walk'?cfg.h:Math.max(1,Math.max(st.s.r,st.s.l));}
  function closed(){return st.s.t===st.s.b&&st.s.r===st.s.l&&st.s.t>0&&st.s.r>0;}

  /* ── the questions under the picture ───────────────────────────────── */
  var DEF={walk:[{id:'p',q:'The distance all the way around the '+NAME+' =',unit:U.s,answer:2*(cfg.w+cfg.h),
        mistakes:[{v:cfg.w*cfg.h,text:'That is the area: the squares INSIDE. Perimeter is the distance around the edge. Add the sides.'},
                  {v:cfg.w+cfg.h,text:'That is one long side and one short side. A rectangle has two of each. Walk all four.'}],
        hint:'Add every side once: '+'length + width + length + width.'}],
    missing:[{id:'two',q:'The two long sides use',unit:U.s,answer:2*KNOWN,
        mistakes:[{v:KNOWN,text:'That is ONE long side. A rectangle has two of them.'}],hint:'One long side is '+KNOWN+' '+U.many+'. There are two.'},
      {id:'left',q:'Fencing left for the two short sides =',unit:U.s,answer:TOTAL-2*KNOWN,
        mistakes:[{v:(TOTAL-2*KNOWN)/2,text:'That is what ONE short side gets. First find what is left for both of them.'}],
        hint:'Take the two long sides away from all the fencing.'},
      {id:'short',q:'So each short side =',unit:U.s,answer:(TOTAL-2*KNOWN)/2,
        mistakes:[{v:TOTAL-2*KNOWN,text:'That is what is left for BOTH short sides. They share it. Split it in two.'}],
        hint:'The two short sides are the same length. Share what is left between them.'}],
    free:[]};
  var asks=(cfg.ask||DEF[mode]||[]).map(function(q,i){
    var extra=cfg.mistakes&&q.id&&cfg.mistakes[q.id];
    return extra?Object.assign({},q,{mistakes:(q.mistakes||[]).concat(extra)}):q;});

  root.classList.add('ok-tool','fb');
  root.innerHTML=(cfg.todo?'<p class="ok-do">'+cfg.todo+'</p>':'')
    +'<div class="fb-wrap"><svg class="fb-svg" tabindex="0" role="application" aria-label="A '+esc(NAME)+' on grid paper. Each rail of fence is 1 '+esc(U.one)+' long. Grab the loose end of the fencing on the coil and drag it along an edge to unroll rails; drag back to roll them up. Arrow keys pick a rail slot, Space lays the next rail or lifts the last one."></svg></div>'
    +'<div class="ok-sym fb-sym" aria-live="polite"></div>'
    +(cfg.record?'<div class="ag-found fb-found"></div>':'')
    +(asks.length?'<div class="ag-asks fb-asks">'+asks.map(function(q,i){
        return '<form class="ag-ask fb-ask" data-i="'+i+'" data-id="'+esc(q.id||i)+'"><label>'+q.q+' <input type="text" inputmode="numeric" autocomplete="off" aria-label="'+esc(String(q.q).replace(/<[^>]+>/g,''))+'" value="'+esc(st.a[i]||'')+'"> <span class="ag-u">'+esc(q.unit||U.s)+'</span></label> <button class="ok-btn" type="submit">Check</button><span class="ag-fb" aria-live="polite"></span></form>';}).join('')+'</div>':'')
    +'<div class="ok-msg" aria-live="polite"></div>'
    +'<div class="ok-row"><button class="ok-btn ok-reset" type="button">↺ Take the fence down</button></div>';
  var svg=root.querySelector('.fb-svg'),msg=root.querySelector('.ok-msg'),sym=root.querySelector('.fb-sym'),
      asksEl=root.querySelector('.fb-asks');
  if(asksEl&&!cfg.askNow&&mode!=='free')asksEl.hidden=!(st.goal||st.done);
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.innerHTML=t||'';}
  function save(){lsSet(cfg.key,st);}

  /* ── laying and lifting ─────────────────────────────────────────────── */
  function set(side,n){
    n=Math.max(0,Math.min(MAX[side],n));
    if(n===st.s[side])return false;
    if(n>st.s[side]&&SUPPLY&&laid()+(n-st.s[side])>SUPPLY){
      say('There is not enough fencing left. You have <b>'+amt(left())+'</b> on the coil.','hint');snd.no();return false;}
    st.s[side]=n;return true;}
  function after(){save();render();
    var was=st.goal;
    var spoke=mode==='free'&&record();  /* the new garden is written down before the goal is weighed */
    if(!was&&goalMet()){st.goal=true;save();snd.done();if(asksEl)asksEl.hidden=false;
      if(cfg.onGoal)cfg.onGoal(root);
      if(cfg.goalText)say(cfg.goalText,'good');
      else if(!spoke)say('');           /* never leave a half-finished message up once it is built */}
    else if(!st.goal&&!spoke)coach();
    finish();}
  function goalMet(){
    if(mode==='walk')return st.s.t===cfg.w&&st.s.b===cfg.w&&st.s.r===cfg.h&&st.s.l===cfg.h;
    if(mode==='missing')return left()===0&&st.s.t===KNOWN&&st.s.b===KNOWN&&st.s.r===st.s.l&&st.s.r>0;
    if(cfg.record)return st.found.length>=(cfg.need||1);
    return left()===0&&closed();}
  /* says what is still missing, never the answer */
  function coach(){
    if(mode==='walk'){var gaps=SIDE.filter(function(k){return st.s[k]<MAX[k];});
      if(!gaps.length)return;
      if(gaps.length===4&&laid()===0)return say('');
      return say('There is still a gap on '+SIDE_NAME[gaps[0]]+'. A fence has to go all the way around.','hint');}
    if(mode==='missing'){
      if(st.s.t<KNOWN||st.s.b<KNOWN)return say('Lay both long sides first. They are '+amt(KNOWN)+' each.','hint');
      if(left()>0)return say('You used the two long sides. There is still <b>'+amt(left())+'</b> of fencing on the coil for the two short sides.','hint');
      if(st.s.r!==st.s.l)return say('The fencing is all used, but the two short sides do not match: <b>'+st.s.r+'</b> and <b>'+st.s.l+'</b>. Opposite sides of a rectangle are the same length.','hint');
      return say('');}
    if(left()>0)return say('You still have <b>'+amt(left())+'</b> of fencing. Use every rail.','hint');
    if(!closed())return say('Opposite sides have to match: top and bottom, left and right.','hint');
    say('');}
  /* free mode: each different closed garden is written down with its area */
  function record(){
    if(!cfg.record||!closed()||left()!==0)return false;
    var a=Math.min(st.s.t,st.s.r),b=Math.max(st.s.t,st.s.r),id=a+'x'+b;
    if(st.found.indexOf(id)<0){st.found.push(id);save();snd.done();renderFound();
      say('A new '+NAME+': <b>'+a+' by '+b+'</b>. It holds <b>'+(a*b)+'</b> square '+U.many+'. '
        +(st.found.length<(cfg.need||1)?'Take the fence down and build a different one with the same '+RAILS+' rails.':''),'good');}
    else say('You already built '+a+' by '+b+'. Turning it sideways makes the same '+NAME+'. Try different side lengths.','hint');
    return true;}
  function renderFound(){var f=root.querySelector('.fb-found');if(!f)return;
    f.innerHTML='<b>Gardens built ('+st.found.length+(cfg.need?' of '+cfg.need:'')+'):</b> '
      +(st.found.length?st.found.map(function(id){var p=id.split('x');
        return '<span class="ag-chip">'+p[0]+' by '+p[1]+' '+U.s+' · '+(p[0]*p[1])+' sq '+U.s+'</span>';}).join(' '):'none yet');}
  function finish(){if(st.done)return;
    var allAsk=asks.every(function(q,i){return st.ok[i];});
    if((st.goal||cfg.askOnly)&&allAsk){st.done=true;save();if(cfg.doneText)say(cfg.doneText,'good');if(cfg.onDone)cfg.onDone(root);}
    else if(allAsk&&asks.length&&!st.goal&&!cfg.askOnly)
      say(cfg.needText||'Your numbers are right. Now lay the fence all the way around so you can see it.','hint');}

  /* ── drawing ────────────────────────────────────────────────────────── */
  var z=30,ML=56,MT=40,MR=132,MB=34;   /* room on the right for the dimension line AND the coil */
  function slots(){   /* every rail slot, in reading order, for the keyboard and for hit-testing */
    var out=[],k;
    for(k=0;k<MAX.t;k++)out.push({side:'t',i:k});
    for(k=0;k<MAX.r;k++)out.push({side:'r',i:k});
    for(k=0;k<MAX.b;k++)out.push({side:'b',i:k});
    for(k=0;k<MAX.l;k++)out.push({side:'l',i:k});
    return out;}
  var cur=0;
  function geom(side,i,W,H){   /* where slot i of a side sits, in grid units: {x,y,w,h,horiz} */
    if(side==='t')return {x:i,y:0,horiz:true};
    if(side==='b')return {x:i,y:H,horiz:true};
    if(side==='l')return {x:0,y:i,horiz:false};
    return {x:W,y:i,horiz:false};}
  function endXY(k,W,H){var c=st.s[k],X=function(u){return ML+u*z;},Y=function(u){return MT+u*z;};
    return k==='t'?{x:X(c),y:Y(0)}:k==='b'?{x:X(c),y:Y(H)}:k==='l'?{x:X(0),y:Y(c)}:{x:X(W),y:Y(c)};}
  function render(){
    var W=curW(),H=curH(),rows=Math.max(H,mode==='walk'?cfg.h:CAP),cols=Math.max(W,MAX.t);
    var avail=Math.max(260,(root.clientWidth||640)-8);
    z=Math.max(14,Math.min(cfg.cell||30,Math.floor((avail-ML-MR)/Math.max(1,cols))));
    var Wd=ML+cols*z+MR,Ht=MT+rows*z+MB;
    svg.setAttribute('viewBox','0 0 '+Wd+' '+Ht);svg.setAttribute('width',Wd);svg.style.maxWidth='100%';
    while(svg.firstChild)svg.removeChild(svg.firstChild);
    S('defs',{},svg).innerHTML='<marker id="fbA'+cfg.key+'" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="'+NAVY+'"/></marker>';
    var X=function(u){return ML+u*z;},Y=function(u){return MT+u*z;};
    /* grid paper */
    var x,y;
    for(y=0;y<=rows;y++)S('line',{x1:X(0),y1:Y(y),x2:X(cols),y2:Y(y),stroke:GRID,'stroke-width':1},svg);
    for(x=0;x<=cols;x++)S('line',{x1:X(x),y1:Y(0),x2:X(x),y2:Y(rows),stroke:GRID,'stroke-width':1},svg);
    /* the ground inside the fence */
    S('rect',{x:X(0),y:Y(0),width:W*z,height:H*z,fill:closed()||mode==='walk'?GRASS:GRASS_L,stroke:'none'},svg);
    /* the four sides, slot by slot */
    var S4=SIDE,fs=Math.max(10,Math.min(14,z*0.46));
    S4.forEach(function(side){
      for(var i=0;i<MAX[side];i++){
        var g=geom(side,i,W,H),on=i<st.s[side];
        var gx=X(g.x),gy=Y(g.y);
        var rx=g.horiz?gx+2:gx-3,ry=g.horiz?gy-3:gy+2,rw=g.horiz?z-4:6,rh=g.horiz?6:z-4;
        /* a slot past the current corner is a faint ghost: the garden has not grown that far yet */
        var ghost=(side==='b'&&g.y>H)||(side==='r'&&g.x>W)||(!on&&((side==='r'||side==='l')&&i>=Math.max(st.s.r,st.s.l)+1));
        S('rect',{x:rx,y:ry,width:rw,height:rh,rx:3,
          fill:on?WOOD:'none',stroke:on?WOOD_D:(ghost?'#DCE0E8':'#9aa6c4'),'stroke-width':on?1.4:1.6,
          'stroke-dasharray':on?'':'4 3',style:'pointer-events:none'},svg);
        /* a fat see-through hit area over each slot: a 6px rail is too thin to tap, and an
           unlaid rail is fill:none, which catches no pointer at all (the 11.03 lesson, again) */
        S('rect',{x:g.horiz?gx:gx-9,y:g.horiz?gy-9:gy,width:g.horiz?z:18,height:g.horiz?18:z,
          fill:'transparent','data-s':side,'data-i':i,class:'fb-hit',style:'cursor:pointer'},svg);
        /* posts at the ends of a laid rail */
        if(on){S('circle',{cx:gx,cy:gy,r:2.6,fill:WOOD_D,style:'pointer-events:none'},svg);
          var e=g.horiz?{x:gx+z,y:gy}:{x:gx,y:gy+z};
          S('circle',{cx:e.x,cy:e.y,r:2.6,fill:WOOD_D,style:'pointer-events:none'},svg);}}});
    /* dimension lines OUTSIDE, the way Dimensions draws them; "?" while a side is unknown */
    var mk='url(#fbA'+cfg.key+')';
    function dimTop(){var txt=mode==='missing'?KNOWN+' '+U.s
          :mode==='walk'?W+' '+U.s
          :(st.s.t===st.s.b&&st.s.t>0&&left()===0?W+' '+U.s:'?');
      S('line',{x1:X(0),y1:Y(0)-22,x2:X(W),y2:Y(0)-22,stroke:NAVY,'stroke-width':1.6,'marker-start':mk,'marker-end':mk},svg);
      S('rect',{x:X(W/2)-(txt.length*4+8),y:Y(0)-33,width:txt.length*8+16,height:20,rx:4,fill:'#fff'},svg);
      S('text',{x:X(W/2),y:Y(0)-18,'text-anchor':'middle','font-size':15,'font-weight':800,fill:NAVY,'font-family':FONT,text:txt},svg);}
    function dimRight(){
      var txt=mode==='walk'?H+' '+U.s:(st.s.r===st.s.l&&st.s.r>0&&left()===0?H+' '+U.s:'?');
      S('line',{x1:X(W)+22,y1:Y(0),x2:X(W)+22,y2:Y(H),stroke:NAVY,'stroke-width':1.6,'marker-start':mk,'marker-end':mk},svg);
      S('text',{x:X(W)+30,y:Y(H/2)+5,'font-size':15,'font-weight':800,fill:NAVY,'font-family':FONT,text:txt},svg);}
    dimTop();dimRight();
    /* the coil of fencing, always beside the garden; its loose end is what the student grabs */
    var cx=X(cols)+78,cy=MT+16,r=(!SUPPLY||left()>0)?(SUPPLY?Math.max(7,Math.min(17,5+left())):15):0,cg=S('g',{class:'fb-coil','data-drop':'coil'},svg);
    S('circle',{cx:cx,cy:cy+8,r:26,fill:'transparent'},cg);   /* somewhere to drop a side's end, even when the coil is used up */
    if(r){for(var q=0;q<3;q++)S('circle',{cx:cx,cy:cy,r:r-q*3.2,fill:q?'none':'#FFF8EC',stroke:WOOD,'stroke-width':2.4},cg);
      S('circle',{cx:cx-r-4,cy:cy+r-2,r:9,fill:'#fff',stroke:WOOD_D,'stroke-width':2.4,class:'fb-grab','data-end':'coil',style:'cursor:grab;touch-action:none'},cg);
      S('text',{x:cx-r-4,y:cy+r+2,'text-anchor':'middle','font-size':10,'font-weight':900,fill:WOOD_D,'font-family':FONT,style:'pointer-events:none',text:'✋'},cg);}
    else S('text',{x:cx,y:cy+5,'text-anchor':'middle','font-size':15,fill:WOOD_D,'font-family':FONT,text:'✓'},cg);
    S('text',{x:cx,y:cy+Math.max(r,8)+18,'text-anchor':'middle','font-size':12,'font-weight':800,fill:WOOD_D,'font-family':FONT,
      text:SUPPLY?left()+' '+U.s+' left':'fencing'},cg);
    /* the end of the fence on each side: a knob to grab and carry on, or drop on the coil */
    SIDE.forEach(function(k){if(!st.s[k])return;var e=endXY(k,W,H);
      S('circle',{cx:e.x,cy:e.y,r:7,fill:WOOD,stroke:'#fff','stroke-width':2,class:'fb-grab','data-end':k,style:'cursor:grab;touch-action:none'},svg);});
    wire=S('g',{style:'pointer-events:none'},svg);
    /* keyboard cursor */
    if(document.activeElement===svg){var sl=slots()[cur];
      if(sl){var g2=geom(sl.side,sl.i,W,H),gx2=X(g2.x),gy2=Y(g2.y);
        S('rect',{x:(g2.horiz?gx2:gx2-6)+0,y:(g2.horiz?gy2-6:gy2)+0,width:g2.horiz?z:12,height:g2.horiz?12:z,
          fill:'none',stroke:'#2F6FDE','stroke-width':3,rx:3,style:'pointer-events:none'},svg);}}
    /* the running total: side by side, never added up for them */
    var parts=SIDE.filter(function(k){return st.s[k];}).map(function(k){return st.s[k];});
    sym.innerHTML=mode==='free'
      ? 'Rails used: <b>'+laid()+'</b> of '+RAILS+(closed()&&left()===0?' · this '+NAME+' is '+Math.min(st.s.t,st.s.r)+' by '+Math.max(st.s.t,st.s.r)+' '+U.many:'')
      : 'Fence laid: '+(parts.length>1?parts.join(' + ')+' = ':'')+'<b>'+laid()+'</b> '+(laid()===1?U.one:U.many)
        +(SUPPLY?' · on the coil: <b>'+left()+'</b> '+(left()===1?U.one:U.many):'');
  }

  /* ── input ──────────────────────────────────────────────────────────── */
  function hit(e){var t=document.elementFromPoint(e.clientX,e.clientY);
    t=t&&t.closest&&t.closest('[data-s]');return t&&svg.contains(t)?t:null;}
  /* unrolling: the drag owns one side at a time and follows the pointer along it, rail by rail, from the run's end */
  var drag=null,wire=null;
  function pt(e){var m=svg.getScreenCTM(),p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;p=p.matrixTransform(m.inverse());return p;}
  function grow(side,i){   /* lay or roll rails so the side ends at slot i (laid) */
    var want=i+1,have=st.s[side];if(want===have)return false;
    if(want>have&&SUPPLY&&left()<want-have){want=have+left();
      if(!drag.warned){drag.warned=1;say('There is not enough fencing left. You have <b>'+amt(left())+'</b> on the coil.','hint');snd.no();}
      if(want===have)return false;}
    st.s[side]=Math.max(0,Math.min(MAX[side],want));return true;}
  svg.addEventListener('pointerdown',function(e){var g=e.target.closest&&e.target.closest('[data-end]');if(!g||!svg.contains(g))return;e.preventDefault();
    try{svg.setPointerCapture(e.pointerId);}catch(x){}var w=g.getAttribute('data-end');drag={id:e.pointerId,own:w==='coil'?null:w,from:w,moved:false};});
  svg.addEventListener('pointermove',function(e){if(!drag||e.pointerId!==drag.id)return;drag.moved=true;
    var t=hit(e),changed=false;
    if(t){var side=t.getAttribute('data-s'),i=+t.getAttribute('data-i');
      /* a side is taken up at its next gap (its corner or its run's end), and only once the hand is well inside that gap,
         so running down one side past a corner does not catch the side that starts there */
      if(side!==drag.own&&i===st.s[side]){var q=pt(e),hx=+t.getAttribute('x')+(+t.getAttribute('width'))/2,hy=+t.getAttribute('y')+(+t.getAttribute('height'))/2,
          horiz=+t.getAttribute('width')>+t.getAttribute('height');
        if(Math.abs(horiz?q.x-hx:q.y-hy)<=0.3*z)drag.own=side;}
      if(side===drag.own&&(i<=st.s[side]||i===st.s[side]))changed=grow(side,i);
      else if(side===drag.own&&i>st.s[side])changed=grow(side,i);}
    if(changed){drag.changed=true;snd.click();render();}
    /* the loose end follows the hand */
    if(wire){while(wire.firstChild)wire.removeChild(wire.firstChild);var q=pt(e);
      S('circle',{cx:q.x,cy:q.y,r:7,fill:WOOD,stroke:'#fff','stroke-width':2},wire);}});
  function endDrag(e){if(!drag||e.pointerId!==drag.id)return;var d=drag;drag=null;
    var t=document.elementFromPoint(e.clientX,e.clientY),onCoil=t&&t.closest&&t.closest('[data-drop="coil"]');
    if(onCoil&&d.from!=='coil'&&st.s[d.from]){st.s[d.from]=0;snd.split();d.changed=true;}
    if(d.changed)after();else render();   /* nothing laid: keep what was said (e.g. the coil is empty) */}
  svg.addEventListener('pointerup',endDrag);svg.addEventListener('pointercancel',endDrag);
  svg.addEventListener('keydown',function(e){
    var L=slots();
    if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();cur=(cur+1)%L.length;render();sr();return;}
    if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();cur=(cur-1+L.length)%L.length;render();sr();return;}
    if(e.key===' '||e.key==='Enter'){e.preventDefault();var sl=L[cur];if(!sl)return;
      /* one rail at a time, next to the run: the next gap lays one, the last rail lifts one */
      if(sl.i===st.s[sl.side]){drag={warned:0};var ok2=grow(sl.side,sl.i);drag=null;if(ok2){snd.click();after();}}
      else if(sl.i===st.s[sl.side]-1){st.s[sl.side]--;snd.click();after();}
      else{snd.no();say('Rails go next to the fence already on '+SIDE_NAME[sl.side]+', starting at its corner.','hint');}
      sr();}});
  var live=document.createElement('span');live.className='ok-sr';live.setAttribute('aria-live','polite');root.appendChild(live);
  function sr(){var sl=slots()[cur];if(!sl)return;
    live.textContent=SIDE_NAME[sl.side]+', rail '+(sl.i+1)+' of '+MAX[sl.side]+', '+(sl.i<st.s[sl.side]?'laid':'empty')+'.';}
  svg.addEventListener('focus',render);svg.addEventListener('blur',render);
  root.querySelector('.ok-reset').onclick=function(){st.s={t:0,r:0,b:0,l:0};save();render();say('');};
  [].forEach.call(root.querySelectorAll('.fb-ask'),function(f){
    var i=+f.dataset.i,q=asks[i],inp=f.querySelector('input'),fb=f.querySelector('.ag-fb');
    function mark(){f.classList.add('ok');inp.disabled=true;fb.textContent='✓';}
    if(st.ok[i])mark();
    f.onsubmit=function(e){e.preventDefault();var v=num(inp.value);st.a[i]=inp.value;save();
      if(v==null){fb.textContent='';say('Type a number.','hint');return;}
      if([q.answer].concat(q.accept||[]).some(function(a){return num(a)===v;})){
        st.ok[i]=true;save();mark();snd.done();say(q.right||'','good');if(q.onRight)q.onRight(root);finish();return;}
      var m=(q.mistakes||[]).filter(function(x){return [].concat(x.v).some(function(a){return num(a)===v;});})[0];
      snd.no();fb.textContent='✗';say(m?m.text:(q.hint||'Not yet. Check your work and try again.'),'hint');};});
  var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(render,120);});
  render();renderFound();
  if(st.goal&&asksEl)asksEl.hidden=false;
  if(st.done&&cfg.doneText)say(cfg.doneText,'good');
  return {state:st,laid:laid,left:left,sides:st.s,render:render};
}
K.fenceBuilder=fenceBuilder;
})(OAOKit);


/* ─────────────────────────────────────────────────────────────────────────
   Perimeter Walker (OAOKit.perimeterWalker) — Lesson 4.11.05, composite perimeter.
   An L-shape: a bounding rectangle (bw × bh) with ONE corner notch (notch.w × notch.h),
   the corner where the old well sits. Drawn to scale on graph paper, dimension lines
   OUTSIDE the shape, a "?" on a side that carries no number — the same look as the
   Shape Cutter and the Fence Builder.
     mode 'walk'  (M1): find the two missing sides by subtraction, walk every side once,
                        then add all six sides.
     mode 'slide' (M2): slide the two cut sides out to the bounding rectangle BY HAND (Dec 2026, Porter: no ▶
                        button): grab the knob on the short cut side and drag it up to the top line, grab
                        the knob on the tall cut side and drag it out to the right line. Each side keeps its
                        length. The ground inside changes, but the perimeter does not.
   The notch is top-right. Perimeter is always 2 × (bw + bh), the same as the rectangle
   that boxes it — that is the whole point of the slide. ───────────────────────────── */
(function(K){
var snd=K._snd,ls=K._ls,lsSet=K._lsSet;
var NS='http://www.w3.org/2000/svg',NAVY='#0E1C42',GRID='#E1E5EE',RUST='#9E4552',GRASS='#EAF6EC',
    NEW='#FFF1BF',NEW_D='#B98A00',WELL='#5B7BA6',GOLD='#F2B705',GOLD_D='#B98A00',FONT='Nunito,Arial,sans-serif';
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function num(v){var t=String(v==null?'':v).replace(/[,\s]/g,'');return t===''||isNaN(+t)?null:+t;}
function S(tag,a,p){var e=document.createElementNS(NS,tag);for(var k in a){if(k==='text')e.textContent=a[k];else e.setAttribute(k,a[k]);}if(p)p.appendChild(e);return e;}

function perimeterWalker(root,cfg){
  var U=cfg.unit||{s:'',one:'unit',many:'units'},us=U.s,mode=cfg.mode||'walk',NAME=cfg.name||'pen';
  var bw=cfg.bw,bh=cfg.bh,nw=cfg.notch.w,nh=cfg.notch.h,wellName=cfg.wellName||'well';
  var nx0=bw-nw;                                   /* notch top-right */
  function inNotch(x,y){return x>=nx0&&x<bw&&y>=0&&y<nh;}
  function inShape(x,y){return x>=0&&y>=0&&x<bw&&y<bh&&!inNotch(x,y);}
  var topP=bw-nw,rightP=bh-nh,PERIM=2*(bw+bh),AREA=bw*bh-nw*nh,BAREA=bw*bh;
  var st=ls(cfg.key,null)||{a:{},ok:{},walked:{},slid:false,done:false};
  st.a=st.a||{};st.ok=st.ok||{};st.walked=st.walked||{};st.mv=st.mv||{};
  var live={v:0,h:0};   /* how far a cut side is being dragged right now, in grid units */
  function save(){lsSet(cfg.key,st);}

  /* the six sides, clockwise from the top-left corner, with length and whether its number is known */
  var SIDES=[
    {id:'top',   len:topP,  seg:[0,0,topP,0],     known:function(){return !!st.ok.a;}},
    {id:'cutv',  len:nh,    seg:[topP,0,topP,nh],  known:function(){return true;}},
    {id:'cuth',  len:nw,    seg:[topP,nh,bw,nh],   known:function(){return true;}},
    {id:'right', len:rightP,seg:[bw,nh,bw,bh],     known:function(){return !!st.ok.b;}},
    {id:'bottom',len:bw,    seg:[bw,bh,0,bh],      known:function(){return true;}},
    {id:'left',  len:bh,    seg:[0,bh,0,0],        known:function(){return true;}}];
  function allWalked(){return SIDES.every(function(s){return st.walked[s.id];});}
  function walkSum(){return SIDES.filter(function(s){return st.walked[s.id];}).map(function(s){return s.len;});}

  root.classList.add('ok-tool','pw');
  root.innerHTML=(cfg.todo?'<p class="ok-do">'+cfg.todo+'</p>':'')
    +'<div class="pw-wrap"><svg class="pw-svg" tabindex="0" role="application" aria-label="'+esc(ariaText())+'"></svg></div>'
    +'<div class="ok-sym pw-sym" aria-live="polite"></div>'
    +'<div class="ok-row pw-row"></div>'
    +'<div class="ag-asks pw-asks"></div>'
    +'<div class="ok-msg" aria-live="polite"></div>';
  var svg=root.querySelector('.pw-svg'),sym=root.querySelector('.pw-sym'),row=root.querySelector('.pw-row'),
      asksEl=root.querySelector('.pw-asks'),msg=root.querySelector('.ok-msg');
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.innerHTML=t||'';}
  function ariaText(){return 'An L-shaped '+NAME+' on grid paper, '+bw+' '+U.many+' along the bottom and '+bh+' up the side, with a '+nw+' by '+nh+' corner cut away for the '+wellName+'. Two sides carry no number.';}

  var z=28,ML=58,MT=44,MR=58,MB=36;
  function render(){
    var slid=mode==='slide'&&st.slid;
    var avail=Math.max(260,(root.clientWidth||640)-8);
    z=Math.max(14,Math.min(cfg.cell||30,Math.floor((avail-ML-MR)/bw)));
    var Wd=ML+bw*z+MR,Ht=MT+bh*z+MB;
    svg.setAttribute('viewBox','0 0 '+Wd+' '+Ht);svg.setAttribute('width',Wd);svg.style.maxWidth='100%';
    while(svg.firstChild)svg.removeChild(svg.firstChild);
    S('defs',{},svg).innerHTML='<marker id="pwA'+cfg.key+'" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="'+NAVY+'"/></marker>';
    var X=function(u){return ML+u*z;},Y=function(u){return MT+u*z;},x,y;
    for(y=0;y<=bh;y++)S('line',{x1:X(0),y1:Y(y),x2:X(bw),y2:Y(y),stroke:GRID,'stroke-width':1},svg);
    for(x=0;x<=bw;x++)S('line',{x1:X(x),y1:Y(0),x2:X(x),y2:Y(bh),stroke:GRID,'stroke-width':1},svg);
    for(y=0;y<bh;y++)for(x=0;x<bw;x++){
      if(inShape(x,y))S('rect',{x:X(x),y:Y(y),width:z,height:z,fill:GRASS,stroke:'none',style:'pointer-events:none'},svg);
      else if(slid)S('rect',{x:X(x),y:Y(y),width:z,height:z,fill:NEW,stroke:'none',style:'pointer-events:none'},svg);}
    if(slid)outline(function(a,b){return a>=0&&b>=0&&a<bw&&b<bh;},NAVY,3,X,Y);
    else{ /* the six sides as lines, so the two cut sides can be moved on their own */
      var ov=st.mv.v?nw:live.v,oh=st.mv.h?nh:live.h;
      SIDES.forEach(function(sd){var g=sd.seg.slice();
        if(sd.id==='cutv'){g[0]+=ov;g[2]+=ov;}if(sd.id==='cuth'){g[1]-=oh;g[3]-=oh;}
        var moved=(sd.id==='cutv'&&ov>0)||(sd.id==='cuth'&&oh>0);
        if(moved)S('line',{x1:X(sd.seg[0]),y1:Y(sd.seg[1]),x2:X(sd.seg[2]),y2:Y(sd.seg[3]),stroke:NAVY,'stroke-width':1.6,'stroke-dasharray':'5 4',opacity:.5,style:'pointer-events:none'},svg);
        S('line',{x1:X(g[0]),y1:Y(g[1]),x2:X(g[2]),y2:Y(g[3]),stroke:moved?GOLD_D:NAVY,'stroke-width':moved?4:3,'stroke-linecap':'square',style:'pointer-events:none'},svg);});}
    if(slid){
      outline(inNotch,NEW_D,2,X,Y,'5 4');
      S('line',{x1:X(topP),y1:Y(0)-11,x2:X(bw),y2:Y(0)-11,stroke:NEW_D,'stroke-width':2,'marker-end':'url(#pwA'+cfg.key+')',style:'pointer-events:none'},svg);
      S('line',{x1:X(bw)+11,y1:Y(nh),x2:X(bw)+11,y2:Y(bh),stroke:NEW_D,'stroke-width':2,'marker-end':'url(#pwA'+cfg.key+')',style:'pointer-events:none'},svg);
    } else {
      /* the well sits in the cut corner */
      if(nw>=2&&nh>=2){var wx=X(nx0)+nw*z/2,wy=Y(0)+nh*z/2;
        S('circle',{cx:wx,cy:wy,r:Math.min(nw*z,nh*z)/2-4,fill:'#DCE7F3',stroke:WELL,'stroke-width':2,style:'pointer-events:none'},svg);
        S('text',{x:wx,y:wy+4,'text-anchor':'middle','font-size':Math.max(8,Math.min(11,nw*z/(wellName.length*0.62))),'font-weight':800,fill:'#2C4A73','font-family':FONT,style:'pointer-events:none',text:wellName},svg);}
    }
    /* walked sides in gold on top of the outline */
    if(!slid)SIDES.forEach(function(s){if(st.walked[s.id])
      S('line',{x1:X(s.seg[0]),y1:Y(s.seg[1]),x2:X(s.seg[2]),y2:Y(s.seg[3]),stroke:GOLD,'stroke-width':6,'stroke-linecap':'round',opacity:0.75,style:'pointer-events:none'},svg);});
    /* dimension lines OUTSIDE */
    var mk='url(#pwA'+cfg.key+')';
    function dimH(x1,x2,yu,text,above,col){col=col||NAVY;var yy=Y(yu)+(above?-18:18);
      S('line',{x1:X(x1),y1:yy,x2:X(x2),y2:yy,stroke:col,'stroke-width':1.6,'marker-start':mk,'marker-end':mk},svg);
      var tw=String(text).length*8+10,cx=X((x1+x2)/2);
      S('rect',{x:cx-tw/2,y:yy-11,width:tw,height:21,rx:4,fill:'#fff'},svg);
      S('text',{x:cx,y:yy+5,'text-anchor':'middle','font-size':14,'font-weight':800,fill:col,'font-family':FONT,text:text},svg);}
    function dimV(y1,y2,xu,text,left,col){col=col||NAVY;var xx=X(xu)+(left?-18:18);
      S('line',{x1:xx,y1:Y(y1),x2:xx,y2:Y(y2),stroke:col,'stroke-width':1.6,'marker-start':mk,'marker-end':mk},svg);
      var cy=Y((y1+y2)/2),tw=String(text).length*8+10;
      S('rect',{x:xx-tw/2,y:cy-11,width:tw,height:21,rx:4,fill:'#fff'},svg);
      S('text',{x:xx,y:cy+5,'text-anchor':'middle','font-size':14,'font-weight':800,fill:col,'font-family':FONT,text:text},svg);}
    if(slid){dimH(0,bw,0,bw+' '+us,true);dimV(0,bh,bw,bh+' '+us,false);}
    else{
      dimH(0,bw,bh,bw+' '+us,false);                 /* bottom, given */
      dimV(0,bh,0,bh+' '+us,true);                   /* left, given */
      dimH(topP,bw,0,nw+' '+us,true,WELL);           /* notch width, given */
      dimV(0,nh,bw,nh+' '+us,false,WELL);            /* notch height, given */
      dimH(0,topP,0,(st.ok.a?topP+' '+us:'?'),true,st.ok.a?NAVY:RUST);   /* missing top */
      dimV(nh,bh,bw,(st.ok.b?rightP+' '+us:'?'),false,st.ok.b?NAVY:RUST); /* missing right */
    }
    /* clickable side hit-areas (walk mode) */
    if(mode==='walk'&&!slid)SIDES.forEach(function(s){
      var hx=Math.min(s.seg[0],s.seg[2]),hy=Math.min(s.seg[1],s.seg[3]),horiz=s.seg[1]===s.seg[3];
      S('rect',{x:horiz?X(hx):X(hx)-8,y:horiz?Y(hy)-8:Y(hy),width:horiz?Math.abs(s.seg[2]-s.seg[0])*z:16,height:horiz?16:Math.abs(s.seg[3]-s.seg[1])*z,
        fill:'transparent','data-side':s.id,class:'pw-hit',style:'cursor:pointer'},svg);});
    /* slide mode: a knob on each cut side, to drag it out by hand */
    if(mode==='slide'&&!slid){
      [['v',X(topP+(st.mv.v?nw:live.v)),Y(nh/2),'⇢',st.mv.v],['h',X(topP+nw/2),Y(nh-(st.mv.h?nh:live.h)),'⇡',st.mv.h]].forEach(function(k){if(k[4])return;
        var g=S('g',{class:'pw-cut','data-cut':k[0],style:'cursor:grab;touch-action:none'},svg);
        S('circle',{cx:k[1],cy:k[2],r:10,fill:'#fff',stroke:GOLD_D,'stroke-width':2.6},g);
        S('text',{x:k[1],y:k[2]+5,'text-anchor':'middle','font-size':14,'font-weight':900,fill:GOLD_D,'font-family':FONT,style:'pointer-events:none',text:k[3]},g);});}
    /* running tally */
    if(slid)sym.innerHTML='One whole rectangle, '+bw+' by '+bh+'. The fence is the same all the way around.';
    else{var w=walkSum();
      sym.innerHTML=mode==='walk'
        ? (w.length?'Walked: '+w.join(' + ')+(allWalked()?' = <b>'+w.reduce(function(a,b){return a+b;},0)+'</b> '+us:''):'Tap each side to walk it. Find a "?" side first.')
        : 'The '+NAME+' bends around the '+wellName+'. Drag the two cut sides out to the corner to see the rectangle.';}
  }
  function outline(test,col,wd,X,Y,dash){var x,y;for(y=-1;y<=bh;y++)for(x=-1;x<=bw;x++){if(!test(x,y))continue;
    if(!test(x,y-1))S('line',{x1:X(x),y1:Y(y),x2:X(x+1),y2:Y(y),stroke:col,'stroke-width':wd,'stroke-linecap':'square','stroke-dasharray':dash||'',style:'pointer-events:none'},svg);
    if(!test(x,y+1))S('line',{x1:X(x),y1:Y(y+1),x2:X(x+1),y2:Y(y+1),stroke:col,'stroke-width':wd,'stroke-linecap':'square','stroke-dasharray':dash||'',style:'pointer-events:none'},svg);
    if(!test(x-1,y))S('line',{x1:X(x),y1:Y(y),x2:X(x),y2:Y(y+1),stroke:col,'stroke-width':wd,'stroke-linecap':'square','stroke-dasharray':dash||'',style:'pointer-events:none'},svg);
    if(!test(x+1,y))S('line',{x1:X(x+1),y1:Y(y),x2:X(x+1),y2:Y(y+1),stroke:col,'stroke-width':wd,'stroke-linecap':'square','stroke-dasharray':dash||'',style:'pointer-events:none'},svg);}}

  /* ── asks ─────────────────────────────────────────────────────────────── */
  function mkForm(id,q,answer,opts){opts=opts||{};
    if(asksEl.querySelector('[data-id="'+id+'"]'))return;
    var f=document.createElement('form');f.className='ag-ask pw-ask';f.dataset.id=id;
    f.innerHTML='<label>'+q+' <input type="text" inputmode="numeric" autocomplete="off" aria-label="'+esc(String(q).replace(/<[^>]+>/g,''))+'" value="'+esc(st.a[id]||'')+'"> <span class="ag-u">'+esc(us)+'</span></label> <button class="ok-btn" type="submit">Check</button><span class="ag-fb" aria-live="polite"></span>';
    asksEl.appendChild(f);
    var inp=f.querySelector('input'),fb=f.querySelector('.ag-fb');
    function mark(){f.classList.add('ok');inp.disabled=true;fb.textContent='✓';}
    if(st.ok[id])mark();
    f.onsubmit=function(e){e.preventDefault();if(st.ok[id])return;var v=num(inp.value);st.a[id]=inp.value;save();
      if(v==null){fb.textContent='';say('Type a number.','hint');return;}
      if(v===answer){st.ok[id]=1;save();mark();snd.done();say(opts.right||'','good');if(opts.onRight)opts.onRight();render();flow();return;}
      var m=(opts.mistakes||[]).filter(function(x){return [].concat(x.v).indexOf(v)>=0;})[0];
      snd.no();fb.textContent='✗';say(m?m.text:(opts.hint||'Not yet. Look at the drawing again.'),'hint');};
    return f;}

  function flow(){
    if(mode==='slide'){
      if(!st.slid)return;
      mkForm('r','The '+NAME+' is now one whole rectangle, '+bw+' by '+bh+'. The fence around it: '+bw+' + '+bh+' doubled =',PERIM,
        {hint:'Add '+bw+' and '+bh+', then double it.',
         mistakes:[{v:BAREA,text:'That is '+bw+' × '+bh+', the ground inside, in square '+us+'. The fence is the distance around the edge.'},
                   {v:bw+bh,text:'That is one long side and one short side. A rectangle has two of each: double it.'}]});
      if(st.ok.r)finish();return;}
    mkForm('a','The top has no number. The whole top is '+bw+', and '+nw+' is cut away for the '+wellName+'. '+bw+' − '+nw+' =',topP,
      {hint:'Take the cut away from the whole top: '+bw+' − '+nw+'.',
       mistakes:[{v:bw+nw,text:'The corner is cut OUT, so the top is shorter. Subtract: '+bw+' − '+nw+'.'}]});
    if(!st.ok.a)return;
    mkForm('b','The side by the '+wellName+' has no number. '+bh+' − '+nh+' =',rightP,
      {hint:'Take the cut away from the whole side: '+bh+' − '+nh+'.',
       mistakes:[{v:bh+nh,text:'The corner is cut OUT, so that side is shorter. Subtract: '+bh+' − '+nh+'.'}]});
    if(!st.ok.b)return;
    mkForm('p','Now add all six sides. The fence all the way around the '+NAME+' =',PERIM,
      {hint:'Add them in order: '+bw+' + '+bh+' + '+topP+' + '+nh+' + '+nw+' + '+rightP+'.',
       mistakes:[{v:BAREA,text:'That is '+bw+' × '+bh+', the ground inside with no corner cut. The fence goes around the edge: add the sides.'},
                 {v:AREA,text:'That is the ground inside the '+NAME+', in square '+us+'. The fence is a length: add the six sides.'},
                 {v:PERIM-nw-nh,text:'You left out the two short sides by the '+wellName+'. They still count. Add all six.'}]});
    if(st.ok.p)finish();}

  /* sliding a cut side by hand: it follows the pointer along its own direction, and stays out once it passes halfway */
  var cutDrag=null;
  function cutPt(e){var m=svg.getScreenCTM(),p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(m.inverse());}
  function placed(){if(st.mv.v&&st.mv.h){st.slid=1;save();if(snd.split)snd.split();render();
      say('Both cut sides slid out to the corner. Now it is a whole rectangle — but look, the fence did not get any longer or shorter.','good');flow();}
    else{save();render();say('That side slid out, the same length as before. Now slide the other one.','good');}}
  svg.addEventListener('pointerdown',function(e){var g=e.target.closest&&e.target.closest('.pw-cut');if(!g||!svg.contains(g)||st.slid)return;e.preventDefault();
    try{svg.setPointerCapture(e.pointerId);}catch(x){}cutDrag={k:g.getAttribute('data-cut'),id:e.pointerId};});
  svg.addEventListener('pointermove',function(e){if(!cutDrag||e.pointerId!==cutDrag.id)return;var p=cutPt(e);
    if(cutDrag.k==='v')live.v=Math.max(0,Math.min(nw,(p.x-(ML+topP*z))/z));else live.h=Math.max(0,Math.min(nh,((MT+nh*z)-p.y)/z));render();});
  function cutEnd(e){if(!cutDrag||e.pointerId!==cutDrag.id)return;var k=cutDrag.k;cutDrag=null;
    var far=k==='v'?live.v>=nw/2:live.h>=nh/2;live.v=0;live.h=0;
    if(far){st.mv[k]=1;placed();}else{render();say(k==='v'?'Drag it all the way out to the right side.':'Drag it all the way up to the top.','hint');}}
  svg.addEventListener('pointerup',cutEnd);svg.addEventListener('pointercancel',cutEnd);
  svg.addEventListener('keydown',function(e){if(mode!=='slide'||st.slid)return;var k=e.key==='ArrowRight'?'v':e.key==='ArrowUp'?'h':null;if(!k||st.mv[k])return;
    e.preventDefault();st.mv[k]=1;placed();});

  function finish(){if(st.done)return;st.done=1;save();snd.done();
    var dt=cfg.doneText||(mode==='slide'
      ? 'Same fence: '+PERIM+' '+us+'. The ground inside grew from '+AREA+' to '+BAREA+' square '+us+', but the fence did not change. Moving the sides out keeps the perimeter.'
      : 'The fence is '+PERIM+' '+us+' all the way around the '+NAME+'. The two short sides by the '+wellName+' counted too.');
    say(dt,'good');if(cfg.onDone)cfg.onDone(root);}

  /* ── walking (click a side) ───────────────────────────────────────────── */
  function walk(id){var s;for(var i=0;i<SIDES.length;i++)if(SIDES[i].id===id)s=SIDES[i];if(!s)return;
    if(!s.known()){snd.no();say('That side has no number yet. Find it first in the boxes below.','hint');return;}
    st.walked[id]=!st.walked[id];save();snd.click&&snd.click();render();
    if(allWalked())say('You walked every side once. That is the perimeter: add them up.','good');}
  svg.addEventListener('pointerdown',function(e){var t=document.elementFromPoint(e.clientX,e.clientY);
    t=t&&t.closest&&t.closest('.pw-hit');if(t&&svg.contains(t)){e.preventDefault();walk(t.getAttribute('data-side'));}});

  var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(render,120);});
  render();flow();
  if(st.done)finish();
  return {state:st,render:render,perimeter:PERIM};
}
K.perimeterWalker=perimeterWalker;
})(OAOKit);


/* ═══════════ TENTHS STRIP (Unit 12 · decimals) ═══════════
   A 1-by-10 strip (the canal water-gauge laid flat): one whole rod split into ten equal parts.
   Shade parts (tap or drag) or read a level that is already shaded; the readout shows the fraction (n/10)
   and the decimal (0.n). Mixed values (level > 1) show full rods to the left of the working strip.
   cfg = { key, level (tenths-of-a-rod as a number, e.g. 0.6, 1.2), mode:'shade'|'read',
           unit:'rod', todo, askDecimal:true (shade mode: also type the decimal), claim (read mode: a wrong note to fix),
           onDone }  — one tool, lesson-agnostic. */
(function(K){
'use strict';
var snd=K._snd, ls=K._ls, lsSet=K._lsSet, reduce=K._reduce;
function $(s,r){return (r||document).querySelector(s);} function $$(s,r){return [].slice.call((r||document).querySelectorAll(s));}
var BLUE='#1A6B8E', SKY='#55C8E8', TINT='#D6F2FB', NAVY='#0E2A4A', EDGE='#9fb9c8';
function fracHTML(n,d){return '<span class="ts-frac"><span class="ts-num">'+n+'</span><span class="ts-bar"></span><span class="ts-den">'+d+'</span></span>';}
function decStr(whole,t){return whole>0?(whole+'.'+t):('0.'+t);}

function tenthsStrip(root,cfg){
  var key=cfg.key, mode=cfg.mode||'shade', unit=cfg.unit||'rod';
  var tgt=Math.round((cfg.level||0)*10), whole=Math.floor(tgt/10), tgtT=tgt%10;
  var st=ls(key,null)||{sh:(mode==='read'?tgtT:0), done:false, dec:'', wr:'', tr:'', step:0};
  root.classList.add('ok-tool');
  // one-time styles (scoped, injected once)
  if(!document.getElementById('ts-style')){var sEl=document.createElement('style');sEl.id='ts-style';
    sEl.textContent='.ts-wrap{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:6px 0 2px}'
    +'.ts-rod{display:flex;border:2px solid '+NAVY+';border-radius:6px;overflow:hidden;box-shadow:0 1px 4px rgba(14,42,74,.12)}'
    +'.ts-full .ts-cell{background:'+SKY+'}'
    +'.ts-cell{width:30px;height:46px;border-right:1px solid '+EDGE+';background:#fff;position:relative}'
    +'.ts-cell:last-child{border-right:0}.ts-work .ts-cell{cursor:pointer}'
    +'.ts-cell.on{background:'+SKY+'}.ts-cell.on.lvl{background:'+BLUE+'}'
    +'.ts-cap{font-size:12px;font-weight:800;color:'+BLUE+';text-align:center;margin-top:2px}'
    +'.ts-read{display:flex;align-items:center;gap:14px;flex-wrap:wrap;background:'+TINT+';border:2px solid #Bfe6f4;border-radius:12px;padding:10px 14px;margin:8px 0}'
    +'.ts-frac{display:inline-flex;flex-direction:column;align-items:center;font-weight:900;color:'+NAVY+';line-height:1}'
    +'.ts-num,.ts-den{padding:0 4px}.ts-bar{height:2px;width:100%;background:'+NAVY+';margin:1px 0}'
    +'.ts-eq{font-size:22px;font-weight:900;color:'+BLUE+'}.ts-dec{font-size:26px;font-weight:900;color:'+NAVY+'}'
    +'.ts-ask{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 0}'
    +'.ts-ask input{width:66px;padding:7px 8px;border:2px solid #Bfe6f4;border-radius:8px;font:800 16px Nunito,sans-serif;text-align:center}'
    +'.ts-ask .ok-btn{margin:0}.ts-fb{font-weight:900;margin-left:4px}.ts-wholes{display:flex;gap:6px;align-items:center}'
    +'.ts-whole{display:flex;border:2px solid '+NAVY+';border-radius:6px;overflow:hidden;opacity:.95}'
    +'.ts-whole .ts-cell{width:12px;height:46px;background:'+BLUE+';border-right:1px solid rgba(255,255,255,.35)}';
    document.head.appendChild(sEl);}
  root.innerHTML='<p class="ok-do" aria-live="polite">'+(cfg.todo||'')+'</p>'
    +(cfg.claim?'<div class="ts-claim" style="background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a">📋 '+cfg.claim+'</div>':'')
    +'<div class="ts-wrap"></div><div class="ts-read" aria-live="polite"></div><div class="ts-asks"></div>'
    +'<div class="ok-msg" aria-live="polite"></div>'
    +(mode==='shade'?'<div class="ok-row"><button class="ok-btn ts-clear" type="button">↺ Start over</button></div>':'');
  var wrap=$('.ts-wrap',root), readEl=$('.ts-read',root), asks=$('.ts-asks',root), msg=$('.ok-msg',root);
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.textContent=t||'';}
  function save(){lsSet(key,st);}
  function wholesHTML(n){if(n<=0)return '';var cells='';for(var c=0;c<10;c++)cells+='<span class="ts-cell"></span>';
    var one='<span class="ts-whole" title="one whole '+unit+'">'+cells+'</span>';var out='';for(var i=0;i<n;i++)out+=one;return '<div class="ts-wholes">'+out+'<span style="font-weight:900;color:'+BLUE+';font-size:20px">+</span></div>';}
  function strip(cls,n){var cells='';for(var c=0;c<10;c++)cells+='<span class="ts-cell'+(c<n?' on lvl':'')+'" data-c="'+c+'"></span>';return '<span class="ts-rod '+cls+'">'+cells+'</span>';}
  function draw(){
    var sh=(mode==='read')?tgtT:st.sh;
    wrap.innerHTML=wholesHTML(whole)+'<div><div>'+strip('ts-work',sh)+'</div><div class="ts-cap">0'+'&nbsp;'.repeat(0)+'<span style="float:right">1 '+unit+'</span>bed &nbsp; full</div></div>';
    readEl.innerHTML='<span>'+fracHTML(sh,10)+'</span><span class="ts-eq">=</span><span class="ts-dec">'+decStr(whole,sh)+'</span>'
      +'<span style="font-weight:800;color:'+BLUE+'">'+(whole>0?(whole+' whole and '):'')+sh+' tenths</span>';
    if(mode==='shade'){
      $$('.ts-work .ts-cell',root).forEach(function(cell){
        cell.setAttribute('role','button');cell.tabIndex=0;cell.setAttribute('aria-label','part '+(+cell.dataset.c+1)+' of 10');
        function set(){var c=+cell.dataset.c; st.sh=(st.sh===c+1)?c:c+1; snd.click&&snd.click(); save(); draw(); checkShade();}
        cell.onclick=set; cell.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();set();}};
      });
      // drag across to shade
      var rod=$('.ts-work',root);
      rod.addEventListener('pointermove',function(e){if(e.buttons!==1)return;var t=document.elementFromPoint(e.clientX,e.clientY);if(t&&t.classList&&t.classList.contains('ts-cell')&&t.dataset.c!=null){var c=+t.dataset.c;if(st.sh!==c+1){st.sh=c+1;save();draw();checkShade();}}});
    }
    wrap.querySelector('.ts-rod').setAttribute('aria-label','A strip of one '+unit+' in ten equal parts, '+sh+' shaded'+(whole>0?', with '+whole+' full '+unit+(whole>1?'s':'')+' before it':''));
  }
  function askRow(id,label,ans,unitTxt,onok){
    var row=document.createElement('div');row.className='ts-ask';
    row.innerHTML='<label>'+label+' <input inputmode="decimal" autocomplete="off" aria-label="'+label.replace(/<[^>]+>/g,'')+'"> '+(unitTxt||'')+'</label><button class="ok-btn" type="button">Check</button><span class="ts-fb" aria-live="polite"></span>';
    var inp=row.querySelector('input'),fb=row.querySelector('.ts-fb'),solved=false;
    function ok(){solved=true;OAOKit_askLog(root,label,inp.value,unitTxt);inp.disabled=true;fb.textContent='✓';fb.style.color='#1E8C5A';row.querySelector('button').disabled=true;if(st.ans==null)st.ans={};st.ans[id]=inp.value;save();onok&&onok();}
    if(st.ans&&st.ans[id]!=null&&norm(st.ans[id])===norm(ans)){inp.value=st.ans[id];ok();}
    row.querySelector('button').onclick=function(){if(solved)return;if(!inp.value.trim()){fb.textContent='Type a number';fb.style.color='#b23';return;}
      if(norm(inp.value)===norm(ans)){ok();}else{fb.textContent='✗';fb.style.color='#b23';say(cfg.hint||'Count the shaded parts out of ten, then write it after the dot.','hint');}};
    asks.appendChild(row);return {ok:function(){return solved;}};
  }
  function norm(v){return String(v).replace(/\s|,/g,'').replace(/^\./,'0.').replace(/\/10$/,'').toLowerCase();}
  var finished=false;
  function finish(){if(finished||st.done&&finished)return;finished=true;st.done=true;save();snd.done&&snd.done();say('Done!','good');if(cfg.onDone)cfg.onDone(root);}
  function checkShade(){if(st.sh===tgtT){ if(!cfg.askDecimal){ if(!st.done)finish(); } else { showDecAsk(); } say(st.sh===tgtT?'That is '+st.sh+' tenths. '+decStr(whole,st.sh):'','good'); } }
  var decShown=false;
  function showDecAsk(){if(decShown)return;decShown=true;asks.innerHTML='';
    askRow('dec','Write the water level as a decimal:', decStr(whole,tgtT), unit, function(){finish();});
    if(st.done)finish();}
  // build asks for read mode
  if(mode==='read'){
    var need=[];
    if(whole>0)need.push(askRow('wr','Whole '+unit+'s:', String(whole),'',done));
    need.push(askRow('nr','Shaded parts (the numerator over 10):', String(tgtT),'/ 10',done));
    need.push(askRow('dc','Write it as a decimal:', decStr(whole,tgtT), unit, done));
    function done(){if(need.every(function(r){return r.ok();}))finish();}
    if(st.done)finish();
  }
  if(mode==='shade'){ var cl=$('.ts-clear',root); if(cl)cl.onclick=function(){st.sh=0;st.done=false;finished=false;decShown=false;save();asks.innerHTML='';say('');draw();};
    if(st.done&&cfg.askDecimal){showDecAsk();} if(st.sh===tgtT&&!cfg.askDecimal&&st.done)finished=true; }
  draw();
  if(mode==='shade')checkShade();
  return {state:st};
}
K.tenthsStrip=tenthsStrip;
})(OAOKit);


/* ═══════════ HUNDREDTHS BOARD (Unit 12 · decimals) ═══════════
   One whole, drawn as the Unit 12 gauge rod stacked ten deep: 10 columns x 10 rows.
   One column = one tenth and is EXACTLY as wide as a tenths-strip cell (30 px), so a tenth looks the
   same everywhere in the unit. One small square = one hundredth. A column that fills completely turns
   the deeper blue the rod uses for a whole tenth.
   The board never writes the fraction or the decimal: it shows only what a student can see and count
   (how many squares, how many full columns). The student types every number.
   cfg = { key, level (0.47, 1.07 ...), mode:'shade'|'read'|'cut'|'frac'|'step', unit:'rod', todo, claim,
           askFraction:true, askDecimal:true, onDone }
   By hand (Dec 2026, Porter: no remote buttons): cut and frac modes cut the board with a knife dragged along a grid line
   (tap a cut to mend it; the board never names the number of groups); step mode adds a hundredth square or a tenth column
   by dragging it from the tray onto the board, takes one away by dragging it off the board, and breaks a whole by
   dragging a whole board onto the empty working board. */
(function(K){
'use strict';
var snd=K._snd, ls=K._ls, lsSet=K._lsSet;
function $(s,r){return (r||document).querySelector(s);} function $$(s,r){return [].slice.call((r||document).querySelectorAll(s));}
var BLUE='#1A6B8E', SKY='#55C8E8', TINT='#D6F2FB', NAVY='#0E2A4A', EDGE='#9fb9c8';
function norm(v){return String(v).replace(/\s|,/g,'').replace(/^\./,'0.').replace(/\/100$/,'').replace(/\/10$/,'').toLowerCase();}
function same(v,ans,exact){var a=norm(v),b=norm(ans);if(a===b)return true;if(exact)return false;
  var x=parseFloat(a),y=parseFloat(b);return isFinite(x)&&isFinite(y)&&Math.abs(x-y)<1e-9&&/^[0-9.]+$/.test(a);}
function decStr(whole,h){var t=Math.floor(h/10),o=h%10;return (whole||0)+'.'+t+o;}

function hundredthsBoard(root,cfg){
  var key=cfg.key, mode=cfg.mode||'shade', unit=cfg.unit||'rod';
  var unit1=/\s/.test(unit)?unit:unit.replace(/s$/,''), unitS=(/\s/.test(unit)||/s$/.test(unit))?unit:unit+'s';
  var unitL=cfg.unitLabel||unitS;
  var tgt=Math.round((cfg.level||0)*100), whole=Math.floor(tgt/100), tgtH=tgt%100;
  var st=ls(key,null)||{sh:(mode==='read'?tgtH:0), cut:0, done:false, ans:{}};
  if(st.ans==null)st.ans={};
  root.classList.add('ok-tool');
  if(!document.getElementById('hb-style')){var sEl=document.createElement('style');sEl.id='hb-style';
    sEl.textContent='.hb-wrap{display:flex;align-items:flex-start;gap:12px;flex-wrap:wrap;margin:6px 0 2px}'
    +'.hb-board{display:grid;grid-template-columns:repeat(10,30px);border:2px solid '+NAVY+';border-radius:6px;overflow:hidden;box-shadow:0 1px 4px rgba(14,42,74,.12);touch-action:none}'
    +'.hb-sq{width:30px;height:30px;background:#fff;border-right:1px solid '+EDGE+';border-bottom:1px solid '+EDGE+';position:relative}'
    +'.hb-work .hb-sq{cursor:pointer}.hb-sq.on{background:'+SKY+'}.hb-sq.col{background:'+BLUE+'}'
    +'.hb-sq.cutr{border-bottom:2px solid #9e4552}.hb-sq.cutc{border-right:2px solid #9e4552}'
    +'.hb-cap{font-size:12px;font-weight:800;color:'+BLUE+';text-align:center;margin-top:3px}'
    +'.hb-wholes{display:flex;gap:6px;align-items:center}'
    +'.hb-whole{display:grid;grid-template-columns:repeat(10,7px);border:2px solid '+NAVY+';border-radius:4px;overflow:hidden}'
    +'.hb-whole span{width:7px;height:7px;background:'+BLUE+'}'
    +'.hb-count{background:'+TINT+';border:2px solid #Bfe6f4;border-radius:12px;padding:10px 14px;margin:8px 0;font-weight:800;color:'+NAVY+';line-height:1.5}'
    +'.hb-count b{color:'+BLUE+'}'
    +'.hb-ask{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 0}'
    +'.hb-ask input{width:74px;padding:7px 8px;border:2px solid #Bfe6f4;border-radius:8px;font:800 16px Nunito,sans-serif;text-align:center}'
    +'.hb-ask .ok-btn{margin:0}.hb-fb{font-weight:900;margin-left:4px}'
    +'.hb-cuts,.hb-steps{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0;align-items:center}'
    +'.hb-cut{border:2px solid #Bfe6f4;background:#fff;border-radius:10px;padding:6px 12px;font:800 14px Nunito,sans-serif;color:'+NAVY+';cursor:pointer}'
    +'.hb-cut.on{background:#FFF0E6;border-color:#9e4552;color:#9e4552}'
    +'.hb-board{position:relative}.hb-cutline{position:absolute;top:0;bottom:0;width:14px;margin-left:-7px;cursor:pointer;z-index:2}'
    +'.hb-cutline.h{left:0;right:0;top:auto;bottom:auto;width:auto;height:14px;margin:-7px 0 0}.hb-cutline:hover,.hb-cutline:focus{background:rgba(158,69,82,.22);outline:none}'
    +'.hb-knife{font-size:26px;line-height:1;cursor:grab;touch-action:none;user-select:none;border:2px solid #Bfe6f4;border-radius:10px;padding:4px 10px;background:#fff}.hb-knife:focus{outline:3px solid #2F6FDE}'
    +'.hb-knife-h{font:800 13px Nunito,sans-serif;color:'+NAVY+'}'
    +'.hb-knife-ghost{position:fixed;z-index:9999;pointer-events:none;font-size:30px;transform:translate(-20%,-85%) rotate(-35deg)}'
    +'.hb-preview{position:absolute;background:#9e4552;opacity:.55;pointer-events:none;z-index:3}'
    +'.hb-steps.dz-hot{background:#FFF0E6}.hb-tray-h{font:800 13px Nunito,sans-serif;color:'+NAVY+';flex-basis:100%}'
    +'.hb-piece{display:inline-grid;gap:1px;cursor:grab;touch-action:none;padding:4px;border:2px dashed #Bfe6f4;border-radius:8px;background:#fff;vertical-align:top}.hb-piece:focus{outline:3px solid #2F6FDE}'
    +'.hb-piece i{display:block;width:14px;height:14px;background:'+SKY+';border:1px solid '+EDGE+'}.hb-piece.big i{width:28px;height:28px}'
    +'.hb-piece-l{font:800 12px Nunito,sans-serif;color:'+BLUE+';align-self:center}'
    +'.hb-whole[data-drag]{cursor:grab;touch-action:none}.hb-whole[data-drag]:focus{outline:3px solid #2F6FDE}.hb-board.dz-hot{box-shadow:0 0 0 4px #FFD27A}'
    +'@media(max-width:400px){.hb-board{grid-template-columns:repeat(10,28px)}.hb-sq{width:28px;height:28px}}';
    document.head.appendChild(sEl);}
  if(mode==='step'){if(st.v==null)st.v=Math.round((cfg.start||0)*100); if(st.seq==null)st.seq=0;}
  st.cv=st.cv||[];st.ch=st.ch||[];
  root.innerHTML='<p class="ok-do" aria-live="polite">'+(cfg.todo||'')+'</p>'
    +(cfg.claim?'<div class="hb-claim" style="background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a">📋 '+cfg.claim+'</div>':'')
    +(mode==='cut'||mode==='frac'?'<div class="hb-cuts"></div>':'')
    +(mode==='step'?'<div class="hb-steps" data-drop="tray"><span class="hb-tray-h">Pieces: drag one onto the board to add it, or drag from the board back here to take it away.</span>'
      +'<span class="hb-piece" data-drag="p1" tabindex="0" role="button" aria-label="One hundredth, a single small square. Drag it onto the board, or press Enter."><i></i></span><span class="hb-piece-l">one small square</span>'
      +'<span class="hb-piece" data-drag="p10" tabindex="0" role="button" aria-label="One tenth, a column of ten small squares. Drag it onto the board, or press Enter.">'+new Array(11).join('<i></i>')+'</span><span class="hb-piece-l">one column</span></div>':'')
    +'<div class="hb-wrap"></div><div class="hb-count" aria-live="polite"></div><div class="hb-asks"></div>'
    +'<div class="ok-msg" aria-live="polite"></div>'
    +(mode!=='read'?'<div class="ok-row"><button class="ok-btn hb-clear" type="button">↺ Start over</button></div>':'');
  var wrap=$('.hb-wrap',root), countEl=$('.hb-count',root), asks=$('.hb-asks',root), msg=$('.ok-msg',root);
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.textContent=t||'';}
  function save(){lsSet(key,st);}
  function shaded(){return mode==='read'?tgtH:(mode==='step'?(st.full?100:st.v%100):st.sh);}
  function wholesNow(){return mode==='step'?Math.floor(st.v/100)-(st.full?1:0):whole;}
  /* squares are shaded column by column, top to bottom: square i sits in column (i/10), row (i%10) */
  function idxOf(col,row){return col*10+row;}
  function wholesHTML(n){if(n<=0)return '';var sq='';for(var i=0;i<100;i++)sq+='<span></span>';
    var one='<span class="hb-whole" title="one whole '+unit1+'">'+sq+'</span>',out='';
    for(var k=0;k<n;k++)out+=mode==='step'?one.replace('<span class="hb-whole"','<span class="hb-whole" data-drag="whole" tabindex="0" role="button" aria-label="A whole '+unit1+'. Drag it onto the working board to break it into a hundred squares."'):one;
    return '<div class="hb-wholes">'+out+'<span style="font-weight:900;color:'+BLUE+';font-size:20px">+</span></div>';}
  /* cut lines: groups of 10, 20 or 50 squares are whole columns; groups of 1, 2 or 5 are bands of rows */
  function cutClasses(c,r){return (st.cv.indexOf(c+1)>=0?' cutc':'')+(st.ch.indexOf(r+1)>=0?' cutr':'');}
  /* the groups the student's cuts make: equal only when the lines are evenly spaced both ways */
  function parts(cuts){var b=[0].concat(cuts.slice().sort(function(x,y){return x-y;}),[10]),sz=[];for(var i=1;i<b.length;i++)sz.push(b[i]-b[i-1]);
    return {n:sz.length,size:sz[0],eq:sz.every(function(v){return v===sz[0];})};}
  function groupsOf(cv,ch,sh){var c=parts(cv),r=parts(ch);if(!c.eq||!r.eq)return {equal:false,n:c.n*r.n};
    var full=0,partial=0;for(var gc=0;gc<c.n;gc++)for(var gr=0;gr<r.n;gr++){var on=0;
      for(var x=gc*c.size;x<(gc+1)*c.size;x++)for(var y=gr*r.size;y<(gr+1)*r.size;y++)if(idxOf(x,y)<sh)on++;
      if(on===c.size*r.size)full++;else if(on)partial++;}
    return {equal:true,n:c.n*r.n,per:c.size*r.size,full:full,partial:partial};}
  function evenCuts(k){var out=[];for(var i=1;i<k;i++)out.push(i*10/k);return out;}
  /* the fewest equal groups (so the biggest) that keep every group whole: simplest form */
  function bestGroups(sh){var best=null;[1,2,5,10].forEach(function(cn){[1,2,5,10].forEach(function(rn){if(cn*rn<2)return;
      var g=groupsOf(evenCuts(cn),evenCuts(rn),sh);if(!g.partial&&(best===null||g.n<best))best=g.n;});});return best;}
  function draw(){
    var sh=shaded(), sq='';
    for(var c=0;c<10;c++){for(var r=0;r<10;r++){
      var i=idxOf(c,r), on=i<sh, full=(sh>=(c+1)*10);
      sq+='<span class="hb-sq'+(on?(full?' on col':' on'):'')+cutClasses(c,r)+'" data-i="'+i+'" style="grid-column:'+(c+1)+';grid-row:'+(r+1)+'"></span>';}}
    var lines='';if(mode==='cut'||mode==='frac'){
      st.cv.forEach(function(v){lines+='<span class="hb-cutline v" data-cv="'+v+'" tabindex="0" role="button" aria-label="A cut down the board. Tap it to mend it." style="left:'+(v*10)+'%"></span>';});
      st.ch.forEach(function(h){lines+='<span class="hb-cutline h" data-ch="'+h+'" tabindex="0" role="button" aria-label="A cut across the board. Tap it to mend it." style="top:'+(h*10)+'%"></span>';});}
    wrap.innerHTML=wholesHTML(wholesNow())+'<div><div class="hb-board '+(mode==='read'||mode==='step'?'':'hb-work')+'"'+(mode==='step'?' data-drop="board" data-drag="take" tabindex="0"':'')+' role="group" aria-label="One whole '+unit1+' in one hundred equal squares, '+sh+' shaded">'+sq+lines+'</div>'
      +'<div class="hb-cap">one whole '+unit1+' &nbsp;·&nbsp; 10 columns of 10</div></div>';
    var cols=Math.floor(sh/10), extra=sh%10, wn=wholesNow();
    countEl.innerHTML='<b>'+sh+'</b> small squares shaded'+(wn>0?' (and <b>'+wn+'</b> whole '+(wn>1?unitS:unit1)+' beside it)':'')
      +'<br><b>'+cols+'</b> full column'+(cols===1?'':'s')+' and <b>'+extra+'</b> more square'+(extra===1?'':'s')
      +((st.cv.length||st.ch.length)?'<br>'+(groupsOf(st.cv,st.ch,sh).equal?'the cuts make equal groups':'the cuts make groups of different sizes'):'');
    $$('.hb-cutline',wrap).forEach(function(l){function mend(){var v=l.getAttribute('data-cv'),h=l.getAttribute('data-ch');
        if(v!=null)st.cv=st.cv.filter(function(x){return x!==+v;});else st.ch=st.ch.filter(function(x){return x!==+h;});snd.click&&snd.click();save();draw();check();}
      l.onclick=mend;l.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();mend();}};});
    if(mode!=='read'&&mode!=='step'){
      $$('.hb-work .hb-sq',root).forEach(function(sqEl){
        sqEl.setAttribute('role','button');sqEl.tabIndex=-1;
        sqEl.setAttribute('aria-label','square '+(+sqEl.dataset.i+1)+' of 100');
        function set(){var i=+sqEl.dataset.i; st.sh=(st.sh===i+1)?i:i+1; snd.click&&snd.click(); save(); draw(); check();}
        sqEl.onclick=set;});
      var bd=$('.hb-board',root);
      bd.tabIndex=0;
      bd.onkeydown=function(e){
        if(e.key==='ArrowRight'||e.key==='ArrowUp'){st.sh=Math.min(100,st.sh+1);}
        else if(e.key==='ArrowLeft'||e.key==='ArrowDown'){st.sh=Math.max(0,st.sh-1);}
        else if(e.key==='PageUp'){st.sh=Math.min(100,st.sh+10);}
        else if(e.key==='PageDown'){st.sh=Math.max(0,st.sh-10);}
        else return;
        e.preventDefault();save();draw();check();};
      bd.addEventListener('pointermove',function(e){if(e.buttons!==1)return;
        var t=document.elementFromPoint(e.clientX,e.clientY);
        if(t&&t.classList&&t.classList.contains('hb-sq')&&t.dataset.i!=null){var i=+t.dataset.i;if(st.sh!==i+1){st.sh=i+1;save();draw();check();}}});
    }
  }
  function askRow(id,label,ans,unitTxt,onok,hint,exact){
    var row=document.createElement('div');row.className='hb-ask';
    row.innerHTML='<label>'+label+' <input inputmode="decimal" autocomplete="off" aria-label="'+label.replace(/<[^>]+>/g,'')+'"> '+(unitTxt||'')+'</label><button class="ok-btn" type="button">Check</button><span class="hb-fb" aria-live="polite"></span>';
    var inp=row.querySelector('input'),fb=row.querySelector('.hb-fb'),solved=false;
    function ok(){solved=true;OAOKit_askLog(root,label,inp.value,unitTxt);inp.disabled=true;fb.textContent='✓';fb.style.color='#1E8C5A';row.querySelector('button').disabled=true;st.ans[id]=inp.value;save();onok&&onok();}
    if(st.ans[id]!=null&&same(st.ans[id],ans,exact)){inp.value=st.ans[id];ok();}
    row.querySelector('button').onclick=function(){if(solved)return;
      if(!inp.value.trim()){fb.textContent='Type a number';fb.style.color='#b23';return;}
      if(same(inp.value,ans,exact)){ok();}
      else{fb.textContent='✗';fb.style.color='#b23';say(hint||cfg.hint||'Count the shaded squares. Ten of them fill one column.','hint');}};
    asks.appendChild(row);return {ok:function(){return solved;}};
  }
  var finished=false;
  function finish(){if(finished)return;finished=true;st.done=true;save();snd.done&&snd.done();say('Done!','good');if(cfg.onDone)cfg.onDone(root);}
  var built=false, need=[];
  function buildAsks(){
    if(built)return;built=true;asks.innerHTML='';need=[];
    function all(){if(need.every(function(r){return r.ok();}))finish();}
    if(whole>0)need.push(askRow('wr','Whole '+unitS+':',String(whole),'',all,'Count the full boards beside the working board.'));
    if(cfg.askFraction!==false)need.push(askRow('nr','Shaded squares (the numerator over 100):',String(tgtH),'/ 100',all,'Count the shaded squares: full columns are ten each.'));
    if(cfg.askDecimal!==false)need.push(askRow('dc','Write it as a decimal:',decStr(whole,tgtH),unitL,all,'Tenths go first after the dot, then hundredths. Full columns are tenths.',cfg.exactDecimal));
    all();
  }
  function check(){
    if(mode==='read')return;
    if(mode==='cut'){cutCheck();return;}
    if(mode==='frac'){fracCheck();return;}
    if(st.sh===tgtH){say('That is '+st.sh+' squares: '+Math.floor(st.sh/10)+' full column'+(Math.floor(st.sh/10)===1?'':'s')+' and '+(st.sh%10)+' more.','good');buildAsks();}
    else if(st.done){buildAsks();}
  }
  /* cut and frac: the knife. Pick it up, carry it to the board and drag it along one grid line: the board is cut along
     that whole line. A cut is mended by tapping it. The board never says how many groups there are. */
  if(mode==='cut'||mode==='frac'){
    var kb=$('.hb-cuts',root),kn=null,lineK=0;
    kb.innerHTML='<span class="hb-knife" tabindex="0" role="button" aria-label="The knife. Drag it along a line of the board to cut the board there. Arrow keys pick a line, Enter cuts it.">🔪</span>'
      +'<span class="hb-knife-h">Drag the knife along a line of the board to cut it. Tap a cut to mend it.</span>';
    var knife=$('.hb-knife',kb);
    function bd(){var b=$('.hb-board',root);return b?b.getBoundingClientRect():null;}
    /* the stroke is the straight run at the end of the drag (the way in from the tray is left out) */
    function lineOf(pts){if(pts.length<2)return null;var mean=function(a){return a.reduce(function(s,v){return s+v;},0)/a.length;};
      function run(ax){var lo=Infinity,hi=-Infinity,k=pts.length-1;for(;k>=0;k--){var v=pts[k][ax];lo=Math.min(lo,v);hi=Math.max(hi,v);if(hi-lo>1.6)break;}return pts.slice(k+1);}
      var V=run('x'),Hh=run('y'),ext=function(a,ax){var v=a.map(function(p){return p[ax];});return v.length?Math.max.apply(0,v)-Math.min.apply(0,v):0;};
      var ev=ext(V,'y'),eh=ext(Hh,'x');
      if(ev>=4&&ev>=eh){var v=Math.round(mean(V.map(function(p){return p.x;})));return v>=1&&v<=9?{v:v}:null;}
      if(eh>=4){var h=Math.round(mean(Hh.map(function(p){return p.y;})));return h>=1&&h<=9?{h:h}:null;}
      return null;}
    function preview(L){var b=$('.hb-board',root);if(!b)return;var p=$('.hb-preview',b);if(!L){if(p)p.remove();return;}
      if(!p){p=document.createElement('span');p.className='hb-preview';b.appendChild(p);}
      if(L.v){p.style.cssText='left:calc('+(L.v*10)+'% - 2px);top:0;bottom:0;width:4px';}else{p.style.cssText='top:calc('+(L.h*10)+'% - 2px);left:0;right:0;height:4px';}}
    function cut(L){if(!L)return;var arr=L.v?st.cv:st.ch,k=L.v||L.h;if(arr.indexOf(k)>=0){say('That line is already cut. Tap a cut to mend it.','hint');return;}
      arr.push(k);snd.split&&snd.split();save();draw();check();}
    knife.addEventListener('pointerdown',function(e){if(e.button>0)return;e.preventDefault();try{knife.setPointerCapture(e.pointerId);}catch(x){}
      var g=document.createElement('span');g.className='hb-knife-ghost';g.textContent='🔪';document.body.appendChild(g);
      kn={id:e.pointerId,g:g,pts:[]};g.style.left=e.clientX+'px';g.style.top=e.clientY+'px';});
    knife.addEventListener('pointermove',function(e){if(!kn||e.pointerId!==kn.id)return;kn.g.style.left=e.clientX+'px';kn.g.style.top=e.clientY+'px';
      var r=bd();if(r&&e.clientX>=r.left-4&&e.clientX<=r.right+4&&e.clientY>=r.top-4&&e.clientY<=r.bottom+4){
        kn.pts.push({x:(e.clientX-r.left)/(r.width/10),y:(e.clientY-r.top)/(r.height/10)});preview(lineOf(kn.pts));}});
    function kup(e){if(!kn||e.pointerId!==kn.id)return;var d=kn;kn=null;d.g.remove();preview(null);
      if(!d.pts.length)return;var L=lineOf(d.pts);
      if(!L){snd.no&&snd.no();say('Drag the knife straight along one line of the board, from one edge most of the way to the other.','hint');return;}
      cut(L);}
    knife.addEventListener('pointerup',kup);knife.addEventListener('pointercancel',kup);
    /* keyboard: arrows pick a line (left/right: lines down the board, up/down: lines across), Enter cuts it */
    var KL=[];for(var q=1;q<10;q++)KL.push({v:q});for(q=1;q<10;q++)KL.push({h:q});
    knife.addEventListener('keydown',function(e){var d={ArrowRight:1,ArrowLeft:-1,ArrowDown:1,ArrowUp:-1}[e.key];
      if(d){e.preventDefault();var vert=e.key==='ArrowRight'||e.key==='ArrowLeft',lo=vert?0:9;lineK=(lineK<lo||lineK>lo+8)?lo:lo+((lineK-lo+d+9)%9);preview(KL[lineK]);return;}
      if(e.key==='Enter'||e.key===' '){e.preventDefault();cut(KL[lineK]);preview(null);}
      if(e.key==='Escape')preview(null);});
    knife.addEventListener('blur',function(){preview(null);});
  }
  function fracCheck(){
    if(mode!=='frac')return;
    var F=cfg.frac||{n:1,d:10}, sh=shaded(), g=groupsOf(st.cv,st.ch,sh);
    if(!g.equal||g.n!==F.d){say('First cut the board into '+F.d+' equal groups, one for each part of the whole.','hint');asks.innerHTML='';built=false;return;}
    var per=100/F.d;
    if(g.partial||g.full!==F.n){say(g.full+g.partial===0||sh!==F.n*per?'Now shade '+F.n+' whole group'+(F.n===1?'':'s')+'. Each group is '+per+' square'+(per===1?'':'s')+'.'
        :'The shading fills the board column by column, from the top. Cut with lines that let whole groups fill that way.','hint');asks.innerHTML='';built=false;return;}
    if(built)return;built=true;asks.innerHTML='';need=[];
    say('That is '+F.n+' of the '+F.d+' groups. Now read the board in hundredths.','good');
    function all(){if(need.every(function(r){return r.ok();}))finish();}
    if(whole>0)need.push(askRow('wr','Whole '+unitS+':',String(whole),'',all,'Count the full boards beside the working board.'));
    need.push(askRow('fh','Squares shaded, over a hundred:',String(tgtH),'/ 100',all,'Count the shaded squares: full columns are ten each.'));
    need.push(askRow('fd','Write it as a decimal:',decStr(whole,tgtH),unitL,all,'Full columns are tenths; single squares are hundredths.',cfg.exactDecimal));
    all();
  }
  function cutCheck(){
    if(mode!=='cut')return;
    var sh=shaded();
    if(sh!==tgtH){say('Shade the amount first, then cut the board.','hint');return;}
    if(!st.cv.length&&!st.ch.length){say('Now take the knife and cut the board into equal groups, so that whole groups are shaded.','hint');return;}
    var g=groupsOf(st.cv,st.ch,sh),best=bestGroups(sh),per=g.per;
    if(!g.equal){say('The groups are not all the same size. Cut so that every group matches.','hint');asks.innerHTML='';built=false;return;}
    if(g.partial){say('That cut slices through the shaded part. Try a cut where whole groups are shaded.','hint');asks.innerHTML='';built=false;return;}
    if(best!==null&&g.n>best){say('Every group is whole, but the groups could be bigger. Try fewer cuts.','hint');asks.innerHTML='';built=false;return;}
    if(built)return;built=true;asks.innerHTML='';need=[];
    say('These are the biggest equal groups that still keep whole groups shaded.','good');
    function all(){if(need.every(function(r){return r.ok();}))finish();}
    need.push(askRow('cn','Shaded groups (the numerator):',String(g.full),'',all,'Count the groups that are completely shaded.'));
    need.push(askRow('cd','Groups in the whole board (the denominator):',String(g.n),'',all,'Count every group on the board, shaded or not.'));
    (cfg.cutAsk||[]).forEach(function(q,k){need.push(askRow('q'+k,q.q,q.a,q.u||'',all,q.hint));});
    all();
  }
  if(mode==='step'){
    var seq=cfg.seq||[], grab=null;
    function setWH(w,h){st.full=h===100;st.v=w*100+(st.full?100:h);}
    function add(d){var w=wholesNow(),h=shaded()+d,rolled=false;if(h>=100){w++;h-=100;rolled=true;}setWH(w,h);save();draw();snd.click&&snd.click();
      say(rolled?'The board filled up, so ten tenths became one whole '+unit1+'. The working board starts again at none.':'');stepCheck();}
    function take(d){var w=wholesNow(),h=shaded();
      if(!h){snd.no&&snd.no();say(w?'The working board is empty. To take away, break a whole '+unit1+': drag one whole board onto the working board.':'There is nothing left to take away.','hint');return;}
      if(h<d){snd.no&&snd.no();say('There is no full column on the working board to take.','hint');return;}
      setWH(w,h-d);save();draw();snd.click&&snd.click();say('');stepCheck();}
    function brk(){var w=wholesNow(),h=shaded();if(!w)return;
      if(h){snd.no&&snd.no();say('Break a whole only when the working board is empty.','hint');return;}
      setWH(w-1,100);save();draw();snd.split&&snd.split();say('A whole '+unit1+' was broken back into a hundred squares.','good');stepCheck();}
    root.addEventListener('pointerdown',function(e){var q=e.target.closest&&e.target.closest('.hb-board .hb-sq');grab=q?+q.dataset.i:null;},true);
    if(K._u13){K._u13.style();K._u13.dnd(root,{
      ghost:function(el){var w=el.getAttribute('data-drag'),g=document.createElement('span');g.className='hb-piece big';
        if(w==='whole')return el.cloneNode(true);
        var n=w==='p10'?10:w==='p1'?1:(grab!=null&&grab<shaded()&&Math.floor(grab/10)<Math.floor(shaded()/10)?10:1);g.innerHTML=new Array(n+1).join('<i></i>');return g;},
      drop:function(el,t){var w=el.getAttribute('data-drag'),to=t&&t.getAttribute('data-drop');
        if(w==='p1'||w==='p10'){if(to==='board')add(w==='p10'?10:1);return;}
        if(w==='whole'){if(to==='board')brk();return;}
        if(w==='take'&&to!=='board'){var sh=shaded();if(grab==null||grab>=sh){say('Grab a shaded square to take it off the board.','hint');return;}
          take(Math.floor(grab/10)<Math.floor(sh/10)?10:1);}},
      key:function(el){var w=el.getAttribute('data-drag');if(w==='p1')add(1);else if(w==='p10')add(10);else if(w==='whole')brk();else if(w==='take')take(1);}});}
    function stepCheck(){
      if(st.seq>=seq.length)return;
      var want=Math.round(seq[st.seq].a*100);
      if(st.v!==want){asks.innerHTML='';built=false;return;}
      if(built)return;built=true;asks.innerHTML='';
      askRow('s'+st.seq,seq[st.seq].q||'Write the new number:',String(seq[st.seq].a),unitL,function(){
        st.seq++;built=false;save();
        if(st.seq>=seq.length){finish();}
        else{asks.innerHTML='';var nx=sub2();if(nx)say(nx,'hint');}
      },seq[st.seq].hint);
    }
    function sub2(){return st.seq<seq.length?seq[st.seq].say:'';}
    root.stepCheck=stepCheck;
    if(seq.length&&st.seq<seq.length)say(seq[st.seq].say||'','hint');
  }
  var cl=$('.hb-clear',root);
  if(cl)cl.onclick=function(){st.sh=0;st.cut=0;st.cv=[];st.ch=[];st.done=false;st.ans={};finished=false;built=false;
    if(mode==='step'){st.v=Math.round((cfg.start||0)*100);st.seq=0;st.full=false;}
    save();asks.innerHTML='';say('');
    $$('.hb-cut',root).forEach(function(x){x.classList.remove('on');});draw();};
  draw();
  if(mode==='read'){buildAsks();}
  else if(mode==='step'){if(st.seq>=(cfg.seq||[]).length)finish();else if(root.stepCheck)root.stepCheck();}
  else if(mode==='cut'){cutCheck();}
  else if(mode==='frac'){fracCheck();}
  else if(st.done||st.sh===tgtH){check();}
  return {state:st};
}
K.hundredthsBoard=hundredthsBoard;
})(OAOKit);


/* ═══════════ TENTHS LINE (Unit 12 · decimals) ═══════════
   Stevin's measuring line: one whole stretch cut into ten equal parts, each part exactly as wide as a
   tenths-strip cell (30 px), so a tenth is the same size on the rod, the board and the line all unit long.
   Only the two ends carry a number; the student counts the ticks. The line never writes the answer.
   cfg = { key, from (the left end, e.g. 0, 1, 6.2), scale (0.1 default, 0.01 for a zoomed tenth),
           mode:'read'|'place'|'compare'|'round', marks:[{id,label,at,fixed}], todo, claim,
           compare:{a,b} (compare mode) · round:{at, to:'tenth'|'whole', answer} (round mode), onDone } */
(function(K){
'use strict';
var snd=K._snd, ls=K._ls, lsSet=K._lsSet;
function $(s,r){return (r||document).querySelector(s);} function $$(s,r){return [].slice.call((r||document).querySelectorAll(s));}
var BLUE='#1A6B8E', SKY='#55C8E8', TINT='#D6F2FB', NAVY='#0E2A4A', EDGE='#9fb9c8', RED='#9e4552';
function norm(v){return String(v).replace(/\s|,/g,'').replace(/^\./,'0.').toLowerCase();}
function round2(v){return Math.round(v*1000)/1000;}

function tenthsLine(root,cfg){
  var key=cfg.key, mode=cfg.mode||'read', scale=cfg.scale||0.1, from=cfg.from||0, SEG=30;
  function val(i){return round2(from+i*scale);}
  function txt(v){var s=String(round2(v));return s.indexOf('.')<0?s:s;}
  var st=ls(key,null)||{pos:{}, stake:[], half:null, pick:null, done:false, ans:{}};
  if(!st.ans)st.ans={}; if(!st.pos)st.pos={}; if(!st.stake)st.stake=[];
  var marks=(cfg.marks||[]).slice();
  root.classList.add('ok-tool');
  if(!document.getElementById('tl-style')){var sEl=document.createElement('style');sEl.id='tl-style';
    sEl.textContent='.tl-wrap{margin:14px 0 2px;overflow-x:auto}'
    +'.tl-rail{position:relative;width:300px;height:92px;margin:0 16px 0 16px;touch-action:none}'
    +'.tl-bar{position:absolute;left:0;right:0;top:46px;height:4px;background:'+NAVY+';border-radius:2px}'
    +'.tl-tick{position:absolute;top:38px;width:2px;height:20px;background:'+EDGE+'}'
    +'.tl-tick.end{top:32px;height:32px;width:3px;background:'+NAVY+'}'
    +'.tl-tick.half{background:'+RED+';height:28px;top:34px;width:3px}'
    +'.tl-tick.stake{background:'+BLUE+';height:30px;top:33px;width:3px}'
    +'.tl-hit{position:absolute;top:30px;width:18px;height:40px;margin-left:-9px;cursor:pointer;background:transparent;border:0;padding:0}'
    +'.tl-hit:focus-visible{outline:2px solid '+BLUE+'}'
    +'.tl-end{position:absolute;top:70px;transform:translateX(-50%);font:800 13px Nunito,sans-serif;color:'+NAVY+';white-space:nowrap}'
    +'.tl-pin{position:absolute;top:6px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;cursor:grab;touch-action:none}'
    +'.tl-pin.fixed{cursor:default;pointer-events:none}.tl-pin:active{cursor:grabbing}'
    +'.tl-pin b{display:flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;background:'+BLUE+';color:#fff;font:900 14px Nunito,sans-serif}'
    +'.tl-pin i{display:block;width:3px;height:22px;background:'+BLUE+'}'
    +'.tl-pin.b b{background:'+RED+'}.tl-pin.b i{background:'+RED+'}'
    +'.tl-note{background:'+TINT+';border:2px solid #Bfe6f4;border-radius:12px;padding:10px 14px;margin:10px 0;font-weight:800;color:'+NAVY+';line-height:1.5}'
    +'.tl-ask{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 0}'
    +'.tl-ask input{width:80px;padding:7px 8px;border:2px solid #Bfe6f4;border-radius:8px;font:800 16px Nunito,sans-serif;text-align:center}'
    +'.tl-ask .ok-btn{margin:0}.tl-fb{font-weight:900;margin-left:4px}'
    +'.tl-ops{display:flex;gap:8px;margin:8px 0}'
    +'.tl-op{border:2px solid #Bfe6f4;background:#fff;border-radius:10px;padding:6px 18px;font:900 18px Nunito,sans-serif;color:'+NAVY+';cursor:pointer}'
    +'.tl-op.on{background:#E3F8ED;border-color:#2DB87A}';
    document.head.appendChild(sEl);}
  root.innerHTML='<p class="ok-do" aria-live="polite">'+(cfg.todo||'')+'</p>'
    +(cfg.claim?'<div class="tl-claim" style="background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a">📋 '+cfg.claim+'</div>':'')
    +'<div class="tl-wrap"><div class="tl-rail"></div></div>'
    +'<div class="tl-note" aria-live="polite"></div><div class="tl-steps"></div><div class="tl-asks"></div>'
    +'<div class="ok-msg" aria-live="polite"></div>'
    +(mode==='read'?'':'<div class="ok-row"><button class="ok-btn tl-clear" type="button">↺ Start over</button></div>');
  var rail=$('.tl-rail',root), note=$('.tl-note',root), steps=$('.tl-steps',root), asks=$('.tl-asks',root), msg=$('.ok-msg',root);
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.textContent=t||'';}
  function save(){lsSet(key,st);}
  function x(i){return i*SEG;}
  function nearest(px){return Math.max(0,Math.min(10,Math.round(px/SEG)));}

  function draw(){
    var h='<div class="tl-bar"></div>';
    for(var i=0;i<=10;i++){
      var cls='tl-tick'+(i===0||i===10?' end':'');
      if(st.half===i)cls+=' half';
      if(st.stake.indexOf(i)>=0)cls+=' stake';
      h+='<div class="'+cls+'" style="left:'+(x(i)-1)+'px"></div>';
      if(i===0||i===10)h+='<span class="tl-end" style="left:'+x(i)+'px">'+txt(val(i))+'</span>';
      if(mode==='round')h+='<button type="button" class="tl-hit" data-i="'+i+'" style="left:'+x(i)+'px" aria-label="the tick '+i+' steps from the left end"></button>';
    }
    marks.forEach(function(m){
      var at=(st.pos[m.id]!=null)?st.pos[m.id]:(m.fixed?Math.round((m.at-from)/scale):0);
      h+='<div class="tl-pin'+(m.id==='b'?' b':'')+(m.fixed?' fixed':'')+'" data-id="'+m.id+'" tabindex="0" role="slider" '
        +'aria-valuemin="'+val(0)+'" aria-valuemax="'+val(10)+'" aria-valuenow="'+val(at)+'" aria-label="'+(m.label||'mark')+'" '
        +'style="left:'+x(at)+'px"><b>'+(m.label||'●')+'</b><i></i></div>';});
    rail.innerHTML=h;
    if(mode==='round')$$('.tl-hit',rail).forEach(function(b){b.onclick=function(){hit(+b.dataset.i);};});
    marks.forEach(function(m){
      if(m.fixed)return;
      var el=$('.tl-pin[data-id="'+m.id+'"]',rail);
      function moveTo(i){st.pos[m.id]=Math.max(0,Math.min(10,i));save();draw();stepNote();}
      el.onpointerdown=function(e){e.preventDefault();el.setPointerCapture(e.pointerId);
        el.onpointermove=function(ev){var r=rail.getBoundingClientRect();moveTo(nearest(ev.clientX-r.left));};
        el.onpointerup=function(){el.onpointermove=null;el.onpointerup=null;snd.click&&snd.click();check();};};
      el.onkeydown=function(e){var cur=st.pos[m.id]||0;
        if(e.key==='ArrowRight'){moveTo(cur+1);}else if(e.key==='ArrowLeft'){moveTo(cur-1);}else return;
        e.preventDefault();check();};});
    stepNote();
  }
  function stepNote(){
    var bits=[];
    marks.forEach(function(m){
      var at=(st.pos[m.id]!=null)?st.pos[m.id]:(m.fixed?Math.round((m.at-from)/scale):0);
      bits.push('Mark <b>'+(m.label||'●')+'</b> sits <b>'+at+'</b> step'+(at===1?'':'s')+' past '+txt(val(0)));});
    if(st.stake.length)bits.push('Neighbors staked: <b>'+st.stake.length+'</b> of 2');
    if(st.half!=null)bits.push('Halfway marked at the <b>'+st.half+'</b>th step');
    note.innerHTML=bits.join('<br>')+'<br>Each step is one '+(scale===0.1?'tenth':'hundredth')+'. Ten steps make the whole stretch from '+txt(val(0))+' to '+txt(val(10))+'.';
  }
  function hit(i){
    /* a staked tick is always unstaked by clicking it again, even once two are staked */
    if(st.stake.indexOf(i)>=0){st.stake.splice(st.stake.indexOf(i),1);if(st.half===i)st.half=null;save();draw();checkRound();return;}
    if(st.stake.length<2){st.stake.push(i);save();draw();if(st.stake.length===2)checkRound();else say('');return;}
    st.half=(st.half===i)?null:i;save();draw();checkRound();
  }
  function askRow(id,label,ans,unitTxt,onok,hint){
    var row=document.createElement('div');row.className='tl-ask';
    row.innerHTML='<label>'+label+' <input inputmode="decimal" autocomplete="off" aria-label="'+label.replace(/<[^>]+>/g,'')+'"> '+(unitTxt||'')+'</label><button class="ok-btn" type="button">Check</button><span class="tl-fb" aria-live="polite"></span>';
    var inp=row.querySelector('input'),fb=row.querySelector('.tl-fb'),solved=false;
    function ok(){solved=true;OAOKit_askLog(root,label,inp.value,unitTxt);inp.disabled=true;fb.textContent='✓';fb.style.color='#1E8C5A';row.querySelector('button').disabled=true;st.ans[id]=inp.value;save();onok&&onok();}
    if(st.ans[id]!=null&&norm(st.ans[id])===norm(ans)){inp.value=st.ans[id];ok();}
    row.querySelector('button').onclick=function(){if(solved)return;
      if(!inp.value.trim()){fb.textContent='Type a number';fb.style.color='#b23';return;}
      if(norm(inp.value)===norm(ans)){ok();}else{fb.textContent='✗';fb.style.color='#b23';say(hint||cfg.hint||'Count the steps from the left end. Each step is one '+(scale===0.1?'tenth':'hundredth')+'.','hint');}};
    asks.appendChild(row);return {ok:function(){return solved;}};
  }
  var finished=false, built=false, need=[];
  function finish(){if(finished)return;finished=true;st.done=true;save();snd.done&&snd.done();say('Done!','good');if(cfg.onDone)cfg.onDone(root);}
  function all(){if(need.every(function(r){return r.ok();}))finish();}

  function buildRead(){
    if(built)return;built=true;asks.innerHTML='';need=[];
    (cfg.marks||[]).forEach(function(m){
      need.push(askRow('r'+m.id,'Mark '+(m.label||'')+' is at:',String(round2(m.at)),cfg.unit||'',all,
        'Count the steps from '+txt(val(0))+'. Each step is one '+(scale===0.1?'tenth':'hundredth')+'.'));});
    all();
  }
  function checkPlace(){
    var okAll=marks.every(function(m){
      var at=st.pos[m.id]; return at!=null&&Math.abs(val(at)-m.at)<1e-9;});
    if(okAll){say('Every mark is on its tick.','good');
      if(cfg.thenAsk&&!built){built=true;asks.innerHTML='';need=[];
        cfg.thenAsk.forEach(function(q,i){need.push(askRow('p'+i,q.q,q.a,q.u||'',all,q.hint));});all();}
      else if(!cfg.thenAsk)finish();}
    else say('');
  }
  function checkCompare(){
    var a=marks[0],b=marks[1];
    var okA=st.pos[a.id]!=null&&Math.abs(val(st.pos[a.id])-a.at)<1e-9;
    var okB=st.pos[b.id]!=null&&Math.abs(val(st.pos[b.id])-b.at)<1e-9;
    if(!(okA&&okB)){steps.innerHTML='';built=false;return;}
    if(built)return;built=true;
    say('Both marks are placed. Now look: which one is further to the right?','good');
    steps.innerHTML='<p style="font-weight:800;margin:6px 0">Pick the sign that makes <b>'+txt(a.at)+' ___ '+txt(b.at)+'</b> true:</p>'
      +'<div class="tl-ops"><button type="button" class="tl-op" data-op="&gt;">&gt;</button>'
      +'<button type="button" class="tl-op" data-op="&lt;">&lt;</button>'
      +'<button type="button" class="tl-op" data-op="=">=</button></div>';
    var want=a.at>b.at?'>':(a.at<b.at?'<':'=');
    $$('.tl-op',steps).forEach(function(bt){bt.onclick=function(){
      if(bt.dataset.op===want){$$('.tl-op',steps).forEach(function(x){x.disabled=true;});bt.classList.add('on');snd.ok&&snd.ok();
        asks.innerHTML='';need=[];
        if(cfg.thenAsk)cfg.thenAsk.forEach(function(q,i){need.push(askRow('c'+i,q.q,q.a,q.u||'',all,q.hint));});
        all();if(!cfg.thenAsk)finish();}
      else{say('Look at the line again: the mark further to the right is the greater number.','hint');snd.no&&snd.no();}};});
  }
  function checkRound(){
    var R=cfg.round||{}, at=Math.round((R.at-from)/scale);
    if(st.stake.length<2)  {say('Stake the two ticks the mark sits between.','hint');return;}
    var lo=Math.min(st.stake[0],st.stake[1]), hi=Math.max(st.stake[0],st.stake[1]);
    if(!(lo<=at&&at<=hi&&hi-lo===(R.span||10))){say('Those are not the two neighbors. One tick goes below the mark and one above it, a whole '+(R.unitName||'step')+' apart.','hint');return;}
    if(st.half==null){say('Good. Now mark the halfway tick between them.','hint');return;}
    if(st.half!==(lo+hi)/2){say('Not halfway. Count the same number of steps from each neighbor.','hint');return;}
    if(built)return;built=true;say('Neighbors staked and halfway marked. Now decide.','good');
    steps.innerHTML='<p style="font-weight:800;margin:6px 0">Is the mark before the halfway tick, after it, or exactly on it?</p>'
      +'<div class="tl-ops"><button type="button" class="tl-op" data-s="under">before</button>'
      +'<button type="button" class="tl-op" data-s="on">exactly on it</button>'
      +'<button type="button" class="tl-op" data-s="over">after</button></div>';
    var want=at<st.half?'under':(at>st.half?'over':'on');
    $$('.tl-op',steps).forEach(function(bt){bt.onclick=function(){
      if(bt.dataset.s===want){$$('.tl-op',steps).forEach(function(x){x.disabled=true;});bt.classList.add('on');
        asks.innerHTML='';need=[];
        need.push(askRow('rd','Rounded to the nearest '+(R.to||'tenth')+':',String(R.answer),cfg.unit||'',all,
          want==='under'?'Before halfway: it is nearer the neighbor below.':'Halfway or past it: it goes to the neighbor above.'));
        all();}
      else{say('Compare the mark with the red halfway tick on the line.','hint');snd.no&&snd.no();}};});
  }
  function check(){
    if(mode==='place')checkPlace();
    else if(mode==='compare')checkCompare();
    else if(mode==='round')checkRound();
  }
  var tlc=$('.tl-clear',root);
  if(tlc)tlc.onclick=function(){st={pos:{},stake:[],half:null,pick:null,done:false,ans:{}};finished=false;built=false;
    save();asks.innerHTML='';steps.innerHTML='';say('');draw();};
  draw();
  if(mode==='read')buildRead(); else check();
  return {state:st};
}
K.tenthsLine=tenthsLine;
})(OAOKit);


/* ═══════════ UNIT 13 · adding and subtracting decimals ═══════════
   Four tools that keep Unit 12's look: a tenth is a 30 px wide part (sky blue as a loose part, the deeper rod blue
   once ten of them make a whole), a hundredth is a 30 px square, a whole is the full rod.
   None of them writes the answer: they show what can be seen and counted, and the student types every number.
     · OAOKit.tenthsStrip  mode:'pour'  — the Punch Pitcher (13.01): 1-liter pitchers in ten bands
     · OAOKit.placeTray                 — wholes / loose tenths / loose hundredths, trade 10 for 1 and break 1 for 10
                                          (Trade Tray, Break-a-Liter Tray, Coin Mat, Party Store, Price Tag Builder)
     · OAOKit.columnForm                — the column form, linked to the tray: a trade opens the carry box, a break strikes the digit
     · OAOKit.tenthsLine   mode:'hop'   — the Long Jump Tape (13.06): hop 0.01, 0.1 and 1 from one mark to another */
(function(K){
'use strict';
var snd=K._snd, ls=K._ls, lsSet=K._lsSet;
function $(s,r){return (r||document).querySelector(s);} function $$(s,r){return [].slice.call((r||document).querySelectorAll(s));}
var BLUE='#1A6B8E', SKY='#55C8E8', TINT='#D6F2FB', NAVY='#0E2A4A', EDGE='#9fb9c8', RED='#9e4552';
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function norm(v){return String(v==null?'':v).replace(/\s|,|\$/g,'').replace(/^\./,'0.').toLowerCase();}
function sameNum(v,ans){var a=norm(v),b=norm(ans);if(a===b)return true;if(!/^\d*\.?\d+$/.test(a))return false;return Math.abs(parseFloat(a)-parseFloat(b))<1e-9;}
/* amounts are kept in whole hundredths so floating point never creeps in */
function H(x){return Math.round(parseFloat(x)*100);}
function dec(h,places){var neg=h<0;h=Math.abs(h);var w=Math.floor(h/100),r=h%100,s;
  if(places===1){s=w+'.'+Math.floor(r/10);}else{s=w+'.'+(r<10?'0':'')+r;}return (neg?'-':'')+s;}

function style(){
  if(document.getElementById('u13-style'))return;var e=document.createElement('style');e.id='u13-style';
  e.textContent=
  /* the Punch Pitcher */
   '.pp-row{display:flex;align-items:flex-end;gap:14px;flex-wrap:wrap;margin:22px 0 8px}'
  +'.pp-jug{display:flex;flex-direction:column-reverse;width:64px;border:3px solid '+NAVY+';border-top-width:2px;border-radius:0 0 12px 12px;overflow:hidden;background:#fff;box-shadow:0 1px 4px rgba(14,42,74,.12)}'
  +'.pp-band{height:24px;border-top:1px solid '+EDGE+';background:#fff}.pp-band:last-child{border-top:0}'
  +'.pp-band.on{background:'+SKY+'}.pp-jug.full .pp-band.on{background:'+BLUE+'}'
  +'.pp-cap{font-size:12px;font-weight:800;color:'+BLUE+';text-align:center;margin-top:3px}'
  +'.pp-mark{position:relative}.pp-mark::before{content:"1 L";position:absolute;top:-16px;left:0;right:0;text-align:center;font:800 11px Nunito,sans-serif;color:'+NAVY+'}'
  +'.u13-count{background:'+TINT+';border:2px solid #Bfe6f4;border-radius:12px;padding:10px 14px;margin:8px 0;font-weight:800;color:'+NAVY+';line-height:1.5}'
  +'.u13-count b{color:'+BLUE+'}'
  +'.u13-todo{background:#FFF8E6;border:2px solid #F2D27A;border-radius:12px;padding:8px 12px;margin:8px 0;font-weight:800;color:#6b5210}'
  +'.u13-btns{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}.u13-btns .ok-btn{margin:0}'
  +'.u13-ask{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 0}'
  +'.u13-ask input{width:86px;padding:7px 8px;border:2px solid #Bfe6f4;border-radius:8px;font:800 16px Nunito,sans-serif;text-align:center}'
  +'.u13-ask .ok-btn{margin:0}.u13-fb{font-weight:900;margin-left:4px}'
  +'.u13-round{font:900 15px Nunito,sans-serif;color:'+NAVY+';margin:12px 0 4px}'
  +'.u13-done{color:#1E8C5A}'
  /* the tray */
  +'.pt-mat{display:grid;gap:8px;margin:8px 0}'
  +'.pt-col{border:2px solid '+NAVY+';border-radius:10px;background:#fff;padding:6px;min-width:0}'
  +'.pt-head{display:flex;align-items:center;gap:6px;font:900 13px Nunito,sans-serif;color:'+NAVY+';margin-bottom:6px;flex-wrap:wrap}'
  +'.pt-head small{font-weight:700;color:#5E6C8C}'
  +'.pt-well{display:flex;flex-wrap:wrap;gap:4px;min-height:50px;align-content:flex-start}'
  +'.pt-slots{display:grid;grid-template-columns:repeat(10,30px);gap:0;border:1px dashed '+EDGE+';border-radius:4px;margin-bottom:4px;width:max-content}'
  +'.pt-slot{width:30px;height:46px;border-right:1px dashed #d4e3ea;box-sizing:border-box}.pt-slot:last-child{border-right:0}'
  +'.pt-hslots .pt-slot{height:30px}'
  +'.pt-slot.on{background:'+SKY+';border-right:1px solid '+EDGE+'}'
  +'.pt-slot.tap{cursor:pointer}'
  +'.pt-whole{display:flex;border:2px solid '+NAVY+';border-radius:4px;overflow:hidden;cursor:default}'
  +'.pt-whole span{width:6px;height:46px;background:'+BLUE+';border-right:1px solid rgba(255,255,255,.35)}.pt-whole span:last-child{border-right:0}'
  +'.pt-whole.tap{cursor:pointer}'
  +'.pt-coin{width:34px;height:34px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font:900 10px Nunito,sans-serif;box-shadow:inset 0 -2px 0 rgba(0,0,0,.18)}'
  +'.pt-dime{background:#d8dde3;color:#3a3f47;border:2px solid #8f949c;width:30px;height:30px}'
  +'.pt-penny{background:#d9925a;color:#4a2410;border:2px solid #9a5a2e;width:30px;height:30px}'
  +'.pt-bill{width:58px;height:30px;border-radius:4px;background:#cfe3c6;color:#2f5d33;border:2px solid #5c8a55;display:inline-flex;align-items:center;justify-content:center;font:900 12px Nunito,sans-serif}'
  +'.pt-coins .pt-slot{display:flex;align-items:center;justify-content:center}'
  +'.pt-coins .pt-slot.on{background:#fff}'
  +'.pt-pic{display:inline-flex;gap:0;vertical-align:middle;border:1px solid '+NAVY+'}'
  +'.pt-pic i{display:block;width:4px;height:14px;background:'+BLUE+'}.pt-pic.t i{width:6px;height:14px;background:'+SKY+'}.pt-pic.h i{width:6px;height:6px;background:'+SKY+'}'
  +'.pt-purse{border:2px dashed #F2D27A;background:#FFFBEF;border-radius:10px;padding:6px 10px;margin:6px 0;font-weight:800;color:#6b5210}'
  +'.pt-purse b{color:#8A6400}'
  +'.pt-h3 .pt-slots{grid-template-columns:repeat(5,30px)}.pt-h3 .pt-slot:nth-child(5){border-right:0}.pt-h3 .pt-slot:nth-child(-n+5){border-bottom:1px dashed #d4e3ea}'
  +'@media(max-width:760px){.pt-mat{grid-template-columns:1fr!important}}'
  +'@media(max-width:560px){.pt-slots{grid-template-columns:repeat(10,26px)}.pt-slot{width:26px}.pt-whole span{width:5px}.pt-coin,.pt-dime,.pt-penny{width:24px;height:24px;font-size:8px}}'
  /* the column form */
  +'.cf{display:inline-block;background:#fff;border:2px solid '+NAVY+';border-radius:12px;padding:10px 14px;margin:8px 0}'
  +'.cf-grid{display:grid;gap:2px 0;align-items:center;justify-items:center}'
  +'.cf-h{font:800 9px Nunito,sans-serif;color:#5E6C8C;padding:0 1px;max-width:50px;overflow:hidden;text-align:center}'
  +'.cf-d{font:900 24px Nunito,sans-serif;color:'+NAVY+';width:34px;text-align:center;position:relative}'
  +'.cf-d.struck{color:#9aa5b8}.cf-d.struck::after{content:"";position:absolute;left:4px;right:4px;top:50%;height:3px;background:'+RED+';transform:rotate(-20deg)}'
  +'.cf-pt{font:900 26px Nunito,sans-serif;color:'+NAVY+';width:12px;text-align:center}'
  +'.cf-op{font:900 24px Nunito,sans-serif;color:'+NAVY+'}'
  +'.cf-line{grid-column:1/-1;height:3px;background:'+NAVY+';width:100%;margin:2px 0}'
  +'.cf input{width:32px;height:36px;padding:0;border:2px solid #Bfe6f4;border-radius:7px;font:900 20px Nunito,sans-serif;text-align:center;color:'+NAVY+'}'
  +'.cf input.small{width:28px;height:26px;font-size:15px;border-color:#F2D27A;background:#FFFBEF}'
  +'.cf input.pad{border-style:dashed}'
  +'.cf input.ok{border-color:#1E8C5A;background:#E3F8ED}.cf input.bad{border-color:#b23;background:#FDECEC}'
  +'.cf-tops{display:flex;flex-direction:column-reverse;align-items:center;gap:2px;min-height:28px;min-width:34px;justify-content:flex-start}'
  +'.cf-tops input.old{opacity:.5;text-decoration:line-through}'
  +'.cf-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:8px}'
  /* the Long Jump Tape */
  +'.lj-svg{width:100%;max-width:640px;height:auto;display:block;margin:6px 0;touch-action:none}'
  +'.lj-log{display:flex;flex-wrap:wrap;gap:4px;min-height:26px;margin:4px 0}'
  +'.lj-chip{background:#FFF8E6;border:1px solid #F2D27A;border-radius:999px;padding:1px 8px;font:800 13px Nunito,sans-serif;color:#6b5210}'
  /* drag by hand (mouse, pen, touch): the pieces sit in front of the student */
  +'[data-drag]{cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}'
  +'[data-drag]:focus-visible{outline:3px solid #F2B705;outline-offset:2px}'
  +'.dz-lift{opacity:.35}'
  +'.dz-ghost{position:fixed;z-index:9999;pointer-events:none;transform:rotate(-3deg) scale(1.06);filter:drop-shadow(0 6px 10px rgba(14,42,74,.35));margin:0}'
  +'.dz-hot{outline:3px dashed #F2B705!important;outline-offset:2px;background-color:#FFFBEF!important}'
  +'.u13-hand{font:800 13px Nunito,sans-serif;color:#5E6C8C;margin:4px 0}'
  /* the tray's supply (purse or bank) and the counter where pieces leave */
  +'.pt-side{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0}'
  +'.pt-sup,.pt-out{flex:1 1 220px;border:2px dashed #F2D27A;background:#FFFBEF;border-radius:10px;padding:6px 8px;min-height:58px}'
  +'.pt-out{border-color:#9fb7cf;background:#F3F7FB}'
  +'.pt-sup h6,.pt-out h6{margin:0 0 4px;font:900 13px Nunito,sans-serif;color:'+NAVY+'}'
  +'.pt-pile{display:flex;flex-wrap:wrap;gap:4px;align-items:center}'
  +'.pt-bin{display:inline-flex;flex-direction:column;align-items:center;gap:2px;margin-right:10px;font:800 11px Nunito,sans-serif;color:#5E6C8C}'
  +'.pt-tenth{display:inline-block;width:30px;height:46px;background:'+SKY+';border:1px solid '+EDGE+';border-radius:2px}'
  +'.pt-hund{display:inline-block;width:30px;height:30px;background:'+SKY+';border:1px solid '+EDGE+';border-radius:2px}'
  +'.pt-col.pt-ten .pt-slots{box-shadow:0 0 0 3px #F2B705;border-radius:4px}'
  +'.pt-tennote{font:800 12px Nunito,sans-serif;color:#8A6400;margin-top:2px}'
  /* the pitcher's shelf and bowl */
  +'.pp-tools{display:flex;gap:10px;flex-wrap:wrap;align-items:stretch;margin:6px 0}'
  +'.pp-shelf,.pp-bowl{flex:1 1 200px;border:2px dashed #F2D27A;background:#FFFBEF;border-radius:10px;padding:6px 8px}'
  +'.pp-bowl{border-color:#9fb7cf;background:#F3F7FB}'
  +'.pp-shelf h6,.pp-bowl h6{margin:0 0 4px;font:900 13px Nunito,sans-serif;color:'+NAVY+'}'
  +'.pp-cup{display:inline-flex;flex-direction:column;align-items:center;gap:2px;margin-right:12px;font:800 11px Nunito,sans-serif;color:#5E6C8C}'
  +'.pp-cup .pp-mini{width:30px;height:24px;background:'+SKY+';border:2px solid '+NAVY+';border-top-width:1px;border-radius:0 0 6px 6px}'
  +'.pp-cup .pp-mini.l{height:60px;background:'+BLUE+'}'
  +'.pp-row{border-radius:10px;padding:4px}'
  /* the tape's hopper and the column's draggable top digits */
  +'.lj-hop{cursor:grab}.lj-svg.dragging{cursor:grabbing}'
  +'.cf [data-drag]{border-radius:6px}.cf .cf-d[data-drag]:hover{background:#FFF3C4}'
  ;document.head.appendChild(e);}

/* drag and drop by hand. Any element with data-drag inside root can be picked up (mouse, pen or touch) and dropped on an
   element with data-drop. o.drop(srcEl, dropEl or null); o.ghost(srcEl) → the element that follows the pointer;
   o.key(srcEl) → what Enter / Space does on a focused piece (keyboard path, no buttons needed). */
function dnd(root,o){
  var drag=null;
  function at(x,y){var g=drag&&drag.g;if(g)g.style.display='none';var el=document.elementFromPoint(x,y);if(g)g.style.display='';
    el=el&&el.closest&&el.closest('[data-drop]');return el&&root.contains(el)?el:null;}
  function clear(d){if(!d)return;if(d.g)d.g.remove();d.el.classList.remove('dz-lift');if(d.hot)d.hot.classList.remove('dz-hot');}
  root.addEventListener('pointerdown',function(e){var el=e.target.closest&&e.target.closest('[data-drag]');
    if(!el||!root.contains(el)||(e.button!=null&&e.button>0))return;
    drag={el:el,x0:e.clientX,y0:e.clientY,on:false,id:e.pointerId};if(e.target.tagName!=='INPUT')e.preventDefault();});
  window.addEventListener('pointermove',function(e){if(!drag||e.pointerId!==drag.id)return;
    if(!drag.on){if(Math.abs(e.clientX-drag.x0)+Math.abs(e.clientY-drag.y0)<6)return;
      drag.on=true;var r=drag.el.getBoundingClientRect(),g=o.ghost?o.ghost(drag.el):drag.el.cloneNode(true);
      g.classList.add('dz-ghost');g.removeAttribute('data-drag');if(!o.ghost)g.style.width=r.width+'px';
      drag.dx=drag.x0-r.left;drag.dy=drag.y0-r.top;document.body.appendChild(g);drag.g=g;drag.el.classList.add('dz-lift');
      if(document.activeElement&&document.activeElement!==document.body&&document.activeElement.blur)document.activeElement.blur();}
    e.preventDefault();drag.g.style.left=(e.clientX-drag.dx)+'px';drag.g.style.top=(e.clientY-drag.dy)+'px';
    var t=at(e.clientX,e.clientY);if(t!==drag.hot){if(drag.hot)drag.hot.classList.remove('dz-hot');drag.hot=t;if(t)t.classList.add('dz-hot');}},{passive:false});
  window.addEventListener('pointerup',function(e){if(!drag||e.pointerId!==drag.id)return;var d=drag;
    var t=d.on?at(e.clientX,e.clientY):null;drag=null;clear(d);if(d.on)o.drop(d.el,t,e);});
  window.addEventListener('pointercancel',function(){clear(drag);drag=null;});
  root.addEventListener('keydown',function(e){if(e.key!=='Enter'&&e.key!==' ')return;var el=e.target.closest&&e.target.closest('[data-drag]');
    if(!el||!o.key||el.tagName==='INPUT')return;e.preventDefault();o.key(el);});
}

/* one typed answer, checked against a decimal (and a list of known mistakes with their own notes) */
function askRow(host,st,save,id,label,ans,unitTxt,onok,hint,mistakes,say,money,exact){
  var row=document.createElement('div');row.className='u13-ask';
  row.innerHTML='<label>'+label+' <input inputmode="decimal" autocomplete="off" aria-label="'+label.replace(/<[^>]+>/g,'')+'"> '+(unitTxt||'')+'</label><button class="ok-btn" type="button">Check</button><span class="u13-fb" aria-live="polite"></span>';
  var inp=row.querySelector('input'),fb=row.querySelector('.u13-fb'),btn=row.querySelector('button'),solved=false;
  function ok(){solved=true;OAOKit_askLog(host,label,inp.value,unitTxt);inp.disabled=true;btn.disabled=true;fb.textContent='✓';fb.style.color='#1E8C5A';st.ans=st.ans||{};st.ans[id]=inp.value;save();onok&&onok();}
  if(st.ans&&st.ans[id]!=null&&sameNum(st.ans[id],ans)){inp.value=st.ans[id];OAOKit_askLog(host,label,inp.value,unitTxt);solved=true;inp.disabled=true;btn.disabled=true;fb.textContent='✓';fb.style.color='#1E8C5A';}
  btn.onclick=function(){if(solved)return;
    if(!inp.value.trim()){fb.textContent='Type a number';fb.style.color='#b23';return;}
    /* money (13.07): two digits after the point, always: $0.50, not $0.5 */
    if(money&&sameNum(inp.value,ans)&&!/\.\d\d$/.test(inp.value.trim())){fb.textContent='✗';fb.style.color='#b23';snd.no&&snd.no();
      say('Right amount, but money is written with two digits after the point: dollars, then dimes and pennies.','hint');return;}
    /* exact (14.02): the right amount written the asked way, e.g. 15 and not 15.0 */
    if(exact&&sameNum(inp.value,ans)&&norm(inp.value)!==norm(ans)){var ex=(mistakes||[]).filter(function(x){return norm(x.v)===norm(inp.value);})[0];
      fb.textContent='✗';fb.style.color='#b23';snd.no&&snd.no();say(ex?ex.text:'Right amount. Now write it the way the question asks.','hint');return;}
    if(sameNum(inp.value,ans)){say('');ok();return;}
    var m=(mistakes||[]).filter(function(x){return sameNum(inp.value,x.v);})[0];
    fb.textContent='✗';fb.style.color='#b23';snd.no&&snd.no();say(m?m.text:(hint||'Not yet. Count what you see, then write it.'),'hint');};
  inp.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();btn.onclick();}};
  host.appendChild(row);return {ok:function(){return solved;},el:row};
}

/* ───────── the Punch Pitcher (tenthsStrip mode 'pour') ─────────
   cfg = { key, unit:'L', todo, rounds:[{title, start (liters, e.g. 0.3), change (+0.4 / -1.5), say, q, answer, mistakes:[{v,text}]}], onDone }
   Whole liters stand as full pitchers on the left; the working pitcher on the right fills band by band.
   Pour 0.1 L, pour 1 L (a full pitcher), pour out 0.1 L, pour out 1 L. No regrouping here (13.01): a round never
   needs more than ten bands or a broken liter. The pitcher never writes the amount: the student types it. */
function pitcher(root,cfg){
  style();
  var key=cfg.key, unit=cfg.unit||'L', R=cfg.rounds||[];
  var st=ls(key,null)||{r:0,w:null,t:null,done:false,ans:{},did:0};
  if(st.ans==null)st.ans={};
  root.classList.add('ok-tool');
  root.innerHTML='<p class="ok-do" aria-live="polite">'+(cfg.todo||'')+'</p><div class="u13-round"></div><div class="u13-todo"></div>'
    +'<div class="pp-tools"><div class="pp-shelf"><h6>🫗 The shelf: drag a cup or a jug into the pitchers to pour in</h6>'
    +'<span class="pp-cup" data-drag="cup" tabindex="0" role="button" aria-label="a cup of 0.1 '+unit+'"><span class="pp-mini"></span>cup · 0.1 '+unit+'</span>'
    +'<span class="pp-cup" data-drag="jug" tabindex="0" role="button" aria-label="a full jug of 1 '+unit+'"><span class="pp-mini l"></span>jug · 1 '+unit+'</span></div>'
    +'<div class="pp-bowl" data-drop="bowl"><h6>🥣 The bowl: drag a pitcher here to pour out</h6><span class="u13-hand">Drag the working pitcher to pour out 0.1 '+unit+'. Drag a full pitcher to pour out 1 '+unit+'.</span></div></div>'
    +'<div class="pp-row" data-drop="row"></div><div class="u13-count" aria-live="polite"></div>'
    +'<div class="ok-row"><button type="button" class="ok-btn ok-reset pp-undo">↶ Undo</button></div>'
    +'<div class="u13-asks"></div><div class="ok-msg" aria-live="polite"></div>'
    +'<div class="ok-row"><button class="ok-btn ok-reset pp-redo" type="button">↺ Start this round over</button></div>';
  var rowEl=$('.pp-row',root),countEl=$('.u13-count',root),asks=$('.u13-asks',root),msg=$('.ok-msg',root),todoEl=$('.u13-todo',root),roundEl=$('.u13-round',root);
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.textContent=t||'';}
  function save(){lsSet(key,st);}
  function cur(){return R[Math.min(st.r,R.length-1)];}
  function setRound(){var r=cur();var s=Math.round(r.start*10);st.w=Math.floor(s/10);st.t=s%10;st.did=0;st.hist=[];save();}
  if(st.w==null&&R.length)setRound();
  function need(){return Math.round(cur().change*10)-st.did;}
  function jug(n,full){var b='';for(var i=0;i<10;i++)b+='<span class="pp-band'+(i<n?' on':'')+'"></span>';
    return '<div><div class="pp-mark"></div><div class="pp-jug'+(full?' full':'')+'" data-drag="'+(full?'full':'work')+'" tabindex="0" role="button" aria-label="'+(full?'a full 1-liter pitcher':'the working pitcher, '+n+' of ten bands filled')+'">'+b+'</div></div>';}
  function draw(){var h='';for(var i=0;i<st.w;i++)h+=jug(10,true);
    h+=jug(st.t,false);rowEl.innerHTML=h;
    countEl.innerHTML='<b>'+st.w+'</b> full pitcher'+(st.w===1?'':'s')+' (1 '+unit+' each) and <b>'+st.t+'</b> band'+(st.t===1?'':'s')+' in the working pitcher';
    if(st.done){todoEl.innerHTML='All the rounds are done.';roundEl.textContent='';return;}
    var r=cur();roundEl.textContent=(r.title||('Round '+(st.r+1)+' of '+R.length));
    var left=need(),a=Math.abs(left),w=Math.floor(a/10),t=a%10;
    todoEl.innerHTML=r.say+(left===0?' <b>✓ Poured.</b>':'<br>Still to pour '+(left>0?'in':'out')+': <b>'+(w?w+' liter'+(w>1?'s':'')+(t?' and ':''):'')+(t?t+' tenth'+(t>1?'s':'')+' of a liter':'')+'</b>');}
  function act(d){if(st.done)return;var left=need();
    if(left===0){say('This round is poured. Now write what is in the pitcher.','hint');snd.no&&snd.no();return;}
    if((left>0&&d<0)||(left<0&&d>0)){say(left>0?'This round pours IN. Drag a cup or a jug from the shelf into the pitchers.':'This round pours OUT. Drag a pitcher to the bowl.','hint');snd.no&&snd.no();return;}
    if(Math.abs(d)>Math.abs(left)){say('That is more than the round asks for. Pour a smaller amount.','hint');snd.no&&snd.no();return;}
    if(d===1&&st.t>=9&&left>=1&&st.t+1>9){say('The working pitcher only holds ten bands. (Pouring past a full liter comes next lesson.)','hint');snd.no&&snd.no();return;}
    if(d===-1&&st.t<=0){say('The working pitcher is empty. (Breaking a full liter comes in a later lesson.)','hint');snd.no&&snd.no();return;}
    if(d===-10&&st.w<=0){say('There is no full pitcher to pour out.','hint');snd.no&&snd.no();return;}
    st.hist.push([st.w,st.t,st.did]);
    if(d===10)st.w++;else if(d===-10)st.w--;else st.t+=d;
    st.did+=d;snd.click&&snd.click();save();say('');draw();ask();}
  var D={cup:1,jug:10,work:-1,full:-10};
  dnd(root,{drop:function(el,t){if(!t)return;var d=D[el.dataset.drag],k=t.dataset.drop;
      if(d>0&&k==='row')return act(d);if(d<0&&k==='bowl')return act(d);
      say(d>0?'Pour into the pitchers: drop it on them.':'To pour out, drop the pitcher on the bowl.','hint');snd.no&&snd.no();},
    key:function(el){act(D[el.dataset.drag]);}});
  $('.pp-undo',root).onclick=function(){if(!st.hist||!st.hist.length)return;var h=st.hist.pop();st.w=h[0];st.t=h[1];st.did=h[2];save();asks.innerHTML='';built=-1;draw();};
  $('.pp-redo',root).onclick=function(){if(st.done)return;setRound();asks.innerHTML='';built=-1;say('');draw();};
  var built=-1;
  function ask(){if(st.done||need()!==0||built===st.r)return;built=st.r;asks.innerHTML='';var r=cur();
    askRow(asks,st,save,'r'+st.r,r.q||'The pitcher has',r.answer,unit,function(){
      say('Yes! '+r.answer+' '+unit+'.','good');snd.done&&snd.done();
      if(st.r+1>=R.length){st.done=true;save();draw();cfg.onDone&&cfg.onDone(root);}
      else{setTimeout(function(){st.r++;setRound();asks.innerHTML='';built=-1;say('');draw();},900);}},
      r.hint||'Count the full pitchers for the whole liters, then the bands for the tenths.',r.mistakes,say);}
  draw();if(st.done){cfg.onDone&&cfg.onDone(root);}else ask();
  return {state:st};
}

/* ───────── the tray: wholes · loose tenths · loose hundredths ─────────
   cfg = { key, hundredths:false, skin:'liters'|'coins', unit:'L', names:['liters','tenths','hundredths'],
           mode:'add'|'take'|'build', start:{w,t,h}, amt:{w,t,h} (add: still to pour in / take: still to take out),
           target:{w,t,h} (build), todo, onEvent(type, place) ('trade' 1|0.1 · 'break' 1|0.1), onReady(st), onDone }
   add  : pieces come from the purse onto the mat one at a time. A column holds ten; when it is full the student must
          press "Trade 10 for 1" before pouring more (the carry). The round is ready when the purse is empty and every
          column holds nine or fewer.
   take : pieces are taken off the mat one at a time. When a column runs out the student must press "Break 1 into 10"
          (the borrow). Ready when nothing is left to take.
   build: free add / take buttons; ready when the mat shows the target with no column of ten (the fewest pieces).
   The tray reports what can be counted (pieces in each column) and never writes the decimal. */
function placeTray(root,cfg){
  style();
  var key=cfg.key, hasH=!!cfg.hundredths, mode=cfg.mode||'add', coins=cfg.skin==='coins', unit=cfg.unit||(coins?'':'L');
  var NM=cfg.names||(coins?['dollars','dimes','pennies']:['liters','tenths','hundredths']);
  var ONE=cfg.one||(coins?['dollar','dime','penny']:['liter','tenth','hundredth']);
  var P=hasH?['w','t','h']:['w','t'];
  function z(o){o=o||{};return {w:o.w||0,t:o.t||0,h:o.h||0};}
  var st=ls(key,null)||{m:z(cfg.start),a:z(cfg.amt),done:false,ready:false,ans:{},ev:[]};
  if(st.ev==null)st.ev=[];
  root.classList.add('ok-tool');
  var supT=cfg.supplyTitle||(mode==='build'?(coins?'🏦 The bank: drag the coins you need onto the mat':'🧺 The supply: drag the pieces you need onto the mat')
           :(coins?'👜 To put in: drag each coin onto its column':'🫗 To pour in: drag each piece onto its column'));
  var outT=cfg.outTitle||(coins?'🛒 The store counter: drag coins here to '+(cfg.payWord||'pay').toLowerCase():'🥣 The bowl: drag pieces here to pour them out');
  root.innerHTML='<p class="ok-do" aria-live="polite">'+(cfg.todo||'')+'</p>'
    +(mode!=='build'?'<div class="pt-purse" aria-live="polite"></div>':'')
    +'<div class="pt-side">'+(mode!=='take'?'<div class="pt-sup" data-drop="sup"><h6>'+supT+'</h6><div class="pt-pile"></div></div>':'')
    +(mode==='take'?'<div class="pt-out" data-drop="out"><h6>'+outT+'</h6><div class="pt-pile"></div></div>':'')+'</div>'
    +'<div class="pt-mat'+(coins?' pt-coins':'')+(hasH?' pt-h3':'')+'" style="grid-template-columns:'+(hasH?'0.8fr 1fr 1fr':'1fr 1.6fr')+'"></div>'
    +'<p class="u13-hand">✋ '+(mode==='take'?'Drag pieces off the mat to take them away.':'Drag pieces onto the mat.')
    +(mode!=='take'&&!cfg.noTrade?' Ten of a kind? Drag them onto the column to the left to trade.':'')
    +(mode!=='add'&&!cfg.noBreak?' Need smaller pieces? Drag one onto the column to the right to break it.':'')+'</p>'
    +'<div class="u13-count" aria-live="polite"></div>'
    +'<div class="ok-msg" aria-live="polite"></div>'
    +'<div class="ok-row"><button class="ok-btn ok-reset pt-redo" type="button">↺ Start over</button></div>';
  var mat=$('.pt-mat',root),purse=$('.pt-purse',root),countEl=$('.u13-count',root),msg=$('.ok-msg',root),sup=$('.pt-sup .pt-pile',root);
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.textContent=t||'';}
  function save(){lsSet(key,st);}
  function pic(p){if(p==='w'){var s='';for(var i=0;i<10;i++)s+='<i></i>';return '<span class="pt-pic">'+s+'</span>';}
    if(p==='t'){return '<span class="pt-pic t"><i></i></span>';}
    return '<span class="pt-pic h"><i></i></span>';}
  /* one piece; drag:'sup'|'mat' makes it something the hand can pick up */
  function piece(p,drag){var a=drag?' data-drag="'+drag+'" data-p="'+p+'" tabindex="0" role="button" aria-label="'+(drag==='sup'?'put in ':'')+'one '+ONE[IDX[p]]+'"':' data-p="'+p+'"';
    if(coins){if(p==='w')return '<span class="pt-bill"'+a+'>$1</span>';if(p==='t')return '<span class="pt-coin pt-dime"'+a+'>10¢</span>';return '<span class="pt-coin pt-penny"'+a+'>1¢</span>';}
    if(p==='w'){var s='';for(var i=0;i<10;i++)s+='<span></span>';return '<span class="pt-whole"'+a+' title="one whole '+ONE[0]+'">'+s+'</span>';}
    return '<span class="'+(p==='t'?'pt-tenth':'pt-hund')+'"'+a+'></span>';}
  var IDX={w:0,t:1,h:2};
  var canTake=mode!=='add';
  function colHTML(p){
    var n=st.m[p],i=IDX[p],head='<div class="pt-head">'+pic(p)+' '+NM[i]+(coins?' <small>('+(p==='w'?'ones':p==='t'?'tenths':'hundredths')+')</small>':'')+'</div>';
    if(p==='w'){var ws='';for(var k=0;k<n;k++)ws+=piece('w','mat');return '<div class="pt-col" data-drop="col" data-p="w">'+head+'<div class="pt-well">'+(ws||'<span style="color:#8a94a8;font-weight:700;font-size:13px">none</span>')+'</div></div>';}
    var rows=Math.max(1,Math.ceil(n/10)),s='';
    for(var r=0;r<rows;r++){s+='<div class="pt-slots'+(p==='h'?' pt-hslots':'')+'">';
      for(var c=0;c<10;c++){var kk=r*10+c,on=kk<n;
        s+=on?(coins?'<span class="pt-slot on">'+piece(p,'mat')+'</span>':'<span class="pt-slot on" data-drag="mat" data-p="'+p+'" tabindex="0" role="button" aria-label="one '+ONE[i]+'"></span>')
             :'<span class="pt-slot"></span>';}s+='</div>';}
    var ten=n>=10&&i>0&&mode!=='take'&&!cfg.noTrade;
    var shortN=mode==='take'&&!cfg.noBreak&&n===0&&i>0&&st.a[p]>0&&!st.ready;
    return '<div class="pt-col'+(ten?' pt-ten':'')+'" data-drop="col" data-p="'+p+'">'+head+s
      +(ten?'<div class="pt-tennote">Ten '+NM[i]+'! Drag them onto the '+NM[i-1]+' column to trade.</div>':'')
      +(shortN?'<div class="pt-tennote">No loose '+NM[i]+' left. Drag 1 '+ONE[i-1]+' onto this column to break it into 10 '+NM[i]+'.</div>':'')+'</div>';}
  function nameN(p,n){return n+' '+(n===1?ONE[IDX[p]]:NM[IDX[p]]);}
  function draw(){
    mat.innerHTML=P.map(colHTML).join('');
    countEl.innerHTML='On the mat: '+P.map(function(p){return '<b>'+st.m[p]+'</b> '+(st.m[p]===1?ONE[IDX[p]]:NM[IDX[p]]);}).join(' · ');
    if(purse){var left=P.filter(function(p){return st.a[p]>0;});
      purse.innerHTML=(mode==='add'?'👜 Still to put in: ':'📤 Still to take out: ')+(left.length?left.map(function(p){return '<b>'+nameN(p,st.a[p])+'</b>';}).join(', '):'<b>nothing</b> ✓');}
    if(sup){var h='';
      if(mode==='build')P.forEach(function(p){h+='<span class="pt-bin">'+piece(p,'sup')+NM[IDX[p]]+'</span>';});
      else P.forEach(function(p){for(var k=0;k<st.a[p];k++)h+=piece(p,'sup');});
      sup.innerHTML=h||'<span style="color:#8a94a8;font-weight:700;font-size:13px">all on the mat ✓</span>';}
  }
  function ghost(el){var p=el.dataset.p;
    if(el.dataset.drag==='mat'&&p!=='w'&&st.m[p]>=10&&mode!=='take'&&!cfg.noTrade){var g=el.closest('.pt-slots').cloneNode(true);$$('[data-drag]',g).forEach(function(x){x.removeAttribute('data-drag');});return g;}
    var c=document.createElement('div');c.innerHTML=coins||p==='w'?piece(p):'<span class="'+(p==='t'?'pt-tenth':'pt-hund')+'"></span>';return c.firstChild;}
  function drop(el,t){var p=el.dataset.p,i=IDX[p],from=el.dataset.drag;if(!t)return;
    var kind=t.dataset.drop,q=t.dataset.p;
    if(from==='sup'){if(kind==='col'){if(q===p)add(p);else no('Each piece has its own column: '+NM[i]+' go in the '+NM[i]+' column.');}return;}
    /* from the mat */
    if(kind==='out'||kind==='sup'){if(!canTake)return no('These stay on the mat. Today you put pieces in.');return take(p);}
    if(kind!=='col'||q===p)return;
    var j=IDX[q];
    if(j===i-1)return trade(p);
    if(j===i+1)return brk(p);
    no('Trade or break one place at a time, into the column right next to it.');}
  function key(el){var p=el.dataset.p;if(el.dataset.drag==='sup')return add(p);
    if(st.m[p]>=10&&p!=='w'&&mode!=='take'&&!cfg.noTrade)return trade(p);
    if(canTake){var i=IDX[p];if(mode==='take'&&st.a[p]<=0&&i<P.length-1)return brk(p);return take(p);}
    no('Drag it onto the column to the left to trade, or keep it here.');}
  dnd(root,{drop:drop,ghost:ghost,key:key});
  function no(t){say(t,'hint');snd.no&&snd.no();}
  function add(p){if(st.done||st.ready&&mode!=='build'){return no('This one is finished. Now write the amount.');}
    if(mode==='add'&&st.a[p]<=0)return no('Nothing like that is left to put in. Look at what is still to put in.');
    if(p!=='w'&&st.m[p]>=10)return no('All ten slots are full. Drag the ten '+NM[IDX[p]]+' onto the '+NM[IDX[p]-1]+' column to trade them for 1 '+ONE[IDX[p]-1]+' first.');
    st.m[p]++;if(mode==='add')st.a[p]--;snd.click&&snd.click();save();say('');draw();check();}
  function take(p){if(st.done||st.ready&&mode!=='build'){return no('This one is finished. Now write the amount.');}
    if(mode==='take'&&st.a[p]<=0)return no('You don\'t need to take out any more '+NM[IDX[p]]+'.');
    if(st.m[p]<=0){var i=IDX[p];return no(i>0?'There are no loose '+NM[i]+' left. Drag 1 '+ONE[i-1]+' onto the '+NM[i]+' column to break it into 10 '+NM[i]+' first.':'There are no '+NM[0]+' left to take.');}
    st.m[p]--;if(mode==='take')st.a[p]--;snd.click&&snd.click();save();say('');draw();check();}
  function trade(p){if(st.done)return;var i=IDX[p];
    if(mode==='take'||cfg.noTrade)return no('Today you take away, so you break bigger pieces. You don\'t need to trade.');
    if(st.m[p]<10)return no('You need 10 '+NM[i]+' to make 1 '+ONE[i-1]+'. You have '+st.m[p]+'.');
    st.m[p]-=10;st.m[P[i-1]]++;st.ev.push(['trade',p]);snd.merge&&snd.merge();save();
    say('10 '+NM[i]+' → 1 '+ONE[i-1]+'. Same amount, fewer pieces.','good');draw();cfg.onEvent&&cfg.onEvent('trade',p,st);check();}
  function brk(p){if(st.done)return;var i=IDX[p];
    if(cfg.noBreak)return no('You don\'t need to break anything here.');
    if(st.m[p]<1)return no(i>0?'There is no '+ONE[i]+' to break. Break a '+ONE[i-1]+' first.':'There is no '+ONE[0]+' to break.');
    if(mode==='add')return no('When you put things in, you trade up. You don\'t need to break anything.');
    if(st.m[P[i+1]]>=10)return no('There are already ten or more '+NM[i+1]+'. Take some out first.');
    st.m[p]--;st.m[P[i+1]]+=10;st.ev.push(['break',p]);snd.split&&snd.split();save();
    say('1 '+ONE[i]+' → 10 '+NM[i+1]+'. Same amount, smaller pieces.','good');draw();cfg.onEvent&&cfg.onEvent('break',p,st);check();}
  function value(){return st.m.w*100+st.m.t*10+st.m.h;}
  function check(){if(st.ready)return;
    var tidy=P.every(function(p){return p==='w'||st.m[p]<10;});
    if(mode==='add'&&P.every(function(p){return st.a[p]===0;})){if(!tidy)return say('Ten of them fill a whole. Trade them before you read the mat.','hint');ready();}
    else if(mode==='take'&&P.every(function(p){return st.a[p]===0;}))ready();
    else if(mode==='build'){var t=z(cfg.target);if(value()===t.w*100+t.t*10+t.h){if(!tidy)return say('That is the right amount, but ten of one kind can be traded. Use the fewest pieces.','hint');ready();}}}
  function ready(){st.ready=true;save();say(cfg.readySay||'Now read the mat and write the amount.','good');cfg.onReady&&cfg.onReady(st);}
  $('.pt-redo',root).onclick=function(){st={m:z(cfg.start),a:z(cfg.amt),done:false,ready:false,ans:{},ev:[]};save();say('');draw();cfg.onEvent&&cfg.onEvent('reset',null,st);};
  draw();if(st.ready&&cfg.onReady)setTimeout(function(){cfg.onReady(st);},0);
  var api={state:st,value:value,finish:function(){st.done=true;save();},el:root};
  root._tray=api;return api;
}

/* ───────── the column form ─────────
   cfg = { key, a:'1.7', b:'0.8', op:'+'|'-', places:1|2, unit, link:true (boxes open on tray events) | false,
           breakButtons:true (its own "Break" buttons, 13.06), pad:true (a missing digit is a dashed box the student fills with 0),
           mistakes:[{v,text}], onDone }
   Addition: the answer digits, and a carry box above a column whenever the column to its right makes ten or more.
   Subtraction: above each top digit, the new digit after a break (and the struck old digit); a chain of breaks stacks.
   Every box is typed by the student. Linked to a tray, a carry box opens only when the tray trades, and a top digit is
   struck only when the tray breaks. */
function columnForm(root,cfg){
  style();
  var key=cfg.key, op=cfg.op||'+', unit=cfg.unit||'';
  var places=cfg.places||Math.max(decs(cfg.a),decs(cfg.b));
  function decs(x){var s=String(x),i=s.indexOf('.');return i<0?0:s.length-i-1;}
  var A=H(cfg.a),B=H(cfg.b),Rn=op==='+'?A+B:A-B;
  var scale=places===1?10:1;           /* work in tenths or hundredths */
  var a=Math.round(A/(places===1?10:1)),b=Math.round(B/(places===1?10:1)),r=Math.round(Rn/(places===1?10:1));
  var ndig=Math.max(String(a).length,String(b).length,String(Math.abs(r)).length,places+1);
  function digits(n){var s=String(n);while(s.length<ndig)s='0'+s;return s.split('').map(Number);}
  var da=digits(a),db=digits(b),dr=digits(r);
  /* which digits are "shown" (leading zeros above the ones place are blank; a missing decimal digit is a pad box) */
  var onesIdx=ndig-places-1;
  function shown(dStr,i,orig){var s=String(orig),dot=s.indexOf('.'),dp=dot<0?0:s.length-dot-1;
    if(i<onesIdx){var whole=s.split('.')[0];return (ndig-places-1-i)<whole.length;}
    if(i>onesIdx){return (i-onesIdx)<=dp?'d':'pad';}
    return true;}
  /* the regrouping a careful student does, column by column from the right */
  var carry=[],tops=[];               /* carry[i] = 1 above column i (addition) ; tops[i] = [values written above column i] */
  for(var i=0;i<ndig;i++){carry[i]=0;tops[i]=[];}
  if(op==='+'){var c=0;for(var j=ndig-1;j>=0;j--){var sm=da[j]+db[j]+c;c=sm>=10?1:0;if(c&&j>0)carry[j-1]=1;}}
  var give=[],recv=[];for(var i0=0;i0<ndig;i0++){give[i0]=0;recv[i0]=0;}
  if(op==='-'){var cur=da.slice();for(var k=ndig-1;k>=0;k--){if(cur[k]<db[k]){var q=k-1;while(q>=0&&cur[q]===0)q--;
        for(var m=q;m<k;m++){cur[m]-=1;tops[m].push(cur[m]);give[m]++;cur[m+1]+=10;tops[m+1].push(cur[m+1]);recv[m+1]++;}}
      }}
  if(op==='-'&&!cfg.link)cfg.breakButtons=true;
  var st=ls(key,null)||{open:{},v:{},done:false};
  if(st.open==null)st.open={};if(st.v==null)st.v={};
  root.classList.add('ok-tool');
  var cols=[],hdr=['tens','ones','tenths','hundredths'];
  function hname(i){var d=i-onesIdx;return d===0?'ones':d===1?'tenths':d===2?'hundredths':d===-1?'tens':'hundreds';}
  /* grid: op column + digit columns with the point after the ones column */
  var tmpl='24px '+da.map(function(_,i){return '50px'+(i===onesIdx?' 12px':'');}).join(' ');
  function cell(inner,cls){return '<div class="'+(cls||'')+'">'+inner+'</div>';}
  var h='<div class="cf"><div class="cf-grid" style="grid-template-columns:'+tmpl+'">';
  h+=cell('');for(var i2=0;i2<ndig;i2++){h+=cell('<span class="cf-h">'+hname(i2)+'</span>');if(i2===onesIdx)h+=cell('');}
  h+=cell('');for(var i3=0;i3<ndig;i3++){h+='<div class="cf-tops" data-i="'+i3+'"></div>';if(i3===onesIdx)h+=cell('');}
  function rowHTML(d,orig,sign,which){var o=cell('<span class="cf-op">'+sign+'</span>');
    for(var i=0;i<ndig;i++){var sh=shown(d,i,orig);
      if(sh==='pad')o+=cell('<input class="pad" data-pad="'+which+i+'" inputmode="numeric" maxlength="1" aria-label="the missing '+hname(i)+' digit of '+orig+'">');
      else o+=cell(sh?'<span class="cf-d" data-r="'+which+'" data-i="'+i+'">'+d[i]+'</span>':'<span class="cf-d"></span>');
      if(i===onesIdx)o+=cell('<span class="cf-pt">.</span>');}
    return o;}
  h+=rowHTML(da,cfg.a,'','a')+rowHTML(db,cfg.b,op==='+'?'+':'−','b')+'<div class="cf-line"></div>';
  h+=cell('');for(var i4=0;i4<ndig;i4++){var lead=i4<onesIdx&&dr.slice(0,i4+1).every(function(x){return x===0;});
    h+=cell('<input data-ans="'+i4+'" inputmode="numeric" maxlength="1" aria-label="answer, '+hname(i4)+' digit"'+(lead?' data-opt="1"':'')+'>');if(i4===onesIdx)h+=cell('<span class="cf-pt">.</span>');}
  h+='</div></div><div class="cf-row">'
    +'<button type="button" class="ok-btn cf-check">Check</button></div><div class="ok-msg" aria-live="polite"></div>';
  var hand=cfg.breakButtons&&op==='-';
  root.innerHTML=(cfg.todo?'<p class="ok-do">'+cfg.todo+'</p>':'')+(hand?'<p class="u13-hand">✋ Top digit too small? Drag the top digit to its left onto it to break 1 into 10.</p>':'')+h;
  /* breaking by hand: each top digit (or its 0 box, or its new-digit boxes) can be dragged onto the place to its right */
  if(hand){$$('.cf-d[data-r="a"],input[data-pad^="a"]',root).forEach(function(el){var i=el.dataset.i!=null?+el.dataset.i:+el.dataset.pad.slice(1);
      el.setAttribute('data-col',i);el.setAttribute('data-drop','col');if(i<ndig-1&&el.tagName!=='INPUT'){el.setAttribute('data-drag','col');el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label','the top '+hname(i)+' digit: drag it right to break it');}});
    $$('.cf-tops',root).forEach(function(el){el.setAttribute('data-col',el.dataset.i);el.setAttribute('data-drop','col');if(+el.dataset.i<ndig-1)el.setAttribute('data-drag','col');});
    $$('.cf-d[data-r="b"]',root).forEach(function(el){el.setAttribute('data-col',el.dataset.i);el.setAttribute('data-drop','col');});}
  var msg=$('.ok-msg',root);
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.textContent=t||'';}
  function save(){lsSet(key,st);}
  /* opening the boxes: addition = a carry box above column i ; subtraction = the next top box above i and i+1 */
  var plan=op==='-'?tops.map(function(t){return t.slice();}):null;
  function openCarry(i){st.open['c'+i]=true;save();paintTops();}
  function openBreak(i){/* the student broke column i into column i+1 */
    var n=(st.open['b'+i]||0)+1;st.open['b'+i]=n;st.open['g'+(i+1)]=(st.open['g'+(i+1)]||0)+1;save();paintTops();}
  function paintTops(){
    $$('.cf-tops',root).forEach(function(el){var i=+el.dataset.i,html='';
      if(op==='+'){if(cfg.link?st.open['c'+i]:i<ndig-1){html='<input class="small" data-top="c'+i+'" inputmode="numeric" maxlength="1" aria-label="a 1 carried into the '+hname(i)+'">';}}
      else{var taken=st.open['b'+i]||0,given=st.open['g'+i]||0,count=taken+given;
        for(var k=0;k<count;k++)html+='<input class="small" data-top="t'+i+'_'+k+'" inputmode="numeric" maxlength="2" aria-label="the new '+hname(i)+' digit after a break">';}
      if(el._html!==html){el.innerHTML=html;el._html=html;
        $$('input',el).forEach(function(inp){var id=inp.dataset.top;if(st.v[id]!=null)inp.value=st.v[id];inp.oninput=function(){st.v[id]=inp.value;save();};});}
      /* strike the digit under any box that has been replaced */
      var top=$('.cf-d[data-r="a"][data-i="'+i+'"]',root)||$('input[data-pad="a'+i+'"]',root);
      if(top&&op==='-'){var cnt=$$('input',el).length;top.classList.toggle('struck',cnt>0);
        $$('input',el).forEach(function(x,k){x.classList.toggle('old',k<cnt-1);});}});}
  function curVal(i){return da[i]-(st.open['b'+i]||0)+10*(st.open['g'+i]||0);}
  function brkTo(to){var from=to-1;   /* break column 'from' into column 'to' */
    if(from<0)return;
    if((st.open['g'+to]||0)>=recv[to]){say(recv[to]?'That break is done. Now write the new digits and subtract.':'The top '+hname(to)+' digit is big enough. You don\'t need to break here.','hint');snd.no&&snd.no();return;}
    if(curVal(from)<1){say('There is nothing in the '+hname(from)+' to break. Break the place to its left first.','hint');snd.no&&snd.no();return;}
    /* right to left, like the written method: the rightmost place still short goes first (a chain through zeros is fine) */
    var cs=-1;for(var c2=ndig-1;c2>=0;c2--){if((st.open['g'+c2]||0)<recv[c2]){cs=c2;break;}}
    if(cs>to){var chain=true;for(var c3=to;c3<cs;c3++)if(curVal(c3)!==0)chain=false;
      if(!chain){say('Start on the right, with the '+hname(cs)+'. Is its top digit big enough?','hint');snd.no&&snd.no();return;}}
    openBreak(from);snd.split&&snd.split();say('Cross out the top digits and write the new numbers above them.','good');}
  if(hand)dnd(root,{drop:function(el,t){if(!t)return;var f=+el.dataset.col,to=+t.dataset.col;if(to===f)return;
      if(to===f+1)return brkTo(to);
      say(to<f?'Break toward the right: a one breaks into 10 tenths, a tenth into 10 hundredths.':'Break into the place right next to it.','hint');snd.no&&snd.no();},
    ghost:function(el){var g=document.createElement('span');g.className='cf-d';g.style.cssText='background:#FFF3C4;border-radius:6px;padding:0 6px';g.textContent=String(curVal(+el.dataset.col));return g;},
    key:function(el){brkTo(+el.dataset.col+1);}});
  $$('input[data-ans],input[data-pad]',root).forEach(function(inp){var id=inp.dataset.ans!=null?'n'+inp.dataset.ans:'p'+inp.dataset.pad;
    if(st.v[id]!=null)inp.value=st.v[id];inp.oninput=function(){st.v[id]=inp.value;inp.classList.remove('bad','ok');save();};});
  paintTops();
  var api={
    brk:function(p){var i=p==='w'?onesIdx:onesIdx+1;openBreak(i);},
    reset:function(){st={open:{},v:{},done:false};save();$$('input',root).forEach(function(x){x.value='';x.classList.remove('ok','bad');});paintTops();say('');},
    done:function(){return st.done;}};
  /* p = which column the tray traded INTO: a tenths trade puts 1 above the ones; a hundredths trade 1 above the tenths */
  api.trade=function(p){var into=p==='t'?onesIdx:onesIdx+1;openCarry(into);};
  function check(){
    var bad=[],firstMsg='';
    $$('input[data-pad]',root).forEach(function(inp){if(norm(inp.value)!=='0'){bad.push(inp);firstMsg=firstMsg||'Fill the empty place with a 0 so both numbers have the same places.';}else inp.classList.add('ok');});
    if(op==='+'){for(var i=0;i<ndig;i++){var box=$('input[data-top="c'+i+'"]',root);
        if(carry[i]){if(!box){bad.push(null);firstMsg=firstMsg||(cfg.link?'The '+hname(i+1)+' made ten or more. Trade on the tray, then write the 1 you carried.':'The '+hname(i+1)+' add up to ten or more. Write the 1 you carry above the '+hname(i)+'.');}
          else if(norm(box.value)!=='1'){bad.push(box);firstMsg=firstMsg||'Write the 1 you carried above the '+hname(i)+'.';}else box.classList.add('ok');}
        else if(box&&box.value&&norm(box.value)!=='0'){bad.push(box);firstMsg=firstMsg||'Nothing carries into the '+hname(i)+'. Leave that box empty.';}}}
    else{for(var j=0;j<ndig;j++){var want=tops[j],boxes=$$('input[data-top^="t'+j+'_"]',root);
        if(boxes.length<want.length){bad.push(null);firstMsg=firstMsg||'The top '+hname(j+1>=ndig?j:j+1)+' digit is too small to take from. Break first.';continue;}
        boxes.forEach(function(bx,k){if(norm(bx.value)!==String(want[k])){bad.push(bx);firstMsg=firstMsg||(want[k]>=10?'After the break, how many '+hname(j)+' are there now? Ten more than before.':'After the break, the '+hname(j)+' digit is one less.');}else bx.classList.add('ok');});}}
    var ansOk=true,wrongCols=[];
    for(var n=0;n<ndig;n++){var ib=$('input[data-ans="'+n+'"]',root),v=norm(ib.value),w=String(dr[n]);
      if(ib.dataset.opt&&(v===''||v==='0')){ib.classList.add('ok');continue;}
      if(v!==w){ansOk=false;wrongCols.push(n);ib.classList.add('bad');}else ib.classList.add('ok');}
    if(!ansOk&&!firstMsg){var typed=$$('input[data-ans]',root).map(function(x){return norm(x.value)||'0';}).join('');
      var asNum=parseInt(typed,10)/(places===1?10:100);
      var m=(cfg.mistakes||[]).filter(function(x){return Math.abs(H(x.v)-Math.round(asNum*100))===0;})[0];
      firstMsg=m?m.text:('Look again at the '+hname(wrongCols[0])+'.'+(op==='+'?' Add that column, plus any 1 you carried.':' Take the bottom digit from the top one (the new top digit, if you broke).'));}
    bad.forEach(function(x){if(x)x.classList.add('bad');});
    if(bad.length||!ansOk){say(firstMsg,'hint');snd.no&&snd.no();return;}
    st.done=true;save();say('✓ '+(cfg.okSay||'That is it.'),'good');snd.done&&snd.done();cfg.onDone&&cfg.onDone(root);}
  $('.cf-check',root).onclick=check;
  if(st.done){$$('input',root).forEach(function(x){x.classList.add('ok');});say('✓ '+(cfg.okSay||'That is it.'),'good');setTimeout(function(){cfg.onDone&&cfg.onDone(root);},0);}
  root._cf=api;return api;
}

/* ───────── the Long Jump Tape (tenthsLine mode 'hop') ─────────
   cfg = { key, lo:1, hi:4 (whole meters on the tape), from:1.76, to:3.31, names:{from:'Leo',to:'Mia'}, unit:'m',
           q:'How much farther?', answer, mistakes, onDone }
   Only the whole meters are numbered. Hop 0.01, 0.1 or 1 from the shorter mark; a hop past the other mark is refused.
   A magnifier shows the tenth the hopper is in, cut into ten hundredths. The log lists the hops; the student adds them. */
function tape(root,cfg){
  style();
  var key=cfg.key, unit=cfg.unit||'m', lo=cfg.lo, hi=cfg.hi, F=H(cfg.from), T=H(cfg.to), NMS=cfg.names||{from:'start',to:'end'};
  var st=ls(key,null)||{at:F,hops:[],done:false,ans:{}};if(st.ans==null)st.ans={};
  root.classList.add('ok-tool');
  root.innerHTML='<p class="ok-do" aria-live="polite">'+(cfg.todo||'')+'</p><svg class="lj-svg" viewBox="0 0 640 210" role="img"></svg>'
    +'<div class="u13-count" aria-live="polite"></div><div class="lj-log" aria-label="your hops"></div>'
    +'<p class="u13-hand">✋ Drag the red hopper. On the big tape it lands on a tenth. In the up-close tenth below it lands on a hundredth.</p>'
    +'<div class="ok-row"><button type="button" class="ok-btn ok-reset lj-undo">↶ Undo hop</button></div>'
    +'<div class="u13-asks"></div><div class="ok-msg" aria-live="polite"></div>'
    +'<div class="ok-row"><button class="ok-btn ok-reset lj-redo" type="button">↺ Start over</button></div>';
  var svg=$('.lj-svg',root),countEl=$('.u13-count',root),logEl=$('.lj-log',root),asks=$('.u13-asks',root),msg=$('.ok-msg',root);
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.textContent=t||'';}
  function save(){lsSet(key,st);}
  var X0=30,X1=610,span=(hi-lo)*100;function X(h){return X0+(h-lo*100)/span*(X1-X0);}
  function draw(){var g='';
    g+='<rect x="'+X0+'" y="40" width="'+(X1-X0)+'" height="26" fill="#FFF3C4" stroke="'+NAVY+'" stroke-width="2"/>';
    for(var k=0;k<=span/10;k++){var hx=X(lo*100+k*10),whole=k%10===0;
      g+='<line x1="'+hx+'" y1="40" x2="'+hx+'" y2="'+(whole?72:54)+'" stroke="'+NAVY+'" stroke-width="'+(whole?2.5:1)+'"/>';
      if(whole)g+='<text x="'+hx+'" y="88" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="15" fill="'+NAVY+'">'+(lo+k/10)+' '+unit+'</text>';}
    function flag(h,lab,col){var fx=X(h);return '<line x1="'+fx+'" y1="14" x2="'+fx+'" y2="66" stroke="'+col+'" stroke-width="3"/><polygon points="'+fx+',14 '+(fx+14)+',19 '+fx+',24" fill="'+col+'"/>'
      +'<text x="'+fx+'" y="10" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="13" fill="'+col+'">'+esc(lab)+'</text>';}
    g+=flag(F,NMS.from,'#6B3FA0')+flag(T,NMS.to,RED);
    /* hop arcs */
    var p=F;st.hops.forEach(function(d){var a=X(p),b=X(p+d),mid=(a+b)/2,hgt=d>=100?34:d>=10?22:12;
      g+='<path d="M'+a+' 40 Q'+mid+' '+(40-hgt)+' '+b+' 40" fill="none" stroke="#C2415B" stroke-width="2"/>';p+=d;});
    if(pv!=null&&pv!==st.at){var pa=X(st.at),pb=X(pv);g+='<path d="M'+pa+' 40 Q'+((pa+pb)/2)+' 10 '+pb+' 40" fill="none" stroke="#C2415B" stroke-width="2" stroke-dasharray="4 3"/>';}
    g+='<circle class="lj-hop" cx="'+X(pv!=null?pv:st.at)+'" cy="53" r="9" fill="#C2415B" stroke="#fff" stroke-width="2"/>';
    /* the magnifier: the tenth the hopper is in, cut into ten hundredths */
    var t0=Math.floor(st.at/10)*10;if(st.at===T&&st.at%10===0)t0=st.at-10;M0=t0;
    function MX(h){return MX0+(h-t0)/10*(MX1-MX0);}
    g+='<line x1="'+X(t0)+'" y1="66" x2="'+MX0+'" y2="120" stroke="#9aa5b8" stroke-dasharray="3 3"/><line x1="'+X(t0+10)+'" y1="66" x2="'+MX1+'" y2="120" stroke="#9aa5b8" stroke-dasharray="3 3"/>';
    g+='<rect x="'+MX0+'" y="120" width="'+(MX1-MX0)+'" height="30" fill="#FFF8E6" stroke="'+NAVY+'" stroke-width="2"/>';
    for(var q=0;q<=10;q++){var mx=MX(t0+q);g+='<line x1="'+mx+'" y1="120" x2="'+mx+'" y2="'+(q%10===0?160:136)+'" stroke="'+NAVY+'" stroke-width="'+(q%5===0?2:1)+'"/>';}
    g+='<text x="'+((MX0+MX1)/2)+'" y="178" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="12" fill="#5E6C8C">up close: one tenth of a meter, cut into ten hundredths</text>';
    [[F,'#6B3FA0'],[T,RED]].forEach(function(f){if(f[0]>=t0&&f[0]<=t0+10)g+='<line x1="'+MX(f[0])+'" y1="114" x2="'+MX(f[0])+'" y2="156" stroke="'+f[1]+'" stroke-width="3"/>';});
    var hm=pv!=null?pv:st.at;if(hm>=t0&&hm<=t0+10)g+='<circle class="lj-hop" cx="'+MX(hm)+'" cy="135" r="9" fill="#C2415B" stroke="#fff" stroke-width="2"/>';
    g+='<rect class="lj-zone" x="'+MX0+'" y="110" width="'+(MX1-MX0)+'" height="56" fill="transparent"/>';
    svg.innerHTML=g;svg.setAttribute('aria-label','A tape from '+lo+' to '+hi+' '+unit+'. '+NMS.from+'\'s mark and '+NMS.to+'\'s mark. The hopper has made '+st.hops.length+' hops.');
    countEl.innerHTML='Hops so far: <b>'+st.hops.length+'</b>'+(st.at===T?' · <b>landed on '+esc(NMS.to)+'\'s mark ✓</b>':'');
    var tally={1:0,10:0,100:0};st.hops.forEach(function(d){tally[d]++;});
    logEl.innerHTML=st.hops.map(function(d){return '<span class="lj-chip">+'+fmt(d)+'</span>';}).join('');}
  function fmt(d){return (d/100).toFixed(2).replace(/0+$/,'').replace(/\.$/,'');}
  function hop(d){if(st.done)return;if(st.at===T){say('You landed on '+NMS.to+'\'s mark. Now add up your hops.','hint');return;}
    if(d<=0){say('Hop forward, toward '+NMS.to+'\'s mark.','hint');snd.no&&snd.no();draw();return;}
    if(st.at+d>T){say('That hop goes past '+NMS.to+'\'s mark. Take a smaller hop.','hint');snd.no&&snd.no();draw();return;}
    st.hops.push(d);st.at+=d;snd.click&&snd.click();save();say('');draw();ask();}
  /* dragging the hopper: the big tape snaps to tenths, the up-close tenth snaps to hundredths */
  var pv=null,M0=0,dragging=null;
  function spot(e){var pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;var q=pt.matrixTransform(svg.getScreenCTM().inverse());
    if(q.y>=108){var h=M0+Math.round((q.x-MX0)/(MX1-MX0)*10);return Math.max(M0,Math.min(M0+10,h));}
    var raw=lo*100+(q.x-X0)/(X1-X0)*span;return Math.max(lo*100,Math.min(hi*100,Math.round(raw/10)*10));}
  var MX0=170,MX1=470;
  svg.addEventListener('pointerdown',function(e){if(st.done||st.at===T)return;if(!(e.target.classList&&e.target.classList.contains('lj-hop')))return;
    e.preventDefault();dragging=e.pointerId;svg.classList.add('dragging');try{svg.setPointerCapture(e.pointerId);}catch(_){}});
  svg.addEventListener('pointermove',function(e){if(dragging!==e.pointerId)return;e.preventDefault();var h=spot(e);if(h!==pv){pv=h;draw();}});
  function end(e){if(dragging!==e.pointerId)return;dragging=null;svg.classList.remove('dragging');var h=pv;pv=null;
    if(h==null||h===st.at){draw();return;}hop(h-st.at);}
  svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',function(e){dragging=null;pv=null;draw();});
  svg.setAttribute('tabindex','0');
  svg.addEventListener('keydown',function(e){var d={ArrowRight:1,ArrowUp:10,PageUp:100}[e.key];if(!d)return;e.preventDefault();hop(d);});
  root._tape={pt:function(h,up){var x=up?MX0+(h-M0)/10*(MX1-MX0):X(h),y=up?135:53,m=svg.getScreenCTM();return {x:m.a*x+m.c*y+m.e,y:m.b*x+m.d*y+m.f};},hopper:function(){var c=$$('.lj-hop',svg);return c;}};
  $('.lj-undo',root).onclick=function(){if(st.done||!st.hops.length)return;st.at-=st.hops.pop();save();asks.innerHTML='';built=false;say('');draw();};
  $('.lj-redo',root).onclick=function(){st={at:F,hops:[],done:false,ans:{}};save();asks.innerHTML='';built=false;say('');draw();};
  var built=false;
  function ask(){if(built||st.at!==T)return;built=true;asks.innerHTML='';
    askRow(asks,st,save,'diff',cfg.q||'Add up your hops. How far apart are the marks?',cfg.answer,unit,function(){st.done=true;save();snd.done&&snd.done();say('Yes! '+cfg.answer+' '+unit+'.','good');cfg.onDone&&cfg.onDone(root);},
      cfg.hint||'Add the hops: the hundredths, the tenths and the whole meters.',cfg.mistakes,say);}
  draw();ask();if(st.done)cfg.onDone&&cfg.onDone(root);
  return {state:st};
}

var baseStrip=K.tenthsStrip, baseLine=K.tenthsLine;
K.tenthsStrip=function(root,cfg){return (cfg&&cfg.mode==='pour')?pitcher(root,cfg):baseStrip(root,cfg);};
K.tenthsLine=function(root,cfg){return (cfg&&cfg.mode==='hop')?tape(root,cfg):baseLine(root,cfg);};
K.placeTray=placeTray;K.columnForm=columnForm;
/* a short list of typed questions that save and restore (Unit 13 lessons): list = [{q, a, u, m:[{v,text}], hint, money (two digits after the point)}] */
K.asks=function(host,key,list,onAll){style();var st=ls(key,null)||{ans:{}};if(st.ans==null)st.ans={};
  var el=document.createElement('div');el.className='u13-asks';host.appendChild(el);var msg=document.createElement('div');msg.className='ok-msg';msg.setAttribute('aria-live','polite');
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.textContent=t||'';}
  function save(){lsSet(key,st);}
  var rows=list.map(function(q,i){return askRow(el,st,save,'b'+i,q.q,q.a,q.u||'',function(){all();},q.hint,q.m,say,q.money,q.exact);});
  host.appendChild(msg);
  var fired=false;function all(){if(!fired&&rows.every(function(r){return r.ok();})){fired=true;st.done=true;save();onAll&&onAll();}}
  all();return el;};
/* a tray and a column form that move together: a trade on the tray opens the carry box, a break strikes the digit */
K.trayColumn=function(trayEl,colEl,trayCfg,colCfg){
  var cf=columnForm(colEl,Object.assign({link:true},colCfg));
  var tr=placeTray(trayEl,Object.assign({},trayCfg,{onEvent:function(type,p,st){
    if(type==='trade')cf.trade(p);else if(type==='break')cf.brk(p);else if(type==='reset')cf.reset();
    trayCfg.onEvent&&trayCfg.onEvent(type,p,st);}}));
  /* after a reload, replay what the tray already did */
  return {tray:tr,col:cf};
};
K._u13={dnd:dnd,askRow:askRow,askLog:OAOKit_askLog,H:H,dec:dec,sameNum:sameNum,norm:norm,style:style,esc:esc};
})(OAOKit);

/* ═══════════ UNIT 14 · multiplying and dividing decimals ═══════════
   Same pieces as Units 12–13 (whole rod, sky-blue tenth, small hundredth square), all moved by hand.
   None of them writes the answer: they show what can be seen and counted, and the student types every number.
     · OAOKit.groupTray            — the Group Builder (14.01–14.03): build one plate, drag it onto every empty plate to
                                     copy it, drag the plates onto the mat, trade ten of a kind by dragging them left
     · OAOKit.columnForm op:'×'    — vertical multiplication: the decimal on top, the whole number below, carry boxes
     · OAOKit.groupColumn          — a Group Builder and a × column that move together (a trade opens the carry box) */
(function(K){
'use strict';
var U=K._u13, snd=K._snd, ls=K._ls, lsSet=K._lsSet, dnd=U.dnd, askRow=U.askRow, H=U.H, norm=U.norm;
function $(s,r){return (r||document).querySelector(s);} function $$(s,r){return [].slice.call((r||document).querySelectorAll(s));}
var BLUE='#1A6B8E', SKY='#55C8E8', NAVY='#0E2A4A', EDGE='#9fb9c8';
function style(){U.style();
  if(document.getElementById('u14-style'))return;var e=document.createElement('style');e.id='u14-style';
  e.textContent=
   '.gb-plates{display:flex;flex-wrap:wrap;gap:10px;margin:8px 0}'
  +'.gb-plate{width:150px;min-height:92px;border:3px solid #c9b48a;border-radius:20px;background:radial-gradient(circle at 50% 40%,#fffdf6,#f1e6cc);padding:6px 8px;box-sizing:border-box}'
  +'.gb-plate.empty{border-style:dashed;background:#FAFAF6}'
  +'.gb-plate.gone{opacity:.5;border-style:dotted}'
  +'.gb-plate h6{margin:0 0 4px;font:900 12px Nunito,sans-serif;color:'+NAVY+';display:flex;justify-content:space-between;align-items:center;gap:4px}'
  +'.gb-grip{background:#FFF3C4;border:2px solid #F2B705;border-radius:999px;padding:0 7px;font:800 11px Nunito,sans-serif;color:#6b5210;white-space:nowrap}'
  +'.gb-in{display:flex;flex-wrap:wrap;gap:3px;align-items:flex-end;min-height:48px}'
  +'.gb-w{display:inline-flex;border:1px solid '+NAVY+';border-radius:2px;overflow:hidden}.gb-w i{display:block;width:3px;height:26px;background:'+BLUE+';border-right:1px solid rgba(255,255,255,.35)}.gb-w i:last-child{border-right:0}'
  +'.gb-t{display:inline-block;width:12px;height:26px;background:'+SKY+';border:1px solid '+EDGE+';border-radius:1px}'
  +'.gb-h{display:inline-block;width:12px;height:12px;background:'+SKY+';border:1px solid '+EDGE+';border-radius:1px}'
  +'.gb-matwrap{border:2px dashed #9fb7cf;background:#F3F7FB;border-radius:12px;padding:6px 8px;margin:8px 0}'
  +'.gb-matwrap h6{margin:0 0 4px;font:900 13px Nunito,sans-serif;color:'+NAVY+'}'
  +'.gb-matwrap .pt-mat{margin:4px 0}'
  /* the × column */
  +'.cf-x .cf-d.b{color:#B5541F}'
  ;document.head.appendChild(e);}
function z(o){o=o||{};return {w:o.w||0,t:o.t||0,h:o.h||0};}
function split(x){var h=H(x);return {w:Math.floor(h/100),t:Math.floor(h%100/10),h:h%10};}

/* ───────── the Group Builder ─────────
   cfg = { key, groups:3, each:'0.3' (the amount on one plate), unit:'kg', hundredths:false, plate:'plate' (its word),
           names:['wholes','tenths','hundredths'], one:['whole','tenth','hundredth'], todo,
           q:'Mia needs', answer:'1.5', mistakes:[{v,text}], asks:[{q,a,u,m,hint}] (instead of q/answer),
           onEvent(type, place, st) ('trade' 't'|'h' · 'reset'), onDone }
   1. Drag pieces from the supply onto plate 1.  2. Drag plate 1 onto each empty plate: it is copied.
   3. Drag every plate onto the mat: its pieces go into the columns.  4. Ten of a kind? Drag them onto the column to the
   left to trade.  5. Read the mat and type the product. The plates never say how much they hold as a decimal. */
function groupTray(root,cfg){
  style();
  var key=cfg.key, n=cfg.groups, E=split(cfg.each), unit=cfg.unit||'', PW=cfg.plate||'plate';
  var hasH=cfg.hundredths!=null?!!cfg.hundredths:E.h>0;
  var P=hasH?['w','t','h']:['w','t'], IDX={w:0,t:1,h:2};
  var NM=cfg.names||['wholes','tenths','hundredths'], ONE=cfg.one||['whole','tenth','hundredth'];
  function fresh(){var pl=[];for(var i=0;i<n;i++)pl.push(i?null:z());var on=[];for(var j=0;j<n;j++)on.push(false);
    return {pl:pl,on:on,m:z(),ready:false,done:false,ans:{},ev:[]};}
  var st=ls(key,null);if(!st||!st.pl||st.pl.length!==n)st=fresh();if(st.ans==null)st.ans={};if(st.ev==null)st.ev=[];
  root.classList.add('ok-tool');
  var Cap=PW.charAt(0).toUpperCase()+PW.slice(1), PL=cfg.plates||(/(ch|sh|s|x)$/.test(PW)?PW+'es':PW+'s'), CapPL=PL.charAt(0).toUpperCase()+PL.slice(1);
  root.innerHTML='<p class="ok-do" aria-live="polite">'+(cfg.todo||'')+'</p>'
    +'<div class="pt-side"><div class="pt-sup" data-drop="sup"><h6>🧺 The supply: drag the pieces you need onto '+PW+' 1</h6><div class="pt-pile"></div></div></div>'
    +'<div class="gb-plates"></div>'
    +'<div class="gb-matwrap" data-drop="mat"><h6>The mat: drag each full '+PW+' here</h6><div class="pt-mat'+(hasH?' pt-h3':'')+'" style="grid-template-columns:'+(hasH?'0.8fr 1fr 1fr':'1fr 1.6fr')+'"></div></div>'
    +'<p class="u13-hand">✋ Build '+PW+' 1. Drag '+PW+' 1 onto each empty '+PW+' to copy it. Then drag every '+PW+' onto the mat. Ten of a kind? Drag them onto the column to the left to trade.</p>'
    +'<div class="u13-count" aria-live="polite"></div><div class="u13-asks"></div>'
    +'<div class="ok-msg" aria-live="polite"></div>'
    +'<div class="ok-row"><button class="ok-btn ok-reset gb-redo" type="button">↺ Start over</button></div>';
  var plates=$('.gb-plates',root),mat=$('.pt-mat',root),countEl=$('.u13-count',root),asksEl=$('.u13-asks',root),msg=$('.ok-msg',root),sup=$('.pt-sup .pt-pile',root);
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.textContent=t||'';}
  function save(){lsSet(key,st);}
  function no(t){say(t,'hint');snd.no&&snd.no();}
  function mini(p,attrs){attrs=attrs||'';if(p==='w'){var s='';for(var i=0;i<10;i++)s+='<i></i>';return '<span class="gb-w"'+attrs+'>'+s+'</span>';}
    return '<span class="'+(p==='t'?'gb-t':'gb-h')+'"'+attrs+'></span>';}
  function big(p,attrs){attrs=attrs||'';if(p==='w'){var s='';for(var i=0;i<10;i++)s+='<span></span>';return '<span class="pt-whole"'+attrs+'>'+s+'</span>';}
    return '<span class="'+(p==='t'?'pt-tenth':'pt-hund')+'"'+attrs+'></span>';}
  function filled(){return st.pl.every(function(x){return !!x;});}
  function anyCopy(){return st.pl.slice(1).some(function(x){return !!x;});}
  function same(a,b){return a.w===b.w&&a.t===b.t&&a.h===b.h;}
  function nameN(p,k){return k+' '+(k===1?ONE[IDX[p]]:NM[IDX[p]]);}
  function says(o){var l=P.filter(function(p){return o[p];}).map(function(p){return nameN(p,o[p]);});return !l.length?'nothing':l.length===1?l[0]:l.slice(0,-1).join(', ')+' and '+l[l.length-1];}
  function draw(){
    var h='';P.forEach(function(p){h+='<span class="pt-bin">'+big(p,' data-drag="sup" data-p="'+p+'" tabindex="0" role="button" aria-label="one '+ONE[IDX[p]]+': drag it onto '+PW+' 1"')+NM[IDX[p]]+'</span>';});
    sup.innerHTML=h;
    plates.innerHTML=st.pl.map(function(x,i){
      var gone=st.on[i],cls='gb-plate'+(x?'':' empty')+(gone?' gone':''),inner='';
      if(x&&!gone)P.forEach(function(p){for(var k=0;k<x[p];k++)inner+=mini(p,i===0&&!anyCopy()?' data-drag="pp" data-p="'+p+'" tabindex="0" role="button" aria-label="one '+ONE[IDX[p]]+' on '+PW+' 1: drag it back to take it off"':'');});
      var grip=x&&!gone&&(x.w||x.t||x.h)?'<span class="gb-grip" data-drag="plate" data-i="'+i+'" tabindex="0" role="button" aria-label="'+Cap+' '+(i+1)+': drag it '+(filled()?'onto the mat':'onto an empty '+PW+' to copy it')+'">✋ drag</span>':'';
      return '<div class="'+cls+'" data-drop="plate" data-i="'+i+'"><h6><span>'+Cap+' '+(i+1)+'</span>'+grip+'</h6><div class="gb-in">'
        +(gone?'<span style="color:#8a94a8;font-weight:700;font-size:12px">on the mat ✓</span>':(inner||'<span style="color:#8a94a8;font-weight:700;font-size:12px">'+(i?'empty':'drag pieces here')+'</span>'))+'</div></div>';}).join('');
    mat.innerHTML=P.map(function(p){var k=st.m[p],i=IDX[p],head='<div class="pt-head">'+NM[i]+'</div>';
      if(p==='w'){var ws='';for(var q=0;q<k;q++)ws+=big('w',' data-p="w"');return '<div class="pt-col" data-drop="col" data-p="w">'+head+'<div class="pt-well">'+(ws||'<span style="color:#8a94a8;font-weight:700;font-size:13px">none</span>')+'</div></div>';}
      var rows=Math.max(1,Math.ceil(k/10)),s='';
      for(var r=0;r<rows;r++){s+='<div class="pt-slots'+(p==='h'?' pt-hslots':'')+'">';
        for(var c=0;c<10;c++){var kk=r*10+c;s+=kk<k?'<span class="pt-slot on" data-drag="mat" data-p="'+p+'" tabindex="0" role="button" aria-label="one '+ONE[i]+' on the mat"></span>':'<span class="pt-slot"></span>';}s+='</div>';}
      var ten=k>=10;
      return '<div class="pt-col'+(ten?' pt-ten':'')+'" data-drop="col" data-p="'+p+'">'+head+s+(ten?'<div class="pt-tennote">Ten '+NM[i]+'! Drag them onto the '+NM[i-1]+' column to trade.</div>':'')+'</div>';}).join('');
    var nf=st.pl.filter(function(x){return !!x;}).length,non=st.on.filter(Boolean).length;
    countEl.innerHTML=Cap+' 1: <b>'+says(st.pl[0]||z())+'</b> · '+CapPL+' filled: <b>'+nf+'</b> of '+n+' · On the mat: <b>'+non+'</b> of '+n
      +(non?' · '+P.map(function(p){return '<b>'+st.m[p]+'</b> '+(st.m[p]===1?ONE[IDX[p]]:NM[IDX[p]]);}).join(' · '):'');}
  function ghost(el){var d=el.dataset.drag,p=el.dataset.p;
    if(d==='plate'){var g=el.closest('.gb-plate').cloneNode(true);$$('[data-drag]',g).forEach(function(x){x.removeAttribute('data-drag');});g.style.width='150px';return g;}
    if(d==='mat'&&p!=='w'&&st.m[p]>=10){var r=el.closest('.pt-slots').cloneNode(true);$$('[data-drag]',r).forEach(function(x){x.removeAttribute('data-drag');});return r;}
    var c=document.createElement('div');c.innerHTML=d==='pp'?mini(p):big(p);return c.firstChild;}
  function add(p){if(st.ready)return no('This one is finished. Now write the amount.');
    if(anyCopy())return no(Cap+' 1 has been copied already. Press Start over to change it.');
    if(st.pl[0][p]>=9)return no('Ten '+NM[IDX[p]]+' would make one bigger piece. One '+PW+' needs fewer than ten of each kind here.');
    st.pl[0][p]++;snd.click&&snd.click();save();say('');draw();}
  function takeOff(p){if(anyCopy())return no(Cap+' 1 has been copied already. Press Start over to change it.');
    if(st.pl[0][p]>0){st.pl[0][p]--;snd.click&&snd.click();save();say('');draw();}}
  function copyTo(i,j){var a=st.pl[i];if(!a||!(a.w||a.t||a.h))return no('Put pieces on '+PW+' 1 first.');
    if(st.pl[j])return no('That '+PW+' is full already. Drag it onto an empty '+PW+'.');
    if(!same(st.pl[0],E))return no(Cap+' 1 has '+says(st.pl[0])+'. One '+PW+' needs '+cfg.each+' '+unit+'. How many '+(E.h?'hundredths':'tenths')+' is that? Fix '+PW+' 1 first.');
    st.pl[j]=z(a);snd.merge&&snd.merge();save();say(filled()?'Every '+PW+' is the same. Now drag each one onto the mat.':'Copied. '+(n-st.pl.filter(Boolean).length)+' more to fill.','good');draw();}
  function toMat(i){if(!filled())return no('Fill every '+PW+' first: drag '+PW+' 1 onto each empty '+PW+'.');
    if(st.on[i])return;var x=st.pl[i];P.forEach(function(p){st.m[p]+=x[p];});st.on[i]=true;snd.click&&snd.click();save();say('');draw();check();}
  function trade(p){var i=IDX[p];if(st.ready)return;
    if(p==='w')return no('There is no bigger column on this mat.');
    if(st.m[p]<10)return no('You need 10 '+NM[i]+' to make 1 '+ONE[i-1]+'. You have '+st.m[p]+'.');
    st.m[p]-=10;st.m[P[i-1]]++;st.ev.push(['trade',p]);snd.merge&&snd.merge();save();
    say('10 '+NM[i]+' → 1 '+ONE[i-1]+'. Same amount, fewer pieces.','good');draw();cfg.onEvent&&cfg.onEvent('trade',p,st);check();}
  function drop(el,t){if(!t)return;var d=el.dataset.drag,kind=t.dataset.drop;
    if(d==='sup'){if(kind==='plate'&&+t.dataset.i===0)return add(el.dataset.p);
      if(kind==='plate')return no('Build '+PW+' 1 first. Then drag '+PW+' 1 onto this '+PW+' to copy it.');
      if(kind==='mat'||kind==='col')return no('Pieces go onto '+PW+' 1 first.');return;}
    if(d==='pp'){if(kind==='sup')return takeOff(el.dataset.p);return;}
    if(d==='plate'){var i=+el.dataset.i;if(kind==='plate'){var j=+t.dataset.i;if(j===i)return;return copyTo(i,j);}
      if(kind==='mat'||kind==='col')return toMat(i);return;}
    if(d==='mat'){var p=el.dataset.p;if(kind!=='col')return;var q=t.dataset.p;if(q===p)return;
      if(IDX[q]===IDX[p]-1)return trade(p);
      return no(IDX[q]>IDX[p]?'Today the pieces trade up: ten of a kind make one of the column to the left.':'Trade into the column right next to it.');}}
  function key(el){var d=el.dataset.drag;
    if(d==='sup')return add(el.dataset.p);
    if(d==='pp')return takeOff(el.dataset.p);
    if(d==='plate'){var i=+el.dataset.i;if(!filled()){var j=st.pl.indexOf(null);return copyTo(i,j);}return toMat(i);}
    if(d==='mat')return trade(el.dataset.p);}
  dnd(root,{drop:drop,ghost:ghost,key:key});
  var rows=[];
  function check(){if(st.ready)return;
    if(!st.on.every(Boolean))return;
    if(!P.every(function(p){return p==='w'||st.m[p]<10;}))return say('Ten of a kind can be traded for one bigger piece. Trade before you read the mat.','hint');
    st.ready=true;save();say(cfg.readySay||'Every '+PW+' is on the mat. Now read the mat and write how much in all.','good');showAsks();}
  function showAsks(){if(rows.length)return;
    var list=cfg.asks||[{q:cfg.q||'In all:',a:cfg.answer,u:unit,m:cfg.mistakes,hint:cfg.hint}];
    if(!list.length){if(!st.done){st.done=true;save();cfg.onDone&&cfg.onDone(root);}return;}   /* asks:[] = the linked × column takes the answer */
    rows=list.map(function(q,i){return askRow(asksEl,st,save,'a'+i,q.q,q.a,q.u!=null?q.u:unit,function(){all();},q.hint,q.m,say);});all();}
  function all(){if(!st.done&&rows.length&&rows.every(function(r){return r.ok();})){st.done=true;save();snd.done&&snd.done();cfg.onDone&&cfg.onDone(root);}}
  $('.gb-redo',root).onclick=function(){st=fresh();save();asksEl.innerHTML='';rows=[];say('');draw();cfg.onEvent&&cfg.onEvent('reset',null,st);};
  draw();if(st.ready)showAsks();
  if(st.done)setTimeout(function(){cfg.onDone&&cfg.onDone(root);},0);
  var api={state:st,el:root};root._gb=api;return api;
}

/* ───────── the × column ─────────
   cfg = { key, a:'2.6', b:3, unit, link:true (a carry box opens when the Group Builder trades) | false (always open),
           okSay, mistakes:[{v,text}], onDone, todo }
   The decimal sits on top, the whole number below in the last place. The point is fixed. Above each column there is a box
   for the number carried into it. The student types every carry and every digit of the product. */
function mulForm(root,cfg){
  style();
  var key=cfg.key,b=+cfg.b,unit=cfg.unit||'';
  function decs(x){var s=String(x),i=s.indexOf('.');return i<0?0:s.length-i-1;}
  var places=cfg.places||decs(cfg.a),A=Math.round(H(cfg.a)/(places===1?10:1)),R=A*b;
  var ndig=Math.max(String(A).length,String(R).length,places+1),onesIdx=ndig-places-1;
  function digits(x){var s=String(x);while(s.length<ndig)s='0'+s;return s.split('').map(Number);}
  var da=digits(A),dr=digits(R),wa=String(cfg.a).split('.')[0].length;
  var carry=[],c=0;for(var i=0;i<ndig;i++)carry[i]=0;
  for(var j=ndig-1;j>=0;j--){var pr=da[j]*b+c;c=Math.floor(pr/10);if(j>0)carry[j-1]=c;}
  function hname(i){var d=i-onesIdx;return d===0?'ones':d===1?'tenths':d===2?'hundredths':d===-1?'tens':'hundreds';}
  var st=ls(key,null)||{open:{},v:{},done:false};if(st.open==null)st.open={};if(st.v==null)st.v={};
  root.classList.add('ok-tool');
  var tmpl='24px '+da.map(function(_,i){return '50px'+(i===onesIdx?' 12px':'');}).join(' ');
  function cell(inner,cls){return '<div class="'+(cls||'')+'">'+inner+'</div>';}
  var h='<div class="cf cf-x"><div class="cf-grid" style="grid-template-columns:'+tmpl+'">';
  h+=cell('');for(var i2=0;i2<ndig;i2++){h+=cell('<span class="cf-h">'+hname(i2)+'</span>');if(i2===onesIdx)h+=cell('');}
  h+=cell('');for(var i3=0;i3<ndig;i3++){h+='<div class="cf-tops" data-i="'+i3+'"></div>';if(i3===onesIdx)h+=cell('');}
  h+=cell('');for(var i4=0;i4<ndig;i4++){var show=i4>=onesIdx||(onesIdx-i4)<wa;h+=cell(show?'<span class="cf-d" data-r="a" data-i="'+i4+'">'+da[i4]+'</span>':'<span class="cf-d"></span>');if(i4===onesIdx)h+=cell('<span class="cf-pt">.</span>');}
  h+=cell('<span class="cf-op">×</span>');for(var i5=0;i5<ndig;i5++){h+=cell(i5===ndig-1?'<span class="cf-d b">'+b+'</span>':'<span class="cf-d"></span>');if(i5===onesIdx)h+=cell('');}
  h+='<div class="cf-line"></div>';
  h+=cell('');for(var i6=0;i6<ndig;i6++){var lead=i6<onesIdx&&dr.slice(0,i6+1).every(function(x){return x===0;});
    h+=cell('<input data-ans="'+i6+'" inputmode="numeric" maxlength="1" aria-label="product, '+hname(i6)+' digit"'+(lead?' data-opt="1"':'')+'>');if(i6===onesIdx)h+=cell('<span class="cf-pt">.</span>');}
  h+='</div></div><div class="cf-row"><button type="button" class="ok-btn cf-check">Check</button></div><div class="ok-msg" aria-live="polite"></div>';
  root.innerHTML=(cfg.todo?'<p class="ok-do">'+cfg.todo+'</p>':'')+h;
  var msg=$('.ok-msg',root);
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.textContent=t||'';}
  function save(){lsSet(key,st);}
  function paint(){$$('.cf-tops',root).forEach(function(el){var i=+el.dataset.i,html='';
      if(i<ndig-1&&(cfg.link?st.open['c'+i]:true))html='<input class="small" data-top="c'+i+'" inputmode="numeric" maxlength="1" aria-label="the number carried into the '+hname(i)+'">';
      if(el._html!==html){el.innerHTML=html;el._html=html;
        $$('input',el).forEach(function(inp){var id=inp.dataset.top;if(st.v[id]!=null)inp.value=st.v[id];inp.oninput=function(){st.v[id]=inp.value;inp.classList.remove('bad','ok');save();};});}});}
  $$('input[data-ans]',root).forEach(function(inp){var id='n'+inp.dataset.ans;if(st.v[id]!=null)inp.value=st.v[id];inp.oninput=function(){st.v[id]=inp.value;inp.classList.remove('bad','ok');save();};});
  paint();
  var api={trade:function(p){var into=p==='t'?onesIdx:onesIdx+1;st.open['c'+into]=true;save();paint();},
    reset:function(){st={open:{},v:{},done:false};save();$$('input',root).forEach(function(x){x.value='';x.classList.remove('ok','bad');});paint();say('');},
    done:function(){return st.done;}};
  function check(){var bad=[],first='';
    for(var i=0;i<ndig-1;i++){var box=$('input[data-top="c'+i+'"]',root),want=carry[i];
      if(want){if(!box){bad.push(null);first=first||'The '+hname(i+1)+' made ten or more. Trade on the mat, then write the number you carried above the '+hname(i)+'.';}
        else if(norm(box.value)!==String(want)){bad.push(box);first=first||'How many did you carry into the '+hname(i)+'? Count the trades from the '+hname(i+1)+'.';}else box.classList.add('ok');}
      else if(box&&box.value&&norm(box.value)!=='0'){bad.push(box);first=first||'Nothing carries into the '+hname(i)+'. Leave that box empty.';}}
    var ok=true,wrong=[];
    for(var k=0;k<ndig;k++){var ib=$('input[data-ans="'+k+'"]',root),v=norm(ib.value);
      if(ib.dataset.opt&&(v===''||v==='0')){ib.classList.add('ok');continue;}
      if(v!==String(dr[k])){ok=false;wrong.push(k);ib.classList.add('bad');}else ib.classList.add('ok');}
    if(!ok&&!first){var typed=$$('input[data-ans]',root).map(function(x){return norm(x.value)||'0';}).join('');
      var asN=parseInt(typed,10)/(places===1?10:100);var m=(cfg.mistakes||[]).filter(function(x){return Math.abs(H(x.v)-Math.round(asN*100))===0;})[0];
      first=m?m.text:'Look again at the '+hname(wrong[0])+'. Multiply that digit by '+b+', and add any number you carried into it.';}
    bad.forEach(function(x){if(x)x.classList.add('bad');});
    if(bad.length||!ok){say(first,'hint');snd.no&&snd.no();return;}
    st.done=true;save();say('✓ '+(cfg.okSay||'That is it.'),'good');snd.done&&snd.done();cfg.onDone&&cfg.onDone(root);}
  $('.cf-check',root).onclick=check;
  if(st.done){$$('input',root).forEach(function(x){x.classList.add('ok');});say('✓ '+(cfg.okSay||'That is it.'),'good');setTimeout(function(){cfg.onDone&&cfg.onDone(root);},0);}
  root._cf=api;return api;
}

var baseCol=K.columnForm;
K.columnForm=function(root,cfg){return cfg&&cfg.op==='×'?mulForm(root,cfg):baseCol(root,cfg);};
K.groupTray=groupTray;K._u14style=style;
/* a Group Builder and a × column that move together: a trade on the mat opens the carry box above the next column */
K.groupColumn=function(trayEl,colEl,trayCfg,colCfg){
  var cf=mulForm(colEl,Object.assign({link:true},colCfg));
  var gb=groupTray(trayEl,Object.assign({},trayCfg,{onEvent:function(type,p,st){
    if(type==='trade')cf.trade(p);else if(type==='reset')cf.reset();trayCfg.onEvent&&trayCfg.onEvent(type,p,st);}}));
  (gb.state.ev||[]).forEach(function(e){if(e[0]==='trade')cf.trade(e[1]);});
  return {tray:gb,col:cf};
};
})(OAOKit);

/* ═══════════ UNIT 14 · sharing (division) ═══════════
     · OAOKit.shareTray — the Share Mat (14.04–14.07): the amount sits on the mat in the Unit 12–13 pieces. Drag a piece
       onto one bag to give that bag one, or onto the "every bag" strip to deal one round (one to each bag). A piece that
       can't go round is dragged onto the column to its right to break it into ten smaller pieces. Pieces in a bag can be
       dragged back to the mat. Ready when the mat is empty and every bag holds the same; then the student types how much
       is in one bag. The mat never writes the decimal. */
(function(K){
'use strict';
var U=K._u13, snd=K._snd, ls=K._ls, lsSet=K._lsSet, dnd=U.dnd, askRow=U.askRow, H=U.H;
function $(s,r){return (r||document).querySelector(s);} function $$(s,r){return [].slice.call((r||document).querySelectorAll(s));}
function style(){U.style();K._u14style&&K._u14style();
  if(document.getElementById('u14s-style'))return;var e=document.createElement('style');e.id='u14s-style';
  e.textContent=
   '.sh-bags{border:2px dashed #9fb7cf;background:#F3F7FB;border-radius:12px;padding:6px 8px;margin:8px 0}'
  +'.sh-every{font:900 13px Nunito,sans-serif;color:#0E2A4A;border:2px dashed #F2B705;background:#FFFBEF;border-radius:10px;padding:6px 8px;margin-bottom:6px}'
  +'.sh-row{display:flex;flex-wrap:wrap;gap:10px}'
  +'.sh-bag{width:138px;min-height:96px;border:3px solid #b89a6a;border-radius:10px 10px 26px 26px;background:linear-gradient(#fbf3df,#efe0bf);padding:6px 8px;box-sizing:border-box}'
  +'.sh-bag h6{margin:0 0 4px;font:900 12px Nunito,sans-serif;color:#0E2A4A}'
  +'.sh-in{display:flex;flex-wrap:wrap;gap:3px;align-items:flex-end;min-height:48px}'
  ;document.head.appendChild(e);}
function z(o){o=o||{};return {w:o.w||0,t:o.t||0,h:o.h||0};}
function split(x){var h=H(x);return {w:Math.floor(h/100),t:Math.floor(h%100/10),h:h%10};}

function shareTray(root,cfg){
  style();
  var key=cfg.key, n=cfg.groups, A=split(cfg.amount), unit=cfg.unit||'', BW=cfg.bag||'bag';
  var BP=cfg.bags||(/(ch|sh|s|x)$/.test(BW)?BW+'es':BW+'s'), Cap=BW.charAt(0).toUpperCase()+BW.slice(1);
  var hasH=cfg.hundredths!=null?!!cfg.hundredths:A.h>0;
  var P=hasH?['w','t','h']:['w','t'], IDX={w:0,t:1,h:2};
  var NM=cfg.names||['wholes','tenths','hundredths'], ONE=cfg.one||['whole','tenth','hundredth'];
  function fresh(){var b=[];for(var i=0;i<n;i++)b.push(z());return {m:z(A),b:b,ready:false,done:false,ans:{},ev:[]};}
  var st=ls(key,null);if(!st||!st.b||st.b.length!==n)st=fresh();if(st.ans==null)st.ans={};if(st.ev==null)st.ev=[];
  root.classList.add('ok-tool');
  root.innerHTML='<p class="ok-do" aria-live="polite">'+(cfg.todo||'')+'</p>'
    +'<div class="gb-matwrap" data-drop="mat"><h6>The mat: what you start with</h6><div class="pt-mat'+(hasH?' pt-h3':'')+'" style="grid-template-columns:'+(hasH?'0.8fr 1fr 1fr':'1fr 1.6fr')+'"></div></div>'
    +'<div class="sh-bags"><div class="sh-every" data-drop="round">🤲 Drop a piece here to give one to every '+BW+'</div><div class="sh-row"></div></div>'
    +'<p class="u13-hand">✋ Drag a piece onto a '+BW+' to give it one, or onto the yellow strip to give one to every '+BW+'. '
    +'Not enough to go round? Drag a piece onto the column to its right to break it into 10 smaller pieces. Drag a piece out of a '+BW+' to put it back.</p>'
    +'<div class="u13-count" aria-live="polite"></div><div class="u13-asks"></div>'
    +'<div class="ok-msg" aria-live="polite"></div>'
    +'<div class="ok-row"><button class="ok-btn ok-reset sh-redo" type="button">↺ Start over</button></div>';
  var mat=$('.pt-mat',root),row=$('.sh-row',root),countEl=$('.u13-count',root),asksEl=$('.u13-asks',root),msg=$('.ok-msg',root);
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.textContent=t||'';}
  function save(){lsSet(key,st);}
  function no(t){say(t,'hint');snd.no&&snd.no();}
  function mini(p,attrs){attrs=attrs||'';if(p==='w'){var s='';for(var i=0;i<10;i++)s+='<i></i>';return '<span class="gb-w"'+attrs+'>'+s+'</span>';}
    return '<span class="'+(p==='t'?'gb-t':'gb-h')+'"'+attrs+'></span>';}
  function big(p,attrs){attrs=attrs||'';if(p==='w'){var s='';for(var i=0;i<10;i++)s+='<span></span>';return '<span class="pt-whole"'+attrs+'>'+s+'</span>';}
    return '<span class="'+(p==='t'?'pt-tenth':'pt-hund')+'"'+attrs+'></span>';}
  function nameN(p,k){return k+' '+(k===1?ONE[IDX[p]]:NM[IDX[p]]);}
  function says(o){var l=P.filter(function(p){return o[p];}).map(function(p){return nameN(p,o[p]);});return !l.length?'nothing':l.length===1?l[0]:l.slice(0,-1).join(', ')+' and '+l[l.length-1];}
  function empty(){return P.every(function(p){return !st.m[p];});}
  function same(a,b){return a.w===b.w&&a.t===b.t&&a.h===b.h;}
  function equal(){return st.b.every(function(x){return same(x,st.b[0]);});}
  function draw(){
    mat.innerHTML=P.map(function(p){var k=st.m[p],i=IDX[p],head='<div class="pt-head">'+NM[i]+'</div>',drag=' data-drag="mat" data-p="'+p+'" tabindex="0" role="button" aria-label="one '+ONE[i]+' on the mat"';
      if(p==='w'){var ws='';for(var q=0;q<k;q++)ws+=big('w',drag);return '<div class="pt-col" data-drop="col" data-p="w">'+head+'<div class="pt-well">'+(ws||'<span style="color:#8a94a8;font-weight:700;font-size:13px">none</span>')+'</div></div>';}
      var rows=Math.max(1,Math.ceil(k/10)),s='';
      for(var r=0;r<rows;r++){s+='<div class="pt-slots'+(p==='h'?' pt-hslots':'')+'">';
        for(var c=0;c<10;c++){var kk=r*10+c;s+=kk<k?'<span class="pt-slot on"'+drag+'></span>':'<span class="pt-slot"></span>';}s+='</div>';}
      return '<div class="pt-col" data-drop="col" data-p="'+p+'">'+head+s+'</div>';}).join('');
    row.innerHTML=st.b.map(function(x,i){var inner='';P.forEach(function(p){for(var k=0;k<x[p];k++)inner+=mini(p,' data-drag="bag" data-i="'+i+'" data-p="'+p+'" tabindex="0" role="button" aria-label="one '+ONE[IDX[p]]+' in '+BW+' '+(i+1)+': drag it back to the mat"');});
      return '<div class="sh-bag" data-drop="bag" data-i="'+i+'"><h6>'+Cap+' '+(i+1)+'</h6><div class="sh-in">'+(inner||'<span style="color:#8a94a8;font-weight:700;font-size:12px">empty</span>')+'</div></div>';}).join('');
    countEl.innerHTML='On the mat: '+P.map(function(p){return '<b>'+st.m[p]+'</b> '+(st.m[p]===1?ONE[IDX[p]]:NM[IDX[p]]);}).join(' · ')
      +' · '+Cap+' 1: <b>'+says(st.b[0])+'</b>'+(equal()?' · every '+BW+' the same ✓':'');}
  function ghost(el){var c=document.createElement('div');c.innerHTML=el.dataset.drag==='bag'?mini(el.dataset.p):big(el.dataset.p);return c.firstChild;}
  function give(p,i){if(st.ready)return no('This one is finished. Now write the amount.');
    if(st.m[p]<1)return;st.m[p]--;st.b[i][p]++;st.ev.push(['give',p]);snd.click&&snd.click();save();say('');draw();check();}
  function round(p){if(st.ready)return no('This one is finished. Now write the amount.');
    var i=IDX[p];
    if(st.m[p]<n){var smaller=i<P.length-1;
      return no('Only '+nameN(p,st.m[p])+' on the mat: not enough to give one to each of the '+n+' '+BP+'.'+(smaller?' Break '+(st.m[p]===1?'it':'them')+' into '+NM[i+1]+': drag one onto the '+NM[i+1]+' column.':''));}
    st.m[p]-=n;st.b.forEach(function(x){x[p]++;});st.ev.push(['round',p]);snd.click&&snd.click();save();say('');draw();cfg.onEvent&&cfg.onEvent('round',p,st);check();}
  function brk(p){if(st.ready)return;var i=IDX[p];
    if(i>=P.length-1)return no('There is no smaller column on this mat.');
    if(st.m[p]<1)return;
    st.m[p]--;st.m[P[i+1]]+=10;st.ev.push(['break',p]);snd.split&&snd.split();save();
    say('1 '+ONE[i]+' → 10 '+NM[i+1]+'. Same amount, smaller pieces.','good');draw();cfg.onEvent&&cfg.onEvent('break',p,st);}
  function back(i,p){if(st.ready)return;if(st.b[i][p]<1)return;st.b[i][p]--;st.m[p]++;snd.click&&snd.click();save();say('');draw();}
  function drop(el,t){if(!t)return;var d=el.dataset.drag,p=el.dataset.p,kind=t.dataset.drop;
    if(d==='mat'){if(kind==='bag')return give(p,+t.dataset.i);if(kind==='round')return round(p);
      if(kind==='col'){var q=t.dataset.p;if(q===p)return;if(IDX[q]===IDX[p]+1)return brk(p);
        return no(IDX[q]<IDX[p]?'Today you share: break pieces into smaller ones. You don\'t need to trade them up.':'Break into the column right next to it.');}return;}
    if(d==='bag'){if(kind==='col'||kind==='mat')return back(+el.dataset.i,p);if(kind==='bag'&&+t.dataset.i!==+el.dataset.i){if(st.ready)return;st.b[+el.dataset.i][p]--;st.b[+t.dataset.i][p]++;snd.click&&snd.click();save();draw();check();}}}
  function key(el){var d=el.dataset.drag,p=el.dataset.p;
    if(d==='bag')return back(+el.dataset.i,p);
    if(st.m[p]>=n)return round(p);if(IDX[p]<P.length-1)return brk(p);return round(p);}
  dnd(root,{drop:drop,ghost:ghost,key:key});
  var rows=[];
  function check(){if(st.ready||!empty())return;
    if(!equal())return say('The mat is empty, but the '+BP+' are not equal. Drag pieces back to the mat and share them again.','hint');
    st.ready=true;save();say(cfg.readySay||'Every '+BW+' holds the same. Now write how much is in one '+BW+'.','good');cfg.onEvent&&cfg.onEvent('ready',null,st);showAsks();}
  function showAsks(){if(rows.length)return;
    var list=cfg.asks||[{q:cfg.q||'In one '+BW+':',a:cfg.answer,u:unit,m:cfg.mistakes,hint:cfg.hint}];
    if(!list.length){if(!st.done){st.done=true;save();cfg.onDone&&cfg.onDone(root);}return;}
    rows=list.map(function(q,i){return askRow(asksEl,st,save,'a'+i,q.q,q.a,q.u!=null?q.u:unit,function(){all();},q.hint,q.m,say,q.money,q.exact);});all();}
  function all(){if(!st.done&&rows.length&&rows.every(function(r){return r.ok();})){st.done=true;save();snd.done&&snd.done();cfg.onDone&&cfg.onDone(root);}}
  $('.sh-redo',root).onclick=function(){st=fresh();save();asksEl.innerHTML='';rows=[];say('');draw();cfg.onEvent&&cfg.onEvent('reset',null,st);};
  draw();if(st.ready)showAsks();
  if(st.done)setTimeout(function(){cfg.onDone&&cfg.onDone(root);},0);
  var api={state:st,el:root};root._sh=api;return api;
}
K.shareTray=shareTray;
})(OAOKit);

/* ═══════════ UNIT 14 · long division ═══════════
     · OAOKit.longDiv — the long division form (14.05–14.07), written the way the Share Mat shares: the greatest place
       first. cfg = { key, a:'4.2' (the amount), b:3 (the number of groups), pad:0 (14.07: dashed 0 boxes the student
       fills to keep sharing), unit, okSay, mistakes:[{v,text}], onDone }
       For every place: a quotient digit above it, the amount used (number of groups × that digit) under it, what is left,
       and the next digit brought down. Bringing a digit down is done by hand: drag it from the top row down next to what
       is left. Every box is typed by the student; nothing is filled in.
     · OAOKit.shareDiv — a Share Mat and a long division form together (the mat first, then the same steps written down). */
(function(K){
'use strict';
var U=K._u13, snd=K._snd, ls=K._ls, lsSet=K._lsSet, dnd=U.dnd, norm=U.norm;
function $(s,r){return (r||document).querySelector(s);} function $$(s,r){return [].slice.call((r||document).querySelectorAll(s));}
var NAVY='#0E2A4A';
function style(){U.style();K._u14style&&K._u14style();
  if(document.getElementById('u14d-style'))return;var e=document.createElement('style');e.id='u14d-style';
  e.textContent=
   '.ld{display:inline-block;background:#fff;border:2px solid '+NAVY+';border-radius:12px;padding:10px 14px;margin:8px 0}'
  +'.ld-grid{display:grid;gap:3px 0;align-items:center;justify-items:center}'
  +'.ld .cf-d{width:34px}.ld .ld-dv{font:900 24px Nunito,sans-serif;color:#B5541F;padding-right:4px;justify-self:end}'
  +'.ld-br{border-left:3px solid '+NAVY+';border-top:3px solid '+NAVY+';border-top-left-radius:10px}'
  +'.ld-top{border-top:3px solid '+NAVY+'}.ld-top,.ld-br{justify-self:stretch;text-align:center;padding-top:2px}'
  +'.ld-line{border-top:2px solid '+NAVY+'}'
  +'.ld input{width:30px;height:32px;padding:0;border:2px solid #Bfe6f4;border-radius:7px;font:900 18px Nunito,sans-serif;text-align:center;color:'+NAVY+'}'
  +'.ld input.q{border-color:#9fd3a8;background:#F2FBF4}.ld input.pad{border-style:dashed}'
  +'.ld input.ok{border-color:#1E8C5A;background:#E3F8ED}.ld input.bad{border-color:#b23;background:#FDECEC}'
  +'.ld-minus{font:900 18px Nunito,sans-serif;color:'+NAVY+'}'
  +'.ld-bd{width:30px;height:32px;border:2px dashed #F2B705;border-radius:7px;background:#FFFBEF;display:flex;align-items:center;justify-content:center;font:900 18px Nunito,sans-serif;color:'+NAVY+'}'
  +'.ld-bd.full{border-style:solid;border-color:#9fb9c8;background:#fff}'
  +'.ld .cf-d[data-drag]{cursor:grab;border-radius:6px}.ld .cf-d[data-drag]:hover{background:#FFF3C4}'
  ;document.head.appendChild(e);}

function longDiv(root,cfg){
  style();
  var key=cfg.key,b=+cfg.b,pad=cfg.pad||0,unit=cfg.unit||'';
  var A=String(cfg.a),whole=A.split('.')[0],frac=(A.split('.')[1]||'');
  var D=(whole+frac).split('').map(Number);for(var z0=0;z0<pad;z0++)D.push(0);
  var n=D.length,o=whole.length-1,nshow=whole.length+frac.length;   /* o = the ones column */
  /* the steps a careful student writes */
  var q=[],prod=[],diff=[],part=[],r=0;
  for(var j=0;j<n;j++){part[j]=r*10+D[j];q[j]=Math.floor(part[j]/b);prod[j]=q[j]*b;diff[j]=part[j]-prod[j];r=diff[j];}
  var st=ls(key,null)||{v:{},bd:{},done:false};if(st.v==null)st.v={};if(st.bd==null)st.bd={};
  root.classList.add('ok-tool');
  /* grid: col 1 = the number of groups, then one column per digit, with the point column after the ones */
  function C(j){return 2+j+(j>o?1:0);}     /* grid column of digit j */
  var PT=2+o+1;
  var cells=[],row=1;
  function put(r,c,html,cls,span){cells.push('<div class="'+(cls||'')+'" style="grid-row:'+r+';grid-column:'+c+(span?' / span '+span:'')+'">'+html+'</div>');}
  /* row 1: the quotient */
  for(var j1=0;j1<n;j1++)put(1,C(j1),'<input class="q" data-k="q'+j1+'" inputmode="numeric" maxlength="1" aria-label="the answer, '+place(j1)+' digit">');
  put(1,PT,'<span class="cf-pt">.</span>');
  /* row 2: the number of groups, the bracket, the amount */
  put(2,1,'<span class="ld-dv">'+b+'</span>');
  for(var j2=0;j2<n;j2++){var isPad=j2>=nshow;
    put(2,C(j2),isPad?'<input class="pad" data-k="z'+j2+'" data-j="'+j2+'" data-drag="dig" inputmode="numeric" maxlength="1" aria-label="a 0 written after the amount: type 0, then drag it down">'
      :'<span class="cf-d" data-j="'+j2+'"'+(j2>0?' data-drag="dig" tabindex="0" role="button" aria-label="the '+place(j2)+' digit: drag it down to bring it down"':'')+'>'+D[j2]+'</span>',j2===0?'ld-br':'ld-top');}
  put(2,PT,'<span class="cf-pt">.</span>','ld-top');
  /* the steps: for step j, a used row and a left row, right-aligned at column j */
  row=3;
  for(var j3=0;j3<n;j3++){
    var w=String(part[j3]).length,first=j3-w+1;
    put(row,C(first)-1,'<span class="ld-minus">−</span>');
    for(var c=first;c<=j3;c++)put(row,C(c),'<input data-k="p'+j3+'_'+c+'" inputmode="numeric" maxlength="1" aria-label="step '+(j3+1)+': the amount used, '+place(c)+' digit">');
    row++;
    for(var c2=first;c2<=j3;c2++)put(row,C(c2),'<input data-k="d'+j3+'_'+c2+'" inputmode="numeric" maxlength="1" aria-label="step '+(j3+1)+': what is left, '+place(c2)+' digit">','ld-line');
    if(j3<n-1)put(row,C(j3+1),'<span class="ld-bd" data-drop="bd" data-j="'+(j3+1)+'"></span>');
    row++;}
  root.innerHTML=(cfg.todo?'<p class="ok-do">'+cfg.todo+'</p>':'')
    +'<div class="ld"><div class="ld-grid" style="grid-template-columns:30px '+D.map(function(_,i){return '34px'+(i===o?' 12px':'');}).join(' ')+'">'+cells.join('')+'</div></div>'
    +'<p class="u13-hand">✋ Share the greatest place first. Write how many each group gets on top, how much that uses below, and what is left. '
    +'Then drag the next digit down from the top row to bring it down.</p>'
    +'<div class="cf-row"><button type="button" class="ok-btn ld-check">Check</button></div><div class="ok-msg" aria-live="polite"></div>';
  function place(j){var d=j-o;return d===0?'ones':d===1?'tenths':d===2?'hundredths':d===-1?'tens':'hundreds';}
  var msg=$('.ok-msg',root);
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.textContent=t||'';}
  function save(){lsSet(key,st);}
  $$('input[data-k]',root).forEach(function(inp){var k=inp.dataset.k;if(st.v[k]!=null)inp.value=st.v[k];
    inp.oninput=function(){st.v[k]=inp.value;inp.classList.remove('bad','ok');save();};});
  function paintBD(){$$('.ld-bd',root).forEach(function(el){var j=+el.dataset.j;if(st.bd[j]){el.textContent=String(D[j]);el.classList.add('full');}else{el.textContent='';el.classList.remove('full');}});}
  paintBD();
  function bringDown(j){if(st.done)return;
    if(st.bd[j]){say('That digit is already brought down.','hint');return;}
    /* the digits come down in order, each after the step before it */
    for(var k=1;k<j;k++)if(!st.bd[k]){say('Bring down the '+place(k)+' digit first: one place at a time.','hint');snd.no&&snd.no();return;}
    if(j>=nshow&&norm(st.v['z'+j])!=='0'){say('Write the 0 after the amount first, then bring it down.','hint');snd.no&&snd.no();return;}
    st.bd[j]=true;save();paintBD();snd.click&&snd.click();say('');}
  dnd(root,{drop:function(el,t){if(!t)return;var j=+el.dataset.j,to=+t.dataset.j;
      if(to!==j){say('Each digit comes straight down, into its own column.','hint');snd.no&&snd.no();return;}bringDown(j);},
    ghost:function(el){var g=document.createElement('span');g.className='cf-d';g.style.cssText='background:#FFF3C4;border-radius:6px;padding:0 6px';g.textContent=el.tagName==='INPUT'?(el.value||'0'):el.textContent;return g;},
    key:function(el){bringDown(+el.dataset.j);}});
  /* the pad boxes can be dragged down too, once they hold a 0 */
  $$('input.pad',root).forEach(function(inp){var j=+inp.dataset.j;inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();bringDown(j);}});});
  function val(prefix,j){var w=String(part[j]).length,first=j-w+1,s='';for(var c=first;c<=j;c++){var v=norm(st.v[prefix+j+'_'+c]||'');s+=v===''?' ':v;}return s.trim()===''?null:s.replace(/^ +/,'');}
  function check(){var bad=[],first='';
    $$('input',root).forEach(function(x){x.classList.remove('bad','ok');});
    for(var zj=nshow;zj<n;zj++){var zb=$('input[data-k="z'+zj+'"]',root);if(norm(zb.value)!=='0'){bad.push(zb);first=first||'Something is still left. Write a 0 after the amount so you can keep sharing.';}else zb.classList.add('ok');}
    for(var j=0;j<n;j++){
      var qb=$('input[data-k="q'+j+'"]',root);
      if(norm(qb.value)!==String(q[j])){bad.push(qb);first=first||(q[j]===0?'The '+place(j)+' can\'t go round '+b+' groups. Write 0 on top for the '+place(j)+', and carry them on.':'How many '+place(j)+' does each of the '+b+' groups get? Look at the number you are sharing at this step.');}
      else qb.classList.add('ok');
      var w=String(part[j]).length,firstc=j-w+1;
      var pv=val('p',j);if(pv===null||parseInt(pv.replace(/ /g,''),10)!==prod[j]||/ \d/.test(pv)){
        for(var c=firstc;c<=j;c++)bad.push($('input[data-k="p'+j+'_'+c+'"]',root));first=first||('Step '+(j+1)+': the amount used is '+b+' × the digit you wrote on top.');}
      else for(var c1=firstc;c1<=j;c1++)$('input[data-k="p'+j+'_'+c1+'"]',root).classList.add('ok');
      var dv=val('d',j);if(dv===null||parseInt(dv.replace(/ /g,''),10)!==diff[j]||/ \d/.test(dv)){
        for(var c3=firstc;c3<=j;c3++)bad.push($('input[data-k="d'+j+'_'+c3+'"]',root));first=first||('Step '+(j+1)+': what is left is the number you shared minus the amount used.');}
      else for(var c4=firstc;c4<=j;c4++)$('input[data-k="d'+j+'_'+c4+'"]',root).classList.add('ok');
      if(j<n-1&&!st.bd[j+1]){bad.push(null);first=first||'Bring down the next digit: drag it from the top row into the yellow box.';}}
    if(bad.length){bad.forEach(function(x){if(x)x.classList.add('bad');});
      var typed=$$('input.q',root).map(function(x){return norm(x.value)||'0';}).join('');var asN=parseInt(typed,10)/Math.pow(10,n-1-o);
      var m=(cfg.mistakes||[]).filter(function(x){return Math.abs(parseFloat(x.v)-asN)<1e-9;})[0];
      say(m?m.text:first,'hint');snd.no&&snd.no();return;}
    st.done=true;save();say('✓ '+(cfg.okSay||'That is it.'),'good');snd.done&&snd.done();cfg.onDone&&cfg.onDone(root);}
  $('.ld-check',root).onclick=check;
  if(st.done){$$('input',root).forEach(function(x){x.classList.add('ok');});say('✓ '+(cfg.okSay||'That is it.'),'good');setTimeout(function(){cfg.onDone&&cfg.onDone(root);},0);}
  var api={state:st,el:root,steps:{q:q,prod:prod,diff:diff,part:part}};root._ld=api;return api;
}
K.longDiv=longDiv;
/* a Share Mat and a long division form together: share on the mat, then write the same steps (the form waits for the mat) */
K.shareDiv=function(trayEl,divEl,trayCfg,divCfg){
  var ld=longDiv(divEl,divCfg);var shade=function(on){divEl.style.opacity=on?'':'0.45';divEl.style.pointerEvents=on?'':'none';};
  var tr=K.shareTray(trayEl,Object.assign({asks:[]},trayCfg,{readySay:trayCfg.readySay||'Every group holds the same. Now write the same steps as long division below.',
    onEvent:function(type,p,st){if(type==='ready')shade(true);if(type==='reset')shade(false);trayCfg.onEvent&&trayCfg.onEvent(type,p,st);}}));
  shade(!!(tr.state.ready));
  return {tray:tr,div:ld};
};
})(OAOKit);

/* ═══════════ UNIT 15 · angles ═══════════
     · OAOKit.angleBoard — one board for the whole unit, moved by hand (Porter, 1 Dec 2026: no button remotes).
       cfg = { key, mode, todo, rounds:[…], asks:[{q,a,u,m,hint}], onDone }
       mode 'turn'    (15.01) drag the orange ray around the vertex; drag the paper corner onto the vertex to compare.
                      round = { goal:'acute'|'right'|'obtuse'|'straight', task, corner:true (the corner must be laid on first) }
       mode 'stack'   (15.01) two angles; drag one by its vertex onto the other's vertex to stack them, then say which
                      opens wider. cfg.pair = [{name, deg, len}, {name, deg, len}], cfg.answer = 0 | 1 | 'same'
       mode 'measure' (15.02) drag the protractor onto the angle (center on the vertex) and turn it by its knob until the
                      flat edge lies along a ray; it snaps when close. Then type the reading.
                      round = { d1, d2 (ray directions, degrees, 0 = right, 90 = up), task, names:['A','B','C'] }
       The board never writes the measure: the student reads the protractor and types every number. */
(function(K){
'use strict';
var U=K._u13, snd=K._snd, ls=K._ls, lsSet=K._lsSet, askRow=U.askRow;
var NS='http://www.w3.org/2000/svg', NAVY='#0E2A4A', ORANGE='#E0703A', DARK='#2b2118', RED='#9e4552';
function $(s,r){return (r||document).querySelector(s);}
function style(){U.style();
  if(document.getElementById('u15-style'))return;var e=document.createElement('style');e.id='u15-style';
  e.textContent=
   '.ab-wrap{background:#FBF8F1;border:2px solid #E5DCC8;border-radius:14px;padding:6px;margin:8px 0;touch-action:none}'
  +'.ab-svg{width:100%;max-width:640px;display:block;margin:0 auto;user-select:none;-webkit-user-select:none}'
  +'.ab-svg [data-grab]{cursor:grab}.ab-svg [data-grab]:focus{outline:none}.ab-svg [data-grab]:focus-visible .ab-ring{stroke:#F2B705;stroke-width:4}'
  +'.ab-svg text{font-family:Nunito,sans-serif;font-weight:900}'
  +'.ab-choices{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.ab-choices .ok-btn{margin:0}'
  +'.ab-round{font:900 14px Nunito,sans-serif;color:#0E2A4A;margin:4px 0}';
  document.head.appendChild(e);}
function el(tag,at,par){var n=document.createElementNS(NS,tag);for(var k in at)n.setAttribute(k,at[k]);if(par)par.appendChild(n);return n;}
function rad(d){return d*Math.PI/180;}
function pt(cx,cy,d,r){return [cx+r*Math.cos(rad(d)),cy-r*Math.sin(rad(d))];}
function norm360(d){d=d%360;return d<0?d+360:d;}
function ddiff(a,b){var d=Math.abs(norm360(a)-norm360(b));return d>180?360-d:d;}
function ray(par,cx,cy,d,len,col,w){var p=pt(cx,cy,d,len);return el('line',{x1:cx,y1:cy,x2:p[0],y2:p[1],stroke:col,'stroke-width':w||5,'stroke-linecap':'round'},par);}
/* the arc from direction a ccw to direction b (b > a), radius r */
function arcPath(cx,cy,a,b,r){var p=pt(cx,cy,a,r),q=pt(cx,cy,b,r),big=(b-a)>180?1:0;return 'M'+p[0]+' '+p[1]+' A'+r+' '+r+' 0 '+big+' 0 '+q[0]+' '+q[1];}
function wedge(par,cx,cy,a,b,r,fill){if(b-a<0.5)return null;var p=pt(cx,cy,a,r),q=pt(cx,cy,b,r),big=(b-a)>180?1:0;
  return el('path',{d:'M'+cx+' '+cy+' L'+p[0]+' '+p[1]+' A'+r+' '+r+' 0 '+big+' 0 '+q[0]+' '+q[1]+' Z',fill:fill||'rgba(224,112,58,.18)'},par);}
function svgPoint(svg,e){var p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;var m=svg.getScreenCTM();return m?p.matrixTransform(m.inverse()):{x:0,y:0};}
function kindOf(a){a=Math.round(a);if(a>=178)return 'straight';if(Math.abs(a-90)<=2)return 'right';if(a<90)return a<=2?'none':'acute';return 'obtuse';}
var KNAME={acute:'an acute angle',right:'a right angle',obtuse:'an obtuse angle',straight:'a straight angle',none:'no angle yet'};

/* the protractor: a half circle with marks for every degree and two rows of numbers. The inner row starts at 0 on the
   right end of the flat edge, the outer row at 0 on the left end. Drawn in its own frame, then moved and turned. */
function protractor(par,R){
  var g=el('g',{'data-grab':'pro',tabindex:'0',role:'button','aria-label':'the protractor: drag it, and turn it by its round knob'},par);
  el('path',{d:'M'+(-R)+' 0 A'+R+' '+R+' 0 0 1 '+R+' 0 Z',fill:'rgba(230,242,250,.82)',stroke:'#3A6B9A','stroke-width':2,'class':'ab-ring'},g);
  for(var k=0;k<=180;k++){var len=k%10===0?12:k%5===0?8:4,a=pt(0,0,k,R),b=pt(0,0,k,R-len);
    el('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:'#3A6B9A','stroke-width':k%10===0?1.4:0.8},g);
    if(k%10===0){var o=pt(0,0,k,R-21),i=pt(0,0,k,R-39);
      el('text',{x:o[0],y:o[1]+4,'text-anchor':'middle','font-size':10,fill:'#0E2A4A'},g).textContent=180-k;
      el('text',{x:i[0],y:i[1]+4,'text-anchor':'middle','font-size':10,fill:'#B5541F'},g).textContent=k;}}
  el('line',{x1:-R,y1:0,x2:R,y2:0,stroke:'#3A6B9A','stroke-width':2},g);
  el('line',{x1:0,y1:0,x2:0,y2:-10,stroke:'#0E2A4A','stroke-width':2},g);
  el('circle',{cx:0,cy:0,r:3.5,fill:'none',stroke:'#C2415B','stroke-width':2},g);
  var knob=el('g',{'data-grab':'knob',tabindex:'0',role:'button','aria-label':'the protractor\'s knob: drag it to turn the protractor'},g);
  el('circle',{cx:R+14,cy:0,r:11,fill:'#F2B705',stroke:'#0E2A4A','stroke-width':2,'class':'ab-ring'},knob);
  el('path',{d:'M'+(R+9)+' -3 L'+(R+14)+' -8 L'+(R+19)+' -3 M'+(R+9)+' 3 L'+(R+14)+' 8 L'+(R+19)+' 3',fill:'none',stroke:'#0E2A4A','stroke-width':1.6},knob);
  return {g:g,knob:knob,place:function(x,y,rot){g.setAttribute('transform','translate('+x+' '+y+') rotate('+(-rot)+')');}};
}

function angleBoard(root,cfg){
  style();
  var key=cfg.key, mode=cfg.mode||'turn', RS=cfg.rounds||[];
  var st=ls(key,null)||{r:0,done:false,ans:{},did:[]};if(st.ans==null)st.ans={};if(st.did==null)st.did=[];
  root.classList.add('ok-tool');
  root.innerHTML='<p class="ok-do" aria-live="polite">'+(cfg.todo||'')+'</p><div class="ab-round"></div><div class="u13-todo"></div>'
    +'<div class="ab-wrap"></div><p class="u13-hand"></p><div class="ab-choices"></div><div class="u13-asks"></div>'
    +'<div class="ok-msg" aria-live="polite"></div><div class="ok-row"><button class="ok-btn ok-reset ab-redo" type="button">↺ Start this one over</button></div>';
  var wrap=$('.ab-wrap',root),todo=$('.u13-todo',root),roundEl=$('.ab-round',root),hand=$('.u13-hand',root),choices=$('.ab-choices',root),asksEl=$('.u13-asks',root),msg=$('.ok-msg',root);
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.innerHTML=t||'';}
  function no(t){say(t,'hint');snd.no&&snd.no();}
  function save(){lsSet(key,st);}
  var W=460,Hh=cfg.height||280,svg,live={};
  function cur(){return RS[Math.min(st.r,RS.length-1)]||{};}
  function finishAll(){if(st.done)return;var list=cfg.asks||[];
    if(!list.length){st.done=true;save();snd.done&&snd.done();cfg.onDone&&cfg.onDone(root);return;}
    var rows=list.map(function(q,i){return askRow(asksEl,st,save,'z'+i,q.q,q.a,q.u||'',function(){if(!st.done&&rows.every(function(r){return r.ok();})){st.done=true;save();snd.done&&snd.done();cfg.onDone&&cfg.onDone(root);}},q.hint,q.m,say);});}
  function nextRound(){st.did[st.r]=true;st.r++;save();if(st.r>=RS.length){draw();finishAll();return;}setTimeout(draw,mode==='measure'?900:700);}

  /* ── pointer dragging inside the board ── */
  var grab=null;
  function bindDrag(onMove,onUp){
    svg.addEventListener('pointerdown',function(e){var t=e.target.closest&&e.target.closest('[data-grab]');if(!t||!svg.contains(t))return;
      e.preventDefault();grab={what:t.getAttribute('data-grab'),el:t,id:e.pointerId,p0:svgPoint(svg,e)};try{svg.setPointerCapture(e.pointerId);}catch(x){}});
    svg.addEventListener('pointermove',function(e){if(!grab||e.pointerId!==grab.id)return;e.preventDefault();onMove(grab,svgPoint(svg,e));});
    function up(e){if(!grab||e.pointerId!==grab.id)return;var g=grab;grab=null;onUp&&onUp(g,svgPoint(svg,e));}
    svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);}
  function fresh(){wrap.innerHTML='';svg=el('svg',{viewBox:'0 0 '+W+' '+Hh,'class':'ab-svg',role:'img'});wrap.appendChild(svg);choices.innerHTML='';}

  /* ═══ turn: make an angle of a given kind ═══ */
  function drawTurn(){
    fresh();var r=cur(),V=[130,Hh-50],L=r.len||170,base=0;
    if(st.done||st.r>=RS.length){roundEl.textContent='';todo.innerHTML=RS.length>1?'All the angles are made. ✓':'Done. ✓';hand.textContent='';
      var la=st.last||{a:180,len:170};svg.setAttribute('aria-label','The finished angle, with the paper corner on its vertex');
      wedge(svg,V[0],V[1],0,la.a,Math.min(56,la.len*0.7));ray(svg,V[0],V[1],0,la.len,DARK,6);ray(svg,V[0],V[1],la.a,la.len,ORANGE,6);
      if(la.a<180){var dc=el('g',{transform:'translate('+V[0]+' '+V[1]+')'},svg);el('rect',{x:0,y:-74,width:74,height:74,fill:'rgba(255,255,255,.45)',stroke:'#8a94a8','stroke-dasharray':'4 3'},dc);}
      el('circle',{cx:V[0],cy:V[1],r:6,fill:DARK},svg);return;}
    roundEl.textContent='Angle '+(st.r+1)+' of '+RS.length;todo.innerHTML=r.task||'';
    hand.textContent='✋ Drag the orange ray\'s round end to turn it. Drag the paper corner onto the dot at the vertex to compare.';
    svg.setAttribute('aria-label','An angle board: a dark ray points right from a dot, and an orange ray turns around the same dot.');
    var fixed=r.fixed!=null;if(fixed)live.a=r.fixed;
    if(fixed)hand.textContent='✋ Drag the paper corner onto the dot at the vertex. Then choose the name.';
    var a=live.a!=null?live.a:30;live.a=a;
    var fan=el('g',{},svg),corner=el('g',{'data-grab':'corner',tabindex:'0',role:'button','aria-label':'the paper corner: drag it onto the vertex'},svg);
    el('path',{d:'M0 0 L74 0 L74 -8 L8 -8 L8 -74 L0 -74 Z',fill:'#ffffff',stroke:'#8a94a8','stroke-width':1.5,'class':'ab-ring'},corner);
    el('rect',{x:0,y:-74,width:74,height:74,fill:'rgba(255,255,255,.55)',stroke:'#8a94a8','stroke-width':1,'stroke-dasharray':'4 3'},corner);
    el('path',{d:'M0 -10 L10 -10 L10 0',fill:'none',stroke:RED,'stroke-width':2},corner);
    var cap=el('text',{x:37,y:-80,'text-anchor':'middle','font-size':11,fill:'#5a6478'},corner);cap.textContent='paper corner';
    var parked=[W-96,Hh-40];if(!live.cp)live.cp=parked.slice();
    function placeCorner(){corner.setAttribute('transform','translate('+live.cp[0]+' '+live.cp[1]+')');}
    var handle;
    function paint(){fan.innerHTML='';wedge(fan,V[0],V[1],base,base+live.a,56);
      if(live.a>1)el('path',{d:arcPath(V[0],V[1],base,base+live.a,40),fill:'none',stroke:ORANGE,'stroke-width':3},fan);
      ray(fan,V[0],V[1],base,L,DARK,6);ray(fan,V[0],V[1],base+live.a,L,ORANGE,6);
      el('circle',{cx:V[0],cy:V[1],r:6,fill:DARK},fan);
      if(fixed)return;
      var h=pt(V[0],V[1],base+live.a,L);handle=el('g',{'data-grab':'ray',tabindex:'0',role:'button','aria-label':'the end of the orange ray: drag it to turn the ray'},fan);
      el('circle',{cx:h[0],cy:h[1],r:13,fill:'#FFE3D1',stroke:ORANGE,'stroke-width':3,'class':'ab-ring'},handle);}
    paint();placeCorner();
    bindDrag(function(g,p){
      if(g.what==='ray'){var d=Math.atan2(V[1]-p.y,p.x-V[0])*180/Math.PI;if(d<-90)d=180;else if(d<0)d=0;live.a=Math.round(Math.min(180,d));paint();}
      if(g.what==='corner'){live.cp=[p.x,p.y];placeCorner();}},
      function(g,p){if(g.what==='corner'){if(Math.hypot(p.x-V[0],p.y-V[1])<34){live.cp=V.slice();live.on=true;snd.click&&snd.click();say('The paper corner sits on the vertex, one edge along the dark ray. Compare: is the orange ray inside the corner, on its edge, or outside?','good');}
        else{live.on=false;}placeCorner();}});
    svg.addEventListener('keydown',function(e){var t=e.target.closest&&e.target.closest('[data-grab]');if(!t)return;var w=t.getAttribute('data-grab');
      if(w==='ray'&&(e.key==='ArrowLeft'||e.key==='ArrowUp'||e.key==='ArrowRight'||e.key==='ArrowDown')){e.preventDefault();live.a=Math.max(0,Math.min(180,live.a+((e.key==='ArrowLeft'||e.key==='ArrowUp')?1:-1)));paint();svg.querySelector('[data-grab="ray"]').focus();}
      if(w==='corner'&&(e.key==='Enter'||e.key===' ')){e.preventDefault();live.on=!live.on;live.cp=live.on?V.slice():parked.slice();placeCorner();}});
    if(fixed){['acute','right','obtuse','straight'].forEach(function(k){var c=document.createElement('button');c.type='button';c.className='ok-btn';c.textContent=k;choices.appendChild(c);
      c.onclick=function(){if(r.goal!=='straight'&&!live.on)return no('First drag the paper corner onto the vertex, one edge along the dark ray.');
        if(k===r.goal){snd.yes&&snd.yes();say('✅ '+(r.yes||('Yes: '+KNAME[k]+'.')),'good');st.last={a:live.a,len:L};live={};nextRound();return;}
        no((r.no&&r.no[k])||('Look again at the paper corner. Is the orange ray inside it, on its edge, or outside it?'));};});return;}
    var b=document.createElement('button');b.type='button';b.className='ok-btn';b.textContent='✓ This is my angle';choices.appendChild(b);
    b.onclick=function(){var k=kindOf(live.a),want=r.goal;
      if(r.corner!==false&&want!=='straight'&&!live.on)return no('First drag the paper corner onto the vertex. Then you can see if your angle is smaller, the same, or bigger.');
      if(k===want){snd.yes&&snd.yes();say('✅ Yes: '+KNAME[k]+'. '+(r.yes||''),'good');st.last={a:live.a,len:L};live={};nextRound();return;}
      var t={acute:'smaller than the paper corner',right:'exactly the paper corner',obtuse:'bigger than the paper corner, but not a straight line',straight:'one straight line, the rays pointing opposite ways'}[want];
      no('That is '+KNAME[k]+'. This one should be '+t+'. Turn the orange ray and look again.');};
  }

  /* ═══ stack: which of two angles opens wider? ═══ */
  function drawStack(){
    fresh();var P=cfg.pair,L0=[60,Hh-50],L1=[290,Hh-50];
    roundEl.textContent='';todo.innerHTML=cfg.task||'';
    hand.textContent='✋ Drag angle '+P[1].name+' by its vertex dot onto the vertex of angle '+P[0].name+'.';
    svg.setAttribute('aria-label','Two angles side by side, '+P[0].name+' and '+P[1].name+'.');
    function draw1(par,v,a,len,col,name){var g=el('g',{},par);wedge(g,v[0],v[1],0,a.deg,Math.min(46,len*0.6),'rgba(224,112,58,.15)');
      ray(g,v[0],v[1],0,len,DARK,5);ray(g,v[0],v[1],a.deg,len,col,5);el('circle',{cx:v[0],cy:v[1],r:6,fill:DARK},g);
      var lb=pt(v[0],v[1],a.deg,len+14);el('text',{x:lb[0],y:lb[1]+6,'text-anchor':'middle','font-size':18,fill:col},g).textContent=name;return g;}
    draw1(svg,L0,P[0],P[0].len,ORANGE,P[0].name);
    var mv=el('g',{'data-grab':'stack',tabindex:'0',role:'button','aria-label':'angle '+P[1].name+': drag it by its vertex onto the other angle'},svg);
    draw1(mv,[0,0],P[1],P[1].len,'#1A6B8E',P[1].name);el('circle',{cx:0,cy:0,r:14,fill:'rgba(26,107,142,.15)',stroke:'#1A6B8E','stroke-width':2,'class':'ab-ring'},mv);
    var pos=st.stacked?L0.slice():L1.slice();
    function place(){mv.setAttribute('transform','translate('+pos[0]+' '+pos[1]+')');}place();
    bindDrag(function(g,p){if(g.what==='stack'){pos=[p.x,p.y];place();}},
      function(g,p){if(g.what!=='stack')return;if(Math.hypot(p.x-L0[0],p.y-L0[1])<36){pos=L0.slice();st.stacked=true;save();snd.click&&snd.click();say('Stacked: vertex on vertex, the dark rays together. Now look at the openings.','good');showChoices();}place();});
    svg.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.closest('[data-grab="stack"]')){e.preventDefault();pos=L0.slice();st.stacked=true;save();place();showChoices();}});
    function showChoices(){if(choices.childNodes.length||st.done)return;
      [[0,'Angle '+P[0].name+' opens wider'],[1,'Angle '+P[1].name+' opens wider'],['same','They open the same']].forEach(function(c){
        var b=document.createElement('button');b.type='button';b.className='ok-btn';b.textContent=c[1];choices.appendChild(b);
        b.onclick=function(){if(st.done)return;if(String(c[0])===String(cfg.answer)){st.pick=c[0];save();snd.yes&&snd.yes();say('✅ '+(cfg.yes||'Yes.'),'good');finishAll();}
          else no(cfg.noSay||'Look only at the openings near the vertex. Which ray sticks out past the other?');};});}
    if(st.stacked)showChoices();if(st.done)say('✅ '+(cfg.yes||''),'good');
  }

  /* ═══ measure: put the protractor on the angle and read it ═══ */
  function drawMeasure(){
    fresh();var r=cur(),V=cfg.vertex||[200,Hh-70],L=165,Rp=135;
    if(st.done||st.r>=RS.length){roundEl.textContent='';todo.innerHTML=RS.length>1?'All the angles are measured. ✓':'Measured. ✓';hand.textContent='';
      var z=RS[RS.length-1]||{d1:0,d2:90};ray(svg,V[0],V[1],z.d1,L,DARK,5);ray(svg,V[0],V[1],z.d2,L,ORANGE,5);el('circle',{cx:V[0],cy:V[1],r:5,fill:DARK},svg);
      svg.setAttribute('aria-label','The measured angle');return;}
    roundEl.textContent='Angle '+(st.r+1)+' of '+RS.length;todo.innerHTML=r.task||'';
    hand.textContent='✋ Drag the protractor so its center circle sits on the vertex. Drag the yellow knob to turn it until the flat edge lies along one ray. Then read the row that starts at 0 on that ray.';
    var d1=r.d1,d2=r.d2;svg.setAttribute('aria-label','An angle to measure, with a protractor beside it.');
    var lo=Math.min(d1,d2),hi=Math.max(d1,d2);if(hi-lo>180){var t0=lo;lo=hi;hi=t0+360;}
    el('path',{d:arcPath(V[0],V[1],lo,hi,26),fill:'none',stroke:ORANGE,'stroke-width':3},svg);
    ray(svg,V[0],V[1],d1,L,DARK,5);ray(svg,V[0],V[1],d2,L,ORANGE,5);el('circle',{cx:V[0],cy:V[1],r:5,fill:DARK},svg);
    if(r.names){var nm=r.names,q1=pt(V[0],V[1],d1,L+14),q2=pt(V[0],V[1],d2,L+14);
      el('text',{x:q1[0],y:q1[1]+6,'text-anchor':'middle','font-size':16,fill:NAVY},svg).textContent=nm[0];
      el('text',{x:V[0]-6,y:V[1]+22,'text-anchor':'middle','font-size':16,fill:NAVY},svg).textContent=nm[1];
      el('text',{x:q2[0],y:q2[1]+6,'text-anchor':'middle','font-size':16,fill:NAVY},svg).textContent=nm[2];}
    var pro=protractor(svg,Rp),P=live.p||{x:W-130,y:Hh-6,rot:0,snap:false};live.p=P;
    function place(){pro.place(P.x,P.y,P.rot);}place();
    var asked=false,a0=Math.round(hi-lo);
    if(cfg.estimate&&!live.est){[['less','Less than 90°'],['more','More than 90°']].forEach(function(c){var b=document.createElement('button');b.type='button';b.className='ok-btn';b.textContent=c[1];choices.appendChild(b);
      b.onclick=function(){var want=a0<90?'less':'more';if(c[0]!==want)return no(want==='more'?'Compare to a square corner: the orange ray is outside it, so the angle is bigger.':'Compare to a square corner: the orange ray is inside it, so the angle is smaller.');
        live.est=c[0];choices.innerHTML='<span class="ab-round">Estimate: '+c[1].toLowerCase()+' ✓</span>';snd.click&&snd.click();say('Good estimate. Now put the protractor on the angle.','good');if(P.snap)ask();};});}
    else if(live.est)choices.innerHTML='<span class="ab-round">Estimate: '+(live.est==='less'?'less':'more')+' than 90° ✓</span>';
    function trySnap(){var near=Math.hypot(P.x-V[0],P.y-V[1])<16;
      var ok=null;[lo,hi-180].forEach(function(z){if(ddiff(P.rot,z)<9)ok=z;});
      if(near){P.x=V[0];P.y=V[1];}
      if(near&&ok!=null){P.rot=norm360(ok);P.snap=true;place();snd.click&&snd.click();
        say('The protractor is on: center on the vertex, flat edge along a ray. Find the 0 on that ray, and follow that row to the other ray.','good');ask();}
      else{P.snap=false;place();}}
    function ask(){if(asked)return;if(cfg.estimate&&!live.est){say('The protractor is on. First estimate: less or more than 90°?','hint');return;}asked=true;var a=Math.round(hi-lo);
      var ms=(r.m||[]).concat([{v:String(180-a),text:'That is the number on the other row. Which end of the flat edge is your 0 on? Count up from that 0.'}]);
      askRow(asksEl,st,save,'r'+st.r,r.q||'The angle measures',String(a),'°',function(){snd.yes&&snd.yes();asksEl.innerHTML='';live={};nextRound();},r.hint||'Estimate first: smaller or bigger than a square corner? That tells you which row.',ms,say);}
    bindDrag(function(g,p){
      if(g.what==='knob'){P.rot=norm360(Math.round(Math.atan2(P.y-p.y,p.x-P.x)*180/Math.PI));P.snap=false;place();}
      else if(g.what==='pro'){if(!g.off)g.off=[P.x-g.p0.x,P.y-g.p0.y];P.x=p.x+g.off[0];P.y=p.y+g.off[1];P.snap=false;place();}},
      function(g){trySnap();});
    svg.addEventListener('keydown',function(e){var t=e.target.closest&&e.target.closest('[data-grab]');if(!t)return;var w=t.getAttribute('data-grab'),k=e.key,st1=e.shiftKey?10:2;
      if(w==='knob'&&(k==='ArrowLeft'||k==='ArrowRight')){e.preventDefault();P.rot=norm360(P.rot+(k==='ArrowLeft'?1:-1));trySnap();}
      if(w==='pro'&&/^Arrow/.test(k)){e.preventDefault();P.x+=k==='ArrowLeft'?-st1:k==='ArrowRight'?st1:0;P.y+=k==='ArrowUp'?-st1:k==='ArrowDown'?st1:0;trySnap();}});
  }


  /* ═══ draw: start from a number and draw the angle ═══
     round = { d1 (the drawn ray), a (the measure to draw), s:+1 (opens counterclockwise) | -1 (clockwise: the vertex on
     the right when d1 = 180), task, names }. Lay the protractor on (its arc on the side the angle opens), drag the pencil
     dot along the rim to the number, then drag the orange ray's end round to the dot. Check: right, the other row, or not yet. */
  function drawDraw(){
    fresh();var r=cur(),V=cfg.vertex||[200,Hh-60],L=165,Rp=135,sg=r.s||1;
    if(st.done||st.r>=RS.length){roundEl.textContent='';todo.innerHTML=RS.length>1?'All the angles are drawn. ✓':'Drawn. ✓';hand.textContent='';
      var z=RS[RS.length-1]||{d1:0,a:90,s:1};ray(svg,V[0],V[1],z.d1,L,DARK,5);ray(svg,V[0],V[1],z.d1+(z.s||1)*z.a,L,ORANGE,5);
      var lo0=Math.min(z.d1,z.d1+(z.s||1)*z.a);el('path',{d:arcPath(V[0],V[1],lo0,lo0+z.a,28),fill:'none',stroke:ORANGE,'stroke-width':3},svg);
      el('circle',{cx:V[0],cy:V[1],r:5,fill:DARK},svg);svg.setAttribute('aria-label','The drawn angle');return;}
    roundEl.textContent='Angle '+(st.r+1)+' of '+RS.length;todo.innerHTML=r.task||'';
    hand.textContent='✋ 1. Drag the protractor onto the vertex, its flat edge along the dark ray (turn it with the knob). 2. Drag the pencil dot along the edge to your number. 3. Drag the orange ray\'s round end to the dot.';
    svg.setAttribute('aria-label','A dark ray from a vertex dot, a protractor, a pencil dot and an orange ray to draw');
    var want=norm360(r.d1+sg*r.a),other=norm360(r.d1+sg*(180-r.a)),good=norm360(sg>0?r.d1:r.d1-180);
    ray(svg,V[0],V[1],r.d1,L,DARK,5);el('circle',{cx:V[0],cy:V[1],r:5,fill:DARK},svg);
    if(r.names){var q1=pt(V[0],V[1],r.d1,L+14);el('text',{x:q1[0],y:q1[1]+6,'text-anchor':'middle','font-size':16,fill:NAVY},svg).textContent=r.names[0];
      el('text',{x:V[0]-6,y:V[1]+22,'text-anchor':'middle','font-size':16,fill:NAVY},svg).textContent=r.names[1];}
    var drawn=el('g',{},svg),pro=protractor(svg,Rp),P=live.p||{x:W-150,y:Hh-6,rot:0,snap:false};live.p=P;
    var dotG=el('g',{'data-grab':'dot',tabindex:'0',role:'button','aria-label':'the pencil dot: drag it along the protractor\'s edge to your number'},svg);
    el('circle',{cx:0,cy:0,r:9,fill:'rgba(194,65,91,.18)',stroke:'#C2415B','stroke-width':2,'class':'ab-ring'},dotG);el('circle',{cx:0,cy:0,r:3,fill:'#C2415B'},dotG);
    if(live.dot==null)live.dot=null;if(live.ray==null)live.ray=r.d1;
    function place(){pro.place(P.x,P.y,P.rot);
      if(P.snap&&live.dot!=null){var d=pt(V[0],V[1],live.dot,Rp-12);dotG.setAttribute('transform','translate('+d[0]+' '+d[1]+')');dotG.style.display='';}
      else dotG.style.display='none';}
    function paintRay(){drawn.innerHTML='';
      var lo=Math.min(r.d1,live.ray),hi=Math.max(r.d1,live.ray);if(hi-lo>180){var t0=lo;lo=hi;hi=t0+360;}
      if(Math.abs(hi-lo)>1)el('path',{d:arcPath(V[0],V[1],lo,hi,28),fill:'none',stroke:ORANGE,'stroke-width':3},drawn);
      ray(drawn,V[0],V[1],live.ray,L,ORANGE,5);var h=pt(V[0],V[1],live.ray,L);
      var hg=el('g',{'data-grab':'ray',tabindex:'0',role:'button','aria-label':'the end of the orange ray: drag it to the pencil dot'},drawn);
      el('circle',{cx:h[0],cy:h[1],r:13,fill:'#FFE3D1',stroke:ORANGE,'stroke-width':3,'class':'ab-ring'},hg);}
    paintRay();place();
    function trySnap(){var near=Math.hypot(P.x-V[0],P.y-V[1])<16;if(near){P.x=V[0];P.y=V[1];}
      var side=ddiff(P.rot,good)<9,wrong=ddiff(P.rot,norm360(good+180))<9;
      if(near&&side){P.rot=good;if(!P.snap){P.snap=true;if(live.dot==null)live.dot=r.d1;snd.click&&snd.click();
          say('The protractor is on. Find the 0 on the dark ray, count up that row to your number, and drag the pencil dot there.','good');}}
      else{P.snap=false;if(near&&wrong)say('The protractor\'s curve must be on the side where the angle opens. Turn it around with the knob.','hint');}
      place();}
    function dotTo(p){var d=Math.atan2(V[1]-p.y,p.x-V[0])*180/Math.PI,lo=good,dd=norm360(d-lo);if(dd>180)dd=dd>270?0:180;live.dot=norm360(lo+Math.round(dd));place();}
    bindDrag(function(g,p){
      if(g.what==='knob'){P.rot=norm360(Math.round(Math.atan2(P.y-p.y,p.x-P.x)*180/Math.PI));P.snap=false;place();}
      else if(g.what==='pro'){if(!g.off)g.off=[P.x-g.p0.x,P.y-g.p0.y];P.x=p.x+g.off[0];P.y=p.y+g.off[1];P.snap=false;place();}
      else if(g.what==='dot'){dotTo(p);}
      else if(g.what==='ray'){var d=Math.round(Math.atan2(V[1]-p.y,p.x-V[0])*180/Math.PI);live.ray=norm360(d);
        if(live.dot!=null&&ddiff(live.ray,live.dot)<3)live.ray=live.dot;paintRay();}},
      function(g){if(g.what==='pro'||g.what==='knob')trySnap();});
    svg.addEventListener('keydown',function(e){var t=e.target.closest&&e.target.closest('[data-grab]');if(!t)return;var w=t.getAttribute('data-grab'),k=e.key;
      if(w==='dot'&&(k==='ArrowLeft'||k==='ArrowRight')){e.preventDefault();var dd=norm360(live.dot-good)+(k==='ArrowLeft'?1:-1);live.dot=norm360(good+Math.max(0,Math.min(180,dd)));place();}
      if(w==='ray'&&(k==='Enter'||k===' ')&&live.dot!=null){e.preventDefault();live.ray=live.dot;paintRay();}
      if(w==='knob'&&(k==='ArrowLeft'||k==='ArrowRight')){e.preventDefault();P.rot=norm360(P.rot+(k==='ArrowLeft'?1:-1));trySnap();}
      if(w==='pro'&&/^Arrow/.test(k)){e.preventDefault();P.x+=k==='ArrowLeft'?-2:k==='ArrowRight'?2:0;P.y+=k==='ArrowUp'?-2:k==='ArrowDown'?2:0;trySnap();}});
    var b=document.createElement('button');b.type='button';b.className='ok-btn';b.textContent='✓ Check my angle';choices.appendChild(b);
    b.onclick=function(){if(live.dot==null)return no('First lay the protractor on: its center on the vertex, its flat edge along the dark ray.');
      if(ddiff(live.ray,r.d1)<1)return no('Draw the orange ray first: drag its round end to your pencil dot.');
      if(ddiff(live.ray,want)<=1){snd.yes&&snd.yes();say('✅ '+(r.yes||('That is '+r.a+'°.')),'good');live={};nextRound();return;}
      if(ddiff(live.ray,other)<=1)return no(r.no||'That is the angle from the other row: too '+(r.a<90?'wide':'narrow')+'. Count from the 0 on the dark ray.');
      if(ddiff(live.ray,want)>90&&ddiff(live.ray,want)<180&&ddiff(live.ray,norm360(r.d1-sg*r.a))<=1)return no('Right size, wrong side of the dark ray. Draw it on the side where the protractor\'s curve is.');
      no('Not yet. Estimate: should it be smaller or bigger than a square corner? Then count up from the 0 on the dark ray.');};
  }

  /* ═══ split: parts and wholes ═══
     round = { parts:[48, …] (the known parts, in order from the dark ray), whole:125 | 90 | 180 | null, task, q, m:[…],
     eq:'125 − 48 = 77' (shown once solved) }. The known parts are wedge pieces in the tray: drag each one onto the
     vertex and it snaps beside the last. The whole is outlined (a dashed ray and its measure, the square mark for 90,
     a straight line for 180). When every piece is in place the gap (or the whole) shows a ?, and the student types it. */
  function drawSplit(){
    fresh();var r=cur(),V=[230,210],Lr=175,Rw=100;
    var COLS=['#F2C14E','#7FC8A9','#9DB7E8','#E8A39D'];
    if(st.done||st.r>=RS.length){roundEl.textContent='';todo.innerHTML=RS.length>1?'All the missing angles are found. ✓':'Found. ✓';hand.textContent='';
      var z=RS[RS.length-1]||{parts:[],whole:null},acc=0;ray(svg,V[0],V[1],0,Lr,DARK,5);
      function lab(a,b){var q=pt(V[0],V[1],(a+b)/2,Rw*0.66);el('text',{x:q[0],y:q[1]+5,'text-anchor':'middle','font-size':14,fill:NAVY},svg).textContent=Math.round(b-a)+'°';}
      z.parts.forEach(function(v,i){wedge(svg,V[0],V[1],acc,acc+v,Rw,COLS[i%4]);lab(acc,acc+v);acc+=v;});
      var w=z.whole!=null?z.whole:acc;if(z.whole!=null){wedge(svg,V[0],V[1],acc,w,Rw,'rgba(224,112,58,.25)');lab(acc,w);}
      else{el('path',{d:arcPath(V[0],V[1],0,acc,Rw+16),fill:'none',stroke:ORANGE,'stroke-width':3},svg);var q3=pt(V[0],V[1],acc/2,Rw+34);el('text',{x:q3[0],y:q3[1]+6,'text-anchor':'middle','font-size':15,fill:ORANGE},svg).textContent=acc+'°';}
      ray(svg,V[0],V[1],w,Lr,ORANGE,5);
      el('circle',{cx:V[0],cy:V[1],r:5,fill:DARK},svg);svg.setAttribute('aria-label','The finished angle and its parts');return;}
    roundEl.textContent=(RS.length>1?'Angle '+(st.r+1)+' of '+RS.length:'');todo.innerHTML=r.task||'';
    hand.textContent='✋ Drag each piece from the tray onto the vertex dot. Each one snaps in beside the last.';
    svg.setAttribute('aria-label','An angle board with wedge pieces in a tray below it');
    var known=r.parts.reduce(function(a,b){return a+b;},0),W0=r.whole;
    // the whole, outlined
    ray(svg,V[0],V[1],0,Lr,DARK,5);
    if(W0===180)ray(svg,V[0],V[1],180,Lr,DARK,5);
    else if(W0!=null){var e2=pt(V[0],V[1],W0,Lr);el('line',{x1:V[0],y1:V[1],x2:e2[0],y2:e2[1],stroke:ORANGE,'stroke-width':4,'stroke-dasharray':'8 6'},svg);}
    if(W0===90){var a1=pt(V[0],V[1],0,18),a2=pt(V[0],V[1],90,18);el('path',{d:'M'+a1[0]+' '+a1[1]+' L'+(a1[0])+' '+(a2[1])+' L'+a2[0]+' '+a2[1],fill:'none',stroke:RED,'stroke-width':2.5},svg);}
    if(W0!=null&&W0!==90&&W0!==180){var wl=pt(V[0],V[1],W0,Lr+16);el('text',{x:wl[0],y:wl[1]+6,'text-anchor':'middle','font-size':15,fill:ORANGE},svg).textContent='whole: '+W0+'°';}
    if(W0===180){el('text',{x:V[0],y:V[1]+24,'text-anchor':'middle','font-size':13,fill:'#5a6478'},svg).textContent='a straight line';}
    var board=el('g',{},svg);el('circle',{cx:V[0],cy:V[1],r:6,fill:DARK},svg);
    var placed=live.placed||[];live.placed=placed;
    var pieces=r.parts.map(function(v,i){var g=el('g',{'data-grab':'piece','data-i':i,tabindex:'0',role:'button','aria-label':'a '+v+' degree piece: drag it onto the vertex'},svg);
      wedge(g,0,0,0,v,Rw,COLS[i%4]).setAttribute('class','ab-ring');
      el('path',{d:'M0 0 L'+Rw+' 0 A'+Rw+' '+Rw+' 0 '+(v>180?1:0)+' 0 '+pt(0,0,v,Rw)[0]+' '+pt(0,0,v,Rw)[1]+' Z',fill:'none',stroke:'#5a4a38','stroke-width':1.5},g);
      var lp=pt(0,0,v/2,Rw*0.66);el('text',{x:lp[0],y:lp[1]+5,'text-anchor':'middle','font-size':14,fill:NAVY},g).textContent=v+'°';return g;});
    function home(i){return [30+i*118,Hh-18];}
    function layout(){var acc=0;placed.forEach(function(i){pieces[i].setAttribute('transform','translate('+V[0]+' '+V[1]+') rotate('+(-acc)+')');acc+=r.parts[i];});
      pieces.forEach(function(g,i){if(placed.indexOf(i)<0){var h=live['h'+i]||home(i);g.setAttribute('transform','translate('+h[0]+' '+h[1]+')');}});
      board.innerHTML='';
      if(placed.length===r.parts.length){var w=W0!=null?W0:known;
        if(W0!=null){if(w-known>0.5){wedge(board,V[0],V[1],known,w,Rw,'rgba(224,112,58,.22)');var q=pt(V[0],V[1],(known+w)/2,Rw*0.62);el('text',{x:q[0],y:q[1]+7,'text-anchor':'middle','font-size':22,fill:ORANGE},board).textContent='?';}}
        else{ray(board,V[0],V[1],known,Lr,ORANGE,5);el('path',{d:arcPath(V[0],V[1],0,known,Rw+16),fill:'none',stroke:ORANGE,'stroke-width':3},board);
          var q2=pt(V[0],V[1],known/2,Rw+34);el('text',{x:q2[0],y:q2[1]+7,'text-anchor':'middle','font-size':20,fill:ORANGE},board).textContent='?';}
        if(known>w+0.5)no('The pieces are bigger than the whole. That can\'t be: a part is never bigger than the whole.');
        ask();}}
    var asked=false;
    function ask(){if(asked)return;asked=true;var want=W0!=null?W0-known:known;
      say(W0!=null?'Every piece is in. The ? is the part that is left: whole minus the parts you know.':'Every piece is in. The ? is the whole: add the parts.','good');
      askRow(asksEl,st,save,'r'+st.r,r.q||(W0!=null?'The missing angle is':'The whole angle is'),String(want),'°',function(){snd.yes&&snd.yes();
        asksEl.innerHTML='';say('✅ '+(r.eq||'')+(r.yes?' '+r.yes:''),'good');live={};nextRound();},r.hint||(W0!=null?'Whole − the parts you know = the missing part.':'Part + part = whole.'),
        (r.m||[]).concat(W0!=null?[{v:String(W0+known),text:'You added. The ? is a part of the whole, so it must be smaller than '+W0+'°: subtract.'}]:[]),say);}
    layout();
    bindDrag(function(g,p){if(g.what!=='piece')return;var i=+g.el.getAttribute('data-i');var k=placed.indexOf(i);if(k>=0)return;
        if(!g.off){var h=live['h'+i]||home(i);g.off=[h[0]-g.p0.x,h[1]-g.p0.y];}live['h'+i]=[p.x+g.off[0],p.y+g.off[1]];layout();},
      function(g,p){if(g.what!=='piece')return;var i=+g.el.getAttribute('data-i');if(placed.indexOf(i)>=0)return;
        var h=live['h'+i]||home(i);if(Math.hypot(h[0]-V[0],h[1]-V[1])<46){placed.push(i);snd.click&&snd.click();say('');}else delete live['h'+i];layout();});
    svg.addEventListener('keydown',function(e){var t=e.target.closest&&e.target.closest('[data-grab="piece"]');if(!t||(e.key!=='Enter'&&e.key!==' '))return;e.preventDefault();
      var i=+t.getAttribute('data-i');if(placed.indexOf(i)<0){placed.push(i);layout();}});
  }

  /* ═══ reflex: past the straight line, all the way round ═══
     Every round has a dark ray (d1 = 0) and an orange ray (d2). Two rays make two angles: the short way round (inside)
     and the long way round (outside, the reflex angle). The student TRACES the angle with the pencil: drag it from the dark
     ray around the vertex, the long way, to the orange ray; the traced turn shades as it goes. Then, by kind:
       kind 'measure' — the full-circle protractor (two rows: inner counts one way round, outer the other) is dragged onto
                        the vertex and turned by its knob until its 0 sits on the dark ray; read and type the reflex angle.
       kind 'inside'  — the inside angle is marked with its measure; type 360 − inside.
       kind 'extend'  — drag the straight edge onto the vertex: the dark ray extends through it into a straight line, and the
                        extra part past the line shows its measure (r.extra); type 180 + the extra part.
     round = { kind, d2, inside (for 'inside'), extra (for 'extend'), task, q, m }. */
  function ringPro(par,R){
    var g=el('g',{'data-grab':'pro',tabindex:'0',role:'button','aria-label':'the full-circle protractor: drag it, and turn it by its knob'},par);
    el('circle',{cx:0,cy:0,r:R,fill:'rgba(230,242,250,.62)',stroke:'#3A6B9A','stroke-width':2,'class':'ab-ring'},g);
    el('circle',{cx:0,cy:0,r:R-46,fill:'none',stroke:'#c9d9e6','stroke-width':1},g);
    for(var k=0;k<360;k+=5){var len=k%30===0?13:k%10===0?9:5,a=pt(0,0,k,R),b=pt(0,0,k,R-len);
      el('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:'#3A6B9A','stroke-width':k%30===0?1.5:0.8},g);
      if(k%30===0){var o=pt(0,0,k,R-22),i=pt(0,0,k,R-38);
        el('text',{x:o[0],y:o[1]+4,'text-anchor':'middle','font-size':10,fill:'#0E2A4A'},g).textContent=(360-k)%360;
        el('text',{x:i[0],y:i[1]+4,'text-anchor':'middle','font-size':10,fill:'#B5541F'},g).textContent=k;}}
    el('line',{x1:0,y1:0,x2:R,y2:0,stroke:'#C2415B','stroke-width':2},g);
    el('circle',{cx:0,cy:0,r:3.5,fill:'none',stroke:'#C2415B','stroke-width':2},g);
    var knob=el('g',{'data-grab':'knob',tabindex:'0',role:'button','aria-label':'the protractor\'s knob: drag it to turn the protractor'},g);
    el('circle',{cx:R+14,cy:0,r:11,fill:'#F2B705',stroke:'#0E2A4A','stroke-width':2,'class':'ab-ring'},knob);
    return {g:g,place:function(x,y,rot){g.setAttribute('transform','translate('+x+' '+y+') rotate('+(-rot)+')');}};
  }
  function drawReflex(){
    fresh();var r=cur(),V=cfg.vertex||[230,190],L=165,Rr=104;
    if(st.done||st.r>=RS.length){roundEl.textContent='';todo.innerHTML=RS.length>1?'All the reflex angles are found. ✓':'Found. ✓';hand.textContent='';
      var z=RS[RS.length-1]||{d2:120},zd=norm360(z.d2);if(zd>180)wedge(svg,V[0],V[1],0,zd,70,'rgba(224,112,58,.28)');else wedge(svg,V[0],V[1],zd,360,70,'rgba(224,112,58,.28)');
      ray(svg,V[0],V[1],0,L,DARK,5);ray(svg,V[0],V[1],z.d2,L,ORANGE,5);el('circle',{cx:V[0],cy:V[1],r:5,fill:DARK},svg);
      svg.setAttribute('aria-label','The traced reflex angle');return;}
    roundEl.textContent=RS.length>1?'Angle '+(st.r+1)+' of '+RS.length:'';todo.innerHTML=r.task||'';
    var d2=norm360(r.d2),ccw=d2,cwv=360-d2,inside=Math.min(ccw,cwv),reflex=360-inside,reflexCCW=ccw>180;
    hand.textContent='✋ Drag the red pencil from the dark ray around the vertex, the long way, to the orange ray.'
      +(r.kind==='measure'?' Then drag the full-circle protractor onto the vertex and turn it until its 0 sits on the dark ray.':r.kind==='extend'?' Then drag the straight edge onto the vertex.':'');
    svg.setAttribute('aria-label','Two rays from one vertex, a pencil to trace an angle'+(r.kind==='measure'?', and a full-circle protractor':r.kind==='extend'?', and a straight edge':''));
    var shade=el('g',{},svg);
    if(r.kind==='inside'){var lo2=reflexCCW?d2:0,hi2=reflexCCW?360:d2;wedge(svg,V[0],V[1],lo2,hi2,46,'rgba(26,107,142,.18)');
      el('path',{d:arcPath(V[0],V[1],lo2,hi2,46),fill:'none',stroke:'#1A6B8E','stroke-width':3},svg);
      var il=pt(V[0],V[1],(lo2+hi2)/2,64);el('text',{x:il[0],y:il[1]+6,'text-anchor':'middle','font-size':16,fill:'#1A6B8E'},svg).textContent=inside+'°';}
    var ext=el('g',{},svg);
    ray(svg,V[0],V[1],0,L,DARK,5);ray(svg,V[0],V[1],d2,L,ORANGE,5);el('circle',{cx:V[0],cy:V[1],r:5,fill:DARK},svg);
    var pro=null,P=null,edge=null;
    if(r.kind==='measure'){pro=ringPro(svg,Rr);P=live.p||{x:W-108,y:Hh-108,rot:30,snap:false};live.p=P;}
    if(r.kind==='extend'){edge=el('g',{'data-grab':'edge',tabindex:'0',role:'button','aria-label':'the straight edge: drag it onto the vertex'},svg);
      el('rect',{x:-150,y:-9,width:300,height:18,rx:3,fill:'#F4E6C3',stroke:'#8a6a2a','stroke-width':2,'class':'ab-ring'},edge);
      for(var tk=-140;tk<=140;tk+=20)el('line',{x1:tk,y1:-9,x2:tk,y2:-2,stroke:'#8a6a2a','stroke-width':1},edge);
      if(!live.ep)live.ep=[W/2,18];}
    var pen=el('g',{'data-grab':'pen',tabindex:'0',role:'button','aria-label':'the pencil: drag it around the vertex to trace the angle'},svg);
    el('circle',{cx:0,cy:0,r:12,fill:'#FBE1E6',stroke:'#C2415B','stroke-width':3,'class':'ab-ring'},pen);el('path',{d:'M-4 4 L4 -4 M-5 6 L-6 6 L-6 5',stroke:'#C2415B','stroke-width':2,fill:'none'},pen);
    if(live.sw==null)live.sw=0;var last=null;
    function paint(){shade.innerHTML='';var a=live.sw;if(Math.abs(a)>1){var lo=a>0?0:a,hi=a>0?a:0;wedge(shade,V[0],V[1],lo,hi,80,'rgba(224,112,58,.30)');
        el('path',{d:arcPath(V[0],V[1],lo,hi,80),fill:'none',stroke:ORANGE,'stroke-width':3},shade);}
      var h=pt(V[0],V[1],live.sw,80);pen.setAttribute('transform','translate('+h[0]+' '+h[1]+')');
      if(pro)pro.place(P.x,P.y,P.rot);
      if(edge){if(live.eon){edge.setAttribute('transform','translate('+V[0]+' '+V[1]+')');ext.innerHTML='';
          var e2=pt(V[0],V[1],180,L);el('line',{x1:V[0],y1:V[1],x2:e2[0],y2:e2[1],stroke:DARK,'stroke-width':3,'stroke-dasharray':'8 6'},ext);
          var lo3=reflexCCW?180:d2,hi3=reflexCCW?d2:180;wedge(ext,V[0],V[1],lo3,hi3,58,'rgba(26,107,142,.2)');
          var xl=pt(V[0],V[1],(lo3+hi3)/2,74);el('text',{x:xl[0],y:xl[1]+6,'text-anchor':'middle','font-size':16,fill:'#1A6B8E'},ext).textContent=r.extra+'°';
          var sl=pt(V[0],V[1],reflexCCW?90:270,40);el('text',{x:sl[0],y:sl[1]+5,'text-anchor':'middle','font-size':13,fill:'#5a6478'},ext).textContent='180°';}
        else{ext.innerHTML='';edge.setAttribute('transform','translate('+live.ep[0]+' '+live.ep[1]+')');}}}
    paint();
    function traced(){var a=Math.abs(live.sw);return Math.abs(a-reflex)<=4&&((live.sw>0)===reflexCCW);}
    function ready(){return traced()&&(r.kind!=='measure'||P.snap)&&(r.kind!=='extend'||live.eon);}
    var asked=false;
    function ask(){if(asked||!ready())return;asked=true;
      say(r.kind==='measure'?'Traced and the protractor is on. Read the row that counts the same way you traced, from the 0 on the dark ray.':r.kind==='extend'?'A straight line is 180°, and the extra part is past it.':'The reflex angle and the inside angle make a full turn together.','good');
      var ms=(r.m||[]).concat([{v:String(inside),text:'That is the inside angle, the short way round. You traced the long way: the reflex angle.'},
        {v:String(180-inside),text:'You took it away from 180. Two rays make a full turn together: 360°.'}]);
      askRow(asksEl,st,save,'r'+st.r,r.q||'The reflex angle measures',String(reflex),'°',function(){snd.yes&&snd.yes();asksEl.innerHTML='';
        say('✅ '+(r.yes||(reflex+'° the long way round, and '+inside+'° the short way: '+reflex+' + '+inside+' = 360.')),'good');live={};nextRound();},
        r.hint||(r.kind==='inside'?'A full turn is 360°: 360 − the inside angle.':r.kind==='extend'?'180° for the straight line, plus the extra part.':'Start at the 0 on the dark ray and follow the row that counts your way round.'),ms,say);}
    function afterTrace(){if(Math.abs(live.sw)<3)return;
      if(Math.abs(Math.abs(live.sw)-inside)<=4)return no('That is the inside angle, the short way round. Trace the long way: past the straight line.');
      if(!traced())return no('Trace all the way from the dark ray to the orange ray, the long way round, then let go.');
      snd.click&&snd.click();say(r.kind==='measure'&&!P.snap?'Traced! Now put the full-circle protractor on the vertex, its 0 on the dark ray.':r.kind==='extend'&&!live.eon?'Traced! Now drag the straight edge onto the vertex, along the dark ray.':'Traced: the long way round.','good');ask();}
    bindDrag(function(g,p){
      if(g.what==='pen'){var d=Math.atan2(V[1]-p.y,p.x-V[0])*180/Math.PI;if(last==null)last=norm360(live.sw);var cur0=norm360(d),dd=cur0-last;if(dd>180)dd-=360;if(dd<-180)dd+=360;
        live.sw=Math.max(-359,Math.min(359,live.sw+dd));last=cur0;
        if(Math.abs(live.sw-(reflexCCW?reflex:-reflex))<3)live.sw=reflexCCW?reflex:-reflex;paint();}
      else if(g.what==='knob'&&P){P.rot=norm360(Math.round(Math.atan2(P.y-p.y,p.x-P.x)*180/Math.PI));P.snap=false;paint();}
      else if(g.what==='pro'&&P){if(!g.off)g.off=[P.x-g.p0.x,P.y-g.p0.y];P.x=p.x+g.off[0];P.y=p.y+g.off[1];P.snap=false;paint();}
      else if(g.what==='edge'){if(!g.off)g.off=[live.ep[0]-g.p0.x,live.ep[1]-g.p0.y];live.eon=false;live.ep=[p.x+g.off[0],p.y+g.off[1]];paint();}},
      function(g){last=null;
        if(g.what==='pen')afterTrace();
        if((g.what==='pro'||g.what==='knob')&&P){var near=Math.hypot(P.x-V[0],P.y-V[1])<16;if(near){P.x=V[0];P.y=V[1];}
          if(near&&ddiff(P.rot,0)<9){P.rot=0;P.snap=true;snd.click&&snd.click();if(!traced())say('The protractor is on, its 0 on the dark ray. Now trace the angle with the pencil.','good');ask();}else P.snap=false;paint();}
        if(g.what==='edge'){if(Math.hypot(live.ep[0]-V[0],live.ep[1]-V[1])<40){live.eon=true;snd.click&&snd.click();if(!traced())say('The straight edge makes the dark ray a straight line through the vertex. Now trace the angle.','good');ask();}paint();}});
    svg.addEventListener('keydown',function(e){var t=e.target.closest&&e.target.closest('[data-grab]');if(!t)return;var w=t.getAttribute('data-grab'),k=e.key;
      if(w==='pen'&&(k==='ArrowLeft'||k==='ArrowRight')){e.preventDefault();live.sw+=k==='ArrowLeft'?5:-5;paint();afterTrace();}
      if(w==='edge'&&(k==='Enter'||k===' ')){e.preventDefault();live.eon=true;paint();ask();}
      if((w==='pro'||w==='knob')&&(k==='Enter'||k===' ')&&P){e.preventDefault();P.x=V[0];P.y=V[1];P.rot=0;P.snap=true;paint();ask();}});
  }
  function draw(){asksEl.innerHTML=st.done?asksEl.innerHTML:'';
    if(mode==='turn')drawTurn();else if(mode==='stack')drawStack();else if(mode==='measure')drawMeasure();else if(mode==='draw')drawDraw();else if(mode==='split')drawSplit();else if(mode==='reflex')drawReflex();}
  $('.ab-redo',root).onclick=function(){st={r:0,done:false,ans:{},did:[]};live={};save();asksEl.innerHTML='';say('');draw();};
  draw();
  if(st.done){if(mode!=='stack'&&(cfg.asks||[]).length){st.done=false;finishAll();st.done=true;}setTimeout(function(){cfg.onDone&&cfg.onDone(root);},0);}
  var api={state:st,el:root};root._ab=api;return api;
}
K.angleBoard=angleBoard;
})(OAOKit);

/* ═══════════ UNIT 16 · lines and shapes ═══════════
     · OAOKit.lineBoard — the real tools on a sheet of paper, moved by hand (Porter, 1 Dec 2026: click and drag).
       cfg = { key, mode, todo, rounds:[…], asks:[…], onDone }
       mode 'perp'  (16.01) two segments; drag the SET SQUARE onto the point where they cross: its square corner snaps
                    there with one edge along the first segment. Does the other segment lie along its other edge?
                    Segments that don't meet have round end handles: drag an end to stretch the segment along its own
                    line until they cross. Then choose perpendicular or not.
                    round = { segs:[[x1,y1,x2,y2],[x1,y1,x2,y2]], perp:true|false, stretch:true, task, yes, no }
       mode 'marks' (16.01) a shape; drag the little square marks from the tray onto every right angle (they snap to a
                    corner; drag one off to take it back), test any corner with the set square, then check and type how
                    many. round = { pts:[[x,y],…], task, q } — right angles are worked out from the shape itself.
       mode 'para'  (16.02) the centimeter ruler dropped square onto a line; the gap typed at two places far apart.
       mode 'arrows'(16.02) arrow marks dragged onto every side with a parallel partner; then the pairs typed.
       mode 'dots'  (16.03) dot paper: press on a dot and drag the pencil to another dot; type both segments' steps
                    (never shown); same steps = parallel, swap and flip = perpendicular.
       mode 'slide' (16.03) no dots: the ruler, the set square slid along it, the pencil drawn along its edge, through P.
       mode 'band'  (16.04) a rubber band on a geoboard: drag its corners pin to pin; mark it (arrows, little squares,
                    ticks), test with the set square and the compass, hang name cards on the signpost.
       mode 'fold'  (16.05) a paper shape: drag a fold line across it; let go and the paper folds over. The student decides:
                    the halves match (crease it) or paper sticks out (unfold it). Then the creases are counted.
       mode 'mirror'(16.06) grid paper with a dashed line of symmetry: click or drag to shade squares on the open side; drag
                    along the dashed line to fold the done half over (see-through) and check; click the paper to unfold.
       The board never names the answer: the student checks with the tool, then decides. */
(function(K){
'use strict';
var U=K._u13, snd=K._snd, ls=K._ls, lsSet=K._lsSet, askRow=U.askRow;
var NS='http://www.w3.org/2000/svg', NAVY='#0E2A4A', DARK='#2b2118', ORANGE='#E0703A', RED='#9e4552', BLUE='#1A6B8E';
function $(s,r){return (r||document).querySelector(s);}
function el(tag,at,par){var n=document.createElementNS(NS,tag);for(var k in at)n.setAttribute(k,at[k]);if(par)par.appendChild(n);return n;}
function style(){U.style();K._u15style&&K._u15style();
  if(document.getElementById('u16-style'))return;var e=document.createElement('style');e.id='u16-style';
  e.textContent='.lb-wrap{background:#FFFDF6;border:2px solid #E5DCC8;border-radius:14px;padding:6px;margin:8px 0;touch-action:none;'
    +'background-image:radial-gradient(#e4dccb 1px,transparent 1px);background-size:18px 18px}'
    +'.lb-svg{width:100%;max-width:640px;display:block;margin:0 auto;user-select:none;-webkit-user-select:none}'
    +'.lb-svg [data-grab]{cursor:grab}.lb-svg [data-grab]:focus{outline:none}.lb-svg [data-grab]:focus-visible .lb-ring{stroke:#F2B705;stroke-width:4}'
    +'.lb-svg text{font-family:Nunito,sans-serif;font-weight:900}.lb-choices{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.lb-choices .ok-btn{margin:0}'
    +'.lb-round{font:900 14px Nunito,sans-serif;color:#0E2A4A;margin:4px 0}';
  document.head.appendChild(e);}
function svgPoint(svg,e){var p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;var m=svg.getScreenCTM();return m?p.matrixTransform(m.inverse()):{x:0,y:0};}
function dir(s){return Math.atan2(-(s[3]-s[1]),s[2]-s[0])*180/Math.PI;}
function norm360(d){d=d%360;return d<0?d+360:d;}
function adiff(a,b){var d=Math.abs(norm360(a)-norm360(b))%180;return d>90?180-d:d;}   /* angle between two lines, 0..90 */
/* where two segments cross (null if they don't, within their lengths) */
function cross(a,b){var x1=a[0],y1=a[1],x2=a[2],y2=a[3],x3=b[0],y3=b[1],x4=b[2],y4=b[3],d=(x1-x2)*(y3-y4)-(y1-y2)*(x3-x4);if(Math.abs(d)<1e-9)return null;
  var t=((x1-x3)*(y3-y4)-(y1-y3)*(x3-x4))/d,u=-((x1-x2)*(y1-y3)-(y1-y2)*(x1-x3))/d;if(t<-0.02||t>1.02||u<-0.02||u>1.02)return null;return [x1+t*(x2-x1),y1+t*(y2-y1)];}
/* the set square: a right triangle, its square corner at (0,0), legs along +x and -y (up), drawn in its own frame */
function setSquare(par,leg){var g=el('g',{'data-grab':'sq',tabindex:'0',role:'button','aria-label':'the set square: drag its square corner onto a corner or a crossing'},par);
  el('path',{d:'M0 0 L'+leg+' 0 L0 '+(-leg)+' Z',fill:'rgba(140,200,225,.55)',stroke:'#2f6f8c','stroke-width':2.5,'class':'lb-ring'},g);
  el('path',{d:'M'+leg*0.28+' '+(-leg*0.14)+' L'+leg*0.14+' '+(-leg*0.14)+' L'+leg*0.14+' '+(-leg*0.28)+' Z',fill:'#FFFDF6',stroke:'#2f6f8c','stroke-width':1},g);
  for(var k=10;k<leg;k+=10){el('line',{x1:k,y1:0,x2:k,y2:-4,stroke:'#2f6f8c','stroke-width':1},g);el('line',{x1:0,y1:-k,x2:4,y2:-k,stroke:'#2f6f8c','stroke-width':1},g);}
  el('rect',{x:-3,y:-3,width:6,height:6,fill:RED},g);return g;}

function lineBoard(root,cfg){
  style();
  var key=cfg.key, mode=cfg.mode||'perp', RS=cfg.rounds||[];
  var st=ls(key,null)||{r:0,done:false,ans:{}};if(st.ans==null)st.ans={};
  root.classList.add('ok-tool');
  root.innerHTML='<p class="ok-do" aria-live="polite">'+(cfg.todo||'')+'</p><div class="lb-round"></div><div class="u13-todo"></div>'
    +'<div class="lb-wrap"></div><p class="u13-hand"></p><div class="lb-choices"></div><div class="u13-asks"></div>'
    +'<div class="ok-msg" aria-live="polite"></div><div class="ok-row"><button class="ok-btn ok-reset lb-redo" type="button">↺ Start this one over</button></div>';
  var wrap=$('.lb-wrap',root),todo=$('.u13-todo',root),roundEl=$('.lb-round',root),hand=$('.u13-hand',root),choices=$('.lb-choices',root),asksEl=$('.u13-asks',root),msg=$('.ok-msg',root);
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.innerHTML=t||'';}
  function no(t){say(t,'hint');snd.no&&snd.no();}
  function save(){lsSet(key,st);}
  var W=460,Hh=cfg.height||300,svg,live={},grab=null;
  function cur(){return RS[Math.min(st.r,RS.length-1)]||{};}
  function finishAll(){if(st.done)return;var list=cfg.asks||[];
    if(!list.length){st.done=true;save();snd.done&&snd.done();cfg.onDone&&cfg.onDone(root);return;}
    var rows=list.map(function(q,i){return askRow(asksEl,st,save,'z'+i,q.q,q.a,q.u||'',function(){if(!st.done&&rows.every(function(r){return r.ok();})){st.done=true;save();snd.done&&snd.done();cfg.onDone&&cfg.onDone(root);}},q.hint,q.m,say);});}
  function nextRound(){st.r++;save();live={};if(st.r>=RS.length){setTimeout(function(){draw();finishAll();},700);return;}setTimeout(draw,900);}
  function fresh(){wrap.innerHTML='';svg=el('svg',{viewBox:'0 0 '+W+' '+Hh,'class':'lb-svg',role:'img'});wrap.appendChild(svg);choices.innerHTML='';
    svg.addEventListener('pointerdown',function(e){var t=e.target.closest&&e.target.closest('[data-grab]');if(!t||!svg.contains(t))return;
      e.preventDefault();grab={what:t.getAttribute('data-grab'),el:t,id:e.pointerId,p0:svgPoint(svg,e)};try{svg.setPointerCapture(e.pointerId);}catch(x){}});
    svg.addEventListener('pointermove',function(e){if(!grab||e.pointerId!==grab.id)return;e.preventDefault();live.onMove&&live.onMove(grab,svgPoint(svg,e));});
    function up(e){if(!grab||e.pointerId!==grab.id)return;var g=grab;grab=null;live.onUp&&live.onUp(g,svgPoint(svg,e));}
    svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);}
  function doneView(t){roundEl.textContent='';todo.innerHTML=t;hand.textContent='';}

  /* ═══ perp: the set square on a crossing ═══ */
  function drawPerp(){
    fresh();var r=cur(),LEG=78;
    if(st.done||st.r>=RS.length){doneView(RS.length>1?'Every pair is checked. ✓':'Checked. ✓');var z=RS[RS.length-1];if(z)z.segs.forEach(function(sg,i){el('line',{x1:sg[0],y1:sg[1],x2:sg[2],y2:sg[3],stroke:i?ORANGE:DARK,'stroke-width':5,'stroke-linecap':'round'},svg);});return;}
    roundEl.textContent=RS.length>1?'Pair '+(st.r+1)+' of '+RS.length:'';todo.innerHTML=r.task||'';
    hand.textContent='✋ Drag the set square by its body. Drop its red square corner on the point where the two lines cross.'+(r.stretch?' The lines don\'t meet yet: drag a round end to stretch a line along its own direction.':'');
    svg.setAttribute('aria-label','Two line segments on paper, and a set square to check the corner where they cross');
    if(!live.segs)live.segs=r.segs.map(function(s){return s.slice();});
    var lines=el('g',{},svg),sqG=setSquare(svg,LEG);if(!live.sq)live.sq={x:W-70,y:Hh-20,rot:0,on:false};
    function placeSq(){sqG.setAttribute('transform','translate('+live.sq.x+' '+live.sq.y+') rotate('+(-live.sq.rot)+')');}
    function paint(){lines.innerHTML='';live.segs.forEach(function(sg,i){
        el('line',{x1:sg[0],y1:sg[1],x2:sg[2],y2:sg[3],stroke:i?ORANGE:DARK,'stroke-width':5,'stroke-linecap':'round'},lines);
        if(r.stretch)[0,1].forEach(function(e){var h=el('g',{'data-grab':'end','data-s':i,'data-e':e,tabindex:'0',role:'button','aria-label':'an end of line '+(i+1)+': drag to stretch it'},lines);
          el('circle',{cx:sg[e*2],cy:sg[e*2+1],r:9,fill:'#fff',stroke:i?ORANGE:DARK,'stroke-width':2.5,'class':'lb-ring'},h);});});
      if(r.names)r.names.forEach(function(n){el('text',{x:n[1],y:n[2],'text-anchor':'middle','font-size':15,fill:NAVY},lines).textContent=n[0];});}
    paint();placeSq();
    function snapSq(p){var X=cross(live.segs[0],live.segs[1]);
      if(!X){live.sq={x:W-70,y:Hh-20,rot:0,on:false};if(r.stretch)return no('These two lines don\'t cross on the paper yet. Stretch one of them: drag a round end along its own line.');return;}
      if(Math.hypot(p.x-X[0],p.y-X[1])>34){live.sq.on=false;return;}
      // one edge along the dark line, the square corner on the crossing, turned to the side the student dropped it on
      var a=dir(live.segs[0]),best=null;[a,a+90,a+180,a+270].forEach(function(z){var mid=[X[0]+30*Math.cos((z+45)*Math.PI/180),X[1]-30*Math.sin((z+45)*Math.PI/180)],
        d=Math.hypot(mid[0]-(p.x+20),mid[1]-(p.y-20));if(!best||d<best.d)best={z:z,d:d};});
      live.sq={x:X[0],y:X[1],rot:norm360(best.z),on:true};snd.click&&snd.click();
      var fit=adiff(dir(live.segs[1]),dir(live.segs[0])+90)<1.5;live.fit=fit;
      say('The set square sits on the crossing, one edge along the dark line. Look at its other edge: does the orange line lie right along it?','good');}
    live.onMove=function(g,p){if(g.what==='sq'){if(!g.off)g.off=[live.sq.x-g.p0.x,live.sq.y-g.p0.y];live.sq.x=p.x+g.off[0];live.sq.y=p.y+g.off[1];live.sq.on=false;placeSq();}
      else if(g.what==='end'){var i=+g.el.getAttribute('data-s'),e=+g.el.getAttribute('data-e'),sg=live.segs[i],o=r.segs[i];
        var dx=o[2]-o[0],dy=o[3]-o[1],L2=dx*dx+dy*dy,ax=e?o[0]:o[2],ay=e?o[1]:o[3],t=((p.x-ax)*dx+(p.y-ay)*dy)/L2*(e?1:-1);
        var len0=1,tt=Math.max(len0*0.6,Math.min(3,t));if(e){sg[2]=o[0]+dx*tt;sg[3]=o[1]+dy*tt;}else{sg[0]=o[2]-dx*tt;sg[1]=o[3]-dy*tt;}paint();}};
    live.onUp=function(g,p){if(g.what==='sq'){snapSq({x:live.sq.x,y:live.sq.y});placeSq();}};
    svg.addEventListener('keydown',function(e){var t=e.target.closest&&e.target.closest('[data-grab="sq"]');if(!t||(e.key!=='Enter'&&e.key!==' '))return;e.preventDefault();var X=cross(live.segs[0],live.segs[1]);if(X){snapSq({x:X[0]+10,y:X[1]-10});placeSq();}});
    [['perp','Perpendicular'],['not','Not perpendicular']].forEach(function(c){var b=document.createElement('button');b.type='button';b.className='ok-btn';b.textContent=c[1];choices.appendChild(b);
      b.onclick=function(){if(!live.sq.on)return no(cross(live.segs[0],live.segs[1])?'First put the set square on the crossing, to check the corner.':'The lines don\'t cross yet. Stretch one, then check the corner with the set square.');
        var ok=(c[0]==='perp')===!!r.perp;if(ok){snd.yes&&snd.yes();say('✅ '+(r.yes||(r.perp?'The orange line lies right along the set square\'s edge: a square corner.':'The orange line leaves the set square\'s edge: not a square corner.')),'good');nextRound();}
        else no(r.no||(r.perp?'Look again: the orange line lies right along the set square\'s other edge.':'Look again: there is a gap between the orange line and the set square\'s edge.'));};});
  }

  /* ═══ marks: square marks on every right angle of a shape ═══ */
  function drawMarks(){
    fresh();var r=cur(),LEG=60;
    if(st.done||st.r>=RS.length){doneView(RS.length>1?'Every right angle is marked. ✓':'Marked. ✓');var z=RS[RS.length-1];if(z)el('polygon',{points:z.pts.map(function(p){return p.join(',');}).join(' '),fill:'#F4E6C3',stroke:DARK,'stroke-width':3},svg);return;}
    roundEl.textContent=RS.length>1?'Shape '+(st.r+1)+' of '+RS.length:'';todo.innerHTML=r.task||'';
    hand.textContent='✋ Drag a little square from the tray onto each corner that is a right angle. Not sure? Drag the set square onto that corner to test it. Drag a mark off to take it back.';
    svg.setAttribute('aria-label','A shape, a tray of square marks, and a set square');
    var P=r.pts,n=P.length;
    function ang(i){var a=P[(i+n-1)%n],b=P[i],c=P[(i+1)%n];var v1=[a[0]-b[0],a[1]-b[1]],v2=[c[0]-b[0],c[1]-b[1]];
      var cs=(v1[0]*v2[0]+v1[1]*v2[1])/Math.hypot(v1[0],v1[1])/Math.hypot(v2[0],v2[1]);var cr=v1[0]*v2[1]-v1[1]*v2[0];return {deg:Math.acos(Math.max(-1,Math.min(1,cs)))*180/Math.PI,v1:v1,v2:v2,cr:cr};}
    // inside angles: the shape's turning direction tells which corners are reflex
    var area=0;for(var i=0;i<n;i++){area+=P[i][0]*P[(i+1)%n][1]-P[(i+1)%n][0]*P[i][1];}
    var right=P.map(function(_,i){var A=ang(i);var reflex=(A.cr*area)>0;return !reflex&&Math.abs(A.deg-90)<1.5;});
    el('polygon',{points:P.map(function(p){return p.join(',');}).join(' '),fill:'#F4E6C3',stroke:DARK,'stroke-width':3,'stroke-linejoin':'round'},svg);
    var marksG=el('g',{},svg),tray=el('g',{},svg);
    el('rect',{x:6,y:Hh-42,width:150,height:36,rx:8,fill:'#fff',stroke:'#c9b48a','stroke-width':2},tray);
    el('text',{x:14,y:Hh-18,'font-size':12,fill:'#5a6478'},tray).textContent='square marks →';
    if(!live.m)live.m=[];
    var sqG=setSquare(svg,LEG);if(!live.sq)live.sq={x:W-50,y:Hh-14,rot:0};
    function placeSq(){sqG.setAttribute('transform','translate('+live.sq.x+' '+live.sq.y+') rotate('+(-live.sq.rot)+')');}
    function markPath(i){var A=ang(i),u1=[A.v1[0]/Math.hypot(A.v1[0],A.v1[1]),A.v1[1]/Math.hypot(A.v1[0],A.v1[1])],u2=[A.v2[0]/Math.hypot(A.v2[0],A.v2[1]),A.v2[1]/Math.hypot(A.v2[0],A.v2[1])],b=P[i],s=12;
      return 'M'+(b[0]+u1[0]*s)+' '+(b[1]+u1[1]*s)+' L'+(b[0]+u1[0]*s+u2[0]*s)+' '+(b[1]+u1[1]*s+u2[1]*s)+' L'+(b[0]+u2[0]*s)+' '+(b[1]+u2[1]*s);}
    function paint(){marksG.innerHTML='';live.m.forEach(function(i){var g=el('g',{'data-grab':'mark','data-i':i,tabindex:'0',role:'button','aria-label':'a square mark on a corner: drag it off to take it back'},marksG);
        el('path',{d:markPath(i),fill:'none',stroke:RED,'stroke-width':3,'class':'lb-ring'},g);});
      var tm=el('g',{'data-grab':'new',tabindex:'0',role:'button','aria-label':'a square mark: drag it onto a right angle'},tray);
      el('rect',{x:124,y:Hh-34,width:20,height:20,fill:'#fff',stroke:RED,'stroke-width':3,'class':'lb-ring'},tm);}
    paint();placeSq();var ghost=null;
    function nearest(p){var bi=-1,bd=40;P.forEach(function(q,i){var d=Math.hypot(q[0]-p.x,q[1]-p.y);if(d<bd){bd=d;bi=i;}});return bi;}
    live.onMove=function(g,p){if(g.what==='sq'){if(!g.off)g.off=[live.sq.x-g.p0.x,live.sq.y-g.p0.y];live.sq.x=p.x+g.off[0];live.sq.y=p.y+g.off[1];live.sq.rot=0;placeSq();}
      else if(g.what==='new'||g.what==='mark'){if(!ghost)ghost=el('rect',{width:18,height:18,fill:'none',stroke:RED,'stroke-width':3},svg);ghost.setAttribute('x',p.x-9);ghost.setAttribute('y',p.y-9);}};
    live.onUp=function(g,p){if(ghost){ghost.remove();ghost=null;}
      if(g.what==='sq'){var i=nearest({x:live.sq.x,y:live.sq.y});if(i<0)return;var A=ang(i);
        var d1=Math.atan2(-A.v1[1],A.v1[0])*180/Math.PI,d2=Math.atan2(-A.v2[1],A.v2[0])*180/Math.PI;
        // lay one edge along a side, the square's other edge toward the other side
        var rot=((norm360(d2-d1)<180)?d1:d2);live.sq={x:P[i][0],y:P[i][1],rot:norm360(rot)};placeSq();snd.click&&snd.click();
        say(right[i]?'The set square fits this corner exactly: both sides lie along its edges.':'The set square doesn\'t fit this corner: one side leaves its edge.',right[i]?'good':'');return;}
      if(g.what==='new'){var j=nearest(p);if(j<0)return;if(live.m.indexOf(j)<0){live.m.push(j);snd.click&&snd.click();}paint();return;}
      if(g.what==='mark'){var k=+g.el.getAttribute('data-i'),j2=nearest(p);live.m.splice(live.m.indexOf(k),1);if(j2>=0&&live.m.indexOf(j2)<0)live.m.push(j2);paint();}};
    var b=document.createElement('button');b.type='button';b.className='ok-btn';b.textContent='✓ Check my marks';choices.appendChild(b);
    var asked=false;
    b.onclick=function(){var miss=right.filter(function(x,i){return x&&live.m.indexOf(i)<0;}).length,extra=live.m.filter(function(i){return !right[i];}).length;
      if(extra)return no(extra===1?'One mark sits on a corner that is not a right angle. Test it with the set square.':extra+' marks sit on corners that are not right angles. Test them with the set square.');
      if(miss)return no(miss===1?'One right angle still has no mark. Test every corner with the set square.':miss+' right angles still have no mark.');
      snd.click&&snd.click();say('Every right angle is marked. Now count them.','good');if(asked)return;asked=true;
      var cnt=right.filter(Boolean).length;
      askRow(asksEl,st,save,'r'+st.r,r.q||'Right angles in this shape:',String(cnt),'',function(){snd.yes&&snd.yes();asksEl.innerHTML='';say('✅ '+(r.yes||cnt+' right angles.'),'good');nextRound();},'Count the square marks.',r.m,say);};
  }


  /* ═══ para: the gap ruler laid across two lines ═══
     round = { segs:[a, b], decor:[[x1,y1,x2,y2],…] (other lines, drawn grey), sq:[[x,y,d1,d2],…] (square marks),
     para:true|false, task, yes, no }. Drag the centimeter ruler onto the dark line: it snaps square to the dark line with
     its 0 on it, reaching across the orange line, and leaves a dashed pencil mark. The student reads the gap and types it
     (within half a centimeter). Two readings at places at least 6 cm apart, then the verdict. 10 board units = 1 cm. */
  function drawPara(){
    fresh();var r=cur(),LR=170;
    if(st.done||st.r>=RS.length){doneView(RS.length>1?'Every pair is checked. ✓':'Checked. ✓');var z=RS[RS.length-1];if(z)z.segs.forEach(function(sg,i){el('line',{x1:sg[0],y1:sg[1],x2:sg[2],y2:sg[3],stroke:i?ORANGE:DARK,'stroke-width':5,'stroke-linecap':'round'},svg);});return;}
    roundEl.textContent=RS.length>1?'Pair '+(st.r+1)+' of '+RS.length:'';todo.innerHTML=r.task||'';
    hand.textContent='✋ Drag the ruler onto the dark line. It turns square to the line, with its 0 on it. Read where the orange line crosses the ruler and type the gap. Then measure again, far from the first place.';
    svg.setAttribute('aria-label','Two lines, and a centimeter ruler to measure the gap between them');
    var A=r.segs[0],B=r.segs[1];
    (r.decor||[]).forEach(function(sg){el('line',{x1:sg[0],y1:sg[1],x2:sg[2],y2:sg[3],stroke:'#8a94a8','stroke-width':4,'stroke-linecap':'round'},svg);});
    (r.sq||[]).forEach(function(q){var k=11,c1=Math.cos(q[2]*Math.PI/180),s1=-Math.sin(q[2]*Math.PI/180),c2=Math.cos(q[3]*Math.PI/180),s2=-Math.sin(q[3]*Math.PI/180);
      el('path',{d:'M'+(q[0]+k*c1)+' '+(q[1]+k*s1)+' L'+(q[0]+k*c1+k*c2)+' '+(q[1]+k*s1+k*s2)+' L'+(q[0]+k*c2)+' '+(q[1]+k*s2),fill:'none',stroke:RED,'stroke-width':2.5},svg);});
    el('line',{x1:A[0],y1:A[1],x2:A[2],y2:A[3],stroke:DARK,'stroke-width':5,'stroke-linecap':'round'},svg);
    el('line',{x1:B[0],y1:B[1],x2:B[2],y2:B[3],stroke:ORANGE,'stroke-width':5,'stroke-linecap':'round'},svg);
    var marks=el('g',{},svg),ruler=el('g',{'data-grab':'ruler',tabindex:'0',role:'button','aria-label':'the centimeter ruler: drag it onto the dark line'},svg);
    el('rect',{x:-6,y:-11,width:LR+12,height:22,rx:3,fill:'#F4E6C3','fill-opacity':0.6,stroke:'#8a6a2a','stroke-width':2,'class':'lb-ring'},ruler);
    for(var k=0;k<=LR;k+=5){el('line',{x1:k,y1:-11,x2:k,y2:k%10?-6:-2,stroke:'#5a3a18','stroke-width':k%10?0.8:1.3},ruler);
      if(k%10===0)el('text',{x:k,y:8,'text-anchor':'middle','font-size':8,'font-weight':700,fill:k?'#3a2a1a':RED},ruler).textContent=k/10;}
    el('text',{x:LR-2,y:-1,'text-anchor':'end','font-size':6,fill:'#7a5a2a'},ruler).textContent='cm';
    if(!live.pl)live.pl=[];if(!live.rp)live.rp={x:24,y:Hh-22,rot:0};
    function place(){ruler.setAttribute('transform','translate('+live.rp.x+' '+live.rp.y+') rotate('+(-live.rp.rot)+')');}
    function paintMarks(){marks.innerHTML='';live.pl.forEach(function(q){var e=[q.x+q.g*10*Math.cos(q.rot*Math.PI/180),q.y-q.g*10*Math.sin(q.rot*Math.PI/180)];
        el('line',{x1:q.x,y1:q.y,x2:e[0],y2:e[1],stroke:'#8a6a2a','stroke-width':2,'stroke-dasharray':'3 3'},marks);
        el('circle',{cx:q.x,cy:q.y,r:3,fill:RED},marks);if(q.ok)el('text',{x:(q.x+e[0])/2+8,y:(q.y+e[1])/2,'font-size':12,'font-weight':800,fill:NAVY},marks).textContent=q.v+' cm';});}
    function far(){return live.pl.length===2&&live.pl[0].ok&&live.pl[1].ok&&Math.hypot(live.pl[0].x-live.pl[1].x,live.pl[0].y-live.pl[1].y)>=60;}
    place();paintMarks();
    function gapAt(F,n){var dB=[B[2]-B[0],B[3]-B[1]],den=n[0]*dB[1]-n[1]*dB[0];if(Math.abs(den)<1e-9)return null;
      return ((B[0]-F[0])*dB[1]-(B[1]-F[1])*dB[0])/den;}
    function askGap(q){asksEl.innerHTML='';var row=document.createElement('div');row.className='u13-ask';
      row.innerHTML='<span>The gap at this place: </span><input type="text" inputmode="decimal" size="4" aria-label="the gap at this place, in centimeters"> cm <button type="button" class="ok-btn">Check</button>';
      asksEl.appendChild(row);var inp=$('input',row);
      function chk(){var v=parseFloat(String(inp.value).replace(',','.'));if(isNaN(v))return no('Type the number where the orange line crosses the ruler.');
        if(Math.abs(v-q.g)<=0.6){q.ok=true;q.v=String(Math.round(q.g*2)/2).replace('.5','½');snd.yes&&snd.yes();asksEl.innerHTML='';paintMarks();
          say(far()?'Two places measured: '+live.pl[0].v+' cm and '+live.pl[1].v+' cm. The same gap, or different? Decide.':live.pl.length===2?'Those two places are too close together. Measure again, farther along the line.':'Now drag the ruler to another place on the dark line, far from this one, and measure again.','good');}
        else no(v>q.g?'Too far. Find the spot where the orange line crosses the ruler, and read the number there.':'Not far enough. Find the spot where the orange line crosses the ruler, and read the number there.');}
      $('button',row).onclick=chk;inp.onkeydown=function(e){if(e.key==='Enter')chk();};}
    function snap(){var dx=A[2]-A[0],dy=A[3]-A[1],L2=dx*dx+dy*dy,t=((live.rp.x-A[0])*dx+(live.rp.y-A[1])*dy)/L2;
      var Fx=A[0]+t*dx,Fy=A[1]+t*dy;if(t<0.03||t>0.97||Math.hypot(live.rp.x-Fx,live.rp.y-Fy)>30)return false;
      var L=Math.sqrt(L2),n=[-dy/L,dx/L];if(gapAt([Fx,Fy],n)<0)n=[dy/L,-dx/L];var g=gapAt([Fx,Fy],n);
      if(g==null||g>LR){live.rp={x:24,y:Hh-22,rot:0};no('The orange line doesn\'t reach the ruler there. Try another place along the dark line.');return true;}
      var rot=Math.atan2(-n[1],n[0])*180/Math.PI;live.rp={x:Fx,y:Fy,rot:rot};
      var q={x:Fx,y:Fy,rot:rot,g:g/10,ok:false};if(live.pl.length&&!live.pl[live.pl.length-1].ok)live.pl.pop();live.pl.push(q);if(live.pl.length>2)live.pl.shift();
      snd.click&&snd.click();say('The ruler sits square to the dark line, its 0 on the line. Read where the orange line crosses it.','good');askGap(q);return true;}
    live.onMove=function(g,p){if(g.what!=='ruler')return;if(!g.off)g.off=[live.rp.x-g.p0.x,live.rp.y-g.p0.y];live.rp={x:p.x+g.off[0],y:p.y+g.off[1],rot:0};place();};
    live.onUp=function(g){if(g.what!=='ruler')return;if(!snap())live.rp={x:24,y:Hh-22,rot:0};place();paintMarks();};
    svg.addEventListener('keydown',function(e){var t=e.target.closest&&e.target.closest('[data-grab="ruler"]');if(!t||(e.key!=='Enter'&&e.key!==' '))return;e.preventDefault();
      var f=live.pl.length?0.8:0.2;live.rp={x:A[0]+(A[2]-A[0])*f,y:A[1]+(A[3]-A[1])*f,rot:0};snap();place();paintMarks();});
    [['para','Parallel'],['not','Not parallel']].forEach(function(c){var b=document.createElement('button');b.type='button';b.className='ok-btn';b.textContent=c[1];choices.appendChild(b);
      b.onclick=function(){if(!far())return no('Measure the gap at two places, far apart, and type each reading before you decide.');
        if((c[0]==='para')===!!r.para){snd.yes&&snd.yes();say('✅ '+(r.yes||(r.para?'The same gap at both places: parallel. They will never meet.':'The gap changes, so the lines are getting closer. They will meet somewhere: not parallel.')),'good');nextRound();}
        else no(r.no||(r.para?'Look at your two readings again: the gap is the same at both places.':'Look at your two readings again: the gap is not the same.'));};});
  }

  /* ═══ arrows: mark the parallel sides of a shape ═══
     round = { pts:[[x,y],…], task, q, m }. Drag arrow marks from the tray onto sides (they snap to the middle of a side;
     drag one off to take it back). Check: every side that has a parallel partner is marked, and no other. Then type how
     many pairs of parallel sides. */
  function drawArrows(){
    fresh();var r=cur();
    if(st.done||st.r>=RS.length){doneView(RS.length>1?'Every parallel side is marked. ✓':'Marked. ✓');var z=RS[RS.length-1];if(z)el('polygon',{points:z.pts.map(function(p){return p.join(',');}).join(' '),fill:'#E6F1F7',stroke:DARK,'stroke-width':3},svg);return;}
    roundEl.textContent=RS.length>1?'Shape '+(st.r+1)+' of '+RS.length:'';todo.innerHTML=r.task||'';
    hand.textContent='✋ Drag an arrow from the tray onto every side that has a parallel partner. Drag an arrow off to take it back.';
    var P=r.pts,n=P.length,sides=P.map(function(p,i){var q=P[(i+1)%n];return [p[0],p[1],q[0],q[1]];});
    function ang(s){return norm360(Math.atan2(-(s[3]-s[1]),s[2]-s[0])*180/Math.PI)%180;}
    var partner=sides.map(function(s,i){return sides.some(function(t,j){return j!==i&&Math.min(Math.abs(ang(s)-ang(t)),180-Math.abs(ang(s)-ang(t)))<1;});});
    var pairs=0,used={};sides.forEach(function(s,i){if(used[i])return;sides.forEach(function(t,j){if(j>i&&!used[j]&&!used[i]&&Math.min(Math.abs(ang(s)-ang(t)),180-Math.abs(ang(s)-ang(t)))<1){pairs++;used[i]=used[j]=1;}});});
    el('polygon',{points:P.map(function(p){return p.join(',');}).join(' '),fill:'#E6F1F7',stroke:DARK,'stroke-width':3,'stroke-linejoin':'round'},svg);
    var mk=el('g',{},svg),tray=el('g',{},svg);
    el('rect',{x:6,y:Hh-42,width:150,height:36,rx:8,fill:'#fff',stroke:'#c9b48a','stroke-width':2},tray);
    el('text',{x:14,y:Hh-18,'font-size':12,fill:'#5a6478'},tray).textContent='arrow marks →';
    if(!live.a)live.a=[];
    function arrowAt(par,i,grab){var s=sides[i],mx=(s[0]+s[2])/2,my=(s[1]+s[3])/2,a=Math.atan2(s[3]-s[1],s[2]-s[0]);if(Math.cos(a)<-1e-6||(Math.abs(Math.cos(a))<1e-6&&Math.sin(a)>0))a+=Math.PI;
      var g=el('g',{'data-grab':grab,'data-i':i,tabindex:'0',role:'button','aria-label':'an arrow mark on a side'},par);
      el('path',{d:'M'+(mx-8*Math.cos(a-0.6))+' '+(my-8*Math.sin(a-0.6))+' L'+mx+' '+my+' L'+(mx-8*Math.cos(a+0.6))+' '+(my-8*Math.sin(a+0.6)),fill:'none',stroke:BLUE,'stroke-width':3.5,'class':'lb-ring'},g);
      el('circle',{cx:mx,cy:my,r:9,fill:'transparent'},g);}
    var tm=el('g',{'data-grab':'newa',tabindex:'0',role:'button','aria-label':'an arrow mark: drag it onto a side'},tray);
    el('rect',{x:122,y:Hh-36,width:24,height:24,fill:'#fff',stroke:BLUE,'stroke-width':1.5},tm);
    el('path',{d:'M128 '+(Hh-30)+' L138 '+(Hh-24)+' L128 '+(Hh-18),fill:'none',stroke:BLUE,'stroke-width':3.5,'class':'lb-ring'},tm);
    function paint(){mk.innerHTML='';live.a.forEach(function(i){arrowAt(mk,i,'arrow');});}
    paint();var ghost=null;
    svg.addEventListener('keydown',function(e){if(e.key!=='Enter'&&e.key!==' ')return;var t=e.target.closest&&e.target.closest('[data-grab]');if(!t)return;e.preventDefault();
      if(t.getAttribute('data-grab')==='newa'){for(var i=0;i<sides.length;i++)if(live.a.indexOf(i)<0){live.a.push(i);break;}}
      else if(t.getAttribute('data-grab')==='arrow')live.a.splice(live.a.indexOf(+t.getAttribute('data-i')),1);paint();});
    function nearest(p){var bi=-1,bd=34;sides.forEach(function(s,i){var mx=(s[0]+s[2])/2,my=(s[1]+s[3])/2,d=Math.hypot(mx-p.x,my-p.y);if(d<bd){bd=d;bi=i;}});return bi;}
    live.onMove=function(g,p){if(!ghost)ghost=el('path',{d:'',fill:'none',stroke:BLUE,'stroke-width':3.5},svg);ghost.setAttribute('d','M'+(p.x-5)+' '+(p.y-6)+' L'+(p.x+5)+' '+p.y+' L'+(p.x-5)+' '+(p.y+6));};
    live.onUp=function(g,p){if(ghost){ghost.remove();ghost=null;}var j=nearest(p);
      if(g.what==='newa'){if(j>=0&&live.a.indexOf(j)<0){live.a.push(j);snd.click&&snd.click();}paint();return;}
      if(g.what==='arrow'){var k=+g.el.getAttribute('data-i');live.a.splice(live.a.indexOf(k),1);if(j>=0&&live.a.indexOf(j)<0)live.a.push(j);paint();}};
    var b=document.createElement('button');b.type='button';b.className='ok-btn';b.textContent='✓ Check my arrows';choices.appendChild(b);var asked=false;
    b.onclick=function(){var miss=partner.filter(function(x,i){return x&&live.a.indexOf(i)<0;}).length,extra=live.a.filter(function(i){return !partner[i];}).length;
      if(extra)return no('An arrow sits on a side that has no parallel partner. Which side runs the same direction as it?');
      if(miss)return no(miss===1?'One side with a parallel partner has no arrow yet.':miss+' sides with a parallel partner have no arrow yet.');
      say('Every parallel side is marked. Now count the pairs.','good');if(asked)return;asked=true;
      askRow(asksEl,st,save,'r'+st.r,r.q||'Pairs of parallel sides:',String(pairs),'',function(){snd.yes&&snd.yes();asksEl.innerHTML='';say('✅ '+(r.yes||pairs+' pairs.'),'good');nextRound();},'Two arrows that point along the same direction make one pair.',r.m,say);};
  }

  /* ═══ dots: draw on dot paper, the steps counted from the drawing ═══
     round = { ab:[c1,r1,c2,r2] (dots: column, row; row 0 at the top), names:['A','B'], from:0|1 (the segment must start at
     A or B), want:'para'|'perp', task, yes }. The student presses on a dot and drags the pencil to another dot (a new
     drag draws again). Then types the dark segment's steps and their own (from the left end: dots over, then up or down;
     straight up and down: over 0, up). Check: the steps match the drawings, and same steps = parallel (not on the same
     line), swap and flip = perpendicular. The board never shows the steps. */
  var DS=28,DX=20,DY=18,DC=16,DR=10;
  function dpt(c,r){return [DX+c*DS,DY+r*DS];}
  function steps(dc,dr){var up=-dr;if(dc<0||(dc===0&&up<0)){dc=-dc;up=-up;}return {o:dc,d:up>0?'up':(up<0?'down':''),n:Math.abs(up)};}
  /* the steps, written the way they are on paper: "over 5, up 2" (one line; Enter or Check) */
  function stepRow(host,label,id,keep){var row=document.createElement('div');row.className='u13-ask lb-steps';row.setAttribute('data-steps',id);
    row.innerHTML='<span>'+label+' </span><input type="text" size="16" data-k="s" placeholder="over …, up or down …" aria-label="'+label+' written like: over, then up or down">';
    host.appendChild(row);if(keep&&keep.raw)$('[data-k="s"]',row).value=keep.raw;return row;}
  function readRow(row){var raw=$('[data-k="s"]',row).value,m=/^\s*(?:over\s*)?(\d+)\s*(?:dots?)?\s*[,;]?\s*(?:and\s*)?(up|down)\s*(\d+)\s*(?:dots?)?\s*\.?\s*$/i.exec(raw||'');
    return m?{o:+m[1],d:m[2].toLowerCase(),n:+m[3],ok:true,raw:raw}:{ok:false,raw:raw};}
  function same(a,b){return a.o===b.o&&a.n===b.n&&(a.n===0||a.d===b.d);}
  function sqMark(par,P,u1,u2){var k=10,a=[P[0]+u1[0]*k,P[1]+u1[1]*k],b=[P[0]+u2[0]*k,P[1]+u2[1]*k];
    el('path',{d:'M'+a[0]+' '+a[1]+' L'+(a[0]+u2[0]*k)+' '+(a[1]+u2[1]*k)+' L'+b[0]+' '+b[1],fill:'none',stroke:RED,'stroke-width':2.5},par);}
  function drawDots(){
    fresh();var r=cur(),NM=r.names||['A','B'];
    svg.setAttribute('viewBox','0 0 '+W+' '+(DY*2+(DR-1)*DS));
    var paper=el('rect',{x:0,y:0,width:W,height:DY*2+(DR-1)*DS,fill:'#fff','data-grab':'paper',tabindex:'0',role:'button','aria-label':'dot paper: press on a dot and drag the pencil to another dot to draw a segment'},svg);
    for(var c=0;c<DC;c++)for(var rr=0;rr<DR;rr++){var q=dpt(c,rr);el('circle',{cx:q[0],cy:q[1],r:2.6,fill:'#8a94a8','pointer-events':'none'},svg);}
    var segG=el('g',{'pointer-events':'none'},svg);
    function seg(s,col,w){var a=dpt(s[0],s[1]),b=dpt(s[2],s[3]);el('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:col,'stroke-width':w||5,'stroke-linecap':'round'},segG);}
    function ends(s,names){[0,1].forEach(function(e){var q=dpt(s[e*2],s[e*2+1]);el('circle',{cx:q[0],cy:q[1],r:4.5,fill:DARK},segG);
      if(names){var dx=(s[2]-s[0])*(e?1:-1),dy=(s[3]-s[1])*(e?1:-1),L=Math.hypot(dx,dy)||1;
        el('text',{x:q[0]+dx/L*15,y:q[1]+dy/L*15+5,'text-anchor':'middle','font-size':15,fill:NAVY},segG).textContent=names[e];}});}
    if(st.done||st.r>=RS.length){doneView(RS.length>1?'Every segment is drawn. ✓':'Drawn. ✓');var z=RS[RS.length-1];if(z){seg(z.ab,DARK);ends(z.ab,z.names||['A','B']);if(st.last)seg(st.last,ORANGE);}return;}
    roundEl.textContent=RS.length>1?'Drawing '+(st.r+1)+' of '+RS.length:'';todo.innerHTML=r.task||'';
    hand.textContent='✋ Press on a dot and drag the pencil to another dot to draw your segment'+(r.from!=null?', starting at '+NM[r.from]:'')+'. To draw again, just drag again. Then count the steps from each segment\'s left end: dots over, then dots up or down.';
    svg.setAttribute('aria-label','Dot paper with segment '+NM.join('')+' drawn on it');
    var pen=el('g',{'pointer-events':'none',opacity:0},svg);el('path',{d:'M0 0 L6 -16 L14 -12 Z',fill:'#F2B705',stroke:'#7a5a1a','stroke-width':1.5},pen);el('path',{d:'M0 0 L3 -8 L7 -6 Z',fill:'#2b2118'},pen);
    function paint(){segG.innerHTML='';seg(r.ab,DARK);if(live.d)seg(live.d,ORANGE);if(live.rub)seg(live.rub,ORANGE,4);ends(r.ab,NM);
      if(r.from!=null){var f=dpt(r.ab[r.from*2],r.ab[r.from*2+1]);el('circle',{cx:f[0],cy:f[1],r:8,fill:'none',stroke:RED,'stroke-width':2},segG);}
      if(live.d){[0,1].forEach(function(e){var q=dpt(live.d[e*2],live.d[e*2+1]);el('circle',{cx:q[0],cy:q[1],r:4,fill:ORANGE},segG);});}}
    function near(p){var c=Math.round((p.x-DX)/DS),rr=Math.round((p.y-DY)/DS);if(c<0||c>=DC||rr<0||rr>=DR)return null;var q=dpt(c,rr);return Math.hypot(q[0]-p.x,q[1]-p.y)<=14?[c,rr]:null;}
    paint();
    live.onMove=function(g,p){if(g.what!=='paper')return;if(g.bad)return;
      if(!g.s){var s0=near(g.p0);if(!s0){g.bad=1;return;}
        if(r.from!=null&&(s0[0]!==r.ab[r.from*2]||s0[1]!==r.ab[r.from*2+1])){g.bad=1;no('Start your segment at '+NM[r.from]+': press on '+NM[r.from]+' and drag from there.');return;}g.s=s0;}
      var e=near(p)||[Math.max(0,Math.min(DC-1,Math.round((p.x-DX)/DS))),Math.max(0,Math.min(DR-1,Math.round((p.y-DY)/DS)))];
      live.rub=[g.s[0],g.s[1],e[0],e[1]];pen.setAttribute('opacity',1);pen.setAttribute('transform','translate('+p.x+' '+p.y+')');paint();};
    live.onUp=function(g,p){pen.setAttribute('opacity',0);live.rub=null;
      if(g.what!=='paper'||g.bad||!g.s){if(!g.bad&&!near(g.p0))no('Press right on a dot, then drag to another dot.');paint();return;}
      var e=near(p);if(!e||(e[0]===g.s[0]&&e[1]===g.s[1])){paint();return no('Let go of the pencil right on another dot.');}
      live.d=[g.s[0],g.s[1],e[0],e[1]];snd.click&&snd.click();paint();
      say('Your segment is drawn. Count the steps of both segments, from each one\'s left end, and type them.','good');ask();};
    var asked=false;
    function ask(){if(asked)return;asked=true;asksEl.innerHTML='';
      var ra=stepRow(asksEl,NM.join('')+'\'s steps:','ab',live.ka),rm=stepRow(asksEl,'My segment\'s steps:','me',live.km);
      var b=document.createElement('button');b.type='button';b.className='ok-btn';b.textContent='✓ Check';rm.appendChild(b);
      [ra,rm].forEach(function(rw){$('input',rw).onkeydown=function(e){if(e.key==='Enter')b.onclick();};});
      b.onclick=function(){var A=readRow(ra),M=readRow(rm);live.ka=A;live.km=M;if(!live.d)return no('Draw your segment first: press on a dot and drag.');
        if(!A.ok||!M.ok)return no('Write each segment\'s steps the way you would on paper: over, the number of dots, then up or down and the number of dots.');
        var sa=steps(r.ab[2]-r.ab[0],r.ab[3]-r.ab[1]),d=live.d,sm=steps(d[2]-d[0],d[3]-d[1]);
        if(!same(A,sa))return no(A.o===sa.n&&A.n===sa.o?NM.join('')+': over comes first, the dots to the right. Then up or down.':'Count '+NM.join('')+'\'s steps again: from its left end, the dots over, then the dots up or down.');
        if(!same(M,sm))return no('Your steps don\'t match the segment you drew. Count it again from its left end.');
        if(r.from!=null){var fc=r.ab[r.from*2],fr=r.ab[r.from*2+1];if(!((d[0]===fc&&d[1]===fr)||(d[2]===fc&&d[3]===fr)))return no('Your segment has to start at '+NM[r.from]+'.');}
        var v1=[r.ab[2]-r.ab[0],r.ab[3]-r.ab[1]],v2=[d[2]-d[0],d[3]-d[1]],crs=v1[0]*v2[1]-v1[1]*v2[0],dot=v1[0]*v2[0]+v1[1]*v2[1];
        var swapOnly=sm.o===sa.n&&sm.n===sa.o&&sm.d===sa.d&&sa.o!==sa.n&&sa.n>0;
        if(r.want==='para'){if(crs!==0)return no(dot===0?'Those steps make a square corner with '+NM.join('')+': perpendicular. For parallel, use the same steps.':'Compare your steps with '+NM.join('')+'\'s. Parallel segments use the same steps (or the same steps doubled).');
          var w=[d[0]-r.ab[0],d[1]-r.ab[1]];if(v1[0]*w[1]-v1[1]*w[0]===0)return no('Your segment lies on '+NM.join('')+'\'s own line. Draw it somewhere else, so the two never meet.');}
        else{if(dot!==0)return no(swapOnly?'You swapped the numbers, but you didn\'t flip a direction. Keep the swap and flip one: if it went up, make it go down.':crs===0?'Those are the same steps, so your segment is parallel. For perpendicular, swap the numbers and flip one direction.':'Not a square corner yet. Swap '+NM.join('')+'\'s two numbers, then flip one direction.');}
        snd.yes&&snd.yes();asksEl.innerHTML='';st.last=d.slice();
        if(r.want==='perp'){var X=null;[[0,1],[2,3]].forEach(function(i){[[0,1],[2,3]].forEach(function(j){if(r.ab[i[0]]===d[j[0]]&&r.ab[i[1]]===d[j[1]])X=[i,j];});});
          if(X){var P=dpt(r.ab[X[0][0]],r.ab[X[0][1]]),oa=X[0][0]?[r.ab[0],r.ab[1]]:[r.ab[2],r.ab[3]],od=X[1][0]?[d[0],d[1]]:[d[2],d[3]],qa=dpt(oa[0],oa[1]),qd=dpt(od[0],od[1]),
            la=Math.hypot(qa[0]-P[0],qa[1]-P[1]),ld=Math.hypot(qd[0]-P[0],qd[1]-P[1]);sqMark(segG,P,[(qa[0]-P[0])/la,(qa[1]-P[1])/la],[(qd[0]-P[0])/ld,(qd[1]-P[1])/ld]);}}
        say('✅ '+(r.yes||(r.want==='para'?'The same steps: your segment is parallel to '+NM.join('')+'. They will never meet.':'Swap and flip: your segment is perpendicular to '+NM.join('')+'. A square corner.')),'good');nextRound();};}
  }

  /* ═══ slide: the set square slid along a ruler (no dots) ═══
     round = { line:[x1,y1,x2,y2], pt:[x,y], want:'perp'|'para', name:'P', task, yes }. The real moves, in order:
     perp — lay the ruler along the dark line; set the set square on the ruler; slide it along the ruler until its upright
            edge passes through P; draw along that edge with the pencil.
     para — lay the set square on the dark line, one edge along it; lay the ruler against its other edge; slide the set
            square along the ruler until its first edge passes through P; draw along that edge.
     A piece moved out of turn goes back with a note. The new line is drawn by dragging the pencil along the edge. */
  function u(d){return [Math.cos(d*Math.PI/180),-Math.sin(d*Math.PI/180)];}
  function drawSlide(){
    fresh();var r=cur(),LEG=120,LR=320,RW=20;
    if(st.done||st.r>=RS.length){doneView(RS.length>1?'Both lines are drawn. ✓':'Drawn. ✓');var z=RS[RS.length-1];if(z){el('line',{x1:z.line[0],y1:z.line[1],x2:z.line[2],y2:z.line[3],stroke:DARK,'stroke-width':5,'stroke-linecap':'round'},svg);
      if(st.last)el('line',{x1:st.last[0],y1:st.last[1],x2:st.last[2],y2:st.last[3],stroke:ORANGE,'stroke-width':5,'stroke-linecap':'round'},svg);}return;}
    roundEl.textContent=RS.length>1?'Line '+(st.r+1)+' of '+RS.length:'';todo.innerHTML=r.task||'';
    svg.setAttribute('aria-label','A dark line, a point '+(r.name||'P')+', a ruler, a set square and a pencil');
    var L=r.line,P=r.pt,NMp=r.name||'P',th=dir(L),un=u(th+90),s=(P[0]-L[0])*un[0]+(P[1]-L[1])*un[1];if(s<0){th+=180;un=u(th+90);s=-s;}
    var ul=u(th),perp=r.want==='perp';
    function proj(p){var t=(p.x-L[0])*ul[0]+(p.y-L[1])*ul[1];return [L[0]+t*ul[0],L[1]+t*ul[1]];}
    var foot=proj({x:P[0],y:P[1]});
    el('line',{x1:L[0],y1:L[1],x2:L[2],y2:L[3],stroke:DARK,'stroke-width':5,'stroke-linecap':'round'},svg);
    var drawn=el('g',{},svg);
    el('circle',{cx:P[0],cy:P[1],r:5,fill:RED},svg);el('text',{x:P[0]+10,y:P[1]-8,'font-size':15,fill:NAVY},svg).textContent=NMp;
    /* the ruler, drawn in its own frame: its measuring edge along +x from 0 to LR, its body on side sd (1: +y, −1: −y) */
    var ruler=el('g',{'data-grab':'ruler',tabindex:'0',role:'button','aria-label':'the ruler: drag it into place'},svg);
    function rulerBody(sd){ruler.innerHTML='';el('rect',{x:0,y:sd>0?0:-RW,width:LR,height:RW,rx:2,fill:'#F4E6C3','fill-opacity':0.85,stroke:'#8a6a2a','stroke-width':2,'class':'lb-ring'},ruler);
      for(var k=0;k<=LR;k+=10)el('line',{x1:k,y1:0,x2:k,y2:sd*(k%50?4:8),stroke:'#5a3a18','stroke-width':1},ruler);}
    var sqG=setSquare(svg,LEG);
    var pen=el('g',{'data-grab':'pen',tabindex:'0',role:'button','aria-label':'the pencil: drag it along the set square\'s edge to draw'},svg);
    el('rect',{x:-8,y:-48,width:16,height:42,fill:'transparent'},pen);
    el('path',{d:'M0 0 L-5 -12 L-5 -46 L5 -46 L5 -12 Z',fill:'#F2B705',stroke:'#7a5a1a','stroke-width':1.5,'class':'lb-ring'},pen);el('path',{d:'M0 0 L-2.5 -6 L2.5 -6 Z',fill:'#2b2118'},pen);
    var HR={x:14,y:Hh-34,rot:0,sd:1},HS={x:W-178,y:Hh-14,rot:0},HP={x:W-22,y:Hh-14};
    if(!live.stage)live.stage=0;if(!live.rl)live.rl=Object.assign({},HR);if(!live.sq)live.sq=Object.assign({},HS);if(!live.pn)live.pn=Object.assign({},HP);
    function place(){ruler.setAttribute('transform','translate('+live.rl.x+' '+live.rl.y+') rotate('+(-live.rl.rot)+')');rulerBody(live.rl.sd);
      sqG.setAttribute('transform','translate('+live.sq.x+' '+live.sq.y+') rotate('+(-live.sq.rot)+')');pen.setAttribute('transform','translate('+live.pn.x+' '+live.pn.y+')');}
    var HAND=perp?['Drag the ruler onto the dark line. It lies along the line.','Drag the set square onto the ruler. It sits against the ruler\'s edge.',
                   'Slide the set square along the ruler until its upright edge passes right through '+NMp+'.','Drag the pencil along the set square\'s upright edge, through '+NMp+'.']
                 :['Drag the set square onto the dark line, one edge along the line.','Drag the ruler against the set square\'s other edge.',
                   'Slide the set square along the ruler until its bottom edge passes right through '+NMp+'.','Drag the pencil along the set square\'s bottom edge, through '+NMp+'.'];
    function tell(){hand.textContent='✋ '+HAND[Math.min(live.stage,3)];}
    place();tell();
    /* the set square's corner when it sits on the ruler: perp, t along the line; para, t along the ruler (up from the line) */
    function sqAt(t){if(perp){live.sq={x:foot[0]+t*ul[0],y:foot[1]+t*ul[1],rot:norm360(th),t:t};}
      else{live.sq={x:live.c0[0]+t*un[0],y:live.c0[1]+t*un[1],rot:norm360(th),t:t};}}
    function home(k){if(k==='ruler')live.rl=Object.assign({},HR);if(k==='sq')live.sq=Object.assign({},HS);if(k==='pen')live.pn=Object.assign({},HP);}
    function fixedR(){return perp?live.stage>=1:live.stage>=2;}
    live.onMove=function(g,p){if(!g.off)g.off=g.what==='ruler'?[live.rl.x-g.p0.x,live.rl.y-g.p0.y]:g.what==='sq'?[live.sq.x-g.p0.x,live.sq.y-g.p0.y]:[live.pn.x-g.p0.x,live.pn.y-g.p0.y];
      if(g.what==='ruler'){if(fixedR())return;live.rl.x=p.x+g.off[0];live.rl.y=p.y+g.off[1];}
      else if(g.what==='sq'){if(live.stage===2){var a=perp?ul:un,dx=p.x+g.off[0]-live.sq.x,dy=p.y+g.off[1]-live.sq.y,t=live.sq.t+dx*a[0]+dy*a[1];
          t=perp?Math.max(-160,Math.min(160,t)):Math.max(0,Math.min(LR-LEG-30,t));sqAt(t);g.off=[live.sq.x-p.x,live.sq.y-p.y];}
        else if(live.stage<2||(live.stage===3&&false)){live.sq.x=p.x+g.off[0];live.sq.y=p.y+g.off[1];}}
      else if(g.what==='pen'){live.pn={x:p.x+g.off[0],y:p.y+g.off[1]};(g.path=g.path||[]).push([live.pn.x,live.pn.y]);}
      place();};
    live.onUp=function(g,p){var at={x:p.x+(g.off?g.off[0]:0),y:p.y+(g.off?g.off[1]:0)};
      if(g.what==='ruler'){
        if(fixedR()){}
        else if(perp&&live.stage===0){var f=proj(at);if(Math.hypot(at.x-f[0],at.y-f[1])<45){var c=(f[0]-foot[0])*ul[0]+(f[1]-foot[1])*ul[1];c=Math.max(-90,Math.min(90,c));
            live.rl={x:foot[0]+(c-LR/2)*ul[0],y:foot[1]+(c-LR/2)*ul[1],rot:norm360(th),sd:1};live.stage=1;snd.click&&snd.click();say('The ruler lies along the dark line. Now set the set square against it.','good');}
          else{home('ruler');no('Drop the ruler right on the dark line.');}}
        else if(!perp&&live.stage===1){var d0=(at.x-live.c0[0])*ul[0]+(at.y-live.c0[1])*ul[1];if(Math.abs(d0)<45){
            live.rl={x:live.c0[0]-40*un[0],y:live.c0[1]-40*un[1],rot:norm360(th+90),sd:-1};live.stage=2;sqAt(0);snd.click&&snd.click();say('The ruler lies against the set square. Hold it still, and slide the set square up along it.','good');}
          else{home('ruler');no('Drop the ruler right against the set square\'s other edge.');}}
        else{home('ruler');no('First lay the set square on the dark line, one edge along it.');}
      }
      else if(g.what==='sq'){
        if(perp&&live.stage===1){var f2=proj(at);if(Math.hypot(at.x-f2[0],at.y-f2[1])<60){var t2=(f2[0]-foot[0])*ul[0]+(f2[1]-foot[1])*ul[1];if(Math.abs(t2)<6)t2=t2<0?-30:30;sqAt(Math.max(-140,Math.min(140,t2)));live.stage=2;snd.click&&snd.click();
            say('The set square sits on the ruler. Its upright edge doesn\'t pass through '+NMp+' yet. Slide it along the ruler.','good');}else home('sq');}
        else if(perp&&live.stage===0){home('sq');no('Lay the ruler along the dark line first. The set square slides along the ruler.');}
        else if(!perp&&live.stage===0){var f3=proj(at);if(Math.hypot(at.x-f3[0],at.y-f3[1])<60){var a3=(foot[0]-f3[0])*ul[0]+(foot[1]-f3[1])*ul[1];a3=Math.max(0.3*LEG,Math.min(0.75*LEG,a3));
            live.c0=[foot[0]-a3*ul[0],foot[1]-a3*ul[1]];live.sq={x:live.c0[0],y:live.c0[1],rot:norm360(th),t:0};live.stage=1;snd.click&&snd.click();say('One edge of the set square lies along the dark line. Now lay the ruler against its other edge.','good');}else home('sq');}
        else if(!perp&&live.stage===1){live.sq={x:live.c0[0],y:live.c0[1],rot:norm360(th),t:0};no('Keep the set square on the line. Lay the ruler against its other edge first.');}
        else if(live.stage===2){var want=perp?0:s;if(Math.abs(live.sq.t-want)<7){sqAt(want);live.stage=3;snd.click&&snd.click();say('Its edge passes right through '+NMp+'. Now draw along that edge with the pencil.','good');}
          else say(perp?'Keep sliding until the upright edge passes right through '+NMp+'.':'Keep sliding until the bottom edge passes right through '+NMp+'.');}
      }
      else if(g.what==='pen'){var path=g.path||[];home('pen');
        if(live.stage<3){no('First slide the set square so its edge passes through '+NMp+'. Then draw along the edge.');}
        else{var e0=perp?[foot[0],foot[1]]:[live.sq.x,live.sq.y],ed=perp?un:ul,lo=1e9,hi=-1e9;
          path.forEach(function(q){var w=[q[0]-e0[0],q[1]-e0[1]],al=w[0]*ed[0]+w[1]*ed[1],off=Math.abs(w[0]*ed[1]-w[1]*ed[0]);if(off<16&&al>-10&&al<LEG+10){lo=Math.min(lo,al);hi=Math.max(hi,al);}});
          if(hi-lo<LEG*0.45)no('Draw along the set square\'s edge: press the pencil at one end of the edge and drag it along to the other end.');
          else{var a0=perp?0:-10,a1=perp?Math.min(LEG,s+30):LEG+10,ln=[e0[0]+a0*ed[0],e0[1]+a0*ed[1],e0[0]+a1*ed[0],e0[1]+a1*ed[1]];
            el('line',{x1:ln[0],y1:ln[1],x2:ln[2],y2:ln[3],stroke:ORANGE,'stroke-width':5,'stroke-linecap':'round'},drawn);
            if(perp)sqMark(drawn,foot,[ul[0],ul[1]],[un[0],un[1]]);st.last=ln;snd.yes&&snd.yes();
            say('✅ '+(r.yes||(perp?'Your line passes through '+NMp+' and meets the dark line at a square corner: perpendicular.':'Your line passes through '+NMp+' and runs the same way as the dark line: parallel.')),'good');live.stage=4;nextRound();}}}
      if(live.rl){place();tell();}};
    svg.addEventListener('keydown',function(e){if(e.key!=='Enter'&&e.key!==' ')return;var t=e.target.closest&&e.target.closest('[data-grab]');if(!t)return;e.preventDefault();
      var w=t.getAttribute('data-grab'),C=function(x,y){return {x:x,y:y};};
      if(w==='ruler'&&perp&&live.stage===0)live.onUp({what:'ruler'},C(foot[0],foot[1]));
      else if(w==='ruler'&&!perp&&live.stage===1)live.onUp({what:'ruler'},C(live.c0[0],live.c0[1]));
      else if(w==='sq'&&live.stage<2)live.onUp({what:'sq'},perp?C(foot[0]+40*ul[0],foot[1]+40*ul[1]):C(foot[0],foot[1]));
      else if(w==='sq'&&live.stage===2){sqAt(perp?0:s);live.onUp({what:'sq'},C(live.sq.x,live.sq.y));}
      else if(w==='pen'&&live.stage===3){var e0=perp?[foot[0],foot[1]]:[live.sq.x,live.sq.y],ed=perp?un:ul,pts=[];for(var k=0;k<=10;k++)pts.push([e0[0]+ed[0]*LEG*k/10,e0[1]+ed[1]*LEG*k/10]);live.onUp({what:'pen',path:pts},C(0,0));}});
  }

  /* ═══ band: a rubber band on a geoboard, marked and named like a real drawing (16.04) ═══
     round = { pts:[[c,r]×4] (pins: column, row; row 0 at the top), drag:true (the corners can be moved), goal:'trap1'|
     'rhomb'|'none'|'two', names:true, task, yes }. Porter (1 Dec 2026): the student uses the real things, no remote.
     · drag a corner of the rubber band from pin to pin;
     · mark the lot from the tray: arrow marks onto parallel sides, little squares onto right angles, tick marks onto the
       sides when all 4 are equal (drag a mark off to take it back);
     · test with the tools: the set square dropped on a corner fits or doesn't; the compass dropped on a side opens to it,
       then dropped on another side fits it or doesn't (drop it off the board to close it);
     · hang name cards on the lot's signpost: the best name on the big top sign, every other name that fits below.
     Hanging the top sign (or ✓ Check my lot) checks the marks, the goal and the names. */
  var GS=36,GX=50,GY=26,GC=11,GR=7,BW=680,BH=392;
  var NAMES=[['quadrilateral','Quadrilateral'],['trapezoid','Trapezoid'],['parallelogram','Parallelogram'],['rectangle','Rectangle'],['rhombus','Rhombus'],['square','Square']];
  var NEEDS={quadrilateral:'4 sides',trapezoid:'at least one pair of parallel sides',parallelogram:'two pairs of parallel sides',rectangle:'4 right angles',rhombus:'4 equal sides',square:'4 right angles and 4 equal sides'};
  function gp(q){return [GX+q[0]*GS,GY+q[1]*GS];}
  function clues(P){var V=[0,1,2,3].map(function(i){var a=P[i],b=P[(i+1)%4];return [b[0]-a[0],b[1]-a[1]];});
    function par(u,v){return u[0]*v[1]-u[1]*v[0]===0;}
    var pp=[par(V[0],V[2]),par(V[1],V[3])],partner=[pp[0],pp[1],pp[0],pp[1]],pairs=(pp[0]?1:0)+(pp[1]?1:0),right=[];
    for(var i=0;i<4;i++){var u=V[(i+3)%4],v=V[i];right.push(u[0]*v[0]+u[1]*v[1]===0);}
    var L=V.map(function(v){return v[0]*v[0]+v[1]*v[1];}),eq=L.every(function(x){return x===L[0];}),nr=right.filter(Boolean).length;
    var nm={quadrilateral:true,trapezoid:pairs>=1,parallelogram:pairs===2,rectangle:pairs===2&&nr===4,rhombus:eq,square:eq&&nr===4};
    var best=['square','rectangle','rhombus','parallelogram','trapezoid','quadrilateral'].filter(function(k){return nm[k];})[0];
    return {pairs:pairs,partner:partner,right:right,nr:nr,eq:eq,L:L,nm:nm,best:best};}
  function simple(P){function o(p,q,r){var v=(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);return v>0?1:v<0?-1:0;}
    function seg(a,b,c,d){return o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0;}
    for(var i=0;i<4;i++){if(o(P[(i+3)%4],P[i],P[(i+1)%4])===0)return false;}
    return !seg(P[0],P[1],P[2],P[3])&&!seg(P[1],P[2],P[3],P[0]);}
  var GOAL={trap1:function(c){return c.pairs===1?'':c.pairs===0?'No two sides run the same way yet. Drag a corner so one pair of sides is parallel.':'Both pairs of sides are parallel now: that is a parallelogram. Keep just one pair.';},
    rhomb:function(c){return !c.eq?'The four sides are not all the same length yet. Test them with the compass.':c.nr===4?'Four equal sides and four square corners: that is a square. Push it over so the corners are not square.':'';},
    none:function(c){return c.pairs===0?'':'One pair of sides still runs the same way. Drag a corner so no two sides are parallel.';},
    two:function(c){return c.nr===2?'':'Your lot has '+c.nr+' right angle'+(c.nr===1?'':'s')+'. It needs exactly 2.';}};
  function drawBand(){
    fresh();var r=cur();svg.setAttribute('viewBox','0 0 '+BW+' '+BH);svg.style.maxWidth='720px';
    el('rect',{x:GX-24,y:GY-18,width:(GC-1)*GS+48,height:(GR-1)*GS+36,rx:10,fill:'#d9b98a',stroke:'#8a6a2a','stroke-width':2},svg);
    for(var c=0;c<GC;c++)for(var q=0;q<GR;q++){var p0=gp([c,q]);el('circle',{cx:p0[0],cy:p0[1],r:3.5,fill:'#5a3a18'},svg);}
    var bandG=el('g',{},svg),marksG=el('g',{},svg);
    function poly(P,par){el('polygon',{points:P.map(gp).map(function(p){return p.join(',');}).join(' '),fill:'rgba(224,112,58,.18)',stroke:ORANGE,'stroke-width':4,'stroke-linejoin':'round'},par);}
    if(st.done||st.r>=RS.length){doneView(RS.length>1?'Every lot is done. ✓':'Done. ✓');var z=RS[RS.length-1];if(z)poly(st.last||z.pts,bandG);return;}
    roundEl.textContent=RS.length>1?'Lot '+(st.r+1)+' of '+RS.length:'';todo.innerHTML=r.task||'';
    hand.textContent='✋ '+(r.drag?'Drag a corner of the rubber band to another pin. ':'')+'Mark the lot: arrows on parallel sides, little squares on right angles, and ticks on the sides if all 4 are equal. '
      +'Drop the set square on a corner to test it. Drop the compass on one side, then on another, to compare them.'+(r.names?' Then hang name cards on the signpost: the best name on the big top sign.':'');
    svg.setAttribute('aria-label','A geoboard with a four-sided rubber band, a tray of marks, a set square, a compass'+(r.names?', name cards and a signpost':''));
    if(!live.P)live.P=r.pts.map(function(q){return q.slice();});
    if(!live.A){live.A=[];live.S=[];live.T=[];live.comp=null;live.top=null;live.also=[null,null,null,null,null];}
    function sides(){return [0,1,2,3].map(function(i){var a=gp(live.P[i]),b=gp(live.P[(i+1)%4]);return [a[0],a[1],b[0],b[1]];});}
    function dseg(p,s){var dx=s[2]-s[0],dy=s[3]-s[1],t=Math.max(0,Math.min(1,((p.x-s[0])*dx+(p.y-s[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(s[0]+t*dx-p.x,s[1]+t*dy-p.y);}
    function nearSide(p,lim){var b=-1,bd=lim||30;sides().forEach(function(s,i){var d=dseg(p,s);if(d<bd){bd=d;b=i;}});return b;}
    function nearCorner(p,lim){var b=-1,bd=lim||30;live.P.forEach(function(q,i){var g=gp(q),d=Math.hypot(g[0]-p.x,g[1]-p.y);if(d<bd){bd=d;b=i;}});return b;}
    /* the tray, the tools, the cards and the signpost */
    var TY=286;el('rect',{x:8,y:TY-22,width:250,height:44,rx:8,fill:'#fff',stroke:'#c9b48a','stroke-width':2},svg);
    el('text',{x:14,y:TY-8,'font-size':10,fill:'#5a6478'},svg).textContent='marks';
    var ta=el('g',{'data-grab':'newa',tabindex:'0',role:'button','aria-label':'an arrow mark: drag it onto a side that has a parallel partner'},svg);
    el('rect',{x:40,y:TY-14,width:40,height:28,fill:'transparent'},ta);el('path',{d:'M52 '+(TY-8)+' L66 '+TY+' L52 '+(TY+8),fill:'none',stroke:BLUE,'stroke-width':3.5,'class':'lb-ring'},ta);
    var ts=el('g',{'data-grab':'news',tabindex:'0',role:'button','aria-label':'a little square mark: drag it onto a right angle'},svg);
    el('rect',{x:100,y:TY-14,width:40,height:28,fill:'transparent'},ts);el('path',{d:'M112 '+(TY-9)+' L112 '+(TY+7)+' L128 '+(TY+7),fill:'none',stroke:RED,'stroke-width':3,'class':'lb-ring'},ts);
    var tt=el('g',{'data-grab':'newt',tabindex:'0',role:'button','aria-label':'a tick mark: drag it onto a side when all four sides are equal'},svg);
    el('rect',{x:160,y:TY-14,width:40,height:28,fill:'transparent'},tt);el('line',{x1:180,y1:TY-10,x2:180,y2:TY+10,stroke:'#2DB87A','stroke-width':4,'class':'lb-ring'},tt);
    el('text',{x:206,y:TY+4,'font-size':9,fill:'#5a6478'},svg).textContent='← drag';
    var sqG=setSquare(svg,46),HS={x:290,y:TY+18};if(!live.sq)live.sq={x:HS.x,y:HS.y,rot:0};
    var cpG=el('g',{'data-grab':'comp',tabindex:'0',role:'button','aria-label':'the compass: drop it on a side to open it to that side, then on another side to compare'},svg);var HC={x:390,y:TY+16};if(!live.cp)live.cp={x:HC.x,y:HC.y};
    var cardsG=el('g',{},svg),postG=el('g',{},svg),ghost=null;
    var SX=474,SW=196,TOP={x:SX,y:22,w:SW,h:46},SM=[0,1,2,3,4].map(function(k){return {x:SX+14,y:96+k*34,w:SW-28,h:28};});
    function drawPost(){postG.innerHTML='';if(!r.names)return;
      el('rect',{x:SX+SW/2-5,y:20,width:10,height:262,fill:'#8a5a32'},postG);
      el('rect',{x:TOP.x,y:TOP.y,width:TOP.w,height:TOP.h,rx:6,fill:live.top?'#0E2A4A':'#F4E6C3',stroke:'#5a3a18','stroke-width':2.5,'data-slot':'top'},postG);
      el('text',{x:TOP.x+TOP.w/2,y:TOP.y+29,'text-anchor':'middle','font-size':live.top?18:12,fill:live.top?'#fff':'#8a6a2a'},postG).textContent=live.top?lab(live.top):'best name';
      SM.forEach(function(s,k){el('rect',{x:s.x,y:s.y,width:s.w,height:s.h,rx:5,fill:live.also[k]?'#FFF6DC':'#efe3c6',stroke:'#8a6a2a','stroke-width':1.5,'stroke-dasharray':live.also[k]?'':'4 3','data-slot':k},postG);
        if(live.also[k]){var g=el('g',{'data-grab':'card','data-name':live.also[k],'data-from':k,tabindex:'0',role:'button','aria-label':'name card '+live.also[k]},postG);
          el('rect',{x:s.x,y:s.y,width:s.w,height:s.h,rx:5,fill:'transparent'},g);el('text',{x:s.x+s.w/2,y:s.y+19,'text-anchor':'middle','font-size':13,fill:NAVY},g).textContent=lab(live.also[k]);}
        else el('text',{x:s.x+s.w/2,y:s.y+18,'text-anchor':'middle','font-size':10,fill:'#a08a5a'},postG).textContent='also called';});
      if(live.top){var gt=el('g',{'data-grab':'card','data-name':live.top,'data-from':'top',tabindex:'0',role:'button','aria-label':'name card '+live.top+' on the top sign'},postG);el('rect',{x:TOP.x,y:TOP.y,width:TOP.w,height:TOP.h,fill:'transparent'},gt);}}
    function lab(n){for(var i=0;i<NAMES.length;i++)if(NAMES[i][0]===n)return NAMES[i][1];return n;}
    function used(n){return live.top===n||live.also.indexOf(n)>=0;}
    function drawCards(){cardsG.innerHTML='';if(!r.names)return;el('text',{x:10,y:332,'font-size':10,fill:'#5a6478'},cardsG).textContent='name cards: drag one onto the signpost';
      NAMES.forEach(function(n,i){if(used(n[0]))return;var x=8+i*112,y=340;var g=el('g',{'data-grab':'card','data-name':n[0],'data-from':'tray',tabindex:'0',role:'button','aria-label':'name card '+n[1]+': drag it onto the signpost'},cardsG);
        el('rect',{x:x,y:y,width:104,height:30,rx:6,fill:'#FFF6DC',stroke:'#8a6a2a','stroke-width':2,'class':'lb-ring'},g);el('text',{x:x+52,y:y+20,'text-anchor':'middle','font-size':13,fill:NAVY},g).textContent=n[1];});}
    function placeTools(){sqG.setAttribute('transform','translate('+live.sq.x+' '+live.sq.y+') rotate('+(-live.sq.rot)+')');
      cpG.innerHTML='';var C=live.comp,x=live.cp.x,y=live.cp.y,leg=[0,1];
      if(C&&C.at!=null){var s=sides()[C.at],dx=s[2]-s[0],dy=s[3]-s[1],Ls=Math.hypot(dx,dy),ux=dx/Ls,uy=dy/Ls,w=C.w;
        var a=[s[0],s[1]],b=[s[0]+ux*w,s[1]+uy*w],top=[(a[0]+b[0])/2-uy*w*0.35,(a[1]+b[1])/2+ux*w*0.35];
        if(top[1]>(a[1]+b[1])/2&&Math.abs(uy)<0.9)top=[(a[0]+b[0])/2+uy*w*0.35,(a[1]+b[1])/2-ux*w*0.35];
        el('line',{x1:top[0],y1:top[1],x2:a[0],y2:a[1],stroke:'#555','stroke-width':3},cpG);el('line',{x1:top[0],y1:top[1],x2:b[0],y2:b[1],stroke:'#555','stroke-width':3},cpG);
        el('circle',{cx:top[0],cy:top[1],r:6,fill:'#c9a227',stroke:'#555','stroke-width':1.5,'class':'lb-ring'},cpG);el('circle',{cx:b[0],cy:b[1],r:3.5,fill:C.fit===false?RED:'#555'},cpG);
        el('circle',{cx:top[0],cy:top[1],r:16,fill:'transparent'},cpG);return;}
      el('line',{x1:x,y1:y-22,x2:x-12,y2:y+12,stroke:'#555','stroke-width':3},cpG);el('line',{x1:x,y1:y-22,x2:x+12,y2:y+12,stroke:'#555','stroke-width':3},cpG);
      el('circle',{cx:x,cy:y-22,r:6,fill:'#c9a227',stroke:'#555','stroke-width':1.5,'class':'lb-ring'},cpG);el('rect',{x:x-16,y:y-30,width:32,height:46,fill:'transparent'},cpG);
      el('text',{x:x,y:y+26,'text-anchor':'middle','font-size':9,fill:'#5a6478'},cpG).textContent='compass';}
    function markPath(i){var P=live.P.map(gp),n=4,b=P[i],a=P[(i+3)%n],c2=P[(i+1)%n],u1=[a[0]-b[0],a[1]-b[1]],u2=[c2[0]-b[0],c2[1]-b[1]],l1=Math.hypot(u1[0],u1[1]),l2=Math.hypot(u2[0],u2[1]),k=12;
      u1=[u1[0]/l1,u1[1]/l1];u2=[u2[0]/l2,u2[1]/l2];return 'M'+(b[0]+u1[0]*k)+' '+(b[1]+u1[1]*k)+' L'+(b[0]+u1[0]*k+u2[0]*k)+' '+(b[1]+u1[1]*k+u2[1]*k)+' L'+(b[0]+u2[0]*k)+' '+(b[1]+u2[1]*k);}
    function paint(){bandG.innerHTML='';poly(live.P,bandG);
      if(r.drag)live.P.forEach(function(q,i){var p=gp(q),g=el('g',{'data-grab':'corner','data-i':i,tabindex:'0',role:'button','aria-label':'a corner of the rubber band: drag it to another pin'},bandG);
        el('circle',{cx:p[0],cy:p[1],r:10,fill:'#fff',stroke:ORANGE,'stroke-width':3,'class':'lb-ring'},g);});
      marksG.innerHTML='';var S=sides();
      live.A.forEach(function(i){var s=S[i],mx=(s[0]+s[2])/2,my=(s[1]+s[3])/2,a=Math.atan2(s[3]-s[1],s[2]-s[0]);if(Math.cos(a)<-1e-6||(Math.abs(Math.cos(a))<1e-6&&Math.sin(a)>0))a+=Math.PI;
        var g=el('g',{'data-grab':'arrow','data-i':i,tabindex:'0',role:'button','aria-label':'an arrow mark on a side: drag it off to take it back'},marksG);
        el('path',{d:'M'+(mx-8*Math.cos(a-0.6))+' '+(my-8*Math.sin(a-0.6))+' L'+mx+' '+my+' L'+(mx-8*Math.cos(a+0.6))+' '+(my-8*Math.sin(a+0.6)),fill:'none',stroke:BLUE,'stroke-width':3.5},g);el('circle',{cx:mx,cy:my,r:9,fill:'transparent'},g);});
      live.T.forEach(function(i){var s=S[i],x=s[0]+(s[2]-s[0])*0.3,y=s[1]+(s[3]-s[1])*0.3,L=Math.hypot(s[2]-s[0],s[3]-s[1]),nx=-(s[3]-s[1])/L*7,ny=(s[2]-s[0])/L*7;
        var g=el('g',{'data-grab':'tick','data-i':i,tabindex:'0',role:'button','aria-label':'a tick mark on a side: drag it off to take it back'},marksG);
        el('line',{x1:x-nx,y1:y-ny,x2:x+nx,y2:y+ny,stroke:'#2DB87A','stroke-width':3.5},g);el('circle',{cx:x,cy:y,r:9,fill:'transparent'},g);});
      live.S.forEach(function(i){var g=el('g',{'data-grab':'sqm','data-i':i,tabindex:'0',role:'button','aria-label':'a little square on a corner: drag it off to take it back'},marksG);
        el('path',{d:markPath(i),fill:'none',stroke:RED,'stroke-width':3},g);var q=gp(live.P[i]);el('circle',{cx:q[0],cy:q[1],r:10,fill:'transparent'},g);});
      drawPost();drawCards();placeTools();}
    paint();
    function clearMarks(){live.A=[];live.S=[];live.T=[];live.comp=null;live.cp={x:HC.x,y:HC.y};live.sq={x:HS.x,y:HS.y,rot:0};}
    live.onMove=function(g,p){var w=g.what;
      if(w==='corner'){var i=+g.el.getAttribute('data-i'),T=live.P.map(gp);T[i]=[p.x,p.y];bandG.querySelector('polygon').setAttribute('points',T.map(function(q){return q.join(',');}).join(' '));
        var cc=bandG.querySelectorAll('[data-grab="corner"] circle')[i];cc.setAttribute('cx',p.x);cc.setAttribute('cy',p.y);return;}
      if(w==='sq'){if(!g.off)g.off=[live.sq.x-g.p0.x,live.sq.y-g.p0.y];live.sq={x:p.x+g.off[0],y:p.y+g.off[1],rot:0};placeTools();return;}
      if(w==='comp'){live.comp=live.comp&&live.comp.w?{w:live.comp.w}:null;live.cp={x:p.x,y:p.y+22};placeTools();return;}
      if(!ghost){ghost=el('g',{'pointer-events':'none'},svg);
        if(w==='card'){var nm=g.el.getAttribute('data-name');el('rect',{x:-52,y:-15,width:104,height:30,rx:6,fill:'#FFF6DC',stroke:'#8a6a2a','stroke-width':2},ghost);el('text',{x:0,y:5,'text-anchor':'middle','font-size':13,fill:NAVY},ghost).textContent=lab(nm);g.el.setAttribute('opacity',0.3);}
        else el('path',{d:w==='newa'||w==='arrow'?'M-5 -7 L6 0 L-5 7':w==='news'||w==='sqm'?'M-7 -7 L-7 7 L7 7':'M0 -9 L0 9',fill:'none',stroke:w==='newa'||w==='arrow'?BLUE:w==='news'||w==='sqm'?RED:'#2DB87A','stroke-width':3.5},ghost);}
      ghost.setAttribute('transform','translate('+p.x+' '+p.y+')');};
    live.onUp=function(g,p){if(ghost){ghost.remove();ghost=null;}var w=g.what,k;
      if(w==='corner'){var i=+g.el.getAttribute('data-i'),c=[Math.max(0,Math.min(GC-1,Math.round((p.x-GX)/GS))),Math.max(0,Math.min(GR-1,Math.round((p.y-GY)/GS)))],N=live.P.map(function(q){return q.slice();});N[i]=c;
        if(!simple(N)){paint();return no('The rubber band would cross itself or lie flat along a line there. Try another pin.');}
        var moved=N[i][0]!==live.P[i][0]||N[i][1]!==live.P[i][1];live.P=N;if(moved){snd.click&&snd.click();clearMarks();say('');}paint();return;}
      if(w==='newa'||w==='arrow'){k=nearSide(p);if(w==='arrow')live.A.splice(live.A.indexOf(+g.el.getAttribute('data-i')),1);if(k>=0&&live.A.indexOf(k)<0){live.A.push(k);snd.click&&snd.click();}paint();return;}
      if(w==='newt'||w==='tick'){k=nearSide(p);if(w==='tick')live.T.splice(live.T.indexOf(+g.el.getAttribute('data-i')),1);if(k>=0&&live.T.indexOf(k)<0){live.T.push(k);snd.click&&snd.click();}paint();return;}
      if(w==='news'||w==='sqm'){k=nearCorner(p);if(w==='sqm')live.S.splice(live.S.indexOf(+g.el.getAttribute('data-i')),1);if(k>=0&&live.S.indexOf(k)<0){live.S.push(k);snd.click&&snd.click();}paint();return;}
      if(w==='sq'){k=nearCorner(p,34);if(k<0){live.sq={x:HS.x,y:HS.y,rot:0};placeTools();return;}
        var Q=live.P.map(gp),b=Q[k],a=Q[(k+3)%4],c3=Q[(k+1)%4],d1=Math.atan2(-(a[1]-b[1]),a[0]-b[0])*180/Math.PI,d2=Math.atan2(-(c3[1]-b[1]),c3[0]-b[0])*180/Math.PI;
        live.sq={x:b[0],y:b[1],rot:norm360((norm360(d2-d1)<180)?d1:d2)};placeTools();snd.click&&snd.click();
        var fit=clues(live.P).right[k];say(fit?'The set square fits this corner exactly: a right angle.':'The set square doesn\'t fit this corner: one side leaves its edge.',fit?'good':'');return;}
      if(w==='comp'){k=nearSide(p,34);var Ls=clues(live.P).L;
        if(k<0){live.comp=null;live.cp={x:HC.x,y:HC.y};placeTools();say('The compass is closed and back in the tray.');return;}
        snd.click&&snd.click();var len=Math.sqrt(Ls[k])*GS;
        if(!live.comp||!live.comp.w){live.comp={w:len,at:k,fit:null,L2:Ls[k]};say('The compass is open to this side. Now drop it on another side to compare.','good');}
        else{var same=live.comp.L2===Ls[k];live.comp={w:live.comp.w,at:k,fit:same,L2:live.comp.L2};
          say(same?'The compass fits this side exactly: the two sides are the same length.':(Ls[k]>live.comp.L2?'The compass doesn\'t reach the end: this side is longer.':'The compass reaches past the end: this side is shorter.'),same?'good':'');}
        placeTools();return;}
      if(w==='card'){var nm=g.el.getAttribute('data-name'),from=g.el.getAttribute('data-from');g.el.setAttribute('opacity',1);
        function inR(s){return p.x>=s.x-6&&p.x<=s.x+s.w+6&&p.y>=s.y-6&&p.y<=s.y+s.h+6;}
        if(from==='top')live.top=null;else if(from!=='tray')live.also[+from]=null;
        if(r.names&&inR(TOP)){if(live.top&&live.also.indexOf(null)>=0)live.also[live.also.indexOf(null)]=live.top;live.top=nm;snd.click&&snd.click();paint();check();return;}
        for(var s2=0;s2<SM.length;s2++)if(r.names&&inR(SM[s2])){live.also[s2]=nm;snd.click&&snd.click();break;}
        paint();return;}};
    var b0=document.createElement('button');b0.type='button';b0.className='ok-btn';b0.textContent='✓ Check my lot';choices.appendChild(b0);b0.onclick=check;
    function check(){var C=clues(live.P),miss,extra;
      extra=live.A.filter(function(i){return !C.partner[i];}).length;miss=C.partner.filter(function(x,i){return x&&live.A.indexOf(i)<0;}).length;
      if(extra)return no('An arrow sits on a side with no parallel partner. Which side across from it runs the same way?');
      if(miss)return no(miss===1?'One side with a parallel partner has no arrow yet.':miss+' sides with a parallel partner have no arrow yet. Compare each side with the side across from it.');
      extra=live.S.filter(function(i){return !C.right[i];}).length;miss=C.right.filter(function(x,i){return x&&live.S.indexOf(i)<0;}).length;
      if(extra)return no('A little square sits on a corner that is not a right angle. Test it with the set square.');
      if(miss)return no(miss===1?'One right angle has no little square yet. Test every corner with the set square.':miss+' right angles have no little square yet. Test every corner with the set square.');
      if(C.eq&&live.T.length<4)return no('All 4 sides are the same length. Put a tick on every side.');
      if(!C.eq&&live.T.length)return no('Ticks go on the sides only when all 4 are the same length. Compare the sides with the compass.');
      if(r.goal){var m=GOAL[r.goal](C);if(m)return no(m);}
      if(!r.names){snd.click&&snd.click();return finish(C);}
      if(!live.top)return no('The marks are right. Now hang the best name on the big sign at the top of the post, and every other name that fits below it.');
      var on=live.also.concat([live.top]).filter(Boolean);
      var bad=on.filter(function(n){return !C.nm[n];});if(bad.length)return no('This lot is not a '+bad[0]+': a '+bad[0]+' needs '+NEEDS[bad[0]]+'. Take that card off the post.');
      var lack=NAMES.filter(function(n){return C.nm[n[0]]&&on.indexOf(n[0])<0;});if(lack.length)return no('One more name fits. A '+lack[0][0]+' needs '+NEEDS[lack[0][0]]+'. Does this lot have that? Hang it on the post.');
      if(live.top!==C.best)return no('Every card on the post fits, but '+lab(live.top)+' isn\'t the best name. Put the name that tells the most on the top sign.');
      snd.yes&&snd.yes();finish(C);}
    function finish(C){st.last=live.P.map(function(q){return q.slice();});
      say('✅ '+(r.yes||(r.names?'Best name: '+C.best+'.':'That lot has what it needs.')),'good');nextRound();}
  }
  /* ═══ fold (16.05): a paper shape folded along a line the student drags ═══
     round = { pts:[[x,y],…] (the paper, board units; one simple polygon), task, yes, name,
               given:[x1,y1,x2,y2] (a pencil line someone drew on the paper: the claim to test) }
     Press beside the paper and drag a fold line across it. Let go: the line settles onto the nearest true fold (a line
     through two of the paper's corners, side middles or its middle point, if one is close), and the paper folds over it.
     The student looks and decides with the answer buttons: "They match: crease it" (a crease stays, dashed) or "Paper
     sticks out: unfold it". A round with a pencil line ends when that line is folded and judged; a counting round ends
     with ✓ Check my creases (every line of symmetry creased, or at least 2 folds tried when there are none) and the
     count, typed. The board never names the answer: the folded paper shows it, the student decides. */
  function polyArea(P){var a=0;for(var i=0;i<P.length;i++){var p=P[i],q=P[(i+1)%P.length];a+=p[0]*q[1]-q[0]*p[1];}return a/2;}
  function polyMid(P){var A=polyArea(P),cx=0,cy=0;for(var i=0;i<P.length;i++){var p=P[i],q=P[(i+1)%P.length],f=p[0]*q[1]-q[0]*p[1];cx+=(p[0]+q[0])*f;cy+=(p[1]+q[1])*f;}return [cx/(6*A),cy/(6*A)];}
  /* a fold line: through point a, unit direction d; n = the unit normal */
  function fline(a,b){var dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);if(dx<-1e-9||(Math.abs(dx)<1e-9&&dy<0)){dx=-dx;dy=-dy;}return {a:a,d:[dx/L,dy/L],n:[-dy/L,dx/L]};}
  function fside(F,p){return (p[0]-F.a[0])*F.n[0]+(p[1]-F.a[1])*F.n[1];}
  function fmirror(F,p,s){var k=fside(F,p)*(1-(s==null?-1:s));return [p[0]-k*F.n[0],p[1]-k*F.n[1]];}
  function fsame(F,G){var ang=Math.abs(F.d[0]*G.n[0]+F.d[1]*G.n[1]);return ang<0.02&&Math.abs(fside(F,G.a))<1.5;}
  /* the part of polygon P on one side of the fold (Sutherland-Hodgman against one half-plane) */
  function fclip(P,F,sg){var out=[];for(var i=0;i<P.length;i++){var p=P[i],q=P[(i+1)%P.length],sp=sg*fside(F,p),sq=sg*fside(F,q);
      if(sp>=0)out.push(p);if((sp>=0)!==(sq>=0)){var t=sp/(sp-sq);out.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])]);}}return out;}
  /* does folding along F lay the paper exactly on itself? (every corner lands on a corner, in the same order) */
  function fmatch(P,F){var n=P.length,M=P.map(function(p){return fmirror(F,p);});
    function at(q){for(var j=0;j<n;j++)if(Math.hypot(P[j][0]-q[0],P[j][1]-q[1])<0.8)return j;return -1;}
    var idx=M.map(at);if(idx.indexOf(-1)>=0)return false;
    for(var i=0;i<n;i++){var a=idx[i],b=idx[(i+1)%n];if(!((a+1)%n===b||(b+1)%n===a))return false;}return true;}
  /* every fold worth settling onto: lines through two key points that cut the paper into two real parts */
  function fcands(P){var K=P.map(function(p){return p.slice();}),n=P.length,A=Math.abs(polyArea(P)),out=[];
    for(var i=0;i<n;i++){var q=P[(i+1)%n];K.push([(P[i][0]+q[0])/2,(P[i][1]+q[1])/2]);}K.push(polyMid(P));
    for(var a=0;a<K.length;a++)for(var b=a+1;b<K.length;b++){if(Math.hypot(K[a][0]-K[b][0],K[a][1]-K[b][1])<4)continue;var F=fline(K[a],K[b]);
      if(out.some(function(G){return fsame(F,G);}))continue;
      var h1=Math.abs(polyArea(fclip(P,F,1))),h2=Math.abs(polyArea(fclip(P,F,-1)));if(Math.min(h1,h2)<A*0.04)continue;
      F.sym=fmatch(P,F);out.push(F);}
    return out;}
  function drawFold(){
    fresh();var r=cur();
    var PAPER='#F4E6C3',BACK='#E2C27E',EDGE='#8a6a2a';
    function polyEl(P,par,at){return el('polygon',Object.assign({points:P.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' ')},at),par);}
    function ends(F,pad){var P=r.pts,lo=1e9,hi=-1e9;P.forEach(function(p){var t=(p[0]-F.a[0])*F.d[0]+(p[1]-F.a[1])*F.d[1];lo=Math.min(lo,t);hi=Math.max(hi,t);});
      lo-=pad;hi+=pad;return [F.a[0]+F.d[0]*lo,F.a[1]+F.d[1]*lo,F.a[0]+F.d[0]*hi,F.a[1]+F.d[1]*hi];}
    if(st.done||st.r>=RS.length){doneView(RS.length>1?'Every shape is folded. ✓':'Folded. ✓');var z=RS[RS.length-1];
      if(z){polyEl(z.pts,svg,{fill:PAPER,stroke:EDGE,'stroke-width':2.5,'stroke-linejoin':'round'});
        (st.lastCreases||[]).forEach(function(c){el('line',{x1:c[0],y1:c[1],x2:c[2],y2:c[3],stroke:RED,'stroke-width':2.5,'stroke-dasharray':'7 5'},svg);});}return;}
    roundEl.textContent=RS.length>1?'Shape '+(st.r+1)+' of '+RS.length:'';todo.innerHTML=r.task||'';
    hand.textContent='✋ Press beside the paper and drag a fold line across it. Let go, and the paper folds along your line. '
      +(r.given?'The pencil line is the one to test.':'Try every way to fold it: up and down, across, and on a slant.');
    svg.setAttribute('aria-label','A paper shape'+(r.name?' ('+r.name+')':'')+' to fold along a line you drag across it');
    var P=r.pts,C=live.C||(live.C=fcands(P)),G=r.given?fline([r.given[0],r.given[1]],[r.given[2],r.given[3]]):null;
    if(G&&!C.some(function(F){return fsame(F,G);})){G.sym=fmatch(P,G);C.push(G);}
    if(!live.creases){live.creases=[];live.tried=[];live.fold=null;}
    root._lbFold={lines:C.filter(function(F){return F.sym;}).map(function(F){return ends(F,30);}),given:G?ends(G,30):null};
    var hit=el('rect',{x:0,y:0,width:W,height:Hh,fill:'transparent','data-grab':'fold',tabindex:'0',role:'button',
      'aria-label':'the paper: drag a fold line across it, or press Enter to fold along the next line through its corners and middles'},svg);
    var paperG=el('g',{'pointer-events':'none'},svg),creaseG=el('g',{'pointer-events':'none'},svg),penG=el('g',{'pointer-events':'none'},svg),drawG=el('g',{'pointer-events':'none'},svg);
    function paintFlat(){paperG.innerHTML='';polyEl(P,paperG,{fill:PAPER,stroke:EDGE,'stroke-width':2.5,'stroke-linejoin':'round'});
      creaseG.innerHTML='';live.creases.forEach(function(k){var e=ends(C[k],0);el('line',{x1:e[0],y1:e[1],x2:e[2],y2:e[3],stroke:RED,'stroke-width':2.5,'stroke-dasharray':'7 5'},creaseG);});
      penG.innerHTML='';if(G){var e=ends(G,8);el('line',{x1:e[0],y1:e[1],x2:e[2],y2:e[3],stroke:'#6b6f7a','stroke-width':1.6},penG);}}
    /* fold the smaller half over (s = 1 flat … −1 folded) */
    function paintFold(F,s){paperG.innerHTML='';creaseG.innerHTML='';penG.innerHTML='';
      var a=fclip(P,F,1),b=fclip(P,F,-1),mv=Math.abs(polyArea(a))<=Math.abs(polyArea(b))+0.5?a:b,stay=mv===a?b:a;
      polyEl(stay,paperG,{fill:PAPER,stroke:EDGE,'stroke-width':2.5,'stroke-linejoin':'round'});
      polyEl(mv.map(function(p){return fmirror(F,p,s);}),paperG,{fill:s<0?BACK:PAPER,'fill-opacity':s<0?0.6:1,stroke:s<0?BLUE:EDGE,'stroke-width':s<0?3:2.5,'stroke-linejoin':'round'});
      var e=ends(F,0);el('line',{x1:e[0],y1:e[1],x2:e[2],y2:e[3],stroke:EDGE,'stroke-width':1.5,'stroke-dasharray':'3 4'},paperG);}
    function snap(a,b){var D=fline(a,b),best=null;C.forEach(function(F,k){var ang=Math.acos(Math.min(1,Math.abs(F.d[0]*D.d[0]+F.d[1]*D.d[1])))*180/Math.PI;
        var m=polyMid(P),t=(m[0]-D.a[0])*D.d[0]+(m[1]-D.a[1])*D.d[1],q=[D.a[0]+D.d[0]*t,D.a[1]+D.d[1]*t],dist=Math.abs(fside(F,q));
        if(ang>10||dist>18)return;var sc=ang/10+dist/18;if(!best||sc<best.sc)best={k:k,sc:sc};});return best?best.k:-1;}
    function doFold(k){live.fold=k;if(live.tried.indexOf(k)<0)live.tried.push(k);snd.click&&snd.click();showChoices();
      var F=C[k],reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      say(live.creases.indexOf(k)>=0?'You creased this fold already. Look again, or unfold it and try another way.':'Folded. Look closely: does every edge and corner land on the other half, or does paper stick out?','');
      if(reduce){paintFold(F,-1);return;}var t0=null;
      (function step(ts){if(live.fold!==k)return;if(t0==null)t0=ts;var u=Math.min(1,(ts-t0)/520);paintFold(F,Math.cos(u*Math.PI));if(u<1)requestAnimationFrame(step);})(performance.now());}
    function unfold(){live.fold=null;paintFlat();showChoices();}
    var raw=null;
    live.onMove=function(g,p){if(g.what!=='fold'||live.fold!=null)return;if(!raw)raw=el('line',{stroke:NAVY,'stroke-width':2,'stroke-dasharray':'8 5'},drawG);
      raw.setAttribute('x1',g.p0.x);raw.setAttribute('y1',g.p0.y);raw.setAttribute('x2',p.x);raw.setAttribute('y2',p.y);};
    live.onUp=function(g,p){if(raw){raw.remove();raw=null;}if(g.what!=='fold')return;
      if(live.fold!=null)return no('The paper is folded. First decide: do the halves match, or does paper stick out?');
      var a=[g.p0.x,g.p0.y],b=[p.x,p.y];if(Math.hypot(b[0]-a[0],b[1]-a[1])<24)return;
      var F=fline(a,b),h1=Math.abs(polyArea(fclip(P,F,1))),h2=Math.abs(polyArea(fclip(P,F,-1)));
      if(Math.min(h1,h2)<1)return no('That line misses the paper. Drag it right across the shape.');
      var k=snap(a,b);if(k<0){F.sym=false;F.free=true;C.push(F);k=C.length-1;}doFold(k);};
    svg.addEventListener('keydown',function(e){var t=e.target.closest&&e.target.closest('[data-grab="fold"]');if(!t||(e.key!=='Enter'&&e.key!==' '))return;e.preventDefault();
      if(live.fold!=null)return;var nx=((live.kb==null?-1:live.kb)+1)%C.length;while(C[nx].free&&nx<C.length-1)nx++;live.kb=nx;doFold(nx);});
    function decide(match){var k=live.fold;if(k==null)return no('Fold the paper first: drag a fold line across it.');var F=C[k];
      if(match!==F.sym){return no(match?'Look again: some paper sticks out past the other half. The halves don\'t match exactly.'
                                       :'Look again: every edge and corner lands on the other half. Nothing sticks out.');}
      snd.yes&&snd.yes();
      if(match&&live.creases.indexOf(k)<0)live.creases.push(k);
      var isGiven=G&&fsame(F,G);unfold();
      if(r.given){if(isGiven)return finish(r.yes||(F.sym?'The halves match exactly: the pencil line is a line of symmetry.':'Paper sticks out: the pencil line is not a line of symmetry.'));
        return say(match?'Creased. Now fold on the pencil line, the one to test.':'Unfolded. Now fold on the pencil line, the one to test.','good');}
      say(match?'Creased: a line of symmetry. Is there another fold that matches?':'Unfolded. That fold is not a line of symmetry.',match?'good':'');}
    function finish(t){st.lastCreases=live.creases.map(function(k){return ends(C[k],0);});say('✅ '+t,'good');nextRound();}
    var asked=false;
    function showChoices(){choices.innerHTML='';
      if(live.fold!=null){[['They match: crease it',true],['Paper sticks out: unfold it',false]].forEach(function(c){var b=document.createElement('button');b.type='button';b.className='ok-btn';b.textContent=c[0];b.onclick=function(){decide(c[1]);};choices.appendChild(b);});return;}
      if(r.given)return;var b=document.createElement('button');b.type='button';b.className='ok-btn';b.textContent='✓ Check my creases';choices.appendChild(b);
      b.onclick=function(){var need=C.filter(function(F){return F.sym;}).length,have=live.creases.length;
        if(!need&&live.tried.length<2)return no('Try at least two different folds before you decide.');
        if(have<need)return no(have?'Another fold makes the halves match too. Have you tried every way: up and down, across, and on a slant?':'Some fold makes the halves match. Try every way: up and down, across, and on a slant.');
        say(need?'Every line of symmetry is creased. Now count them.':'No fold you tried makes the halves match. Now write how many lines of symmetry.','good');if(asked)return;asked=true;
        askRow(asksEl,st,save,'f'+st.r,r.q||'Lines of symmetry:',String(need),'',function(){asksEl.innerHTML='';finish(r.yes||(need===1?'1 line of symmetry.':need+' lines of symmetry.'));},
          need?'Count the dashed creases.':'No fold matched, so how many lines of symmetry?',r.m,say);};}
    if(live.fold!=null){paintFold(C[live.fold],-1);showChoices();}else{paintFlat();showChoices();}
  }
  /* ═══ mirror (16.06): grid paper with a dashed line of symmetry; shade squares, fold the paper on the line to check ═══
     round = { cols, rows, line:{v:k} (up and down, between columns k−1 and k) | {h:k} (across, between rows k−1 and k)
               | {d:1} (slanted, from the top left corner to the bottom right; a square grid), given:[[row,col],…] (the
               half already shaded, fixed), pre:[[row,col],…] (squares someone else shaded on the open side: they can be
               erased), judge:true (nothing to shade: fold, then answer Symmetrical / Not symmetrical; sym:true|false),
               q, a (a number to type after the figure is right), task, yes }
     Click a square on the open side to shade it, click again to erase; drag across squares to shade (or erase) a row.
     Press on the dashed line outside the grid and drag along it: the done half folds over onto the open half (it is
     see-through, so squares that land on each other show darker, and squares without a partner stand alone). Click the
     paper to unfold it. ✓ Check my figure: every square has its partner. The board never shades for the student. */
  function drawMirror(){
    fresh();var r=cur();
    var n=r.cols,m=r.rows,L=r.line||{v:Math.floor(n/2)},cs=Math.min(30,Math.floor(380/n),Math.floor((Hh-50)/m)),
      X0=Math.round((W-n*cs)/2),Y0=Math.round((Hh-m*cs)/2),PAPER='#FFFDF6',INK='#6B3FA0',PEN='#2f6f8c';
    function key(a){return a[0]+','+a[1];}
    function part(a){var q=a[0],c=a[1];if(L.d)return q===c?q+','+c:c+','+q;if(L.h!=null)return (2*L.h-1-q)+','+c;return q+','+(2*L.v-1-c);}
    function side(q,c){if(L.d)return q===c?0:(q>c?-1:1);if(L.h!=null)return q<L.h?-1:1;return c<L.v?-1:1;}
    function inGrid(k){var p=k.split(',').map(Number);return p[0]>=0&&p[0]<m&&p[1]>=0&&p[1]<n;}
    var G={};(r.given||[]).forEach(function(a){G[key(a)]=1;});
    var gs=(r.given&&r.given.length)?side(r.given[0][0],r.given[0][1]):-1;
    /* the line in board units, with tabs past the grid to grab */
    var ln=L.d?[X0-22,Y0-22,X0+n*cs+22,Y0+m*cs+22]:(L.h!=null?[X0-26,Y0+L.h*cs,X0+n*cs+26,Y0+L.h*cs]:[X0+L.v*cs,Y0-26,X0+L.v*cs,Y0+m*cs+26]);
    var lang=Math.atan2(ln[3]-ln[1],ln[2]-ln[0])*180/Math.PI;
    function cellAt(p){var c=Math.floor((p.x-X0)/cs),q=Math.floor((p.y-Y0)/cs);return (c>=0&&c<n&&q>=0&&q<m)?[q,c]:null;}
    function done(){return st.done||st.r>=RS.length;}
    if(done()){doneView(RS.length>1?'Every figure is finished. ✓':'Finished. ✓');}
    else{roundEl.textContent=RS.length>1?'Figure '+(st.r+1)+' of '+RS.length:'';todo.innerHTML=r.task||'';
      hand.textContent=r.judge?'✋ Press on the dashed line outside the grid and drag along it: the paper folds on the line. Click the paper to unfold it.'
        :'✋ Click squares on the open side to shade them (click again to erase, or drag across a row). To check, press on the dashed line outside the grid and drag along it: the paper folds. Click the paper to unfold it.';}
    svg.setAttribute('aria-label','Grid paper with a dashed line of symmetry'+(r.judge?'':', half of a figure shaded, and squares to shade on the other side'));
    if(!live.S){live.S={};(r.pre||[]).forEach(function(a){live.S[key(a)]=1;});live.folded=false;live.folds=0;}
    if(done()&&st.lastFig){live.S={};st.lastFig.forEach(function(k){live.S[k]=1;});}
    var bg=el('rect',{x:0,y:0,width:W,height:Hh,fill:'transparent','data-grab':'fold',tabindex:'0',role:'button','aria-label':'the dashed line: drag along it to fold the paper, or press Enter'},svg);
    var gridG=el('g',{},svg),flipG=el('g',{'pointer-events':'none'},svg),lineG=el('g',{'pointer-events':'none'},svg),drawG=el('g',{'pointer-events':'none'},svg);
    function sq(par,q,c,fill,at){return el('rect',Object.assign({x:X0+c*cs+1.5,y:Y0+q*cs+1.5,width:cs-3,height:cs-3,rx:2,fill:fill},at||{}),par);}
    function paint(){gridG.innerHTML='';
      el('rect',{x:X0-6,y:Y0-6,width:n*cs+12,height:m*cs+12,rx:6,fill:PAPER,stroke:'#c9b48a','stroke-width':2},gridG);
      for(var q=0;q<m;q++)for(var c=0;c<n;c++){var k=q+','+c,g=G[k],s=live.S[k];
        var at={stroke:'#cdd6e4','stroke-width':1,'data-r':q,'data-c':c};
        if(!g&&!r.judge&&!done()){at['data-grab']='cell';at.tabindex='0';at.role='button';at['aria-label']='row '+(q+1)+', square '+(c+1)+(s?', shaded':'');}
        el('rect',Object.assign({x:X0+c*cs,y:Y0+q*cs,width:cs,height:cs,fill:g?INK:(s?PEN:'#fff')},at),gridG);}
      lineG.innerHTML='';el('line',{x1:ln[0],y1:ln[1],x2:ln[2],y2:ln[3],stroke:ORANGE,'stroke-width':3,'stroke-dasharray':'8 6'},lineG);
      [[ln[0],ln[1]],[ln[2],ln[3]]].forEach(function(e){el('circle',{cx:e[0],cy:e[1],r:6,fill:'#fff',stroke:ORANGE,'stroke-width':2.5},lineG);});}
    /* the folding half: the done side's paper, its grid and its squares, flipped across the line by s (1 flat … −1 folded) */
    function flip(s){flipG.innerHTML='';if(s===1)return;
      var px=(ln[0]+ln[2])/2,py=(ln[1]+ln[3])/2;
      var g=el('g',{transform:'translate('+px+' '+py+') rotate('+lang+') scale(1 '+s+') rotate('+(-lang)+') translate('+(-px)+' '+(-py)+')',opacity:0.62},flipG);
      for(var q=0;q<m;q++)for(var c=0;c<n;c++){var sd=side(q,c);if(sd!==gs)continue;var k=q+','+c;
        el('rect',{x:X0+c*cs,y:Y0+q*cs,width:cs,height:cs,fill:G[k]?INK:(live.S[k]?PEN:'#F4E6C3'),stroke:'#b9a57a','stroke-width':1},g);}}
    function fold(){if(live.folded)return;live.folded=true;live.folds++;snd.click&&snd.click();
      say('Folded on the line. Look: does every shaded square land on a shaded square? Click the paper to unfold it.','');showChoices();
      var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduce){flip(-1);return;}
      var t0=null;(function step(ts){if(!live.folded)return;if(t0==null)t0=ts;var u=Math.min(1,(ts-t0)/520);flip(Math.cos(u*Math.PI));if(u<1)requestAnimationFrame(step);})(performance.now());}
    function unfold(){live.folded=false;flip(1);say('');showChoices();}
    paint();if(live.folded)flip(-1);if(done())return;
    var raw=null,mode=null;
    live.onMove=function(g,p){if(g.what==='fold'){if(live.folded)return;if(!raw)raw=el('line',{stroke:NAVY,'stroke-width':2,'stroke-dasharray':'8 5'},drawG);
        raw.setAttribute('x1',g.p0.x);raw.setAttribute('y1',g.p0.y);raw.setAttribute('x2',p.x);raw.setAttribute('y2',p.y);return;}
      if(g.what==='cell'){var a=cellAt(p);if(!a)return;var k=key(a);if(G[k]||side(a[0],a[1])===gs)return;
        if(mode==='on'&&!live.S[k]){live.S[k]=1;paint();}else if(mode==='off'&&live.S[k]){delete live.S[k];paint();}}};
    svg.addEventListener('pointerdown',function(e){var t=e.target.closest&&e.target.closest('[data-grab="cell"]');
      if(t&&live.folded){mode=null;return;}
      if(!t){mode=null;return;}var k=t.getAttribute('data-r')+','+t.getAttribute('data-c');toggle(k);mode=live.S[k]?'on':'off';});
    function toggle(k){var p=k.split(',').map(Number);if(live.folded)return no('The paper is folded. Click it to unfold it first.');
      if(side(p[0],p[1])===gs&&!(L.d&&p[0]===p[1]))return no('This side is already done. Shade the other side of the line.');
      if(live.S[k])delete live.S[k];else live.S[k]=1;snd.click&&snd.click();paint();}
    live.onUp=function(g,p){if(raw){raw.remove();raw=null;}
      if(g.what==='cell'){mode=null;if(live.folded)unfold();return;}
      if(g.what!=='fold')return;var dx=p.x-g.p0.x,dy=p.y-g.p0.y;
      if(Math.hypot(dx,dy)<20){if(live.folded)unfold();return;}
      if(live.folded)return unfold();
      var a=Math.atan2(dy,dx)*180/Math.PI,da=Math.abs(((a-lang)%180+180)%180);da=Math.min(da,180-da);
      var mx=(g.p0.x+p.x)/2,my=(g.p0.y+p.y)/2,ux=Math.cos(lang*Math.PI/180),uy=Math.sin(lang*Math.PI/180),dist=Math.abs((mx-ln[0])*uy-(my-ln[1])*ux);
      if(da>12||dist>24)return no('Fold on the dashed line: that is the line of symmetry. Press on it outside the grid and drag along it.');
      fold();};
    svg.addEventListener('keydown',function(e){if(e.key!=='Enter'&&e.key!==' ')return;var t=e.target.closest&&e.target.closest('[data-grab]');if(!t)return;e.preventDefault();
      if(t.getAttribute('data-grab')==='cell')toggle(t.getAttribute('data-r')+','+t.getAttribute('data-c'));else{if(live.folded)unfold();else fold();}});
    var asked=false;
    function target(){var T={};(r.given||[]).forEach(function(a){var k=part(a);if(!G[k]&&inGrid(k))T[k]=1;});return T;}
    function finish(t){st.lastFig=Object.keys(G).concat(Object.keys(live.S));say('✅ '+t,'good');nextRound();}
    function showChoices(){choices.innerHTML='';
      if(r.judge){if(!live.folds)return;[['Symmetrical',true],['Not symmetrical',false]].forEach(function(c){var b=document.createElement('button');b.type='button';b.className='ok-btn';b.textContent=c[0];choices.appendChild(b);
          b.onclick=function(){if(c[1]!==!!r.sym)return no(c[1]?'Fold it and look again: some shaded squares land on empty paper.':'Fold it and look again: every shaded square lands on a shaded square.');
            snd.yes&&snd.yes();finish(r.yes||(r.sym?'Every square lands on its partner: symmetrical.':'Some squares land on empty paper: not symmetrical.'));};});return;}
      var b=document.createElement('button');b.type='button';b.className='ok-btn';b.textContent='✓ Check my figure';choices.appendChild(b);
      b.onclick=function(){if(live.folded)unfold();var T=target(),extra=Object.keys(live.S).filter(function(k){return !T[k];}).length,miss=Object.keys(T).filter(function(k){return !live.S[k];}).length;
        if(extra)return no(extra===1?'One square you shaded has no partner on the other side. Fold the paper to find it.':extra+' squares you shaded have no partner on the other side. Fold the paper to find them.');
        if(miss)return no(miss===1?'One shaded square still needs its partner. Count from the line.':miss+' shaded squares still need their partners. Count from the line.');
        snd.yes&&snd.yes();
        if(!r.q)return finish(r.yes||'Every square has its partner: the figure is symmetrical.');
        say('Every square has its partner. Now answer the question.','good');if(asked)return;asked=true;
        askRow(asksEl,st,save,'m'+st.r,r.q,String(r.a),'',function(){asksEl.innerHTML='';finish(r.yes||'Every square has its partner.');},r.hint||'Count the shaded squares.',r.m,say);};}
    root._lbMirror={line:ln,partners:Object.keys(target())};
    showChoices();
  }
  function draw(){if(!st.done)asksEl.innerHTML='';if(mode==='perp')drawPerp();else if(mode==='marks')drawMarks();else if(mode==='para')drawPara();else if(mode==='arrows')drawArrows();else if(mode==='dots')drawDots();else if(mode==='slide')drawSlide();else if(mode==='band')drawBand();else if(mode==='fold')drawFold();else if(mode==='mirror')drawMirror();}
  $('.lb-redo',root).onclick=function(){st={r:0,done:false,ans:{}};live={};save();asksEl.innerHTML='';say('');draw();};
  draw();
  if(st.done){if((cfg.asks||[]).length){st.done=false;finishAll();st.done=true;}setTimeout(function(){cfg.onDone&&cfg.onDone(root);},0);}
  var api={state:st,el:root};root._lb=api;return api;
}
K.lineBoard=lineBoard;
})(OAOKit);

/* ═══════════ UNIT 17 · cuboids ═══════════
     · OAOKit.boxBoard — a box in the hand (Porter, 1 Dec 2026: the real thing, by hand; no + / − buttons).
       cfg = { key, mode, todo, rounds:[…], onDone }
       mode 'parts' (17.01) a box on the table. Drag the box to turn it and see the hidden sides. round.tag = 'faces' (drag
                    sticky notes from the tray onto faces), 'edges' (press on an edge and run your finger along it),
                    'vertices' (drag dot stickers onto corners). Hidden edges are dashed. ✓ Check my tags, then type how many.
                    round = { L, W, H (cm), tag, task, q, yes }
       mode 'size'  (17.01) the box is marked every centimeter along its edges. Drag a round handle at the end of an edge
                    to stretch the box's length, width or height, a centimeter at a time. round = { L, W, H, goal:'cube' | 'twosq' (two
                    square faces, not a cube) | [l, w, h] (any order), task, q, a, yes } — after the goal is met, a typed question (q, a).
       mode 'net'   (17.02) cut a box open and fold nets. round = { cut:{L,W,H}, refold } (drag the scissors along edges; seven
                    cuts free it in one piece; drag each face down flat) or { net:[[c,r],…] | box:[L,W,H]+keep:[[face,face],…],
                    verdict, opp } (drag each face up on its hinge; faces that land in the same spot show red; opp: a red star
                    sits on a face, the student drags the blue sticker to the face that lands opposite, then folds to check).
       mode 'frame' (17.03) a see-through box marked every cm and a cup of straws lying on a cm ruler: drag a straw onto an
                    edge (it stays only if it is that edge's length); when all 12 have straws, round.asks come one by one.
       size goal 'any' (17.03 keepsake and Prove): any box the student stretches.
       The board never names a count or a length: the student tags, counts and types. */
(function(K){
'use strict';
var U=K._u13, snd=K._snd, ls=K._ls, lsSet=K._lsSet, askRow=U.askRow;
var NS='http://www.w3.org/2000/svg', NAVY='#0E2A4A', DARK='#2b2118', ORANGE='#E0703A', RED='#9e4552', BLUE='#1A6B8E';
function $(s,r){return (r||document).querySelector(s);}
function el(tag,at,par){var n=document.createElementNS(NS,tag);for(var k in at)n.setAttribute(k,at[k]);if(par)par.appendChild(n);return n;}
function style(){U.style();
  if(document.getElementById('u17-style'))return;var e=document.createElement('style');e.id='u17-style';
  e.textContent='.bx-wrap{background:#FFFDF6;border:2px solid #E5DCC8;border-radius:14px;padding:6px;margin:8px 0;touch-action:none}'
    +'.bx-svg{width:100%;max-width:640px;display:block;margin:0 auto;user-select:none;-webkit-user-select:none}'
    +'.bx-svg [data-grab]{cursor:grab}.bx-svg text{font-family:Nunito,sans-serif;font-weight:900}'
    +'.bx-choices{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.bx-choices .ok-btn{margin:0}.bx-round{font:900 14px Nunito,sans-serif;color:#0E2A4A;margin:4px 0}';
  document.head.appendChild(e);}
function svgPoint(svg,e){var p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;var m=svg.getScreenCTM();return m?p.matrixTransform(m.inverse()):{x:0,y:0};}
/* the box: vertices i = x*4 + y*2 + z (x along the length, y up the height, z back across the width) */
function model(L,W,H){var V=[];for(var x=0;x<2;x++)for(var y=0;y<2;y++)for(var z=0;z<2;z++)V.push([(x-.5)*L,(y-.5)*H,(z-.5)*W]);
  var F=[{v:[0,4,6,2],n:[0,0,-1],nm:'front'},{v:[1,3,7,5],n:[0,0,1],nm:'back'},{v:[0,1,5,4],n:[0,-1,0],nm:'bottom'},{v:[2,6,7,3],n:[0,1,0],nm:'top'},
         {v:[0,2,3,1],n:[-1,0,0],nm:'left'},{v:[4,5,7,6],n:[1,0,0],nm:'right'}];
  var E=[];for(var a=0;a<8;a++)for(var b=a+1;b<8;b++){var d=a^b;if(d===1||d===2||d===4)E.push([a,b]);}
  return {V:V,F:F,E:E};}
function rot(p,cam){var cy=Math.cos(cam.yaw),sy=Math.sin(cam.yaw),cp=Math.cos(cam.pitch),sp=Math.sin(cam.pitch);
  var x=p[0]*cy+p[2]*sy,z=-p[0]*sy+p[2]*cy,y=p[1];var y2=y*cp-z*sp,z2=y*sp+z*cp;return [x,y2,z2];}
function boxBoard(root,cfg){
  style();
  var key=cfg.key,mode=cfg.mode||'parts',RS=cfg.rounds||[];
  var st=ls(key,null)||{r:0,done:false,ans:{}};if(st.ans==null)st.ans={};
  root.classList.add('ok-tool');
  root.innerHTML='<p class="ok-do" aria-live="polite">'+(cfg.todo||'')+'</p><div class="bx-round"></div><div class="u13-todo"></div>'
    +'<div class="bx-wrap"></div><p class="u13-hand"></p><div class="bx-choices"></div><div class="u13-asks"></div>'
    +'<div class="ok-msg" aria-live="polite"></div><div class="ok-row"><button class="ok-btn ok-reset bx-redo" type="button">↺ Start this one over</button></div>';
  var wrap=$('.bx-wrap',root),todo=$('.u13-todo',root),roundEl=$('.bx-round',root),hand=$('.u13-hand',root),choices=$('.bx-choices',root),asksEl=$('.u13-asks',root),msg=$('.ok-msg',root);
  function say(t,k){msg.className='ok-msg'+(k?' '+k:'');msg.innerHTML=t||'';}
  function no(t){say(t,'hint');snd.no&&snd.no();}
  function save(){lsSet(key,st);}
  var W=460,Hh=cfg.height||320,svg,live={},grab=null,api={state:st,el:root};root._bx=api;
  function cur(){return RS[Math.min(st.r,RS.length-1)]||{};}
  function nextRound(){st.r++;save();live={};if(st.r>=RS.length){setTimeout(function(){st.done=true;save();draw();snd.done&&snd.done();cfg.onDone&&cfg.onDone(root);},700);return;}setTimeout(draw,900);}
  function fresh(){wrap.innerHTML='';svg=el('svg',{viewBox:'0 0 '+W+' '+Hh,'class':'bx-svg',role:'img'});wrap.appendChild(svg);choices.innerHTML='';
    svg.addEventListener('pointerdown',function(e){var t=e.target.closest&&e.target.closest('[data-grab]');if(!t||!svg.contains(t))return;
      e.preventDefault();grab={what:t.getAttribute('data-grab'),el:t,id:e.pointerId,p0:svgPoint(svg,e),last:svgPoint(svg,e)};try{svg.setPointerCapture(e.pointerId);}catch(x){}live.onDown&&live.onDown(grab);});
    svg.addEventListener('pointermove',function(e){if(!grab||e.pointerId!==grab.id)return;e.preventDefault();var p=svgPoint(svg,e);live.onMove&&live.onMove(grab,p);grab.last=p;});
    function up(e){if(!grab||e.pointerId!==grab.id)return;var g=grab;grab=null;live.onUp&&live.onUp(g,svgPoint(svg,e));}
    svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);}
  function doneView(t){roundEl.textContent='';todo.innerHTML=t;hand.textContent='';}

  /* draw the box (dims in cm) with the camera; returns the projection for hit tests */
  function render(par,L,Wd,H,cam,o){o=o||{};var M=model(L,Wd,H),s=o.s||Math.min(210/Math.max(L,Wd,H),40),cx=o.cx||200,cy=o.cy||Hh/2;
    var R=M.V.map(function(p){return rot(p,cam);}),P=R.map(function(q){return [cx+q[0]*s,cy-q[1]*s];});
    var vis=M.F.map(function(f){return rot(f.n,cam)[2]>1e-6;});
    var g=el('g',{},par);
    M.F.forEach(function(f,k){if(!vis[k])return;var sh=[0.93,0.86,0.80,1,0.88,0.82][k];
      el('polygon',{points:f.v.map(function(i){return P[i][0].toFixed(1)+','+P[i][1].toFixed(1);}).join(' '),fill:o.faceFill?o.faceFill(k,sh):'rgba(240,'+Math.round(200*sh)+','+Math.round(130*sh)+',1)',stroke:'none'},g);});
    M.E.forEach(function(e,i){var fv=M.F.some(function(f,k){return vis[k]&&f.v.indexOf(e[0])>=0&&f.v.indexOf(e[1])>=0;});if(!fv)return;
      el('line',{x1:P[e[0]][0],y1:P[e[0]][1],x2:P[e[1]][0],y2:P[e[1]][1],stroke:(o.edgeCol&&o.edgeCol(i))||DARK,'stroke-width':(o.edgeCol&&o.edgeCol(i))?4.5:2.5,'stroke-linecap':'round'},g);});
    // hidden edges, dashed, seen through the box
    M.E.forEach(function(e,i){var fv=M.F.some(function(f,k){return vis[k]&&f.v.indexOf(e[0])>=0&&f.v.indexOf(e[1])>=0;});if(fv)return;
      el('line',{x1:P[e[0]][0],y1:P[e[0]][1],x2:P[e[1]][0],y2:P[e[1]][1],stroke:(o.edgeCol&&o.edgeCol(i))||'#6a5a42','stroke-width':(o.edgeCol&&o.edgeCol(i))?3.5:2,'stroke-dasharray':'6 5',opacity:.75},g);});
    if(o.ticks)M.E.forEach(function(e){var a=M.V[e[0]],b=M.V[e[1]],len=Math.round(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]));
      for(var t=1;t<len;t++){var q=[a[0]+(b[0]-a[0])*t/len,a[1]+(b[1]-a[1])*t/len,a[2]+(b[2]-a[2])*t/len],r=rot(q,cam);el('circle',{cx:cx+r[0]*s,cy:cy-r[1]*s,r:1.8,fill:'#5a4a32'},g);}});
    var vv=M.V.map(function(_,i){return M.F.some(function(f,k){return vis[k]&&f.v.indexOf(i)>=0;});});
    return {M:M,P:P,vis:vis,vv:vv,s:s,cx:cx,cy:cy,g:g};}
  function turn(g,p){if(!live.cam)return;live.cam.yaw+=(p.x-g.last.x)*0.012;live.cam.pitch=Math.max(-1.35,Math.min(1.35,live.cam.pitch-(p.y-g.last.y)*0.012));}
  function inPoly(p,pts){var c=false;for(var i=0,j=pts.length-1;i<pts.length;j=i++){var a=pts[i],b=pts[j];if(((a[1]>p.y)!==(b[1]>p.y))&&(p.x<(b[0]-a[0])*(p.y-a[1])/(b[1]-a[1])+a[0]))c=!c;}return c;}
  function dseg(p,a,b){var dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p.x-a[0])*dx+(p.y-a[1])*dy)/(dx*dx+dy*dy||1)));return {d:Math.hypot(a[0]+t*dx-p.x,a[1]+t*dy-p.y),t:t};}

  /* ═══ parts: tag every face, edge or vertex ═══ */
  function drawParts(){
    fresh();var r=cur();
    if(st.done||st.r>=RS.length){doneView(RS.length>1?'Every part is tagged. ✓':'Tagged. ✓');var z=RS[RS.length-1];if(z)render(svg,z.L,z.W,z.H,{yaw:0.6,pitch:0.45});return;}
    roundEl.textContent=RS.length>1?'Part '+(st.r+1)+' of '+RS.length:'';todo.innerHTML=r.task||'';
    var T=r.tag||'faces';
    hand.textContent='✋ Drag the box to turn it over and see every side. '+({faces:'Drag a sticky note from the tray onto each face.',edges:'Press on an edge and run your finger along it, end to end.',vertices:'Drag a dot sticker from the tray onto each corner.'})[T]+' Hidden edges are dashed.';
    svg.setAttribute('aria-label','A box on the table that turns when you drag it, and a tray of '+({faces:'sticky notes',edges:'nothing: you trace the edges',vertices:'dot stickers'})[T]);
    if(!live.cam){live.cam={yaw:0.6,pitch:0.45};live.tag={};}
    var turnArea=el('rect',{x:0,y:0,width:W,height:Hh,fill:'transparent','data-grab':'turn',tabindex:'0',role:'button','aria-label':'the box: drag to turn it; arrow keys turn it too'},svg);
    var boxG=el('g',{'pointer-events':'none'},svg),fx=el('g',{'pointer-events':'none'},svg),trayG=el('g',{},svg),ghost=null,V=null;
    var TX=W-58,TY=Hh-46;
    if(T!=='edges'){el('rect',{x:TX-36,y:TY-24,width:86,height:62,rx:8,fill:'#fff',stroke:'#c9b48a','stroke-width':2},trayG);
      el('text',{x:TX+7,y:TY-10,'text-anchor':'middle','font-size':10,fill:'#5a6478'},trayG).textContent=T==='faces'?'sticky notes':'dot stickers';
      var tk=el('g',{'data-grab':'new',tabindex:'0',role:'button','aria-label':T==='faces'?'a sticky note: drag it onto a face':'a dot sticker: drag it onto a corner'},trayG);
      if(T==='faces'){el('rect',{x:TX-10,y:TY-2,width:30,height:26,fill:'#ffe45c',stroke:'#c9a20a','stroke-width':1.5},tk);el('rect',{x:TX-10,y:TY-2,width:30,height:5,fill:'#f2cf3a'},tk);}
      else el('circle',{cx:TX+5,cy:TY+12,r:9,fill:'#2DB87A',stroke:'#1e8c5a','stroke-width':2},tk);}
    function paint(){boxG.innerHTML='';fx.innerHTML='';
      V=render(boxG,r.L,r.W,r.H,live.cam,{edgeCol:function(i){return T==='edges'&&live.tag['e'+i]?BLUE:null;}});
      if(T==='faces')V.M.F.forEach(function(f,k){if(!live.tag['f'+k]||!V.vis[k])return;var c=[0,0];f.v.forEach(function(i){c[0]+=V.P[i][0]/4;c[1]+=V.P[i][1]/4;});
        el('rect',{x:c[0]-9,y:c[1]-8,width:18,height:16,fill:'#ffe45c',stroke:'#c9a20a','stroke-width':1.2},fx);});
      if(T==='vertices')V.P.forEach(function(q,i){if(!live.tag['v'+i])return;el('circle',{cx:q[0],cy:q[1],r:7,fill:'#2DB87A',stroke:'#1e8c5a','stroke-width':1.5,opacity:V.vv[i]?1:0.35},fx);});}
    paint();
    function faceAt(p){for(var k=0;k<6;k++){if(!V.vis[k])continue;if(inPoly(p,V.M.F[k].v.map(function(i){return V.P[i];})))return k;}return -1;}
    function edgeNear(p){var b=-1,bd=10;V.M.E.forEach(function(e,i){var fv=V.M.F.some(function(f,k){return V.vis[k]&&f.v.indexOf(e[0])>=0&&f.v.indexOf(e[1])>=0;});if(!fv)return;var d=dseg(p,V.P[e[0]],V.P[e[1]]).d;if(d<bd){bd=d;b=i;}});return b;}
    function vertNear(p){var b=-1,bd=16;V.P.forEach(function(q,i){if(!V.vv[i])return;var d=Math.hypot(q[0]-p.x,q[1]-p.y);if(d<bd){bd=d;b=i;}});return b;}
    live.onDown=function(g){if(g.what==='turn'&&T==='edges'){var e=edgeNear(g.p0);if(e>=0){g.trace={e:e,lo:1,hi:0};var t0=dseg(g.p0,V.P[V.M.E[e][0]],V.P[V.M.E[e][1]]).t;g.trace.lo=g.trace.hi=t0;}}};
    live.onMove=function(g,p){
      if(g.trace){var e=V.M.E[g.trace.e],h=dseg(p,V.P[e[0]],V.P[e[1]]);if(h.d<26){g.trace.lo=Math.min(g.trace.lo,h.t);g.trace.hi=Math.max(g.trace.hi,h.t);}
        if(!ghost)ghost=el('line',{stroke:BLUE,'stroke-width':6,'stroke-linecap':'round',opacity:.5},svg);var a=V.P[e[0]],b=V.P[e[1]];
        ghost.setAttribute('x1',a[0]+(b[0]-a[0])*g.trace.lo);ghost.setAttribute('y1',a[1]+(b[1]-a[1])*g.trace.lo);ghost.setAttribute('x2',a[0]+(b[0]-a[0])*g.trace.hi);ghost.setAttribute('y2',a[1]+(b[1]-a[1])*g.trace.hi);return;}
      if(g.what==='turn'){turn(g,p);paint();return;}
      if(g.what==='new'){if(!ghost)ghost=T==='faces'?el('rect',{width:18,height:16,fill:'#ffe45c',stroke:'#c9a20a'},svg):el('circle',{r:7,fill:'#2DB87A'},svg);
        if(T==='faces'){ghost.setAttribute('x',p.x-9);ghost.setAttribute('y',p.y-8);}else{ghost.setAttribute('cx',p.x);ghost.setAttribute('cy',p.y);}}};
    live.onUp=function(g,p){if(ghost){ghost.remove();ghost=null;}
      if(g.trace){if(g.trace.hi-g.trace.lo>0.75){var k='e'+g.trace.e;if(live.tag[k])say('You traced this edge already.','');else{live.tag[k]=1;snd.click&&snd.click();say('');}}
        else if(Math.hypot(p.x-g.p0.x,p.y-g.p0.y)>8)say('Run your finger along the whole edge, from one end to the other.','');paint();return;}
      if(g.what==='new'){if(T==='faces'){var f=faceAt(p);if(f<0)return;if(live.tag['f'+f])return say('This face has a note already. Turn the box to find a face without one.','');live.tag['f'+f]=1;}
        else{var v=vertNear(p);if(v<0)return;if(live.tag['v'+v])return say('This corner has a sticker already.','');live.tag['v'+v]=1;}snd.click&&snd.click();say('');paint();}};
    svg.addEventListener('keydown',function(e){var d={ArrowLeft:[-0.25,0],ArrowRight:[0.25,0],ArrowUp:[0,-0.25],ArrowDown:[0,0.25]}[e.key];if(!d)return;e.preventDefault();live.cam.yaw+=d[0];live.cam.pitch=Math.max(-1.35,Math.min(1.35,live.cam.pitch+d[1]));paint();});
    var want={faces:6,edges:12,vertices:8}[T],pre={faces:'f',edges:'e',vertices:'v'}[T],asked=false;
    var b=document.createElement('button');b.type='button';b.className='ok-btn';b.textContent='✓ Check my tags';choices.appendChild(b);
    b.onclick=function(){var have=Object.keys(live.tag).filter(function(k){return k.charAt(0)===pre;}).length;
      if(have<want)return no('Some '+T+' have no '+({faces:'note',edges:'trace',vertices:'sticker'})[T]+' yet. Turn the box over: some are hiding in back and underneath.');
      say('Every one is tagged. Now count them.','good');if(asked)return;asked=true;
      askRow(asksEl,st,save,'p'+st.r,r.q||({faces:'Faces on the box:',edges:'Edges on the box:',vertices:'Vertices on the box:'})[T],String(want),'',function(){snd.yes&&snd.yes();asksEl.innerHTML='';say('✅ '+(r.yes||'Every '+T.replace(/s$/,'').replace('vertice','vertex')+' counted.'),'good');nextRound();},
        'Count your '+({faces:'notes',edges:'traced edges',vertices:'stickers'})[T]+'. Turn the box to count the hidden ones too.',r.m,say);};
    api.tags=function(){return live.tag;};api.view=function(){return V;};api.cam=function(){return live.cam;};
  }

  /* ═══ size: stretch the box a centimeter at a time ═══ */
  function drawSize(){
    fresh();var r=cur();
    if(st.done||st.r>=RS.length){doneView(RS.length>1?'Every box is made. ✓':'Made. ✓');var z=st.lastDims||RS[RS.length-1];if(z)render(svg,z.L,z.W,z.H,{yaw:0.6,pitch:0.4},{ticks:true});return;}
    roundEl.textContent=RS.length>1?'Box '+(st.r+1)+' of '+RS.length:'';todo.innerHTML=r.task||'';
    hand.textContent='✋ The box is marked every centimeter along its edges. Drag a round handle to stretch the length, the width or the height. Drag the box itself to turn it.';
    svg.setAttribute('aria-label','A box marked every centimeter along its edges, with three round handles to stretch it');
    if(!live.d){live.d={L:r.L,W:r.W,H:r.H};live.cam={yaw:0.6,pitch:0.4};}
    el('rect',{x:0,y:0,width:W,height:Hh,fill:'transparent','data-grab':'turn',tabindex:'-1'},svg);
    var boxG=el('g',{'pointer-events':'none'},svg),hG=el('g',{},svg),V=null,s=26;
    var BIT={L:4,W:1,H:2};   // the handles sit at the far ends of the three edges from the corner nearest the eye
    function base(){var M=model(live.d.L,live.d.W,live.d.H),bi=0,bz=-1e9;M.V.forEach(function(v,i){var z=rot(v,live.cam)[2];if(z>bz){bz=z;bi=i;}});return bi;}
    function pt(i){var M=model(live.d.L,live.d.W,live.d.H),q=rot(M.V[i],live.cam);return [V.cx+q[0]*V.s,V.cy-q[1]*V.s];}
    function hpos(k){return pt(base()^BIT[k]);}
    function paint(){boxG.innerHTML='';hG.innerHTML='';V=render(boxG,live.d.L,live.d.W,live.d.H,live.cam,{ticks:true,s:s});
      ['L','W','H'].forEach(function(k){var q=hpos(k),g=el('g',{'data-grab':'h'+k,tabindex:'0',role:'button','aria-label':'stretch the '+({L:'length',W:'width',H:'height'})[k]+': drag, or use the arrow keys'},hG);
        el('circle',{cx:q[0],cy:q[1],r:10,fill:'#fff',stroke:ORANGE,'stroke-width':3},g);el('circle',{cx:q[0],cy:q[1],r:3,fill:ORANGE},g);});}
    paint();
    function axisDir(k){var b=base(),a=pt(b),e=pt(b^BIT[k]);return [e[0]-a[0],e[1]-a[1]];}
    live.onMove=function(g,p){if(g.what==='turn'){turn(g,p);paint();return;}
      var k=g.what.slice(1);if(!g.base){g.base=live.d[k];g.dir=axisDir(k);g.b0=base();}var d=g.dir,n=Math.hypot(d[0],d[1])||1;
      g.acc=((p.x-g.p0.x)*d[0]+(p.y-g.p0.y)*d[1])/n/Math.max(4,n/g.base);var v=Math.max(1,Math.min(8,Math.round(g.base+g.acc)));if(v!==live.d[k]){live.d[k]=v;snd.click&&snd.click();paint();}};
    live.onUp=function(){};
    svg.addEventListener('keydown',function(e){var t=e.target.closest&&e.target.closest('[data-grab^="h"]');if(!t)return;var k=t.getAttribute('data-grab').slice(1),d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(!d)return;e.preventDefault();live.d[k]=Math.max(1,Math.min(8,live.d[k]+d));paint();});
    var b=document.createElement('button');b.type='button';b.className='ok-btn';b.textContent='✓ Check my box';choices.appendChild(b);var asked=false;
    b.onclick=function(){var d=live.d,ok;
      if(r.goal==='any')ok=true;else if(r.goal==='cube')ok=d.L===d.W&&d.W===d.H;else if(r.goal==='twosq')ok=(d.L===d.W||d.W===d.H||d.L===d.H)&&!(d.L===d.W&&d.W===d.H);else{var a=[d.L,d.W,d.H].sort(),gg=r.goal.slice().sort();ok=a[0]===gg[0]&&a[1]===gg[1]&&a[2]===gg[2];}
      if(!ok)return no(r.goal==='cube'?'Not a cube yet. Count the centimeter marks on the length, the width and the height: all three must be the same.':r.goal==='twosq'?'Look at the faces. Exactly two of the three edge lengths must match, so two faces are squares, but not all three.':'Not that box yet. Count the centimeter marks along each edge.');
      st.lastDims={L:d.L,W:d.W,H:d.H};save();
      if(!r.q){snd.yes&&snd.yes();say('✅ '+(r.yes||'That\'s the box.'),'good');return nextRound();}
      say('That\'s the box. Now answer the question.','good');if(asked)return;asked=true;
      var A=typeof r.a==='function'?r.a(d):r.a;
      askRow(asksEl,st,save,'s'+st.r,r.q,String(A),r.u||'',function(){snd.yes&&snd.yes();asksEl.innerHTML='';say('✅ '+(r.yes||'Right.'),'good');nextRound();},r.hint||'Count the centimeter marks.',r.m,say);};
    api.dims=function(){return live.d;};api.handle=function(k){return hpos(k);};api.axis=function(k){return axisDir(k);};api.view=function(){return V;};
  }

  /* ═══ net (17.02): cut a box open with the scissors and lay it flat; fold a net up face by face; stickers ═══
     round = { cut:{L,W,H}, refold, q, a, yes }   the closed box: drag the scissors along an edge to cut it (7 cuts free it,
                                                  a cut that would cut a face right off is refused), then drag each face
                                                  down flat; refold: fold it back up into the box
           | { net:[[c,r],…] (cube squares) | box:[L,W,H] + keep:[['bottom','front'],…] (5 hinges), base, verdict, opp, q, a, yes }
               drag each face up on its hinge; faces that land in the same spot turn red. verdict: answer buttons once every
               face is folded ('It closes' / 'Faces overlap'). opp: a red sticker sits on face opp; drag the blue sticker
               onto the face you think lands opposite, then fold to check. */
  var FN=['front','back','bottom','top','left','right'];
  function mat(R,t){return {R:R,t:t};}
  var I3=[[1,0,0],[0,1,0],[0,0,1]];
  function mapp(M,p){var R=M.R;return [R[0][0]*p[0]+R[0][1]*p[1]+R[0][2]*p[2]+M.t[0],R[1][0]*p[0]+R[1][1]*p[1]+R[1][2]*p[2]+M.t[1],R[2][0]*p[0]+R[2][1]*p[1]+R[2][2]*p[2]+M.t[2]];}
  function mdir(M,p){var R=M.R;return [R[0][0]*p[0]+R[0][1]*p[1]+R[0][2]*p[2],R[1][0]*p[0]+R[1][1]*p[1]+R[1][2]*p[2],R[2][0]*p[0]+R[2][1]*p[1]+R[2][2]*p[2]];}
  function mmul(A,B){var R=[[0,0,0],[0,0,0],[0,0,0]];for(var i=0;i<3;i++)for(var j=0;j<3;j++)for(var k=0;k<3;k++)R[i][j]+=A.R[i][k]*B.R[k][j];return mat(R,mapp(A,B.t));}
  function mrot(a,u,ph){var c=Math.cos(ph),s=Math.sin(ph),C=1-c,x=u[0],y=u[1],z=u[2];
    var R=[[c+x*x*C,x*y*C-z*s,x*z*C+y*s],[y*x*C+z*s,c+y*y*C,y*z*C-x*s],[z*x*C-y*s,z*y*C+x*s,c+z*z*C]];
    var Ra=[R[0][0]*a[0]+R[0][1]*a[1]+R[0][2]*a[2],R[1][0]*a[0]+R[1][1]*a[1]+R[1][2]*a[2],R[2][0]*a[0]+R[2][1]*a[1]+R[2][2]*a[2]];
    return mat(R,[a[0]-Ra[0],a[1]-Ra[1],a[2]-Ra[2]]);}
  function sub3(a,b){return [a[0]-b[0],a[1]-b[1],a[2]-b[2]];}
  function unit(v){var n=Math.hypot(v[0],v[1],v[2])||1;return [v[0]/n,v[1]/n,v[2]/n];}
  function cen(P){var c=[0,0,0];P.forEach(function(p){c[0]+=p[0]/P.length;c[1]+=p[1]/P.length;c[2]+=p[2]/P.length;});return c;}
  /* a closed box laid open along its hinges (pairs of face indices into model().F): the flat net, root = the bottom */
  function unfoldBox(L,Wd,H,hinges){var M=model(L,Wd,H),F=M.F,root=2,A=[],par=[-1,-1,-1,-1,-1,-1],hv=[];
    A[root]=mmul(mat(I3,[L/2,H/2,Wd/2]),mat(I3,[0,0,0]));var q=[root],seen={2:1};
    while(q.length){var p=q.shift();hinges.forEach(function(h){var c=h[0]===p?h[1]:h[1]===p?h[0]:-1;if(c<0||seen[c])return;seen[c]=1;q.push(c);par[c]=p;
      var sh=F[p].v.filter(function(i){return F[c].v.indexOf(i)>=0;}),a=M.V[sh[0]],b=M.V[sh[1]],u=unit(sub3(b,a)),pc=cen(F[p].v.map(function(i){return M.V[i];})),cc=cen(F[c].v.map(function(i){return M.V[i];}));
      var best=null;[Math.PI/2,-Math.PI/2].forEach(function(ph){var R=mrot(a,u,ph),r=mapp(R,cc),d=Math.hypot(r[0]-pc[0],r[1]-pc[1],r[2]-pc[2]);if(!best||d>best.d)best={d:d,R:R};});
      A[c]=mmul(A[p],best.R);hv[c]=sh;});}
    var faces=F.map(function(f,k){return {p:f.v.map(function(i){var w=mapp(A[k],M.V[i]);return [w[0],w[2]];}),nm:f.nm};});
    var hinge=faces.map(function(_,c){if(par[c]<0)return null;return hv[c].map(function(i){var w=mapp(A[par[c]],M.V[i]);return [w[0],w[2]];});});
    return {faces:faces,par:par,hinge:hinge,root:root};}
  /* a net of squares on a grid: the tree grows from the base square through shared sides */
  function gridNet(cells,base){var faces=cells.map(function(c){return {p:[[c[0],c[1]],[c[0]+1,c[1]],[c[0]+1,c[1]+1],[c[0],c[1]+1]]};}),par=cells.map(function(){return -1;}),hinge=cells.map(function(){return null;});
    var root=base||0,seen={},q=[root];seen[root]=1;
    while(q.length){var p=q.shift(),a=cells[p];cells.forEach(function(b,c){if(seen[c]||Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])!==1)return;seen[c]=1;q.push(c);par[c]=p;
      hinge[c]=a[0]===b[0]?[[a[0],Math.max(a[1],b[1])],[a[0]+1,Math.max(a[1],b[1])]]:[[Math.max(a[0],b[0]),a[1]],[Math.max(a[0],b[0]),a[1]+1]];});}
    return {faces:faces,par:par,hinge:hinge,root:root};}
  function order(N){var o=[N.root],i=0;while(i<o.length){var p=o[i++];N.par.forEach(function(q,c){if(q===p)o.push(c);});}return o;}
  /* where every face is in the room, for the hinge angles ang[] (0 flat … π/2 folded up) */
  function place(N,ang){var M=[],o=order(N);
    o.forEach(function(f){if(f===N.root){M[f]=mat(I3,[0,0,0]);return;}
      var h=N.hinge[f],a=[h[0][0],0,h[0][1]],b=[h[1][0],0,h[1][1]],u=unit(sub3(b,a)),c=cen(N.faces[f].p.map(function(q){return [q[0],0,q[1]];})),v=sub3(c,a);
      var sg=(u[2]*v[0]-u[0]*v[2])>0?1:-1;M[f]=mmul(M[N.par[f]],mrot(a,u,sg*ang[f]));});
    return N.faces.map(function(fc,k){var P=fc.p.map(function(q){return mapp(M[k],[q[0],0,q[1]]);});return {P:P,c:cen(P),n:mdir(M[k],[0,1,0]),M:M[k]};});}
  function overlaps(W){var o={};for(var i=0;i<W.length;i++)for(var j=i+1;j<W.length;j++){var a=W[i],b=W[j];
      if(Math.hypot(a.c[0]-b.c[0],a.c[1]-b.c[1],a.c[2]-b.c[2])<0.15&&Math.abs(a.n[0]*b.n[0]+a.n[1]*b.n[1]+a.n[2]*b.n[2])>0.98){o[i]=1;o[j]=1;}}return o;}
  function drawNet(){
    fresh();var r=cur(),R90=Math.PI/2;
    if(st.done||st.r>=RS.length){doneView(RS.length>1?'Every net is done. ✓':'Done. ✓');return;}
    roundEl.textContent=RS.length>1?(r.cut?'Box ':'Net ')+(st.r+1)+' of '+RS.length:'';todo.innerHTML=r.task||'';
    if(!live.cam){say('');live.cam={yaw:0.35,pitch:r.cut?0.5:0.95};live.cuts={};live.stick={};
      if(r.cut){live.phase='cut';}
      else{live.N=r.net?gridNet(r.net,r.base):unfoldBox(r.box[0],r.box[1],r.box[2],r.keep.map(function(h){return [FN.indexOf(h[0]),FN.indexOf(h[1])];}));
        live.ang=live.N.faces.map(function(){return 0;});live.phase='fold';if(r.opp!=null)live.stick.red=r.opp;}}
    var boxG=el('g',{'pointer-events':'none'},svg),fx=el('g',{'pointer-events':'none'},svg),trayG=el('g',{},svg),ghost=null,V=null,Wd=null,PR=null;
    el('rect',{x:0,y:0,width:W,height:Hh,fill:'transparent','data-grab':'turn',tabindex:'0',role:'button','aria-label':'the board: drag the table to turn it; arrow keys turn it too'},svg).parentNode.insertBefore(svg.lastChild,svg.firstChild);
    var u=r.cut?r.cut:null,sz=r.cut?Math.min(150/Math.max(u.L,u.W,u.H),30):0;
    function hands(){hand.textContent=live.phase==='cut'?'✋ Drag the box to turn it. To cut, press on an edge and drag the scissors along it, end to end. Keep every face joined to the box.'
      :live.phase==='open'?'✋ Drag each face down on its hinge until it lies flat on the table.'
      :'✋ Drag a face up on its hinge to fold it. Drag the table to look from another side.'+(r.opp!=null?' Drag the blue sticker onto a face first.':'');}
    hands();
    svg.setAttribute('aria-label',r.cut?'A closed box on the table, and a pair of scissors to cut along its edges':'A flat net on the table; each face folds up on its hinge');
    /* the flat net's size and center, fixed for the round */
    function frame(){var xs=[],zs=[];live.N.faces.forEach(function(f){f.p.forEach(function(q){xs.push(q[0]);zs.push(q[1]);});});
      var x0=Math.min.apply(0,xs),x1=Math.max.apply(0,xs),z0=Math.min.apply(0,zs),z1=Math.max.apply(0,zs);
      live.fr={c:[(x0+x1)/2,0,(z0+z1)/2],s:Math.min(300/Math.max(x1-x0,z1-z0,1),70)};}
    if(live.N&&!live.fr)frame();
    function proj(p){var q=rot(sub3(p,live.fr.c),live.cam);return [200+q[0]*live.fr.s,Hh/2+30-q[1]*live.fr.s,q[2]];}
    var tray=null;
    if(r.opp!=null&&live.phase==='fold'){tray=el('g',{'data-grab':'stk',tabindex:'0',role:'button','aria-label':'the blue sticker: drag it onto a face'},trayG);
      el('rect',{x:W-62,y:Hh-52,width:52,height:44,rx:8,fill:'#fff',stroke:'#c9b48a','stroke-width':2},tray);
      el('circle',{cx:W-36,cy:Hh-30,r:10,fill:BLUE,stroke:'#0d4a63','stroke-width':2},tray);}
    function paint(){boxG.innerHTML='';fx.innerHTML='';V=null;Wd=null;PR=null;if(tray)tray.setAttribute('opacity',live.stick.blue!=null?0.35:1);
      if(live.phase==='cut'){V=render(boxG,u.L,u.W,u.H,live.cam,{s:sz,cy:Hh/2+10,ticks:true,edgeCol:function(i){return live.cuts[i]?RED:null;}});
        V.M.E.forEach(function(e,i){if(!live.cuts[i])return;var a=V.P[e[0]],b=V.P[e[1]],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];el('text',{x:m[0],y:m[1]-5,'text-anchor':'middle','font-size':13},fx).textContent='✂';});return;}
      Wd=place(live.N,live.ang);var ov=overlaps(Wd);live.ov=ov;
      PR=Wd.map(function(w){return w.P.map(proj);});
      var ord=Wd.map(function(_,k){return k;}).sort(function(a,b){return cen(PR[a])[2]-cen(PR[b])[2];});
      ord.forEach(function(k){var w=Wd[k],nz=rot(w.n,live.cam)[2],sh=0.78+0.22*Math.abs(nz);
        var fill=ov[k]?'rgba(214,72,72,.72)':k===live.N.root?'rgb('+Math.round(216*sh)+','+Math.round(184*sh)+','+Math.round(128*sh)+')':'rgb('+Math.round(240*sh)+','+Math.round(206*sh)+','+Math.round(146*sh)+')';
        el('polygon',{points:PR[k].map(function(q){return q[0].toFixed(1)+','+q[1].toFixed(1);}).join(' '),fill:fill,stroke:ov[k]?'#8a1c1c':DARK,'stroke-width':ov[k]?3:2,'stroke-linejoin':'round',opacity:ov[k]?0.92:0.97},boxG);
        if(r.box||live.N.cm)w.P.forEach(function(p0,i){var p1=w.P[(i+1)%4],len=Math.round(Math.hypot(p1[0]-p0[0],p1[1]-p0[1],p1[2]-p0[2]));
          for(var t=1;t<len;t++){var q=proj([p0[0]+(p1[0]-p0[0])*t/len,p0[1]+(p1[1]-p0[1])*t/len,p0[2]+(p1[2]-p0[2])*t/len]);el('circle',{cx:q[0],cy:q[1],r:1.6,fill:'#5a4a32'},boxG);}});
        ['red','blue'].forEach(function(s){if(live.stick[s]!==k)return;var c=cen(PR[k]);
          el('circle',{cx:c[0],cy:c[1],r:9,fill:s==='red'?'#C8102E':BLUE,stroke:'#fff','stroke-width':2,opacity:nz>0.05?1:0.45},boxG);
          if(s==='red')el('text',{x:c[0],y:c[1]+4,'text-anchor':'middle','font-size':11,fill:'#fff'},boxG).textContent='★';});});
      Object.keys(ov).forEach(function(k){el('polygon',{points:PR[k].map(function(q){return q[0].toFixed(1)+','+q[1].toFixed(1);}).join(' '),fill:'rgba(214,72,72,.28)',stroke:'#C8102E','stroke-width':3,'stroke-dasharray':'8 5'},fx);});
      if(Object.keys(ov).length){var oc=cen(PR[+Object.keys(ov)[0]]);el('text',{x:oc[0],y:oc[1]+6,'text-anchor':'middle','font-size':18,'font-weight':900,fill:'#8a1c1c'},fx).textContent='overlap!';}
    }
    paint();
    function faceAt(p){if(!PR)return -1;var best=-1,bz=-1e9;PR.forEach(function(Q,k){if(inPoly(p,Q)){var z=cen(Q)[2];if(z>bz){bz=z;best=k;}}});return best;}
    function edgeNear(p){var b=-1,bd=10;V.M.E.forEach(function(e,i){var fv=V.M.F.some(function(f,k){return V.vis[k]&&f.v.indexOf(e[0])>=0&&f.v.indexOf(e[1])>=0;});if(!fv)return;var d=dseg(p,V.P[e[0]],V.P[e[1]]).d;if(d<bd){bd=d;b=i;}});return b;}
    function joined(cuts){var M=V?V.M:model(u.L,u.W,u.H),pa=[0,1,2,3,4,5];function f(x){return pa[x]===x?x:(pa[x]=f(pa[x]));}
      M.E.forEach(function(e,i){if(cuts[i])return;var fs=[];M.F.forEach(function(F,k){if(F.v.indexOf(e[0])>=0&&F.v.indexOf(e[1])>=0)fs.push(k);});pa[f(fs[0])]=f(fs[1]);});
      return [0,1,2,3,4,5].every(function(k){return f(k)===f(0);});}
    function freed(){var M=model(u.L,u.W,u.H),H=[];M.E.forEach(function(e,i){if(live.cuts[i])return;var fs=[];M.F.forEach(function(F,k){if(F.v.indexOf(e[0])>=0&&F.v.indexOf(e[1])>=0)fs.push(k);});H.push(fs);});
      live.N=unfoldBox(u.L,u.W,u.H,H);live.N.cm=true;live.ang=live.N.faces.map(function(_,k){return k===live.N.root?0:R90;});live.phase='open';live.cam={yaw:0.35,pitch:0.95};frame();
      snd.yes&&snd.yes();say('The box comes open in one piece! Now drag each face down until it lies flat.','good');hands();paint();}
    live.onDown=function(g){
      if(live.phase==='cut'&&g.what==='turn'){var e=edgeNear(g.p0);if(e>=0){var t0=dseg(g.p0,V.P[V.M.E[e][0]],V.P[V.M.E[e][1]]).t;g.trace={e:e,lo:t0,hi:t0};}return;}
      if(live.phase!=='cut'&&g.what==='turn'){var f=faceAt(g.p0);if(f>=0&&f!==live.N.root){var c=cen(PR[f]);g.fold={f:f,off:[g.p0.x-c[0],g.p0.y-c[1]],a0:live.ang[f]};}}};
    live.onMove=function(g,p){
      if(g.trace){var e=V.M.E[g.trace.e],h=dseg(p,V.P[e[0]],V.P[e[1]]);if(h.d<26){g.trace.lo=Math.min(g.trace.lo,h.t);g.trace.hi=Math.max(g.trace.hi,h.t);}
        if(!ghost){ghost=el('g',{'pointer-events':'none'},svg);el('line',{stroke:RED,'stroke-width':5,'stroke-linecap':'round',opacity:.5,'stroke-dasharray':'7 5'},ghost);el('text',{'font-size':22,'text-anchor':'middle'},ghost).textContent='✂';}
        var a=V.P[e[0]],b=V.P[e[1]],ln=ghost.firstChild,sc=ghost.lastChild;ln.setAttribute('x1',a[0]+(b[0]-a[0])*g.trace.lo);ln.setAttribute('y1',a[1]+(b[1]-a[1])*g.trace.lo);ln.setAttribute('x2',a[0]+(b[0]-a[0])*g.trace.hi);ln.setAttribute('y2',a[1]+(b[1]-a[1])*g.trace.hi);
        sc.setAttribute('x',p.x);sc.setAttribute('y',p.y-6);return;}
      if(g.fold){var f=g.fold.f,tg=[p.x-g.fold.off[0],p.y-g.fold.off[1]],best=live.ang[f],bd=1e9,keep=live.ang[f];
        for(var k=0;k<=36;k++){live.ang[f]=R90*k/36;var w=place(live.N,live.ang)[f],q=proj(w.c),d=Math.hypot(q[0]-tg[0],q[1]-tg[1]);if(d<bd-0.5){bd=d;best=live.ang[f];}}
        live.ang[f]=best;if(Math.abs(best-keep)>1e-6)paint();return;}
      if(g.what==='turn'){turn(g,p);paint();return;}
      if(g.what==='stk'){if(!ghost)ghost=el('circle',{r:10,fill:BLUE,'pointer-events':'none'},svg);ghost.setAttribute('cx',p.x);ghost.setAttribute('cy',p.y);}};
    live.onUp=function(g,p){if(ghost){ghost.remove();ghost=null;}
      if(g.trace){if(g.trace.hi-g.trace.lo>0.75){var k=g.trace.e;
          if(live.cuts[k])say('You cut this edge already.','');
          else{var c2={};for(var x in live.cuts)c2[x]=1;c2[k]=1;
            if(!joined(c2))no('Careful: that cut would cut a face right off. Keep every face joined to the box.');
            else{live.cuts[k]=1;snd.click&&snd.click();say('');paint();if(Object.keys(live.cuts).length===7)return setTimeout(freed,350);}}}
        else if(Math.hypot(p.x-g.p0.x,p.y-g.p0.y)>8)say('Run the scissors along the whole edge, from one end to the other.','');paint();return;}
      if(g.fold){var f=g.fold.f;live.ang[f]=live.ang[f]>R90/2?R90:0;if(live.ang[f]!==g.fold.a0)snd.click&&snd.click();paint();after();return;}
      if(g.what==='stk'){var fc=faceAt(p);if(fc<0)return;if(fc===live.stick.red)return no('The red star is on that face. Put the blue sticker on a different face.');
        live.stick.blue=fc;snd.click&&snd.click();say('');paint();after();}};
    svg.addEventListener('keydown',function(e){var d={ArrowLeft:[-0.25,0],ArrowRight:[0.25,0],ArrowUp:[0,-0.25],ArrowDown:[0,0.25]}[e.key];if(!d)return;e.preventDefault();live.cam.yaw+=d[0];live.cam.pitch=Math.max(-1.35,Math.min(1.35,live.cam.pitch+d[1]));paint();});
    var asked=false;
    function all(v){return live.ang.every(function(a,k){return k===live.N.root||a===v;});}
    function ask(){if(asked)return;asked=true;
      if(r.q==null){snd.yes&&snd.yes();return nextRound();}
      askRow(asksEl,st,save,'n'+st.r,r.q,String(r.a),r.u||'',function(){snd.yes&&snd.yes();asksEl.innerHTML='';say('✅ '+(r.yes||'Right.'),'good');nextRound();},r.hint||'Count on the net.',r.m,say);}
    function verdict(closes){choices.innerHTML='';
      [['✅ It closes: a cube',true],['❌ Faces overlap: not a cube net',false]].forEach(function(o){var b=document.createElement('button');b.type='button';b.className='ok-btn';b.textContent=o[0];choices.appendChild(b);
        b.onclick=function(){if(o[1]!==closes)return no(closes?'Look again: does every face have its own spot? Turn the box to see every side.':'Look for red: two faces landed in the same spot. Turn the box: is a side left open?');
          choices.innerHTML='';say(closes?'Right: every face found its own spot, so the box closes.':'Right: two faces fight for one spot, and another side stays open. Six squares are not always a cube net.','good');ask();};});}
    function after(){
      if(live.phase==='open'){if(all(0)){if(r.refold){live.phase='fold';say('Flat! Now fold it back up into the box, one face at a time.','good');hands();return;}say('Flat on the table in one piece: a net.','good');ask();}return;}
      if(live.phase!=='fold'||!all(R90))return;
      var ov=Object.keys(live.ov||{}).length,closes=!ov;
      if(r.opp!=null){if(live.stick.blue==null)return no('Drag the blue sticker onto a face first. Then fold.');
        var a=Wd[live.stick.red].n,b=Wd[live.stick.blue].n;
        if(a[0]*b[0]+a[1]*b[1]+a[2]*b[2]<-0.9){say('The stickers face each other across the box: opposite faces. Notice they never touched in the flat net.','good');return ask();}
        return no('The two stickers are on faces that meet at an edge. Unfold some faces, move the blue sticker, and fold again.');}
      if(r.verdict)return verdict(closes);
      if(!closes)return no('Two faces landed in the same spot. Unfold and look again.');
      say(r.cut?'Folded back into a closed box.':'Every face found its own spot: the box closes.','good');ask();}
    api.net=function(){return live.N?{par:live.N.par,root:live.N.root,ang:live.ang,phase:live.phase,stick:live.stick,ov:Object.keys(live.ov||{}).map(Number)}:{phase:live.phase};};
    api.cuts=function(){return Object.keys(live.cuts).map(Number);};
    api.view=function(){return V;};api.cam=function(){return live.cam;};
    api.facePt=function(k){return cen(PR[k]).slice(0,2);};
    /* a point on face k that a finger would actually press (not covered by a nearer face), or null */
    api.grabPt=function(k){if(!PR)return null;var Q=PR[k];for(var i=0;i<=8;i++)for(var j=0;j<=8;j++){var a=0.1+0.8*i/8,b=0.1+0.8*j/8;
        var x=(Q[0][0]*(1-a)+Q[1][0]*a)*(1-b)+(Q[3][0]*(1-a)+Q[2][0]*a)*b,y=(Q[0][1]*(1-a)+Q[1][1]*a)*(1-b)+(Q[3][1]*(1-a)+Q[2][1]*a)*b;
        if(faceAt({x:x,y:y})===k)return [x,y];}return null;};
    api.foldPt=function(k,deg){var A=live.ang.slice();A[k]=deg*Math.PI/180;return proj(place(live.N,A)[k].c).slice(0,2);};
    api.tray=function(){return [W-36,Hh-30];};
  }

  /* ═══ frame (17.03): build a straw frame on a box, a straw on every edge ═══
     round = { L, W, H, task, asks:[{q, a, hint}], yes } — the frame is marked every centimeter along its edges; a cup of
     straws sits on a centimeter ruler (one straw of each length the box needs; the cup never runs out). Drag a straw
     onto an edge: it stays only if it is that edge's length. When every edge has its straw, the asks come one by one. */
  function drawFrame(){
    fresh();var r=cur();
    if(st.done||st.r>=RS.length){doneView(RS.length>1?'Every frame is built. ✓':'Built. ✓');var z=RS[RS.length-1];if(z)render(svg,z.L,z.W,z.H,{yaw:0.6,pitch:0.42},{s:Math.min(170/Math.max(z.L,z.W,z.H),28),cx:150,faceFill:function(){return 'rgba(244,230,195,.25)';},edgeCol:function(){return ORANGE;}});return;}
    roundEl.textContent=RS.length>1?'Frame '+(st.r+1)+' of '+RS.length:'';todo.innerHTML=r.task||'';
    hand.textContent='✋ Drag a straw from the cup onto an edge of the box. Measure first: each straw lies on the ruler, and each edge is marked every centimeter. Drag the table to turn the box.';
    svg.setAttribute('aria-label','A box drawn as a see-through frame, marked every centimeter, and a cup of straws lying on a centimeter ruler');
    if(!live.cam){say('');live.cam={yaw:0.6,pitch:0.42};live.put={};}
    el('rect',{x:0,y:0,width:W,height:Hh,fill:'transparent','data-grab':'turn',tabindex:'0',role:'button','aria-label':'the box: drag to turn it; arrow keys turn it too'},svg);
    var boxG=el('g',{'pointer-events':'none'},svg),trayG=el('g',{},svg),ghost=null,V=null,s=Math.min(170/Math.max(r.L,r.W,r.H),28);
    var lens=[r.L,r.W,r.H].filter(function(v,i,a){return a.indexOf(v)===i;}).sort(function(a,b){return b-a;}),COL=['#C8102E','#1A6B8E','#2DB87A'];
    function colOf(len){return COL[lens.indexOf(len)%3];}
    var TX=300,TS=Math.min(17,145/Math.max.apply(0,lens)),TY=Hh-40;
    /* the cup: one straw of each length lying on the ruler, from 0 */
    el('rect',{x:TX-10,y:TY-30-lens.length*22,width:W-TX+4,height:lens.length*22+72,rx:10,fill:'#fff',stroke:'#c9b48a','stroke-width':2},trayG);
    el('text',{x:TX,y:TY-38-lens.length*22+22,'font-size':10,fill:'#5a6478'},trayG).textContent='straws (the cup never runs out)';
    lens.forEach(function(len,k){var y=TY-18-k*22,g=el('g',{'data-grab':'s'+len,tabindex:'0',role:'button','aria-label':'a straw: drag it onto an edge'},trayG);
      el('rect',{x:TX-2,y:y-9,width:len*TS+6,height:18,fill:'transparent'},g);
      el('line',{x1:TX,y1:y,x2:TX+len*TS,y2:y,stroke:colOf(len),'stroke-width':6,'stroke-linecap':'butt'},g);
      el('line',{x1:TX,y1:y-2,x2:TX+len*TS,y2:y-2,stroke:'#fff','stroke-width':1,opacity:.6},g);});
    /* the ruler, in centimeters */
    var RL=Math.max.apply(0,lens);el('rect',{x:TX-4,y:TY-2,width:RL*TS+8,height:22,fill:'#F4D78A',stroke:'#8a6a1a','stroke-width':1.5},trayG);
    for(var c=0;c<=RL;c++){el('line',{x1:TX+c*TS,y1:TY-2,x2:TX+c*TS,y2:TY+8,stroke:'#3f2716','stroke-width':1.2},trayG);el('text',{x:TX+c*TS,y:TY+18,'text-anchor':'middle','font-size':9,fill:'#3f2716'},trayG).textContent=c;}
    el('text',{x:TX+RL*TS+8,y:TY+18,'font-size':9,fill:'#3f2716'},trayG).textContent='cm';
    function elen(M,i){var a=M.V[M.E[i][0]],b=M.V[M.E[i][1]];return Math.round(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]));}
    function paint(){boxG.innerHTML='';V=render(boxG,r.L,r.W,r.H,live.cam,{s:s,cx:150,ticks:true,faceFill:function(){return 'rgba(244,230,195,.28)';},edgeCol:function(i){return live.put[i]?colOf(elen(V0,i)):null;}});}
    var V0=model(r.L,r.W,r.H);paint();
    function edgeNear(p){var b=-1,bd=16;V.M.E.forEach(function(e,i){var d=dseg(p,V.P[e[0]],V.P[e[1]]).d;if(d<bd){bd=d;b=i;}});return b;}
    live.onMove=function(g,p){if(g.what==='turn'){turn(g,p);paint();return;}
      var len=+g.what.slice(1);if(!ghost)ghost=el('line',{stroke:colOf(len),'stroke-width':6,opacity:.75,'pointer-events':'none'},svg);
      ghost.setAttribute('x1',p.x-len*TS/2);ghost.setAttribute('y1',p.y);ghost.setAttribute('x2',p.x+len*TS/2);ghost.setAttribute('y2',p.y);};
    live.onUp=function(g,p){if(ghost){ghost.remove();ghost=null;}if(g.what==='turn')return;
      var len=+g.what.slice(1),e=edgeNear(p);if(e<0)return;
      if(live.put[e])return say('That edge has its straw already.','');
      var el2=elen(V0,e);if(len!==el2)return no('That straw is '+(len>el2?'too long':'too short')+' for this edge. Count the centimeter marks along the edge.');
      live.put[e]=1;snd.click&&snd.click();say('');paint();if(Object.keys(live.put).length===12)built();};
    svg.addEventListener('keydown',function(e){var d={ArrowLeft:[-0.25,0],ArrowRight:[0.25,0],ArrowUp:[0,-0.25],ArrowDown:[0,0.25]}[e.key];if(!d)return;e.preventDefault();live.cam.yaw+=d[0];live.cam.pitch=Math.max(-1.35,Math.min(1.35,live.cam.pitch+d[1]));paint();});
    var k=0;
    function built(){say('Every edge has its straw. Now count.','good');k=0;ask();}
    function ask(){var A=(r.asks||[])[k];if(!A){snd.yes&&snd.yes();say('✅ '+(r.yes||'Frame built.'),'good');return nextRound();}
      askRow(asksEl,st,save,'f'+st.r+'_'+k,A.q,String(A.a),A.u||'',function(){snd.yes&&snd.yes();k++;ask();},A.hint||'Count the straws of each color.',A.m,say);}
    api.view=function(){return V;};api.cam=function(){return live.cam;};api.placed=function(){return Object.keys(live.put).map(Number);};
    api.straw=function(len){var i=lens.indexOf(len);return i<0?null:[TX+len*TS/2,TY-18-i*22];};
    api.edgeLen=function(i){return elen(V0,i);};
  }
  function draw(){if(!st.done)asksEl.innerHTML='';if(mode==='parts')drawParts();else if(mode==='size')drawSize();else if(mode==='net')drawNet();else if(mode==='frame')drawFrame();}
  $('.bx-redo',root).onclick=function(){st={r:0,done:false,ans:{}};live={};save();asksEl.innerHTML='';say('');draw();};
  draw();
  if(st.done)setTimeout(function(){cfg.onDone&&cfg.onDone(root);},0);
  return api;
}
K.boxBoard=boxBoard;
/* OAOKit.boxNet (4.17.03 keepsake) — a printable cut-and-fold net of the student's own box, at real centimeters.
   cfg = { key, L, W, H (cm), name, labels:{back,front,left,right,bottom}, title }
   Faces laid out as a cross around the top: back, top, front, bottom in a column; the two ends beside the top.
   Drag a crayon from the box of crayons onto a face to color it (or tap a crayon, then a face). The student's name goes on
   the top. 🖨️ Print my net prints only the net, solid lines to cut, dashed lines to fold, at real size (scaled down to
   fit the page only if it must). */
function boxNet(root,cfg){
  var key=cfg.key,st=ls(key,null)||{fill:{}},L=cfg.L,Wd=cfg.W,H=cfg.H,PX=22;
  var F={back:[H,0,L,H],top:[H,H,L,Wd],front:[H,H+Wd,L,H],bottom:[H,2*H+Wd,L,Wd],left:[0,H,H,Wd],right:[H+L,H,H,Wd]};
  var NW=L+2*H,NH=2*H+2*Wd,COLS=['#F6C1C1','#FFE08A','#BFE3B4','#B9D7F0','#D9C6EE','#F7C99B'],pick=null;
  root.classList.add('ok-tool');
  root.innerHTML='<p class="ok-do">Drag a crayon onto a face to color it. Your name goes on the top.</p>'
    +'<label style="font-weight:800">Name on the box: <input class="bn-name" maxlength="24" autocomplete="off" style="font:800 15px Nunito,sans-serif;padding:4px 8px;border:2px solid #c9b48a;border-radius:8px"></label>'
    +'<div class="bx-wrap bn-wrap"></div><div class="ok-row"><button type="button" class="ok-btn bn-print">🖨️ Print my net</button></div><p class="u13-hand bn-note"></p>';
  var wrap=root.querySelector('.bn-wrap'),nm=root.querySelector('.bn-name'),note=root.querySelector('.bn-note');
  nm.value=st.name||cfg.name||'';
  function save(){lsSet(key,st);}
  function txt(g,x,y,s,size,col){var t=el('text',{x:x,y:y,'text-anchor':'middle','dominant-baseline':'middle','font-size':size,'font-family':'Nunito,sans-serif','font-weight':900,fill:col||'#2b2118','pointer-events':'none'},g);t.textContent=s;return t;}
  function lab(k){return k==='top'?(st.name||'My box'):((cfg.labels||{})[k]||'');}
  /* the net itself, in cm units (u = 1 cm) */
  function net(u,print){var svgN=el('svg',{viewBox:'-0.3 -0.3 '+(NW+0.6)+' '+(NH+0.6)});var g=el('g',{},svgN);
    Object.keys(F).forEach(function(k){var f=F[k];el('rect',{x:f[0],y:f[1],width:f[2],height:f[3],fill:st.fill[k]||'#FFFDF6','data-face':k},g);
      var fs=Math.max(0.28,Math.min(0.7,Math.min(f[2],f[3])/4,f[2]/Math.max(4,lab(k).length*0.62)));txt(g,f[0]+f[2]/2,f[1]+f[3]/2,lab(k),fs);});
    /* cut lines: the outline; fold lines: the shared edges, dashed */
    var pts=[[H,0],[H+L,0],[H+L,H],[NW,H],[NW,H+Wd],[H+L,H+Wd],[H+L,NH],[H,NH],[H,H+Wd],[0,H+Wd],[0,H],[H,H]];
    el('polygon',{points:pts.map(function(q){return q.join(',');}).join(' '),fill:'none',stroke:'#2b2118','stroke-width':0.06},g);
    [[H,H,H+L,H],[H,H+Wd,H+L,H+Wd],[H,2*H+Wd,H+L,2*H+Wd],[H,H,H,H+Wd],[H+L,H,H+L,H+Wd]].forEach(function(s){
      el('line',{x1:s[0],y1:s[1],x2:s[2],y2:s[3],stroke:'#2b2118','stroke-width':0.04,'stroke-dasharray':'0.25 0.18'},g);});
    if(print){svgN.setAttribute('width',(NW+0.6)*u+'cm');svgN.setAttribute('height',(NH+0.6)*u+'cm');}
    return svgN;}
  function draw(){wrap.innerHTML='';var sv=el('svg',{viewBox:'0 0 460 '+Math.max(220,NH*PX+30),'class':'bx-svg bn-svg',role:'img','aria-label':'Your box laid flat as a net, and a box of crayons'});wrap.appendChild(sv);
    var n=net(1,false);n.setAttribute('x',8);n.setAttribute('y',8);n.setAttribute('width',(NW+0.6)*PX);n.setAttribute('height',(NH+0.6)*PX);sv.appendChild(n);
    var cx=Math.min(460-70,NW*PX+40);
    el('text',{x:cx+20,y:18,'text-anchor':'middle','font-size':10,fill:'#5a6478'},sv).textContent='crayons';
    COLS.forEach(function(c,i){var g=el('g',{'data-grab':'c'+i,tabindex:'0',role:'button','aria-label':'a crayon: drag it onto a face'},sv);
      el('rect',{x:cx,y:28+i*30,width:40,height:16,rx:4,fill:c,stroke:pick===i?'#2b2118':'#8a7a5a','stroke-width':pick===i?3:1.5},g);
      el('polygon',{points:(cx+40)+','+(30+i*30)+' '+(cx+50)+','+(36+i*30)+' '+(cx+40)+','+(42+i*30),fill:c,stroke:'#8a7a5a'},g);});
    sv.addEventListener('pointerdown',function(e){var t=e.target.closest('[data-grab]');if(!t)return faceTap(e);e.preventDefault();var i=+t.getAttribute('data-grab').slice(1),ghost=null;
      function mv(ev){var p=pt(sv,ev);if(!ghost)ghost=el('circle',{r:9,fill:COLS[i],stroke:'#2b2118','pointer-events':'none'},sv);ghost.setAttribute('cx',p.x);ghost.setAttribute('cy',p.y);}
      function up(ev){document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);if(ghost)ghost.remove();
        var k=faceAt(ev);if(k){color(k,i);}else{pick=pick===i?null:i;draw();}}
      document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up);});
    function faceTap(e){if(pick==null)return;var k=faceAt(e);if(k)color(k,pick);}
  }
  function pt(sv,e){var p=sv.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(sv.getScreenCTM().inverse());}
  function faceAt(e){var t=document.elementFromPoint(e.clientX,e.clientY);return t&&root.contains(t)&&t.getAttribute('data-face');}
  function color(k,i){st.fill[k]=COLS[i];save();snd.click&&snd.click();draw();}
  nm.oninput=function(){st.name=nm.value.trim();save();draw();};
  root.querySelector('.bn-print').onclick=function(){var fit=Math.min(1,18.6/(NW+0.6),24.6/(NH+0.6));
    var pr=document.createElement('div');pr.className='bn-printarea';
    pr.innerHTML='<h2 style="font:900 20px Nunito,sans-serif;margin:0 0 6px">'+(cfg.title||'My box')+'</h2><p style="font:700 13px Nunito,sans-serif;margin:0 0 10px">Cut on the solid lines. Fold on the dashed lines. Tape the edges.'+(fit<1?' (Printed smaller to fit the page.)':'')+'</p>';
    pr.appendChild(net(fit,true));document.body.appendChild(pr);document.body.classList.add('bn-printing');
    var done=function(){document.body.classList.remove('bn-printing');pr.remove();window.removeEventListener('afterprint',done);};
    window.addEventListener('afterprint',done);st.printed=1;save();note.textContent='Your net is ready to print. Cut, fold and tape it into your box.';
    try{window.print();}catch(e){}setTimeout(function(){if(document.body.contains(pr)&&!window.matchMedia('print').matches)done();},1500);
    cfg.onPrint&&cfg.onPrint();};
  if(!document.getElementById('bn-style')){var s=document.createElement('style');s.id='bn-style';
    s.textContent='.bn-printarea{display:none}@media print{body.bn-printing>*:not(.bn-printarea){display:none!important}body.bn-printing .bn-printarea{display:block!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}@page{margin:0.5in}}';document.head.appendChild(s);}
  draw();
  var api={state:st,el:root,dims:function(){return [NW,NH];},crayon:function(i){var sv=wrap.querySelector('svg'),cx=Math.min(460-70,NW*PX+40);return [cx+20,36+i*30];},face:function(k){var f=F[k];return [8+(f[0]+0.3+f[2]/2)*PX,8+(f[1]+0.3+f[3]/2)*PX];}};
  root._bn=api;return api;
}
K.boxNet=boxNet;
})(OAOKit);

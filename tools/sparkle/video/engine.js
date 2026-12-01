/* Unit 13 Learn video engine: a deterministic frame renderer. renderAt(t) rebuilds the frame for time t (seconds),
   so frame capture is exact and every change sits on a word time from the ElevenLabs transcript (words.js). */
var EV=[];function at(t,fn){EV.push({t:t,fn:fn});}
var SKY='#7FD0EE',BLUE='#1A6B8E',NAVY='#0E1C42',EDGE='#9DB7C9',RED='#C2415B',GOLD='#F2B705';
function norm(s){return s.toLowerCase().replace(/[^a-z0-9.]/g,'').replace(/\.$/,'');}
/* the time a phrase starts in the narration (nth time it is said), on the video clock */
function T(phrase,n){n=n||1;var p=phrase.split(/\s+/).map(norm),W=WORDS.words.filter(function(w){return w.type==='word';});
  for(var i=0;i+p.length<=W.length;i++){var ok=true;for(var k=0;k<p.length;k++)if(norm(W[i+k].text)!==p[k]){ok=false;break;}
    if(ok&&--n===0)return TIMES.body+W[i].start;}
  throw new Error('phrase not found: '+phrase);}
/* captions: the narration's sentences */
var CAPS=(function(){var W=WORDS.words.filter(function(w){return w.type==='word';}),out=[],cur=null;
  W.forEach(function(w){if(!cur)cur={t:TIMES.body+w.start,s:[]};cur.s.push(w.text);if(/[.?!]$/.test(w.text)){out.push(cur);cur=null;}});
  if(cur)out.push(cur);return out.map(function(c){return {t:c.t,s:c.s.join(' ')};});})();
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');}

/* ── state ── */
function fresh(){return {title:'',vis:[],side:[]};}
function put(S,html,born,key){S.vis.push({h:html,b:born,k:key});}
function setVis(S,html,born,keep){S.vis=[{h:html,b:keep?-99:born}];}
function chip(S,born,head,text,sub,kind){S.side.push({h:'<div class="chip '+(kind||'')+'"><h4>'+head+'</h4><p>'+text+(sub?'<small>'+sub+'</small>':'')+'</p></div>',b:born});}
function clearSide(S){S.side=[];}

/* ── pictures (the page's own pieces: a tenth is sky blue, a whole is the deep rod blue) ── */
function pitcher(n,full,hl){var b='',h=30,w=84,H=h*10;
  for(var i=0;i<10;i++){var on=i<n,y=H-(i+1)*h;b+='<rect x="0" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+(on?(full?BLUE:(hl&&i>=n-hl?GOLD:SKY)):'#fff')+'" stroke="'+EDGE+'" stroke-width="1"/>';}
  return '<svg width="'+(w+8)+'" height="'+(H+30)+'" viewBox="-4 -26 '+(w+8)+' '+(H+30)+'"><text x="'+(w/2)+'" y="-8" text-anchor="middle" font-size="16" font-weight="800" fill="'+NAVY+'">1 L</text>'+b
    +'<rect x="0" y="0" width="'+w+'" height="'+H+'" fill="none" stroke="'+NAVY+'" stroke-width="3" rx="4"/></svg>';}
function pitchers(whole,t,hl){var s='';for(var i=0;i<whole;i++)s+=pitcher(10,true);s+=pitcher(t,false,hl);
  return '<div style="display:flex;gap:22px;align-items:flex-end">'+s+'</div>';}
/* tray: o = {w,t,h, coins, glow:'t'|'h', gone:{t:n}} */
function tray(o){var coins=o.coins,hasH=o.h!=null,N=coins?['dollars','dimes','pennies']:['liters','tenths','hundredths'];
  function col(title,inner,wd,glow){return '<div style="width:'+wd+'px;background:#fff;border:3px solid '+(glow?GOLD:NAVY)+';border-radius:14px;padding:10px 12px;'+(glow?'box-shadow:0 0 0 5px rgba(242,183,5,.35)':'')+'">'
    +'<div style="font:800 20px Inter;color:'+NAVY+';margin-bottom:8px">'+title+'</div>'+inner+'</div>';}
  var wh='';for(var i=0;i<o.w;i++){if(coins)wh+='<span style="display:inline-flex;width:70px;height:36px;margin:3px;border-radius:5px;background:#CFE3C6;border:2px solid #5C8A55;font:900 15px Inter;color:#2F5D33;align-items:center;justify-content:center">$1</span>';
    else{var r='';for(var k=0;k<10;k++)r+='<span style="display:block;width:22px;height:9px;background:'+BLUE+';border-bottom:1px solid rgba(255,255,255,.4)"></span>';wh+='<span style="display:inline-block;margin:3px;border:2px solid '+NAVY+';border-radius:3px">'+r+'</span>';}}
  var per=hasH?5:10;
  function slots(n,p,size){var rows=Math.max(hasH?2:1,Math.ceil(n/per)),s='',faded=(o.gone&&o.gone[p])||0;
    for(var r=0;r<rows;r++){s+='<div style="display:flex;border:1px dashed '+EDGE+';margin-bottom:'+(hasH&&r%2===0?0:5)+'px;width:max-content">';
      for(var c=0;c<per;c++){var k=r*per+c,on=k<n,fd=on&&k>=n-faded;
        var inner=coins&&on?'<span style="display:inline-flex;width:'+(size-6)+'px;height:'+(size-6)+'px;border-radius:50%;align-items:center;justify-content:center;font:800 '+(p==='t'?11:10)+'px Inter;'+(p==='t'?'background:#D8DDE3;border:2px solid #8F949C;color:#3A3F47':'background:#D9925A;border:2px solid #9A5A2E;color:#4A2410')+'">'+(p==='t'?'10¢':'1¢')+'</span>':'';
        s+='<span style="display:flex;align-items:center;justify-content:center;width:'+size+'px;height:'+(p==='t'&&!coins?54:size)+'px;border-right:1px dashed #d4e3ea;'+(on&&!coins?'background:'+SKY+';':'')+(fd?'opacity:.25;':'')+'">'+inner+'</span>';}
      s+='</div>';}return s;}
  var sz=hasH?40:38;
  var h='<div style="display:flex;gap:16px;align-items:flex-start;zoom:'+(hasH?1.15:1.22)+'">'+col(N[0],'<div style="min-height:70px">'+(wh||'<span style="font:700 18px Inter;color:#8A94A8">none</span>')+'</div>',hasH?170:220,o.glow==='w')
    +col(N[1],slots(o.t,'t',sz),sz*per+30,o.glow==='t');
  if(hasH)h+=col(N[2],slots(o.h,'h',sz),sz*per+30,o.glow==='h');
  return h+'</div>';}
/* column: a over b. o = {a,b,op,ans:'2.8' (blanks as spaces),carry:{pos:1},tops:{pos:'5'},strike:[pos],pad:[pos],hl:pos}; pos 0 = last place */
function column(o){var P=Math.max(dp(o.a),dp(o.b),o.ans?dp(o.ans):0),W=Math.max(ip(o.a),ip(o.b),o.ans?ip(o.ans.replace(/ /g,'0')):1);
  function dp(x){var i=x.indexOf('.');return i<0?0:x.length-i-1;}function ip(x){var i=x.indexOf('.');return (i<0?x:x.slice(0,i)).length;}
  function cells(x){var i=x.indexOf('.'),wpart=i<0?x:x.slice(0,i),f=i<0?'':x.slice(i+1),a=[];
    for(var k=0;k<W-wpart.length;k++)a.push('');for(k=0;k<wpart.length;k++)a.push(wpart[k]);for(k=0;k<P;k++)a.push(f[k]==null?null:f[k]);return a;}
  var n=W+P,cw=P>1?80:68,x0=70,Wd=x0+n*cw+40;
  function X(idx){return x0+idx*cw+(idx>=W?22:0)+cw/2;}
  function pos2idx(p){return n-1-p;}
  var g='',A=cells(o.a),B=cells(o.b),R=o.ans!=null?cells(o.ans):null;
  if(o.hl!=null){var hx=X(pos2idx(o.hl));g+='<rect x="'+(hx-cw/2+4)+'" y="10" width="'+(cw-8)+'" height="250" rx="10" fill="rgba(242,183,5,.18)"/>';}
  /* headers */
  var names=[];for(var i=0;i<n;i++){var d=i-(W-1);names.push(d===0?'ones':d===1?'tenths':d===2?'hundredths':d===-1?'tens':'');}
  for(i=0;i<n;i++)g+='<text x="'+X(i)+'" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#5E6C8C">'+names[i]+'</text>';
  for(var p in (o.carry||{}))g+='<text x="'+X(pos2idx(+p))+'" y="66" text-anchor="middle" font-size="28" font-weight="900" fill="#B5541F">'+o.carry[p]+'</text>';
  for(p in (o.tops||{}))g+='<text x="'+X(pos2idx(+p))+'" y="66" text-anchor="middle" font-size="26" font-weight="900" fill="#B5541F">'+o.tops[p]+'</text>';
  function row(arr,y,col,isA){var s='';arr.forEach(function(d,i){var cx=X(i);
      if(d===null){var pd=isA&&o.pad&&o.pad.indexOf(n-1-i)>=0;s+='<rect x="'+(cx-20)+'" y="'+(y-40)+'" width="40" height="48" rx="6" fill="none" stroke="'+RED+'" stroke-dasharray="5 4" stroke-width="2"/>'+(pd?'<text x="'+cx+'" y="'+y+'" text-anchor="middle" font-size="46" font-weight="900" fill="'+RED+'">0</text>':'');return;}
      s+='<text x="'+cx+'" y="'+y+'" text-anchor="middle" font-size="50" font-weight="900" fill="'+col+'">'+d+'</text>';
      if(isA&&o.strike&&o.strike.indexOf(n-1-i)>=0)s+='<line x1="'+(cx-20)+'" y1="'+(y-8)+'" x2="'+(cx+20)+'" y2="'+(y-30)+'" stroke="'+RED+'" stroke-width="4"/>';});
    s+='<text x="'+(x0+W*cw+11)+'" y="'+y+'" text-anchor="middle" font-size="50" font-weight="900" fill="'+col+'">.</text>';return s;}
  g+=row(A,124,NAVY,true)+row(B,190,NAVY,false);
  g+='<text x="30" y="190" text-anchor="middle" font-size="46" font-weight="900" fill="'+NAVY+'">'+(o.op==='-'?'−':'+')+'</text>';
  g+='<line x1="14" y1="208" x2="'+(Wd-14)+'" y2="208" stroke="'+NAVY+'" stroke-width="4"/>';
  if(R)g+=row(R.map(function(d){return d===' '?'':d;}),262,BLUE,false);
  return '<svg width="'+Math.round(Wd*1.4)+'" height="392" viewBox="0 0 '+Wd+' 280">'+g+'</svg>';}
function eq(html,u){return '<div class="eq">'+html+(u?'<span class="u">'+u+'</span>':'')+'</div>';}
function lab(t){return '<div class="lab">'+t+'</div>';}
function frac(n,d){return '<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 6px;line-height:1"><b>'+n+'</b><i style="display:block;width:100%;height:4px;background:'+NAVY+';margin:4px 0"></i><b>'+d+'</b></span>';}

/* ── render ── */
var $=function(s){return document.querySelector(s);};
function fade(b,t){var a=Math.max(0,Math.min(1,(t-b)/0.35));return 'opacity:'+a+';transform:translateY('+((1-a)*10)+'px)';}
var EVS=null;
window.renderAt=function(t){if(!EVS)EVS=EV.slice().sort(function(a,b){return a.t-b.t;});
  var card=null;
  if(t<TIMES.body-0.45)card=OPEN;else if(t>=TIMES.close-0.45)card=CLOSE;
  $('#card').style.display=card?'flex':'none';$('#board').style.display=card?'none':'block';
  if(card){var a=Math.max(0,Math.min(1,(t-(card===OPEN?0:TIMES.close-0.45))/0.5));
    $('#card .em').textContent=card.em;$('#card h1').textContent=card.h1;$('#card h2').textContent=card.h2;$('#card p').textContent=card.p;
    $('#card>div').style.opacity=a;return;}
  var S=fresh();for(var i=0;i<EVS.length&&EVS[i].t<=t;i++)EVS[i].fn(S,EVS[i].t);
  $('#btitle').textContent=S.title;$('#pill').textContent=META.pill;
  $('#vis').innerHTML=S.vis.map(function(v){return '<div style="'+fade(v.b,t)+'">'+v.h+'</div>';}).join('');
  $('#side').innerHTML=S.side.map(function(v){return '<div style="'+fade(v.b,t)+'">'+v.h+'</div>';}).join('');
  var c='';for(i=0;i<CAPS.length;i++){if(CAPS[i].t<=t+0.05&&t<(CAPS[i+1]?CAPS[i+1].t:TIMES.body_end+0.6))c=CAPS[i].s;}
  $('#cap span').textContent=c;};
window.__ready=true;

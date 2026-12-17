/* Unit 15 (angles) picture helpers. Every function returns the INNER svg string; wrap with svg(...). */
var G15CORN='#E87D1E';
function g15f(n){return (Math.round(n*10)/10);}
function g15sector(cx,cy,r,a1,a2,fill,stroke){var p=pol(cx,cy,r,a1),q=pol(cx,cy,r,a2),span=((a2-a1)%360+360)%360;
  return '<path d="M'+cx+' '+cy+' L'+g15f(p[0])+' '+g15f(p[1])+' A'+r+' '+r+' 0 '+(span>180?1:0)+' 0 '+g15f(q[0])+' '+g15f(q[1])+' Z" fill="'+fill+'" stroke="'+(stroke||'none')+'" stroke-width="2"/>';}
/* one corner of a sheet of paper: corner at the vertex, edges along q and q+90 */
function g15paper(cx,cy,s,q,right){var a=pol(cx,cy,s,q),b=pol(cx,cy,s*1.4142,q+45),c=pol(cx,cy,s,q+90),m=22,
    r1=pol(cx,cy,m,q),r2=pol(cx,cy,m*1.4142,q+45),r3=pol(cx,cy,m,q+90);
  return '<polygon points="'+cx+','+cy+' '+g15f(a[0])+','+g15f(a[1])+' '+g15f(b[0])+','+g15f(b[1])+' '+g15f(c[0])+','+g15f(c[1])+'" fill="rgba(242,183,5,.28)" stroke="'+GOLD+'" stroke-width="3" stroke-dasharray="10 6"/>'
    +(right?'<polyline points="'+g15f(r1[0])+','+g15f(r1[1])+' '+g15f(r2[0])+','+g15f(r2[1])+' '+g15f(r3[0])+','+g15f(r3[1])+'" fill="none" stroke="'+NAVY+'" stroke-width="3"/>':'');}
/* o: cx,cy,len, base (dark ray angle, 0), a (orange ray angle), arc (radius) + label, arcCol, sq:[start angles], rt (right-angle mark),
   rays:[{a,col,len,dash,w}], arcs:[{a1,a2,r,col,w,dash,label,labR,lcol,lsz}], circle:r, vlabel, texts:[[x,y,s,size,col,anchor]] */
function g15ang(o){var cx=o.cx==null?300:o.cx,cy=o.cy==null?410:o.cy,len=o.len||270,base=o.base||0,s='';
  if(o.circle)s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+o.circle+'" fill="none" stroke="'+EDGE+'" stroke-width="3" stroke-dasharray="3 9"/>';
  (o.sq||[]).forEach(function(q){s+=g15paper(cx,cy,o.sqs||150,q,o.rt);});
  (o.rays||[]).forEach(function(r){var p=pol(cx,cy,r.len||len,r.a);s+=seg(cx,cy,p[0],p[1],r.col||NAVY,r.w||7,r.dash);});
  if(!o.norays){var pb=pol(cx,cy,len,base);s+=seg(cx,cy,pb[0],pb[1],NAVY,8);
    if(o.a!=null){var pa=pol(cx,cy,o.olen||len,o.a);s+=seg(cx,cy,pa[0],pa[1],G15CORN,8);}}
  var arcs=o.arcs||[];if(o.arc&&o.a!=null)arcs=[{a1:base,a2:o.a,r:o.arc,col:o.arcCol||RED,w:6,label:o.label,labR:o.labR||(o.arc+34),lcol:o.lcol,lsz:o.lsz}].concat(arcs);
  arcs.forEach(function(r){s+=arcp(cx,cy,r.r,r.a1,r.a2,r.col||RED,r.w||6,r.dash);
    if(r.label!=null){var span=((r.a2-r.a1)%360+360)%360,p=pol(cx,cy,r.labR||(r.r+34),r.a1+span/2);s+=txt(g15f(p[0]),g15f(p[1]+9),r.label,r.lsz||28,r.lcol||RED);}});
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="9" fill="'+NAVY+'"/>';
  if(o.vlabel)s+=txt(cx-14,cy+34,o.vlabel,22,BLUE,'end');
  (o.texts||[]).forEach(function(t){s+=txt(t[0],t[1],t[2],t[3]||24,t[4]||NAVY,t[5]);});
  return s;}
/* protractor, flat edge on the bottom, centre mark at (cx,cy). o: R, rows:'both'|'r'|'l', a (orange ray), dot (pencil dot angle),
   hi (highlight angle, read off both rows), count (gold sweep 0..count along the right row), fine:[lo,hi] 1-degree ticks, noray */
function g15proto(o){var cx=o.cx==null?390:o.cx,cy=o.cy==null?425:o.cy,R=o.R||330,rows=o.rows||'both',s='',v;
  s+='<path d="M'+(cx-R)+' '+cy+' A'+R+' '+R+' 0 0 1 '+(cx+R)+' '+cy+' Z" fill="rgba(127,208,238,.28)" stroke="'+BLUE+'" stroke-width="4"/>';
  s+=seg(cx-R-14,cy,cx+R+14,cy,BLUE,4);
  if(o.count!=null)s+=g15sector(cx,cy,R-8,0,o.count,'rgba(242,183,5,.35)');
  for(v=0;v<=180;v+=5){var big=v%10===0,p=pol(cx,cy,R,v),q=pol(cx,cy,R-(big?18:10),v);s+=seg(p[0],p[1],q[0],q[1],NAVY,big?2.5:1.5);}
  if(o.fine){for(v=o.fine[0];v<=o.fine[1];v++){if(v%5===0)continue;var p1=pol(cx,cy,R,v),q1=pol(cx,cy,R-8,v);s+=seg(p1[0],p1[1],q1[0],q1[1],RED,1.5);}}
  for(v=0;v<=180;v+=10){
    if(rows!=='l'){var pr=pol(cx,cy,R-36,v);s+=txt(g15f(pr[0]),g15f(pr[1]+6),v,17,NAVY);}
    if(rows!=='r'){var pl=pol(cx,cy,R-62,v);s+=txt(g15f(pl[0]),g15f(pl[1]+6),180-v,17,RED);}}
  var pb=pol(cx,cy,R+34,0);s+=seg(cx,cy,pb[0],pb[1],NAVY,7);
  if(o.a!=null&&!o.noray){var pa=pol(cx,cy,R+34,o.a);s+=seg(cx,cy,pa[0],pa[1],G15CORN,7);}
  if(o.hi!=null){var ph=pol(cx,cy,R-36,o.hi),pg=pol(cx,cy,R-62,o.hi);
    if(rows!=='l')s+='<circle cx="'+g15f(ph[0])+'" cy="'+g15f(ph[1])+'" r="19" fill="none" stroke="'+GOLD+'" stroke-width="5"/>';
    if(rows!=='r')s+='<circle cx="'+g15f(pg[0])+'" cy="'+g15f(pg[1])+'" r="19" fill="none" stroke="'+GOLD+'" stroke-width="5"/>';}
  if(o.dot!=null){var pd=pol(cx,cy,R,o.dot);s+='<circle cx="'+g15f(pd[0])+'" cy="'+g15f(pd[1])+'" r="8" fill="'+RED+'" stroke="#fff" stroke-width="2"/>';}
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="11" fill="#fff" stroke="'+RED+'" stroke-width="4"/>'+seg(cx-18,cy,cx+18,cy,RED,2)+seg(cx,cy-18,cx,cy+8,RED,2);
  (o.texts||[]).forEach(function(t){s+=txt(t[0],t[1],t[2],t[3]||22,t[4]||NAVY,t[5]);});
  return s;}
/* a whole angle split by a beam. o: cx,cy,len, p1,p2 (sizes), l1,l2,lw (labels) */
function g15split(o){var cx=o.cx==null?390:o.cx,cy=o.cy==null?420:o.cy,len=o.len||330,p1=o.p1,p2=o.p2,W=p1+p2,r=o.r||190,s='';
  s+=g15sector(cx,cy,r,0,p1,'rgba(26,107,142,.28)')+g15sector(cx,cy,r,p1,W,'rgba(242,183,5,.38)');
  [[0,NAVY],[p1,G15CORN],[W,NAVY]].forEach(function(x){var p=pol(cx,cy,len,x[0]);s+=seg(cx,cy,p[0],p[1],x[1],8);});
  s+=arcp(cx,cy,r+34,0,W,RED,6);
  var m=pol(cx,cy,r*0.62,p1/2),n=pol(cx,cy,r*0.62,p1+p2/2),w=pol(cx,cy,r+72,W/2);
  s+=txt(g15f(m[0]),g15f(m[1]+9),o.l1,30,NAVY)+txt(g15f(n[0]),g15f(n[1]+9),o.l2,30,NAVY)+txt(g15f(w[0]),g15f(w[1]+9),o.lw,32,RED);
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="9" fill="'+NAVY+'"/>';
  return s;}

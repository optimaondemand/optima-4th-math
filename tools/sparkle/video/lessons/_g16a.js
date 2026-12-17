/* Unit 16 (Abu'l-Wafa) picture helpers for 16-01..16-03. Pure functions, all prefixed g16a. Pictures are drawn in the 780 x 470 svg box. */
var G16A_DK='#8a5a00';
function g16aU(deg){return [Math.cos(deg*Math.PI/180),-Math.sin(deg*Math.PI/180)];}   /* screen unit vector for a math angle */
function g16aP(cx,cy,r,deg){var u=g16aU(deg);return [cx+r*u[0],cy+r*u[1]];}
/* square (right-angle) mark at vertex V, between screen directions d1 and d2 */
function g16aSqv(vx,vy,d1,d2,s,col){var a=Math.sqrt(d1[0]*d1[0]+d1[1]*d1[1]),b=Math.sqrt(d2[0]*d2[0]+d2[1]*d2[1]);
  var u=[d1[0]/a*s,d1[1]/a*s],w=[d2[0]/b*s,d2[1]/b*s];
  return '<path d="M'+(vx+u[0]).toFixed(1)+' '+(vy+u[1]).toFixed(1)+' L'+(vx+u[0]+w[0]).toFixed(1)+' '+(vy+u[1]+w[1]).toFixed(1)+' L'+(vx+w[0]).toFixed(1)+' '+(vy+w[1]).toFixed(1)+'" fill="none" stroke="'+(col||RED)+'" stroke-width="5" stroke-linejoin="miter"/>';}
function g16aSq(cx,cy,ang,s,col){return g16aSqv(cx,cy,g16aU(ang),g16aU(ang+90),s,col);}
/* set square (right-triangle ruler): right-angle corner at (cx,cy), legs L1 along ang and L2 along ang+90 */
function g16aSet(cx,cy,ang,L1,L2){var a=g16aP(cx,cy,L1,ang),b=g16aP(cx,cy,L2,ang+90);
  var inner=g16aP(cx,cy,26,ang),inner2=g16aP(cx,cy,26,ang+90);
  return '<polygon points="'+cx.toFixed(1)+','+cy.toFixed(1)+' '+a[0].toFixed(1)+','+a[1].toFixed(1)+' '+b[0].toFixed(1)+','+b[1].toFixed(1)+'" fill="rgba(242,183,5,.35)" stroke="'+ORANGE+'" stroke-width="4" stroke-linejoin="round"/>';}
function g16aLetter(cx,cy,r,deg,s){var p=g16aP(cx,cy,r,deg);return txt(p[0].toFixed(0),(p[1]+9).toFixed(0),s,28,NAVY);}
function g16aChev(x,y,ang,col){var a=g16aP(x,y,16,ang+150),b=g16aP(x,y,16,ang-150);
  return seg(a[0],a[1],x,y,col,5)+seg(b[0],b[1],x,y,col,5);}

/* 16-01: two lines crossing. o.rot (degrees), o.set 0 none/1 beside/2 on the crossing, o.hi highlight 2nd edge, o.q4 show 90 in all four corners,
   o.mark 1 square mark, o.page 1 draw a tilted page outline */
function g16aPerp(o){var cx=390,cy=235,H=185,r=o.rot||0,g='';
  if(o.page)g+='<rect x="30" y="8" width="720" height="454" rx="14" fill="rgba(255,255,255,.55)" stroke="'+EDGE+'" stroke-width="4" stroke-dasharray="10 8"/>'+txt(740,452,'edge of the page',20,'#6b7f90','end',700);
  if(o.set===1)g+=g16aSet(600,430,0,130,150);
  if(o.set===2)g+=g16aSet(cx,cy,r,150,150);
  if(o.hi){var e=g16aP(cx,cy,150,r+90);g+=seg(cx,cy,e[0],e[1],'rgba(242,183,5,.8)',16);}
  var p1=g16aP(cx,cy,H,r),p2=g16aP(cx,cy,H,r+180),p3=g16aP(cx,cy,H,r+90),p4=g16aP(cx,cy,H,r+270);
  g+=seg(p2[0],p2[1],p1[0],p1[1],BLUE,7)+seg(p4[0],p4[1],p3[0],p3[1],RED,7);
  g+='<circle cx="'+cx+'" cy="'+cy+'" r="7" fill="'+NAVY+'"/>';
  g+=g16aLetter(cx,cy,H+26,r+180,'A')+g16aLetter(cx,cy,H+26,r,'B')+g16aLetter(cx,cy,H+26,r+270,'C')+g16aLetter(cx,cy,H+26,r+90,'D');
  if(o.q4){for(var k=0;k<4;k++){var q=g16aP(cx,cy,62,r+45+90*k);g+=arcp(cx,cy,34,r+90*k+8,r+90*k+82,GOLD,5)+txt(q[0].toFixed(0),(q[1]+8).toFixed(0),'90°',22,G16A_DK);}}
  if(o.mark)g+=g16aSq(cx,cy,r,34,RED);
  return svg(g);}

/* 16-01: lines that stop short. o.ext 0 stubs, 1 dashed stretch, 2 stretch plus set square and square mark */
function g16aShort(o){var mx=520,my=330,g='';
  if(o.ext>=1)g+=seg(400,my,mx,my,BLUE,6,'4 12')+seg(mx,250,mx,my,RED,6,'4 12');
  if(o.ext>=2)g+=g16aSet(mx,my,90,130,130);
  g+=seg(90,my,400,my,BLUE,7)+seg(mx,40,mx,250,RED,7);
  g+=txt(90,my+40,'A',28)+txt(400,my+40,'B',28)+txt(mx+34,48,'C',28)+txt(mx+34,250,'D',28);
  if(o.ext===0)g+=txt(460,290,'gap',22,'#b14a35','middle',800)+seg(410,300,510,300,'#b14a35',3,'3 6');
  if(o.ext>=2){g+=g16aSq(mx,my,90,34,RED)+'<circle cx="'+mx+'" cy="'+my+'" r="7" fill="'+NAVY+'"/>';}
  return svg(g);}

/* 16-02: two lines and a ruler. o.lean 0/1, o.r1 / o.r2 ruler at x=190 / x=500 (1 ruler only, 2 ruler plus gap label), o.ext dashed run-on */
function g16aRuler(x,y0,gapPx,label){var g='<rect x="'+(x-15)+'" y="'+y0+'" width="30" height="240" rx="4" fill="rgba(242,183,5,.4)" stroke="'+ORANGE+'" stroke-width="3"/>';
  for(var k=0;k<=6;k++){g+=seg(x-15,y0+40*k,x-(k%1===0?4:8),y0+40*k,ORANGE,2.5)+txt(x-26,y0+40*k+5,k,14,G16A_DK,'end',700);}
  if(label){g+=seg(x,y0,x,y0+gapPx,GOLD,9)+txt(x+28,y0+gapPx/2+8,label,26,G16A_DK,'start',900);}
  return g;}
function g16aGap(o){var y1=130,xa=60,xb=640,g='',lean=!!o.lean;
  function y2(x){return lean?290-(x-190)*80/310:290;}
  var r1=o.r1,r2=o.r2;
  g+=seg(xa,y1,xb,y1,BLUE,7)+seg(xa,y2(xa),xb,y2(xb),RED,7);
  if(o.ext){g+=seg(xb,y1,770,y1,BLUE,5,'4 10')+seg(xb,y2(xb),770,y2(770),RED,5,'4 10');
    if(lean)g+=txt(770,y2(770)+36,'they meet past the page',20,'#b14a35','end',800);
    else g+=txt(770,y2(770)+34,'they never meet',20,'#b14a35','end',800);}
  g+=txt(xa-6,y1-18,'A',28,NAVY,'end')+txt(xb+10,y1-18,'B',28)+txt(xa-6,y2(xa)+36,'C',28,NAVY,'end')+txt(xb+10,y2(xb)+36,'D',28);
  if(r1){var gp=y2(190)-y1;g+=g16aRuler(190,y1,gp,r1===2?(gp/40)+' cm':'');}
  if(r2){var gq=y2(500)-y1;g+=g16aRuler(500,y1,gq,r2===2?(gq/40)+' cm':'');}
  return svg(g);}

/* 16-02: two lines both square to a third. o.m1 / o.m2 square marks, o.arr matching arrows on the two lines */
function g16aTrans(o){var g='',tx=390,ya=140,yb=330;
  g+=seg(tx,28,tx,442,NAVY,7)+txt(tx+16,52,'third line',20,NAVY,'start',800);
  g+=seg(150,ya,630,ya,BLUE,7)+seg(150,yb,630,yb,RED,7);
  g+=txt(124,ya+9,'A',28,NAVY,'end')+txt(656,ya+9,'B',28)+txt(124,yb+9,'C',28,NAVY,'end')+txt(656,yb+9,'D',28);
  if(o.m1)g+=g16aSq(tx,ya,0,34,GOLD).replace(/stroke-width="5"/,'stroke-width="6"');
  if(o.m2)g+=g16aSq(tx,yb,0,34,GOLD).replace(/stroke-width="5"/,'stroke-width="6"');
  if(o.m1)g+=txt(tx+80,ya-14,'90°',22,G16A_DK,'start',800);
  if(o.m2)g+=txt(tx+80,yb-14,'90°',22,G16A_DK,'start',800);
  if(o.arr)g+=g16aChev(250,ya,0,BLUE)+g16aChev(250,yb,0,RED)+g16aChev(530,ya,0,BLUE)+g16aChev(530,yb,0,RED);
  return svg(g);}

/* 16-02: parallel sides with matching arrows (tilted), o.lab to show the words */
function g16aPar(o){var g='',r=10,cx=390,cy=235,sp=95;
  var a1=g16aP(cx,cy-sp,250,r+180),b1=g16aP(cx,cy-sp,250,r),a2=g16aP(cx,cy+sp,250,r+180),b2=g16aP(cx,cy+sp,250,r);
  g+=seg(a1[0],a1[1],b1[0],b1[1],BLUE,8)+seg(a2[0],a2[1],b2[0],b2[1],RED,8);
  var m1=g16aP(cx,cy-sp,0,r),m2=g16aP(cx,cy+sp,0,r);
  g+=g16aChev(m1[0]+12,m1[1],r,BLUE).replace(/stroke-width="5"/g,'stroke-width="7"')+g16aChev(m2[0]+12,m2[1],r,RED).replace(/stroke-width="5"/g,'stroke-width="7"');
  g+=txt((a1[0]-16).toFixed(0),(a1[1]+9).toFixed(0),'A',30,NAVY,'end')+txt((b1[0]+16).toFixed(0),(b1[1]+9).toFixed(0),'B',30)+txt((a2[0]-16).toFixed(0),(a2[1]+9).toFixed(0),'C',30,NAVY,'end')+txt((b2[0]+16).toFixed(0),(b2[1]+9).toFixed(0),'D',30);
  return svg(g);}

/* 16-03: dot paper. 20 columns x 11 rows, spacing 36. o.segs = list of [c1,r1,c2,r2,color,dash], o.rings = [[c,r],...],
   o.steps = [[c,r,dc,dr,color,overLabel,vertLabel],...], o.marks = [[c,r,[dx,dy],[dx,dy]],...] screen directions */
function g16aDots(o){var ox=48,oy=36,sp=36,g='',X=function(c){return ox+c*sp;},Y=function(r){return oy+r*sp;};
  for(var r=0;r<=10;r++)for(var c=0;c<=19;c++)g+='<circle cx="'+X(c)+'" cy="'+Y(r)+'" r="3.5" fill="'+EDGE+'"/>';
  (o.steps||[]).forEach(function(s){var c=s[0],r=s[1],dc=s[2],dr=s[3],col=s[4]||ORANGE;
    g+=seg(X(c),Y(r),X(c+dc),Y(r),col,4,'3 8')+seg(X(c+dc),Y(r),X(c+dc),Y(r+dr),col,4,'3 8');
    for(var k=1;k<=Math.abs(dc);k++)g+='<circle cx="'+X(c+k*(dc>0?1:-1))+'" cy="'+Y(r)+'" r="6" fill="'+col+'"/>';
    for(var m=1;m<=Math.abs(dr);m++)g+='<circle cx="'+X(c+dc)+'" cy="'+Y(r+m*(dr>0?1:-1))+'" r="6" fill="'+col+'"/>';
    if(s[5])g+=txt(((X(c)+X(c+dc))/2).toFixed(0),(Y(r)+(dr<0?28:-14)).toFixed(0),s[5],24,G16A_DK,'middle',900);
    if(s[6])g+=txt((X(c+dc)+14).toFixed(0),((Y(r)+Y(r+dr))/2+8).toFixed(0),s[6],24,G16A_DK,'start',900);});
  (o.segs||[]).forEach(function(s){g+=seg(X(s[0]),Y(s[1]),X(s[2]),Y(s[3]),s[4]||BLUE,8,s[5]);
    g+='<circle cx="'+X(s[0])+'" cy="'+Y(s[1])+'" r="8" fill="'+(s[4]||BLUE)+'"/><circle cx="'+X(s[2])+'" cy="'+Y(s[3])+'" r="8" fill="'+(s[4]||BLUE)+'"/>';});
  (o.rings||[]).forEach(function(p){g+='<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="14" fill="none" stroke="'+GOLD+'" stroke-width="5"/>';});
  (o.marks||[]).forEach(function(m){g+=g16aSqv(X(m[0]),Y(m[1]),m[2],m[3],26,RED);});
  (o.tags||[]).forEach(function(t){g+=txt(X(t[0]),Y(t[1]),t[2],24,t[3]||NAVY,t[4]||'middle',900);});
  return svg(g);}

/* 16-03: ruler held still, set square slides along it. o.pos 0..2 (set square position), o.lines number of lines drawn (at positions 0..), o.sq mark squares, o.arr arrows */
function g16aSlide(o){var g='',yr=372,xs=[150,350,550],pos=o.pos||0;
  var n=o.lines||0;
  for(var k=0;k<n&&k<3;k++){g+=seg(xs[k],yr,xs[k],34,BLUE,7);}
  g+='<rect x="70" y="'+yr+'" width="640" height="48" rx="6" fill="rgba(26,107,142,.18)" stroke="'+BLUE+'" stroke-width="4"/>';
  for(var t=0;t<=30;t++){g+=seg(90+t*20,yr,90+t*20,yr+(t%5===0?20:11),BLUE,2.5);}
  g+=txt(390,yr+43,'ruler: held still',18,BLUE,'middle',800);
  g+=g16aSet(xs[pos],yr,0,130,330).replace('rgba(242,183,5,.35)','rgba(242,183,5,.30)');
  /* the set square's upright edge is the left leg: draw it with the vertical leg on the left */
  if(o.sq)for(var j=0;j<=pos&&j<3;j++)g+=g16aSq(xs[j],yr,0,30,RED);
  if(o.arr)for(var q=0;q<3&&q<Math.max(n,pos+1);q++)g+=g16aChev(xs[q],150,90,RED);
  return svg(g);}

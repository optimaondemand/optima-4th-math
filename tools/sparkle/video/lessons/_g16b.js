/* helpers for the Unit 16 films 16-04, 16-05, 16-06 (pure functions, all prefixed g16b) */
var g16bGreen='#2E9E5B',g16bPurple='#8A4FD0',g16bInk='#5C6F86';
function g16bP(pts){return pts.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' ');}
function g16bPoly(pts,fill,stroke,w,op,dash){return '<polygon points="'+g16bP(pts)+'" fill="'+fill+'" fill-opacity="'+(op==null?1:op)+'" stroke="'+(stroke||'none')+'" stroke-width="'+(w||4)+'" stroke-linejoin="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';}
function g16bU(a,b){var dx=b[0]-a[0],dy=b[1]-a[1],l=Math.sqrt(dx*dx+dy*dy)||1;return [dx/l,dy/l];}
function g16bRefl(p,a,b){var u=g16bU(a,b),dx=p[0]-a[0],dy=p[1]-a[1],t=dx*u[0]+dy*u[1],fx=a[0]+t*u[0],fy=a[1]+t*u[1];return [2*fx-p[0],2*fy-p[1]];}
function g16bRoundRect(x,y,w,h,fill,stroke,sw,r){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r||14)+'" fill="'+fill+'" stroke="'+(stroke||'none')+'" stroke-width="'+(sw||3)+'"/>';}

/* ---------- quadrilaterals ---------- */
var g16bSH={
 trapezoid:{v:[[5,110],[145,110],[85,30],[35,30]],par:[[0,2]],ra:[],eq:false},
 parallelogram:{v:[[0,110],[110,110],[145,30],[35,30]],par:[[0,2],[1,3]],ra:[],eq:false},
 rectangle:{v:[[5,110],[145,110],[145,30],[5,30]],par:[],ra:[0,1,2,3],eq:false},
 rhombus:{v:[[75,125],[145,70],[75,15],[5,70]],par:[],ra:[],eq:true},
 square:{v:[[25,125],[125,125],[125,25],[25,25]],par:[],ra:[0,1,2,3],eq:true}
};
function g16bPts(kind,ox,oy,s){return g16bSH[kind].v.map(function(p){return [ox+p[0]*s,oy+p[1]*s];});}
/* m: {par:1,ra:1,eq:1,hi:pairIndex,nums:1} */
function g16bShape(kind,ox,oy,s,m,fill){
  m=m||{};var sh=g16bSH[kind],v=g16bPts(kind,ox,oy,s),n=v.length,o='';
  o+=g16bPoly(v,fill||SKY,NAVY,4*Math.max(.8,s*.7),.85);
  if(m.par){sh.par.forEach(function(pr,k){
    var d=g16bU(v[pr[0]],v[(pr[0]+1)%n]);
    pr.forEach(function(i,j){var a=v[i],b=v[(i+1)%n],M=[(a[0]+b[0])/2,(a[1]+b[1])/2],dd=j?[-d[0],-d[1]]:d;
      var nn=[-d[1],d[0]],cnt=k+1;
      for(var c=0;c<cnt;c++){var off=(c-(cnt-1)/2)*9*s,C=[M[0]+d[0]*off,M[1]+d[1]*off];
        var p1=[C[0]-d[0]*6*s+nn[0]*8*s,C[1]-d[1]*6*s+nn[1]*8*s],p2=[C[0]+d[0]*4*s,C[1]+d[1]*4*s],p3=[C[0]-d[0]*6*s-nn[0]*8*s,C[1]-d[1]*6*s-nn[1]*8*s];
        o+='<polyline points="'+g16bP([p1,p2,p3])+'" fill="none" stroke="'+((m.hi!=null&&m.hi===k)?GOLD:RED)+'" stroke-width="'+(4*Math.max(1,s*.8))+'" stroke-linecap="round" stroke-linejoin="round"/>';}
    });});}
  if(m.hi!=null){var pr=sh.par[m.hi];if(pr)pr.forEach(function(i){var a=v[i],b=v[(i+1)%n];o+=seg(a[0],a[1],b[0],b[1],GOLD,8*Math.max(.8,s*.7));});}
  if(m.ra)sh.ra.forEach(function(i){var V=v[i],pu=g16bU(V,v[(i+n-1)%n]),nu=g16bU(V,v[(i+1)%n]),z=14*s;
    var a=[V[0]+pu[0]*z,V[1]+pu[1]*z],b=[a[0]+nu[0]*z,a[1]+nu[1]*z],c=[V[0]+nu[0]*z,V[1]+nu[1]*z];
    o+='<polyline points="'+g16bP([a,b,c])+'" fill="none" stroke="'+g16bGreen+'" stroke-width="'+(4*Math.max(1,s*.8))+'" stroke-linejoin="round"/>';});
  if(m.eq&&sh.eq)for(var i=0;i<n;i++){var a=v[i],b=v[(i+1)%n],M=[(a[0]+b[0])/2,(a[1]+b[1])/2],d=g16bU(a,b),nn=[-d[1],d[0]];
    o+=seg(M[0]+nn[0]*9*s,M[1]+nn[1]*9*s,M[0]-nn[0]*9*s,M[1]-nn[1]*9*s,g16bPurple,4*Math.max(1,s*.8));}
  if(m.nums)for(var j=0;j<n;j++){var a2=v[j],b2=v[(j+1)%n],M2=[(a2[0]+b2[0])/2,(a2[1]+b2[1])/2],cx=0,cy=0;v.forEach(function(p){cx+=p[0]/n;cy+=p[1]/n;});
    var ex=M2[0]-cx,ey=M2[1]-cy,el=Math.sqrt(ex*ex+ey*ey)||1;
    o+='<circle cx="'+(M2[0]+ex/el*26).toFixed(1)+'" cy="'+(M2[1]+ey/el*26).toFixed(1)+'" r="15" fill="'+NAVY+'"/>'+txt((M2[0]+ex/el*26).toFixed(1),(M2[1]+ey/el*26+7).toFixed(1),String(j+1),20,'#fff');}
  return o;}

function g16bQuad(){
  var v=[[170,350],[560,380],[640,130],[300,90]],o=g16bPoly(v,SKY,NAVY,5,.85);
  for(var j=0;j<4;j++){var a=v[j],b=v[(j+1)%4],M=[(a[0]+b[0])/2,(a[1]+b[1])/2],ex=M[0]-405,ey=M[1]-240,el=Math.sqrt(ex*ex+ey*ey);
    var x=M[0]+ex/el*34,y=M[1]+ey/el*34;o+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="19" fill="'+NAVY+'"/>'+txt(x.toFixed(1),(y+8).toFixed(1),String(j+1),24,'#fff');}
  return svg(o+txt(405,245,'4 sides',34,NAVY));}

function g16bCheck(n){
  var rows=[['How many pairs of parallel sides?',0],['How many right angles?',1],['Are all four sides equal?',2]],o='';
  rows.forEach(function(r,i){if(i>=n)return;var y=30+i*140;
    o+=g16bRoundRect(20,y,740,110,'#fff',i===n-1?GOLD:EDGE,i===n-1?6:3);
    o+='<circle cx="75" cy="'+(y+55)+'" r="30" fill="'+NAVY+'"/>'+txt(75,y+66,String(i+1),34,'#fff');
    o+=txt(125,y+66,r[0],i===0?31:34,NAVY,'start');});
  return svg(o);}

function g16bRow(n){
  var cells=[['trapezoid',130,0,'at least 1 pair parallel'],['parallelogram',390,0,'2 pairs parallel'],['rectangle',650,0,'4 right angles'],['rhombus',260,240,'4 equal sides'],['square',520,240,'4 right angles + 4 equal']],o='';
  cells.forEach(function(c,i){if(i>=n)return;var k=c[0],m={par:k==='trapezoid'||k==='parallelogram',ra:k==='rectangle'||k==='square',eq:k==='rhombus'||k==='square'};
    var fill=(i===n-1)?'#FFE9A8':SKY;
    o+=g16bShape(k,c[1]-75,c[2]-8,1,m,fill)+txt(c[1],c[2]+158,k,28,NAVY)+txt(c[1],c[2]+190,c[3],20,g16bInk,'middle',700);});
  return svg(o);}

function g16bTile(o){
  o=o||{};var m={par:o.par,hi:o.hi,nums:o.nums},s='';
  s+=g16bShape('parallelogram',55,110,1.8,m,o.best?'#FFE9A8':SKY);
  var names=['parallelogram','trapezoid','quadrilateral'],n=o.names||0;
  for(var i=0;i<n;i++){var y=150+i*100,hot=o.best&&i===0,dim=o.best&&i>0;
    if(hot)s+=g16bRoundRect(352,y-46,400,70,'#FFF4CC',GOLD,6);
    s+=txt(385,y+2,'✓',40,g16bGreen,'start')+txt(435,y+2,names[i],38,dim?'#9DB0C2':NAVY,'start');}
  return svg(s);}

/* ---------- lines of symmetry ---------- */
var g16bHalf=[[0,-120],[80,-70],[90,30],[50,110],[0,110]];
var g16bHalfB=[[0,-120],[80,-70],[150,-25],[90,30],[50,110],[0,110]];
function g16bFold(mode){
  var k=.85,cy=250;
  function abs(h,cx,mir){return h.map(function(p){return [cx+(mir?-p[0]:p[0])*k,cy+p[1]*k];});}
  var o='',cx1=mode==='one'?390:195;
  var right=mode==='stick'?g16bHalfB:g16bHalf;
  o+=g16bPoly(abs(g16bHalf,cx1,1),SKY,NAVY,4,.9)+g16bPoly(abs(right,cx1,0),SKY,NAVY,4,.9);
  o+=seg(cx1,cy-130*k-12,cx1,cy+118*k+12,RED,5,'12 7')+txt(cx1,cy+190,'fold line',24,RED);
  if(mode!=='one'){var cx2=585;
    o+=txt(390,cy-70,'fold ▶',30,g16bInk);
    var L=abs(g16bHalf,cx2,1),R=abs(right,cx2,1);
    o+=g16bPoly(L,BLUE,NAVY,4,.85)+g16bPoly(R,GOLD,mode==='stick'?RED:GOLD,mode==='stick'?5:3,.55);
    if(mode==='match')o+=txt(cx2,cy+190,'matches exactly ✓',26,g16bGreen);
    else o+=txt(cx2,cy+190,'paper sticks out ✗',26,RED)+seg(cx2-150,cy-18,cx2-88,cy-4,RED,5);}
  return svg(o);}

var g16bPA=[150,350],g16bPB=[470,350],g16bPC=[630,110],g16bPD=[310,110];
function g16bPieces(st){
  var A=g16bPA,B=g16bPB,C=g16bPC,D=g16bPD,o='';
  o+=g16bPoly([A,B,C],'#BFE6F7',NAVY,4,.95)+g16bPoly([A,C,D],'#FFD9A0',NAVY,4,.95);
  o+=seg(A[0],A[1],C[0],C[1],RED,5,'12 7');
  o+=txt(560,372,'piece 1',24,NAVY)+txt(400,88,'piece 2',24,NAVY);
  if(st>=1){var cx=(A[0]+C[0]+D[0])/3+8,cy=(A[1]+C[1]+D[1])/3+2;
    o+=arcp(cx,cy,34,40,320,GREEN_(),5);var e=pol(cx,cy,34,40);
    o+=g16bPoly([[e[0],e[1]],[e[0]-16,e[1]-4],[e[0]-2,e[1]+14]],g16bGreen,g16bGreen,2);
    o+=txt(cx,cy+66,'turn',24,g16bGreen);}
  if(st>=2){var Dr=g16bRefl(D,A,C);
    o+=g16bPoly([A,C,Dr],'none',RED,5,1,'10 7')+txt(Dr[0]-120,Dr[1]+46,'flipped: does not fit ✗',24,RED,'middle');}
  return svg(o);}
function GREEN_(){return g16bGreen;}

/* fold lines on a rectangle or square; lines: ['v','h','d1','d2'] colored by ok; ok(name) */
function g16bFL(kind,cx,cy,w,h,lines,okf,label){
  var x0=cx-w/2,y0=cy-h/2,x1=cx+w/2,y1=cy+h/2,o=g16bPoly([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],SKY,NAVY,5,.85),e=16;
  var def={v:[cx,y0-e,cx,y1+e],h:[x0-e,cy,x1+e,cy],d1:[x0-e,y0-e,x1+e,y1+e],d2:[x1+e,y0-e,x0-e,y1+e]};
  lines.forEach(function(l){var p=def[l],ok=okf(l);o+=seg(p[0],p[1],p[2],p[3],ok?g16bGreen:RED,6,'12 7');});
  if(label)o+=txt(cx,y1+(label.dy||52),label.t,26,label.c||NAVY);
  return o;}
function g16bFolds(st){
  var o='';
  if(st==='v')return svg(g16bFL('r',390,235,380,230,['v'],function(){return 1;},{t:'1 fold matches: up and down',c:g16bGreen,dy:76}));
  if(st==='vh')return svg(g16bFL('r',390,235,380,230,['v','h'],function(){return 1;},{t:'2 folds match so far',c:g16bGreen,dy:76}));
  if(st==='lean'){
    o+=g16bFL('r',205,235,290,180,['d1'],function(){return 0;},{t:'rectangle: corners do not match',c:RED,dy:112});
    o+=g16bFL('s',600,235,230,230,['d1','d2'],function(){return 1;},{t:'square: corners match ✓',c:g16bGreen,dy:152});
    return svg(o);}
  if(st==='diag')return svg(g16bFL('s',390,235,270,270,['d1','d2'],function(){return 1;},{t:'corner to corner: 2 lines',c:g16bGreen,dy:178}));
  return svg(g16bFL('s',390,235,270,270,['v','h','d1','d2'],function(){return 1;},{t:'a square folds 4 ways',c:g16bGreen,dy:178}));}

function g16bTicks(a,b,n,col){var M=[(a[0]+b[0])/2,(a[1]+b[1])/2],d=g16bU(a,b),nn=[-d[1],d[0]],o='';
  for(var i=0;i<n;i++){var off=(i-(n-1)/2)*11;o+=seg(M[0]+d[0]*off+nn[0]*11,M[1]+d[1]*off+nn[1]*11,M[0]+d[0]*off-nn[0]*11,M[1]+d[1]*off-nn[1]*11,col||g16bPurple,5);}
  return o;}
function g16bTri(isoSt,scaSt){
  var I=[[195,95],[95,330],[295,330]],S=[[500,330],[690,330],[560,120]],o='';
  o+=g16bPoly(I,SKY,NAVY,5,.85);
  if(isoSt>=0)o+=g16bTicks(I[0],I[1],1)+g16bTicks(I[0],I[2],1);
  if(isoSt>=1)o+=seg(195,70,195,350,g16bGreen,6,'12 7')+txt(195,400,'1 line of symmetry ✓',24,g16bGreen);
  else o+=txt(195,400,'two equal sides',24,NAVY);
  if(scaSt>=0){o+=g16bPoly(S,SKY,NAVY,5,.85);}
  if(scaSt>=1)o+=g16bTicks(S[0],S[1],1)+g16bTicks(S[1],S[2],2)+g16bTicks(S[2],S[0],3);
  if(scaSt>=2){S.forEach(function(p,i){var a=S[(i+1)%3],b=S[(i+2)%3],M=[(a[0]+b[0])/2,(a[1]+b[1])/2],d=g16bU(p,M);
    o+=seg(p[0]-d[0]*18,p[1]-d[1]*18,M[0]+d[0]*18,M[1]+d[1]*18,RED,5,'12 7');});
    o+=txt(595,400,'no line matches ✗',24,RED);}
  else if(scaSt>=1)o+=txt(595,400,'no equal sides',24,NAVY);
  return svg(o);}

function g16bCount(st){
  var o='',cx=[95,285,475,665],cy=190,lab=['2','1','0','4'],nm=['rectangle','isosceles','scalene','square'],words=['many','one','none','many'];
  var rc=[[cx[0]-65,cy-42],[cx[0]+65,cy-42],[cx[0]+65,cy+42],[cx[0]-65,cy+42]];
  o+=g16bPoly(rc,SKY,NAVY,4,.85)+seg(cx[0],cy-58,cx[0],cy+58,g16bGreen,5,'10 6')+seg(cx[0]-80,cy,cx[0]+80,cy,g16bGreen,5,'10 6');
  var tr=[[cx[1],cy-70],[cx[1]-70,cy+60],[cx[1]+70,cy+60]];
  o+=g16bPoly(tr,SKY,NAVY,4,.85)+seg(cx[1],cy-88,cx[1],cy+78,g16bGreen,5,'10 6');
  var sc=[[cx[2]-70,cy+60],[cx[2]+80,cy+60],[cx[2]-25,cy-70]];
  o+=g16bPoly(sc,SKY,NAVY,4,.85);
  var sq=[[cx[3]-55,cy-55],[cx[3]+55,cy-55],[cx[3]+55,cy+55],[cx[3]-55,cy+55]];
  o+=g16bPoly(sq,SKY,NAVY,4,.85)+seg(cx[3],cy-70,cx[3],cy+70,g16bGreen,5,'10 6')+seg(cx[3]-70,cy,cx[3]+70,cy,g16bGreen,5,'10 6')+seg(cx[3]-70,cy-70,cx[3]+70,cy+70,g16bGreen,5,'10 6')+seg(cx[3]+70,cy-70,cx[3]-70,cy+70,g16bGreen,5,'10 6');
  for(var i=0;i<4;i++){o+=txt(cx[i],cy+120,nm[i],24,NAVY);
    if(st>=1)o+=txt(cx[i],cy+170,lab[i]+(lab[i]==='1'?' line':' lines'),28,NAVY);
    if(st>=2&&(i===0||i===3)||st>=3&&i===1||st>=4&&i===2)o+=txt(cx[i],cy+212,words[i],28,i===2?RED:g16bGreen);}
  return svg(o);}

/* ---------- grid ---------- */
function g16bGrid(o){
  var cols=o.cols,rows=o.rows,c=o.cell,ox=o.ox!=null?o.ox:(780-cols*c)/2,oy=o.oy!=null?o.oy:(470-rows*c)/2,s='';
  var X=function(i){return ox+i*c;},Y=function(j){return oy+j*c;};
  s+='<rect x="'+ox+'" y="'+oy+'" width="'+cols*c+'" height="'+rows*c+'" fill="#fff" stroke="'+EDGE+'" stroke-width="3"/>';
  if(o.band){var b=o.band;s+=b.t==='row'?'<rect x="'+ox+'" y="'+Y(b.i)+'" width="'+cols*c+'" height="'+c+'" fill="'+GOLD+'" fill-opacity=".28"/>':'<rect x="'+X(b.i)+'" y="'+oy+'" width="'+c+'" height="'+rows*c+'" fill="'+GOLD+'" fill-opacity=".28"/>';}
  for(var i=1;i<cols;i++)s+=seg(X(i),oy,X(i),oy+rows*c,EDGE,2);
  for(var j=1;j<rows;j++)s+=seg(ox,Y(j),ox+cols*c,Y(j),EDGE,2);
  (o.cells||[]).forEach(function(q){
    if(q.out)s+='<rect x="'+(X(q.c)+3)+'" y="'+(Y(q.r)+3)+'" width="'+(c-6)+'" height="'+(c-6)+'" fill="none" stroke="'+(q.col||GOLD)+'" stroke-width="4" stroke-dasharray="7 5"/>';
    else s+='<rect x="'+(X(q.c)+(q.in||0))+'" y="'+(Y(q.r)+(q.in||0))+'" width="'+(c-2*(q.in||0))+'" height="'+(c-2*(q.in||0))+'" fill="'+(q.col||BLUE)+'" fill-opacity="'+(q.op==null?1:q.op)+'"/>';});
  (o.nums||[]).forEach(function(q){var on=(o.cells||[]).some(function(z){return !z.out&&z.c===q.c&&z.r===q.r;});s+=txt(X(q.c)+c/2,Y(q.r)+c/2+8,String(q.n),24,q.col||(on?'#fff':NAVY));});
  (o.boxes||[]).forEach(function(q){s+='<rect x="'+(X(q.c)-3)+'" y="'+(Y(q.r)-3)+'" width="'+(c+6)+'" height="'+(c*(q.h||1)+6)+'" fill="none" stroke="'+(q.col||GOLD)+'" stroke-width="6" rx="4"/>';});
  if(o.v!=null)s+=seg(X(o.v),oy-18,X(o.v),oy+rows*c+18,RED,6,'14 8');
  if(o.h!=null)s+=seg(ox-18,Y(o.h),ox+cols*c+18,Y(o.h),RED,6,'14 8');
  if(o.diag)s+=seg(ox-14,oy-14,ox+cols*c+14,oy+rows*c+14,RED,6,'14 8');
  if(o.extra)s+=o.extra(X,Y,ox,oy);
  return svg(s);}
function g16bMir(cells,L){return cells.map(function(q){return [2*L-1-q[0],q[1]];});}
function g16bCells(list,col,extra){return list.map(function(q){var r={c:q[0],r:q[1],col:col};if(extra)for(var k in extra)r[k]=extra[k];return r;});}

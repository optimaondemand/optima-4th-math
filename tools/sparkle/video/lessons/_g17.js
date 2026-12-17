/* Unit 17 picture helpers (cuboids). Pure functions, every name starts with g17. */
var G17LEN='#1A6B8E',G17WID='#C2415B',G17HEI='#1E9D63';
var G17PAIR={top:'rgba(242,183,5,.5)',bottom:'rgba(242,183,5,.5)',front:'rgba(127,208,238,.65)',back:'rgba(127,208,238,.65)',left:'rgba(194,65,91,.32)',right:'rgba(194,65,91,.32)'};
var G17EG={len:['AB','DC','EF','HG'],wid:['AE','BF','CG','DH'],hei:['AD','BC','EH','FG']};
var G17SET={top:['AB','BF','EF','AE'],bottom:['DC','CG','HG','DH'],up:['AD','BC','FG','EH']};
var G17HID={HG:1,DH:1,EH:1};
var G17EDGES=['AB','BC','DC','AD','EF','FG','HG','EH','AE','BF','CG','DH'];
var G17FACES={top:'ABFE',front:'ABCD',right:'BFGC',back:'EFGH',bottom:'DCGH',left:'AEHD'};
var G17HIDF={back:1,bottom:1,left:1};
function g17pts(o){var x=o.x,y=o.y,w=o.w,h=o.h,dx=o.dx,dy=o.dy;
  return {A:[x,y],B:[x+w,y],C:[x+w,y+h],D:[x,y+h],E:[x+dx,y-dy],F:[x+w+dx,y-dy],G:[x+w+dx,y+h-dy],H:[x+dx,y+h-dy]};}
function g17dot(x,y,n,hid,col){return '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="17" fill="#fff" stroke="'+(col||NAVY)+'" stroke-width="3"'+(hid?' stroke-dasharray="5 4"':'')+'/>'
  +'<text x="'+x.toFixed(1)+'" y="'+(y+7).toFixed(1)+'" font-size="21" font-weight="900" fill="'+(hid?'#5E6C8C':NAVY)+'" text-anchor="middle">'+n+'</text>';}
/* o: x,y,w,h,dx,dy (front-face top-left, size, back offset); faces:{name:fill} or 'pairs'; notes:{face:text};
   e:{edgeKey:col}, ed:[edge keys drawn dashed]; eg:{len,wid,hei:col}; es:{top,bottom,up:col}; enumSets:[sets numbered 1..]; enumN: how many numbers
   verts:{top:col,bottom:col}; venum:1; vone:'B' (one vertex ring); glab:1 (length/width/height words); ticks:1; extra: svg string */
function g17box(o){o=o||{};var d={x:175,y:150,w:300,h:190,dx:130,dy:90},k;for(k in d)if(o[k]==null)o[k]=d[k];
  var P=g17pts(o),s='',f=o.faces==='pairs'?G17PAIR:(o.faces||{});
  function poly(n){var q=G17FACES[n].split('').map(function(c){return P[c][0].toFixed(1)+','+P[c][1].toFixed(1);}).join(' ');return q;}
  function ctr(n){var q=G17FACES[n].split(''),a=0,b=0;q.forEach(function(c){a+=P[c][0];b+=P[c][1];});return [a/4,b/4];}
  /* hidden faces first */
  ['back','bottom','left','top','right','front'].forEach(function(n){if(f[n])s+='<polygon points="'+poly(n)+'" fill="'+f[n]+'" stroke="none"/>';});
  /* edges */
  var col={},i;
  if(o.eg)for(k in o.eg)G17EG[k].forEach(function(e){col[e]=o.eg[k];});
  if(o.es)for(k in o.es)G17SET[k].forEach(function(e){col[e]=o.es[k];});
  if(o.e)for(k in o.e)col[k]=o.e[k];
  G17EDGES.forEach(function(e){var a=P[e[0]],b=P[e[1]],hid=G17HID[e];
    s+=seg(a[0],a[1],b[0],b[1],hid?EDGE:NAVY,hid?3:5,hid?'9 7':null);});
  G17EDGES.forEach(function(e){if(!col[e])return;var a=P[e[0]],b=P[e[1]],hid=G17HID[e],dsh=o.ed&&o.ed.indexOf(e)>=0;
    s+=seg(a[0],a[1],b[0],b[1],col[e],10,(hid||dsh)?'12 9':null);});
  if(o.enumSets){var n=0,lim=o.enumN||99;o.enumSets.forEach(function(st){G17SET[st].forEach(function(e){n++;if(n>lim)return;var a=P[e[0]],b=P[e[1]];
    var fr=e==='EH'?0.8:(e==='HG'?0.25:0.5);s+=g17dot(a[0]+(b[0]-a[0])*fr,a[1]+(b[1]-a[1])*fr,n,G17HID[e],col[e]);});});}
  if(o.ticks){G17EDGES.forEach(function(e){if(G17HID[e])return;var a=P[e[0]],b=P[e[1]],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],L=Math.sqrt(dx*dx+dy*dy),nx=-dy/L*12,ny=dx/L*12;
    s+=seg(mx-nx,my-ny,mx+nx,my+ny,RED,5);});}
  if(o.notes)for(k in o.notes){var c=ctr(k);s+=g17dot(c[0],c[1],o.notes[k],G17HIDF[k]);}
  var vs=[];
  if(o.verts){if(o.verts.top)['A','B','F','E'].forEach(function(v){vs.push([v,o.verts.top]);});if(o.verts.bottom)['D','C','G','H'].forEach(function(v){vs.push([v,o.verts.bottom]);});}
  var vorder=['A','B','F','E','D','C','G','H'];
  vs.forEach(function(q){var p=P[q[0]],hid=q[0]==='H';
    if(o.venum)s+=g17dot(p[0],p[1],vorder.indexOf(q[0])+1,hid,q[1]);
    else s+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="12" fill="'+q[1]+'" stroke="'+NAVY+'" stroke-width="3"/>';});
  if(o.vone){var p=P[o.vone];s+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="19" fill="'+GOLD+'" stroke="'+NAVY+'" stroke-width="4"/>';}
  if(o.glab){s+=txt(P.D[0]+o.w/2,P.D[1]+38,'length',28,G17LEN)+txt(P.B[0]+o.dx/2+4,P.B[1]-o.dy/2-22,'width',28,G17WID,'start')+txt(P.A[0]-16,P.A[1]+o.h/2+8,'height',28,G17HEI,'end');}
  return svg(s+(o.extra||''));}
/* three different cuboids side by side: n = how many are drawn (1..3): long, flat, tall */
function g17three(n){var s='';
  var bx=[{x:40,y:310,w:200,h:70,dx:70,dy:50,t:'long box'},{x:300,y:340,w:150,h:40,dx:60,dy:70,t:'flat box'},{x:540,y:180,w:80,h:200,dx:50,dy:50,t:'tall box'}];
  for(var i=0;i<n;i++){var b=bx[i];b.faces='pairs';var inner=g17box(b).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'');s+=inner+txt(b.x+b.w/2+b.dx/2,b.y+b.h+55,b.t,28,NAVY);}
  return svg(s);}
/* six small flat squares, "every face is a square" */
function g17squares(n){var s='';for(var i=0;i<6;i++){var x=40+i*120,on=i<n;s+='<rect x="'+x+'" y="200" width="96" height="96" rx="4" fill="'+(on?'rgba(127,208,238,.7)':'#F2F6FA')+'" stroke="'+(on?NAVY:EDGE)+'" stroke-width="4"/>'+(on?txt(x+48,258,'face '+(i+1),22,NAVY):'');}
  return svg(s);}
/* the cuboid net (cross shape). o: fill 'pairs' | {face:col}; lab:1 (all names) or {face:1}; hinges:1; line:1 (never-touch marker) */
function g17net(o){o=o||{};var W=180,H=120,D=90,x0=120,y0=85,f=o.fill==='pairs'?G17PAIR:(o.fill||{}),s='';
  var R={top:[x0+D,y0,W,D],left:[x0,y0+D,D,H],front:[x0+D,y0+D,W,H],right:[x0+D+W,y0+D,D,H],back:[x0+2*D+W,y0+D,W,H],bottom:[x0+D,y0+D+H,W,D]};
  for(var n in R){var r=R[n];s+='<rect x="'+r[0]+'" y="'+r[1]+'" width="'+r[2]+'" height="'+r[3]+'" fill="'+(f[n]||'#F2F6FA')+'" stroke="'+NAVY+'" stroke-width="4"/>';
    if(o.lab&&(o.lab===1||o.lab[n]))s+=txt(r[0]+r[2]/2,r[1]+r[3]/2+8,n,26,NAVY);}
  if(o.hinges){var hg=[[x0+D,y0+D,x0+D+W,y0+D],[x0+D,y0+D+H,x0+D+W,y0+D+H],[x0+D,y0+D,x0+D,y0+D+H],[x0+D+W,y0+D,x0+D+W,y0+D+H],[x0+2*D+W,y0+D,x0+2*D+W,y0+D+H]];
    hg.forEach(function(q){s+=seg(q[0],q[1],q[2],q[3],G17HEI,10);});}
  if(o.line){var cx=x0+D+W/2;s+=seg(cx,y0+D-6,cx,y0+D+H+6,RED,6,'10 8')+'<circle cx="'+cx+'" cy="'+(y0+D+H/2)+'" r="22" fill="#fff" stroke="'+RED+'" stroke-width="5"/>'+txt(cx,y0+D+H/2+10,'&#10005;',30,RED)+txt(cx,y0+D+H/2+54,'front in between',20,NAVY);}
  return svg(s+(o.extra||''));}
/* the cuboid net folding up: p = 0 (flat) .. 1 (closed); oblique view, depth goes up and to the right */
function g17fold(p){var W=210,H=130,D=100,X0=185,Y0=300,th=p*Math.PI/2,c=Math.cos(th),sn=Math.sin(th),c2=Math.cos(2*th),s2=Math.sin(2*th),xr=W+D*c,zr=D*sn;
  function pr(q){return [X0+q[0]+0.6*q[2],Y0-(q[1]+0.45*q[2])];}
  var F={back:[[xr,0,zr],[xr+W*c2,0,zr+W*s2],[xr+W*c2,H,zr+W*s2],[xr,H,zr]],
    left:[[0,0,0],[-D*c,0,D*sn],[-D*c,H,D*sn],[0,H,0]],
    bottom:[[0,0,0],[W,0,0],[W,-D*c,D*sn],[0,-D*c,D*sn]],
    front:[[0,0,0],[W,0,0],[W,H,0],[0,H,0]],
    top:[[0,H,0],[W,H,0],[W,H+D*c,D*sn],[0,H+D*c,D*sn]],
    right:[[W,0,0],[W+D*c,0,D*sn],[W+D*c,H,D*sn],[W,H,0]]};
  var s='';['back','left','bottom','front','top','right'].forEach(function(n){var q=F[n].map(pr);
    s+='<polygon points="'+q.map(function(a){return a[0].toFixed(1)+','+a[1].toFixed(1);}).join(' ')+'" fill="'+G17PAIR[n].replace(/[\d.]+\)$/,'.8)')+'" stroke="'+NAVY+'" stroke-width="4" stroke-linejoin="round"/>';});
  return svg(s);}
/* six squares that are NOT a cube net: a row of five and one above the second. o.stage: 0 flat, 1 flat with squares 1 and 5 marked, 2 folded result */
function g17badnet(stage){var s='',S=100,x0=140,y0=130;
  if(stage<2){var cells=[[0,1],[1,1],[2,1],[3,1],[4,1],[1,0]];
    cells.forEach(function(q,i){var hot=stage===1&&(i===0||i===4);
      s+='<rect x="'+(x0+q[0]*S)+'" y="'+(y0+q[1]*S)+'" width="'+S+'" height="'+S+'" fill="'+(hot?'rgba(194,65,91,.45)':'rgba(127,208,238,.6)')+'" stroke="'+NAVY+'" stroke-width="4"/>'+txt(x0+q[0]*S+S/2,y0+q[1]*S+S/2+10,i+1,30,NAVY);});
    return svg(s);}
  return g17box({x:200,y:190,w:220,h:220,dx:100,dy:80,faces:{front:'rgba(194,65,91,.5)',top:'rgba(127,208,238,.6)',right:'rgba(127,208,238,.6)',left:'rgba(127,208,238,.6)',back:'rgba(127,208,238,.6)'},
    notes:{front:'1+5',right:'2',top:'6',back:'3',left:'4'},extra:txt(330,455,'bottom: left open',24,RED)});}
/* six loose pieces */
function g17loose(){var s='',P=[[60,60,170,110,-8,'front'],[300,40,170,110,6,'back'],[540,70,170,80,-5,'top'],[80,260,170,80,7,'bottom'],[330,250,80,110,-9,'left'],[540,260,80,110,8,'right']];
  P.forEach(function(q){s+='<g transform="rotate('+q[4]+' '+(q[0]+q[2]/2)+' '+(q[1]+q[3]/2)+')"><rect x="'+q[0]+'" y="'+q[1]+'" width="'+q[2]+'" height="'+q[3]+'" fill="'+G17PAIR[q[5]]+'" stroke="'+NAVY+'" stroke-width="4"/>'+txt(q[0]+q[2]/2,q[1]+q[3]/2+8,q[5],24,NAVY)+'</g>';});
  return svg(s);}
/* the total edge length line under the frame: n = how many of the three terms are shown */
function g17eqline(n){var t=[['4 × length',20,G17LEN],['4 × width',270,G17WID],['4 × height',520,G17HEI]],s='';
  for(var i=0;i<n;i++){s+=txt(t[i][1],420,t[i][0],34,t[i][2],'start',900);if(i>0)s+=txt(t[i][1]-26,420,'+',34,NAVY,'middle',900);}
  return s;}

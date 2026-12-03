// Working the Units 11–12 manipulatives by hand in the plays (Dec 2026, Porter: no remote buttons).
// Every helper presses the mouse on the object itself and drags it, the way a student does. Shared by
// tools/sparkle/test/kit.js and the 11.01–12.06 plays:  const HAND=require('../../test/hand.js')(p);
module.exports=function(p){
  const mid=sel=>p.$eval(sel,e=>{e.scrollIntoView({block:'center',behavior:'instant'});const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];});
  const box=sel=>p.$eval(sel,e=>{const r=e.getBoundingClientRect();return {l:r.left,t:r.top,r:r.right,b:r.bottom,w:r.width,h:r.height};});
  async function carry(a,path,pause=60){await p.mouse.move(a[0],a[1]);await p.mouse.down();
    await p.mouse.move(a[0]+12,a[1]+12,{steps:3});for(const q of path)await p.mouse.move(q[0],q[1],{steps:6});await p.mouse.up();await p.waitForTimeout(pause);}
  const H={};
  /* Area Grid rows mode: drag a row from the tile stack onto the floor; lift the bottom row by its grip back to the stack */
  H.agRowFromStack=async(root,n=1)=>{for(let k=0;k<n;k++){const a=await mid(root+' .ag-rowbar');const g=await box(root+' .ag-svg');await carry(a,[[g.l+g.w/2,g.t+g.h*0.35]]);}};
  H.agLiftRow=async root=>{const a=await mid(root+' .ag-grip');const s=await box(root+' .ag-stack');await carry(a,[[a[0]-20,a[1]],[s.l+30,s.t+s.h/2]]);};
  /* Tile Mover: carry the strip's pieces into the frame; turn the floor by its corner handle a quarter turn */
  H.tileCarry=async(root,n)=>{for(let k=0;k<n;k++){const a=await p.$eval(root+' .tm-svg',e=>{e.scrollIntoView({block:'center',behavior:'instant'});
        const f=e.querySelector('.tm-frame').getBoundingClientRect(),ps=[...e.querySelectorAll('.tm-piece')].filter(g=>{const r=g.getBoundingClientRect();return r.bottom<f.top;});
        if(!ps.length)return null;const r=ps[0].getBoundingClientRect();return [[r.left+r.width/2,r.top+r.height/2],[f.left+f.width/2,f.top+f.height/2]];});
      if(!a)return;await carry(a[0],[a[1]]);}};
  H.floorTurn=async root=>{const a=await mid(root+' .tm-handle'),g=await box(root+' .tm-svg'),c=[g.l+g.w/2,g.t+g.h/2];
    const r=Math.hypot(a[0]-c[0],a[1]-c[1]),a0=Math.atan2(a[1]-c[1],a[0]-c[0]),path=[];
    for(let k=1;k<=9;k++){const t=a0+Math.PI/2*k/9;path.push([c[0]+r*Math.cos(t),c[1]+r*Math.sin(t)]);}await carry(a,path);};
  /* Fence Builder: grab the coil's loose end (or a side's end knob) and unroll along the slots, [side,index] by [side,index] */
  H.fbUnroll=async(root,path,from='coil')=>{const a=await mid(root+` .fb-grab[data-end="${from}"]`);const pts=[];
    for(const [sd,i] of path){pts.push(await p.$eval(root+` .fb-hit[data-s="${sd}"][data-i="${i}"]`,e=>{const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];}));}
    /* from the coil, the hand goes round the outside of the garden to the corner where the side starts, so it crosses no other side */
    let way=[];if(from==='coil'&&pts.length){const g=await box(root+' .fb-svg'),s0=pts[0],T=g.t+8,L=g.l+8,B=g.b-6,sd=path[0][0];
      way=sd==='t'?[[a[0],T],[s0[0],T]]:sd==='r'?[[a[0],T],[s0[0]+48,T],[s0[0]+48,s0[1]]]:sd==='l'?[[a[0],T],[L,T],[L,s0[1]]]:[[a[0],T],[L,T],[L,B],[s0[0],B]];}
    await carry(a,way.concat(pts));};
  H.fbSide=(sd,from,to)=>{const o=[];for(let i=from;i<to;i++)o.push([sd,i]);return o;};
  H.fbRollUp=async(root,side)=>{const a=await mid(root+` .fb-grab[data-end="${side}"]`);const c=await box(root+' .fb-coil');await carry(a,[[c.l+c.w/2,c.t+c.h/2]]);};
  /* Shape Cutter: drag a border strip against a side of the mirror; drag a cut-out out of the shape */
  H.scStrip=async(root,side)=>{const v=side==='left'||side==='right'?1:0;
    await p.$eval(root+' .sc-svg',e=>{e.scrollIntoView({block:'start',behavior:'instant'});window.scrollBy(0,-110);});   /* the picture and the tray both on screen, clear of the sticky bar */
    const a=await box(root+` .sc-strip[data-v="${v}"]`).then(r=>[r.l+r.w/2,r.t+Math.min(r.h/2,20)]);
    const m=await box(root+' .sc-svg rect[fill="#DCE7F3"]');const t={left:[m.l-18,(m.t+m.b)/2],right:[m.r+18,(m.t+m.b)/2],top:[(m.l+m.r)/2,m.t-18],bottom:[(m.l+m.r)/2,m.b+18]}[side];
    await carry(a,[[a[0],a[1]-40],t]);};
  H.scDragOut=async(root,i)=>{const a=await mid(root+` .sc-hole[data-hole="${i}"]`);const s=await box(root+' .sc-svg');await carry(a,[[s.r-12,a[1]]]);};
  /* Perimeter Walker slide: drag the tall cut side right ('v') or the short cut side up ('h') */
  H.pwSlideOut=async(root,k)=>{const a=await mid(root+` .pw-cut[data-cut="${k}"]`);const s=await box(root+' .pw-svg');
    await carry(a,k==='v'?[[s.r-20,a[1]]]:[[a[0],s.t+4]]);};
  /* Hundredths Board: drag the knife along line k ('v' down the board, 'h' across); tap a cut to mend it */
  H.hbKnife=async(root,dir,k,nth=0)=>{const c=await p.evaluate(([r,n,dir,k])=>{const kn=document.querySelectorAll(r+' .hb-knife')[n];kn.scrollIntoView({block:'center',behavior:'instant'});
      const a=kn.getBoundingClientRect(),b=kn.closest('.ok-tool').querySelector('.hb-board').getBoundingClientRect();
      return [[a.left+a.width/2,a.top+a.height/2],dir==='v'?[b.left+b.width*k/10,b.top+3]:[b.left+3,b.top+b.height*k/10],dir==='v'?[b.left+b.width*k/10,b.bottom-3]:[b.right-3,b.top+b.height*k/10]];},[root,nth,dir,k]);
    await carry(c[0],[c[1],c[2]]);};
  H.hbMend=async(root,dir,k)=>{await p.click(root+` .hb-cutline[data-c${dir}="${k}"]`);await p.waitForTimeout(60);};
  /* cut the board into n equal groups the way a student would: lines down the board for columns, then across */
  H.hbCutInto=async(root,n,nth=0)=>{
    for(let g=0;g<40;g++){const has=await p.evaluate(([r,i])=>{const t=document.querySelectorAll(r+' .hb-knife')[i].closest('.ok-tool'),l=t.querySelector('.hb-cutline');if(l){l.click();return true;}return false;},[root,nth]);if(!has)break;await p.waitForTimeout(40);}
    const plan={2:[[5],[]],4:[[5],[5]],5:[[2,4,6,8],[]],10:[[1,2,3,4,5,6,7,8,9],[]],20:[[1,2,3,4,5,6,7,8,9],[5]],25:[[2,4,6,8],[2,4,6,8]],50:[[1,2,3,4,5,6,7,8,9],[2,4,6,8]],100:[[1,2,3,4,5,6,7,8,9],[1,2,3,4,5,6,7,8,9]]}[n];
    for(const v of plan[0])await H.hbKnife(root,'v',v,nth);for(const h of plan[1])await H.hbKnife(root,'h',h,nth);await p.waitForTimeout(120);};
  /* Hundredths Board step mode: a piece onto the board ('p1' a square, 'p10' a column); a square off the board; break a whole */
  H.hbPieceOn=async(root,piece)=>{const a=await mid(root+` .hb-piece[data-drag="${piece}"]`);const b=await box(root+' .hb-board');await carry(a,[[b.l+b.w/2,b.t+b.h/2]]);};
  H.hbPieceOff=async(root,i)=>{const a=await mid(root+` .hb-sq[data-i="${i}"]`);const t=await box(root+' .hb-steps');await carry(a,[[t.l+20,t.t+10]]);};
  H.hbBreakWhole=async root=>{const a=await mid(root+' .hb-whole');const b=await box(root+' .hb-board');await carry(a,[[b.l+b.w/2,b.t+b.h/2]]);};
  return H;};

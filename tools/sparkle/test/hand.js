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
  /* Unit 10 scissors (Ribbon Cutter, Splitter): drag the scissors down across the strip at tick k of T. band = the strip
     in svg units ({x,y,w,h}); the ribbon's strip is {x:20,y:28,w:600,h:46}. */
  H.snipAt=async(root,k,T,band={x:20,y:28,w:600,h:46},nth=0)=>{const c=await p.evaluate(([r,k,T,b,n])=>{const tool=document.querySelectorAll(r)[n]||document.querySelector(r);
      const sc=tool.querySelector('.ok-scissors'),svg=tool.querySelector('svg.ok-strip');sc.scrollIntoView({block:'center',behavior:'instant'});
      const m=svg.getScreenCTM(),P=(x,y)=>{const p=svg.createSVGPoint();p.x=x;p.y=y;const q=p.matrixTransform(m);return [q.x,q.y];};
      const a=sc.getBoundingClientRect(),x=b.x+b.w*k/T;return [[a.left+a.width/2,a.top+a.height/2],P(x,b.y-6),P(x,b.y+b.h/2),P(x,b.y+b.h+6)];},[root,k,T,band,nth]);
    await carry(c[0],[c[1],c[2],c[3]]);};
  H.snipEven=async(root,parts,T,band,nth=0)=>{for(let q=1;q<parts;q++)await H.snipAt(root,q*T/parts,T,band,nth);};
  H.snipMend=async(root,k)=>{await p.$eval(root+` .ok-cutline[data-c="${k}"]`,e=>e.dispatchEvent(new MouseEvent('click',{bubbles:true})));await p.waitForTimeout(60);};
  /* Unit 10 (Dec 2026): discs into a bundle ring / onto the next column / into the take-away box, one disc per drag */
  H.discTo=async(root,from,to,n=1)=>{for(let k=0;k<n;k++){const a=await p.evaluate(([r,f])=>{const d=[...document.querySelectorAll(r+' '+f+' .ok-well .ok-disc')].filter(x=>x.style.visibility!=='hidden').pop();if(!d)return null;   /* not one still flying in from a trade */
        d.scrollIntoView({block:'center',behavior:'instant'});const b=d.getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2];},[root,from]);
      if(!a)return;const t=await box(root+' '+to);await carry(a,[[t.l+t.w/2,t.t+t.h*0.62]]);}};   /* low in the column, clear of the sticky bar */
  H.ringOut=async(root,col)=>{const a=await mid(root+' '+col+' .ok-ring .ok-disc');const t=await box(root+' .ok-tray');await carry(a,[[t.l+t.w/2,t.t+t.h/2]]);};
  H.addCard=async root=>{const a=await mid(root+' .ok-addcard');const t=await box(root+' .ok-mat');await carry(a,[[t.l+t.w/2,Math.max(t.t+12,t.b-30)]]);};   /* the mat's lower edge: the card sits below it */
  H.bagIn=async(root,n=1)=>{for(let k=0;k<n;k++){const a=await mid(root+' .mk-bag-new');const t=await box(root+' .mk-bin');await carry(a,[[t.l+t.w/2,t.t+t.h/2]]);}};
  H.bagOut=async root=>{const a=await mid(root+' .mk-bagrow .mk-bag[data-drag="full"]');const t=await box(root+' .mk-bin');await carry(a,[[t.l+t.w/2,t.t+t.h/2]]);};
  /* Splitter: whole bars from the stack onto the shelf and back; the bracket along the tape */
  H.wbarOn=async(root,n=1)=>{for(let k=0;k<n;k++){const a=await mid(root+' .ok-wbar-src');const t=await box(root+' .ok-stripbox');await carry(a,[[t.l+t.w/2,t.t+t.h/2]]);}};
  H.wbarOff=async root=>{const a=await mid(root+' .ok-wbar');const t=await box(root+' .ok-wbar-src');await carry(a,[[t.l+t.w/2,t.t+t.h/2]]);};
  H.bracketHold=async(root,units)=>{const a=await mid(root+' .ok-bracket');const c=await p.$eval(root+` .ok-tape[data-m="${units-1}"]`,e=>{const b=e.getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2];});
    const t0=await p.$eval(root+' .ok-tape[data-m="0"]',e=>{const b=e.getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2];});await carry(a,[t0,c]);};
  H.bracketWhole=async(root,n=1)=>{for(let k=0;k<n;k++){const r=await p.$eval(root+' svg.ok-strip',e=>+e.getAttribute('data-rate'));await H.bracketHold(root,r);}};
  /* the strip's own ticks and band (svg data-ticks / data-band): mend every cut, then cut into n equal parts */
  H.snipParts=async(root,n)=>{for(let g=0;g<40;g++){const l=await p.$(root+' .ok-cutline');if(!l)break;await l.evaluate(e=>e.dispatchEvent(new MouseEvent('click',{bubbles:true})));await p.waitForTimeout(30);}
    const d=await p.$eval(root+' svg.ok-strip',e=>({T:+e.getAttribute('data-ticks'),b:JSON.parse(e.getAttribute('data-band'))}));for(let q=1;q<n;q++)await H.snipAt(root,q*d.T/n,d.T,d.b);await p.waitForTimeout(80);};
  H.snipGroups=async(root,g)=>{const T=await p.$eval(root+' svg.ok-strip',e=>+e.getAttribute('data-ticks'));await H.snipParts(root,T/g);};
  /* Clock Hands: wind the long hand n ticks clockwise by dragging it from where it points now (rate ticks a turn) */
  H.windHand=async(root,n,rate=60)=>{const f=await p.$(root+' .ok-face');await f.evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));await p.waitForTimeout(100);
    const bb=await f.boundingBox(),cx=bb.x+bb.width/2,cy=bb.y+bb.height/2,R=bb.width*0.37;
    const cur=await p.evaluate(r=>{const l=document.querySelector(r+' .ok-hand');const x=+l.getAttribute('x2')-150,y=150-+l.getAttribute('y2');let a=Math.atan2(x,y);if(a<0)a+=2*Math.PI;return a;},root);
    const at=k=>[cx+R*Math.sin(cur+k/rate*2*Math.PI),cy-R*Math.cos(cur+k/rate*2*Math.PI)];let q=at(0);await p.mouse.move(q[0],q[1]);await p.mouse.down();
    for(let k=1;k<=n;k++){q=at(k);await p.mouse.move(q[0],q[1],{steps:2});}await p.mouse.up();await p.waitForTimeout(80);};
  return H;};

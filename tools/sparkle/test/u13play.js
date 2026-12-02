// Shared play-through helpers for the Unit 13 and 14 classical lessons (4.13.01 – 4.14.07).
// A lesson's play.js:  const T=require('../../test/u13play.js'); T.run('13-01','math-lesson-4-13-01-….html',async(t)=>{ … });
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const REPO=path.resolve(__dirname,'../../..');
exports.run=async function(code,page,body){
  const OUT=path.join(REPO,'tools/sparkle/out',code);fs.mkdirSync(OUT,{recursive:true});
  const FILE='file://'+path.join(REPO,page);
  let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++;};
  const b=await chromium.launch();const p=await b.newPage({viewport:{width:1150,height:900},reducedMotion:'reduce'});
  const errs=[];p.on('pageerror',e=>{errs.push(e.message);if(process.env.STK)console.log('PAGEERR',e.stack);});
  await p.goto(FILE+'?steps=0');await p.waitForTimeout(900);
  ok((await p.evaluate(()=>(window.PQ_FAILED||[]).length))===0,'page layer started with no failures '+JSON.stringify(await p.evaluate(()=>window.PQ_FAILED||[])));
  const key='g4-4-'+code;
  const t={p,ok,OUT,key,
    M:n=>'[data-mk-model="'+n+'"]',
    async center(sel){await p.evaluate(s=>{const e=document.querySelector(s);if(e)e.scrollIntoView({block:'center',behavior:'instant'});},sel);await p.waitForTimeout(80);},
    async click(sel,n=1){for(let i=0;i<n;i++){await p.click(sel);await p.waitForTimeout(40);}},
    async playWin(id,shot){
      const sel='.cw-slot[data-win="'+id+'"]';await p.locator(sel).scrollIntoViewIfNeeded();
      await p.click(sel+' .cw-play');await p.waitForTimeout(1300);
      for(let i=0;i<220;i++){
        const st=await p.evaluate(s=>{const r=document.querySelector(s),tk=r.querySelector('.cw-task');return {task:tk&&tk.classList.contains('on')?tk.textContent:'',reply:r.querySelectorAll('.cw-reply').length,kb:r.querySelectorAll('.cw-task.on .cw-kb button:not(.seen)').length,go:!!r.querySelector('.cw-task.on .cw-go'),next:r.querySelector('.cw-next')&&r.querySelector('.cw-next').classList.contains('on')};},sel);
        if(st.kb&&!st.go){await p.click(sel+' .cw-kb button:not(.seen) >> nth=0');await p.waitForTimeout(150);continue;}
        if(st.go&&(/\d of \d/.test(st.task)||st.kb)){await p.click(sel+' .cw-task .cw-go');await p.waitForTimeout(300);continue;}
        if(st.go){if(shot)await p.screenshot({path:path.join(OUT,'win-'+id+'.png')});return st.task;}
        if(st.reply){await p.click(sel+' .cw-reply >> nth=0');await p.waitForTimeout(1200);continue;}
        await p.click(sel+' .cw-dlg',{force:true});await p.waitForTimeout(st.next?150:1600);
      }
      return null;},
    /* the next unsolved typed ask under root */
    async answer(root,v){await t.center(root);const rows=await p.$$(root+' .u13-ask');
      for(const r of rows){const inp=await r.$('input');if(await inp.isDisabled())continue;await inp.fill(String(v));await (await r.$('button')).click();await p.waitForTimeout(160);return true;}
      return false;},
    msg:root=>p.textContent(root+' .ok-msg'),
    /* fill a column form: tops = [values in DOM order], digits = 'string of answer digits', pads = ['0',…] */
    async column(root,tops,digits,pads){await t.center(root);
      const tb=await p.$$(root+' input[data-top]');for(let i=0;i<tb.length&&i<(tops||[]).length;i++)await tb[i].fill(String(tops[i]));
      const pb=await p.$$(root+' input[data-pad]');for(let i=0;i<pb.length;i++)await pb[i].fill(String((pads||[])[i]||'0'));
      const ab=await p.$$(root+' input[data-ans]');const d=String(digits).padStart(ab.length,'0');
      for(let i=0;i<ab.length;i++)await ab[i].fill(d[i]);await p.click(root+' .cf-check');await p.waitForTimeout(150);},
    /* by hand: drag one element onto another, the way a student does with a mouse */
    async drag(src,dst,dx=0,dy=0){const a=typeof src==='string'?await p.$(src):src,b=typeof dst==='string'?await p.$(dst):dst;
      if(!a||!b)throw new Error('drag: missing '+(a?dst:src));
      await a.scrollIntoViewIfNeeded();let ra=await a.boundingBox(),rb=await b.boundingBox();
      if(rb.y<0||rb.y+rb.height>900){await b.scrollIntoViewIfNeeded();ra=await a.boundingBox();rb=await b.boundingBox();}
      await p.mouse.move(ra.x+ra.width/2,ra.y+ra.height/2);await p.mouse.down();
      await p.mouse.move(ra.x+ra.width/2+10,ra.y+ra.height/2+6,{steps:3});
      await p.mouse.move(rb.x+rb.width/2+dx,rb.y+rb.height/2+dy,{steps:8});await p.mouse.up();await p.waitForTimeout(90);},
    /* Unit 15 · the angle board: a point in the board's own picture (x, y in its viewBox) on the screen */
    async abPt(R,x,y){return p.evaluate(([r,x,y])=>{const sv=document.querySelector(r+' .ab-svg');const q=sv.createSVGPoint();q.x=x;q.y=y;
        const m=sv.getScreenCTM();const o=q.matrixTransform(m);return [o.x,o.y];},[R,x,y]);},
    /* drag a grabbable part ([data-grab="ray|corner|stack|pro|knob"]) to a point of the board, by hand */
    async abDrag(R,what,x,y){await t.center(R+' .ab-wrap');const h=await p.$(R+' [data-grab="'+what+'"] .ab-ring')||await p.$(R+' [data-grab="'+what+'"]');
      const b=await h.boundingBox();const to=await t.abPt(R,x,y);
      await p.mouse.move(b.x+b.width/2,b.y+b.height/2);await p.mouse.down();await p.mouse.move(b.x+b.width/2+8,b.y+b.height/2+4,{steps:2});
      await p.mouse.move(to[0],to[1],{steps:10});await p.mouse.up();await p.waitForTimeout(120);},
    /* turn mode: the vertex is (130, 230); turn the orange ray to `deg` (0 = along the dark ray), lay the paper corner */
    async abTurn(R,deg){const a=deg*Math.PI/180;await t.abDrag(R,'ray',130+150*Math.cos(a),230-150*Math.sin(a));},
    async abCorner(R){await t.abDrag(R,'corner',131,229);},
    async abStack(R){await t.abDrag(R,'stack',61,229);},
    /* measure mode: drag the protractor's center onto (vx, vy), then turn it by its knob to `rot` degrees */
    async abPro(R,vx,vy,rot){await t.center(R+' .ab-wrap');
      const tr=await p.$eval(R+' [data-grab="pro"]',e=>e.getAttribute('transform'));const m=/translate\(([-\d.]+) ([-\d.]+)\)/.exec(tr);
      const a=await t.abPt(R,+m[1],+m[2]),b=await t.abPt(R,vx,vy);const bb=await (await p.$(R+' [data-grab="pro"] > .ab-ring')).boundingBox();
      const sx=bb.x+bb.width/2,sy=bb.y+bb.height*0.75;
      await p.mouse.move(sx,sy);await p.mouse.down();await p.mouse.move(sx+6,sy+4,{steps:2});await p.mouse.move(sx+b[0]-a[0],sy+b[1]-a[1],{steps:10});await p.mouse.up();await p.waitForTimeout(120);
      if(rot==null)return;const k=await (await p.$(R+' [data-grab="knob"] circle')).boundingBox();const r=rot*Math.PI/180;
      const to=await t.abPt(R,vx+149*Math.cos(r),vy-149*Math.sin(r));
      await p.mouse.move(k.x+k.width/2,k.y+k.height/2);await p.mouse.down();await p.mouse.move(k.x+k.width/2+4,k.y+k.height/2+4,{steps:2});
      await p.mouse.move(to[0],to[1],{steps:12});await p.mouse.up();await p.waitForTimeout(150);},
    /* draw mode: drag the pencil dot to direction `dir` on the rim, and the orange ray's end to direction `dir` */
    async abDot(R,vx,vy,dir){const r=dir*Math.PI/180;await t.abDrag(R,'dot',vx+123*Math.cos(r),vy-123*Math.sin(r));},
    async abRay(R,vx,vy,dir){const r=dir*Math.PI/180;await t.abDrag(R,'ray',vx+165*Math.cos(r),vy-165*Math.sin(r));},
    /* split mode: drag tray piece i (home [30 + 118 i, H − 18]) onto the vertex (230, 210) */
    async abPiece(R,i,H=380){await t.center(R+' .ab-wrap');const g=await p.$(R+' [data-grab="piece"][data-i="'+i+'"] .ab-ring');const b=await g.boundingBox();
      const sx=b.x+b.width/2,sy=b.y+b.height/2,h=await t.abPt(R,30+i*118,H-18),v=await t.abPt(R,230,210);
      await p.mouse.move(sx,sy);await p.mouse.down();await p.mouse.move(sx+6,sy-6,{steps:2});await p.mouse.move(sx+v[0]-h[0],sy+v[1]-h[1],{steps:10});await p.mouse.up();await p.waitForTimeout(150);},
    /* reflex mode: trace with the pencil from the dark ray (0°) round to `to` degrees (negative = clockwise), by hand */
    async abTrace(R,to,vx=230,vy=190){await t.center(R+' .ab-wrap');const b=await (await p.$(R+' [data-grab="pen"] .ab-ring')).boundingBox();
      await p.mouse.move(b.x+b.width/2,b.y+b.height/2);await p.mouse.down();
      const n=Math.ceil(Math.abs(to)/6);for(let k=1;k<=n;k++){const a=to*k/n*Math.PI/180;const q=await t.abPt(R,vx+80*Math.cos(a),vy-80*Math.sin(a));await p.mouse.move(q[0],q[1],{steps:2});}
      await p.mouse.up();await p.waitForTimeout(150);},
    async abEdge(R,vx=230,vy=190){await t.abDrag(R,'edge',vx,vy);},
    /* Unit 16 · the line board: a point in its picture; drag a part ([data-grab]) so its anchor lands on (x, y) */
    async lbPt(R,x,y){return p.evaluate(([r,x,y])=>{const sv=document.querySelector(r+' .lb-svg');const q=sv.createSVGPoint();q.x=x;q.y=y;
        const o=q.matrixTransform(sv.getScreenCTM());return [o.x,o.y];},[R,x,y]);},
    /* drag the set square's corner (its translate origin) to (x, y) */
    async lbSquare(R,x,y){await t.center(R+' .lb-wrap');const tr=await p.$eval(R+' [data-grab="sq"]',e=>e.getAttribute('transform'));const m=/translate\(([-\d.]+) ([-\d.]+)\)/.exec(tr);
      const a=await t.lbPt(R,+m[1],+m[2]),b=await t.lbPt(R,x,y);const bb=await (await p.$(R+' [data-grab="sq"] .lb-ring')).boundingBox();
      const sx=bb.x+bb.width*0.3,sy=bb.y+bb.height*0.7;await p.mouse.move(sx,sy);await p.mouse.down();await p.mouse.move(sx+5,sy+5,{steps:2});
      await p.mouse.move(sx+b[0]-a[0],sy+b[1]-a[1],{steps:10});await p.mouse.up();await p.waitForTimeout(150);},
    /* drag line s's end e (0 or 1) to (x, y) */
    async lbEnd(R,s,e,x,y){await t.center(R+' .lb-wrap');const h=await (await p.$(R+' [data-grab="end"][data-s="'+s+'"][data-e="'+e+'"] circle')).boundingBox();const b=await t.lbPt(R,x,y);
      await p.mouse.move(h.x+h.width/2,h.y+h.height/2);await p.mouse.down();await p.mouse.move(h.x+h.width/2+4,h.y+h.height/2+4,{steps:2});await p.mouse.move(b[0],b[1],{steps:10});await p.mouse.up();await p.waitForTimeout(120);},
    /* drag a new square mark from the tray onto (x, y) */
    async lbMark(R,x,y){await t.center(R+' .lb-wrap');const h=await (await p.$(R+' [data-grab="new"] rect')).boundingBox();const b=await t.lbPt(R,x,y);
      await p.mouse.move(h.x+h.width/2,h.y+h.height/2);await p.mouse.down();await p.mouse.move(h.x+h.width/2-4,h.y+h.height/2-4,{steps:2});await p.mouse.move(b[0],b[1],{steps:10});await p.mouse.up();await p.waitForTimeout(120);},
    /* drag the centimeter ruler so its 0 end lands on (x, y), then type the gap reading v (if given) */
    async lbRuler(R,x,y,v){await t.center(R+' .lb-wrap');const tr=await p.$eval(R+' [data-grab="ruler"]',e=>e.getAttribute('transform'));const m=/translate\(([-\d.]+) ([-\d.]+)\)/.exec(tr);
      const a=await t.lbPt(R,+m[1],+m[2]),b=await t.lbPt(R,x,y);const bb=await (await p.$(R+' [data-grab="ruler"] .lb-ring')).boundingBox();
      const sx=bb.x+bb.width*0.5,sy=bb.y+bb.height*0.5;await p.mouse.move(sx,sy);await p.mouse.down();await p.mouse.move(sx+5,sy-5,{steps:2});
      await p.mouse.move(sx+b[0]-a[0],sy+b[1]-a[1],{steps:10});await p.mouse.up();await p.waitForTimeout(150);
      if(v!=null){await p.fill(R+' .u13-asks input',String(v));await p.click(R+' .u13-asks button');await p.waitForTimeout(150);}},
    /* drag a new arrow mark from the tray onto (x, y) */
    async lbArrow(R,x,y){await t.center(R+' .lb-wrap');const h=await (await p.$(R+' [data-grab="newa"] rect')).boundingBox();const b=await t.lbPt(R,x,y);
      await p.mouse.move(h.x+h.width/2,h.y+h.height/2);await p.mouse.down();await p.mouse.move(h.x+h.width/2-4,h.y+h.height/2-4,{steps:2});await p.mouse.move(b[0],b[1],{steps:10});await p.mouse.up();await p.waitForTimeout(120);},
    /* 4.16.03 dots: press on dot (c1, r1) and drag the pencil to dot (c2, r2) (dots 28 apart from (20, 18)) */
    async lbDraw(R,c1,r1,c2,r2){await t.center(R+' .lb-wrap');const a=await t.lbPt(R,20+c1*28,18+r1*28),b=await t.lbPt(R,20+c2*28,18+r2*28);
      await p.mouse.move(a[0],a[1]);await p.mouse.down();await p.mouse.move(a[0]+3,a[1]+3,{steps:2});await p.mouse.move(b[0],b[1],{steps:12});await p.mouse.up();await p.waitForTimeout(150);},
    /* type the dark segment's steps and mine ([over, 'up'|'down', n]), then Check */
    async lbSteps(R,ab,me,enter){await t.center(R+' .u13-asks');for(const [k,v] of [['ab',ab],['me',me]]){const row=R+' [data-steps="'+k+'"]';
        await p.fill(row+' [data-k="s"]',typeof v==='string'?v:'over '+v[0]+', '+v[1]+' '+v[2]);}
      if(enter)await p.press(R+' [data-steps="me"] [data-k="s"]','Enter');else await p.click(R+' [data-steps="me"] button');await p.waitForTimeout(200);},
    /* 4.16.03 slide: drag the pencil so its tip goes to (x1, y1), then along to (x2, y2), in one stroke */
    async lbPen(R,x1,y1,x2,y2){await t.center(R+' .lb-wrap');const tr=await p.$eval(R+' [data-grab="pen"]',e=>e.getAttribute('transform'));const m=/translate\(([-\d.]+) ([-\d.]+)\)/.exec(tr);
      const o=await t.lbPt(R,+m[1],+m[2]),a=await t.lbPt(R,x1,y1),b=await t.lbPt(R,x2,y2);const bb=await (await p.$(R+' [data-grab="pen"] .lb-ring')).boundingBox();
      const sx=bb.x+bb.width/2,sy=bb.y+bb.height/2;await p.mouse.move(sx,sy);await p.mouse.down();await p.mouse.move(sx+4,sy-4,{steps:2});
      await p.mouse.move(sx+a[0]-o[0],sy+a[1]-o[1],{steps:8});await p.mouse.move(sx+b[0]-o[0],sy+b[1]-o[1],{steps:16});await p.mouse.up();await p.waitForTimeout(150);},
    /* 4.16.04 band: drag corner i of the rubber band to pin (c, r) (pins 36 apart from (50, 26)) */
    async lbCorner(R,i,c,r){await t.center(R+' .lb-wrap');const h=await (await p.$(R+' [data-grab="corner"][data-i="'+i+'"] circle')).boundingBox();const b=await t.lbPt(R,50+c*36,26+r*36);
      await p.mouse.move(h.x+h.width/2,h.y+h.height/2);await p.mouse.down();await p.mouse.move(h.x+h.width/2+4,h.y+h.height/2+4,{steps:2});await p.mouse.move(b[0],b[1],{steps:10});await p.mouse.up();await p.waitForTimeout(120);},
    /* 4.16.04 band: drag any part (selector inside the board) so the pointer lets go at board point (x, y) */
    async lbGrab(R,sel,x,y){await t.center(R+' .lb-wrap');const h=await (await p.$(R+' '+sel)).boundingBox();const b=await t.lbPt(R,x,y);
      await p.mouse.move(h.x+h.width/2,h.y+h.height/2);await p.mouse.down();await p.mouse.move(h.x+h.width/2+4,h.y+h.height/2-4,{steps:2});await p.mouse.move(b[0],b[1],{steps:10});await p.mouse.up();await p.waitForTimeout(120);},
    /* mark a lot whose pins are P: arrows on sides A, little squares on corners S, ticks on sides T (side i runs P[i] → P[i+1]) */
    async lbMarkLot(R,P,A,S,T){const g=q=>[50+q[0]*36,26+q[1]*36],mid=i=>{const a=g(P[i]),b=g(P[(i+1)%4]);return [(a[0]+b[0])/2,(a[1]+b[1])/2];};
      for(const i of A||[]){const m=mid(i);await t.lbGrab(R,'[data-grab="newa"]',m[0],m[1]);}
      for(const i of S||[]){const c=g(P[i]);await t.lbGrab(R,'[data-grab="news"]',c[0],c[1]);}
      for(const i of T||[]){const a=g(P[i]),b=g(P[(i+1)%4]);await t.lbGrab(R,'[data-grab="newt"]',a[0]+(b[0]-a[0])*0.3,a[1]+(b[1]-a[1])*0.3);}},
    /* hang name cards: top = the best name (big sign), also = the others (small boards) */
    async lbHang(R,top,also){for(let k=0;k<(also||[]).length;k++)await t.lbGrab(R,'[data-grab="card"][data-name="'+also[k]+'"]',474+98,96+k*34+14);
      if(top)await t.lbGrab(R,'[data-grab="card"][data-name="'+top+'"][data-from="tray"]',474+98,22+23);await p.waitForTimeout(150);},
    async lbCheckLot(R){await t.center(R+' .lb-choices');await p.click(R+' .lb-choices button');await p.waitForTimeout(200);},
    /* where a piece sits (its translate) */
    lbAt:(R,what)=>p.$eval(R+' [data-grab="'+what+'"]',e=>{const m=/translate\(([-\d.]+) ([-\d.]+)\)/.exec(e.getAttribute('transform'));return [+m[1],+m[2]];}),
    async lbPick(R,text){await t.center(R+' .lb-choices');await p.click(R+' .lb-choices button:text-is("'+text+'")');await p.waitForTimeout(250);},
    /* 4.16.05 fold: drag a fold line from board point (x1, y1) to (x2, y2) across the paper; verdict 'crease' or 'unfold' then answers */
    async lbFold(R,x1,y1,x2,y2,verdict){await t.center(R+' .lb-wrap');const a=await t.lbPt(R,x1,y1),b=await t.lbPt(R,x2,y2);
      await p.mouse.move(a[0],a[1]);await p.mouse.down();await p.mouse.move(a[0]+(b[0]-a[0])*0.05,a[1]+(b[1]-a[1])*0.05,{steps:2});await p.mouse.move(b[0],b[1],{steps:12});await p.mouse.up();await p.waitForTimeout(250);
      if(verdict)await t.lbPick(R,verdict==='crease'?'They match: crease it':'Paper sticks out: unfold it');},
    /* the board's own fold lines (root._lbFold): every line of symmetry, and the pencil line */
    lbFoldLines:R=>p.evaluate(r=>{const e=[...document.querySelectorAll(r+', '+r+' .ok-tool')].find(x=>x._lbFold);return e?e._lbFold:null;},R),
    /* crease every line of symmetry of the shape on the board, then ✓ Check my creases */
    async lbCreaseAll(R,check=true){const L=(await t.lbFoldLines(R)).lines;for(const l of L)await t.lbFold(R,l[0],l[1],l[2],l[3],'crease');
      if(check)await t.lbPick(R,'✓ Check my creases');return L.length;},
    /* 4.16.06 mirror: click squares [[row, col], …] (each click shades or erases) */
    async lbShade(R,cells){await t.center(R+' .lb-wrap');for(const [r,c] of cells){await p.click(R+' [data-grab="cell"][data-r="'+r+'"][data-c="'+c+'"]');await p.waitForTimeout(40);}},
    /* fold the grid paper along its dashed line (drag tab to tab), or click the paper to unfold */
    async lbMirrorFold(R){const L=(await p.evaluate(r=>{const e=[...document.querySelectorAll(r+', '+r+' .ok-tool')].find(x=>x._lbMirror);return e._lbMirror;},R)).line;
      await t.lbFold(R,L[0],L[1],L[2],L[3]);},
    async lbMirrorTap(R,x,y){await t.center(R+' .lb-wrap');const a=await t.lbPt(R,x,y);await p.mouse.click(a[0],a[1]);await p.waitForTimeout(200);},
    /* the squares the open side needs (row,col strings) */
    lbMirrorParts:R=>p.evaluate(r=>{const e=[...document.querySelectorAll(r+', '+r+' .ok-tool')].find(x=>x._lbMirror);return e._lbMirror.partners.map(k=>k.split(',').map(Number));},R),
    /* Unit 17 · the box board: a point of its picture on the screen; the board's own view (root._bx) */
    async bxPt(R,x,y){return p.evaluate(([r,x,y])=>{const sv=document.querySelector(r+' .bx-svg');const q=sv.createSVGPoint();q.x=x;q.y=y;
        const o=q.matrixTransform(sv.getScreenCTM());return [o.x,o.y];},[R,x,y]);},
    bxApi:(R,f,...a)=>p.evaluate(([r,f,a])=>{const e=[...document.querySelectorAll(r+', '+r+' .ok-tool')].find(x=>x._bx);const v=e._bx[f](...a);return JSON.parse(JSON.stringify(v));},[R,f,a]),
    async bxDrag(R,x1,y1,x2,y2,steps=12){await t.center(R+' .bx-wrap');const a=await t.bxPt(R,x1,y1),b=await t.bxPt(R,x2,y2);
      await p.mouse.move(a[0],a[1]);await p.mouse.down();await p.mouse.move(a[0]+(b[0]-a[0])*0.1,a[1]+(b[1]-a[1])*0.1,{steps:2});await p.mouse.move(b[0],b[1],{steps});await p.mouse.up();await p.waitForTimeout(120);},
    /* turn the box by dragging on the table (board units) */
    async bxTurn(R,dx,dy){await t.bxDrag(R,40,40,40+dx,40+dy);},
    /* tag every face, edge or vertex (what = 'faces' | 'edges' | 'vertices'), turning the box to reach the hidden ones; n = stop after n tags */
    async bxTagAll(R,what,n){const turns=[[0,0],[130,0],[130,0],[0,150],[130,0],[0,-300],[130,0],[0,200]];let made=0;
      for(const [dx,dy] of turns){if(dx||dy)await t.bxTurn(R,dx,dy);const V=await t.bxApi(R,'view'),tags=await t.bxApi(R,'tags');
        if(what==='faces')for(let k=0;k<6;k++){if(!V.vis[k]||tags['f'+k])continue;const c=V.M.F[k].v.reduce((a,i)=>[a[0]+V.P[i][0]/4,a[1]+V.P[i][1]/4],[0,0]);
          await t.bxDrag(R,402,286,c[0],c[1]);if(n&&++made>=n)return made;}
        if(what==='vertices')for(let i=0;i<8;i++){if(!V.vv[i]||tags['v'+i])continue;await t.bxDrag(R,407,286,V.P[i][0],V.P[i][1]);if(n&&++made>=n)return made;}
        if(what==='edges')for(let i=0;i<12;i++){const e=V.M.E[i];if(tags['e'+i])continue;if(!V.M.F.some((f,k)=>V.vis[k]&&f.v.includes(e[0])&&f.v.includes(e[1])))continue;
          const a=V.P[e[0]],b=V.P[e[1]];await t.bxDrag(R,a[0]+(b[0]-a[0])*0.06,a[1]+(b[1]-a[1])*0.06,a[0]+(b[0]-a[0])*0.95,a[1]+(b[1]-a[1])*0.95,16);if(n&&++made>=n)return made;}}
      return made;},
    /* 4.17.02 net mode: turn the board from its empty corner (faces can lie anywhere else) */
    async bxSpin(R,dx,dy){await t.bxDrag(R,8,8,8+dx,8+dy);},
    /* cut along the edges between the named faces (pairs like ['top','front']), turning the box to reach each one */
    async bxCut(R,pairs){const FN=['front','back','bottom','top','left','right'],turns=[[0,0],[130,0],[130,0],[0,150],[130,0],[0,-300],[130,0],[0,200],[130,0]];
      for(const [dx,dy] of turns){if(dx||dy)await t.bxSpin(R,dx,dy);const V=await t.bxApi(R,'view');if(!V)return;
        for(const [f1,f2] of pairs){const a=V.M.F[FN.indexOf(f1)].v,c=V.M.F[FN.indexOf(f2)].v,e=V.M.E.findIndex(e=>a.includes(e[0])&&a.includes(e[1])&&c.includes(e[0])&&c.includes(e[1]));
          if((await t.bxApi(R,'cuts')).includes(e))continue;if(!V.M.F.some((f,k)=>V.vis[k]&&f.v.includes(V.M.E[e][0])&&f.v.includes(V.M.E[e][1])))continue;
          const A=V.P[V.M.E[e][0]],B=V.P[V.M.E[e][1]];await t.bxDrag(R,A[0]+(B[0]-A[0])*0.06,A[1]+(B[1]-A[1])*0.06,A[0]+(B[0]-A[0])*0.95,A[1]+(B[1]-A[1])*0.95,16);
          if((await t.bxApi(R,'net')).phase!=='cut')return;}
}},
    /* fold face k on its hinge to deg (90 = up, 0 = flat), pressing on a part of it a finger can reach */
    async bxFold(R,k,deg){for(let tr=0;tr<8;tr++){const a=await t.bxApi(R,'grabPt',k);if(!a){await t.bxSpin(R,60,tr%2?30:-30);continue;}
        const c=await t.bxApi(R,'facePt',k),to=await t.bxApi(R,'foldPt',k,deg);await t.bxDrag(R,a[0],a[1],to[0]+a[0]-c[0],to[1]+a[1]-c[1],14);return true;}return false;},
    /* fold (90) or lay flat (0) every face, hinge by hinge from the bottom out (or the outside in) */
    async bxFoldAll(R,deg=90){const N=await t.bxApi(R,'net');const o=[N.root];for(let i=0;i<o.length;i++)N.par.forEach((q,c)=>{if(q===o[i])o.push(c);});
      for(const k of (deg?o.slice(1):o.slice(1).reverse()))await t.bxFold(R,k,deg);return t.bxApi(R,'net');},
    /* drag the blue sticker from its tray onto face k */
    async bxSticker(R,k){const a=await t.bxApi(R,'tray'),b=await t.bxApi(R,'grabPt',k);await t.bxDrag(R,a[0],a[1],b[0],b[1],12);},
    async bxChoose(R,text){await t.center(R+' .bx-choices');await p.click(R+' .bx-choices button:text-is("'+text+'")');await p.waitForTimeout(250);},
    /* 4.17.03 frame mode: drag the right straw from the cup onto edge e (trying a few spots along it, turning if it must) */
    async bxStrawTo(R,e){for(let tr=0;tr<5;tr++){const V=await t.bxApi(R,'view'),len=await t.bxApi(R,'edgeLen',e),s=await t.bxApi(R,'straw',len);
        const f=[0.5,0.3,0.7,0.2,0.8][tr],a=V.P[V.M.E[e][0]],b=V.P[V.M.E[e][1]];await t.bxDrag(R,s[0],s[1],a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,10);
        if((await t.bxApi(R,'placed')).includes(e))return true;if(tr===2)await t.bxSpin(R,50,20);}return false;},
    /* put a straw on every edge of the frame (n = stop after n) */
    async bxFrame(R,n){let k=0;for(let e=0;e<12;e++){if((await t.bxApi(R,'placed')).includes(e))continue;await t.bxStrawTo(R,e);if(n&&++k>=n)break;}return (await t.bxApi(R,'placed')).length;},
    /* the keepsake net (OAOKit.boxNet): drag crayon i onto face k ('top', 'front', …) */
    async bnPaint(R,i,k){await t.center(R+' .bn-wrap');const at=await p.evaluate(([r,i,k])=>{const e=[...document.querySelectorAll(r+', '+r+' .ok-tool')].find(x=>x._bn);
        const sv=e.querySelector('.bn-svg'),m=sv.getScreenCTM(),f=(q)=>{const z=sv.createSVGPoint();z.x=q[0];z.y=q[1];const o=z.matrixTransform(m);return [o.x,o.y];};return [f(e._bn.crayon(i)),f(e._bn.face(k))];},[R,i,k]);
      await p.mouse.move(at[0][0],at[0][1]);await p.mouse.down();await p.mouse.move(at[0][0]+5,at[0][1]+5,{steps:2});await p.mouse.move(at[1][0],at[1][1],{steps:10});await p.mouse.up();await p.waitForTimeout(150);},
    /* stretch edge k ('L' | 'W' | 'H') to v cm by dragging its handle along its edge */
    async bxStretch(R,k,v){const d=await t.bxApi(R,'dims'),h=await t.bxApi(R,'handle',k),ax=await t.bxApi(R,'axis',k);const n=Math.hypot(ax[0],ax[1]),u=[ax[0]/n,ax[1]/n],s=n/d[k],m=(v-d[k])*s;
      await t.bxDrag(R,h[0],h[1],h[0]+u[0]*m,h[1]+u[1]*m,14);},
    async abPick(R,text){await t.center(R+' .ab-choices');await p.click(R+' .ab-choices button:text-is("'+text+'")');await p.waitForTimeout(250);},
    async put(R,pl,n=1){for(let i=0;i<n;i++){const s=await p.$(R+' .pt-sup [data-drag][data-p="'+pl+'"]');if(!s)return;await t.drag(s,R+' .pt-col[data-p="'+pl+'"] .pt-head');}},
    async takeOut(R,pl,n=1){for(let i=0;i<n;i++){const all=await p.$$(R+' .pt-col[data-p="'+pl+'"] [data-drag]');
        if(!all.length){await t.drag(R+' .pt-col[data-p="'+pl+'"] .pt-head',R+' .pt-out, '+R+' .pt-sup');continue;}
        await t.drag(all[all.length-1],(await p.$(R+' .pt-out'))?R+' .pt-out':R+' .pt-sup');}},
    async trade(R,pl){const L={t:'w',h:'t'}[pl];await t.drag(R+' .pt-col[data-p="'+pl+'"] [data-drag]',R+' .pt-col[data-p="'+L+'"] .pt-head');},
    async brk(R,pl){const N={w:'t',t:'h'}[pl];await t.drag(R+' .pt-col[data-p="'+pl+'"] [data-drag]',R+' .pt-col[data-p="'+N+'"] .pt-head');},
    /* the column: drag column to-1 onto column to (to = the receiving place, as the old break buttons were numbered) */
    async cbrk(R,to){const f=to-1;const src=(await p.$(R+' .cf-d[data-r="a"][data-drag][data-col="'+f+'"]'))||(await p.$(R+' .cf-tops[data-col="'+f+'"]'));
      await t.drag(src,R+' .cf-d[data-r="b"][data-col="'+to+'"]');},
    async pour(R,kind,n=1){for(let i=0;i<n;i++){if(kind==='cup'||kind==='jug')await t.drag(R+' .pp-cup[data-drag="'+kind+'"]',R+' .pp-row');
        else await t.drag(R+' .pp-jug'+(kind==='full'?'.full':':not(.full)'),R+' .pp-bowl');}},
    /* the tape: drag the hopper to a mark (hundredths from 0); up = in the up-close tenth */
    async hopTo(R,h,up){await t.center(R+' .lj-svg');const c=(await p.$$(R+' .lj-hop'))[0],rc=await c.boundingBox();
      const pt=await p.evaluate(a=>{const el=[...document.querySelectorAll(a.r+' .ok-tool')].find(e=>e._tape)||document.querySelector(a.r);return el._tape.pt(a.h,a.up);},{r:R,h,up:!!up});
      await p.mouse.move(rc.x+rc.width/2,rc.y+rc.height/2);await p.mouse.down();await p.mouse.move(pt.x,pt.y,{steps:10});await p.mouse.up();await p.waitForTimeout(90);},
    /* the Group Builder (Unit 14): pieces onto plate 1, copy plate 1 onto every empty plate, every plate onto the mat */
    async gbPut(R,pl,n=1){await t.center(R+' .gb-plates');for(let i=0;i<n;i++)await t.drag(R+' .pt-sup [data-drag="sup"][data-p="'+pl+'"]',R+' .gb-plate[data-i="0"] h6');},
    async gbCopy(R){await t.center(R+' .gb-plates');for(let k=0;k<12;k++){const e=await p.$(R+' .gb-plate.empty');if(!e)return;await t.drag(R+' .gb-plate[data-i="0"] .gb-grip',e);
        if(await p.$(R+' .gb-plate.empty')&&/Fix|first/.test(await t.msg(R)))return;}},
    async gbMat(R){await t.center(R+' .gb-matwrap');for(let k=0;k<12;k++){const g=await p.$(R+' .gb-plate:not(.gone):not(.empty) .gb-grip');if(!g)return;await t.drag(g,R+' .gb-matwrap h6');}},
    async gbTrades(R){for(let k=0;k<12;k++){let any=false;for(const pl of ['h','t']){const n=await p.$$eval(R+' .pt-col[data-p="'+pl+'"] .pt-slot.on',x=>x.length).catch(()=>0);
        if(n>=10){await t.trade(R,pl);any=true;break;}}if(!any)return;}},
    async gb(R,parts){await t.center(R);for(const pl of ['w','t','h'])if(parts[pl])await t.gbPut(R,pl,parts[pl]);await t.gbCopy(R);await t.gbMat(R);await t.gbTrades(R);},
    /* the Share Mat (Unit 14): deal a round (one to every bag), give one to a bag, break a piece into the next column */
    async shLast(R,pl){const a=await p.$$(R+' .pt-col[data-p="'+pl+'"] [data-drag="mat"]');const e=a[a.length-1];
      if(e){await e.evaluate(x=>x.scrollIntoView({block:'center',behavior:'instant'}));await p.waitForTimeout(40);}return e;},
    async shRound(R,pl,n=1){await t.center(R+' .sh-every');for(let i=0;i<n;i++)await t.drag(await t.shLast(R,pl),R+' .sh-every');},
    async shGive(R,pl,bag){await t.drag(R+' .pt-col[data-p="'+pl+'"] [data-drag="mat"]',R+' .sh-bag[data-i="'+bag+'"]');},
    async shBreak(R,pl,n=1){const N={w:'t',t:'h'}[pl];await t.center(R+' .gb-matwrap');for(let i=0;i<n;i++)await t.drag(await t.shLast(R,pl),R+' .pt-col[data-p="'+N+'"] .pt-head');},
    shCount:(R,pl)=>p.$$eval(R+' .pt-col[data-p="'+pl+'"] '+(pl==='w'?'.pt-whole':'.pt-slot.on'),x=>x.length),
    /* long division (Unit 14): fill every box from the form's own steps (q can override the top digits), bring each digit
       down by dragging it, then press Check. drop:false leaves the bring-downs undone. */
    async ld(R,o={}){await t.center(R+' .ld');
      const S=await p.evaluate(r=>{const el=[...document.querySelectorAll(r+' .ok-tool')].find(e=>e._ld)||document.querySelector(r);return el._ld.steps;},R);
      const n=S.q.length;
      for(let j=0;j<n;j++){const qd=o.q?o.q[j]:String(S.q[j]);await p.fill(R+' input[data-k="q'+j+'"]',qd);
        const w=String(S.part[j]).length,first=j-w+1;
        const ps=String(S.prod[j]).padStart(w,' '),ds=String(S.diff[j]).padStart(w,' ');
        for(let c=first;c<=j;c++){const a=ps[c-first],b=ds[c-first];if(a!==' ')await p.fill(R+' input[data-k="p'+j+'_'+c+'"]',a);if(b!==' ')await p.fill(R+' input[data-k="d'+j+'_'+c+'"]',b);}}
      for(const z of await p.$$(R+' input.pad'))await z.fill('0');
      if(o.drop!==false)for(let j=1;j<n;j++){const src=(await p.$(R+' .cf-d[data-j="'+j+'"][data-drag]'))||(await p.$(R+' input.pad[data-j="'+j+'"]'));
        await t.drag(src,R+' .ld-bd[data-j="'+j+'"]');}
      await p.click(R+' .ld-check');await p.waitForTimeout(150);},
    job:id=>p.evaluate(a=>{try{return !!JSON.parse(localStorage.getItem(a.k+'-world')).world.jobs[a.i];}catch(e){return false;}},{k:key,i:id}),
    async tab(n){await p.evaluate(x=>switchTab(x),n);await p.waitForTimeout(1200);},
    async nextStation(){await p.click('.cw-station:not([hidden]) .cw-st-next, .cw-st-next:visible');await p.waitForTimeout(1200);},
    async hints(sel,n){for(let k=0;k<n;k++)await p.click(sel+' .pq-hint-btn');return p.$$eval(sel+' .pq-hint-list li',x=>x.length);},
    async write(id,text){await p.fill('#'+id,text);return p.$$eval('#'+id+' ~ .pq-write .pq-chip.on',x=>x.length);}
  };
  try{await body(t);}catch(e){ok(false,'play-through threw: '+e.message.split('\n')[0]);}
  // the guide: every spot exists, the card opens with questions, never two at once
  const spots=await p.evaluate(()=>CW_DATA.guide.spots.map(s=>[s.sel,!!document.querySelector(s.sel)]));
  ok(spots.every(s=>s[1]),'every guide spot selector exists '+spots.filter(s=>!s[1]).map(s=>s[0]).join(', '));
  ok((await p.$$eval('.cwg-man, .cwg-btn',x=>x.length))>0,'the guide is on the page');
  await p.evaluate(()=>switchTab('warmup'));await p.evaluate(()=>window.scrollTo(0,0));await p.waitForTimeout(1000);
  await p.evaluate(()=>(document.querySelector('.cwg-btn')||document.querySelector('.cwg-man')).click());await p.waitForTimeout(500);
  ok((await p.$$eval('.cwg-panel .cwg-q',x=>x.length))>0,'the guide card opens with questions');
  await p.keyboard.press('Escape');await p.waitForTimeout(200);
  ok((await p.$$eval('.cw-dlg .cwg-man',x=>x.length))===0,'never two guides at once');
  const decor=await p.evaluate(()=>CW_DATA.guide.decor.length);ok(decor===1,'one keepsake on the page');
  /* Gather My Answers (Dec 2026 audit: it threw on every 13.x-15.x page, and the tools' typed answers never reached it) */
  const ga=await p.evaluate(()=>{try{gatherAnswers();return document.getElementById('gatheredOutput').value;}catch(e){return 'THREW '+e.message;}});
  ok(!/^THREW/.test(ga),'Gather My Answers works '+(/^THREW/.test(ga)?ga:''));
  const jobs=(ga.split(/MY WORKSHOP JOBS/)[1]||'');const typed=await p.evaluate(()=>{let L={};try{L=JSON.parse(localStorage.getItem('oao.asklog:'+location.pathname.split('/').pop())||'{}');}catch(e){}
    return (PQ_LESSON.jobs||[]).some(j=>{const e=document.querySelector(j.go);return e&&[...(e.matches('[data-mk-model]')?[e]:[]),...e.querySelectorAll('[data-mk-model]')].some(m=>L[m.getAttribute('data-mk-model')]);});});
  ok(!typed||/^   \S.*✓\s*$/m.test(jobs),'the journal lists the typed answers under the jobs');
  await p.screenshot({path:path.join(OUT,'page.png'),fullPage:true});
  await p.reload();await p.waitForTimeout(1200);
  const pr=await p.textContent('#progressPct').catch(()=>'');ok(/(\d) of \1 jobs/.test(pr),'progress counts jobs, all done after reload: '+pr);
  if(t.afterReload)await t.afterReload();
  await p.setViewportSize({width:390,height:844});await p.waitForTimeout(500);
  for(const tb of ['warmup','learn','assignment']){await t.tab(tb);
    const w=await p.evaluate(()=>document.documentElement.scrollWidth);ok(w<=392,'no sideways scroll at 390 px on '+tb+' ('+w+')');}
  await p.screenshot({path:path.join(OUT,'phone.png')});
  ok(errs.length===0,'no page errors '+errs.join(' | '));
  console.log(fails?('play-through FAILED: '+fails):'play-through passed');await b.close();process.exit(fails?1:0);
};

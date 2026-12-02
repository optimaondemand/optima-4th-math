// 4.16.06 play-through: the three workshop windows, grid paper shaded by clicking and dragging, the done half folded over
// the dashed line (see-through) and unfolded, Theo's slid copy judged, the partner checks, lines across and slanted, Leo's
// "from the edges" banner erased and fixed, SWYK, bonus, Gather, reload.
// node tools/sparkle/lessons/16-06/play.js   (screenshots -> tools/sparkle/out/16-06/)
require('../../test/u13play.js').run('16-06','math-lesson-4-16-06-symmetrical-figures-patterns.html',async(t)=>{
  const {p,ok,M}=t;
  const next=()=>p.waitForTimeout(1100);
  const check='✓ Check my figure';
  const finish=async R=>{await p.waitForTimeout(1000);await t.lbShade(R,await t.lbMirrorParts(R));await t.lbMirrorFold(R);await t.lbPick(R,check);};
  // ══ Warm-Up ══
  const t1=await t.playWin('panel',true);
  ok(t1&&/Theo/.test(t1)&&/bakery/.test(t1),'window "panel" ends with the written job');
  ok(!!JSON.parse(await p.evaluate(()=>localStorage.getItem('g4-4-16-06-predict'))||'{}').id,'panel window: the prediction is saved');
  ok(/Picture Abu/.test(await p.evaluate(()=>JSON.stringify(CW_DATA.windows.panel.script))),'the meeting is pictured, not claimed');
  const TH=M('think');await t.center(TH);
  ok(!(await p.$(TH+' [data-grab="cell"]')),'Theo\'s window: nothing to shade, only fold and decide');
  ok((await p.$$eval(TH+' .lb-choices button',x=>x.length))===0,'no answer buttons before the paper is folded');
  await t.lbFold(TH,40,40,400,260);ok(/Fold on the dashed line/.test(await t.msg(TH)),'a fold off the line gets a note');
  await t.lbMirrorFold(TH);ok(/Folded on the line/.test(await t.msg(TH)),'folded along the dashed line');
  await p.locator(TH).screenshot({path:t.OUT+'/fold.png'});
  await t.lbPick(TH,'Symmetrical');ok(/land on empty paper/.test(await t.msg(TH)),'calling the slid copy symmetrical gets a note');
  await t.lbPick(TH,'Not symmetrical');await next();
  ok(await t.job('j1'),'job 1 done (Theo slid a copy: not symmetrical)');
  await p.waitForTimeout(900);ok(await p.$eval('.cw-same36',e=>!e.hidden),'the payoff appears after the Think');
  ok(await t.write('journal-notice','I notice Theo slid a copy of the squares. I wonder if it matches when you fold it.')===2,'notice box: both chips light');
  ok(await t.hints('#mk-think',3)===3,'Think hint ladder: 3 rungs');
  // ══ Lesson ══
  await t.tab('learn');
  const GD=M('guided');
  await t.lbShade(GD,[[0,0]]);ok(/already done/.test(await t.msg(GD)),'the done side can\'t be shaded');
  const P1=await t.lbMirrorParts(GD);ok(P1.length===7,'key sign: 7 partners to shade');
  await t.lbShade(GD,P1.slice(0,5).concat([[0,7]]));await t.lbPick(GD,check);ok(/no partner on the other side/.test(await t.msg(GD)),'a square with no partner gets a note');
  await t.lbShade(GD,[[0,7]]);await t.lbPick(GD,check);ok(/2 shaded squares still need their partners/.test(await t.msg(GD)),'missing partners get a note');
  await t.lbMirrorFold(GD);await p.locator(GD).screenshot({path:t.OUT+'/check.png'});
  await t.lbShade(GD,[[0,6]]);ok((await p.$$eval(GD+' rect[fill="#2f6f8c"]',x=>x.length))===5,'while folded, clicking the paper unfolds it (no shading)');
  await t.lbShade(GD,P1.slice(5));await t.lbPick(GD,check);await next();
  ok(/Figure 2 of 3/.test(await p.textContent(GD+' .lb-round')),'key sign finished');
  // drag across a row to shade a run
  await p.waitForTimeout(300);await finish(GD);await next();
  ok(/Figure 3 of 3/.test(await p.textContent(GD+' .lb-round')),'bird flag finished');
  await finish(GD);await next();ok(/Every figure is finished/.test(await p.textContent(GD+' .u13-todo')),'lantern (a line across) finished');
  ok(/never from the edge/.test(await p.textContent('#mk-key')),'the Key: count from the line, not the edge');
  await t.nextStation();
  ok(!/\d/.test(await p.textContent('#mk-worked .activity-sub')),'Study It is worked, nothing to type');
  const TB=M('table');
  await finish(TB);await next();
  ok(/Figure 2 of 3/.test(await p.textContent(TB+' .lb-round')),'fish sign (across) finished');
  // the shop window: shade a run by dragging along row 2 (cols 3 to 5)
  await p.waitForTimeout(300);await t.center(TB+' .lb-wrap');
  {const a=await p.$(TB+' [data-grab="cell"][data-r="2"][data-c="3"]'),b=await p.$(TB+' [data-grab="cell"][data-r="2"][data-c="5"]');const ra=await a.boundingBox(),rb=await b.boundingBox();
   await p.mouse.move(ra.x+ra.width/2,ra.y+ra.height/2);await p.mouse.down();await p.mouse.move(rb.x+rb.width/2,rb.y+rb.height/2,{steps:8});await p.mouse.up();await p.waitForTimeout(200);}
  ok((await p.$$eval(TB+' rect[fill="#2f6f8c"]',x=>x.length))===3,'dragging across a row shades the run');
  await t.lbShade(TB,[[2,4]]);
  const P2=(await t.lbMirrorParts(TB)).filter(([r,c])=>!(r===2&&(c===3||c===5)));await t.lbShade(TB,P2);await t.lbPick(TB,check);
  await t.answer(TB,'7');ok(/Count the shaded squares/.test(await t.msg(TB)),'one side only (7) gets a note');
  await t.answer(TB,'14');await next();
  ok(/Figure 3 of 3/.test(await p.textContent(TB+' .lb-round')),'shop window: 14 squares (the line not in the middle)');
  await finish(TB);await p.locator(TB).screenshot({path:t.OUT+'/slanted.png'});await next();
  ok(await t.job('j2'),'job 2 done (fish sign, shop window, corner tile on a slant)');
  await t.nextStation();
  const t2=await t.playWin('proof',true);ok(t2&&/Leo/.test(t2),'window "proof" ends with the written job');
  const FX=M('fix');await t.lbPick(FX,check);ok(/no partner/.test(await t.msg(FX)),'Leo\'s banner: his squares have no partners');
  await t.lbMirrorFold(FX);await p.locator(FX).screenshot({path:t.OUT+'/fix.png'});await t.lbMirrorTap(FX,230,150);
  const BAN=[[1,3],[2,2],[2,3],[3,1],[3,2],[4,0],[5,3]];
  await t.lbShade(FX,BAN.map(([r,c])=>[r,9-c]));  // erase Leo's squares (none of them is a partner)
  await t.lbShade(FX,await t.lbMirrorParts(FX));await t.lbPick(FX,check);await next();
  ok(await t.job('j3'),'job 3 done (the banner: counted from the line)');
  ok(await t.write('journal-fix','Leo counted from the edges but the line is not in the middle. Count from the line so each partner is the same distance.')===2,'fix box: both chips light');
  // ══ Show What You Know ══
  await t.tab('assignment');
  for(const [id,v] of [['1a','3'],['1b','2'],['2a','18']])await p.fill('#ans-'+id,v);
  const BN=M('bonus');await t.answer(BN,'4');await t.answer(BN,'22');
  ok(await p.$$eval(BN+' .u13-ask input',x=>x.every(e=>e.disabled)),'bonus: 4, then 22');
  const PV=M('prove');await finish(PV);await next();
  ok(/Finished/.test(await p.textContent(PV+' .u13-todo')),'Prove It: the clock tower window, finished across the line');
  ok(await t.write('journal-prove','I counted rows up to the line and the same rows below for each partner. When I folded, every square landed on its partner, so it matched.')===3,'prove box: all three chips light');
  await p.evaluate(()=>gatherAnswers());const ga=await p.$eval('#gatheredOutput',e=>e.value);
  ok(/18/.test(ga)&&!/undefined/.test(ga),'Gather My Answers collects the answers');
  const t3=await t.playWin('wrap',true);ok(t3&&/Cuboids/.test(t3),'window "wrap" ends looking ahead');
  t.afterReload=async()=>{ok(await p.$eval('#ans-2a',e=>e.value==='18'),'reload: the Show What You Know boxes restore');
    ok(/Every figure is finished/.test(await p.textContent('[data-mk-model="table"] .u13-todo')),'reload: Job 2 stays finished');};
});

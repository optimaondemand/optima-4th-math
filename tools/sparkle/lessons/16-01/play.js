// 4.16.01 play-through: the three workshop windows, the set square dragged onto crossings by hand, lines stretched by
// their ends, square marks dragged onto corners, the verdict notes, SWYK, bonus, reload.
// node tools/sparkle/lessons/16-01/play.js   (screenshots -> tools/sparkle/out/16-01/)
require('../../test/u13play.js').run('16-01','math-lesson-4-16-01-perpendicular-lines.html',async(t)=>{
  const {p,ok,M}=t;
  const next=()=>p.waitForTimeout(1000);
  // ══ Warm-Up ══
  const t1=await t.playWin('corner',true);
  ok(t1&&/Cedar/.test(t1)&&/square corners/.test(t1),'window "corner" ends with the written job');
  ok(!!JSON.parse(await p.evaluate(()=>localStorage.getItem('g4-4-16-01-predict'))||'{}').id,'corner window: the prediction is saved');
  ok(/Picture Abu/.test(await p.evaluate(()=>JSON.stringify(CW_DATA.windows.corner.script))),'the meeting is pictured, not claimed');
  const TH=M('think');await t.center(TH);
  await t.lbPick(TH,'Perpendicular');ok(/set square on the crossing/.test(await t.msg(TH)),'a verdict before the set square is on gets a note');
  await t.lbSquare(TH,300,60);await t.lbPick(TH,'Perpendicular');ok(/set square on the crossing/.test(await t.msg(TH)),'the set square dropped away from the crossing does not count');
  await t.lbSquare(TH,232,148);ok(/sits on the crossing/.test(await t.msg(TH)),'the set square snaps onto the crossing');
  await p.locator(TH).screenshot({path:t.OUT+'/square.png'});
  await t.lbPick(TH,'Not perpendicular');ok(/Look again/.test(await t.msg(TH)),'the wrong verdict gets a note');
  await t.lbPick(TH,'Perpendicular');await next();
  ok(/Pair 2 of 2/.test(await p.textContent(TH+' .lb-round')),'Cedar Street done; Birch Street next');
  await t.lbSquare(TH,232,148);await t.lbPick(TH,'Not perpendicular');await next();
  ok(await t.job('j1'),'job 1 done (Cedar yes, Birch no)');
  await p.waitForTimeout(900);ok(await p.$eval('.cw-same36',e=>!e.hidden),'the payoff appears after the Think');
  ok(await t.write('journal-notice','I notice Market Street is on a slant and both streets cross it. I wonder which one makes a square corner.')===2,'notice box: both chips light');
  ok(await t.hints('#mk-think',3)===3,'Think hint ladder: 3 rungs');
  // ══ Lesson ══
  await t.tab('learn');
  const GD=M('guided');
  await t.lbSquare(GD,231,169);await t.lbPick(GD,'Perpendicular');await next();
  await t.lbSquare(GD,237,189);await t.lbPick(GD,'Not perpendicular');await next();
  await t.lbSquare(GD,300,200);ok(/don.t cross/.test(await t.msg(GD)),'pair 3: the set square refuses lines that don\'t cross yet');
  await t.lbEnd(GD,0,1,325,200);await t.lbEnd(GD,1,1,300,220);await p.locator(GD).screenshot({path:t.OUT+'/stretch.png'});
  await t.lbSquare(GD,301,199);await t.lbPick(GD,'Perpendicular');await next();
  ok(/Every pair is checked/.test(await p.textContent(GD+' .u13-todo')),'Your Turn: three pairs (one stretched) '+(await t.msg(GD)));
  ok(/⊥/.test(await p.textContent('#mk-key')),'rules card: the ⊥ symbol');
  await t.nextStation();
  const TB=M('table');
  await t.lbMark(TB,150,240);await t.lbMark(TB,230,70);await p.click(TB+' .lb-choices button');
  ok(/not right angles|not a right angle/.test(await t.msg(TB)),'a mark on the roof peak gets a note');
  await t.lbSquare(TB,230,70);ok(/doesn.t fit/.test(await t.msg(TB)),'the set square on the roof peak doesn\'t fit');
  await p.locator(TB).screenshot({path:t.OUT+'/marks.png'});
  await t.p.click(TB+' .lb-redo');
  for(const c of [[150,240],[310,240]])await t.lbMark(TB,c[0],c[1]);await p.click(TB+' .lb-choices button');await t.answer(TB,'2');await next();
  for(const c of [[120,250],[340,250],[340,180],[120,60]])await t.lbMark(TB,c[0],c[1]);await p.click(TB+' .lb-choices button');
  ok(/One right angle still/.test(await t.msg(TB)),'a missed corner gets a note');
  await t.lbMark(TB,220,60);await p.click(TB+' .lb-choices button');await t.answer(TB,'6');ok(/points in/.test(await t.msg(TB)),'6 (counting the corner that points in) gets its note');
  await t.answer(TB,'5');await next();
  await p.click(TB+' .lb-choices button');await t.answer(TB,'0');await next();
  ok(await t.job('j2'),'job 2 done (2, 5, 0)');
  await t.nextStation();
  const t2=await t.playWin('proof',true);ok(t2&&/Leo/.test(t2),'window "proof" ends with the written job');
  const FX=M('fix');await t.lbEnd(FX,0,1,275,117);await t.lbEnd(FX,1,0,268,140);
  await t.lbSquare(FX,261,126);await t.lbPick(FX,'Not perpendicular');ok(/Look again/.test(await t.msg(FX)),'Leo\'s answer gets a note');
  await t.lbPick(FX,'Perpendicular');await next();ok(await t.job('j3'),'job 3 done (stretched: perpendicular)');
  await p.locator(FX).screenshot({path:t.OUT+'/fix.png'});
  ok(await t.write('journal-fix','Leo said they don\'t touch, but lines keep going. I stretched them and they cross at a square corner, so they are perpendicular.')===2,'fix box: both chips light');
  // ══ Show What You Know ══
  await t.tab('assignment');
  for(const [id,v] of [['1a','4'],['2a','No, 80° is not a right angle.']])await p.fill('#ans-'+id,v);
  const BN=M('bonus');await t.answer(BN,'1');await t.answer(BN,'90');
  ok(await p.$$eval(BN+' .u13-ask input',x=>x.every(e=>e.disabled)),'bonus: 1, then 90');
  const PV=M('prove');await t.lbSquare(PV,226,129);await t.lbPick(PV,'Perpendicular');await next();
  ok(/Checked/.test(await p.textContent(PV+' .u13-todo')),'Prove It: perpendicular on a slant');
  ok(await t.write('journal-prove','I put the set square corner on the crossing. The other street lay along its edge with no gap. They meet at a right angle, so they are perpendicular.')===3,'prove box: all three chips light');
  const t3=await t.playWin('wrap',true);ok(t3&&/never meet/.test(t3),'window "wrap" ends looking ahead');
  t.afterReload=async()=>{ok(await p.$eval('#ans-1a',e=>e.value==='4'),'reload: the Show What You Know boxes restore');
    ok(/Every right angle is marked/.test(await p.textContent('[data-mk-model="table"] .u13-todo')),'reload: Job 2 stays finished');};
});

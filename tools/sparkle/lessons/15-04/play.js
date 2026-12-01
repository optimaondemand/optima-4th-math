// 4.15.04 play-through: the three hill windows, wedge pieces dragged onto the vertex by hand, missing parts and wholes
// (a labeled whole, a square corner, a straight line), the "you added" mistakes, SWYK, bonus, reload.
// node tools/sparkle/lessons/15-04/play.js   (screenshots -> tools/sparkle/out/15-04/)
require('../../test/u13play.js').run('15-04','math-lesson-4-15-04-adding-subtracting-angles.html',async(t)=>{
  const {p,ok,M}=t;
  const next=()=>p.waitForTimeout(900);
  // ══ Warm-Up ══
  const t1=await t.playWin('two',true);
  ok(t1&&/125°/.test(t1)&&/48°/.test(t1),'window "two" ends with the written job');
  ok(!!JSON.parse(await p.evaluate(()=>localStorage.getItem('g4-4-15-04-predict'))||'{}').id,'two window: the prediction is saved');
  const TH=M('think');await t.center(TH);
  ok((await p.$$(TH+' .u13-ask')).length===0,'no answer box before the piece is in');
  await t.abDrag(TH,'piece',380,120);ok((await p.$$(TH+' .u13-ask')).length===0,'a piece dropped away from the vertex goes back to the tray');
  await t.abPiece(TH,0);ok((await p.$$(TH+' .u13-ask')).length===1,'the piece snaps onto the vertex: the ? and the answer box appear');
  await t.answer(TH,'173');ok(/You added/.test(await t.msg(TH)),'173 (added) gets the "you added" note');
  await t.answer(TH,'77');ok(await t.job('j1'),'job 1 done (77°)');
  await p.waitForTimeout(900);ok(await p.$eval('.cw-same36',e=>!e.hidden),'the payoff appears after the Think');
  await p.locator(TH).screenshot({path:t.OUT+'/think.png'});
  ok(await t.write('journal-notice','I notice the 48 part is inside the 125 whole. I wonder if I subtract to find the other part.')===2,'notice box: both chips light');
  ok(await t.hints('#mk-think',3)===3,'Think hint ladder: 3 rungs');
  // ══ Lesson ══
  await t.tab('learn');
  const GD=M('guided');await t.abPiece(GD,0);ok((await p.$$(GD+' .u13-ask')).length===0,'one of two pieces in: no box yet');
  await t.abPiece(GD,1);await t.answer(GD,'84');await next();
  await t.abPiece(GD,0);await t.answer(GD,'57');await next();
  ok(/All the missing angles/.test(await p.textContent(GD+' .u13-todo')),'Your Turn: 26 + 58 = 84, 90 − 33 = 57');
  await p.locator(GD).screenshot({path:t.OUT+'/guided.png'});
  await t.nextStation();
  const TB=M('table');
  await t.abPiece(TB,0);await p.locator(TB).screenshot({path:t.OUT+'/straight.png'});await t.answer(TB,'133');await next();
  await t.abPiece(TB,0);await t.answer(TB,'56');await next();
  await t.abPiece(TB,0);await t.answer(TB,'83');await next();
  await t.abPiece(TB,0);await t.abPiece(TB,1);await t.answer(TB,'112');
  ok(await t.job('j2'),'job 2 done (133°, 56°, 83°, 112°)');
  await p.locator('#mk-worked').screenshot({path:t.OUT+'/study.png'});
  await t.nextStation();
  const t2=await t.playWin('proof',true);ok(t2&&/Leo/.test(t2),'window "proof" ends with the written job');
  const FX=M('fix');await t.abPiece(FX,0);
  await t.answer(FX,'197');ok(/Leo/.test(await t.msg(FX)),'Leo\'s 197 is answered');
  await t.answer(FX,'83');ok(await t.job('j3'),'job 3 done (83°)');
  ok(await t.write('journal-fix','Leo added 140 and 57 and got 197, too big, bigger than the whole. Subtract: 140 − 57 = 83, and check 57 + 83 = 140.')===2,'fix box: both chips light');
  // ══ Show What You Know ══
  await t.tab('assignment');
  for(const [id,v] of [['1a','49'],['1b','90 − 41 = 49'],['2a','56']])await p.fill('#ans-'+id,v);
  const BN=M('bonus');await t.answer(BN,'60');await t.answer(BN,'36');
  ok(await p.$$eval(BN+' .u13-ask input',x=>x.every(e=>e.disabled)),'bonus: 60, then 36');
  const PV=M('prove');await t.abPiece(PV,0);await t.abPiece(PV,1);await t.answer(PV,'57');
  ok(/Found/.test(await p.textContent(PV+' .u13-todo')),'Prove It: 57°');
  await p.locator(PV).screenshot({path:t.OUT+'/prove.png'});
  ok(await t.write('journal-prove','29 + 94 = 123, and 180 − 123 = 57. Check: 29 + 94 + 57 = 180. The angles sit side by side on a straight line with no gap, so they add to 180.')===3,'prove box: all three chips light');
  const t3=await t.playWin('wrap',true);ok(t3&&/straight line/.test(t3),'window "wrap" ends looking ahead');
  t.afterReload=async()=>{ok(await p.$eval('#ans-2a',e=>e.value==='56'),'reload: the Show What You Know boxes restore');
    ok(/All the missing angles/.test(await p.textContent('[data-mk-model="table"] .u13-todo')),'reload: Job 2 stays finished');};
});

// 4.15.02 play-through: the three hill windows, the protractor moved and turned by hand (estimate first, snap, read),
// a ray pointing left, named tilted angles, the wrong-row mistakes answered with their own notes, SWYK, bonus, reload.
// node tools/sparkle/lessons/15-02/play.js   (screenshots -> tools/sparkle/out/15-02/)
require('../../test/u13play.js').run('15-02','math-lesson-4-15-02-measuring-angles.html',async(t)=>{
  const {p,ok,M}=t;
  const V0=[200,210];   // the measure board's vertex (default height 280)
  // ══ Warm-Up ══
  const t1=await t.playWin('rim',true);
  ok(t1&&/155°/.test(t1),'window "rim" ends with the written job');
  ok(!!JSON.parse(await p.evaluate(()=>localStorage.getItem('g4-4-15-02-predict'))||'{}').id,'rim window: the prediction is saved');
  const TH=M('think');await t.center(TH);
  await t.abPro(TH,V0[0],V0[1],null);
  ok(/estimate/i.test(await t.msg(TH)),'protractor on before the estimate: it asks for the estimate first');
  ok((await p.$$(TH+' .u13-ask')).length===0,'no answer box before the estimate');
  await t.abPick(TH,'More than 90°');ok(/inside it/.test(await t.msg(TH)),'a wrong estimate gets a note');
  await t.abPick(TH,'Less than 90°');
  ok((await p.$$(TH+' .u13-ask')).length===1,'estimate right and protractor on: the answer box opens');
  await t.answer(TH,'155');ok(/Kai/.test(await t.msg(TH)),'Kai\'s 155 is answered with its own note');
  await t.answer(TH,'25');ok(await t.job('j1'),'job 1 done (25°)');
  await p.waitForTimeout(900);ok(await p.$eval('.cw-same36',e=>!e.hidden),'the payoff appears after the Think');
  await p.locator(TH).screenshot({path:t.OUT+'/think.png'});
  ok(await t.write('journal-notice','I notice 155 and 25 add to 180. I wonder which row Kai read, the ramp looks small.')===2,'notice box: both chips light');
  ok(await t.hints('#mk-think',3)===3,'Think hint ladder: 3 rungs');
  // ══ Lesson ══
  await t.tab('learn');
  const GD=M('guided');await t.center(GD);
  await t.abPick(GD,'Less than 90°');await t.abPro(GD,V0[0]+40,V0[1]-30,null);
  ok((await p.$$(GD+' .u13-ask')).length===0,'protractor away from the vertex: no snap, no answer box');
  await t.abPro(GD,V0[0],V0[1],null);await t.answer(GD,'100');ok(/other row/.test(await t.msg(GD)),'the partner reading (100) gets the other-row note');
  await t.answer(GD,'80');await p.waitForTimeout(1100);
  ok(/2 of 2/.test(await p.textContent(GD+' .ab-round')),'round 2: the ray pointing left');
  await t.abPick(GD,'More than 90°');await t.abPro(GD,V0[0],V0[1],null);await t.answer(GD,'125');await p.waitForTimeout(1100);
  ok(/All the angles are measured/.test(await p.textContent(GD+' .u13-todo')),'Your Turn: 80° and 125°');
  await p.locator(GD).screenshot({path:t.OUT+'/guided.png'});
  await t.nextStation();
  const TB=M('table');await t.center(TB);const V1=[230,190];
  await t.abPick(TB,'Less than 90°');await t.abPro(TB,V1[0],V1[1],25);ok((await p.$$(TB+' .u13-ask')).length===1,'∠DEF: the protractor turned to the tilted ray snaps');
  await p.locator(TB).screenshot({path:t.OUT+'/tilted.png'});
  await t.answer(TB,'65');await p.waitForTimeout(1100);
  await t.abPick(TB,'More than 90°');await t.abPro(TB,V1[0],V1[1],200);await t.answer(TB,'150');await p.waitForTimeout(1100);
  await t.abPick(TB,'Less than 90°');await t.abPro(TB,V1[0],V1[1],300);await t.answer(TB,'42');
  ok(await t.job('j2'),'job 2 done (65°, 150°, 42°)');
  await p.locator('#mk-worked').screenshot({path:t.OUT+'/study.png'});
  await t.nextStation();
  const t2=await t.playWin('proof',true);ok(t2&&/Leo/.test(t2),'window "proof" ends with the written job');
  const FX=M('fix');await t.center(FX);
  await t.abPick(FX,'More than 90°');await t.abPro(FX,V0[0],V0[1],null);
  await t.answer(FX,'85');ok(/Leo/.test(await t.msg(FX)),'Leo\'s 85 is answered');
  await t.answer(FX,'95');ok(await t.job('j3'),'job 3 done (95°)');
  ok(await t.write('journal-fix','Leo read 85 from the wrong row. The rail is just outside a square corner, more than 90, so it is 95. An estimate catches it.')===2,'fix box: both chips light');
  // ══ Show What You Know ══
  await t.tab('assignment');
  for(const [id,v] of [['1a','106'],['1b','It is wider than a square corner, so more than 90.'],['2a','L']])await p.fill('#ans-'+id,v);
  const BN=M('bonus');await t.answer(BN,'153');await t.answer(BN,'180');
  ok(await p.$$eval(BN+' .u13-ask input',x=>x.every(e=>e.disabled)),'bonus: 153, then 180');
  const PV=M('prove');await t.abPick(PV,'Less than 90°');await t.abPro(PV,250,240,140);
  await t.answer(PV,'142');ok(/other row/.test(await t.msg(PV)),'Prove It: the partner 142 gets the other-row note');
  await t.answer(PV,'38');ok(await p.$$eval(PV+' .u13-ask input',x=>x.length===0||x.every(e=>e.disabled))||/Measured/.test(await p.textContent(PV+' .u13-todo')),'Prove It: 38°');
  ok(await t.write('journal-prove','I estimate less than 90. I put the center on the vertex S, turn the edge along a ray, start at the 0 on that ray and read 38. The other row says 142, but my estimate says less than 90.')===3,'prove box: all three chips light');
  const t3=await t.playWin('wrap',true);ok(t3&&/draw/.test(t3),'window "wrap" ends looking ahead');
  t.afterReload=async()=>{ok(await p.$eval('#ans-2a',e=>e.value==='L'),'reload: the Show What You Know boxes restore');
    ok(/All the angles are measured/.test(await p.textContent('[data-mk-model="table"] .u13-todo')),'reload: Job 2 stays finished');};
});

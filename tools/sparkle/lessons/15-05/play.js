// 4.15.05 play-through: the three hill windows, tracing the long way round by hand, the full-circle protractor dragged
// on and turned, the straight edge dragged onto the vertex, the 180 − inside mistakes, SWYK, the draw-a-reflex bonus.
// node tools/sparkle/lessons/15-05/play.js   (screenshots -> tools/sparkle/out/15-05/)
require('../../test/u13play.js').run('15-05','math-lesson-4-15-05-reflex-angles.html',async(t)=>{
  const {p,ok,M}=t;const V=[230,190];
  const next=()=>p.waitForTimeout(900);
  // ══ Warm-Up ══
  const t1=await t.playWin('full',true);
  ok(t1&&/280°/.test(t1),'window "full" ends with the written job');
  ok(!!JSON.parse(await p.evaluate(()=>localStorage.getItem('g4-4-15-05-predict'))||'{}').id,'full window: the prediction is saved');
  const TH=M('think');await t.center(TH);
  await t.abTrace(TH,80);ok(/inside angle, the short way/.test(await t.msg(TH)),'tracing the short way gets a note');
  await t.abTrace(TH,-280+80*0);
  ok(/Traced/.test(await t.msg(TH)),'traced the long way round: '+(await t.msg(TH)).slice(0,40));
  ok((await p.$$(TH+' .u13-ask')).length===0,'no answer box until the protractor is on');
  await p.locator(TH).screenshot({path:t.OUT+'/traced.png'});
  await t.abPro(TH,V[0],V[1],0);
  ok((await p.$$(TH+' .u13-ask')).length===1,'the full-circle protractor dragged on and turned: the box opens');
  await p.locator(TH).screenshot({path:t.OUT+'/ring.png'});
  await t.answer(TH,'80');ok(/Kai/.test(await t.msg(TH)),'Kai\'s 80 is answered');
  await t.answer(TH,'280');ok(await t.job('j1'),'job 1 done (280°)');
  await p.waitForTimeout(900);ok(await p.$eval('.cw-same36',e=>!e.hidden),'the payoff appears after the Think');
  ok(await t.write('journal-notice','I notice 80 and 280 make 360. I wonder if both are right, one the short way and one the long way.')===2,'notice box: both chips light');
  ok(await t.hints('#mk-think',3)===3,'Think hint ladder: 3 rungs');
  // ══ Lesson ══
  await t.tab('learn');
  const GD=M('guided');await t.abTrace(GD,-248);await t.answer(GD,'68');ok(/180/.test(await t.msg(GD)),'180 − 112 gets the "not 180" note');
  await t.answer(GD,'248');await next();
  await t.abTrace(GD,296);await t.answer(GD,'296');await next();
  ok(/All the reflex angles/.test(await p.textContent(GD+' .u13-todo')),'Your Turn: 248° and 296° (traced both ways round)');
  await p.locator(GD).screenshot({path:t.OUT+'/guided.png'});
  await t.nextStation();
  const TB=M('table');
  await t.abTrace(TB,205);await t.abPro(TB,V[0],V[1],0);await t.answer(TB,'205');await next();
  await t.abTrace(TB,221);await t.abEdge(TB);ok((await p.$$(TB+' .u13-ask')).length===1,'the straight edge snaps onto the vertex');
  await p.locator(TB).screenshot({path:t.OUT+'/edge.png'});
  await t.answer(TB,'221');await next();
  await t.abTrace(TB,-208);await t.answer(TB,'208');
  ok(await t.job('j2'),'job 2 done (205°, 221°, 208°)');
  await p.locator('#mk-worked').screenshot({path:t.OUT+'/study.png'});
  await t.nextStation();
  const t2=await t.playWin('proof',true);ok(t2&&/Leo/.test(t2),'window "proof" ends with the written job');
  const FX=M('fix');await t.abTrace(FX,288);
  await t.answer(FX,'108');ok(/Leo/.test(await t.msg(FX)),'Leo\'s 108 is answered');
  await t.answer(FX,'288');ok(await t.job('j3'),'job 3 done (288°)');
  ok(await t.write('journal-fix','Leo took 72 from 180 and got 108, which is not reflex because it is less than 180. Use 360: 360 − 72 = 288, a full turn.')===2,'fix box: both chips light');
  // ══ Show What You Know ══
  await t.tab('assignment');
  for(const [id,v] of [['1a','273'],['1b','360 − 87 = 273'],['2a','Yes, it is more than 180 and less than 360.']])await p.fill('#ans-'+id,v);
  const BN=M('bonus');await t.abPro(BN,200,220,null);await t.abDot(BN,200,220,50);await t.abRay(BN,200,220,50);await t.abPick(BN,'✓ Check my angle');
  ok(/360 − 310 = 50/.test(await t.msg(BN)),'bonus: the 50° inside angle of 310° drawn');
  const PV=M('prove');await t.abTrace(PV,246);await t.abEdge(PV);await t.answer(PV,'246');
  ok(/Found/.test(await p.textContent(PV+' .u13-todo')),'Prove It: 246°');
  ok(await t.write('journal-prove','It is a reflex angle, more than 180. 180 + 66 = 246, and 360 − 114 = 246 too. They agree because the straight line is 180 and the full turn is 360 together.')===3,'prove box: all three chips light');
  const t3=await t.playWin('wrap',true);ok(t3&&/Lines and Shapes/.test(t3),'window "wrap" ends looking ahead');
  t.afterReload=async()=>{ok(await p.$eval('#ans-1a',e=>e.value==='273'),'reload: the Show What You Know boxes restore');
    ok(/All the reflex angles/.test(await p.textContent('[data-mk-model="table"] .u13-todo')),'reload: Job 2 stays finished');};
});

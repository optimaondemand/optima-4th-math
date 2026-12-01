// 4.15.03 play-through: the three hill windows, drawing by hand (lay the protractor on, drag the pencil dot along the rim,
// draw the ray to the dot), the vertex on the right, a tilted ray, the partner-angle mistakes, SWYK, bonus, reload.
// node tools/sparkle/lessons/15-03/play.js   (screenshots -> tools/sparkle/out/15-03/)
require('../../test/u13play.js').run('15-03','math-lesson-4-15-03-drawing-angles.html',async(t)=>{
  const {p,ok,M}=t;
  const V=[200,220];
  const chk=async R=>t.abPick(R,'✓ Check my angle');
  async function drawIt(R,v,d1,dir,rot){await t.abPro(R,v[0],v[1],rot);await t.abDot(R,v[0],v[1],dir);await t.abRay(R,v[0],v[1],dir);await chk(R);await p.waitForTimeout(800);}
  // ══ Warm-Up ══
  const t1=await t.playWin('arm',true);
  ok(t1&&/138°/.test(t1),'window "arm" ends with the written job');
  ok(!!JSON.parse(await p.evaluate(()=>localStorage.getItem('g4-4-15-03-predict'))||'{}').id,'arm window: the prediction is saved');
  const TH=M('think');await t.center(TH);
  await chk(TH);ok(/lay the protractor/i.test(await t.msg(TH)),'checking before anything: lay the protractor on first');
  ok(await p.$eval(TH+' [data-grab="dot"]',e=>e.style.display==='none'),'no pencil dot before the protractor is on');
  await t.abPro(TH,V[0],V[1],180);ok(/side where the angle opens/.test(await t.msg(TH)),"[" + (await t.msg(TH)) + "] "+'the curve on the wrong side gets a note');
  await t.abPro(TH,V[0],V[1],0);ok(/protractor is on/.test(await t.msg(TH)),'the protractor clicks on');
  ok(await p.$eval(TH+' [data-grab="dot"]',e=>e.style.display!=='none'),'the pencil dot appears');
  await t.abDot(TH,V[0],V[1],42);await t.abRay(TH,V[0],V[1],42);await chk(TH);
  ok(/Kai/.test(await t.msg(TH)),'the partner (42°, Kai\'s) gets its own note');
  await t.abDot(TH,V[0],V[1],138);await t.abRay(TH,V[0],V[1],138);await chk(TH);
  ok(await t.job('j1'),'job 1 done (138°)');
  await p.waitForTimeout(900);ok(await p.$eval('.cw-same36',e=>!e.hidden),'the payoff appears after the Think');
  await p.locator(TH).screenshot({path:t.OUT+'/think.png'});
  ok(await t.write('journal-notice','I notice Kai\'s angle is narrow but 138 is wide. I wonder if he used the wrong row.')===2,'notice box: both chips light');
  ok(await t.hints('#mk-think',3)===3,'Think hint ladder: 3 rungs');
  // ══ Lesson ══
  await t.tab('learn');
  const GD=M('guided');await t.center(GD);
  await t.abPro(GD,V[0],V[1],null);await t.abDot(GD,V[0],V[1],47);await t.abRay(GD,V[0],V[1],60);await chk(GD);
  ok(/Not yet/.test(await t.msg(GD)),'a ray not on the dot (60°) gets "not yet"');
  await t.abRay(GD,V[0],V[1],47);await chk(GD);await p.waitForTimeout(800);
  ok(/2 of 2/.test(await p.textContent(GD+' .ab-round')),'47° drawn; round 2');
  await drawIt(GD,V,0,148,null);
  ok(/All the angles are drawn/.test(await p.textContent(GD+' .u13-todo')),'Your Turn: 47° and 148°');
  await p.locator(GD).screenshot({path:t.OUT+'/guided.png'});
  await t.nextStation();
  const TB=M('table');await t.center(TB);const V1=[230,250];
  await t.abPro(TB,V1[0],V1[1],null);await t.abDot(TB,V1[0],V1[1],95);await p.locator(TB).screenshot({path:t.OUT+'/right-vertex.png'});
  await t.abRay(TB,V1[0],V1[1],95);await chk(TB);await p.waitForTimeout(800);
  ok(/2 of 3/.test(await p.textContent(TB+' .ab-round')),'∠PQR 85° with the vertex on the right');
  await drawIt(TB,V1,30,125,30);ok(/3 of 3/.test(await p.textContent(TB+' .ab-round')),'∠STU 95° on the tilted ray');
  await drawIt(TB,V1,0,162,null);
  ok(await t.job('j2'),'job 2 done (85°, 95°, 162°)');
  await p.locator('#mk-worked').screenshot({path:t.OUT+'/study.png'});
  await t.nextStation();
  const t2=await t.playWin('proof',true);ok(t2&&/Leo/.test(t2),'window "proof" ends with the written job');
  const FX=M('fix');await t.center(FX);
  await t.abPro(FX,V[0],V[1],null);await t.abDot(FX,V[0],V[1],52);await t.abRay(FX,V[0],V[1],52);await chk(FX);
  ok(/Leo/.test(await t.msg(FX)),'Leo\'s 52° is answered');
  await t.abDot(FX,V[0],V[1],128);await t.abRay(FX,V[0],V[1],128);await chk(FX);ok(await t.job('j3'),'job 3 done (128°)');
  await p.locator(FX).screenshot({path:t.OUT+'/fix.png'});
  ok(await t.write('journal-fix','Leo counted on the other row and drew 52, the partner. 128 is wider than a square corner, so an estimate shows the mistake. Count from the 0 on the ray.')===2,'fix box: both chips light');
  // ══ Show What You Know ══
  await t.tab('assignment');
  for(const [id,v] of [['1a','116'],['1b','He used the other row, and 64 + 116 = 180.'],['2a','left']])await p.fill('#ans-'+id,v);
  const BN=M('bonus');await t.answer(BN,'171');await t.answer(BN,'90');
  ok(await p.$$eval(BN+' .u13-ask input',x=>x.every(e=>e.disabled)),'bonus: 171, then 90');
  const PV=M('prove');await drawIt(PV,[300,120],200,233,200);
  ok(/Drawn/.test(await p.textContent(PV+' .u13-todo')),'Prove It: 33° on the tilted ray');
  await p.locator(PV).screenshot({path:t.OUT+'/prove.png'});
  ok(await t.write('journal-prove','I put the center on the vertex B, turned the knob to lay the edge on the ray, started at the 0 on that ray, counted to 33, made a dot and drew. My estimate said less than 90, so the row was right.')===3,'prove box: all three chips light');
  const t3=await t.playWin('wrap',true);ok(t3&&/add up/.test(t3),'window "wrap" ends looking ahead');
  t.afterReload=async()=>{ok(await p.$eval('#ans-2a',e=>e.value==='left'),'reload: the Show What You Know boxes restore');
    ok(/All the angles are drawn/.test(await p.textContent('[data-mk-model="table"] .u13-todo')),'reload: Job 2 stays finished');};
});

// 4.17.01 play-through: the three workshop windows, the box turned by hand, sticky notes on faces, edges traced with a
// finger, dots on corners (hidden ones found by turning), the counts typed, boxes stretched by their handles a centimeter
// at a time (a size, a cube, two square faces), Leo's 24 corners, SWYK, bonus, Gather, reload.
// node tools/sparkle/lessons/17-01/play.js   (screenshots -> tools/sparkle/out/17-01/)
require('../../test/u13play.js').run('17-01','math-lesson-4-17-01-cuboids.html',async(t)=>{
  const {p,ok,M}=t;
  const next=()=>p.waitForTimeout(1100);
  const check=async(R,txt)=>{await t.center(R+' .bx-choices');await p.click(R+' .bx-choices button:text-is("'+txt+'")');await p.waitForTimeout(200);};
  // ══ Warm-Up ══
  const t1=await t.playWin('block',true);
  ok(t1&&/Wren/.test(t1)&&/puzzle box/.test(t1),'window "block" ends with the written job');
  ok(!!JSON.parse(await p.evaluate(()=>localStorage.getItem('g4-4-17-01-predict'))||'{}').id,'block window: the prediction is saved');
  ok(/Picture Albrecht/.test(await p.evaluate(()=>JSON.stringify(CW_DATA.windows.block.script))),'the workshop is pictured, not claimed');
  const TH=M('think');await t.center(TH);
  ok(!(await p.$(TH+' select'))&&!(await p.$(TH+' .bx-wrap ~ * input')),'no buttons or form operate the box: it is turned and tagged by hand');
  const v0=await t.bxApi(TH,'view');ok(v0.vis.filter(Boolean).length===3,'the box on the table shows 3 faces');
  await t.bxTagAll(TH,'faces',3);await check(TH,'✓ Check my tags');ok(/Turn the box over/.test(await t.msg(TH)),'three notes (Wren\'s count): turn the box over');
  const c0=await t.bxApi(TH,'cam');await t.bxTurn(TH,120,0);const c1=await t.bxApi(TH,'cam');ok(c1.yaw>c0.yaw+0.5,'dragging the table turns the box');
  await p.locator(TH).screenshot({path:t.OUT+'/turned.png'});
  await t.bxTagAll(TH,'faces');await check(TH,'✓ Check my tags');await t.answer(TH,'3');ok(/Turn the box to count the hidden ones/.test(await t.msg(TH)),'typing 3 gets a note');
  await t.answer(TH,'6');await next();
  ok(await t.job('j1'),'job 1 done (the puzzle box: 6 faces, Wren was wrong)');
  await p.waitForTimeout(900);ok(await p.$eval('.cw-same36',e=>!e.hidden),'the payoff appears after the Think');
  ok(await t.write('journal-notice','I notice I can only see 3 faces of the box. I wonder how many are hiding in back and under it.')===2,'notice box: both chips light');
  ok(await t.hints('#mk-think',3)===3,'Think hint ladder: 3 rungs');
  // ══ Lesson ══
  await t.tab('learn');
  const GD=M('guided');
  await t.bxTagAll(GD,'faces');await check(GD,'✓ Check my tags');await t.answer(GD,'6');await next();
  ok(/Part 2 of 3/.test(await p.textContent(GD+' .bx-round')),'faces: 6');
  {const V=await t.bxApi(GD,'view');const e=V.M.E.findIndex((e,i)=>V.M.F.some((f,k)=>V.vis[k]&&f.v.includes(e[0])&&f.v.includes(e[1])));const a=V.P[V.M.E[e][0]],b=V.P[V.M.E[e][1]];
   await t.bxDrag(GD,a[0]+(b[0]-a[0])*0.1,a[1]+(b[1]-a[1])*0.1,a[0]+(b[0]-a[0])*0.4,a[1]+(b[1]-a[1])*0.4);
   ok(Object.keys(await t.bxApi(GD,'tags')).length===0,'a finger run only part way along an edge doesn\'t tag it');}
  await t.bxTagAll(GD,'edges');await p.locator(GD).screenshot({path:t.OUT+'/edges.png'});
  ok(Object.keys(await t.bxApi(GD,'tags')).length===12,'every edge traced (the hidden ones by turning)');
  await check(GD,'✓ Check my tags');await t.answer(GD,'12');await next();
  await t.bxTagAll(GD,'vertices');await check(GD,'✓ Check my tags');await t.answer(GD,'8');await next();
  ok(/Every part is tagged/.test(await p.textContent(GD+' .u13-todo')),'vertices: 8');
  ok(/12 edges/.test(await p.textContent('#mk-key'))&&/same length/.test(await p.textContent('#mk-key')),'the Key: 6, 12, 8 and the cube');
  await t.nextStation();
  ok(!/\d/.test(await p.textContent('#mk-worked .activity-sub')),'Study It is worked, nothing to type');
  const TB=M('table');
  await check(TB,'✓ Check my box');ok(/Count the centimeter marks/.test(await t.msg(TB)),'checking before stretching gets a note');
  await t.bxStretch(TB,'L',6);await t.bxStretch(TB,'W',4);ok(JSON.stringify(await t.bxApi(TB,'dims'))==='{"L":6,"W":4,"H":2}','the handles stretch the box a centimeter at a time: 6 × 4 × 2');
  await p.locator(TB).screenshot({path:t.OUT+'/stretch.png'});
  await check(TB,'✓ Check my box');await t.answer(TB,'2');await next();
  ok(/Box 2 of 3/.test(await p.textContent(TB+' .bx-round')),'the train set box');
  await t.bxStretch(TB,'W',5);await t.bxStretch(TB,'H',5);await check(TB,'✓ Check my box');await t.answer(TB,'4');ok(/Count the centimeter marks along one edge/.test(await t.msg(TB)),'a wrong edge length gets a note');
  await t.answer(TB,'5');await next();
  await t.bxStretch(TB,'L',7);await t.bxStretch(TB,'W',2);await t.bxStretch(TB,'H',2);await check(TB,'✓ Check my box');await t.answer(TB,'2');await next();
  ok(await t.job('j2'),'job 2 done (train set 6 × 4 × 2, a 5 cm cube, the flute box)');
  await t.nextStation();
  const t2=await t.playWin('proof',true);ok(t2&&/Leo/.test(t2),'window "proof" ends with the written job');
  const FX=M('fix');await t.bxTagAll(FX,'vertices');await check(FX,'✓ Check my tags');
  await t.answer(FX,'24');ok(/✗/.test(await p.textContent(FX+' .u13-fb')),'Leo\'s 24 is not accepted');
  await t.answer(FX,'8');await next();
  ok(await t.job('j3'),'job 3 done (the shipping box: 8 vertices)');
  ok(await t.write('journal-fix','Leo counted each corner three times because 3 faces touch each corner. Counting one at a time gives 8.')===2,'fix box: both chips light');
  // ══ Show What You Know ══
  await t.tab('assignment');
  for(const [id,v] of [['1a','Yes, every edge is the same length.'],['1b','6'],['2a','6'],['2b','3']])await p.fill('#ans-'+id,v);
  const BN=M('bonus');await t.answer(BN,'3');await t.answer(BN,'3');
  ok(await p.$$eval(BN+' .u13-ask input',x=>x.every(e=>e.disabled)),'bonus: 3, then 3');
  const PV=M('prove');await check(PV,'✓ Check my box');ok(/Exactly two/.test(await t.msg(PV)),'the cube it starts as is not the puzzle box');
  await t.bxStretch(PV,'L',6);await check(PV,'✓ Check my box');await t.answer(PV,'12');await next();
  ok(/Made/.test(await p.textContent(PV+' .u13-todo')),'Prove It: 6 × 3 × 3, two square faces, 12 edges');
  ok(await t.write('journal-prove','My box has 6 faces, 12 edges and 8 vertices. It is not a cube because not all edges are the same length, but 2 faces are squares.')===3,'prove box: all three chips light');
  await p.evaluate(()=>gatherAnswers());const ga=await p.$eval('#gatheredOutput',e=>e.value);
  ok(/every edge/.test(ga)&&!/undefined/.test(ga),'Gather My Answers collects the answers');
  const t3=await t.playWin('wrap',true);ok(t3&&/nets/.test(t3),'window "wrap" ends looking ahead');
  t.afterReload=async()=>{ok(await p.$eval('#ans-2b',e=>e.value==='3'),'reload: the Show What You Know boxes restore');
    ok(/Every box is made/.test(await p.textContent('[data-mk-model="table"] .u13-todo')),'reload: Job 2 stays finished');};
});

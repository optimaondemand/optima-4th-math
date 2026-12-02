// 4.16.05 play-through: the three workshop windows, paper shapes folded by dragging a fold line across them, the folded
// paper judged (crease it / unfold it), wrong calls noted, the creases checked and counted, Wren's step flag (same size and
// shape is not a fold), Leo's "two lines" six-sided tile, SWYK, bonus, Gather, reload.
// node tools/sparkle/lessons/16-05/play.js   (screenshots -> tools/sparkle/out/16-05/)
require('../../test/u13play.js').run('16-05','math-lesson-4-16-05-lines-of-symmetry.html',async(t)=>{
  const {p,ok,M}=t;
  const next=()=>p.waitForTimeout(1100);
  const crease='They match: crease it',unfold='Paper sticks out: unfold it',check='✓ Check my creases';
  const shape=async R=>{await p.waitForTimeout(1000);return (await t.lbFoldLines(R)).lines.length;};
  // ══ Warm-Up ══
  const t1=await t.playWin('tile',true);
  ok(t1&&/Wren/.test(t1)&&/step flag/.test(t1),'window "tile" ends with the written job');
  ok(!!JSON.parse(await p.evaluate(()=>localStorage.getItem('g4-4-16-05-predict'))||'{}').id,'tile window: the prediction is saved');
  ok(/Picture Abu/.test(await p.evaluate(()=>JSON.stringify(CW_DATA.windows.tile.script))),'the meeting is pictured, not claimed');
  const TH=M('think');await t.center(TH);
  ok(!(await p.$(TH+' select'))&&!(await p.$(TH+' input')),'no dropdown, no form: the flag is folded by hand');
  ok((await t.lbFoldLines(TH)).lines.length===0,'the step flag has no line of symmetry (the board knows it, the page never says it)');
  ok((await p.$$eval(TH+' .lb-choices button',x=>x.length))===0,'no answer buttons before the paper is folded');
  await t.lbFold(TH,90,150,370,150);ok(/Folded/.test(await t.msg(TH)),'a fold across the flag: the paper folds');
  await t.lbFold(TH,230,30,230,270);ok(/The paper is folded/.test(await t.msg(TH)),'a second fold while folded gets a note');
  await t.lbPick(TH,crease);ok(/some paper sticks out/.test(await t.msg(TH)),'calling a fold that sticks out a match gets a note');
  await t.lbPick(TH,unfold);ok(/fold on the pencil line/.test(await t.msg(TH)),'unfolded: now the pencil line');
  await t.lbFold(TH,232,30,228,270);await p.locator(TH).screenshot({path:t.OUT+'/fold.png'});
  ok(/Folded/.test(await t.msg(TH)),'the pencil line, dragged roughly, settles and folds');
  await t.lbPick(TH,unfold);await next();
  ok(await t.job('j1'),'job 1 done (the step flag: paper sticks out, not a line of symmetry)');
  await p.waitForTimeout(900);ok(await p.$eval('.cw-same36',e=>!e.hidden),'the payoff appears after the Think');
  ok(await t.write('journal-notice','I notice the two pieces of the step flag are the same shape. I wonder if the fold makes them match.')===2,'notice box: both chips light');
  ok(await t.hints('#mk-think',3)===3,'Think hint ladder: 3 rungs');
  // ══ Lesson ══
  await t.tab('learn');
  const GD=M('guided');
  await t.lbPick(GD,check);ok(/Some fold makes the halves match/.test(await t.msg(GD)),'checking before any fold gets a note');
  await t.lbFold(GD,100,170,360,170,'crease');ok(/some paper sticks out/.test(await t.msg(GD)),'roof sign: the fold across doesn\'t match');
  await t.lbPick(GD,unfold);ok(/not a line of symmetry/.test(await t.msg(GD)),'unfolded');
  await t.lbFold(GD,230,15,230,285,'unfold');ok(/every edge and corner lands/.test(await t.msg(GD)),'calling a matching fold "sticks out" gets a note');
  await t.lbPick(GD,crease);ok(/Creased/.test(await t.msg(GD)),'the fold through the top corner: creased');
  await p.locator(GD).screenshot({path:t.OUT+'/crease.png'});
  await t.lbPick(GD,check);await t.answer(GD,'2');ok(/Count the dashed creases/.test(await t.msg(GD)),'a wrong count gets a note');
  await t.answer(GD,'1');await next();ok(/Shape 2 of 3/.test(await p.textContent(GD+' .lb-round')),'roof sign: 1 line');
  ok(await shape(GD)===1,'the kite has one line');await t.lbCreaseAll(GD);await t.answer(GD,'1');await next();
  ok(/Shape 3 of 3/.test(await p.textContent(GD+' .lb-round')),'the kite on a slant: 1 slanted line');
  await t.lbPick(GD,check);ok(/at least two different folds/.test(await t.msg(GD)),'no line of symmetry: try at least two folds first');
  await t.lbFold(GD,100,150,370,150,'unfold');await t.lbFold(GD,230,20,230,280,'unfold');
  await t.lbPick(GD,check);await t.answer(GD,'0');await next();
  ok(/Every shape is folded/.test(await p.textContent(GD+' .u13-todo')),'the pennant: 0 lines');
  ok(/slanted/.test(await p.textContent('#mk-key'))&&/same size and shape/.test(await p.textContent('#mk-key')),'the Key: slanted folds, same size and shape is not enough');
  await t.nextStation();
  ok(!/\d/.test(await p.textContent('#mk-worked .activity-sub')),'Study It is worked, nothing to type');
  const TB=M('table');
  ok(await shape(TB)===4,'the plaza tile has 4 lines');
  const L=(await t.lbFoldLines(TB)).lines;await t.lbFold(TB,L[0][0],L[0][1],L[0][2],L[0][3],'crease');await t.lbPick(TB,check);
  ok(/Another fold makes the halves match too/.test(await t.msg(TB)),'one crease of four: a note');
  for(const l of L.slice(1))await t.lbFold(TB,l[0],l[1],l[2],l[3],'crease');await t.lbPick(TB,check);await t.answer(TB,'4');await next();
  await t.lbFold(TB,170,20,170,280,'unfold');ok(await shape(TB)===1,'the corner lot has 1 line');await t.lbCreaseAll(TB);await t.answer(TB,'1');await next();
  await t.lbFold(TB,100,170,360,170,'unfold');await t.lbFold(TB,230,30,230,280,'unfold');await t.lbPick(TB,check);await t.answer(TB,'0');await next();
  ok(await t.job('j2'),'job 2 done (plaza tile 4, corner lot 1 on a slant, ramp 0)');
  await t.nextStation();
  const t2=await t.playWin('proof',true);ok(t2&&/Leo/.test(t2),'window "proof" ends with the written job');
  const FX=M('fix');ok(await shape(FX)===6,'the six-sided tile has 6 lines');
  await t.lbFold(FX,230,20,230,280,'crease');await t.lbFold(FX,90,150,370,150,'crease');await t.lbPick(FX,check);
  ok(/Another fold makes the halves match too/.test(await t.msg(FX)),'Leo\'s two folds are not all of them');
  await t.lbCreaseAll(FX);
  await t.answer(FX,'2');ok(/✗/.test(await p.textContent(FX+' .u13-fb')),'Leo\'s count (2) is not accepted');
  await t.answer(FX,'6');await p.locator(FX).screenshot({path:t.OUT+'/fix.png'});await next();
  ok(await t.job('j3'),'job 3 done (the six-sided tile: 6 lines)');
  ok(await t.write('journal-fix','Leo only folded up and down and across. He stopped too soon. The slanted folds corner to corner match too, so it has 6.')===2,'fix box: both chips light');
  // ══ Show What You Know ══
  await t.tab('assignment');
  for(const [id,v] of [['1a','1'],['2a','No, the fold has to make the halves match, and one piece might be turned around.']])await p.fill('#ans-'+id,v);
  const BN=M('bonus');await t.answer(BN,'8');await t.answer(BN,'0');
  ok(await p.$$eval(BN+' .u13-ask input',x=>x.every(e=>e.disabled)),'bonus: 8, then 0');
  const PV=M('prove');ok(await shape(PV)===2,'the long banner has 2 lines');
  await t.lbFold(PV,140,60,320,240,'crease');ok(/some paper sticks out/.test(await t.msg(PV)),'corner to corner on the banner doesn\'t match');
  await t.lbPick(PV,unfold);await t.lbCreaseAll(PV);await t.answer(PV,'2');await next();
  ok(/Folded/.test(await p.textContent(PV+' .u13-todo')),'Prove It: 2 lines, the corner-to-corner folds fail');
  ok(await t.write('journal-prove','I folded up and down and across and the halves match, so 2 lines. Corner to corner the paper sticks out because the corners didn\'t land.')===3,'prove box: all three chips light');
  await p.evaluate(()=>gatherAnswers());const ga=await p.$eval('#gatheredOutput',e=>e.value);
  ok(/turned around/.test(ga)&&!/undefined/.test(ga),'Gather My Answers collects the answers');
  const t3=await t.playWin('wrap',true);ok(t3&&/other half/.test(t3),'window "wrap" ends looking ahead');
  t.afterReload=async()=>{ok(await p.$eval('#ans-1a',e=>e.value==='1'),'reload: the Show What You Know boxes restore');
    ok(/Every shape is folded/.test(await p.textContent('[data-mk-model="table"] .u13-todo')),'reload: Job 2 stays finished');};
});

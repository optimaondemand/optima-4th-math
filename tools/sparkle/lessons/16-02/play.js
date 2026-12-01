// 4.16.02 play-through: the three workshop windows, the centimeter ruler dragged onto lines by hand with each gap typed,
// arrow marks dragged onto parallel sides, the verdict notes, SWYK, bonus, reload.
// node tools/sparkle/lessons/16-02/play.js   (screenshots -> tools/sparkle/out/16-02/)
require('../../test/u13play.js').run('16-02','math-lesson-4-16-02-parallel-lines.html',async(t)=>{
  const {p,ok,M}=t;
  const next=()=>p.waitForTimeout(1000);
  // ══ Warm-Up ══
  const t1=await t.playWin('strip',true);
  ok(t1&&/railway/.test(t1)&&/never meet/.test(t1),'window "strip" ends with the written job');
  ok(!!JSON.parse(await p.evaluate(()=>localStorage.getItem('g4-4-16-02-predict'))||'{}').id,'strip window: the prediction is saved');
  ok(/Picture Abu/.test(await p.evaluate(()=>JSON.stringify(CW_DATA.windows.strip.script))),'the meeting is pictured, not claimed');
  const TH=M('think');await t.center(TH);
  await t.lbPick(TH,'Parallel');ok(/two places/.test(await t.msg(TH)),'a verdict before measuring gets a note');
  await t.lbRuler(TH,200,30);ok(!(await p.$(TH+' .u13-asks input')),'the ruler dropped far from the dark line goes back to the tray');
  await t.lbRuler(TH,128,206);ok(/Read where/.test(await t.msg(TH)),'the ruler snaps square to the dark rail');
  await p.locator(TH).screenshot({path:t.OUT+'/ruler.png'});
  await p.fill(TH+' .u13-asks input','6');await p.click(TH+' .u13-asks button');ok(/Too far/.test(await t.msg(TH)),'a wrong reading gets a note');
  await p.fill(TH+' .u13-asks input','4');await p.click(TH+' .u13-asks button');ok(/another place/.test(await t.msg(TH)),'the first reading is typed: 4 cm');
  await t.lbRuler(TH,140,203,4);ok(/too close/.test(await t.msg(TH)),'two places too close together get a note');
  await t.lbPick(TH,'Parallel');ok(/two places/.test(await t.msg(TH)),'close readings don\'t unlock the verdict');
  await t.lbRuler(TH,332,164,4);ok(/4 cm and 4 cm/.test(await t.msg(TH)),'two readings far apart: 4 cm and 4 cm');
  await p.locator(TH).screenshot({path:t.OUT+'/two-readings.png'});
  await t.lbPick(TH,'Not parallel');ok(/Look at your two readings/.test(await t.msg(TH)),'the wrong verdict gets a note');
  await t.lbPick(TH,'Parallel');await next();
  ok(/Pair 2 of 2/.test(await p.textContent(TH+' .lb-round')),'idea 1 done; idea 2 next');
  await t.lbRuler(TH,110,220,4);await t.lbRuler(TH,350,220,7);await t.lbPick(TH,'Not parallel');await next();
  ok(await t.job('j1'),'job 1 done (idea 1 yes, idea 2 no)');
  await p.waitForTimeout(900);ok(await p.$eval('.cw-same36',e=>!e.hidden),'the payoff appears after the Think');
  ok(await t.write('journal-notice','I notice both pairs of rails look side by side. I wonder which gap stays the same so they never meet.')===2,'notice box: both chips light');
  ok(await t.hints('#mk-think',3)===3,'Think hint ladder: 3 rungs');
  // ══ Lesson ══
  await t.tab('learn');
  const GD=M('guided');
  await t.lbRuler(GD,134,108,5);await t.lbRuler(GD,326,162,5);await t.lbPick(GD,'Parallel');await next();
  await t.lbRuler(GD,100,210,5);await t.lbRuler(GD,360,210,4);await t.lbPick(GD,'Parallel');ok(/not the same/.test(await t.msg(GD)),'pair 2: 5 cm and 4 cm is not parallel');
  await t.lbPick(GD,'Not parallel');await next();
  await t.lbRuler(GD,120,84,12);await t.lbRuler(GD,120,216,12);await p.locator(GD).screenshot({path:t.OUT+'/square-to-one.png'});
  await t.lbPick(GD,'Parallel');await next();
  ok(/Every pair is checked/.test(await p.textContent(GD+' .u13-todo')),'Your Turn: three pairs (one square to a third street) '+(await t.msg(GD)));
  ok(/∥/.test(await p.textContent('#mk-key')),'rules card: the ∥ symbol');
  await t.nextStation();
  const TB=M('table');
  await t.lbArrow(TB,305,106.7);await t.lbArrow(TB,155,193.3);await p.click(TB+' .lb-choices button');
  ok(/4 sides with a parallel partner/.test(await t.msg(TB)),'missing arrows get a note');
  for(const c of [[230,63.4],[155,106.7],[230,236.6],[305,193.3]])await t.lbArrow(TB,c[0],c[1]);
  ok(await p.$$eval(TB+' [data-grab="arrow"]',x=>x.length)===6,'six arrows sit on the hexagon (the tray stays one arrow)');
  await p.locator(TB).screenshot({path:t.OUT+'/arrows.png'});
  await p.click(TB+' .lb-choices button');await t.answer(TB,'6');ok(/Count pairs/.test(await t.msg(TB)),'6 (sides, not pairs) gets its note');
  await t.answer(TB,'3');await next();
  await t.lbArrow(TB,320,200);await t.lbArrow(TB,140,200);await t.lbArrow(TB,230,250);await p.click(TB+' .lb-choices button');
  ok(/no parallel partner/.test(await t.msg(TB)),'an arrow on the floor gets a note');
  {const h=await (await p.$(TB+' [data-grab="arrow"][data-i="0"] circle')).boundingBox();const b=await t.lbPt(TB,40,40);
   await p.mouse.move(h.x+h.width/2,h.y+h.height/2);await p.mouse.down();await p.mouse.move(h.x+h.width/2+4,h.y+h.height/2+4,{steps:2});await p.mouse.move(b[0],b[1],{steps:10});await p.mouse.up();await p.waitForTimeout(120);}
  ok(await p.$$eval(TB+' [data-grab="arrow"]',x=>x.length)===2,'an arrow dragged off the shape comes off');
  await p.click(TB+' .lb-choices button');await t.answer(TB,'1');await next();
  await p.click(TB+' .lb-choices button');await t.answer(TB,'0');await next();
  ok(await t.job('j2'),'job 2 done (3, 1, 0)');
  await t.nextStation();
  const t2=await t.playWin('proof',true);ok(t2&&/Leo/.test(t2),'window "proof" ends with the written job');
  const FX=M('fix');await t.lbRuler(FX,100,230,6);await t.lbRuler(FX,360,230,4);
  await t.lbPick(FX,'Parallel');ok(/really the same/.test(await t.msg(FX)),'Leo\'s answer gets a note');
  await t.lbPick(FX,'Not parallel');await next();ok(await t.job('j3'),'job 3 done (6 cm, 4 cm: not parallel)');
  await p.locator(FX).screenshot({path:t.OUT+'/fix.png'});
  ok(await t.write('journal-fix','Leo said they don\'t cross on the map, but I measured the gap: 6 cm then 4 cm. It shrinks, so they meet past the map. Not parallel.')===2,'fix box: both chips light');
  // ══ Show What You Know ══
  await t.tab('assignment');
  for(const [id,v] of [['1a','35'],['2a','Yes, both are perpendicular to Main Street, so they are parallel.']])await p.fill('#ans-'+id,v);
  const BN=M('bonus');await t.answer(BN,'0');await t.answer(BN,'2');
  ok(await p.$$eval(BN+' .u13-ask input',x=>x.every(e=>e.disabled)),'bonus: 0, then 2');
  const PV=M('prove');await t.lbRuler(PV,148,204,6);await t.lbRuler(PV,322,96,6);await t.lbPick(PV,'Parallel');await next();
  ok(/Checked/.test(await p.textContent(PV+' .u13-todo')),'Prove It: parallel on a slant');
  ok(await t.write('journal-prove','I put the ruler on the street at two places far apart. Both gaps were 6 cm, the same gap, so the streets are parallel and never meet.')===3,'prove box: all three chips light');
  const t3=await t.playWin('wrap',true);ok(t3&&/draw/.test(t3),'window "wrap" ends looking ahead');
  t.afterReload=async()=>{ok(await p.$eval('#ans-1a',e=>e.value==='35'),'reload: the Show What You Know boxes restore');
    ok(/Every parallel side is marked/.test(await p.textContent('[data-mk-model="table"] .u13-todo')),'reload: Job 2 stays finished');};
});

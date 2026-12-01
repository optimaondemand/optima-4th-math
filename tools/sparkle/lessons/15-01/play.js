// 4.15.01 play-through: the three hill windows, the angle board moved by hand (stack the rails, turn four angles, lay
// the paper corner, Kai's label), the naming job, mistakes answered with their own notes, SWYK boxes, bonus, reload.
// node tools/sparkle/lessons/15-01/play.js   (screenshots -> tools/sparkle/out/15-01/)
require('../../test/u13play.js').run('15-01','math-lesson-4-15-01-size-of-angles.html',async(t)=>{
  const {p,ok,M}=t;
  // ══ Warm-Up ══
  const t1=await t.playWin('sky',true);
  ok(t1&&/K/.test(t1)&&/opens wider/.test(t1),'window "sky" ends with the written job');
  ok(!!JSON.parse(await p.evaluate(()=>localStorage.getItem('g4-4-15-01-predict'))||'{}').id,'sky window: the prediction is saved');
  ok(/Picture al-Biruni/.test(await p.evaluate(()=>JSON.stringify(CW_DATA.windows.sky.script))),'the visit is pictured, not claimed');
  const TH=M('think');await t.center(TH);
  ok((await p.$$(TH+' .ab-choices button')).length===0,'Think: no choice until the angles are stacked');
  await t.abDrag(TH,'stack',200,120);
  ok((await p.$$(TH+' .ab-choices button')).length===0,'dropped away from the vertex: still not stacked');
  await t.abStack(TH);
  ok(/Stacked/.test(await t.msg(TH)),'stacked on the vertex: '+(await t.msg(TH)).slice(0,40));
  await t.abPick(TH,'Angle K opens wider');ok(/near the vertex/.test(await t.msg(TH)),'K (Wren\'s answer) gets a note');
  await t.abPick(TH,'Angle M opens wider');ok(await t.job('j1'),'job 1 done (M opens wider)');
  await p.waitForTimeout(900);ok(await p.$eval('.cw-same36',e=>!e.hidden),'the payoff appears after the Think');
  ok(/Before you stacked/.test(await p.textContent('.cw-same36')),'al-Biruni comes back to the prediction');
  await p.locator(TH).screenshot({path:t.OUT+'/think.png'});
  ok(await t.write('journal-notice','I notice K has long rays and M has short rays but M opens wider. I wonder why long rays look bigger.')===2,'notice box: both chips light');
  ok(await t.hints('#mk-think',3)===3,'Think hint ladder: 3 rungs');
  // ══ Lesson ══
  await t.tab('learn');
  ok(JSON.stringify(await p.$$eval('.cw-station',x=>x.map(e=>!e.hidden)))==='[true,false,false]','Lesson: only station 1 shows at first');
  const GD=M('guided');await t.center(GD);
  await t.abTurn(GD,40);await t.abPick(GD,'✓ This is my angle');
  ok(/paper corner onto the vertex/.test(await t.msg(GD)),'the corner must be laid on first');
  await t.abCorner(GD);ok(/sits on the vertex/.test(await t.msg(GD)),'the paper corner snaps onto the vertex');
  await t.abTurn(GD,120);await t.abPick(GD,'✓ This is my angle');ok(/obtuse/.test(await t.msg(GD)),'an obtuse angle for "acute" gets a note');
  await t.abTurn(GD,40);await t.abPick(GD,'✓ This is my angle');ok(/Yes: an acute/.test(await t.msg(GD)),'acute made');
  await p.waitForTimeout(800);
  await t.abCorner(GD);await t.abTurn(GD,90);await t.abPick(GD,'✓ This is my angle');ok(/right angle/.test(await t.msg(GD)),'right made: '+(await t.msg(GD)).slice(0,30));
  await p.waitForTimeout(800);
  await t.abCorner(GD);await t.abTurn(GD,135);await t.abPick(GD,'✓ This is my angle');ok(/obtuse/.test(await t.msg(GD)),'obtuse made');
  await p.waitForTimeout(800);
  await t.abTurn(GD,180);await t.abPick(GD,'✓ This is my angle');
  await p.waitForTimeout(800);
  ok(/All the angles are made/.test(await p.textContent(GD+' .u13-todo')),'Your Turn: all four kinds made');
  await p.locator(GD).screenshot({path:t.OUT+'/guided.png'});
  ok(/Long rays or short rays/.test(await p.textContent('#mk-key')),'rules card: the size is the turn');
  ok(!/\d+°/.test(await p.evaluate(()=>document.body.innerText)),'no degree numbers anywhere on the page');
  await t.nextStation();
  const TB=M('table');await t.center(TB);
  const cards=await p.$$(TB+' .ab-name');ok(cards.length===6,'Job 2: six angles to name');
  await (await cards[2].$('button:text-is("acute")')).click();ok(/rays are short/.test(await t.msg(TB)),'the short-rayed bowl wall called acute gets its own note');
  const ans=['acute','right','obtuse','straight','acute','obtuse'];
  for(let i=0;i<6;i++)await (await cards[i].$('button:text-is("'+ans[i]+'")')).click();
  ok(await t.job('j2'),'job 2 done (six names)');
  await p.locator('#mk-worked').screenshot({path:t.OUT+'/study.png'});
  await t.nextStation();
  const t2=await t.playWin('proof',true);ok(t2&&/Kai/.test(t2),'window "proof" ends with the written job');
  const FX=M('fix');await t.center(FX);
  ok((await p.$$(FX+' [data-grab="ray"]')).length===0,'Kai\'s angle is fixed: no ray to turn');
  await t.abPick(FX,'obtuse');ok(/paper corner onto the vertex/.test(await t.msg(FX)),'naming waits for the paper corner');
  await t.abCorner(FX);await t.abPick(FX,'acute');ok(/Kai\'s label/.test(await t.msg(FX)),'Kai\'s "acute" is answered');
  await t.abPick(FX,'obtuse');ok(await t.job('j3'),'job 3 done (obtuse)');
  await p.locator(FX).screenshot({path:t.OUT+'/fix.png'});
  ok(await t.write('journal-fix','Kai looked at how tiny his drawing was, so he said acute. The opening is wider than the paper corner, so it is obtuse.')===2,'fix box: both chips light');
  // ══ Show What You Know ══
  await t.tab('assignment');
  for(const [id,v] of [['1a','obtuse'],['1b','It is bigger than a square corner but not a straight line.'],['2a','4']])await p.fill('#ans-'+id,v);
  const BN=M('bonus');await t.answer(BN,'right');ok(/smaller/.test(await t.msg(BN)),'bonus: "right" gets its note');
  await t.answer(BN,'acute');await t.answer(BN,'4');
  ok(await p.$$eval(BN+' .u13-ask input',x=>x.every(e=>e.disabled)),'bonus: acute, then 4');
  const PV=M('prove');await t.abStack(PV);await t.abPick(PV,'Angle N opens wider');ok(/near the vertex/.test(await t.msg(PV)),'Leo\'s answer gets a note');
  await t.abPick(PV,'They open the same');ok(/Leo is not right/.test(await t.msg(PV)),'Prove It: they open the same');
  ok(await t.write('journal-prove','I stacked T on N, vertex on vertex. The top rays lined up exactly, so they are the same. The turn makes an angle bigger, not the length of the rays.')===3,'prove box: all three chips light');
  const t3=await t.playWin('wrap',true);ok(t3&&/degrees/.test(t3),'window "wrap" ends looking ahead');
  t.afterReload=async()=>{ok(await p.$eval('#ans-2a',e=>e.value==='4'),'reload: the Show What You Know boxes restore');
    ok(/All the angles are made/.test(await p.textContent('[data-mk-model="guided"] .u13-todo')),'reload: Your Turn stays finished');
    ok(await p.$$eval('[data-mk-model="table"] .ab-name button',x=>x.every(e=>e.disabled)),'reload: the naming job restores');};
});

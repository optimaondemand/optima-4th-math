// 4.17.02 play-through: the three workshop windows, the shipping box cut open with the scissors edge by edge (a cut that
// would cut a face off is refused), its faces laid flat, the cuts counted; nets folded face by face on their hinges, the
// stickers on opposite faces, an overlap that shows red, the answer buttons, Leo's six squares, SWYK, bonus, the gift
// cube cut open the student's own way and folded back up, Gather, reload.
// node tools/sparkle/lessons/17-02/play.js   (screenshots -> tools/sparkle/out/17-02/)
require('../../test/u13play.js').run('17-02','math-lesson-4-17-02-nets-of-cuboids.html',async(t)=>{
  const {p,ok,M}=t;
  const next=()=>p.waitForTimeout(1100);
  // ══ Warm-Up ══
  const t1=await t.playWin('scissors',true);
  ok(t1&&/Wren/.test(t1)&&/12 edges/.test(t1),'window "scissors" ends with the written job');
  ok(!!JSON.parse(await p.evaluate(()=>localStorage.getItem('g4-4-17-02-predict'))||'{}').id,'scissors window: the prediction is saved');
  ok(/Picture Albrecht/.test(await p.evaluate(()=>JSON.stringify(CW_DATA.windows.scissors.script))),'the workshop is pictured, not claimed');
  const TH=M('think');await t.center(TH);
  ok(!(await p.$(TH+' select'))&&!(await p.$(TH+' .bx-wrap ~ * input'))&&!(await p.$(TH+' .bx-choices button')),'no buttons or form operate the box: it is cut and opened by hand');
  await t.bxCut(TH,[['top','front'],['top','left'],['top','right'],['top','back']]);
  ok((await t.bxApi(TH,'cuts')).length===3,'three cuts around the lid');
  ok(/cut a face right off/.test(await t.msg(TH)),'the fourth cut around the lid would cut it off: refused');
  await p.locator(TH).screenshot({path:t.OUT+'/cuts.png'});
  await t.bxCut(TH,[['bottom','left'],['bottom','right'],['front','right'],['back','left']]);
  await p.waitForTimeout(600);
  ok((await t.bxApi(TH,'net')).phase==='open','after 7 cuts the box comes open in one piece');
  ok(/one piece/.test(await t.msg(TH)),'it says so');
  const flat=await t.bxFoldAll(TH,0);ok(flat.ang.every(a=>a===0),'every face dragged down flat');
  await p.locator(TH).screenshot({path:t.OUT+'/flat.png'});
  await t.answer(TH,'12');ok(/✗/.test(await p.textContent(TH+' .u13-fb')),'Wren\'s 12 is not accepted');
  await t.answer(TH,'7');await next();
  ok(await t.job('j1'),'job 1 done (the shipping box: 7 cuts, Wren was wrong)');
  await p.waitForTimeout(900);ok(await p.$eval('.cw-same36',e=>!e.hidden),'the payoff appears after the Think');
  ok(await t.write('journal-notice','I notice the box has 12 edges and it is closed. I wonder if I need to cut all of them.')===2,'notice box: both chips light');
  ok(await t.hints('#mk-think',3)===3,'Think hint ladder: 3 rungs');
  // ══ Lesson ══
  await t.tab('learn');
  const GD=M('guided');
  let N=await t.bxFoldAll(GD,90);ok(N.ov.length===0&&N.ang.filter(a=>a>1.5).length===5,'the dice box net folds closed, face by face');
  await p.locator(GD).screenshot({path:t.OUT+'/folded.png'});
  await t.answer(GD,'6');ok(/✗/.test(await p.textContent(GD+' .u13-fb')),'6 folded faces is not accepted (one stays on the table)');
  await t.answer(GD,'5');await next();
  ok(/Net 2 of 2/.test(await p.textContent(GD+' .bx-round')),'round 2: the stickers');
  await t.bxFoldAll(GD,90);ok(/blue sticker/.test(await t.msg(GD)),'folding before placing the blue sticker gets a note');
  await t.bxFoldAll(GD,0);
  await t.bxSticker(GD,2);await t.bxFoldAll(GD,90);ok(/meet at an edge/.test(await t.msg(GD)),'a sticker on a touching face: they meet at an edge');
  await t.bxFoldAll(GD,0);await t.bxSticker(GD,4);N=await t.bxFoldAll(GD,90);
  ok(N.stick.blue===4&&/opposite faces/.test(await t.msg(GD)),'the blue sticker on the face across: opposite faces');
  await p.locator(GD).screenshot({path:t.OUT+'/stickers.png'});
  await t.answer(GD,'3');await next();
  ok(/Every net is done/.test(await p.textContent(GD+' .u13-todo')),'Your Turn done');
  ok(/hinge/.test(await p.textContent('#mk-key'))&&/never touch/.test(await p.textContent('#mk-key')),'the Key: hinges, overlap, opposite faces');
  await t.nextStation();
  ok(!/\d/.test(await p.textContent('#mk-worked .activity-sub')),'Study It is worked, nothing to type');
  const TB=M('table');
  N=await t.bxFoldAll(TB,90);ok(N.ov.length===0,'net 1 closes');
  await t.bxChoose(TB,'❌ Faces overlap: not a cube net');ok(/own spot/.test(await t.msg(TB)),'the wrong verdict gets a note');
  await t.bxChoose(TB,'✅ It closes: a cube');await next();
  ok(/Net 2 of 3/.test(await p.textContent(TB+' .bx-round')),'net 2');
  N=await t.bxFoldAll(TB,90);ok(N.ov.length===2,'net 2: two faces land in the same spot and show red');
  ok(/overlap!/.test(await p.textContent(TB+' .bx-svg')),'the overlap is labeled on the board');
  await p.locator(TB).screenshot({path:t.OUT+'/overlap.png'});
  await t.bxChoose(TB,'✅ It closes: a cube');ok(/red/.test(await t.msg(TB)),'calling it closed gets a note');
  await t.bxChoose(TB,'❌ Faces overlap: not a cube net');await t.answer(TB,'2');await next();
  ok(/Net 3 of 3/.test(await p.textContent(TB+' .bx-round')),'net 3: the book box');
  N=await t.bxFoldAll(TB,90);ok(N.ov.length===0,'the book box net folds closed');
  await p.locator(TB).screenshot({path:t.OUT+'/bookbox.png'});
  await t.answer(TB,'4');ok(/✗/.test(await p.textContent(TB+' .u13-fb')),'a wrong count gets a ✗');await t.answer(TB,'2');await next();
  ok(await t.job('j2'),'job 2 done (a cube net, the U that overlaps, the book box)');
  await t.nextStation();
  const t2=await t.playWin('sixsq',true);ok(t2&&/Leo/.test(t2),'window "sixsq" ends with the written job');
  const FX=M('fix');N=await t.bxFoldAll(FX,90);ok(N.ov.length===2,'Leo\'s six squares: two land in the same spot');
  await t.bxChoose(FX,'❌ Faces overlap: not a cube net');
  await t.answer(FX,'0');ok(/✗/.test(await p.textContent(FX+' .u13-fb')),'"no side open" is not accepted');
  await t.answer(FX,'1');await next();
  ok(await t.job('j3'),'job 3 done (Leo\'s squares leave 1 side open)');
  ok(await t.write('journal-fix','Leo thought six squares were enough, but two squares land in the same spot. Move one square so every face has its own spot.')===2,'fix box: both chips light');
  // ══ Show What You Know ══
  await t.tab('assignment');
  for(const [id,v] of [['1a','6'],['1b','5'],['2a','2'],['2b','2']])await p.fill('#ans-'+id,v);
  const BN=M('bonus');await t.answer(BN,'4');await t.answer(BN,'1');
  ok(await p.$$eval(BN+' .u13-ask input',x=>x.every(e=>e.disabled)),'bonus: 4, then 1');
  const PV=M('prove');
  await t.bxCut(PV,[['top','front'],['top','left'],['top','right'],['front','left'],['front','right'],['back','left'],['back','right']]);await p.waitForTimeout(600);
  ok((await t.bxApi(PV,'net')).phase==='open','the gift cube comes open, cut the student\'s own way');
  await t.bxFoldAll(PV,0);ok(/fold it back up/.test(await t.msg(PV)),'laid flat, then: fold it back up');
  N=await t.bxFoldAll(PV,90);ok(N.ov.length===0&&/closed box/.test(await t.msg(PV)),'folded back into a closed cube');
  await t.answer(PV,'6');await next();
  ok(/Done/.test(await p.textContent(PV+' .u13-todo')),'Prove It: the gift cube, 6 squares');
  ok(await t.write('journal-prove','My net has 6 faces. I cut 7 edges and the hinges held it in one piece. When I folded it back, every face found its own spot.')===3,'prove box: all three chips light');
  await p.evaluate(()=>gatherAnswers());const ga=await p.$eval('#gatheredOutput',e=>e.value);
  ok(/own spot/.test(ga)&&!/undefined/.test(ga),'Gather My Answers collects the answers');
  const t3=await t.playWin('book',true);ok(t3&&/last lesson/.test(t3),'window "book" ends looking ahead');
  t.afterReload=async()=>{ok(await p.$eval('#ans-2b',e=>e.value==='2'),'reload: the Show What You Know boxes restore');
    ok(/Every net is done/.test(await p.textContent('[data-mk-model="table"] .u13-todo')),'reload: Job 2 stays finished');};
});

// 4.16.03 play-through: the four workshop windows, segments drawn on dot paper by dragging the pencil dot to dot with
// every step pair typed (never shown), the set square slid along a ruler by hand, Leo's swap without a flip, SWYK, bonus,
// Gather My Answers, reload.
// node tools/sparkle/lessons/16-03/play.js   (screenshots -> tools/sparkle/out/16-03/)
require('../../test/u13play.js').run('16-03','math-lesson-4-16-03-drawing-perpendicular-parallel.html',async(t)=>{
  const {p,ok,M}=t;
  const next=()=>p.waitForTimeout(1100);
  // the slide board's geometry (the same sums as the kit): unit vectors along a line and square to it, toward P
  const G=(L,P)=>{let th=Math.atan2(-(L[3]-L[1]),L[2]-L[0]);let un=[Math.cos(th+Math.PI/2),-Math.sin(th+Math.PI/2)];
    let s=(P[0]-L[0])*un[0]+(P[1]-L[1])*un[1];if(s<0){th+=Math.PI;un=[-un[0],-un[1]];s=-s;}
    const ul=[Math.cos(th),-Math.sin(th)],tt=(P[0]-L[0])*ul[0]+(P[1]-L[1])*ul[1];return {ul,un,s,foot:[L[0]+tt*ul[0],L[1]+tt*ul[1]]};};
  // ══ Warm-Up ══
  const t1=await t.playWin('grid',true);
  ok(t1&&/parallel/.test(t1)&&/perpendicular/.test(t1),'window "grid" ends with the written job');
  ok(!!JSON.parse(await p.evaluate(()=>localStorage.getItem('g4-4-16-03-predict'))||'{}').id,'grid window: the prediction is saved');
  ok(/Picture Abu/.test(await p.evaluate(()=>JSON.stringify(CW_DATA.windows.grid.script))),'the meeting is pictured, not claimed');
  const TH=M('think');await t.center(TH);
  ok(!/over \d/.test(await p.textContent(TH)),'the board never shows the steps');
  await t.lbDraw(TH,7,5,12,3);ok(await p.$(TH+' [data-steps="me"]'),'a segment drawn dot to dot asks for the steps');
  await t.lbSteps(TH,'five then two','5 up 2');ok(/the way you would on paper/.test(await t.msg(TH)),'steps that can\'t be read get a note');
  await t.lbSteps(TH,'over 5, up 2','5 up 2',true);ok(/own line/.test(await t.msg(TH)),'the steps are written on one line, as on paper (Enter checks): a segment on Elm Street\'s own line gets a note');
  ok(!(await p.$(TH+' select')),'no dropdowns: the steps are written');
  await t.lbDraw(TH,8,8,13,6);await t.lbSteps(TH,[2,'up',5],[5,'up',2]);ok(/over comes first/.test(await t.msg(TH)),'over and up typed the wrong way round get a note');
  await t.lbSteps(TH,[5,'up',2],[5,'up',3]);ok(/don't match/.test(await t.msg(TH)),'steps that don\'t match the drawing get a note');
  await p.locator(TH).screenshot({path:t.OUT+'/dots.png'});
  await t.lbSteps(TH,[5,'up',2],[5,'up',2]);await next();
  ok(/Drawing 2 of 2/.test(await p.textContent(TH+' .lb-round')),'Oak Street done (the same steps): Ash Street next');
  await t.lbDraw(TH,9,7,11,2);await t.lbSteps(TH,[5,'up',2],[2,'up',5]);ok(/didn't flip/.test(await t.msg(TH)),'swapped but not flipped gets its note');
  await t.lbDraw(TH,8,8,13,6);await t.lbSteps(TH,[5,'up',2],[5,'up',2]);ok(/same steps, so your segment is parallel/.test(await t.msg(TH)),'the same steps for perpendicular get a note');
  await t.lbDraw(TH,9,2,11,7);await t.lbSteps(TH,[5,'up',2],[2,'down',5]);await next();
  ok(await t.job('j1'),'job 1 done (over 5, up 2: parallel, then over 2, down 5: perpendicular)');
  await p.waitForTimeout(900);ok(await p.$eval('.cw-same36',e=>!e.hidden),'the payoff appears after the Think');
  ok(await t.write('journal-notice','I notice Elm Street goes over and up on the dots. I wonder how to draw a street that is parallel to it.')===2,'notice box: both chips light');
  ok(await t.hints('#mk-think',3)===3,'Think hint ladder: 3 rungs');
  // ══ Lesson ══
  await t.tab('learn');
  const GD=M('guided');
  await t.lbDraw(GD,3,9,9,8);await t.lbSteps(GD,[6,'up',1],[6,'up',1]);await next();
  await t.lbDraw(GD,5,5,8,9);ok(/Start your segment at E/.test(await t.msg(GD)),'a segment that must start at E, started elsewhere, gets a note');
  await t.lbDraw(GD,4,6,1,2);await t.lbSteps(GD,[4,'up',3],[3,'down',4]);await next();
  ok(/Drawing 3 of 3/.test(await p.textContent(GD+' .lb-round')),'street 2 done: perpendicular from E, drawn right to left');
  await t.lbDraw(GD,9,7,9,1);await t.lbSteps(GD,[6,'up',0],[0,'up',6]);await next();
  ok(/Every segment is drawn/.test(await p.textContent(GD+' .u13-todo')),'Your Turn: three streets (the last flat and straight up) '+(await t.msg(GD)));
  ok(/⊥/.test(await p.textContent('#mk-key'))&&/∥/.test(await p.textContent('#mk-key')),'rules card: the ⊥ and ∥ symbols');
  await t.nextStation();
  ok(!/\d/.test(await p.textContent('#mk-worked .activity-sub')),'Study It is worked, nothing to type');
  const t2=await t.playWin('slide',true);ok(t2&&/set square/.test(t2),'window "slide" ends with the written job');
  const TB=M('table');
  { const L=[30,250,300,215],P=[180,140],g=G(L,P);
    await t.lbPen(TB,100,100,200,100);ok(/First slide/.test(await t.msg(TB)),'the pencil before the tools gets a note');
    await t.lbSquare(TB,g.foot[0],g.foot[1]);ok(/ruler along the dark line first/.test(await t.msg(TB)),'the set square before the ruler goes back with a note');
    await t.lbRuler(TB,g.foot[0]-60*g.ul[0],g.foot[1]-60*g.ul[1]);ok(/ruler lies along the dark line/.test(await t.msg(TB)),'the ruler snaps along the dark line');
    await t.lbSquare(TB,g.foot[0]+55*g.ul[0],g.foot[1]+55*g.ul[1]);ok(/Slide it along the ruler/.test(await t.msg(TB)),'the set square sits on the ruler, its edge not yet through P');
    await t.lbSquare(TB,g.foot[0]+30*g.ul[0],g.foot[1]+30*g.ul[1]);ok(/Keep sliding/.test(await t.msg(TB)),'not far enough: keep sliding');
    await p.locator(TB).screenshot({path:t.OUT+'/slide.png'});
    await t.lbSquare(TB,g.foot[0]+2*g.ul[0],g.foot[1]+2*g.ul[1]);ok(/passes right through P/.test(await t.msg(TB)),'slid along the ruler until the upright edge passes through P');
    await t.lbPen(TB,g.foot[0]+8*g.un[0],g.foot[1]+8*g.un[1],g.foot[0]+30*g.un[0],g.foot[1]+30*g.un[1]);ok(/along the set square's edge/.test(await t.msg(TB)),'a short scribble isn\'t a line');
    await t.lbPen(TB,g.foot[0]+5*g.un[0],g.foot[1]+5*g.un[1],g.foot[0]+115*g.un[0],g.foot[1]+115*g.un[1]);
    ok(/perpendicular/.test(await t.msg(TB)),'path 1 drawn along the edge: perpendicular through P');
    await p.locator(TB).screenshot({path:t.OUT+'/slide-perp.png'});await next(); }
  { const L=[40,285,290,250],P=[150,185],g=G(L,P);
    await t.lbRuler(TB,g.foot[0],g.foot[1]);ok(/set square on the dark line/.test(await t.msg(TB)),'parallel: the ruler first goes back with a note');
    await t.lbSquare(TB,g.foot[0]-70*g.ul[0],g.foot[1]-70*g.ul[1]);ok(/One edge of the set square lies along/.test(await t.msg(TB)),'the set square snaps onto the dark line');
    const c0=await t.lbAt(TB,'sq');
    await t.lbRuler(TB,c0[0]-10*g.un[0],c0[1]-10*g.un[1]);ok(/slide the set square up/.test(await t.msg(TB)),'the ruler snaps against the set square\'s other edge');
    await t.lbSquare(TB,c0[0]+g.s*g.un[0],c0[1]+g.s*g.un[1]);ok(/passes right through P/.test(await t.msg(TB)),'slid up the ruler until the bottom edge passes through P');
    const c=await t.lbAt(TB,'sq');await t.lbPen(TB,c[0]+5*g.ul[0],c[1]+5*g.ul[1],c[0]+115*g.ul[0],c[1]+115*g.ul[1]);
    ok(/parallel/.test(await t.msg(TB)),'path 2 drawn: parallel through P');
    await p.locator(TB).screenshot({path:t.OUT+'/slide-para.png'});await next(); }
  ok(await t.job('j2'),'job 2 done (the set square slid along a ruler, both ways)');
  await t.nextStation();
  const t3=await t.playWin('proof',true);ok(t3&&/Leo/.test(t3),'window "proof" ends with the written job');
  const FX=M('fix');
  await t.lbDraw(FX,6,3,11,2);await t.lbSteps(FX,[1,'up',5],[5,'up',1]);ok(/didn't flip/.test(await t.msg(FX)),'Leo\'s road (swapped, not flipped) gets the note');
  await t.lbDraw(FX,6,3,11,4);await t.lbSteps(FX,[1,'up',5],[5,'down',1]);
  ok((await p.$$eval(FX+' .lb-svg path[stroke="#9e4552"]',x=>x.length))===1,'a square mark appears at B');await p.locator(FX).screenshot({path:t.OUT+'/fix.png'});await next();
  ok(await t.job('j3'),'job 3 done (swap and flip: over 5, down 1 from B)');
  ok(await t.write('journal-fix','Leo swapped the numbers but he didn\'t flip a direction, so it is not square. I flipped the up to down: over 5, down 1. Perpendicular.')===2,'fix box: both chips light');
  // ══ Show What You Know ══
  await t.tab('assignment');
  for(const [id,v] of [['1a','4'],['2a','8']])await p.fill('#ans-'+id,v);
  const BN=M('bonus');await t.answer(BN,'0');await t.answer(BN,'1');
  ok(await p.$$eval(BN+' .u13-ask input',x=>x.every(e=>e.disabled)),'bonus: 0, then 1');
  const PV=M('prove');
  await t.lbDraw(PV,7,3,12,9);await t.lbSteps(PV,[6,'up',5],[5,'down',6]);await next();
  await t.lbDraw(PV,3,9,9,4);await t.lbSteps(PV,[6,'up',5],[6,'up',5]);await next();
  ok(/Every segment is drawn/.test(await p.textContent(PV+' .u13-todo')),'Prove It: perpendicular at B, then parallel');
  ok(await t.write('journal-prove','AB goes over 6, up 5. For the perpendicular side I did swap and flip: over 5, down 6. For the parallel side I used the same steps, over 6, up 5.')===3,'prove box: all three chips light');
  await p.evaluate(()=>gatherAnswers());const ga=await p.$eval('#gatheredOutput',e=>e.value);
  ok(/Over 5, down 4/.test(ga)&&/Over 6, up 8/.test(ga)&&!/undefined/.test(ga),'Gather My Answers collects both answers (the October gather no longer throws)');
  const t4=await t.playWin('wrap',true);ok(t4&&/Concept Check/.test(t4),'window "wrap" ends looking ahead');
  t.afterReload=async()=>{ok(await p.$eval('#ans-1a',e=>e.value==='4'),'reload: the Show What You Know boxes restore');
    ok(/Both lines are drawn/.test(await p.textContent('[data-mk-model="table"] .u13-todo')),'reload: Job 2 stays finished');};
});

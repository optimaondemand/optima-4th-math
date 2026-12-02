// 4.17.03 play-through (the year's finale): the windows (Dürer's two, then the four send-off windows in each guide's own
// room and everyone together), straw frames built straw by straw (a wrong-length straw is turned away), the counts and
// totals typed, Leo's 12 × 7, SWYK, bonus, Prove (a box of the student's own), the four parts of the display box, the
// keepsake net (stretched, colored, named, printed), the certificate link, Gather, reload.
// node tools/sparkle/lessons/17-03/play.js   (screenshots -> tools/sparkle/out/17-03/)
require('../../test/u13play.js').run('17-03','math-lesson-4-17-03-faces-edges-of-cuboids.html',async(t)=>{
  const {p,ok,M}=t;
  const next=()=>p.waitForTimeout(1100);
  // ══ Warm-Up ══
  const t1=await t.playWin('straws',true);
  ok(t1&&/Felix/.test(t1)&&/3 straws/.test(t1),'window "straws" ends with the written job');
  ok(!!JSON.parse(await p.evaluate(()=>localStorage.getItem('g4-4-17-03-predict'))||'{}').id,'straws window: the prediction is saved');
  const TH=M('think');await t.center(TH);
  ok(!(await p.$(TH+' select'))&&!(await p.$(TH+' .bx-wrap ~ * input'))&&!(await p.$(TH+' .bx-choices button')),'no buttons or form operate the frame: straws go on by hand');
  { // a 1 cm straw on a 7 cm edge is turned away
    const V=await t.bxApi(TH,'view');let long=-1;for(let i=0;i<12;i++)if(await t.bxApi(TH,'edgeLen',i)===7){long=i;break;}
    const s=await t.bxApi(TH,'straw',1),a=V.P[V.M.E[long][0]],b=V.P[V.M.E[long][1]];await t.bxDrag(TH,s[0],s[1],(a[0]+b[0])/2,(a[1]+b[1])/2,10);
    ok(/too short/.test(await t.msg(TH))&&(await t.bxApi(TH,'placed')).length===0,'a 1 cm straw on a 7 cm edge: too short, it stays in the cup');}
  ok(await t.bxFrame(TH,3)===3,'three straws, one of each length (Felix\'s way): not a frame yet');
  ok(!(await p.$(TH+' .u13-ask')),'no question until every edge has a straw');
  ok(await t.bxFrame(TH)===12,'a straw on all 12 edges');
  await p.locator(TH).screenshot({path:t.OUT+'/frame.png'});
  await t.answer(TH,'3');ok(/✗/.test(await p.textContent(TH+' .u13-fb')),'Felix\'s 3 is not accepted');
  await t.answer(TH,'12');await t.answer(TH,'4');await next();
  ok(await t.job('j1'),'job 1 done (the kite box frame: 12 straws, 4 of each length)');
  await p.waitForTimeout(900);ok(await p.$eval('.cw-same36',e=>!e.hidden),'the payoff appears after the Think');
  ok(await t.write('journal-notice','I notice the box is long, wide and tall. I wonder if three straws are enough.')===2,'notice box: both chips light');
  ok(await t.hints('#mk-think',3)===3,'Think hint ladder: 3 rungs');
  // ══ Lesson ══
  await t.tab('learn');
  const GD=M('guided');await t.bxFrame(GD);await t.answer(GD,'4');
  await t.answer(GD,'13');ok(/✗/.test(await p.textContent(GD+' .u13-ask:last-child .u13-fb')),'6 + 4 + 3 = 13 is not the total');
  await t.answer(GD,'44');await next();
  ok(/Every frame is built|Built/.test(await p.textContent(GD+' .u13-todo')),'Your Turn: the toy chest frame, 44 cm');
  ok(/12 × one edge/.test(await p.textContent('#mk-key'))&&/total edge length/.test(await p.textContent('#mk-key')),'the Key: 3 groups of 4, the total edge length, the cube');
  await t.nextStation();
  ok(!/\d/.test(await p.textContent('#mk-worked .activity-sub')),'Study It is worked, nothing to type');
  const TB=M('table');await t.bxFrame(TB);await t.answer(TB,'84');await next();
  ok(/Frame 2 of 2/.test(await p.textContent(TB+' .bx-round')),'frame 2: the robot box');
  await t.bxFrame(TB);await p.locator(TB).screenshot({path:t.OUT+'/robot.png'});await t.answer(TB,'68');await next();
  ok(await t.job('j2'),'job 2 done (the dice tower 84 cm, the robot box 68 cm)');
  await t.nextStation();
  const t2=await t.playWin('long',true);ok(t2&&/Leo/.test(t2),'window "long" ends with the written job');
  const FX=M('fix');await t.bxFrame(FX);await t.answer(FX,'12');ok(/✗/.test(await p.textContent(FX+' .u13-fb')),'"all 12 are 7 cm" is not accepted');
  await t.answer(FX,'4');await t.answer(FX,'84');ok(/✗/.test(await p.textContent(FX+' .u13-ask:last-child .u13-fb')),'Leo\'s 84 is not accepted');
  await t.answer(FX,'44');await next();
  ok(await t.job('j3'),'job 3 done (the flute box: 44 cm)');
  ok(await t.write('journal-fix','Leo used 12 × 7 = 84 but not all 12 edges are 7 cm. Only 4 are long; the others are 2 cm, so it is 44.')===2,'fix box: both chips light');
  // ══ Show What You Know ══
  await t.tab('assignment');
  for(const [id,v] of [['1a','4'],['1b','76'],['2a','108'],['2b','12']])await p.fill('#ans-'+id,v);
  const BN=M('bonus');await t.answer(BN,'4');await t.answer(BN,'3');
  ok(await p.$$eval(BN+' .u13-ask input',x=>x.every(e=>e.disabled)),'bonus: 4, then 3');
  const PV=M('prove');await t.bxStretch(PV,'L',5);await t.center(PV+' .bx-choices');await p.click(PV+' .bx-choices button');await p.waitForTimeout(200);
  await t.answer(PV,'9');ok(/✗/.test(await p.textContent(PV+' .u13-fb')),'5 + 2 + 2 is not the frame');
  await t.answer(PV,'36');await next();ok(/Made/.test(await p.textContent(PV+' .u13-todo')),'Prove It: a 5 × 2 × 2 box of the student\'s own, 36 cm');
  ok(await t.write('journal-prove','My box is 5 cm long, 2 cm wide and 2 cm tall. 4 × 5 + 4 × 2 + 4 × 2: I added the three groups to get 36 cm.')===3,'prove box: all three chips light');
  // the display box: each guide's window in their own room, then that guide's part
  const parts=[['leonardo','cap1',['1500','1000'],/Leonardo/],['stevin','cap2',['2','1.2','0.8','4'],/Stevin/],['biruni','cap3',['400','4'],/al-Biruni/],['wafa','cap4',['0.2','20'],/Abu'l-Wafa/]];
  for(const [w,cap,ans,re] of parts){
    const tw=await t.playWin(w,true);ok(!!tw&&re.test(await p.textContent('.cw-slot[data-win="'+w+'"] .cw-task .lead')),'window "'+w+'" plays in its own room and hands over its part');
    const C=M(cap);if(cap==='cap2'){await t.answer(C,'2');await t.answer(C,'1.5');ok(/✗/.test(await p.textContent(C+' .u13-ask:nth-child(2) .u13-fb')),'Stevin\'s part: 4 × 0.3 is not 1.5');}
    for(const a of ans)await t.answer(C,a);ok(await p.$$eval(C+' .u13-ask input',x=>x.every(e=>e.disabled)),cap+': '+ans.join(', '));}
  ok(await p.evaluate(()=>CW_DATA.windows.biruni.room==='hill'&&CW_DATA.windows.leonardo.room==='workshop'&&CW_DATA.windows.stevin.room==='press'&&CW_DATA.windows.wafa.room==='baghdad'),'each send-off window is in that guide\'s own room');
  ok(/NANDANA/.test(await p.textContent('.cw-slot[data-win="biruni"] .t1')),'al-Biruni\'s window names his own place');
  await p.waitForTimeout(300);ok(await t.job('j4'),'job 4 done (the year\'s display box, all four parts)');
  const t3=await t.playWin('together',true);ok(t3&&/keepsake/.test(t3),'window "together" ends with the keepsake');
  ok(/never met/.test(await p.evaluate(()=>JSON.stringify(CW_DATA.windows.together.script))),'the closing window is labeled as imagined: they never met');
  // the keepsake: stretch the box, lay it flat, color it, name it, print it
  const KP=M('keep');await t.center(KP);
  const KB='[data-mk-model="keep"] > div:first-child';await t.bxStretch(KB,'L',6);await t.bxStretch(KB,'H',3);await p.click(KB+' .bx-choices button');await p.waitForTimeout(1300);
  ok(!!(await p.$(KP+' .bn-svg')),'the box lays flat as a net to color');
  const NB='[data-mk-model="keep"] > div:nth-child(2)';
  await t.bnPaint(NB,1,'top');await t.bnPaint(NB,3,'front');
  const fill=await p.evaluate(()=>JSON.parse(localStorage.getItem('g4-4-17-03-keepnet')).fill);ok(fill.top&&fill.front&&fill.top!==fill.front,'two crayons dragged onto two faces color them');
  await p.fill(NB+' .bn-name','Maya');await p.waitForTimeout(150);ok(/Maya/.test(await p.textContent(NB+' .bn-svg')),'the name goes on the top face');
  ok(/Leonardo/.test(await p.textContent(NB+' .bn-svg'))&&/al-Biruni/.test(await p.textContent(NB+' .bn-svg')),'the guides are on the box');
  await p.locator(KP).screenshot({path:t.OUT+'/keepsake.png'});
  await p.evaluate(()=>{window.__printed=0;window.print=()=>{window.__printed++;};});await p.click(NB+' .bn-print');await p.waitForTimeout(100);
  ok(await p.evaluate(()=>window.__printed===1&&!!document.querySelector('body > .bn-printarea svg[width$="cm"]')),'🖨️ prints the net at real centimeters');
  await p.emulateMedia({media:'print'});await p.screenshot({path:t.OUT+'/keepsake-print.png'});
  ok(await p.evaluate(()=>[...document.body.children].every(e=>e.classList.contains('bn-printarea')?getComputedStyle(e).display!=='none':getComputedStyle(e).display==='none')),'the printout shows only the net');
  await p.emulateMedia({media:'screen'});await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
  ok(/my-math-map\.html/.test(await p.$eval('#mk-cert a',a=>a.getAttribute('href'))),'the Grade 4 certificate link goes to My Math Map');
  ok(await p.evaluate(()=>{const P=JSON.parse(localStorage.getItem('oao.pq.progress'));return !!(P.lessons['4.17.03']&&P.lessons['4.17.03'].done);}),'the year\'s last lesson is marked done for My Math Map');
  await p.evaluate(()=>gatherAnswers());const ga=await p.$eval('#gatheredOutput',e=>e.value);
  ok(/three groups/.test(ga)&&!/undefined/.test(ga),'Gather My Answers collects the answers');
  ok(await p.evaluate(()=>typeof PQ_LESSON.intro.scene==='function'&&PQ_LESSON.intro.card===false),'the cinematic opening: pictures only');
  t.afterReload=async()=>{ok(await p.$eval('#ans-2b',e=>e.value==='12'),'reload: the Show What You Know boxes restore');
    ok(/Every frame is built/.test(await p.textContent('[data-mk-model="table"] .u13-todo')),'reload: Job 2 stays finished');
    ok(!!(await p.$('[data-mk-model="keep"] .bn-svg')),'reload: the keepsake net is still there');};
});

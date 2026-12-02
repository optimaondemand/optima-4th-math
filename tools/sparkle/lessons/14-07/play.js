// 4.14.07 play-through: the three mint windows, the Share Mat with a hundredths column the amount has no digit for
// (Think, Fix, Prove), the Share Mat linked to long division with a 0 typed and dragged down (Your Turn), long division
// with a written 0 (Job 2, incl. a whole number), mistakes with their own notes, SWYK, guide, reload, phone.
// node tools/sparkle/lessons/14-07/play.js   (screenshots -> tools/sparkle/out/14-07/)
require('../../test/u13play.js').run('14-07','math-lesson-4-14-07-dividing-decimals-whole-number-part-3.html',async(t)=>{
  const {p,ok,M}=t;
  const bag=(R,i,pl)=>p.$$eval(R+' .sh-bag[data-i="'+i+'"] '+({w:'.gb-w',t:'.gb-t',h:'.gb-h'}[pl]),x=>x.length);
  // ══ Warm-Up ══
  const t1=await t.playWin('last',true);
  ok(t1&&/6\.3 L/.test(t1)&&/2 jugs/.test(t1),'window "last" ends with the written job');
  const TH=M('think');await t.center(TH);
  ok((await p.$$(TH+' .pt-col[data-p="h"]')).length===1&&await t.shCount(TH,'h')===0,'Think: the mat has an empty hundredths column');
  await t.shRound(TH,'w',3);await t.shRound(TH,'t');ok(await t.shCount(TH,'t')===1,'one tenth left after the last digit');
  await t.shBreak(TH,'t');ok(await t.shCount(TH,'h')===10,'the last tenth broken: 10 hundredths');
  await t.shRound(TH,'h',5);ok(await bag(TH,1,'w')===3&&await bag(TH,1,'t')===1&&await bag(TH,1,'h')===5,'every jug: 3 wholes, 1 tenth, 5 hundredths');
  await t.answer(TH,'3.1');ok(/small squares/.test(await t.msg(TH)),'3.1 gets its own note');
  await t.answer(TH,'3.15');ok(await t.job('j1'),'job 1 done (3.15 L)');
  await p.waitForTimeout(900);ok(await p.$eval('.cw-same36',e=>!e.hidden),'the payoff appears after the Think');
  await p.locator(TH).screenshot({path:t.OUT+'/think.png'});
  ok(await t.write('journal-notice','I notice 6.3 L of lemonade and 2 jugs, and the mat has a hundredths column. I wonder what happens when 1 tenth is left over.')===2,'notice box: both chips light');
  ok(await t.hints('#mk-think',3)===3,'Think hint ladder: 3 rungs');
  await p.fill(M('mental')+' .mm-p[data-i="0"] input','19');await p.click(M('mental')+' .mm-p[data-i="0"] button');
  ok(await p.$eval(M('mental')+' .mm-p[data-i="0"]',e=>e.classList.contains('ok')),'Mental Math: 38 ÷ 2 = 19 accepted');
  // ══ Lesson ══
  await t.tab('learn');
  const GD=M('guided'),GL=GD+' > div:nth-of-type(2)';
  await t.center(GD);await t.shRound(GD,'w');await t.shBreak(GD,'w');await t.shRound(GD,'t',4);await t.shBreak(GD,'t',2);await t.shRound(GD,'h',5);
  ok(await bag(GD,3,'w')===1&&await bag(GD,3,'t')===4&&await bag(GD,3,'h')===5,'Your Turn: 1 whole, 4 tenths, 5 hundredths in each bag');
  ok((await p.$$(GL+' input.pad')).length===1,'the long division has a dashed box for the 0 after the 8');
  await t.center(GL);await t.drag(GL+' .cf-d[data-j="1"][data-drag]',GL+' .ld-bd[data-j="1"]');
  await t.drag(GL+' input.pad',GL+' .ld-bd[data-j="2"]');ok(/Write the 0/.test(await t.msg(GL)),'an empty 0 box can\'t be brought down');
  await t.ld(GL);ok(/1\.45 kg/.test(await t.msg(GL)),'Your Turn: 5.8 ÷ 4 = 1.45, with the 0 typed and dragged down');
  await p.locator(GD).screenshot({path:t.OUT+'/guided.png'});
  ok(/not "3\.1 with 1 left over\."/.test(await p.textContent('#mk-key')),'rules card warns about stopping with 1 left over');
  await t.nextStation();
  const TB=M('table');
  await t.ld(TB+' > div:nth-of-type(1)');ok(/4\.55 L/.test(await t.msg(TB+' > div:nth-of-type(1)')),'milk: 9.1 ÷ 2 = 4.55');
  await t.ld(TB+' > div:nth-of-type(2)');ok(await t.job('j2'),'job 2 done (4.55, and 7 = 7.0 shared: 3.5)');
  await p.locator(TB).screenshot({path:t.OUT+'/table.png'});
  await t.nextStation();
  const t2=await t.playWin('proof',true);ok(t2&&/Ana/.test(t2),'window "proof" ends with the written job');
  const FX=M('fix');await t.center(FX);await t.shRound(FX,'w',2);await t.shBreak(FX,'w');await t.shRound(FX,'t',5);await t.shBreak(FX,'t');await t.shRound(FX,'h',5);
  await t.answer(FX,'2.5');ok(/Ana/.test(await t.msg(FX)),'the claimed 2.5 is answered');
  await t.answer(FX,'2.55');await t.answer(FX,'5.1');ok(await t.job('j3'),'job 3 done (2.55 kg, checked)');
  ok(await t.write('journal-fix','Ana stopped with 1 left over. 5.1 is the same as 5.10, so the last tenth is 10 hundredths and each bag gets 5 more: 2.55. Check: 2 × 2.55 = 5.1.')===2,'fix box: both chips light');
  // ══ Show What You Know ══
  await t.tab('assignment');
  for(const [id,v] of [['1a','0.76'],['1b','3.8'],['2a','3.25'],['2b','13 ÷ 4 = 3.25']])await p.fill('#ans-'+id,v);
  const BN=M('bonus');await t.answer(BN,'1.15');await t.answer(BN,'2.3');
  ok(await p.$$eval(BN+' .u13-ask input',x=>x.every(e=>e.disabled)),'bonus: 1.15 then 2.3');
  const PV=M('prove');await t.center(PV);await t.shRound(PV,'w',4);await t.shRound(PV,'t',2);await t.shBreak(PV,'t');await t.shRound(PV,'h',5);
  await t.answer(PV,'4.2');ok(/Leo/.test(await t.msg(PV)),'Leo\'s 4.2 is answered');
  await t.answer(PV,'4.25');await t.answer(PV,'8.5');ok(await p.$$eval(PV+' .u13-ask input',x=>x.every(e=>e.disabled)),'Prove It: 4.25, checked');
  ok(await t.write('journal-prove','I broke the last tenth into 10 hundredths, because 8.5 is the same as 8.50, so each bag got 5 more: 4.25. Leo is wrong: 2 × 4.2 = 8.4, not 8.5.')===3,'prove box: all three chips light');
  const t3=await t.playWin('wrap',true);ok(t3&&/Unit 14 test/.test(t3),'window "wrap" ends looking ahead to the test');
  t.afterReload=async()=>{ok(await p.$eval('#ans-2a',e=>e.value==='3.25'),'reload: the Show What You Know boxes restore');
    ok(await p.$$eval('[data-mk-model="table"] .ld-bd.full',x=>x.length)===3,'reload: the brought-down digits and zeros restore');};
});

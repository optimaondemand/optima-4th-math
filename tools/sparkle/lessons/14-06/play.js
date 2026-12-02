// 4.14.06 play-through: the three mint windows, the Share Mat with three places (Think, Fix, Prove: two breaks each,
// by hand), the Share Mat linked to long division (Your Turn), long division to the hundredths (Job 2, incl. a 0 on top),
// mistakes with their own notes, SWYK, guide, reload, phone.
// node tools/sparkle/lessons/14-06/play.js   (screenshots -> tools/sparkle/out/14-06/)
require('../../test/u13play.js').run('14-06','math-lesson-4-14-06-dividing-decimals-whole-number-part-2.html',async(t)=>{
  const {p,ok,M}=t;
  const bag=(R,i,pl)=>p.$$eval(R+' .sh-bag[data-i="'+i+'"] '+({w:'.gb-w',t:'.gb-t',h:'.gb-h'}[pl]),x=>x.length);
  // ══ Warm-Up ══
  const t1=await t.playWin('fine',true);
  ok(t1&&/6\.24 kg/.test(t1)&&/4 bags/.test(t1),'window "fine" ends with the written job');
  const TH=M('think');await t.center(TH);
  await t.shRound(TH,'w');await t.shBreak(TH,'w',2);ok(await t.shCount(TH,'t')===22,'the 2 leftover wholes broken: 22 tenths');
  await t.shRound(TH,'t',5);await t.shRound(TH,'t');ok(/not enough/.test(await t.msg(TH))&&/hundredths/.test(await t.msg(TH)),'2 leftover tenths can\'t go round 4 bags: a note says break them into hundredths');
  await t.shBreak(TH,'t',2);ok(await t.shCount(TH,'h')===24,'the 2 leftover tenths broken: 24 hundredths');
  await t.shRound(TH,'h',6);ok(await bag(TH,3,'w')===1&&await bag(TH,3,'t')===5&&await bag(TH,3,'h')===6,'every bag: 1 whole, 5 tenths, 6 hundredths');
  await t.answer(TH,'1.5');ok(/small squares/.test(await t.msg(TH)),'1.5 (hundredths left out) gets its own note');
  await t.answer(TH,'1.56');ok(await t.job('j1'),'job 1 done (1.56 kg)');
  await p.waitForTimeout(900);ok(await p.$eval('.cw-same36',e=>!e.hidden),'the payoff appears after the Think');
  await p.locator(TH).screenshot({path:t.OUT+'/think.png'});
  ok(await t.write('journal-notice','I notice 6.24 kg of flour, with wholes, tenths and hundredths, and 4 bags. I wonder what happens to the leftover tenths.')===2,'notice box: both chips light');
  ok(await t.hints('#mk-think',3)===3,'Think hint ladder: 3 rungs');
  await p.fill(M('mental')+' .mm-p[data-i="0"] input','33');await p.click(M('mental')+' .mm-p[data-i="0"] button');
  ok(await p.$eval(M('mental')+' .mm-p[data-i="0"]',e=>e.classList.contains('ok')),'Mental Math: 132 ÷ 4 = 33 accepted');
  // ══ Lesson ══
  await t.tab('learn');
  const GD=M('guided'),GL=GD+' > div:nth-of-type(2)';
  await t.center(GD);await t.shRound(GD,'w',3);await t.shBreak(GD,'w');await t.shRound(GD,'t',6);await t.shBreak(GD,'t');await t.shRound(GD,'h',9);
  ok(await bag(GD,1,'w')===3&&await bag(GD,1,'t')===6&&await bag(GD,1,'h')===9,'Your Turn: 3 wholes, 6 tenths, 9 hundredths in each tin');
  await t.ld(GL,{q:['3','6','0']});ok(/18 hundredths/.test(await t.msg(GL)),'3.6 on top gets its own note');
  await t.ld(GL);ok(/3\.69 kg/.test(await t.msg(GL)),'Your Turn: 7.38 ÷ 2 = 3.69 in long division');
  await p.locator(GD).screenshot({path:t.OUT+'/guided.png'});
  ok(/1\.5 with 2 tenths/.test(await p.textContent('#mk-key')),'rules card warns about stopping at 1.5');
  await t.nextStation();
  const TB=M('table');
  await t.ld(TB+' > div:nth-of-type(1)');ok(/2\.28 L/.test(await t.msg(TB+' > div:nth-of-type(1)')),'milk: 9.12 ÷ 4 = 2.28');
  await t.ld(TB+' > div:nth-of-type(2)');ok(await t.job('j2'),'job 2 done (2.28, and 0.63 with a 0 on top)');
  await p.locator(TB).screenshot({path:t.OUT+'/table.png'});
  await t.nextStation();
  const t2=await t.playWin('proof',true);ok(t2&&/Ana/.test(t2),'window "proof" ends with the written job');
  const FX=M('fix');await t.center(FX);await t.shRound(FX,'w');await t.shBreak(FX,'w',3);await t.shRound(FX,'t',8);await t.shBreak(FX,'t',3);await t.shRound(FX,'h',9);
  await t.answer(FX,'1.8');ok(/Ana/.test(await t.msg(FX)),'the claimed 1.8 is answered');
  await t.answer(FX,'1.89');await t.answer(FX,'7.56');ok(await t.job('j3'),'job 3 done (1.89 kg, checked)');
  ok(await t.write('journal-fix','Ana stopped too soon. The 3 tenths left break into 30 hundredths, 36 with the 6, so each bag gets 9 more hundredths: 1.89. Check: 4 × 1.89 = 7.56.')===2,'fix box: both chips light');
  // ══ Show What You Know ══
  await t.tab('assignment');
  for(const [id,v] of [['1a','0.82'],['1b','4.92'],['2a','2.46'],['2b','9.84 ÷ 4 = 2.46']])await p.fill('#ans-'+id,v);
  const BN=M('bonus');await t.answer(BN,'9.1');ok(/less than 1/.test(await t.msg(BN)),'bonus: 9.1 gets its own note');
  await t.answer(BN,'0.91');await t.answer(BN,'3.64');
  ok(await p.$$eval(BN+' .u13-ask input',x=>x.every(e=>e.disabled)),'bonus: 0.91 then 3.64');
  const PV=M('prove');await t.center(PV);await t.shRound(PV,'w');await t.shBreak(PV,'w');await t.shRound(PV,'t',2);await t.shBreak(PV,'t');await t.shRound(PV,'h',3);
  await t.answer(PV,'1.2');ok(/Leo/.test(await t.msg(PV)),'Leo\'s 1.2 is answered');
  await t.answer(PV,'1.23');await t.answer(PV,'6.15');ok(await p.$$eval(PV+' .u13-ask input',x=>x.every(e=>e.disabled)),'Prove It: 1.23, checked');
  ok(await t.write('journal-prove','The 15 hundredths left can be shared, 3 each, so each bag gets 1.23. Leo is wrong: 5 × 1.2 = 6, not 6.15, and 5 × 1.23 = 6.15.')===3,'prove box: all three chips light');
  const t3=await t.playWin('wrap',true);ok(t3&&/last digit/.test(t3),'window "wrap" ends looking ahead');
  t.afterReload=async()=>{ok(await p.$eval('#ans-1a',e=>e.value==='0.82'),'reload: the Show What You Know boxes restore');
    ok(await bag('[data-mk-model="fix"]',0,'h')===9,'reload: the Fix bags restore');};
});

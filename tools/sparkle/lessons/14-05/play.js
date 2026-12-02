// 4.14.05 play-through: the three mint windows, the Share Mat (Think, Fix, Prove) with leftover wholes broken by hand,
// the Share Mat linked to long division (Your Turn), long division with digits brought down by dragging (Job 2, incl.
// a 0 on top), mistakes with their own notes, SWYK, guide, reload, phone.
// node tools/sparkle/lessons/14-05/play.js   (screenshots -> tools/sparkle/out/14-05/)
require('../../test/u13play.js').run('14-05','math-lesson-4-14-05-dividing-decimals-whole-number-part-1.html',async(t)=>{
  const {p,ok,M}=t;
  const bag=(R,i,pl)=>p.$$eval(R+' .sh-bag[data-i="'+i+'"] '+({w:'.gb-w',t:'.gb-t',h:'.gb-h'}[pl]),x=>x.length);
  // ══ Warm-Up ══
  const t1=await t.playWin('ingot',true);
  ok(t1&&/5\.7 kg/.test(t1)&&/3 bags/.test(t1),'window "ingot" ends with the written job');
  const TH=M('think');await t.center(TH);
  await t.shRound(TH,'w');ok(await bag(TH,0,'w')===1&&await t.shCount(TH,'w')===2,'one round of wholes: 2 wholes left on the mat');
  await t.shRound(TH,'w');ok(/not enough/.test(await t.msg(TH)),'the 2 leftover wholes can\'t go round 3 bags: a note says break them');
  await t.shBreak(TH,'w',2);ok(await t.shCount(TH,'t')===27,'both leftover wholes broken: 27 tenths');
  await t.shRound(TH,'t',9);ok(await bag(TH,2,'t')===9&&await t.shCount(TH,'t')===0,'nine rounds: 1 whole and 9 tenths in every bag');
  await t.answer(TH,'1.2');ok(/leftover/.test(await t.msg(TH)),'1.2 (leftovers forgotten) gets its own note');
  await t.answer(TH,'1.9');ok(await t.job('j1'),'job 1 done (1.9 kg)');
  await p.waitForTimeout(900);ok(await p.$eval('.cw-same36',e=>!e.hidden),'the payoff appears after the Think');
  await p.locator(TH).screenshot({path:t.OUT+'/think.png'});
  ok(await t.write('journal-notice','I notice 5.7 kg of apples and 3 bags. I wonder what happens to the wholes that are left over after each bag gets one.')===2,'notice box: both chips light');
  ok(await t.hints('#mk-think',3)===3,'Think hint ladder: 3 rungs');
  await p.fill(M('mental')+' .mm-p[data-i="0"] input','21');await p.click(M('mental')+' .mm-p[data-i="0"] button');
  ok(await p.$eval(M('mental')+' .mm-p[data-i="0"]',e=>e.classList.contains('ok')),'Mental Math: 84 ÷ 4 = 21 accepted');
  // ══ Lesson ══
  await t.tab('learn');
  const GD=M('guided'),GL=GD+' > div:nth-of-type(2)';
  ok(await p.$eval(GL,e=>e.style.pointerEvents==='none'),'Your Turn: the long division waits for the mat');
  await t.center(GD);await t.shRound(GD,'w');await t.shBreak(GD,'w',3);await t.shRound(GD,'t',8);
  ok(await bag(GD,3,'t')===8&&await p.$eval(GL,e=>e.style.pointerEvents===''),'Your Turn: shared (1 whole, 8 tenths each), the long division opens');
  await t.ld(GL,{drop:false});ok(/Bring down/.test(await t.msg(GL)),'the long division asks for the digit to be brought down by hand');
  await t.ld(GL,{q:['1','2']});ok(/leftover ones/.test(await t.msg(GL)),'1.2 on top gets its own note');
  await t.ld(GL);ok(/1\.8 kg/.test(await t.msg(GL)),'Your Turn: 7.2 ÷ 4 = 1.8 in long division');
  await p.locator(GD).screenshot({path:t.OUT+'/guided.png'});
  ok(/<b>not<\/b> 1\.2/.test(await p.innerHTML('#mk-key')),'rules card warns about 1.2');
  await t.nextStation();
  const TB=M('table');
  await t.ld(TB+' > div:nth-of-type(1)');ok(/2\.4 kg/.test(await t.msg(TB+' > div:nth-of-type(1)')),'flour: 9.6 ÷ 4 = 2.4');
  await t.ld(TB+' > div:nth-of-type(2)',{q:['7','0']});ok(/0 on top|tenths/.test(await t.msg(TB+' > div:nth-of-type(2)')),'juice: 7 without the 0 on top gets a note');
  await t.ld(TB+' > div:nth-of-type(2)');ok(await t.job('j2'),'job 2 done (2.4, 0.7 with a 0 on top)');
  await p.locator(TB).screenshot({path:t.OUT+'/table.png'});
  await t.nextStation();
  const t2=await t.playWin('proof',true);ok(t2&&/Ana/.test(t2),'window "proof" ends with the written job');
  const FX=M('fix');await t.center(FX);await t.shRound(FX,'w',2);await t.shBreak(FX,'w',2);await t.shRound(FX,'t',8);
  await t.answer(FX,'2.1');ok(/Ana/.test(await t.msg(FX)),'the claimed 2.1 is answered');
  await t.answer(FX,'2.8');await t.answer(FX,'8.4');ok(await t.job('j3'),'job 3 done (2.8 kg, checked)');
  ok(await t.write('journal-fix','Ana forgot the 2 leftover wholes after each tin got 2. If you break them it is 24 tenths, so each tin gets 2.8. Check: 3 × 2.8 = 8.4.')===2,'fix box: both chips light');
  // ══ Show What You Know ══
  await t.tab('assignment');
  for(const [id,v] of [['1a','0.9'],['1b','6.3'],['2a','1.4'],['2b','9.8 ÷ 7 = 1.4']])await p.fill('#ans-'+id,v);
  const BN=M('bonus');await t.answer(BN,'1.7');await t.answer(BN,'3.4');
  ok(await p.$$eval(BN+' .u13-ask input',x=>x.every(e=>e.disabled)),'bonus: 1.7 then 3.4');
  const PV=M('prove');await t.center(PV);await t.shRound(PV,'w');await t.shBreak(PV,'w',2);await t.shRound(PV,'t',6);
  await t.answer(PV,'1.1');ok(/Leo/.test(await t.msg(PV)),'Leo\'s 1.1 is answered');
  await t.answer(PV,'1.6');await t.answer(PV,'6.4');ok(await p.$$eval(PV+' .u13-ask input',x=>x.every(e=>e.disabled)),'Prove It: 1.6, checked');
  ok(await t.write('journal-prove','After each bag got 1 whole, 2 ones were left over, so I broke them into 20 tenths. Each bag got 1.6. Leo is wrong: 4 × 1.1 = 4.4, not 6.4.')===3,'prove box: all three chips light');
  const t3=await t.playWin('wrap',true);ok(t3&&/hundredths/.test(t3),'window "wrap" ends looking ahead');
  t.afterReload=async()=>{ok(await p.$eval('#ans-1a',e=>e.value==='0.9'),'reload: the Show What You Know boxes restore');
    ok(await p.$$eval('[data-mk-model="table"] .ld-bd.full',x=>x.length)===2,'reload: the brought-down digits restore');};
});

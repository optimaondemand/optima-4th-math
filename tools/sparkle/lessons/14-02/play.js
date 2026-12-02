// 4.14.02 play-through: the three mint windows, the Group Builder (Think, Fix, Prove) by hand, the Group Builder linked to
// the × column (Your Turn), the weighing table in columns with a dropped zero, mistakes with their own notes, SWYK, guide,
// reload, phone.   node tools/sparkle/lessons/14-02/play.js   (screenshots -> tools/sparkle/out/14-02/)
require('../../test/u13play.js').run('14-02','math-lesson-4-14-02-multiplying-decimals-whole-number-part-1.html',async(t)=>{
  const {p,ok,M}=t;
  // ══ Warm-Up ══
  const t1=await t.playWin('bars',true);
  ok(t1&&/1\.8 kg/.test(t1)&&/3 bags/.test(t1),'window "bars" ends with the written job');
  ok(!!JSON.parse(await p.evaluate(()=>localStorage.getItem('g4-4-14-02-predict'))||'{}').id,'bars window: the prediction is saved');
  const TH=M('think');await t.gb(TH,{w:1,t:8});
  ok((await p.$$eval(TH+' .pt-col[data-p="w"] .pt-whole',x=>x.length))===5&&(await p.$$eval(TH+' .pt-col[data-p="t"] .pt-slot.on',x=>x.length))===4,'Think: 3 wholes and 24 tenths traded to 5 wholes and 4 tenths');
  ok(!/5\.4/.test(await p.textContent(TH+' .u13-count')),'the tool never writes the decimal');
  await t.answer(TH,'3.24');ok(/24 tenths in one place/.test(await t.msg(TH)),'3.24 gets its own note');
  await t.answer(TH,'3.4');ok(/traded/.test(await t.msg(TH)),'3.4 (forgot the traded wholes) gets its own note');
  await t.answer(TH,'5.4');ok(await t.job('j1'),'job 1 done (5.4 kg)');
  await p.waitForTimeout(900);ok(await p.$eval('.cw-same36',e=>!e.hidden),'the payoff appears after the Think');
  await p.locator(TH).screenshot({path:t.OUT+'/think.png'});
  ok(await t.write('journal-notice','I notice each bag is one whole and 8 tenths, the same on every plate. I wonder if the tenths will trade for more wholes.')===2,'notice box: both chips light');
  ok(await t.hints('#mk-think',3)===3,'Think hint ladder: 3 rungs');
  await p.fill(M('mental')+' .mm-p[data-i="0"] input','60');await p.click(M('mental')+' .mm-p[data-i="0"] button');
  ok(await p.$eval(M('mental')+' .mm-p[data-i="0"]',e=>e.classList.contains('ok')),'Mental Math: 4 × 15 = 60 accepted');
  // ══ Lesson ══
  await t.tab('learn');
  const GD=M('guided');
  ok((await p.$$(GD+' .cf-tops input')).length===0,'Your Turn: no carry box until the mat trades');
  await t.gb(GD,{w:2,t:3});
  ok((await p.$$(GD+' .cf-tops input')).length===1,'Your Turn: the trade opened the carry box above the ones');
  ok((await p.$$(GD+' .u13-ask')).length===0,'Your Turn: the columns take the answer (no ask under the mat)');
  const GC=GD+' > div:nth-of-type(2)';
  await t.column(GC,['1'],'82');ok(/little 1/.test(await t.msg(GC)),'8.2 (forgot the carried 1) gets its own note');
  await t.column(GC,['1'],'92');ok(/9\.2 L/.test(await t.msg(GC)),'Your Turn: 2.3 × 4 = 9.2 in columns');
  await p.locator(GD).screenshot({path:t.OUT+'/guided.png'});
  ok(/<b>not<\/b> 3\.24/.test(await p.innerHTML('#mk-key')),'rules card warns about 3.24');
  ok(/1\.8 × 3/.test(await p.textContent('#mk-key'))&&/3 × 1\.8/.test(await p.textContent('#mk-key')),'rules card says the factors both ways, decimal on top in columns');
  await t.nextStation();
  const TB=M('table');
  ok((await p.$$(TB+' .cf')).length===2,'Job 2: two × columns');
  await t.column(TB+' > div:nth-of-type(1)',['1','2'],'141');
  ok(/14\.1/.test(await t.msg(TB+' > div:nth-of-type(1)')),'flour: 4.7 × 3 = 14.1 (a tens digit)');
  await t.column(TB+' > div:nth-of-type(2)',['1','3'],'150');
  ok(/drop the zero/.test(await t.msg(TB+' > div:nth-of-type(2)')),'milk: 2.5 × 6 = 15.0');
  const ZC=TB+' > div:nth-of-type(3)';
  await t.answer(ZC,'1.5');ok(/moves the point/.test(await t.msg(ZC)),'1.5 for 15.0 gets its own note');
  await t.answer(ZC,'15.0');ok(/zero at the end can go/.test(await t.msg(ZC)),'15.0 is asked to drop its zero');
  await t.answer(ZC,'15');ok(await t.job('j2'),'job 2 done (14.1, 15.0 = 15)');
  await p.locator(TB).screenshot({path:t.OUT+'/table.png'});
  await t.nextStation();
  const t2=await t.playWin('proof',true);ok(t2&&/Ana/.test(t2),'window "proof" ends with the written job');
  const FX=M('fix');await t.gb(FX,{w:2,t:7});
  ok(/Loaves filled/.test(await p.textContent(FX+' .u13-count')),'the counter says "loaves"');
  await t.answer(FX,'12');await t.answer(FX,'8.28');ok(/Ana/.test(await t.msg(FX)),'the claimed 8.28 is answered');
  await t.answer(FX,'10.8');ok(await t.job('j3'),'job 3 done (estimate 8 to 12, then 10.8 kg)');
  ok(await t.write('journal-fix','Ana left 28 tenths in one place and did not trade. 28 tenths is 2 wholes and 8 tenths, so 8 + 2 = 10 and the loaves weigh 10.8 kg, between my estimate of 8 and 12.')===2,'fix box: both chips light');
  // ══ Show What You Know ══
  await t.tab('assignment');
  for(const [id,v] of [['1a','9'],['1b','8.4'],['2a','9'],['2b','6 × 1.5 = 9']])await p.fill('#ans-'+id,v);
  const BN=M('bonus');await t.answer(BN,'7.2');await t.answer(BN,'0.8');
  ok(await p.$$eval(BN+' .u13-ask input',x=>x.every(e=>e.disabled)),'bonus: 7.2 then 0.8');
  const PV=M('prove');await t.gb(PV,{w:4,t:6});await t.answer(PV,'10');
  await t.answer(PV,'8.12');ok(/Leo/.test(await t.msg(PV)),'Leo\'s 8.12 is answered');
  await t.answer(PV,'9.2');ok(await p.$$eval(PV+' .u13-ask input',x=>x.every(e=>e.disabled)),'Prove It: estimate 10, then 9.2');
  ok(await t.write('journal-prove','My estimate is between 8 and 10. The mat shows 9 wholes and 2 tenths, 9.2. Leo is wrong because 12 tenths can\'t stay in one place, he had to trade.')===3,'prove box: all three chips light');
  const t3=await t.playWin('wrap',true);ok(t3&&/hundredths/.test(t3),'window "wrap" ends looking ahead');
  t.afterReload=async()=>{ok(await p.$eval('#ans-1b',e=>e.value==='8.4'),'reload: the Show What You Know boxes restore');
    ok((await p.$$('[data-mk-model="guided"] .cf-tops input')).length===1,'reload: the opened carry box comes back');};
});

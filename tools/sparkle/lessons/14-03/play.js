// 4.14.03 play-through: the three mint windows, the Group Builder with three places (Think, Fix, Prove) by hand, the
// Group Builder linked to the × column with two trades (Your Turn), the honey table in columns with zeros dropped,
// mistakes with their own notes, SWYK, guide, reload, phone.
// node tools/sparkle/lessons/14-03/play.js   (screenshots -> tools/sparkle/out/14-03/)
require('../../test/u13play.js').run('14-03','math-lesson-4-14-03-multiplying-decimals-whole-number-part-2.html',async(t)=>{
  const {p,ok,M}=t;
  const cnt=(R,pl)=>p.$$eval(R+' .pt-col[data-p="'+pl+'"] '+(pl==='w'?'.pt-whole':'.pt-slot.on'),x=>x.length);
  // ══ Warm-Up ══
  const t1=await t.playWin('coins',true);
  ok(t1&&/1\.58 kg/.test(t1)&&/3 jars/.test(t1),'window "coins" ends with the written job');
  ok(!!JSON.parse(await p.evaluate(()=>localStorage.getItem('g4-4-14-03-predict'))||'{}').id,'coins window: the prediction is saved');
  const TH=M('think');await t.gb(TH,{w:1,t:5,h:8});
  ok(await cnt(TH,'w')===4&&await cnt(TH,'t')===7&&await cnt(TH,'h')===4,'Think: two trades, 4 wholes 7 tenths 4 hundredths');
  ok(!/4\.74/.test(await p.textContent(TH+' .u13-count')),'the tool never writes the decimal');
  await t.answer(TH,'3.1524');ok(/single places/.test(await t.msg(TH)),'3.1524 gets its own note');
  await t.answer(TH,'3.74');ok(/whole that the tenths traded/.test(await t.msg(TH)),'3.74 (the traded whole forgotten) gets its own note');
  await t.answer(TH,'4.74');ok(await t.job('j1'),'job 1 done (4.74 kg)');
  await p.waitForTimeout(900);ok(await p.$eval('.cw-same36',e=>!e.hidden),'the payoff appears after the Think');
  await p.locator(TH).screenshot({path:t.OUT+'/think.png'});
  ok(await t.write('journal-notice','I notice each jar has a rod, 5 tenths and 8 hundredths, the same on every plate. I wonder how many times the pieces will trade.')===2,'notice box: both chips light');
  ok(await t.hints('#mk-think',3)===3,'Think hint ladder: 3 rungs');
  await p.fill(M('mental')+' .mm-p[data-i="0"] input','268');await p.click(M('mental')+' .mm-p[data-i="0"] button');
  ok(await p.$eval(M('mental')+' .mm-p[data-i="0"]',e=>e.classList.contains('ok')),'Mental Math: 2 × 134 = 268 accepted');
  // ══ Lesson ══
  await t.tab('learn');
  const GD=M('guided');await t.gb(GD,{w:1,t:2,h:6});
  ok(await cnt(GD,'w')===5&&await cnt(GD,'t')===0&&await cnt(GD,'h')===4,'Your Turn: the tenths traded to zero (5 wholes, 0 tenths, 4 hundredths)');
  ok((await p.$$(GD+' .cf-tops input')).length===2,'Your Turn: two trades opened two carry boxes');
  const GC=GD+' > div:nth-of-type(2)';
  await t.column(GC,['1','2'],'540');ok(/write the 0|tenths/.test(await t.msg(GC)),'5.4 for 5.04 is answered: '+(await t.msg(GC)).slice(0,60));
  await t.column(GC,['1','2'],'504');ok(/5\.04 kg/.test(await t.msg(GC)),'Your Turn: 1.26 × 4 = 5.04 in columns');
  await p.locator(GD).screenshot({path:t.OUT+'/guided.png'});
  ok(/<b>not<\/b> 3\.1524/.test(await p.innerHTML('#mk-key')),'rules card warns about 3.1524');
  await t.nextStation();
  const TB=M('table');
  await t.column(TB+' > div:nth-of-type(1)',['1','2'],'741');ok(/7\.41/.test(await t.msg(TB+' > div:nth-of-type(1)')),'syrup: 2.47 × 3 = 7.41');
  await t.column(TB+' > div:nth-of-type(2)',['3','2'],'300');ok(/drop the zeros/.test(await t.msg(TB+' > div:nth-of-type(2)')),'jam: 0.75 × 4 = 3.00');
  const ZC=TB+' > div:nth-of-type(3)';
  await t.answer(ZC,'3.0');ok(/one more zero/.test(await t.msg(ZC)),'7.0 is asked to drop the other zero');
  await t.answer(ZC,'3');ok(await t.job('j2'),'job 2 done (7.41, 3.00 = 3)');
  await p.locator(TB).screenshot({path:t.OUT+'/table.png'});
  await t.nextStation();
  const t2=await t.playWin('proof',true);ok(t2&&/Ana/.test(t2),'window "proof" ends with the written job');
  const FX=M('fix');await t.gb(FX,{w:3,t:4,h:6});
  await t.answer(FX,'8');await t.answer(FX,'6.812');ok(/Ana/.test(await t.msg(FX)),'the claimed 6.812 is answered');
  await t.answer(FX,'6.92');ok(await t.job('j3'),'job 3 done (estimate 6 to 8, then 6.92 m)');
  ok(await t.write('journal-fix','Ana wrote three digits after the point because she did not trade the 12 hundredths. 12 hundredths is 1 tenth and 2 hundredths, so it is 6.92 m, between my estimate of 6 and 8.')===2,'fix box: both chips light');
  // ══ Show What You Know ══
  await t.tab('assignment');
  for(const [id,v] of [['1a','9'],['1b','7.08'],['2a','9.4'],['2b','4 × 2.35 = 9.4']])await p.fill('#ans-'+id,v);
  const BN=M('bonus');await t.answer(BN,'3.40');ok(/zero at the end can go/.test(await t.msg(BN)),'bonus: 3.40 is asked to drop its zero');
  await t.answer(BN,'3.4');await t.answer(BN,'4');
  ok(await p.$$eval(BN+' .u13-ask input',x=>x.every(e=>e.disabled)),'bonus: 3.4 then 4');
  const PV=M('prove');await t.gb(PV,{w:1,t:1,h:8});await t.answer(PV,'8');
  await t.answer(PV,'4.432');ok(/Leo/.test(await t.msg(PV)),'Leo\'s 4.432 is answered');
  await t.answer(PV,'4.72');ok(await p.$$eval(PV+' .u13-ask input',x=>x.every(e=>e.disabled)),'Prove It: estimate 8, then 4.72');
  ok(await t.write('journal-prove','My estimate is between 4 and 8. The mat shows 4 wholes, 7 tenths and 2 hundredths, 4.72. Leo is wrong because 32 hundredths can\'t stay in one place, he had to trade.')===3,'prove box: all three chips light');
  const t3=await t.playWin('wrap',true);ok(t3&&/share/.test(t3),'window "wrap" ends looking ahead');
  t.afterReload=async()=>{ok(await p.$eval('#ans-1b',e=>e.value==='7.08'),'reload: the Show What You Know boxes restore');
    ok((await p.$$('[data-mk-model="guided"] .cf-tops input')).length===2,'reload: the two opened carry boxes come back');};
});

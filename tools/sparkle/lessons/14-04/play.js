// 4.14.04 play-through: the three mint windows, the Share Mat by hand (Think, Your Turn, Fix, Prove: deal rounds, give
// to one bag, break a piece, put one back), the packing list, mistakes with their own notes, SWYK, guide, reload, phone.
// node tools/sparkle/lessons/14-04/play.js   (screenshots -> tools/sparkle/out/14-04/)
require('../../test/u13play.js').run('14-04','math-lesson-4-14-04-dividing-tenths-hundredths.html',async(t)=>{
  const {p,ok,M}=t;
  const bag=(R,i,pl)=>p.$$eval(R+' .sh-bag[data-i="'+i+'"] '+({w:'.gb-w',t:'.gb-t',h:'.gb-h'}[pl]),x=>x.length);
  // ══ Warm-Up ══
  const t1=await t.playWin('bar',true);
  ok(t1&&/0\.6 kg/.test(t1)&&/3 bags/.test(t1),'window "bar" ends with the written job');
  ok(!!JSON.parse(await p.evaluate(()=>localStorage.getItem('g4-4-14-04-predict'))||'{}').id,'bar window: the prediction is saved');
  const TH=M('think');await t.center(TH);
  ok(await t.shCount(TH,'t')===6&&(await p.$$(TH+' .sh-bag')).length===3,'Think: 6 tenths on the mat, 3 bags');
  await t.shGive(TH,'t',0);ok(await bag(TH,0,'t')===1&&await t.shCount(TH,'t')===5,'one piece dropped on bag 1 goes to bag 1 only');
  await t.drag(TH+' .sh-bag[data-i="0"] [data-drag="bag"]',TH+' .gb-matwrap h6');
  ok(await bag(TH,0,'t')===0&&await t.shCount(TH,'t')===6,'a piece dragged out of a bag goes back to the mat');
  await t.shRound(TH,'t',2);
  ok(await bag(TH,0,'t')===2&&await bag(TH,2,'t')===2&&await t.shCount(TH,'t')===0,'two rounds: every bag has 2 tenths, the mat is empty');
  ok(!/0\.2/.test(await p.textContent(TH+' .u13-count')),'the mat never writes the decimal');
  await t.answer(TH,'2');ok(/less than 1 kg/.test(await t.msg(TH)),'2 kg gets its own note');
  await t.answer(TH,'0.2');ok(await t.job('j1'),'job 1 done (0.2 kg)');
  await p.waitForTimeout(900);ok(await p.$eval('.cw-same36',e=>!e.hidden),'the payoff appears after the Think');
  await p.locator(TH).screenshot({path:t.OUT+'/think.png'});
  ok(await t.write('journal-notice','I notice there are 6 tenths of nuts and 3 bags to share them into. I wonder if each bag gets less than one kilogram.')===2,'notice box: both chips light');
  ok(await t.hints('#mk-think',3)===3,'Think hint ladder: 3 rungs');
  await p.fill(M('mental')+' .mm-p[data-i="0"] input','7');await p.click(M('mental')+' .mm-p[data-i="0"] button');
  ok(await p.$eval(M('mental')+' .mm-p[data-i="0"]',e=>e.classList.contains('ok')),'Mental Math: 35 ÷ 5 = 7 accepted');
  // ══ Lesson ══
  await t.tab('learn');
  const GD=M('guided');await t.center(GD);
  await t.shRound(GD,'w');ok(/not enough/.test(await t.msg(GD))&&/Break/.test(await t.msg(GD)),'one whole can\'t go round 2 bags: the note says break it');
  await t.drag(GD+' .pt-col[data-p="w"] [data-drag="mat"]',GD+' .pt-col[data-p="w"] .pt-head');
  await t.shBreak(GD,'w');ok(await t.shCount(GD,'t')===14&&await t.shCount(GD,'w')===0,'the whole broke into 10 tenths: 14 tenths');
  await t.shRound(GD,'t',7);ok(await bag(GD,1,'t')===7,'seven rounds: 7 tenths in each bag');
  await t.answer(GD,'0.07');ok(/2 × 0\.07/.test(await t.msg(GD)),'0.07 is answered by multiplying back');
  await t.answer(GD,'0.7');await t.answer(GD,'1.4');ok(await p.$$eval(GD+' .u13-ask input',x=>x.every(e=>e.disabled)),'Your Turn: 0.7 kg, checked 2 × 0.7 = 1.4');
  await p.locator(GD).screenshot({path:t.OUT+'/guided.png'});
  ok(/<b>not<\/b> 0\.08/.test(await p.innerHTML('#mk-key')),'rules card warns about 0.08');
  await t.nextStation();
  const TB=M('table');await t.center(TB);
  await t.answer(TB,'0.08');ok(/32 tenths/.test(await t.msg(TB)),'packing list: 0.08 for 3.2 ÷ 4 gets its own note');
  for(const v of ['0.8','0.08','0.9','0.09'])await t.answer(TB,v);
  ok(await t.job('j2'),'job 2 done (0.8, 0.08, 0.9, 0.09)');
  await t.nextStation();
  const t2=await t.playWin('proof',true);ok(t2&&/Ana/.test(t2),'window "proof" ends with the written job');
  const FX=M('fix');await t.center(FX);
  await t.shBreak(FX,'w',4);ok(await t.shCount(FX,'t')===48,'Fix: four wholes broken: 48 tenths');
  await t.shRound(FX,'t',6);
  await t.answer(FX,'0.06');ok(/Ana/.test(await t.msg(FX)),'the claimed 0.06 is answered');
  await t.answer(FX,'0.6');await t.answer(FX,'4.8');ok(await t.job('j3'),'job 3 done (0.6 kg, checked 8 × 0.6 = 4.8)');
  await p.locator(FX).screenshot({path:t.OUT+'/fix.png'});
  ok(await t.write('journal-fix','Ana wrote 0.06, which is hundredths and too small: 8 × 0.06 is only 0.48. 4.8 is 48 tenths, so each cake gets 6 tenths, 0.6. Check: 8 × 0.6 = 4.8.')===2,'fix box: both chips light');
  // ══ Show What You Know ══
  await t.tab('assignment');
  for(const [id,v] of [['1a','0.09'],['1b','0.36'],['2a','0.3'],['2b','2.4 ÷ 8 = 0.3']])await p.fill('#ans-'+id,v);
  const BN=M('bonus');await t.answer(BN,'0.3');await t.answer(BN,'0.6');
  ok(await p.$$eval(BN+' .u13-ask input',x=>x.every(e=>e.disabled)),'bonus: 0.3 then 0.6');
  const PV=M('prove');await t.center(PV);await t.shBreak(PV,'w');await t.shRound(PV,'t',2);
  await t.answer(PV,'0.02');ok(/6 × 0\.02/.test(await t.msg(PV)),'0.02 is answered by multiplying back');
  await t.answer(PV,'0.2');await t.answer(PV,'1.2');ok(await p.$$eval(PV+' .u13-ask input',x=>x.every(e=>e.disabled)),'Prove It: 0.2, checked');
  ok(await t.write('journal-prove','I had to break the whole into 10 tenths, so there were 12 tenths. Each bag got 2 tenths, 0.2. Check: 6 × 0.2 = 1.2, so Leo is wrong, it can be done.')===3,'prove box: all three chips light');
  const t3=await t.playWin('wrap',true);ok(t3&&/long division/.test(t3),'window "wrap" ends looking ahead');
  t.afterReload=async()=>{ok(await p.$eval('#ans-1a',e=>e.value==='0.09'),'reload: the Show What You Know boxes restore');
    ok(await bag('[data-mk-model="fix"]',7,'t')===6,'reload: the Fix bags restore');};
});

// 4.14.01 play-through: the three mint windows, the Group Builder (Think, Your Turn, Fix, Prove) moved by hand, the price
// board, mistakes answered with their own notes, SWYK boxes, bonus, guide, reload, phone.
// node tools/sparkle/lessons/14-01/play.js   (screenshots -> tools/sparkle/out/14-01/)
require('../../test/u13play.js').run('14-01','math-lesson-4-14-01-multiplying-tenths-hundredths.html',async(t)=>{
  const {p,ok,M}=t;
  // ══ Warm-Up ══
  const t1=await t.playWin('weights',true);
  ok(t1&&/0\.6 kg/.test(t1)&&/3 batches/.test(t1),'window "weights" ends with the written job');
  ok(!!JSON.parse(await p.evaluate(()=>localStorage.getItem('g4-4-14-01-predict'))||'{}').id,'weights window: the prediction is saved');
  ok(/Picture Simon Stevin/.test(await p.evaluate(()=>JSON.stringify(CW_DATA.windows.weights.script))),'the visit is pictured, not claimed');
  const TH=M('think');await t.center(TH);
  ok((await p.$$(TH+' .gb-plate')).length===3,'Think: three batches');
  await t.drag(TH+' .pt-sup [data-drag="sup"][data-p="t"]',TH+' .gb-plate[data-i="2"] h6');
  ok(/Build batch 1 first/.test(await t.msg(TH)),'a piece dropped on batch 3 is refused with a note');
  await t.gbPut(TH,'t',5);
  await t.drag(TH+' .gb-plate[data-i="0"] .gb-grip',TH+' .gb-plate[data-i="1"]');
  ok(/How many tenths is that/.test(await t.msg(TH)),'copying a wrong batch 1 (5 tenths) is refused: '+(await t.msg(TH)).slice(0,70));
  await t.drag(TH+' .gb-plate[data-i="0"] .gb-grip',TH+' .gb-matwrap h6');
  ok(/Fill every batch first/.test(await t.msg(TH)),'the mat waits until every batch is filled');
  await t.gbPut(TH,'t',1);await t.gbCopy(TH);
  ok((await p.$$(TH+' .gb-plate.empty')).length===0,'batch 1 copied onto the other two');
  ok((await p.$$eval(TH+' .gb-plate .gb-t',x=>x.length))===18,'18 tenth pieces on the three batches');
  await t.gbMat(TH);
  ok((await p.$$eval(TH+' .pt-col[data-p="t"] .pt-slot.on',x=>x.length))===18,'every batch on the mat: 18 tenths');
  ok(/Trade before you read/.test(await t.msg(TH)),'the mat asks for the trade before the answer');
  ok((await p.$$(TH+' .u13-ask')).length===0,'no answer box until the mat is traded');
  await t.trade(TH,'t');
  ok((await p.$$eval(TH+' .pt-col[data-p="w"] .pt-whole',x=>x.length))===1&&(await p.$$eval(TH+' .pt-col[data-p="t"] .pt-slot.on',x=>x.length))===8,'traded: 1 whole and 8 tenths');
  ok(!/1\.8/.test(await p.textContent(TH+' .u13-count')),'the tool never writes the decimal');
  await t.answer(TH,'0.18');ok(/hundredths/.test(await t.msg(TH)),'0.18 gets its own note: '+(await t.msg(TH)).slice(0,60));
  await t.answer(TH,'1.8');ok(await t.job('j1'),'job 1 done (1.8 kg)');
  await p.waitForTimeout(900);ok(await p.$eval('.cw-same36',e=>!e.hidden),'the payoff appears after the Think');
  ok(/Before you built/.test(await p.textContent('.cw-same36')),'Stevin comes back to the prediction');
  await p.locator(TH).screenshot({path:t.OUT+'/think.png'});
  ok(await t.write('journal-notice','I notice three plates and each batch has the same sugar, 0.6 kg. I wonder if all five make more than one whole kilogram.')===2,'notice box: both chips light');
  ok(await t.hints('#mk-think',3)===3,'Think hint ladder: 3 rungs');
  await p.fill(M('mental')+' .mm-p[data-i="0"] input','48');await p.click(M('mental')+' .mm-p[data-i="0"] button');
  ok(await p.$eval(M('mental')+' .mm-p[data-i="0"]',e=>e.classList.contains('ok')),'Mental Math: 4 × 12 = 48 accepted');
  ok((await p.$$(M('mental')+' .mm-p')).length===3,'Mental Math: 3 problems');
  // ══ Lesson ══
  await t.tab('learn');
  ok(JSON.stringify(await p.$$eval('.cw-station',x=>x.map(e=>!e.hidden)))==='[true,false,false]','Lesson: only station 1 shows at first');
  const GD=M('guided');await t.gb(GD,{h:3});
  ok((await p.$$(GD+' .gb-plate')).length===8,'Your Turn: eight muffin cups');
  ok((await p.$$eval(GD+' .pt-col[data-p="t"] .pt-slot.on',x=>x.length))===2&&(await p.$$eval(GD+' .pt-col[data-p="h"] .pt-slot.on',x=>x.length))===4,'Your Turn: 24 hundredths traded to 2 tenths 4 hundredths');
  await t.answer(GD,'2.4');ok(/two whole/.test(await t.msg(GD)),'2.4 gets its own note');
  await t.answer(GD,'0.24');ok(await p.$$eval(GD+' .u13-ask input',x=>x.every(e=>e.disabled)),'Your Turn: 0.24 kg accepted');
  ok(/<b>not<\/b> 0\.18/.test(await p.innerHTML('#mk-key')),'rules card warns about 0.18');
  ok(/0\.6 × 3/.test(await p.textContent('#mk-key')),'rules card says the factors both ways');
  await t.nextStation();
  const TB=M('table');await t.center(TB);
  await t.answer(TB,'0.36');ok(/36 tenths/.test(await t.msg(TB)),'price board: 0.36 for 6 × 0.6 gets its own note');
  for(const v of ['3.6','0.36','3.5','0.35'])await t.answer(TB,v);
  ok(await t.job('j2'),'job 2 done (3.6, 0.36, 3.5, 0.35)');
  await p.locator('#mk-worked').screenshot({path:t.OUT+'/study.png'});
  await t.nextStation();
  const t2=await t.playWin('proof',true);ok(t2&&/Ana/.test(t2),'window "proof" ends with the written job');
  const FX=M('fix');await t.gb(FX,{t:2});
  await t.answer(FX,'0.12');ok(/Ana/.test(await t.msg(FX)),'the claimed 0.12 is answered');
  await t.answer(FX,'1.2');ok(await t.job('j3'),'job 3 done (1.2 kg)');
  await p.locator(FX).screenshot({path:t.OUT+'/fix.png'});
  ok(await t.write('journal-fix','Ana wrote 0.12, which is 12 hundredths, too small. 6 groups of 2 tenths is 12 tenths, so she needs 1.2 kg, one whole and 2 tenths.')===2,'fix box: both chips light');
  // ══ Show What You Know ══
  await t.tab('assignment');
  for(const [id,v] of [['1a','3.2'],['2a','0.45'],['2b','9 × 0.05 = 0.45']])await p.fill('#ans-'+id,v);
  const BN=M('bonus');await t.answer(BN,'2.8');await t.answer(BN,'0.2');
  ok(await p.$$eval(BN+' .u13-ask input',x=>x.every(e=>e.disabled)),'bonus: 2.8 then 0.2');
  const PV=M('prove');await t.gb(PV,{t:9});
  ok((await p.$$eval(PV+' .pt-col[data-p="w"] .pt-whole',x=>x.length))===2,'Prove It: 27 tenths traded twice');
  await t.answer(PV,'0.27');ok(/Leo/.test(await t.msg(PV)),'Leo\'s 0.27 is answered');
  await t.answer(PV,'2.7');ok(await p.$$eval(PV+' .u13-ask input',x=>x.every(e=>e.disabled)),'Prove It: 2.7');
  ok(await t.write('journal-prove','I built 3 plates with 9 tenths each, 27 tenths on the mat. That is 2 wholes and 7 tenths, 2.7. Leo is wrong because 0.27 is hundredths, too small.')===3,'prove box: all three chips light');
  const t3=await t.playWin('wrap',true);ok(t3&&/whole ones/.test(t3),'window "wrap" ends looking ahead');
  t.afterReload=async()=>{ok(await p.$eval('#ans-2a',e=>e.value==='0.45'),'reload: the Show What You Know boxes restore');
    ok((await p.$$eval('[data-mk-model="think"] .pt-col[data-p="t"] .pt-slot.on',x=>x.length))===8,'reload: the Think mat restores');
    ok(await p.$$eval('[data-mk-model="think"] .u13-ask input',x=>x.length===1&&x.every(e=>e.disabled)),'reload: the Think answer restores');};
});

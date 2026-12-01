// 4.13.01 play-through: the three print-shop windows, the Punch Pitcher (Think, Your Turn, Fix, Prove), the punch table
// in columns, mistakes answered with their own notes, SWYK boxes, bonus, guide, reload, phone.
// node tools/sparkle/lessons/13-01/play.js   (screenshots -> tools/sparkle/out/13-01/)
require('../../test/u13play.js').run('13-01','math-lesson-4-13-01-adding-subtracting-tenths.html',async(t)=>{
  const {p,ok,M}=t;
  // ══ Warm-Up ══
  const t1=await t.playWin('casks',true);
  ok(t1&&/0\.3 L/.test(t1)&&/0\.4 L/.test(t1),'window "casks" ends with the written job');
  ok(!!JSON.parse(await p.evaluate(()=>localStorage.getItem('g4-4-13-01-predict'))||'{}').id,'casks window: the prediction is saved');
  const TH=M('think');await t.center(TH);
  ok((await p.$$(TH+' .pp-jug'))?.length===1,'Think: one working pitcher');
  ok((await p.$$eval(TH+' .pp-band.on',x=>x.length))===3,'Think: the pitcher starts with 3 bands');
  await t.pour(TH,'work');ok(/pours IN/.test(await t.msg(TH)),'pouring out in an add round is refused with a note');
  await t.pour(TH,'jug');ok(/more than the round/.test(await t.msg(TH)),'a whole liter is refused (only 0.4 L to pour)');
  await t.pour(TH,'cup',5);ok(/poured/.test(await t.msg(TH)),'a fifth tenth is refused (the round is poured)');
  ok((await p.$$eval(TH+' .pp-band.on',x=>x.length))===7,'4 tenths poured: 7 bands');
  ok(!/0\.7/.test(await p.textContent(TH+' .u13-count')),'the pitcher never writes the decimal');
  await t.answer(TH,'0.07');ok(/hundredths/.test(await t.msg(TH)),'0.07 gets its own note: '+(await t.msg(TH)).slice(0,60));
  await t.answer(TH,'0.7');ok(await t.job('j1'),'job 1 done (0.7 L)');
  await p.waitForTimeout(900);ok(await p.$eval('.cw-same36',e=>!e.hidden),'the payoff appears after the Think');
  ok(/Before you poured/.test(await p.textContent('.cw-same36')),'Stevin comes back to the prediction');
  await p.locator(TH).screenshot({path:t.OUT+'/think.png'});
  ok(await t.write('journal-notice','I notice the pitcher has ten bands and three are full of orange juice. I wonder if the juice will fill more than one liter.')===2,'notice box: both chips light');
  ok(await t.hints('#mk-think',3)===3,'Think hint ladder: 3 rungs');
  await p.fill(M('mental')+' .mm-p[data-i="0"] input','77');await p.click(M('mental')+' .mm-p[data-i="0"] button');
  ok(await p.$eval(M('mental')+' .mm-p[data-i="0"]',e=>e.classList.contains('ok')),'Mental Math: 32 + 45 = 77 accepted');
  ok((await p.$$(M('mental')+' .mm-p')).length===3,'Mental Math: 3 problems');
  // ══ Lesson ══
  await t.tab('learn');
  ok(JSON.stringify(await p.$$eval('.cw-station',x=>x.map(e=>!e.hidden)))==='[true,false,false]','Lesson: only station 1 shows at first');
  const GD=M('guided');await t.center(GD);
  await t.pour(GD,'jug');await t.pour(GD,'cup',6);
  ok((await p.$$eval(GD+' .pp-jug.full',x=>x.length))===5,'Your Turn: five full pitchers');
  await t.answer(GD,'4.7');ok(/whole liter/.test(await t.msg(GD)),'4.7 (forgot the liter) gets its own note');
  await t.answer(GD,'5.7');ok(/5\.7/.test(await t.msg(GD)),'Your Turn: 5.7 L accepted');
  ok(/not<\/b> 0\.07|not 0\.07|<b>not<\/b>/.test(await p.innerHTML('#mk-key')),'rules card warns about 0.07');
  await t.nextStation();
  const TB=M('table');
  const cols=await p.$$(TB+' .cf');ok(cols.length===2,'Job 2: two column forms');
  ok((await p.$$(TB+' .cf-d[data-r="a"][data-drag]')).length===1,'subtraction column: the top ones digit can be dragged to break it');
  await t.column(TB+' > div:nth-of-type(1)',[],'87');
  await t.column(TB+' > div:nth-of-type(2)',[],'45');
  ok(await t.job('j2'),'job 2 done (8.7 and 4.5)');
  await p.locator('#mk-table').screenshot({path:t.OUT+'/table.png'});
  await t.nextStation();
  const t2=await t.playWin('proof',true);ok(t2&&/Ana/.test(t2),'window "proof" ends with the written job');
  const FX=M('fix');await t.center(FX);
  await t.pour(FX,'cup',5);await t.answer(FX,'0.07');ok(/Ana/.test(await t.msg(FX)),'the claimed 0.07 is answered');
  await t.answer(FX,'0.7');ok(await t.job('j3'),'job 3 done (0.7 L)');
  ok(await t.write('journal-fix','Ana wrote 0.07 which is seven hundredths, just drops. The pitcher shows seven of ten bands, so it is seven tenths, 0.7.')===2,'fix box: both chips light');
  // ══ Show What You Know ══
  await t.tab('assignment');
  for(const [id,v] of [['1a','6.7'],['2a','5.2'],['2b','8.6 − 3.4 = 5.2']])await p.fill('#ans-'+id,v);
  const BN=M('bonus');await t.answer(BN,'5.5');await t.answer(BN,'4.3');
  ok(await p.$$eval(BN+' .u13-ask input',x=>x.every(e=>e.disabled)),'bonus: 5.5 then 4.3');
  const PV=M('prove');await t.center(PV);await t.pour(PV,'cup',4);await t.answer(PV,'0.6');
  ok(await p.$$eval(PV+' .u13-ask input',x=>x.every(e=>e.disabled)),'Prove It: 0.6 L');
  ok(await t.write('journal-prove','I poured 0.2 and then 0.4, so six bands are full. That is 0.6, six tenths. Leo is wrong because 0.06 is hundredths, just tiny drops.')===3,'prove box: all three chips light');
  const t3=await t.playWin('wrap',true);ok(t3&&/ten or more/.test(t3),'window "wrap" ends looking ahead');
  t.afterReload=async()=>{ok(await p.$eval('#ans-2a',e=>e.value==='5.2'),'reload: the Show What You Know boxes restore');
    ok(await p.$$eval('[data-mk-model="table"] input[data-ans]',x=>x.every(e=>e.value!=='')),'reload: the column answers restore');};
});

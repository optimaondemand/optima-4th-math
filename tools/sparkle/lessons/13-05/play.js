// 4.13.05 play-through: the three print-shop windows, the coin mat in take mode linked to the column (Think, Your Turn,
// Fix, Prove: pay refused until the dollar and a dime are broken), Atlas's pairs, SWYK boxes, bonus, guide, reload, phone.
// node tools/sparkle/lessons/13-05/play.js   (screenshots -> tools/sparkle/out/13-05/)
require('../../test/u13play.js').run('13-05','math-lesson-4-13-05-subtracting-from-1-and-0-1.html',async(t)=>{
  const {p,ok,M}=t;
  const TOPS=['0','10','9','10'];
  async function twoBreaks(R,t1,h1){
    await t.brk(R,'w');await t.brk(R,'t');
    await t.takeOut(R,'h',h1);if(t1)await t.takeOut(R,'t',t1);}
  const t1=await t.playWin('coin',true);
  ok(t1&&/0\.35/.test(t1),'window "coin" ends with the written job');
  ok(!!JSON.parse(await p.evaluate(()=>localStorage.getItem('g4-4-13-05-predict'))||'{}').id,'coin window: the prediction is saved');
  const TH=M('think');await t.center(TH);
  ok((await p.$$(TH+' .pt-mat .pt-dime')).length===0&&(await p.$$(TH+' .pt-mat .pt-penny')).length===0,'Think: the mat starts with one dollar only');
  ok(/Drag 1 dollar onto this column/.test(await p.textContent(TH+' .pt-col[data-p="t"]')),'no dimes yet: the dimes column says to break the dollar');
  await t.brk(TH,'w');await t.takeOut(TH,'h');
  ok(/Drag 1 dime onto this column/.test(await p.textContent(TH+' .pt-col[data-p="h"]')),'no pennies yet: the pennies column says to break a dime');
  await t.brk(TH,'t');
  ok((await p.$$(TH+' input[data-top]')).length===4,'two breaks open four new-digit boxes (ones; tenths twice; hundredths)');
  await t.takeOut(TH,'h',5);await t.takeOut(TH,'t',3);
  ok(!/0\.65/.test(await p.textContent(TH+' .u13-tray')),'the mat never writes the decimal');
  await t.column(TH,TOPS,'075');ok(/9 dimes/.test(await t.msg(TH+' .u13-col')),'0.75 (took tenths from 10) gets its own note');
  await t.column(TH,TOPS,'065');ok(await t.job('j1'),'job 1 done (0.65)');
  await p.waitForTimeout(900);ok(/Before you paid/.test(await p.textContent('.cw-same36')),'Stevin comes back to the prediction');
  await p.locator(TH).screenshot({path:t.OUT+'/think.png'});
  ok(await t.write('journal-notice','I notice Mia has one whole dollar and no dimes or pennies. I wonder how she can pay 0.35 and get change.')===2,'notice box: both chips light');
  ok(await t.hints('#mk-think',3)===3,'Think hint ladder: 3 rungs');
  await p.fill(M('mental')+' .mm-p[data-i="0"] input','55');await p.click(M('mental')+' .mm-p[data-i="0"] button');
  ok(await p.$eval(M('mental')+' .mm-p[data-i="0"]',e=>e.classList.contains('ok')),'Mental Math: 45 + 55 = 100 accepted');
  await t.tab('learn');
  const GD=M('guided');await t.center(GD);await twoBreaks(GD,1,8);
  await t.column(GD,TOPS,'092');ok(/9 dimes/.test(await t.msg(GD+' .u13-col')),'0.92 gets its own note');
  await t.column(GD,TOPS,'082');ok(/0\.82/.test(await t.msg(GD+' .u13-col')),'Your Turn: 0.82');
  await t.nextStation();
  const PT=M('pattern');
  await t.answer(PT,'0.87');ok(/tenths make 9/.test(await t.msg(PT)),'0.87 gets its own note');
  for(const v of ['0.77','0.19','0.1','0.09'])await t.answer(PT,v);
  ok(await t.job('j2'),'job 2 done (Atlas\'s pairs)');
  await p.locator('#mk-pattern').screenshot({path:t.OUT+'/pattern.png'});
  await t.nextStation();
  const t2=await t.playWin('note',true);ok(t2&&/Ana/.test(t2),'window "note" ends with the written job');
  const FX=M('fix');await t.center(FX);await twoBreaks(FX,4,3);
  await t.column(FX,TOPS,'067');ok(/Ana/.test(await t.msg(FX+' .u13-col')),'0.67 (Ana\'s answer) gets its own note');
  await t.column(FX,TOPS,'057');ok(await t.job('j3'),'job 3 done (0.57)');
  ok(await t.write('journal-fix','Ana took each digit from ten and got 0.67. She forgot one tenth was broken, so 9 tenths are left: 9 − 4 = 5. The change is 0.57.')===2,'fix box: both chips light');
  await t.tab('assignment');
  for(const [id,v] of [['1a','0.05'],['2a','0.85'],['2b','0.15 + 0.85 = 1']])await p.fill('#ans-'+id,v);
  const BN=M('bonus');await t.answer(BN,'0.06');await t.answer(BN,'0.16');
  ok(await p.$$eval(BN+' .u13-ask input',x=>x.every(e=>e.disabled)),'bonus: 0.06 and 0.16');
  const PV=M('prove');await t.center(PV);await twoBreaks(PV,2,4);
  await t.column(PV,TOPS,'086');ok(/Jo/.test(await t.msg(PV+' .u13-col')),'0.86 (Jo\'s answer) gets its own note');
  await t.column(PV,TOPS,'076');ok(/0\.76/.test(await t.msg(PV+' .u13-col')),'Prove It: 0.76');
  ok(await t.write('journal-prove','I broke the dollar into 10 dimes and one dime into 10 pennies. That left 9 dimes, not 10, so the change is 0.76.')===3,'prove box: all three chips light');
  const t3=await t.playWin('wrap',true);ok(t3&&/Next/.test(t3),'window "wrap" ends looking ahead');
  t.afterReload=async()=>{ok(await p.$eval('#ans-2a',e=>e.value==='0.85'),'reload: the Show What You Know boxes restore');};
});

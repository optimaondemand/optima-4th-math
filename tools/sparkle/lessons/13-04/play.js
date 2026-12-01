// 4.13.04 play-through: the three print-shop windows, the Coin Mat linked to the column (Think, Your Turn with two trades,
// Fix, Prove), the ledger (tenths + hundredths on the board, fill the 0), SWYK boxes, bonus, guide, reload, phone.
// node tools/sparkle/lessons/13-04/play.js   (screenshots -> tools/sparkle/out/13-04/)
require('../../test/u13play.js').run('13-04','math-lesson-4-13-04-adding-hundredths.html',async(t)=>{
  const {p,ok,M}=t;
  const t1=await t.playWin('purse',true);
  ok(t1&&/0\.42/.test(t1),'window "purse" ends with the written job');
  ok(!!JSON.parse(await p.evaluate(()=>localStorage.getItem('g4-4-13-04-predict'))||'{}').id,'purse window: the prediction is saved');
  const TH=M('think');await t.center(TH);
  ok((await p.$$(TH+' .pt-mat .pt-dime')).length===3&&(await p.$$(TH+' .pt-mat .pt-penny')).length===5,'Think: the mat starts with 3 dimes and 5 pennies');
  ok(await p.$eval(TH+' .pt-col[data-p="t"] .pt-pic',e=>!!e),'the dimes column is headed by the tenth picture');
  await t.put(TH,'h',2);ok((await p.$$(TH+' .pt-sup .pt-penny')).length===0,'the purse holds only the 2 pennies to put in');
  await t.put(TH,'t',4);
  ok(!/0\.77/.test(await p.textContent(TH+' .u13-count')),'the mat never writes the decimal');
  await t.column(TH,['',''],'077');ok(await t.job('j1'),'job 1 done (0.77)');
  await p.waitForTimeout(900);ok(/Before you counted/.test(await p.textContent('.cw-same36')),'Stevin comes back to the prediction');
  await p.locator(TH).screenshot({path:t.OUT+'/think.png'});
  ok(await t.write('journal-notice','I notice Ana has 3 dimes and 5 pennies and the coins are like tenths. I wonder if it will be more than a dollar.')===2,'notice box: both chips light');
  ok(await t.hints('#mk-think',3)===3,'Think hint ladder: 3 rungs');
  await p.fill(M('mental')+' .mm-p[data-i="0"] input','75');await p.click(M('mental')+' .mm-p[data-i="0"] button');
  ok(await p.$eval(M('mental')+' .mm-p[data-i="0"]',e=>e.classList.contains('ok')),'Mental Math: 47 + 28 = 75 accepted');
  await t.tab('learn');
  const GD=M('guided');await t.center(GD);
  await t.put(GD,'h',2);await t.trade(GD,'h');await t.put(GD,'h',3);
  await t.put(GD,'t',5);await t.trade(GD,'t');await t.put(GD,'t',2);await t.put(GD,'w');
  ok((await p.$$(GD+' input[data-top]')).length===2,'Your Turn: two trades open two carry boxes');
  await t.column(GD,['1','1'],'323');ok(/1 to the ones/.test(await t.msg(GD+' .u13-col')),'3.23 (lost the carried dollar) gets its own note');
  await t.column(GD,['1','1'],'423');ok(/4\.23/.test(await t.msg(GD+' .u13-col')),'Your Turn: 4.23');
  await t.nextStation();
  const LG=M('ledger'),A=LG+' > div:nth-of-type(1)',B=LG+' > div:nth-of-type(2)';await t.center(A);
  await p.click(A+' .hb-sq[data-i="71"]');await p.waitForTimeout(250);
  ok((await p.$$eval(A+' .hb-sq.col',x=>x.length))===70,'line 1: seven full columns turn the rod blue');
  for(const v of ['72','0.72']){const r=await p.$$(A+' .hb-ask');for(const row of r){const i=await row.$('input');if(await i.isDisabled())continue;await i.fill(v);await (await row.$('button')).click();await p.waitForTimeout(150);break;}}
  await t.column(B,['',''],'185',['']);ok(/0/.test(await t.msg(B)),'line 2: the empty 0 box is caught');
  await t.column(B,['',''],'185',['0']);
  ok(await t.job('j2'),'job 2 done (0.72 and 1.85)');
  await p.locator('#mk-ledger').screenshot({path:t.OUT+'/ledger.png'});
  await t.nextStation();
  const t2=await t.playWin('note',true);ok(t2&&/Leo/.test(t2),'window "note" ends with the written job');
  const FX=M('fix');await t.center(FX);
  await t.put(FX,'t',5);
  await t.column(FX,['',''],'034',['0']);ok(/Leo/.test(await t.msg(FX+' .u13-col')),'0.34 (Leo\'s answer) gets its own note');
  await t.column(FX,['',''],'079',['0']);ok(await t.job('j3'),'job 3 done (0.79)');
  ok(await t.write('journal-fix','Leo added the 5 to the pennies, the hundredths, so he got 0.34. But 0.5 is 5 dimes, tenths. Line up the points and write 0.50: 0.79.')===2,'fix box: both chips light');
  await t.tab('assignment');
  for(const [id,v] of [['1a','0.83'],['2a','1.13']])await p.fill('#ans-'+id,v);
  const BN=M('bonus');await t.answer(BN,'1.50');await t.answer(BN,'1.59');
  ok(await p.$$eval(BN+' .u13-ask input',x=>x.every(e=>e.disabled)),'bonus: 1.50 and 1.59');
  const PV=M('prove');await t.center(PV);await t.put(PV,'h',3);await t.trade(PV,'h');await t.put(PV,'h',3);await t.put(PV,'t',2);
  await t.column(PV,['1',''],'063');ok(/0\.63/.test(await t.msg(PV+' .u13-col')),'Prove It: 0.63');
  ok(await t.write('journal-prove','The pennies made 13, so I traded ten pennies for a dime. That gave one more dime in the tenths, 6 dimes, so 0.63. Starting with tenths she would have to go back and change them.')===3,'prove box: all three chips light');
  const t3=await t.playWin('wrap',true);ok(t3&&/change/.test(t3),'window "wrap" ends looking ahead');
  t.afterReload=async()=>{ok(await p.$eval('#ans-2a',e=>e.value==='1.13'),'reload: the Show What You Know boxes restore');};
});

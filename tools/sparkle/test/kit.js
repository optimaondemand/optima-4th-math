// Plays every kit tool on tools/sparkle/kit-demo.html by tap AND drag. node tools/sparkle/test/kit.js
const H=require('./harness.js');const path=require('path');
(async()=>{const {b,p,errs}=await H('tools/sparkle/kit-demo.html',1150,900);let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?'ok   ':'FAIL ')+m);};
const HAND=require('./hand.js')(p);
const drag=async(src,dst)=>{const a=await p.$(src);await a.scrollIntoViewIfNeeded();const r=await a.boundingBox();const t=await p.$(dst);await t.scrollIntoViewIfNeeded();const q=await t.boundingBox();
  await p.mouse.move(r.x+r.width/2,r.y+r.height/2);await p.mouse.down();await p.mouse.move(r.x+r.width/2+10,r.y+r.height/2+10,{steps:3});await p.mouse.move(q.x+q.width/2,q.y+q.height/2,{steps:8});await p.mouse.up();await p.waitForTimeout(100);};
// two-unit mat: build by tap + drag, copy, trade both ways
await p.click('#d-um .ok-tray .ok-disc[data-p="100"]');for(let i=0;i<5;i++)await p.click('#d-um .ok-tray .ok-disc[data-p="10"]');for(let i=0;i<4;i++)await p.click('#d-um .ok-tray .ok-disc[data-p="1"]');
await drag('#d-um .ok-tray .ok-disc[data-p="1"]','#d-um .ok-col[data-p="1"]');
ok((await p.$eval('#d-um .ok-sym',e=>e.textContent)).includes('1 m 55 cm'),'unit mat: built 1 m 55 cm (tap + drag)');
ok(!(await p.$('#d-um .ok-add, #d-um .ok-colbtns .ok-btn')),'unit mat: no add, trade or break buttons (Dec 2026: by hand)');await HAND.addCard('#d-um');ok((await p.$eval('#d-um .ok-sym',e=>e.textContent)).includes('2 m 110 cm'),'unit mat: add copies the shelf, shows 2 m 110 cm + regroup warning');
ok((await p.$eval('#d-um .ok-sym',e=>e.textContent)).includes('Trade'),'unit mat: warns when small unit is 1 m or more');
await HAND.discTo('#d-um','.ok-col[data-p="1"]','.ok-col[data-p="10"]',10);await HAND.discTo('#d-um','.ok-col[data-p="10"]','.ok-col[data-p="100"]',10);
ok((await p.$eval('#d-um .ok-sym',e=>e.textContent)).includes('3 m 10 cm'),'unit mat: ten discs at a time into the bundle rings give 3 m 10 cm');
ok((await p.$eval('#d-um .ok-do',e=>e.textContent)).includes('Done'),'unit mat: steps done');
// trade mat (rate 12): build by tap + drag, take away, break 1 into 12, trade back
for(let i=0;i<15;i++)await p.click('#d-sc .ok-tray .ok-wt[data-k="small"]');await drag('#d-sc .ok-tray .ok-wt[data-k="small"]','#d-sc .ok-plat');
ok(await p.$$eval('#d-sc .ok-plat .ok-wt',x=>x.length)===16&&!!(await p.$('#d-sc .ok-scale-ask form')),'scale: 15 taps + 1 drag = 16 oz weights; the answer form appears at the target');
await p.click('#d-sc .ok-tray .ok-wt[data-k="small"]');ok(await p.$$eval('#d-sc .ok-plat .ok-wt',x=>x.length)===16,'scale: past the 1 lb mark is refused');
await p.fill('#d-sc .ok-scale-ask input','10');await p.click('#d-sc .ok-scale-ask button');ok((await p.$eval('#d-sc .ok-msg',e=>e.textContent)).length>0,'scale: a wrong answer gets a hint');
await p.fill('#d-sc .ok-scale-ask input','16');await p.click('#d-sc .ok-scale-ask button');ok(!!(await p.$('#d-sc .ok-next')),'scale: 1 lb = 16 oz, next round');
await p.click('#d-sc .ok-next');ok(!!(await p.$('#d-sc .ok-plat .ok-item'))&&!(await p.$eval('#d-sc .ok-sym',e=>e.textContent)).includes('1 lb 7'),'scale: read round shows the item, the reading stays hidden');
{const I=await p.$$('#d-sc .ok-scale-ask input');await I[0].fill('1');await I[1].fill('7');await p.click('#d-sc .ok-scale-ask button');}
await p.click('#d-sc .ok-next');await p.click('#d-sc .ok-tray .ok-wt[data-k="big"]');for(let i=0;i<3;i++)await p.click('#d-sc .ok-tray .ok-wt[data-k="small"]');
ok((await p.$eval('#d-sc .ok-sym',e=>e.textContent)).includes('1 lb 3 oz')&&await p.$$eval('#d-sc .ok-ghost-n',x=>x.length)===1,'scale: compare round builds 1 lb 3 oz with a ghost needle');
await p.click('#d-sc .ok-plat .ok-wt[data-k="small"]');ok(true,'scale: tap a weight on the platform');
for(let i=0;i<3;i++)await p.click('#d-tm .ok-tray .ok-disc[data-k="big"]');await p.click('#d-tm .ok-tray .ok-disc[data-k="small"]');await drag('#d-tm .ok-tray .ok-disc[data-k="small"]','#d-tm .ok-col[data-k="small"]');
ok((await p.$eval('#d-tm .ok-sym',e=>e.textContent)).includes('3 ft 2 in')&&(await p.$eval('#d-tm .ok-sym',e=>e.textContent)).includes('38 in'),'trade mat: built 3 ft 2 in = 38 in (tap + drag)');
await drag('#d-tm .ok-col[data-k="big"] .ok-well .ok-disc','#d-tm .ok-zone');ok(await p.$eval('#d-tm .ok-ztot',e=>e.textContent.includes('1 ft 0 in')),'trade mat: dragged 1 ft into the take-away box');
await HAND.discTo('#d-tm','.ok-col[data-k="small"]','.ok-zone',2);
ok(await p.$eval('#d-tm .ok-col[data-k="small"] .ok-count',e=>e.textContent==='0'),'trade mat: 2 inches taken, none left');
await drag('#d-tm .ok-col[data-k="big"] .ok-well .ok-disc','#d-tm .ok-col[data-k="small"]');ok(await p.$eval('#d-tm .ok-col[data-k="small"] .ok-count',e=>e.textContent==='12'),'trade mat: drag 1 ft onto the inches column breaks it into 12 in');
await HAND.discTo('#d-tm','.ok-col[data-k="small"]','.ok-zone',6);
ok((await p.$eval('#d-tm .ok-do',e=>e.textContent)).includes('Done')&&(await p.$eval('#d-tm .ok-sym',e=>e.textContent)).includes('1 ft 6 in'),'trade mat: 3 ft 2 in − 1 ft 8 in = 1 ft 6 in, steps done');
await HAND.discTo('#d-tm','.ok-col[data-k="small"]','.ok-zone',1);ok((await p.$eval('#d-tm .ok-msg',e=>e.textContent)).includes('exactly'),'trade mat: taking more than the amount is refused');
await p.click('#d-tm .ok-reset');for(let i=0;i<12;i++)await p.click('#d-tm .ok-tray .ok-disc[data-k="small"]');ok((await p.$eval('#d-tm .ok-sym',e=>e.textContent)).includes('Trade'),'trade mat: 12 inches warns to trade');
await HAND.discTo('#d-tm','.ok-col[data-k="small"]','.ok-col[data-k="big"]',11);ok(/11 in the bundle ring/.test(await p.textContent('#d-tm .ok-msg')),'trade mat: 11 inches wait in the bundle ring');
await HAND.ringOut('#d-tm','.ok-col[data-k="big"]');ok(/bundle ring · 10/.test(await p.textContent('#d-tm .ok-ring')),'trade mat: one inch dragged back out of the ring');
await HAND.discTo('#d-tm','.ok-col[data-k="small"]','.ok-col[data-k="big"]',2);ok(await p.$eval('#d-tm .ok-col[data-k="big"] .ok-count',e=>e.textContent==='1'),'trade mat: the 12th inch closes the bundle: 12 in → 1 ft');
// stamps by drag
await drag('#d-stamps .mk-stamp[data-v="×12"]','#d-stamps .mk-sign[data-id="a"]');await drag('#d-stamps .mk-stamp[data-v="×3"]','#d-stamps .mk-sign[data-id="b"]');
ok(await p.$$eval('#d-stamps .mk-sign.ok',x=>x.length)===2,'stamps: both signs stamped by drag');
// bar model part-whole: wrong segment first, then tap+tap, then drag
const facts='#d-bm1 .bm-fact';await p.click(facts+'[data-i="1"]');await p.click('#d-bm1 .bm-seg[data-seg="p0"]');
ok((await p.$eval('#d-bm1 .ok-msg',e=>e.className)).includes('hint'),'bar model: wrong part gives a hint');
await p.click(facts+'[data-i="1"]');await p.click('#d-bm1 .bm-seg[data-seg="whole"]');
await drag(facts+'[data-i="3"]','#d-bm1 .bm-seg[data-seg="p0"]');
ok(await p.$('#d-bm1 .bm-q')!==null,'bar model: ? appears when every fact is placed');
await p.fill('#d-bm1 .bm-form input','1400');await p.click('#d-bm1 .bm-form button');ok((await p.$eval('#d-bm1 .ok-msg',e=>e.textContent)).includes('whole bar'),'bar model: common mistake gets its own hint');
await p.fill('#d-bm1 .bm-form input','600');await p.click('#d-bm1 .bm-form button');ok((await p.$eval('#d-bm1 .ok-msg',e=>e.className)).includes('good'),'bar model: right answer accepted');
// compare
await p.click('#d-bm2 .bm-fact[data-i="0"]');await p.click('#d-bm2 .bm-seg[data-seg="b0"]');await p.click('#d-bm2 .bm-fact[data-i="2"]');await p.click('#d-bm2 .bm-seg[data-seg="b1"]');
await p.fill('#d-bm2 .bm-form input','18');await p.click('#d-bm2 .bm-form button');ok((await p.$eval('#d-bm2 .ok-msg',e=>e.className)).includes('good'),'compare bar model solved');
// number bond
for(const v of ['45','2','250']){await p.fill('#d-nb .nb-c input','99');await p.click('#d-nb .nb-check');await p.fill('#d-nb .nb-c input',v);await p.click('#d-nb .nb-check');const n=await p.$('#d-nb .ok-next');if(n)await n.click();}
ok((await p.$eval('#d-nb .nb-eq',e=>e.textContent)).includes('250 = 200 + 50'),'number bond: three rounds');
// mixed-number splitter: split mode (too many wholes, wrong cut, take by tap + drag, two asks), group mode (mark off, leftover refused, raw, group, simplest)
const SP='#d-spl';ok(!(await p.$(`${SP} .ok-sp-add, ${SP} .ok-cut-btn`)),'splitter: no + 1 whole or Cut buttons');await HAND.wbarOn(SP,3);ok((await p.$eval(`${SP} .ok-msg`,e=>e.textContent)).includes('only 2 whole'),'splitter: a third whole foot is refused');
await HAND.snipParts(SP,4);ok((await p.$eval(`${SP} .ok-msg`,e=>e.textContent)).includes('bottom number'),'splitter: a wrong cut gets the hint');
await HAND.snipParts(SP,6);ok((await p.$eval(`${SP} .ok-sym`,e=>e.textContent)).includes('each part is 2 inches'),'splitter: 2 whole feet + 6 parts of 2 in');
for(const k of [0,1,2])await p.click(`${SP} .ok-part[data-k="${k}"]`);
{const A=await p.$(`${SP} .ok-part[data-k="3"]`);const Z=await p.$(`${SP} .ok-part[data-k="4"]`);const ra=await A.boundingBox(),rz=await Z.boundingBox();await p.mouse.move(ra.x+4,ra.y+ra.height/2);await p.mouse.down();await p.mouse.move(rz.x+rz.width-4,rz.y+rz.height/2,{steps:8});await p.mouse.up();}
ok((await p.$eval(`${SP} .ok-sym`,e=>e.textContent)).includes('5 of 6 parts')&&!!(await p.$(`${SP} .ok-sp-ask form`)),'splitter: tap + drag take 5 of 6; the first ask appears');
{const I=await p.$$(`${SP} .ok-sp-ask form input`);await I[0].fill('2');await I[1].fill('34');await p.click(`${SP} .ok-sp-ask form button`);}ok((await p.$eval(`${SP} .ok-msg`,e=>e.textContent)).includes('Only the fraction'),'splitter: 2 ft 34 in gets its hint');
{const I=await p.$$(`${SP} .ok-sp-ask form input`);await I[0].fill('2');await I[1].fill('10');await p.click(`${SP} .ok-sp-ask form button`);}ok(await p.$$eval(`${SP} .ok-sp-ask form`,x=>x.length)===1&&!!(await p.$(`${SP} .ok-sp-old`)),'splitter: 2 ft 10 in, the all-inches ask appears under it');
await p.fill(`${SP} .ok-sp-ask form input`,'34');await p.click(`${SP} .ok-sp-ask form button`);ok(!!(await p.$(`${SP} .ok-next`)),'splitter: 34 in, next round');await p.click(`${SP} .ok-next`);
await HAND.bracketHold(SP,7);ok(/held 7/.test(await p.textContent(`${SP} .ok-msg`)),'splitter group: a bracket of 7 inches is not a whole foot');await HAND.bracketWhole(SP,2);ok(!(await p.$(`${SP} .ok-bracket`))&&(await p.$eval(`${SP} .ok-sym`,e=>e.textContent)).includes('2 of 12'),'splitter group: 2 feet marked off, 2 of 12 inches left over');
{const I=await p.$$(`${SP} .ok-mixform input`);await I[0].fill('2');await I[1].fill('2');await I[2].fill('26');await p.click(`${SP} .ok-mixform button`);}ok((await p.$eval(`${SP} .ok-msg`,e=>e.textContent)).includes('bottom number is the whole'),'splitter group: 2 2/26 gets the whole-foot hint');
{const I=await p.$$(`${SP} .ok-mixform input`);await I[0].fill('2');await I[1].fill('2');await I[2].fill('12');await p.click(`${SP} .ok-mixform button`);}ok(!!(await p.$(`${SP} .ok-cutbtns .ok-scissors`)),'splitter group: 2 2/12 accepted, the scissors appear');
await HAND.snipGroups(SP,4);ok((await p.$eval(`${SP} .ok-msg`,e=>e.textContent)).includes('middle of a part'),'splitter group: parts of 4 refused');
await HAND.snipGroups(SP,2);{const I=await p.$$(`${SP} .ok-mixform input`);await I[0].fill('2');await I[1].fill('1');await I[2].fill('6');await p.click(`${SP} .ok-mixform button`);}ok((await p.$eval(`${SP} .ok-do`,e=>e.textContent)).includes('Done'),'splitter group: 2 1/6 ft, done');
// ribbon cutter: wrong cut hint, cut, tap + drag parts, ask; name mode: shade by drag, raw fraction, group, simplest form
const RB='#d-rib';await HAND.snipParts(RB,4);ok((await p.$eval(`${RB} .ok-msg`,e=>e.textContent)).includes('bottom number'),'ribbon: a wrong cut gets the hint');
await HAND.snipParts(RB,3);await HAND.snipMend(RB,8);ok(/same size yet/.test(await p.textContent(`${RB} .ok-msg`)),'ribbon: a mended cut leaves unequal parts');await HAND.snipAt(RB,8,12);ok(await p.$$eval(`${RB} .ok-part`,x=>x.length)===3&&(await p.$eval(`${RB} .ok-sym`,e=>e.textContent)).includes('each part is 4'),'ribbon: cut into 3 parts of 4 in');
await p.click(`${RB} .ok-part[data-k="0"]`);{const a=await p.$(`${RB} .ok-part[data-k="1"]`);const r=await a.boundingBox();await p.mouse.move(r.x+5,r.y+r.height/2);await p.mouse.down();await p.mouse.move(r.x+r.width-5,r.y+r.height/2,{steps:4});await p.mouse.up();}
ok((await p.$eval(`${RB} .ok-sym`,e=>e.textContent)).includes('2 of 3 parts')&&!!(await p.$(`${RB} .ok-ribbon-ask form`)),'ribbon: tap + drag take 2 of 3 parts; the ask appears');
await p.click(`${RB} .ok-part[data-k="2"]`);ok((await p.$eval(`${RB} .ok-msg`,e=>e.textContent)).includes('already'),'ribbon: a third part is refused (top number)');
await p.fill(`${RB} .ok-ribbon-ask input`,'4');await p.click(`${RB} .ok-ribbon-ask button`);ok((await p.$eval(`${RB} .ok-msg`,e=>e.textContent)).includes('one part'),'ribbon: 4 gets the mistake hint');
await p.fill(`${RB} .ok-ribbon-ask input`,'8');await p.click(`${RB} .ok-ribbon-ask button`);ok(!!(await p.$(`${RB} .ok-next`)),'ribbon: 8 in, next round');await p.click(`${RB} .ok-next`);
{const m0=await p.$(`${RB} .ok-mark[data-k="0"]`);const m5=await p.$(`${RB} .ok-mark[data-k="5"]`);const r0=await m0.boundingBox(),r5=await m5.boundingBox();await p.mouse.move(r0.x+3,r0.y+r0.height/2);await p.mouse.down();await p.mouse.move(r5.x+r5.width-3,r5.y+r5.height/2,{steps:12});await p.mouse.up();}
ok((await p.$eval(`${RB} .ok-sym`,e=>e.textContent)).includes('6 of 12 inches'),'ribbon name: drag shades 6 of 12 inches');
await p.click(`${RB} .ok-mark[data-k="7"]`);ok((await p.$eval(`${RB} .ok-msg`,e=>e.textContent)).includes('all 6'),'ribbon name: a 7th inch is refused');
{const I=await p.$$(`${RB} .ok-fracform input`);await I[0].fill('6');await I[1].fill('1');await p.click(`${RB} .ok-fracform button`);}ok((await p.$eval(`${RB} .ok-msg`,e=>e.textContent)).includes('bottom number is the whole'),'ribbon name: 6/1 gets the same-unit hint');
{const I=await p.$$(`${RB} .ok-fracform input`);await I[0].fill('6');await I[1].fill('12');await p.click(`${RB} .ok-fracform button`);}ok(!!(await p.$(`${RB} .ok-cutbtns .ok-scissors`)),'ribbon name: 6/12 accepted, the scissors appear');
await HAND.snipGroups(RB,4);ok((await p.$eval(`${RB} .ok-msg`,e=>e.textContent)).includes('middle of a part'),'ribbon name: parts of 4 refused (6 is not a multiple)');
await HAND.snipGroups(RB,3);{const I=await p.$$(`${RB} .ok-fracform input`);await I[0].fill('2');await I[1].fill('4');await p.click(`${RB} .ok-fracform button`);}ok((await p.$eval(`${RB} .ok-msg`,e=>e.textContent)).includes('not the simplest'),'ribbon name: 2/4 is equal but not simplest');
await HAND.snipGroups(RB,6);{const I=await p.$$(`${RB} .ok-fracform input`);await I[0].fill('1');await I[1].fill('2');await p.click(`${RB} .ok-fracform button`);}ok((await p.$eval(`${RB} .ok-do`,e=>e.textContent)).includes('Done'),'ribbon name: 1/2 in parts of 6, done');
// clock hands: tap, drag the hand, whole turn, ask, day wheel
const C0='#d-clock';ok(!(await p.$(`${C0} .ok-step-btn, ${C0} .ok-undo`)),'clock: no + 1 / + 5 / Back buttons (Dec 2026: the hand is dragged)');await HAND.windHand(C0,55);
{const f=await p.$(`${C0} .ok-face`);await f.scrollIntoViewIfNeeded();const b=await f.boundingBox();const cx=b.x+b.width/2,cy=b.y+b.height/2,R=b.width*0.37;
 const at=m=>[cx+R*Math.sin(m/60*2*Math.PI),cy-R*Math.cos(m/60*2*Math.PI)];let q=at(55);await p.mouse.move(q[0],q[1]);await p.mouse.down();for(let m=56;m<=60;m++){q=at(m);await p.mouse.move(q[0],q[1],{steps:3});}await p.mouse.up();}
ok((await p.$eval(`${C0} .ok-sym`,e=>e.textContent)).includes('60 minutes wound')&&await p.$$eval(`${C0} .ok-turn`,x=>x.length)===1,'clock: dragged 55 + 5 = 60 min, one full turn');
ok(!!(await p.$(`${C0} .ok-wholeturn`))===false,'clock: no whole-turn button when it would pass the target');
await HAND.windHand(C0,15);await HAND.windHand(C0,3);ok((await p.$eval(`${C0} .ok-sym`,e=>e.textContent)).includes('75 minutes wound'),'clock: the hand will not wind past the target');
await p.fill(`${C0} .ok-clock-ask input`,'0');{const I=await p.$$(`${C0} .ok-clock-ask input`);await I[1].fill('75');}await p.click(`${C0} .ok-clock-ask button`);ok((await p.$eval(`${C0} .ok-msg`,e=>e.textContent)).includes('Count the full turns'),'clock: 0 h 75 min gets the mistake hint');
{const I=await p.$$(`${C0} .ok-clock-ask input`);await I[0].fill('1');await I[1].fill('15');}await p.click(`${C0} .ok-clock-ask button`);await p.click(`${C0} .ok-next`);
await HAND.windHand(C0,24,24);ok(!!(await p.$(`${C0} .ok-wholeturn`)),'day wheel: after one turn by hand, the whole-turn button shows');await p.click(`${C0} .ok-wholeturn`);await tapC();
async function tapC(){await HAND.windHand(C0,2,24);}
ok((await p.$eval(`${C0} .ok-sym`,e=>e.textContent)).includes('2 full turns and 2 hours')&&(await p.$eval(`${C0} .ok-do`,e=>e.textContent)).includes('Done'),'day wheel: 2 turns and 2 hours, done');
// pour station: fill by tap + drag, group up with a leftover, pour out
await p.click('#d-pour .ok-pr-small .ok-vsl.src');await drag('#d-pour .ok-pr-small .ok-vsl.src','#d-pour .ok-pr-big');
ok(!!(await p.$('#d-pour .ok-pour-ask form'))&&(await p.$eval('#d-pour .ok-sym',e=>e.textContent)).includes('2 pints'),'pour: tap + drag 2 pints fill the quart; the answer form appears');
await p.click('#d-pour .ok-pr-small .ok-vsl.src');ok((await p.$eval('#d-pour .ok-sym',e=>e.textContent)).includes('2 pints'),'pour: a full quart takes no more');
await p.fill('#d-pour .ok-pour-ask input','4');await p.click('#d-pour .ok-pour-ask button');ok((await p.$eval('#d-pour .ok-msg',e=>e.textContent)).includes('Count'),'pour: wrong answer gets the mistake hint');
await p.fill('#d-pour .ok-pour-ask input','2');await p.click('#d-pour .ok-pour-ask button');await p.click('#d-pour .ok-next');
for(let i=0;i<4;i++)await p.click('#d-pour .ok-pr-small .ok-vsl.src');ok(!(await p.$('#d-pour .ok-whole')),'pour: no whole-gallon button (Dec 2026: every quart by hand)');
for(let i=0;i<5;i++)await p.click('#d-pour .ok-pr-small .ok-vsl.src');ok((await p.$eval('#d-pour .ok-msg',e=>e.textContent)).includes('not enough'),'pour: 3 quarts left cannot start a gallon');
ok((await p.$eval('#d-pour .ok-sym',e=>e.textContent)).includes('2 full gallons'),'pour: 11 qt makes 2 full gallons, 3 quarts left');
{const I=await p.$$('#d-pour .ok-pour-ask input');await I[0].fill('2');await I[1].fill('3');await p.click('#d-pour .ok-pour-ask button');}await p.click('#d-pour .ok-next');
await p.click('#d-pour .ok-pr-big .ok-vsl.src');await drag('#d-pour .ok-pr-big .ok-vsl.src','#d-pour .ok-pr-small');
ok((await p.$eval('#d-pour .ok-sym',e=>e.textContent)).includes('19 fluid ounces')&&(await p.$eval('#d-pour .ok-do',e=>e.textContent)).includes('Done'),'pour: 2 cups poured out (tap + drag) = 19 fl oz, done');
// mental math
for(const [i,a] of [[0,'135'],[1,'157'],[2,'121']]){await p.fill(`#d-mm .mm-p[data-i="${i}"] input`,a);await p.click(`#d-mm .mm-p[data-i="${i}"] button`);}
ok(await p.$$eval('#d-mm .mm-p.ok',x=>x.length)===3,'mental math: 3 right');
await p.click('#d-ch summary');await p.fill('#d-ch input','12');await p.click('#d-ch .ch-form button[type=submit]');ok(await p.$eval('#d-ch .ch-explain',e=>!e.hidden),'bonus quest solved');
// shape cutter: split by click and keyboard (a non-rectangle cut is named, the same split twice is refused), take away, border
{const S='#d-scs',A=async(r,id,v)=>{const f=r+' .sc-ask[data-id="'+id+'"]';const I=await p.$$(f+' input');for(let i=0;i<v.length;i++)await I[i].fill(String(v[i]));await p.click(f+' button');await p.waitForTimeout(60);};
 const msgOf=r=>p.$eval(r+' .ok-msg',e=>e.textContent);
 await p.$eval(S,e=>e.scrollIntoView({block:'center'}));await p.click(S+' .sc-cut[data-cut="h3"]');ok(/not a rectangle/.test(await msgOf(S)),'shape cutter: a cut below the corner leaves an L part and says so');
 await p.click(S+' .sc-cut[data-cut="h3"]');await p.click(S+' .sc-cut[data-cut="v3"]');await A(S,'w0p0',[3,5,15]);await A(S,'w0p1',[3,3,9]);await A(S,'w0t',[30]);ok(/30 is the whole|whole/.test(await msgOf(S)),'shape cutter: the whole rectangle as the total gets a hint');
 await A(S,'w0t',[24]);await p.click(S+' .sc-again');await p.focus(S+' .sc-cut[data-cut="v3"]');await p.keyboard.press('Enter');ok(/already split/.test(await msgOf(S)),'shape cutter: the same split twice is refused (keyboard)');
 await p.focus(S+' .sc-cut[data-cut="h2"]');await p.keyboard.press('Enter');await A(S,'w1p0',[3,2,6]);await A(S,'w1p1',[6,3,18]);await A(S,'w1t',[24]);ok(/same total/.test(await msgOf(S)),'shape cutter: two different splits, the same total');
 const T='#d-sca';await HAND.scDragOut(T,0);ok(/whole first/.test(await msgOf(T)),'shape cutter: the door stays until the whole is found');await A(T,'whole',[35]);ok(!(await p.$(T+' .sc-lift')),'shape cutter: no Lift out button');await HAND.scDragOut(T,0);await A(T,'h0',[6]);await A(T,'left',[41]);ok(/NOT part/.test(await msgOf(T)),'shape cutter: adding the cut-out on gets a hint');await A(T,'left',[29]);
 ok(await p.$$eval(T+' .sc-ask.ok',x=>x.length)===3,'shape cutter: take away 35 − 6 = 29');
 const B='#d-scb';ok(!(await p.$(B+' .sc-side'))&&(await p.$$(B+' .sc-strip')).length===4,'shape cutter: four border strips in the tray, no side buttons');for(const s of ['left','right','top','bottom'])await HAND.scStrip(B,s);ok(/1 \+ 5 \+ 1 in/.test(await p.textContent(B+' .sc-svg')),'shape cutter: the border lines show 1 + 5 + 1');
 await A(B,'ow',[6]);ok(/BOTH/.test(await msgOf(B)),'shape cutter: one side only gets the both-sides hint');await A(B,'ow',[7]);await A(B,'oh',[5]);await A(B,'oa',[35]);await A(B,'ia',[15]);await A(B,'bd',[20]);
 ok(await p.$$eval(B+' .sc-ask.ok',x=>x.length)===5,'shape cutter: border 35 − 15 = 20');}
// fence builder: walk, a set length of fencing with one side given, and a fixed number of rails
{const msgOf=r=>p.evaluate(x=>{const m=document.querySelectorAll(x+' .ok-msg');return m[m.length-1].textContent;},r);
 ok(!(await p.$('#d-fbw .fb-next, #d-fbw .fb-side')),'fence builder: no Lay-the-next-side or side buttons');
 const W='#d-fbw';await HAND.fbUnroll(W,HAND.fbSide('t',0,7));await HAND.fbUnroll(W,HAND.fbSide('r',0,4),'t');await HAND.fbUnroll(W,HAND.fbSide('b',0,7));await HAND.fbUnroll(W,HAND.fbSide('l',0,4),'b');
 ok(/7 \+ 4 \+ 7 \+ 4 = 22/.test(await p.textContent(W+' .fb-sym')),'fence builder: the sides are shown side by side, never added up');
 await p.fill(W+' .fb-ask input','28');await p.click(W+' .fb-ask button');ok(/area/.test(await msgOf(W)),'fence builder: the area gets the perimeter-is-the-edge hint');
 await p.fill(W+' .fb-ask input','22');await p.click(W+' .fb-ask button');ok(await p.$$eval(W+' .fb-ask.ok',x=>x.length)===1,'fence builder: walk 7 + 4 + 7 + 4 = 22');
 const M='#d-fbm';await HAND.fbUnroll(M,HAND.fbSide('t',0,7));await HAND.fbUnroll(M,HAND.fbSide('b',0,7));
 ok(/8 feet.*on the coil/s.test(await msgOf(M)),'fence builder: after both long sides, the coil still holds 8 ft');
 await HAND.fbUnroll(M,HAND.fbSide('r',0,5));await HAND.fbUnroll(M,HAND.fbSide('l',0,3));
 ok(/do not match/.test(await msgOf(M)),'fence builder: 5 and 3 do not close the garden');
 await HAND.fbUnroll(M,[['l',3]],'l');ok(/not enough fencing/.test(await msgOf(M)),'fence builder: a rail too many is refused');
 await HAND.fbRollUp(M,'l');ok(/on the coil: 3/.test(await p.textContent(M+' .fb-sym')),'fence builder: a side\'s end dropped on the coil rolls it up');
 await p.click(M+' .ok-reset');await HAND.fbUnroll(M,HAND.fbSide('t',0,7).concat(HAND.fbSide('r',0,4)));await HAND.fbUnroll(M,HAND.fbSide('b',0,7));await HAND.fbUnroll(M,HAND.fbSide('l',0,4));
 ok(/on the coil: 0/.test(await p.textContent(M+' .fb-sym')),'fence builder: 7 + 4 + 7 + 4 uses all 22 ft');
 const MA=async(i,v)=>{const f=await p.$$(M+' .fb-ask');await (await f[i].$('input')).fill(String(v));await (await f[i].$('button')).click();};
 await MA(0,7);ok(/ONE long side/.test(await msgOf(M)),'fence builder: one long side gets the two-of-them hint');
 await MA(0,14);await MA(1,8);await MA(2,8);ok(/share it|Split it in two/.test(await msgOf(M)),'fence builder: both short sides as one gets the share hint');
 await MA(2,4);ok(await p.$$eval(M+' .fb-ask.ok',x=>x.length)===3,'fence builder: 22 − 14 = 8, each short side 4');
 const F='#d-fbf';for(const [L,Wd] of [[4,1],[3,2]]){await p.click(F+' .ok-reset');
   for(const s2 of ['t','b'])await HAND.fbUnroll(F,HAND.fbSide(s2,0,L));for(const s2 of ['r','l'])await HAND.fbUnroll(F,HAND.fbSide(s2,0,Wd));}
 ok(/1 by 4 ft/.test(await p.textContent(F+' .fb-found'))&&/2 by 3 ft/.test(await p.textContent(F+' .fb-found')),'fence builder: the same 10 rails make gardens of 4 and 6 square feet');
 // a tap on the picture lays nothing: the fence is unrolled from the coil (Dec 2026)
 await p.click(F+' .ok-reset');await p.click(F+' .fb-hit[data-s="t"][data-i="2"]');
 ok(/Rails used: 0/.test(await p.textContent(F+' .fb-sym')),'fence builder: a tap does not lay rails');
 await HAND.fbUnroll(F,HAND.fbSide('t',0,3).concat(HAND.fbSide('t',0,2).reverse()));ok(/Rails used: 1/.test(await p.textContent(F+' .fb-sym')),'fence builder: dragging the end back rolls rails up');}
// perimeter walker: walk (find missing sides, add all six), slide (out to the bounding rectangle)
{const msgOf=r=>p.evaluate(x=>{const m=document.querySelectorAll(x+' .ok-msg');return m[m.length-1].textContent;},r);
 const PW='#d-pww';await p.$eval(PW,e=>e.scrollIntoView({block:'center'}));
 await p.click(PW+' .pw-hit[data-side="top"]');ok(/no number yet/.test(await msgOf(PW)),'perimeter walker: a "?" side cannot be walked until it is found');
 const A=async(id,v)=>{const f=PW+' .pw-ask[data-id="'+id+'"]';await p.fill(f+' input',String(v));await p.click(f+' button');await p.waitForTimeout(40);};
 await A('a',13);ok(/cut OUT|subtract/i.test(await msgOf(PW)),'perimeter walker: adding instead of subtracting the cut gets a hint');
 await A('a',7);await A('b',3);ok(await p.$$eval(PW+' .pw-ask.ok',x=>x.length)===2,'perimeter walker: 10-3=7 and 5-2=3 found');
 await A('p',50);ok(/ground inside/.test(await msgOf(PW)),'perimeter walker: the area total gets the edge hint');
 await A('p',30);ok(await p.$$eval(PW+' .pw-ask.ok',x=>x.length)===3,'perimeter walker: all six sides add to 30');
 const PS='#d-pws';await p.$eval(PS,e=>e.scrollIntoView({block:'center'}));
 ok(!(await p.$(PS+' .pw-slide')),'perimeter walker: no Slide button');await HAND.pwSlideOut(PS,'h');await HAND.pwSlideOut(PS,'v');ok(!!(await p.$(PS+' .pw-ask[data-id="r"]')),'perimeter walker: both cut sides dragged out reveal the bounding-rectangle question');
 await p.fill(PS+' .pw-ask[data-id="r"] input','30');await p.click(PS+' .pw-ask[data-id="r"] button');
 ok(/Same fence|keeps the perimeter/.test(await msgOf(PS)),'perimeter walker: the slide shows the perimeter does not change');}
// area grid rows: a row from the stack, the bottom row lifted by its grip
{const R='#d-agr';ok(!(await p.$(R+' .ag-addrow')),'area grid rows: no row buttons');await HAND.agRowFromStack(R,4);ok(/20 of 20/.test(await p.textContent(R+' .ag-sym')),'area grid rows: 4 rows from the stack lay all 20 tiles');
 await HAND.agLiftRow(R);ok(/15 of 20/.test(await p.textContent(R+' .ag-sym')),'area grid rows: the bottom row lifts off by its grip');}
// tile mover: carry the strip into the square; turn the floor
{await HAND.tileCarry('#d-tmr',4);ok(/16 in the square/.test(await p.textContent('#d-tmr .tm-n')),'tile mover: 4 pieces carried into the 4 by 4 square');
 await HAND.floorTurn('#d-tmt');ok(/5 wide/.test(await p.textContent('#d-tmt .tm-n')),'tile mover: the floor turned a quarter by its handle');}
// hundredths board: the knife (cut and mend) and the pieces (on, off, break a whole)
{const C='#d-hbc';await p.click(C+' .hb-sq[data-i="59"]');await HAND.hbKnife(C,'v',3);ok(/not all the same size/.test(await p.textContent(C+' .ok-msg')),'hundredths board: unequal groups are named as unequal');await HAND.hbMend(C,'v',3);
 await HAND.hbKnife(C,'v',5);ok(/slices through/.test(await p.textContent(C+' .ok-msg')),'hundredths board: a cut through the shading is refused');
 await HAND.hbMend(C,'v',5);ok((await p.$$(C+' .hb-cutline')).length===0,'hundredths board: a tapped cut is mended');
 await HAND.hbCutInto(C,5);ok(/biggest equal groups/.test(await p.textContent(C+' .ok-msg'))&&!/5 equal/.test(await p.textContent(C+' .hb-count')),'hundredths board: 4 knife cuts make the biggest groups; the board never names the count');
 const S='#d-hbs';await HAND.hbPieceOn(S,'p1');ok(/2 whole rods/.test(await p.textContent(S+' .hb-count'))&&/none/.test(await p.textContent(S+' .ok-msg')),'hundredths board: a square on fills the board and it rolls into a whole');
 await HAND.hbBreakWhole(S);ok(/100 small squares/.test(await p.textContent(S+' .hb-count')),'hundredths board: a whole dragged onto the empty board breaks into 100');
 await HAND.hbPieceOff(S,95);ok(/90 small squares/.test(await p.textContent(S+' .hb-count')),'hundredths board: a full column dragged off takes a tenth');
 await HAND.hbPieceOn(S,'p1');await HAND.hbPieceOff(S,90);ok(/90 small squares/.test(await p.textContent(S+' .hb-count')),'hundredths board: a square dragged off the last column takes a hundredth');}
await p.screenshot({path:path.join(H.REPO,'tools/sparkle/out/kit-1150.png'),fullPage:true});
await p.setViewportSize({width:390,height:844});await p.waitForTimeout(300);ok(await p.evaluate(()=>document.documentElement.scrollWidth)<=390,'kit: no sideways scroll at 390');
await p.screenshot({path:path.join(H.REPO,'tools/sparkle/out/kit-390.png'),fullPage:true});
ok(!errs.length,'no errors '+errs.join('|'));console.log(bad?bad+' FAIL':'kit test passed');await b.close();process.exit(bad?1:0);})();

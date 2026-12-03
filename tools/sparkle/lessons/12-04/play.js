// 4.12.02 play-through: the three dike windows, the measuring line in the Think, Your Turn past six rods,
// the two reads (line + strip), Joost's 3.08 slip, SWYK boxes, bonus, prove, guide, reload.
// node tools/sparkle/lessons/12-04/play.js   (screenshots -> tools/sparkle/out/12-04/)
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const REPO=path.resolve(__dirname,'../../../..'),OUT=path.join(REPO,'tools/sparkle/out/12-04');fs.mkdirSync(OUT,{recursive:true});
const FILE='file://'+path.join(REPO,'math-lesson-4-12-04-hundredths-pt-2_v2.html');
const PAGE=process.env.PAGE_URL||(FILE+'?steps=0');
let fails=0;function ok(c,m){console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++;}
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1150,height:900},reducedMotion:'reduce'});
  const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto(PAGE);await p.waitForTimeout(900);
  ok((await p.evaluate(()=>(window.PQ_FAILED||[]).length))===0,'page layer started with no failures '+JSON.stringify(await p.evaluate(()=>window.PQ_FAILED||[])));

  async function playWin(id,shot){
    const sel='.cw-slot[data-win="'+id+'"]';await p.locator(sel).scrollIntoViewIfNeeded();
    await p.click(sel+' .cw-play');await p.waitForTimeout(1300);
    for(let i=0;i<200;i++){
      const st=await p.evaluate(s=>{const r=document.querySelector(s),t=r.querySelector('.cw-task');return {task:t&&t.classList.contains('on')?t.textContent:'',reply:r.querySelectorAll('.cw-reply').length,kb:r.querySelectorAll('.cw-task.on .cw-kb button:not(.seen)').length,go:!!r.querySelector('.cw-task.on .cw-go'),next:r.querySelector('.cw-next')&&r.querySelector('.cw-next').classList.contains('on')};},sel);
      if(st.kb&&!st.go){await p.click(sel+' .cw-kb button:not(.seen) >> nth=0');await p.waitForTimeout(150);continue;}
      if(st.go&&(/\d of \d/.test(st.task)||st.kb)){await p.click(sel+' .cw-task .cw-go');await p.waitForTimeout(300);continue;}
      if(st.go){if(shot)await p.screenshot({path:path.join(OUT,'win-'+id+'.png')});return st.task;}
      if(st.reply){if(shot)await p.screenshot({path:path.join(OUT,'win-'+id+'-choice.png')});await p.click(sel+' .cw-reply >> nth=0');await p.waitForTimeout(1200);continue;}
      await p.click(sel+' .cw-dlg',{force:true});await p.waitForTimeout(st.next?150:1600);
    }
    return null;}

  const M=n=>'[data-mk-model="'+n+'"]';
  async function center(sel){await p.evaluate(s=>{const e=document.querySelector(s);if(e)e.scrollIntoView({block:'center',behavior:'instant'});},sel);await p.waitForTimeout(80);}
  // fill the first not-yet-solved ask under root (works for the strip, the line and the board)
  async function answerNext(root,v){await center(root);const rows=await p.$$(root+' .ts-ask, '+root+' .tl-ask, '+root+' .hb-ask');
    for(const r of rows){const inp=await r.$('input');if(await inp.isDisabled())continue;await inp.fill(String(v));await (await r.$('button')).click();await p.waitForTimeout(140);return true;}
    return false;}
  async function ans1(root,i,v){const f=await p.$$(root+' .cw-asks .ag-ask');await (await f[i].$('input')).fill(String(v));await (await f[i].$('button')).click();await p.waitForTimeout(90);
    return p.evaluate(a=>{const m=document.querySelectorAll(a.s+' .cw-asks .ok-msg');return m[a.k]?m[a.k].textContent:'';},{s:root,k:i});}
  const isOk1=(root,i)=>p.$$eval(root+' .cw-asks .ag-ask',(x,k)=>x[k]&&x[k].classList.contains('ok'),i);
  const job=id=>p.evaluate(i=>{try{return !!JSON.parse(localStorage.getItem('g4-4-12-04-world')).world.jobs[i];}catch(e){return false;}},id);

  // ══ Warm-Up: count the ledger up past a whole, on the board in step mode ══
  const t1=await playWin('watch',true);
  ok(t1&&/3\.98/.test(t1),'window "watch" ends with the written job');
  ok(!!JSON.parse(await p.evaluate(()=>localStorage.getItem('g4-4-12-04-predict'))||'{}').id,'watch window: the prediction is saved');

  const TH=M('think');await center(TH);
  const HAND=require('../../test/hand.js')(p);
  ok((await p.$$eval(TH+' .hb-steps button',x=>x.length))===0&&(await p.$$eval(TH+' .hb-piece',x=>x.length))===2,'Think: no step buttons; a hundredth square and a tenth column lie in the tray (Dec 2026)');
  ok(/3 whole rods/.test(await p.textContent(TH+' .hb-count')),'Think starts at three whole rods and 98 squares');
  const press=async d=>{await HAND.hbPieceOn(TH,d===10?'p10':'p1');await p.waitForTimeout(200);};
  await press(1);
  await answerNext(TH,'3.99');
  await press(1);
  ok(/4 whole rods/.test(await p.textContent(TH+' .hb-count')),'the board filled and rolled into a fourth whole rod');
  ok((await p.$$eval(TH+' .hb-sq.on',x=>x.length))===0,'the working board starts again at none after the roll-over');
  await answerNext(TH,'4');
  await press(1);
  await answerNext(TH,'4.01');
  ok(await job('j1'),'job 1 done (3.99, then 4, then 4.01)');
  await p.waitForTimeout(900);
  ok(await p.$eval('.cw-same36',e=>!e.hidden),'Think solved: the roll-over payoff appears');
  ok(/Before you tried it/.test(await p.textContent('.cw-same36')),'Stevin comes back to the prediction');
  await p.locator(TH).screenshot({path:path.join(OUT,'think.png')});

  await p.fill('#journal-notice','I notice the board filled up and rolled over into a whole rod and started again at none. I wonder why it is not written as 3.100.');
  ok((await p.$$eval('#journal-notice ~ .pq-write .pq-chip.on',x=>x.length))===2,'notice box: a natural answer lights both chips');
  for(let k=0;k<3;k++)await p.click('#mk-think .pq-hint-btn');
  ok((await p.$$eval('#mk-think .pq-hint-list li',x=>x.length))===3,'Think hint ladder: 3 rungs');

  const mm=await p.$$(M('mental')+' .mm-p');ok(mm.length===3,'Mental Math: 3 one-more/ten-more problems');
  await p.fill(M('mental')+' .mm-p[data-i="2"] input','405');await p.click(M('mental')+' .mm-p[data-i="2"] button');
  ok(await p.$eval(M('mental')+' .mm-p[data-i="2"]',e=>e.classList.contains('ok')),'Mental Math: 395 + 10 -> 405 accepted');

  // ══ Lesson ═══════════════════════════════════════════════════════════
  await p.evaluate(()=>switchTab('learn'));await p.waitForTimeout(1200);
  const vis=()=>p.$$eval('.cw-station',x=>x.map(e=>!e.hidden));
  ok(JSON.stringify(await vis())==='[true,false,false]','Lesson: only station 1 shows at first');

  const GD=M('guided');await center(GD);
  ok((await p.$$eval(GD+' .hb-whole',x=>x.length))===1,'Your Turn: the whole rod stands beside the working board');
  await p.click(GD+' .hb-sq[data-i="51"]');await p.waitForTimeout(250);
  await answerNext(GD,'1');await answerNext(GD,'52');await answerNext(GD,'1.52');
  ok(await p.$$eval(GD+' .hb-ask input',x=>x.every(e=>e.disabled)),'Your Turn: 52 shaded, 52/100, 1.52 accepted');
  await p.locator('#mk-guided').screenshot({path:path.join(OUT,'learn-guided.png')});
  ok(/rolls over|roll/.test(await p.textContent('#mk-key')),'rules card explains a place rolling over');

  await p.click('.cw-station:not([hidden]) .cw-st-next, .cw-st-next:visible');await p.waitForTimeout(1200);
  const RD=M('reads');
  await answerNext(RD,'5');await answerNext(RD,'9');await answerNext(RD,'5.09');await p.waitForTimeout(400);
  await answerNext(RD,'3');await answerNext(RD,'24');await answerNext(RD,'3.24');
  ok(await job('j2'),'job 2 done (5.09 then 3.24)');
  await p.locator('#mk-reads').screenshot({path:path.join(OUT,'learn-reads.png')});

  await p.click('.cw-station:not([hidden]) .cw-st-next, .cw-st-next:visible');await p.waitForTimeout(1200);
  const t2=await playWin('line',true);
  ok(t2&&/mistake|real depth/i.test(t2),'window "line" ends with the written job');
  const FX=M('fix');
  await answerNext(FX,'2');await answerNext(FX,'6');await answerNext(FX,'2.06');
  ok(await job('j3'),'job 3 done (the ledger line reads 2.06)');
  await p.fill('#journal-fix','He wrote six hundredths as 2.6, but the 6 then sits in the tenths place and the board has no full columns at all. A zero has to hold the tenths place, so the real depth is 2.06.');
  ok((await p.$$eval('#journal-fix ~ .pq-write .pq-chip.on',x=>x.length))===2,'fix box: both chips light');

  // ══ Show What You Know ═══════════════════════════════════════════════
  await p.evaluate(()=>switchTab('assignment'));await p.waitForTimeout(1000);
  for(const [id,v] of [['1a','3/100'],['1b','4.03'],['2a','1.26'],['2b','1.27']])await p.fill('#ans-'+id,String(v));
  const BN=M('bonus');
  for(const [i,v] of [[0,'4.36'],[1,'4.25'],[2,'3.05']])await ans1(BN,i,v);
  ok(await isOk1(BN,2),'bonus: 4.36, 4.25 and the tenth that crosses a whole (3.05)');
  const PV=M('prove');await center(PV);
  await answerNext(PV,'3');await answerNext(PV,'47');await answerNext(PV,'3.47');
  await p.fill('#journal-prove','The 4 is in the tenths place, so it is four whole columns, 0.4. The 7 is in the hundredths place, so it is seven single squares, 0.07. Four columns is much more than seven squares, so the 4 is worth more even though 7 is the bigger digit.');
  ok((await p.$$eval('#journal-prove ~ .pq-write .pq-chip.on',x=>x.length))===3,'prove box: all three chips light');
  const t3=await playWin('wrap',true);
  ok(t3&&/fraction|next|digit/i.test(t3),'window "wrap" ends looking ahead');

  // ══ guide, progress, reload ══════════════════════════════════════════
  const spots=await p.evaluate(()=>CW_DATA.guide.spots.map(s=>[s.sel,!!document.querySelector(s.sel)]));
  ok(spots.every(s=>s[1]),'every guide spot selector exists: '+spots.filter(s=>!s[1]).map(s=>s[0]).join(', '));
  ok((await p.$$eval('.cwg-man, .cwg-btn',x=>x.length))>0,'the guide is on the page');
  await p.evaluate(()=>switchTab('warmup'));await p.evaluate(()=>window.scrollTo(0,0));await p.waitForTimeout(1000);
  await p.evaluate(()=>(document.querySelector('.cwg-btn')||document.querySelector('.cwg-man')).click());await p.waitForTimeout(500);
  ok((await p.$$eval('.cwg-panel .cwg-q',x=>x.length))>0,'the guide card opens with questions');
  await p.click('.cwg-panel .cwg-q >> nth=0');await p.waitForTimeout(250);
  ok((await p.$$eval('.cwg-panel .cwg-a',x=>x.length))>0,'a question opens its answer');
  await p.keyboard.press('Escape');await p.waitForTimeout(200);
  ok((await p.$$eval('.cw-dlg .cwg-man',x=>x.length))===0,'never two guides at once');
  ok(/3 of 3 jobs/.test(await p.textContent('#progressPct')),'progress counts jobs: '+await p.textContent('#progressPct'));

  await p.reload();await p.waitForTimeout(900);
  ok(await p.$eval('#ans-2b',e=>e.value==='1.27'),'reload: the Show What You Know boxes restore');
  await p.screenshot({path:path.join(OUT,'page.png'),fullPage:true});

  await p.setViewportSize({width:390,height:844});await p.goto(PAGE);await p.waitForTimeout(900);
  ok(await p.evaluate(()=>document.documentElement.scrollWidth)<=392,'no sideways scroll at 390 px');
  await p.screenshot({path:path.join(OUT,'page-390.png'),fullPage:true});

  await require('../../test/gather-jobs.js')(p,ok);   /* Gather My Answers: every typed answer under its job */
  ok(!errs.length,'no page errors '+errs.join(' | '));
  console.log(fails?fails+' FAIL':'play-through passed');
  await b.close();process.exit(fails?1:0);
})();

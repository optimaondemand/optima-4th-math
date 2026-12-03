// 4.12.02 play-through: the three dike windows, the measuring line in the Think, Your Turn past six rods,
// the two reads (line + strip), Joost's 3.08 slip, SWYK boxes, bonus, prove, guide, reload.
// node tools/sparkle/lessons/12-08/play.js   (screenshots -> tools/sparkle/out/12-08/)
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const REPO=path.resolve(__dirname,'../../../..'),OUT=path.join(REPO,'tools/sparkle/out/12-08');fs.mkdirSync(OUT,{recursive:true});
const FILE='file://'+path.join(REPO,'math-lesson-4-12-08-rounding-decimals_v2.html');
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
  const job=id=>p.evaluate(i=>{try{return !!JSON.parse(localStorage.getItem('g4-4-12-08-world')).world.jobs[i];}catch(e){return false;}},id);

  // == Warm-Up: stake the neighbors, mark halfway, round =============
  const t1=await playWin('city',true);
  ok(t1&&/8\.34/.test(t1),'window "city" ends with the written job');
  ok(!!JSON.parse(await p.evaluate(()=>localStorage.getItem('g4-4-12-08-predict'))||'{}').id,'city window: the prediction is saved');

  const hit=async (root,i)=>{await p.click(root+' .tl-hit[data-i="'+i+'"]');await p.waitForTimeout(180);};
  const side=async (root,s2)=>{await p.click(root+' .tl-op[data-s="'+s2+'"]');await p.waitForTimeout(220);};

  const TH=M('think');await center(TH);
  ok((await p.$$eval(TH+' .tl-tick.half, '+TH+' .tl-tick.stake',x=>x.length))===0,'Think: nothing is staked or marked to begin with');
  await hit(TH,0);await hit(TH,3);
  ok(/not the two neighbors/.test(await p.textContent(TH+' .ok-msg')),'wrong neighbors are refused, with no answer given');
  await hit(TH,3);await hit(TH,10);
  ok(/mark the halfway tick/.test(await p.textContent(TH+' .ok-msg')),'with both neighbors staked, it asks for halfway');
  await hit(TH,4);
  ok(/Not halfway/.test(await p.textContent(TH+' .ok-msg')),'a wrong halfway tick is refused');
  await hit(TH,4);await hit(TH,5);
  ok((await p.$$eval(TH+' .tl-tick.half',x=>x.length))===1,'the halfway tick is marked in red');
  await side(TH,'under');
  await answerNext(TH,'8.3');
  ok(await job('j1'),'job 1 done (8.34 rounds to 8.3)');
  await p.waitForTimeout(900);
  ok(await p.$eval('.cw-same36',e=>!e.hidden),'Think solved: the neighbors payoff appears');
  ok(/Before you staked it/.test(await p.textContent('.cw-same36')),'Stevin comes back to the prediction');
  await p.locator(TH).screenshot({path:path.join(OUT,'think.png')});

  await p.fill('#journal-notice','I notice the mark sits between two tenths and the halfway tick decides which one it is nearer to. I wonder what happens when a mark lands exactly on halfway.');
  ok((await p.$$eval('#journal-notice ~ .pq-write .pq-chip.on',x=>x.length))===2,'notice box: a natural answer lights both chips');
  for(let k=0;k<3;k++)await p.click('#mk-think .pq-hint-btn');
  ok((await p.$$eval('#mk-think .pq-hint-list li',x=>x.length))===3,'Think hint ladder: 3 rungs');

  const mm=await p.$$(M('mental')+' .mm-p');ok(mm.length===3,'Mental Math: 3 nearest-ten problems');
  await p.fill(M('mental')+' .mm-p[data-i="2"] input','70');await p.click(M('mental')+' .mm-p[data-i="2"] button');
  ok(await p.$eval(M('mental')+' .mm-p[data-i="2"]',e=>e.classList.contains('ok')),'Mental Math: 65 rounds up to 70');

  // == Lesson =========================================================
  await p.evaluate(()=>switchTab('learn'));await p.waitForTimeout(1200);
  const vis=()=>p.$$eval('.cw-station',x=>x.map(e=>!e.hidden));
  ok(JSON.stringify(await vis())==='[true,false,false]','Lesson: only station 1 shows at first');

  const GD=M('guided');await center(GD);
  ok((await p.$$eval(GD+' .tl-end',x=>x.map(e=>e.textContent).join(','))) === '5,6','Your Turn: the neighbors are whole rods, 5 to 6');
  await hit(GD,0);await hit(GD,10);await hit(GD,5);
  await side(GD,'over');
  await answerNext(GD,'6');
  ok(await p.$$eval(GD+' .tl-ask input',x=>x.every(e=>e.disabled)),'Your Turn: 5.6 rounds up to 6 whole rods');
  await p.locator('#mk-guided').screenshot({path:path.join(OUT,'learn-guided.png')});
  ok(/halfway/i.test(await p.textContent('#mk-key')),'rules card explains the halfway fence');

  await p.click('.cw-station:not([hidden]) .cw-st-next, .cw-st-next:visible');await p.waitForTimeout(1200);
  const RD=M('reads');await center(RD);
  await hit(RD,0);await hit(RD,10);await hit(RD,5);
  await side(RD,'under');
  await answerNext(RD,'1.8');
  await p.waitForTimeout(600);
  const RD2=M('reads')+' > div:nth-of-type(2)';
  await hit(RD2,0);await hit(RD2,10);await hit(RD2,5);
  await side(RD2,'on');
  await answerNext(RD2,'15.3');
  ok(await job('j2'),'job 2 done (1.8, then the exact halfway 15.25 -> 15.3)');
  await p.locator('#mk-reads').screenshot({path:path.join(OUT,'learn-reads.png')});

  await p.click('.cw-station:not([hidden]) .cw-st-next, .cw-st-next:visible');await p.waitForTimeout(1200);
  const t2=await playWin('report',true);
  ok(t2&&/mistake|nearest tenth/i.test(t2),'window "report" ends with the written job');
  const FX=M('fix');await center(FX);
  await hit(FX,0);await hit(FX,10);await hit(FX,5);
  await side(FX,'under');
  await answerNext(FX,'4.7');
  ok(await job('j3'),'job 3 done (4.72 to the nearest tenth is 4.7)');
  await p.fill('#journal-fix','He rounded to the nearest whole rod and wrote 5, but the city asked for the nearest tenth. The neighbors are 4.7 and 4.8, halfway is 4.75, and 4.72 is before it, so the report should say 4.7 rods.');
  ok((await p.$$eval('#journal-fix ~ .pq-write .pq-chip.on',x=>x.length))===2,'fix box: both chips light');

  // == Show What You Know =============================================
  await p.evaluate(()=>switchTab('assignment'));await p.waitForTimeout(1000);
  for(const [id,v] of [['1a','3.15'],['1b','3.2'],['2a','7'],['2b','7']])await p.fill('#ans-'+id,String(v));
  const BN=M('bonus');
  for(const [i,v] of [[0,'7.6'],[1,'8'],[2,'8']])await ans1(BN,i,v);
  ok(await isOk1(BN,2),'bonus: the same reading rounded to a tenth and to a whole rod');
  const PV=M('prove');await center(PV);
  await hit(PV,0);await hit(PV,10);await hit(PV,5);
  await side(PV,'on');
  await answerNext(PV,'2.5');
  await p.fill('#journal-prove','The neighbors are 2.4 and 2.5 and halfway between them is 2.45, so the reading lands exactly on the halfway tick. It is not nearer to either one, so the halfway rule settles it: exactly halfway rounds up, to 2.5.');
  ok((await p.$$eval('#journal-prove ~ .pq-write .pq-chip.on',x=>x.length))===3,'prove box: all three chips light');
  const t3=await playWin('wrap',true);
  ok(t3&&/unit|next|test/i.test(t3),'window "wrap" closes the unit');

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
  ok(await p.$eval('#ans-2b',e=>e.value==='7'),'reload: the Show What You Know boxes restore');
  await p.screenshot({path:path.join(OUT,'page.png'),fullPage:true});

  await p.setViewportSize({width:390,height:844});await p.goto(PAGE);await p.waitForTimeout(900);
  ok(await p.evaluate(()=>document.documentElement.scrollWidth)<=392,'no sideways scroll at 390 px');
  await p.screenshot({path:path.join(OUT,'page-390.png'),fullPage:true});

  await require('../../test/gather-jobs.js')(p,ok);   /* Gather My Answers: every typed answer under its job */
  ok(!errs.length,'no page errors '+errs.join(' | '));
  console.log(fails?fails+' FAIL':'play-through passed');
  await b.close();process.exit(fails?1:0);
})();

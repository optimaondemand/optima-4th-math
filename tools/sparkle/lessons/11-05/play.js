// 4.11.05 play-through: every courtyard window, the Perimeter Walker in the Think, Your Turn and Job 2
// (find the missing sides, walk every side, slide the sides out), the paper jobs (T, staircase, mix, fix,
// bonus, prove), a wrong answer per kind of box, the guide, progress, reload, the step view, clean mode.
// node tools/sparkle/lessons/11-05/play.js   (screenshots → tools/sparkle/out/11-05/)
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const REPO=path.resolve(__dirname,'../../../..'),OUT=path.join(REPO,'tools/sparkle/out/11-05');fs.mkdirSync(OUT,{recursive:true});
const FILE='file://'+path.join(REPO,'math-lesson-4-11-05-perimeter-part-2.html');
const PAGE=process.env.PAGE_URL||(FILE+'?steps=0');
let fails=0;function ok(c,m){console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++;}
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1150,height:900},reducedMotion:'reduce'});
  const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto(PAGE);await p.waitForTimeout(800);
  ok((await p.evaluate(()=>(window.PQ_FAILED||[]).length))===0,'page layer started with no failures '+JSON.stringify(await p.evaluate(()=>window.PQ_FAILED||[])));

  async function playWin(id,shot){
    const sel='.cw-slot[data-win="'+id+'"]';await p.locator(sel).scrollIntoViewIfNeeded();
    await p.click(sel+' .cw-play');await p.waitForTimeout(1300);
    for(let i=0;i<200;i++){
      const st=await p.evaluate(s=>{const r=document.querySelector(s),t=r.querySelector('.cw-task');return {task:t.classList.contains('on')?t.textContent:'',reply:r.querySelectorAll('.cw-reply').length,kb:r.querySelectorAll('.cw-task.on .cw-kb button:not(.seen)').length,go:!!r.querySelector('.cw-task.on .cw-go'),next:r.querySelector('.cw-next').classList.contains('on')};},sel);
      if(st.kb&&!st.go){await p.click(sel+' .cw-kb button:not(.seen) >> nth=0');await p.waitForTimeout(150);continue;}
      if(st.go&&(/\d of \d/.test(st.task)||st.kb)){await p.click(sel+' .cw-task .cw-go');await p.waitForTimeout(300);continue;}
      if(st.go){if(shot)await p.screenshot({path:path.join(OUT,'win-'+id+'.png')});return st.task;}
      if(st.reply){if(shot)await p.screenshot({path:path.join(OUT,'win-'+id+'-choice.png')});await p.click(sel+' .cw-reply >> nth=0');await p.waitForTimeout(1200);continue;}
      await p.click(sel+' .cw-dlg',{force:true});await p.waitForTimeout(st.next?150:1600);
    }
    return null;}

  const M=n=>'[data-mk-model="'+n+'"]';
  const lastMsg=root=>p.evaluate(s=>{const m=document.querySelectorAll(s+' .ok-msg');return m.length?m[m.length-1].textContent:'';},root);
  async function center(sel){await p.evaluate(s=>{const e=document.querySelector(s);if(e)e.scrollIntoView({block:'center',behavior:'instant'});},sel);await p.waitForTimeout(60);}
  // a Perimeter Walker ask, by data-id (a / b / p / r)
  async function ansPW(root,id,v){const f=root+' .pw-ask[data-id="'+id+'"]';await center(f);await p.fill(f+' input',String(v));await p.click(f+' button');await p.waitForTimeout(80);return lastMsg(root);}
  const isOkPW=(root,id)=>p.$eval(root+' .pw-ask[data-id="'+id+'"]',e=>e.classList.contains('ok'));
  async function wrongRightPW(root,id,wrong,right,what,re){const m=await ansPW(root,id,wrong);
    ok(m.length>8&&(!re||re.test(m)),what+': wrong '+wrong+' gets a hint ("'+(m||'').slice(0,64)+'…")');
    await ansPW(root,id,right);ok(await isOkPW(root,id),what+': '+right+' is accepted');}
  // a paper-job ask1 box, by index within a .cw-asks under root
  async function ans1(root,i,v){const f=await p.$$(root+' .cw-asks .ag-ask');await (await f[i].$('input')).fill(String(v));await (await f[i].$('button')).click();await p.waitForTimeout(80);
    return p.evaluate(a=>{const m=document.querySelectorAll(a.s+' .cw-asks .ok-msg');return m[a.k]?m[a.k].textContent:'';},{s:root,k:i});}
  const isOk1=(root,i)=>p.$$eval(root+' .cw-asks .ag-ask',(x,k)=>x[k]&&x[k].classList.contains('ok'),i);
  const job=id=>p.evaluate(i=>{try{return !!JSON.parse(localStorage.getItem('g4-4-11-05-world')).world.jobs[i];}catch(e){return false;}},id);

  // ══ Warm-Up: the hounds' pen on the Perimeter Walker ═════════════════
  const t1=await playWin('well',true);
  ok(t1&&/10 ft/.test(t1)&&/4 ft by 2 ft/.test(t1),'window "well" ends with the written job');
  ok(!!JSON.parse(await p.evaluate(()=>localStorage.getItem('g4-4-11-05-predict'))||'{}').id,'well window: the prediction is saved for the page');

  const TH=M('think');
  await center(TH);
  ok(/\?/.test(await p.textContent(TH+' .pw-svg')),'Think: two sides show "?" before they are found');
  // a "?" side cannot be walked yet
  await center(TH+' .pw-hit[data-side="top"]');await p.click(TH+' .pw-hit[data-side="top"]');
  ok(/no number yet/.test(await lastMsg(TH)),'Think: a "?" side cannot be walked until it is found');
  await wrongRightPW(TH,'a',13,6,'Think missing top',/cut OUT|subtract/i);
  await ansPW(TH,'b',4);
  ok(!/\?/.test(await p.textContent(TH+' .pw-svg')),'Think: the "?" turn into numbers once found');
  // now walk a couple of sides
  await p.click(TH+' .pw-hit[data-side="bottom"]');await p.click(TH+' .pw-hit[data-side="left"]');
  ok(/Walked/.test(await p.textContent(TH+' .pw-sym')),'Think: tapping a side walks it (running tally)');
  await wrongRightPW(TH,'p',60,32,'Think perimeter',/ground inside|square feet/);
  ok(await job('j1'),'job 1 done');
  await p.waitForTimeout(900);
  ok(await p.$eval('.cw-same36',e=>!e.hidden),'Think solved: the same-fence payoff appears');
  ok(/60 square feet/.test(await p.textContent('.cw-same36'))&&/52 square feet/.test(await p.textContent('.cw-same36')),'payoff: 32 ft of fence either way, 52 vs 60 sq ft');
  ok(/Before you worked it out/.test(await p.textContent('.cw-same36')),'Leonardo comes back to the prediction');
  await p.locator(TH).screenshot({path:path.join(OUT,'think.png')});

  await p.fill('#journal-notice','I notice the well sits in the corner so a 4 by 2 piece is cut out. I wonder how long the two missing sides are.');
  ok((await p.$$eval('#journal-notice ~ .pq-write .pq-chip.on',x=>x.length))===2,'notice box: a natural answer lights both chips');
  await p.fill('#journal-notice','idk');
  ok((await p.$$eval('#journal-notice ~ .pq-write .pq-chip.on',x=>x.length))===0,'notice box: "idk" lights none');
  for(let k=0;k<3;k++)await p.click('#mk-think .pq-hint-btn');
  ok((await p.$$eval('#mk-think .pq-hint-list li',x=>x.length))===3,'Think hint ladder: 3 rungs');

  const mm=await p.$$(M('mental')+' .mm-p');ok(mm.length===3,'Mental Math: 3 make-ten problems');
  await p.fill(M('mental')+' .mm-p[data-i="0"] input','20');await p.click(M('mental')+' .mm-p[data-i="0"] button');
  ok(await p.$eval(M('mental')+' .mm-p[data-i="0"]',e=>e.classList.contains('ok')),'Mental Math: 9 + 6 + 1 + 4 = 20 accepted');

  // ══ Lesson ═══════════════════════════════════════════════════════════
  await p.evaluate(()=>switchTab('learn'));await p.waitForTimeout(1200);
  const vis=()=>p.$$eval('.cw-station',x=>x.map(e=>!e.hidden));
  ok(JSON.stringify(await vis())==='[true,false,false]','Lesson: only station 1 shows at first');

  const GD=M('guided');
  await ansPW(GD,'a',6);await ansPW(GD,'b',3);
  await wrongRightPW(GD,'p',45,26,'Your Turn perimeter',/ground inside|square feet/);
  ok(/26 feet/.test(await lastMsg(GD)),'Your Turn: the done message names 26 feet');
  await p.locator('#mk-guided').screenshot({path:path.join(OUT,'learn-guided.png')});
  ok(/ground inside/.test(await p.textContent('#mk-key')),'rules card: warns against multiplying the two sides');

  await p.click('.cw-station:not([hidden]) .cw-st-next, .cw-st-next:visible');await p.waitForTimeout(1200);

  // Job 2: walk (round 1), then slide (round 2)
  const WK=M('walk');
  await ansPW(WK,'a',8);await ansPW(WK,'b',4);await ansPW(WK,'p',34);
  await p.waitForTimeout(300);
  ok(!!(await p.$(WK+' .pw-cut')),'Job 2: round 2 (slide) opens when round 1 is done, with a knob on each cut side');
  ok(!(await p.$(WK+' .pw-slide')),'Job 2: no Slide button (Dec 2026: the sides are slid by hand)');
  { const HAND=require('../../test/hand.js')(p);
    await HAND.pwSlideOut(WK,'v');ok(/Now slide the other one/.test(await lastMsg(WK))&&!(await p.$(WK+' .pw-ask[data-id="r"]')),'Job 2: one cut side slid out, the other still to go');
    await HAND.pwSlideOut(WK,'h');await p.waitForTimeout(200); }
  await wrongRightPW(WK,'r',66,34,'Job 2 slide',/ground inside|one long side/);
  ok(/Same fence|keeps the perimeter/.test(await lastMsg(WK)),'Job 2: the slide shows the perimeter does not change');
  ok(await job('j2'),'job 2 done');
  await p.locator('#mk-walk').screenshot({path:path.join(OUT,'learn-walk.png')});

  // Job 3: a T (round a), a staircase (round b)
  const SHa=M('shapes')+' > div:nth-child(1)',SHb=M('shapes')+' > div:nth-child(2)';
  ok(/ground in the top bar|8 × 2/.test(await ans1(SHa,1,16)),'Job 3 T: the bar area as the perimeter gets a hint');
  await ans1(SHa,0,3);await ans1(SHa,1,26);
  ok(await isOk1(SHa,1),'Job 3 T: shoulders 3, perimeter 26');
  await p.waitForTimeout(300);
  ok(!(await p.$eval(SHb,e=>e.hidden)),'Job 3: the staircase opens when the T is done');
  for(const [i,v] of [[0,6],[1,16],[2,16]])await ans1(SHb,i,v);
  ok(await isOk1(SHb,2),'Job 3 staircase: 6 sides, perimeter 16, matches the 4 by 4 square');
  ok(await job('j3'),'job 3 done');

  await p.click('.cw-station:not([hidden]) .cw-st-next, .cw-st-next:visible');await p.waitForTimeout(1200);
  const MX=M('mix');
  ok(/take the 3 × 2 away|whole 9 × 4/.test(await ans1(MX,0,36)),'Job 4: the whole rectangle as the area gets a hint');
  for(const [i,v] of [[0,30],[1,26],[2,26]])await ans1(MX,i,v);
  ok(await job('j4'),'job 4 done');

  const t2=await playWin('note',true);
  ok(t2&&/mistake/i.test(t2),'window "note" ends with the written job');
  const FX=M('fix');
  for(const [i,v] of [[0,7],[1,5]])await ans1(FX,i,v);
  ok(/ground inside|square feet|mistake/.test(await ans1(FX,2,70)),'Job 5: 70 (area) gets the perimeter-is-the-edge hint');
  await ans1(FX,2,34);
  ok(await job('j5'),'job 5 done');
  await p.fill('#journal-fix','He multiplied 10 times 7, which is the area in square feet. The fence adds the six sides and is 34 feet.');
  ok((await p.$$eval('#journal-fix ~ .pq-write .pq-chip.on',x=>x.length))===2,'fix box: both chips light');

  // ══ Show What You Know ═══════════════════════════════════════════════
  await p.evaluate(()=>switchTab('assignment'));await p.waitForTimeout(1000);
  for(const [id,v] of [['1a',8],['1b',3],['1c',34],['2a',24],['2b',22],['3a',2],['3b',20]])await p.fill('#ans-'+id,String(v));
  const BN=M('bonus');
  ok(/adds two|side walls/.test(await ans1(BN,1,28)),'bonus: a corner answer for the middle bite gets a hint');
  for(const [i,v] of [[0,28],[1,32],[2,4]])await ans1(BN,i,v);
  ok(await isOk1(BN,2),'bonus: corner 28, middle bite 32, 4 more feet');
  const PV=M('prove');
  for(const [i,v] of [[0,30],[1,30],[2,45]])await ans1(PV,i,v);
  ok(await isOk1(PV,2),'Prove It: both fences 30, bent pen holds 45');
  await p.fill('#journal-prove','The bent pen needs 30 feet of fence and so does the full rectangle. The bent one holds 45 square feet, less ground, but the same fence, so Bernardo is wrong.');
  ok((await p.$$eval('#journal-prove ~ .pq-write .pq-chip.on',x=>x.length))===3,'prove box: all three chips light');
  const t3=await playWin('wrap',true);
  ok(t3&&/area|perimeter|practice/i.test(t3),'window "wrap" ends closing Unit 11');

  // ══ the guide, progress, reload ══════════════════════════════════════
  const spots=await p.evaluate(()=>CW_DATA.guide.spots.map(s=>[s.sel,!!document.querySelector(s.sel)]));
  ok(spots.every(s=>s[1]),'every guide spot selector exists: '+spots.filter(s=>!s[1]).map(s=>s[0]).join(', '));
  ok((await p.$$eval('.cwg-man, .cwg-btn',x=>x.length))>0,'the guide is on the page');
  await p.evaluate(()=>switchTab('warmup'));await p.evaluate(()=>window.scrollTo(0,0));await p.waitForTimeout(1200);
  await p.evaluate(()=>(document.querySelector('.cwg-btn')||document.querySelector('.cwg-man')).click());await p.waitForTimeout(500);
  ok((await p.$$eval('.cwg-panel .cwg-q',x=>x.length))>0,'the guide\'s card opens with questions to ask');
  await p.click('.cwg-panel .cwg-q >> nth=0');await p.waitForTimeout(250);
  ok((await p.$$eval('.cwg-panel .cwg-a',x=>x.length))>0,'a question opens its answer under it');
  await p.keyboard.press('Escape');await p.waitForTimeout(200);
  ok((await p.$$eval('.cwg-panel.on',x=>x.length))===0,'Escape closes the guide\'s card');
  ok((await p.$$eval('.cw-dlg .cwg-man',x=>x.length))===0,'never two guides at once');
  ok(/Pen jobs/.test(await p.textContent('.progress-label')),'the progress label uses this lesson\'s word for its jobs');
  ok(/5 of 5 jobs/.test(await p.textContent('#progressPct')),'progress counts jobs, not tabs: '+await p.textContent('#progressPct'));

  await p.reload();await p.waitForTimeout(900);
  ok(await p.$eval(M('think')+' .pw-ask[data-id="p"] input',e=>e.disabled),'reload: the Think answers are still there');
  ok(await p.$eval('#ans-1c',e=>e.value==='34'),'reload: the Show What You Know boxes restore');
  await p.screenshot({path:path.join(OUT,'page.png'),fullPage:true});

  // the one-part-at-a-time view
  await p.goto(FILE);await p.waitForTimeout(1200);
  const steps=await p.evaluate(()=>document.querySelectorAll('#tab-warmup .osm-row, #tab-warmup .osm-first, #tab-warmup .osm-off').length
    +document.querySelectorAll('#tab-learn .osm-row, #tab-learn .osm-first, #tab-learn .osm-off').length);
  ok(steps>0,'one part at a time is on ('+steps+' parts across the first two tabs)');
  ok(await p.evaluate(()=>!!document.querySelector('.osm-bar')),'the step bar is there');
  await p.evaluate(()=>localStorage.setItem('oao.pq.clean','true'));
  await p.goto(FILE+'?steps=0');await p.waitForTimeout(900);
  ok((await p.$$eval('.cwg-man, .cwg-btn',x=>x.filter(e=>e.offsetParent!==null).length))===0,'clean mode: the guide is hidden');
  await p.evaluate(()=>localStorage.setItem('oao.pq.clean','false'));
  await p.setViewportSize({width:390,height:844});await p.goto(PAGE);await p.waitForTimeout(900);
  ok(await p.evaluate(()=>document.documentElement.scrollWidth)<=392,'no sideways scroll at 390 px');
  await p.screenshot({path:path.join(OUT,'page-390.png'),fullPage:true});

  await require('../../test/gather-jobs.js')(p,ok);   /* Gather My Answers: every typed answer under its job */
  ok(!errs.length,'no page errors '+errs.join(' | '));
  console.log(fails?fails+' FAIL':'play-through passed');
  await b.close();process.exit(fails?1:0);
})();

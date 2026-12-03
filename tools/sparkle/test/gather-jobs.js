// Gather My Answers lists every typed answer under its own job (Dec 2026 rule, added to the Units 11–12 plays).
// For each workshop job: every answered box inside the job (form inputs marked ok, and the kit tools' ask rows logged in
// oao.asklog:<page>) must appear in the journal text between "Job n:" and the next job.
// Usage at the end of a play, once the jobs are done:  await require('../../test/gather-jobs.js')(p,ok);
module.exports=async function(p,ok){
  const r=await p.evaluate(()=>{let ga;try{gatherAnswers();ga=document.getElementById('gatheredOutput').value;}catch(e){return {threw:e.message};}
    const jobsTxt=(ga.split(/MY WORKSHOP JOBS/)[1]||'');let L={};try{L=JSON.parse(localStorage.getItem('oao.asklog:'+location.pathname.split('/').pop())||'{}');}catch(e){}
    const J=(window.PQ_LESSON&&PQ_LESSON.jobs)||[],miss=[];let typed=0;
    J.forEach((j,i)=>{const el=j.go&&document.querySelector(j.go);if(!el)return;
      const sec=(jobsTxt.split(new RegExp('^Job '+(i+1)+':','m'))[1]||'').split(/^Job \d+:/m)[0];
      const vals=[];el.querySelectorAll('form.ok input, .ag-ask.ok input, .fb-ask.ok input, .sc-ask.ok input, .pw-ask.ok input').forEach(x=>{if(x.value.trim())vals.push(x.value.trim());});
      [...(el.matches('[data-mk-model]')?[el]:[]),...el.querySelectorAll('[data-mk-model]')].forEach(m=>{const o=L[m.getAttribute('data-mk-model')]||{};Object.keys(o).forEach(q=>vals.push(String(o[q]).split(' ')[0]));});
      vals.forEach(v=>{typed++;if(sec.indexOf(v)<0)miss.push('job '+(i+1)+': '+v);});});
    return {typed,miss,undef:/undefined/.test(ga)};});
  if(r.threw){ok(false,'Gather My Answers works ('+r.threw+')');return;}
  ok(r.typed>0&&!r.miss.length&&!r.undef,'Gather My Answers lists every typed answer under its job ('+r.typed+' answers'+(r.miss.length?'; missing '+r.miss.slice(0,6).join(', '):'')+')');
};

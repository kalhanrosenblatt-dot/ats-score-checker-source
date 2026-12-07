(() => {
  const by=id=>document.getElementById(id);
  const resume=by('resume'),kw=by('keywords'),err=by('err'),results=by('results'),empty=by('empty');
  const example='Jordan Example\nExample City | jordan@example.com\n\nExperience\nOperations Intern | Sample Company | 2025\n- Reconciled order data in Excel and flagged missing entries before weekly reporting.\n- Maintained a project scheduling sheet for three internal workstreams.\n- Documented the weekly handover process for new teammates.\n\nEducation\nAssociate degree, Business | 2025\n\nSkills\nExcel, project scheduling, reporting';
  function reset(){err.hidden=true;results.hidden=true;empty.hidden=false;by('points').replaceChildren();by('kw-results').hidden=true;}
  by('demo').addEventListener('click',()=>{reset();resume.value=example;kw.value='Excel, project scheduling, Power BI';resume.focus();});
  by('clear').addEventListener('click',()=>{resume.value='';kw.value='';reset();resume.focus();});
  by('check').addEventListener('submit',e=>{
    e.preventDefault();
    const r=window.ATSScore.score(resume.value,kw.value);
    reset();
    if(r.error){err.textContent=r.error;err.hidden=false;resume.focus();return;}
    by('score-value').textContent=r.value;
    for (const p of r.points) {
      const li=document.createElement('li'), title=document.createElement('div'), name=document.createElement('span'), points=document.createElement('span'), desc=document.createElement('p');
      title.className='metric';name.textContent=p.name;points.textContent=p.n+' / '+p.max;desc.className='hint';desc.textContent=p.tip;
      title.append(name,points);li.append(title,desc);by('points').append(li);
    }
    if (r.matches.length) {
      const found=r.matches.filter(x=>x.found).map(x=>x.term), missing=r.matches.filter(x=>!x.found).map(x=>x.term);
      by('kw-summary').textContent=found.length+' of '+r.matches.length+' entered terms matched.';
      by('kw-found').textContent=found.length?'Found: '+found.join(', '):'No entered terms found.';
      by('kw-missing').textContent=missing.length?'Not found: '+missing.join(', '):'All entered terms found.';
      by('kw-results').hidden=false;
    }
    empty.hidden=true;results.hidden=false;
    by('announce').textContent='Text readiness estimate: '+r.value+' out of 100.';
    if(window.matchMedia('(max-width: 760px)').matches) results.scrollIntoView({block:'start'});
  });
})();

(() => {
  const patterns = [
    ['Experience or projects', /^(?:(?:professional|relevant|work|employment|volunteer|clinical|research|technical)\s+)*(?:experience|projects|work history|employment history|internships)$/i],
    ['Education or training', /^(?:education(?:\s+(?:and|&)\s+training)?|training|certifications|licenses|qualifications)$/i],
    ['Skills', /^(?:(?:technical|core|professional|key|relevant)\s+)?(?:skills|competencies|tools)$/i]
  ];
  function prepared(x) { return x.normalize('NFKC').replace(/\r\n?/g, '\n'); }
  function hasTerm(text, term) {
    const escape = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
    return new RegExp('(?:^|[^\\p{L}\\p{N}])' + escape + '(?=$|[^\\p{L}\\p{N}])','iu').test(text);
  }
  function score(text, terms='') {
    const t = prepared(text.trim());
    const words = t.match(/[\p{L}\p{N}][\p{L}\p{N}'-]*/gu) || [];
    if (words.length < 40) return {error:'Paste at least 40 words from your resume to get a useful check.',words:words.length};
    const lines=t.split('\n').map(x=>x.trim()).filter(Boolean);
    const headings=patterns.map(([name,re])=>({name,found:lines.some(l=>re.test(l.replace(/[:\s]+$/g,'').trim()))}));
    const hasContact = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(t) || /(?:\+\d{1,3}[ .-]?)?\(?\d{3}\)?[ .-]?\d{3}[ .-]?\d{4}\b/.test(t);
    const hasDate = /\b(?:19|20)\d{2}\b|\b(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\.?\s+\d{2,4}\b/i.test(t);
    const bullets = lines.filter(l=>/^(?:[-*•▪◦‣–—]|\d{1,2}[).])\s+\S/u.test(l)).length;
    const issues = Number(/[�\u0000]/u.test(t)) + Number(/\t|[|│].+[|│]/u.test(t) || lines.filter(l=>/\S {5,}\S/.test(l)).length>1);
    const long = lines.filter(l=>l.split(/\s+/).length>42).length;
    const item = (name,n,max,tip) => ({name,n,max,tip});
    const points=[
      item('Recognizable sections',headings.filter(h=>h.found).length*10,30,headings.every(h=>h.found)?'Experience or projects, education or training, and skills headings were detected.':'Consider standard headings for the relevant sections not detected: '+headings.filter(h=>!h.found).map(h=>h.name).join(', ')+'.'),
      item('Contact and dates',Number(hasContact)*10+Number(hasDate)*10,20,[!hasContact?'An email address or common phone format was not detected.':'Contact pattern detected.',!hasDate?'Add clear dates for work or education where relevant.':'A year or date pattern was detected.'].join(' ')),
      item('Evidence in easy-to-scan bullets',Math.min(3,bullets)*5 + (long===0?10:long===1?5:0),25,(bullets<3?'Use short bullets where they improve readability. Lead with the action and include a verifiable outcome when available.':'At least three bullets were detected.')+(long?' Split unusually long lines where it helps a reader.':'')),
      item('Plain-text readability',Math.max(0,25-issues*10-(lines.length<6?5:0)),25,issues?'The pasted text shows possible encoding or column separators. Recheck the exported file in a plain-text editor.':lines.length<6?'Only a few separate lines were detected. Check whether copy and paste kept your paragraphs.':'No obvious broken characters or repeated column separators were detected.')
    ];
    const wanted=[...new Set(terms.split(/[,;\n]+/).map(x=>prepared(x.trim()).toLowerCase()).filter(Boolean))].slice(0,20);
    const matches=wanted.map(term=>({term,found:hasTerm(t,term)}));
    return {value:points.reduce((sum,p)=>sum+p.n,0),points,matches,words:words.length};
  }
  if (typeof module !== 'undefined' && module.exports) module.exports={score};
  else window.ATSScore={score};
})();

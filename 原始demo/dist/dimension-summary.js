const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));

export function renderDimensionSummary({id,title,score,grade='优秀',summary,metrics}) {
  return `<section class="card attitude-summary dimension-summary" id="${escapeHTML(id)}-summary" aria-label="${escapeHTML(title)}概况">
    <div class="attitude-summary-intro"><h1>${escapeHTML(title)} <strong>${escapeHTML(score)}</strong><span class="tag ${grade==='优秀'?'':'orange'}">${escapeHTML(grade)}</span></h1><p>${escapeHTML(summary)}</p></div>
    <div class="basic-grid dimension-summary-grid">${metrics.map(({value,unit='',parts,label,target,tone=''})=>`<a class="basic-stat dimension-summary-stat" href="#${escapeHTML(id)}-${escapeHTML(target)}" aria-label="${escapeHTML(label)}：${escapeHTML(value)}${escapeHTML(unit)}，查看分析"><strong class="${unit||parts?'basic-count':''} ${tone==='attention'?'is-attention':''}">${parts?parts.map(([amount,partUnit])=>`${escapeHTML(amount)}<small>${escapeHTML(partUnit)}</small>`).join(''):`${escapeHTML(value)}${unit?`<small>${escapeHTML(unit)}</small>`:''}`}</strong><span>${escapeHTML(label)}</span></a>`).join('')}</div>
  </section>`;
}

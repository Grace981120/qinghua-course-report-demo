const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));

export function renderDimensionSummary({id,title,score,metrics}) {
  return `<section class="card attitude-summary dimension-summary" id="${escapeHTML(id)}-summary" aria-label="${escapeHTML(title)}概况">
    <div class="attitude-summary-intro"><h1>${escapeHTML(title)} <strong>${escapeHTML(Number(score).toFixed(1))}</strong></h1></div>
    <div class="basic-grid dimension-summary-grid" style="--metric-columns:${metrics.length>7?Math.ceil(metrics.length/2):metrics.length}">${metrics.map(({value,unit='',parts,label,target,tone=''})=>`<a class="basic-stat dimension-summary-stat" href="#${escapeHTML(id)}-${escapeHTML(target)}" aria-label="${escapeHTML(label)}：${escapeHTML(value)}${escapeHTML(unit)}，查看分析"><strong class="${unit||parts?'basic-count':''} ${tone==='attention'?'is-attention':''}">${parts?parts.map(([amount,partUnit])=>`${escapeHTML(amount)}<small>${escapeHTML(partUnit)}</small>`).join(''):`${escapeHTML(value)}${unit?`<small>${escapeHTML(unit)}</small>`:''}`}</strong><span>${escapeHTML(label)}</span></a>`).join('')}</div>
  </section>`;
}

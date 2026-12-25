import {literacyData as data} from './literacy-data.js?v=literacy-skills-summary-20261208';
import {renderDimensionSummary} from './dimension-summary.js';

const escapeHTML = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const asset = name => `assets/figma/literacy-${name}.svg`;
const note = '<div class="dialog-note">本页为智慧医疗课程的素养分析示例，记录围绕证据辨析、方案表达、医工协作与患者权益编写。尚未接入真实课堂，能力判断仍需结合学生产出与后续表现。</div>';

function literacyEvidenceRows(item,index,kind){
 return '<div class="content-examples">'+item.examples.map((example,exampleIndex)=>
   '<button type="button" class="content-example" data-literacy-'+kind+'="'+index+'" data-example="'+exampleIndex+'" aria-label="查看'+escapeHTML(item.name)+' '+escapeHTML(example.time)+(example.category?' '+escapeHTML(example.category):'')+'课堂证据：'+escapeHTML(example.text)+'"><span class="content-time"><img src="assets/figma/content-img.svg" width="14" height="14" alt=""><time>'+escapeHTML(example.time)+'</time></span>'+(example.category?'<span class="literacy-civic-category" data-category="'+escapeHTML(example.category)+'">'+escapeHTML(example.category)+'</span>':'')+'<span>'+escapeHTML(example.text)+'</span></button>'
 ).join('')+'</div>';
}
function civicCard(item,index){
 return '<article class="content-detail-card"><div class="content-card-heading"><h3>'+escapeHTML(item.name)+'</h3><span class="content-card-count">'+item.examples.length+' 条</span></div>'+literacyEvidenceRows(item,index,'civic')+'</article>';
}
function advancedCard(item,index){
 const body=item.examples.length?literacyEvidenceRows(item,index,'advanced'):'<p class="literacy-advanced-empty">'+escapeHTML(item.empty)+'</p>';
 return '<article class="content-detail-card" id="literacy-advanced-'+index+'"><div class="content-card-heading"><h3>'+escapeHTML(item.name)+'</h3><span class="content-card-count">'+item.examples.length+' 条</span></div>'+body+'</article>';
}
function civicSection(){
 return '<section class="card section" id="literacy-values" aria-labelledby="literacy-values-title"><div class="section-heading"><h2 id="literacy-values-title">'+escapeHTML(data.civic.title)+'</h2></div><div class="attitude-insight"><img src="'+asset('ai')+'" width="16" height="16" alt=""><p>'+escapeHTML(data.civic.summary)+'</p></div><div class="content-feature-grid">'+data.civic.items.map(civicCard).join('')+'</div></section>';
}

export function initLiteracy({openDialog}) {
  const root=document.querySelector('#literacy');
  const summaryMetrics=[
    {value:data.civic.items.length,unit:'项',label:'课程思政',target:'values'},
    ...data.advanced.items.map((item,index)=>({value:item.examples.length,unit:'项',label:item.name,target:'advanced-'+index})),
    ...['critical','communication','collaboration'].map(id=>{const section=data.sections.find(item=>item.id===id);return {value:section.examples.length,unit:'项',label:section.name,target:id};})
  ];
  root.innerHTML=`${renderDimensionSummary({id:'literacy',title:'教学素养',score:data.score,summary:data.summary,metrics:summaryMetrics})}
    <section class="card section" aria-labelledby="literacy-analysis-title">
      <div class="section-heading"><h2 id="literacy-analysis-title">教学素养</h2></div>
      <div class="attitude-insight"><img src="${asset('ai')}" width="16" height="16" alt=""><p>${data.insight}</p></div>
      <div class="literacy-skill-grid">${data.sections.filter(s=>s.id!=='values').map(s=>`<article class="content-detail-card" id="literacy-${s.id}" aria-labelledby="literacy-${s.id}-title">
        <div class="content-card-heading"><h3 id="literacy-${s.id}-title">${s.name}</h3><span class="content-card-count">${s.examples.length} 条</span></div><p class="literacy-card-summary">${s.summary}</p>
        <div class="content-examples">${s.examples.map((e,i)=>`<button class="content-example" data-literacy-example="${s.id}" data-example="${i}" aria-label="查看${s.name} ${e.time}课堂证据：${escapeHTML(e.text)}"><span class="content-time"><img src="${asset('clock')}" width="14" height="14" alt=""><time>${e.time}</time></span><span>${escapeHTML(e.text)}</span></button>`).join('')}</div>
      </article>`).join('')}</div>
    </section>
    <section class="card section" id="literacy-advanced" aria-labelledby="literacy-advanced-title">
      <div class="section-heading"><h2 id="literacy-advanced-title">${escapeHTML(data.advanced.title)}</h2></div>
      <div class="attitude-insight"><img src="${asset('ai')}" width="16" height="16" alt=""><p>${escapeHTML(data.advanced.summary)}</p></div>
      <div class="literacy-advanced-grid"></div>
    </section>
    <footer><span><span class="status-dot"></span>DEMO · 本页为智慧医疗课程素养示例</span><a class="text-button muted" href="#overview">返回报告总览 ↑</a></footer>`;
  root.querySelector('[aria-labelledby="literacy-analysis-title"]').insertAdjacentHTML('beforebegin',civicSection());
  root.querySelector('.literacy-advanced-grid').innerHTML=data.advanced.items.map(advancedCard).join('');
  root.addEventListener('click',event=>{
    const button=event.target.closest('[data-literacy-example],[data-literacy-civic],[data-literacy-advanced]');
    if(!button) return;
    if(button.dataset.literacyCivic!==undefined||button.dataset.literacyAdvanced!==undefined){
      const civic=button.dataset.literacyCivic!==undefined;
      const item=(civic?data.civic.items:data.advanced.items)[Number(civic?button.dataset.literacyCivic:button.dataset.literacyAdvanced)];
      const record=item?.examples[Number(button.dataset.example)];
      if(!record)return;
      const body='<div class="content-evidence-time"><img src="assets/figma/content-img.svg" width="14" height="14" alt=""><time>'+escapeHTML(record.time)+'</time><span>课堂时间点</span></div><h3>课堂记录</h3><p>'+escapeHTML(record.text)+'</p>'+(civic?'':'<h3>观察维度</h3><p>'+escapeHTML(item.description)+'</p>')+note;
      openDialog(item.name+' · 课堂证据',body,(civic?'课程思政':'教学素养')+' / '+item.name);
      return;
    }

    const section=data.sections.find(s=>s.id===button.dataset.literacyExample);
    const record=section.examples[Number(button.dataset.example)];
    openDialog(`${section.name} · 课堂证据`,`<div class="content-evidence-time"><img src="${asset('clock')}" width="14" height="14" alt=""><time>${record.time}</time><span>课堂时间点</span></div><h3>课堂记录</h3><p>${escapeHTML(record.text)}</p><h3>分析与建议</h3><p>${section.summary}</p>${note}`,'教学素养 / '+section.name);
  });
}

import {literacyData as data} from './literacy-data.js?v=civic-short-titles-20261214';
import {renderDimensionSummary} from './dimension-summary.js?v=dimension-title-24-20261211';
import {initEvidenceListOverflow} from './evidence-list-overflow.js';
import {initAnalysisEvidenceDrawer} from './analysis-evidence.js?v=asr-evidence-nearest-20261231f-evidence-index-v1';
import {recordingData} from './recording-data.js';

const escapeHTML = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const asset = name => `assets/figma/literacy-${name}.svg`;
const note = '<div class="dialog-note">本页为概率论与数理统计课程的素养分析示例，记录围绕证据辨析、方案表达、医工协作与患者权益编写。尚未接入真实课堂，能力判断仍需结合学生产出与后续表现。</div>';
const civicAsr={
  '09:21':'概率论与数理统计问题往往需要临床、算法和信息安全等不同专业共同参与。大家要尊重彼此的专业判断，先把临床需求讲清楚，再一起讨论数据和技术方案。',
  '14:03':'人工智能进入医疗场景后，不能只看模型能不能给出答案。患者授权、隐私保护和人工复核都关系到技术责任，我们要结合具体使用情境判断边界。',
  '18:34':'回顾人工智能的发展，为什么有些方法在当时很有价值，后来又遇到瓶颈？请联系算力、数据和医学需求的变化，分析技术进步背后的条件。'
};
const advancedAsr={
  '31:42':'具身智能不只依靠内部计算，还要看身体怎样与环境相互作用。请比较身体、环境和计算这三个因素分别怎样影响智能行为。',
  '07:07':'医学问题和技术手段一直在变化。医工交叉需要既理解临床需求，又能用工程方法验证方案，这也是培养创新人才的重要原因。',
  '12:31':'课后请围绕一个行业问题开展研讨，并尝试提出概率论与数理统计方案。先明确问题和证据，再说明方案需要达到什么标准。',
  '06:33':'后续我们会安排行业调研分享。请大家先选择感兴趣的医疗场景，记录实际需求和现有做法，再思考可以研究的问题。'
};

function literacyEvidenceRows(item,index,kind){
 return '<div class="content-examples">'+item.examples.map((example,exampleIndex)=>
   '<button type="button" class="content-example" data-literacy-'+kind+'="'+index+'" data-example="'+exampleIndex+'" aria-label="查看'+escapeHTML(item.name)+' '+escapeHTML(example.time)+(example.category?' '+escapeHTML(example.category):'')+'课堂证据：'+escapeHTML(example.text)+'"><span class="content-time"><img src="assets/figma/content-img.svg" width="14" height="14" alt=""><time>'+escapeHTML(example.time)+'</time></span><span class="content-example-copy">'+escapeHTML(example.text)+'</span>'+(example.category?'<span class="literacy-civic-category" data-category="'+escapeHTML(example.category)+'">'+escapeHTML(example.category)+'</span>':'')+'</button>'
 ).join('')+'</div>';
}
function civicCard(item,index){
 return '<article class="content-detail-card"><div class="content-card-heading"><h3>'+escapeHTML(item.name)+'</h3><span class="content-card-count">'+item.examples.length+' 条</span></div>'+literacyEvidenceRows(item,index,'civic')+'</article>';
}
function advancedCard(item,index){
 const body=item.examples.length?literacyEvidenceRows(item,index,'advanced'):'<button type="button" class="literacy-advanced-empty" data-literacy-advanced="'+index+'" data-example="0" aria-label="查看'+escapeHTML(item.name)+'：'+escapeHTML(item.empty)+'">'+escapeHTML(item.empty)+'</button>';
 return '<article class="content-detail-card" id="literacy-advanced-'+index+'"><div class="content-card-heading"><h3>'+escapeHTML(item.name)+'</h3><span class="content-card-count">'+item.examples.length+' 条</span></div>'+body+'</article>';
}
function civicSection(){
 return '<section class="card section" id="literacy-values" aria-labelledby="literacy-values-title"><div class="section-heading"><h2 id="literacy-values-title">'+escapeHTML(data.civic.title)+'</h2></div><div class="attitude-insight"><img src="'+asset('ai')+'" width="16" height="16" alt=""><p>'+escapeHTML(data.civic.summary)+'</p></div><div class="content-feature-grid">'+data.civic.items.map(civicCard).join('')+'</div></section>';
}

export function initLiteracy({openDialog}) {
  const root=document.querySelector('#literacy');
  const openCivicEvidence=initAnalysisEvidenceDrawer({id:'literacy-civic',title:'课程思政',groups:data.civic.items.map(item=>({label:item.name,topics:item.examples.map(example=>({title:example.text,tag:example.category,examples:[{time:example.time,asr:civicAsr[example.time]}]}))}))});
  const skillSections=data.sections.filter(section=>section.id!=='values');
  const openSkillEvidence=initAnalysisEvidenceDrawer({id:'literacy-skills',title:'教学素养',groups:skillSections.map(section=>({label:section.name,topics:section.examples.map(example=>({title:example.text,examples:[{time:example.time,asr:recordingData.transcript.find(row=>row.time===example.time.split(':').map(Number).reduce((total,part)=>total*60+part,0))?.text||example.text}]}))}))});
  const openAdvancedEvidence=initAnalysisEvidenceDrawer({id:'literacy-advanced',title:data.advanced.title,groups:data.advanced.items.map(item=>({label:item.name,topics:item.examples.length?item.examples.map(example=>({title:example.text,examples:[{time:example.time,asr:advancedAsr[example.time]}]})):[{title:item.empty,examples:[]}]}))});
  const civicRichness=data.civic.items.find(item=>/丰富性/.test(item.name))||data.civic.items[0];
  const civicRichnessCount=civicRichness?.examples?.length||0;
  const summaryMetrics=[
    {value:civicRichnessCount,unit:'项',label:'思政元素丰富性',target:'values'},
    ...data.advanced.items.map((item,index)=>({value:item.examples.length,unit:'项',label:item.name,target:'advanced-'+index})),
    ...['critical','communication','collaboration'].map(id=>{const section=data.sections.find(item=>item.id===id);return {value:section.examples.length,unit:'项',label:section.name,target:id};})
  ];
  root.innerHTML=`${renderDimensionSummary({id:'literacy',title:'教学素养',score:data.score,summary:data.summary,metrics:summaryMetrics})}
    <section class="card section" aria-labelledby="literacy-analysis-title">
      <div class="section-heading"><h2 id="literacy-analysis-title">教学素养</h2></div>
      <div class="attitude-insight"><img src="${asset('ai')}" width="16" height="16" alt=""><p>${data.insight}</p></div>
      <div class="literacy-skill-grid">${skillSections.map(s=>`<article class="content-detail-card" id="literacy-${s.id}" aria-labelledby="literacy-${s.id}-title">
        <div class="content-card-heading"><h3 id="literacy-${s.id}-title">${s.name}</h3><span class="content-card-count">${s.examples.length} 条</span></div><p class="literacy-card-summary">${s.summary}</p>
        <div class="content-examples">${s.examples.map((e,i)=>`<button class="content-example" data-literacy-example="${s.id}" data-example="${i}" aria-label="查看${s.name} ${e.time}课堂证据：${escapeHTML(e.text)}"><span class="content-time"><img src="${asset('clock')}" width="14" height="14" alt=""><time>${e.time}</time></span><span>${escapeHTML(e.text)}</span></button>`).join('')}</div>
      </article>`).join('')}</div>
    </section>
    <section class="card section" id="literacy-advanced" aria-labelledby="literacy-advanced-title">
      <div class="section-heading"><h2 id="literacy-advanced-title">${escapeHTML(data.advanced.title)}</h2></div>
      <div class="attitude-insight"><img src="${asset('ai')}" width="16" height="16" alt=""><p>${escapeHTML(data.advanced.summary)}</p></div>
      <div class="literacy-advanced-grid"></div>
    </section>
    <footer><span><span class="status-dot"></span>DEMO · 本页为概率论与数理统计课程素养示例</span><a class="text-button muted" href="#overview">返回报告总览 ↑</a></footer>`;
  root.querySelector('[aria-labelledby="literacy-analysis-title"]').insertAdjacentHTML('beforebegin',civicSection());
  root.querySelector('.literacy-advanced-grid').innerHTML=data.advanced.items.map(advancedCard).join('');
  initEvidenceListOverflow(root);
  root.addEventListener('click',event=>{
    const button=event.target.closest('[data-literacy-example],[data-literacy-civic],[data-literacy-advanced]');
    if(!button) return;
    if(button.dataset.literacyCivic!==undefined){openCivicEvidence(Number(button.dataset.literacyCivic),Number(button.dataset.example),0);return;}
    if(button.dataset.literacyAdvanced!==undefined){
      openAdvancedEvidence(Number(button.dataset.literacyAdvanced),Number(button.dataset.example),0);return;
    }

    const sectionIndex=skillSections.findIndex(section=>section.id===button.dataset.literacyExample);
    if(sectionIndex>=0)openSkillEvidence(sectionIndex,Number(button.dataset.example),0);
  });
}

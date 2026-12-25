import {contentData as data} from './content-data.js?v=content-summary-20261208';
import {renderDimensionSummary} from './dimension-summary.js';
import {initGoalEvidenceDrawer} from './goal-evidence.js';
import {recordingData,recordingTime} from './recording-data.js';

const escapeHTML = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const asset = name => `assets/figma/content-${name}.svg`;
const note = '<div class="dialog-note">本页为智慧医疗课程示例；案例与转写围绕临床辅助决策编写，尚未接入真实课堂视频。</div>';
const depthExplanations={
  '记忆':'讲解知识的名称、定义、特征或基本结论。',
  '运用':'结合具体情境，解释或示范如何运用概念、程序或原理解决问题。',
  '发现':'展开比较、推理、验证或归纳过程，呈现如何得出新的概念、方法或规律。'
};
const statusLabels={achieved:'达成',partial:'部分达成',unmet:'未达成'};
function outcomeMap(kind) {
  const goals=kind==='goals';
  const goalGroups=[...data.goalGroups];
  ['知识目标','能力目标','素质目标'].forEach(title=>{if(!goalGroups.some(group=>group.title===title))goalGroups.push({title,items:[]});});
  const groups=goals?goalGroups:[
    {title:'重点',items:data.challenges.slice(0,3).map((text,index)=>({text:text.replace(/^重点：/,''),status:data.challengeStatuses[index]}))},
    {title:'难点',items:data.challenges.slice(3).map((text,index)=>({text:text.replace(/^难点：/,''),status:data.challengeStatuses[index+3]}))}
  ];
  const title=goals?'教学目标':'教学重难点';
  const score=goals?data.goalAttainment:data.challengeAttainment;
  const branch=`<svg focusable="false" aria-hidden="true"><defs><linearGradient id="content-branch-${kind}" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#1d70f2"/><stop offset=".58" stop-color="#8ab7fa"/><stop offset="1" stop-color="#d6e5ff"/></linearGradient></defs><g fill="none" stroke="url(#content-branch-${kind})" stroke-width="10" stroke-opacity=".72" stroke-linecap="butt" stroke-linejoin="round">${groups.map(()=>'<path/>').join('')}</g></svg>`;
  return `<div class="content-outcome ${goals?'is-triple':'is-pair'}" role="group" aria-label="${title}达成情况">
    <div class="content-outcome-score" aria-label="${title}达成率 ${score}%"><strong>${score}<small>%</small></strong><span>${goals?'目标':'重难点'}达成率</span></div>
    <div class="content-outcome-branches" aria-hidden="true">${branch}</div>
    <div class="content-outcome-groups">${groups.map((group,groupIndex)=>`<div class="content-outcome-group"><h3>${group.title}</h3><div class="content-outcome-items">${group.items.map((item,itemIndex)=>{
      const index=goals?groupIndex:groupIndex*3+itemIndex;
      return `<button type="button" class="content-outcome-item" data-content-node="${kind}" data-index="${index}" aria-label="查看${title}：${escapeHTML(item.text)}，${statusLabels[item.status]}"><span class="content-outcome-text">${escapeHTML(item.text)}</span><span class="content-outcome-status is-${item.status}">${statusLabels[item.status]}</span></button>`;
    }).join('')}</div></div>`).join('')}</div>
  </div>`;
}
function alignOutcomeBranches(root) {
  const resizeObserver = new ResizeObserver(entries => {
    entries.forEach(({target:outcome}) => {
      const branch = outcome.querySelector('.content-outcome-branches');
      const svg = branch.querySelector('svg');
      const {width,height,top} = branch.getBoundingClientRect();
      if (!width || !height) return;

      const center = height / 2;
      const paths = svg.querySelectorAll('path');
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
      outcome.querySelectorAll('.content-outcome-group').forEach((group,index) => {
        const rect = group.getBoundingClientRect();
        const target = rect.top + rect.height / 2 - top;
        const direction = Math.sign(target - center);
        if (!direction) {
          paths[index].setAttribute('d', `M0 ${center} H${width}`);
          return;
        }

        const straight = Math.min(30, width * .22);
        const curveEnd = width - straight;
        const corner = Math.min(40, (curveEnd - straight) / 2);
        const path = `M0 ${center} H${straight}
          C${straight + corner} ${center},${curveEnd - corner} ${target},${curveEnd} ${target}
          H${width}`;
        paths[index].setAttribute('d', path);
      });
    });
  });
  root.querySelectorAll('.content-outcome').forEach(outcome => resizeObserver.observe(outcome));
}
function exampleRows(examples,kind,index) {
  return `<div class="content-examples">${examples.map((e,i)=>`<button class="content-example" data-content-example="${kind}" data-index="${index}" data-example="${i}" aria-label="查看${e.time}${e.type?`${escapeHTML(e.type)}类`:''}课堂证据：${escapeHTML(e.text)}"><span class="content-time"><img src="${asset('img')}" width="14" height="14" alt=""><time>${e.time}</time></span>${e.type?`<span class="content-example-type is-${e.type==='生活'?'life':'production'}">${escapeHTML(e.type)}</span>`:''}<span class="content-example-copy">${escapeHTML(e.text)}</span></button>`).join('')}</div>`;
}
function depthBreadthCards() {
  return `<div class="content-depth-grid">${data.depthBreadth.map((point,index)=>`<button type="button" class="content-depth-card" data-depth-index="${index}" aria-label="查看 ${recordingTime(point.evidenceTimes[0])} 的知识点${escapeHTML(point.title)}，讲解层级${point.depth}：${depthExplanations[point.depth]}"><span class="content-time content-depth-time"><img src="${asset('img')}" width="14" height="14" alt=""><time>${recordingTime(point.evidenceTimes[0])}</time></span><strong>${escapeHTML(point.title)}</strong><span class="content-depth-level is-${point.depth==='记忆'?'memory':point.depth==='运用'?'application':'discovery'}">${point.depth}<span class="content-depth-tooltip" aria-hidden="true">${depthExplanations[point.depth]}</span></span></button>`).join('')}</div>`;
}
function knowledgeErrorCards() {
  return `<div class="content-depth-grid">${data.knowledgeErrors.map((error,index)=>`<button type="button" class="content-depth-card content-error-card" data-error-index="${index}" aria-label="查看 ${escapeHTML(error.time)} 的知识性错误：${escapeHTML(error.title)}"><span class="content-time content-depth-time"><img src="${asset('img')}" width="14" height="14" alt=""><time>${escapeHTML(error.time)}</time></span><strong>${escapeHTML(error.title)}</strong><span class="content-error-source">${escapeHTML(error.source)}</span></button>`).join('')}</div>`;
}
export function initContent({openDialog,navigate}) {
  const root=document.querySelector('#content');
  const openGoalEvidence=initGoalEvidenceDrawer({goals:data.goals});
  const summaryMetrics=[
    {value:data.goals.length,unit:'项',label:'教学目标',target:'goals'},
    {value:data.challenges.length,unit:'项',label:'教学重难点',target:'challenges'},
    {value:data.practice.length,unit:'个',label:'理论联系实际',target:'practice'},
    {value:data.depthBreadth.length,unit:'个',label:'内容深度与广度',target:'depth-breadth'},
    {value:data.knowledgeErrors.length,unit:'处',label:'知识性错误',target:'knowledge-errors',tone:'attention'},
    {value:data.features.reduce((total,feature)=>total+feature.examples.length,0),unit:'次',label:'学科特点',target:'features'}
  ];
  const contents={
    goals:outcomeMap('goals'),
    challenges:outcomeMap('challenges'),
    features:`<div class="content-feature-grid">${data.features.map((f,i)=>`<article class="content-detail-card"><div class="content-card-heading"><h3>${escapeHTML(f.name)}</h3><span class="content-card-count">${f.examples.length} 条</span></div>${exampleRows(f.examples,'features',i)}</article>`).join('')}</div>`,
    practice:`<div class="content-practice-grid">${data.practice.map((p,i)=>`<article class="content-detail-card"><span class="content-label">知识</span><div class="content-card-heading"><h3>${escapeHTML(p.knowledge)}</h3><span class="content-card-count">${p.examples.length} 条</span></div><span class="content-label">案例</span>${exampleRows(p.examples,'practice',i)}</article>`).join('')}</div>`,
    'depth-breadth':depthBreadthCards(),
    'knowledge-errors':knowledgeErrorCards()
  };
  root.innerHTML=`${renderDimensionSummary({id:'content',title:'教学内容',score:data.score,summary:data.summary,metrics:summaryMetrics})}
    ${data.sections.map(s=>`<section class="card section" id="content-${s.id}" aria-labelledby="content-${s.id}-title"><div class="section-heading"><h2 id="content-${s.id}-title">${s.name}</h2></div><div class="attitude-insight"><img src="${asset('img111111')}" width="16" height="16" alt=""><p>${s.id==='goals'?`共呈现 ${data.goals.length} 个教学目标。`:''}${s.summary}</p></div>${contents[s.id]}</section>`).join('')}
    <footer><span><span class="status-dot"></span>DEMO · 本页为智慧医疗课程内容示例</span><a class="text-button muted" href="#overview">返回报告总览 ↑</a></footer>`;
  alignOutcomeBranches(root);
  root.addEventListener('click',event=>{
    const button=event.target.closest('[data-content-node],[data-content-all],[data-content-example],[data-depth-index],[data-error-index]');
    if(!button) return;
    if(button.dataset.errorIndex!==undefined) {
      const error=data.knowledgeErrors[Number(button.dataset.errorIndex)];
      if(!error)return;
      openDialog(error.title,`<div class="content-error-dialog"><span class="content-time"><img src="${asset('img')}" width="14" height="14" alt=""><time>${escapeHTML(error.time)}</time></span><span class="content-error-source">${escapeHTML(error.source)}</span><h3>错误内容</h3><p>${escapeHTML(error.original)}</p><h3>修正建议</h3><p>${escapeHTML(error.correction)}</p></div>`,'教学内容 / 知识性错误');
      return;
    }
    if(button.dataset.depthIndex!==undefined) {
      const point=data.depthBreadth[Number(button.dataset.depthIndex)];
      if(!point)return;
      const rows=point.evidenceTimes.map(time=>recordingData.transcript.find(row=>row.time===time)).filter(Boolean);
      openDialog(point.title,`<div class="content-depth-dialog"><span class="content-depth-dialog-level">${point.depth} · ${depthExplanations[point.depth]}</span><h3>课堂转写</h3><div class="content-depth-asr-list">${rows.map(row=>`<article><time>${recordingTime(row.time)}</time><p>${escapeHTML(row.text)}</p></article>`).join('')}</div></div>`,'教学内容 / 内容深度与广度');
      return;
    }
    const {contentNode,contentAll,contentExample,index,example}=button.dataset;
    if(contentNode || contentAll) {
      const kind=contentNode||contentAll, section=data.sections.find(s=>s.id===kind);
      if(kind==='goals') {openGoalEvidence(contentNode?Number(index):0);return;}
      const items=contentNode?[data[kind][Number(index)]]:data[kind];
      openDialog(contentNode?`${section.name} · ${Number(index)+1}`:section.name,`<ol class="content-dialog-list" ${contentNode?`start="${Number(index)+1}"`:''}>${items.map(t=>`<li>${escapeHTML(t)}</li>`).join('')}</ol><h3>分析与建议</h3><p>${section.summary}</p>${note}`,'教学内容 / '+section.name);
      return;
    }
    const group=data[contentExample][Number(index)],record=group.examples[Number(example)];
    const title=contentExample==='features'?group.name:'理论联系实际';
    openDialog(`${title} · 课堂证据`,`<div class="content-evidence-time"><img src="${asset('img')}" width="14" height="14" alt=""><time>${record.time}</time><span>课堂时间点</span>${record.type?`<span class="content-example-type is-${record.type==='生活'?'life':'production'}">${escapeHTML(record.type)}</span>`:''}</div>${group.knowledge?`<h3>关联知识</h3><p>${group.knowledge}</p>`:''}<h3>课堂记录</h3><p>${record.text}</p>${note}`,'教学内容 / '+title);
  });
}

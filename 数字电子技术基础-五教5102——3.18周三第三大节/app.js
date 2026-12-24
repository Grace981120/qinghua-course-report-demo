import {courseData} from './course-data.js?v=dze318-20261224';
import {mergedReportData} from './merged-report-data.js?merged=2';
import {initRecording} from './recording.js?v=audit-fix-20261224';
import {literacyData} from './literacy-data.js?v=literacy-318-20261223a';
import {initLiteracy} from './literacy.js?v=advanced-evidence-drawer-20261216';
import {effectData} from './effect-data.js?v=effect-summary-20261208';
import {initEffect} from './effect.js?v=student-charts-click-20261216';
import {methodData} from './method-data.js?v=audit-fix-20261224';
import {initMethod} from './method.js?v=audit-fix-20261224';
import {contentData} from './content-data.js?v=asr-merge-20261223b';
import {initContent} from './content.js?v=audit-fix-20261224';
import {attitudeData} from './attitude-data.js?v=audit-fix2-20261224';
import {initAttitude} from './attitude.js?v=audit-fix-20261224';
import {initReportSectionNav} from './report-section-nav.js?v=overview-active-20261221';
import {initAiAssistant} from './ai-assistant.js?v=ai-collapse-20261210';
import {rubricData} from './rubric-data.js?v=audit-fix2-20261224';
import {initReportFloatingActions,setReportFloatingActionsPage,getReportTextEdits} from './report-floating-actions.js?v=recording-toolbar-20261210';

const scoreByName = Object.fromEntries(mergedReportData.dimensions.map(item=>[item.name,item.score]));
const dimensions = [
  {name:'教学态度',score:scoreByName['教学态度'],weight:25,description:attitudeData.description,insight:attitudeData.summary,metrics:attitudeData.sections.map(s=>[s.name,s.observation,s.status])},
  {name:'教学内容',score:scoreByName['教学内容'],weight:20,description:contentData.description,insight:contentData.summary,metrics:contentData.sections.map(s=>[s.name,s.observation,s.status])},
  {name:'教学方法',score:scoreByName['教学方法'],weight:20,description:methodData.description,insight:methodData.summary,metrics:methodData.sections.map(s=>[s.name,s.observation,s.status])},
  {name:'教学素养',score:scoreByName['教学素养'],weight:15,description:literacyData.description,insight:literacyData.summary,metrics:literacyData.sections.map(s=>[s.name,s.observation,s.status])}
];
const overallScore = mergedReportData.overallScore;
const comparisonScores = {course:null,college:null,school:null};
const comparisonRanges = [
  {id:'course',label:'本课程均分'},
  {id:'college',label:'本学院均分'},
  {id:'school',label:'全校均分'}
];
let selectedComparison = 'school';
const overviewInsights = [
 {id:'highlights',title:'课堂亮点',items:[
  {title:'教学方法多样、提问设计丰富',description:'课堂运用启发式、讨论式、案例教学与任务驱动等 4 类教学方法；23 次提问覆盖 4MAT 4 种问类与布鲁姆 5 个认知层级。'},
  {title:'理论联系实际频繁',description:'5 次理论联系实际，涵盖 CMOS 噪声容限抗干扰、Dennard 缩放定律、芯片散热产业、宿舍 USB 扩展坞与消防总线等工程与生活案例。'},
  {title:'教学素养培养多环节落地',description:'教学素养得分 95.0：审辩思维提问（3 分 37 秒）、口头表达邀请（3 分 44 秒）、小组合作（58 秒）与课程思政（55 秒）等活动均在课堂出现。'}
 ]},
 {id:'improvements',title:'可提升',items:[
  {title:'提升课堂管控',description:'课堂效果维度仅51.7分，明显低于其他维度，反映课堂吸引力与秩序管理仍有较大差距。建议课前5分钟设置‘电路故障快问’签到任务（如判断OD门输出电平），绑定平时分；同步启用教室前排‘专注区’标识并动态巡视提醒，强化课堂互动设计。'},
  {title:'精简口语冗余',description:'语气词高频（‘这个’317次、‘对吗’64次）、语速过快（281字/分钟）削弱表达清晰度。建议录制微课片段自检，用‘三秒停顿法’替代填充词；关键概念（如‘高阻态’）后强制静默2秒+板书强化，提升信息接收效率。'},
  {title:'强化目标导引',description:'课程目标、重难点全程未明确呈现，导致学生认知锚点缺失。建议首屏PPT用‘三句话目标卡’呈现：知识（掌握OD门电气隔离原理）、能力（设计宿舍USB扩展电路）、素养（理解总线共享的系统思维），每模块结束时回扣目标达成度。'}
 ]}
];
const $ = selector => document.querySelector(selector);
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
let shownSeries = [true,false,false];
let toastTimer;
function toast(message) { $('#toast').textContent = message; $('#toast').classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => $('#toast').classList.remove('show'),2800); }
function renderOverviewInsights() {
  const icons = {
    highlights:'<svg class="overview-insight-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/><path d="M7 10v12"/></svg>',
    improvements:'<svg class="overview-insight-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 9-6 6"/><path d="M9 9h6v6"/><path d="M4 20V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14"/><path d="M22 20H2"/></svg>'
  };
  $('#overview-insights').innerHTML = overviewInsights.map(group=>`<section class="overview-insight-module overview-insight-${group.id}" aria-labelledby="overview-${group.id}-title"><h3 id="overview-${group.id}-title">${icons[group.id]}${escapeHTML(group.title)}</h3><div class="overview-insight-list">${group.items.map(item=>`<article class="overview-insight-item"><h4>${escapeHTML(item.title)}</h4><p>${escapeHTML(item.description)}</p></article>`).join('')}</div></section>`).join('');
}
function renderDimensionCards(target,ranges,{deltaInTag=false}={}) {
  target.innerHTML = dimensions.map((dimension,index) => {
    const comparisons = ranges.map(range => ({label:range.label,baseline:comparisonScores[range.id]}));
    const comparisonRows = comparisons.map(({label,baseline}) => {
      if(baseline===null)return `<div class="dimension-comparison-row"><span class="dimension-comparison-label">${label}</span><span class="dimension-comparison-values"><b>无法评估</b></span></div>`;
      const difference = dimension.score-baseline;
      const isEqual = Math.abs(difference)<.05;
      const direction = isEqual ? '' : difference>0 ? '↑' : '↓';
      const result = isEqual ? '0' : `${direction} ${Math.abs(difference).toFixed(1)}`;
      return `<div class="dimension-comparison-row"><span class="dimension-comparison-label">${label}</span><span class="dimension-comparison-values"><b>${baseline.toFixed(1)}</b>${deltaInTag?'':`<strong class="${difference<0?'is-below':Math.abs(difference)<.05?'is-equal':'is-above'}" aria-label="${Math.abs(difference)<.05?'持平':`${difference>0?'高出':'低于'} ${Math.abs(difference).toFixed(1)}分`}">${result}</strong>`}</span></div>`;
    }).join('');
    const description = comparisons.map(({label,baseline})=>baseline===null?`${label} 无对照数据`:`${label} ${baseline.toFixed(1)}分`).join('；');
    const selectedDifference=comparisons[0].baseline===null?0:dimension.score-comparisons[0].baseline;
    const selectedEqual=Math.abs(selectedDifference)<.05;
    const selectedDirection=selectedEqual?'':selectedDifference>0?'↑':'↓';
    const deltaTag=deltaInTag?`<span class="dimension-tag-delta ${selectedDifference<0?'is-below':selectedEqual?'is-equal':'is-above'}">${selectedEqual?'0':`${selectedDirection} ${Math.abs(selectedDifference).toFixed(1)}`}</span>`:'';
    const needsImprovement=dimension.score<80;
    return `<button class="dimension-card" data-dimension="${index}" aria-haspopup="dialog" aria-controls="detail-dialog" aria-label="${dimension.name} ${dimension.score.toFixed(1)}分；${description}；查看观测点评分"><span class="card-arrow" aria-hidden="true">↗</span><div class="dimension-card-top"><strong class="dimension-score">${dimension.score.toFixed(1)}</strong><h3>${dimension.name}</h3><span class="tag ${needsImprovement?'orange':''}">${needsImprovement?'可提升':'优势'}${deltaTag}</span></div><div class="dimension-comparison" aria-hidden="true">${comparisonRows}</div></button>`;
  }).join('');
}
function renderDimensions() {
  renderDimensionCards($('#dimensions'),comparisonRanges);
}
function renderReferenceDimensionCard() {
  $('#dimension-reference-card').innerHTML=dimensions.map((dimension,index)=>{
    const comparisons=comparisonRanges.map(range=>{
      const baseline=comparisonScores[range.id];
      return {...range,baseline,difference:baseline===null?null:dimension.score-baseline};
    });
    const summary='暂无本课程、学院与全校对照数据，无法评估。';
    const statusText='无对照数据';
    const status='无法评估';
    const rows=comparisons.map(({label,baseline})=>{
      return `<span class="dimension-reference-row"><span class="dimension-reference-baseline"><span>${label}</span><strong>无法评估</strong></span><b class="is-equal">—</b></span>`;
    }).join('');
    return `<button type="button" class="dimension-reference-card" data-dimension="${index}" aria-haspopup="dialog" aria-controls="detail-dialog" aria-label="${dimension.name} ${dimension.score.toFixed(1)} 分，${summary}查看观测点评分">
      <span class="dimension-reference-head"><strong>${dimension.name}</strong><span class="dimension-reference-badge ${status==='可提升'?'is-attention':''}">${statusText}</span></span>
      <span class="dimension-reference-primary"><span><strong>${dimension.score.toFixed(1)}</strong></span><span>本课节得分</span></span>
      <span class="dimension-reference-comparisons" aria-hidden="true"><span class="dimension-reference-row dimension-reference-labels"><span>对比基准</span><span>本课节差值</span></span>${rows}</span>
    </button>`;
  }).join('');
}
function renderRadar() {
  const center = [175,135], radius = 96;
  const point = (i,amount) => [center[0] + Math.sin(i*Math.PI*2/4)*radius*amount,center[1]-Math.cos(i*Math.PI*2/4)*radius*amount];
  const polygon = values => values.map((v,i) => point(i,v/100).map(n=>n.toFixed(2)).join(',')).join(' ');
  const values = [dimensions.map(d=>d.score),dimensions.map(d=>d.score),dimensions.map(d=>d.score)];
  const colors = ['#1d70f2','#b4bac0','#e545d2'];
  const labels = [[175,21,'middle'],[271,135,'start'],[175,249,'middle'],[79,135,'end']];
  const ringRadii = [.2,.4,.6,.8,1];
  const radarBands = ringRadii.slice().reverse().map((r,i)=>`<circle cx="175" cy="135" r="${radius*r}" fill="${i%2===0?'#f1f4f8':'#fcfdff'}"/>`).join('');
  const radarOutlines = ringRadii.map(r=>`<circle cx="175" cy="135" r="${radius*r}" fill="none" stroke="#e3e8ef" stroke-width="1"/>`).join('');
  $('#radar').innerHTML = `<svg viewBox="0 0 350 270" role="img" aria-labelledby="radar-title"><title id="radar-title">AI 教评得分 ${overallScore.toFixed(1)} 分；四维评价对比：${values.map((series,i)=> shownSeries[i] ? ['本课节','本课程','全校课程'][i]+' '+series.map((v,j)=>dimensions[j].name+v+'分').join('，') : '').filter(Boolean).join('；')}</title>${radarBands}${radarOutlines}${dimensions.map((d,i)=>`<line x1="175" y1="135" x2="${point(i,1)[0]}" y2="${point(i,1)[1]}" stroke="#e9ecf0"/>`).join('')}${[1,2,0].map(i=>shownSeries[i]?`<polygon points="${polygon(values[i])}" fill="${colors[i]}" fill-opacity="${i===0?.12:.04}" stroke="${colors[i]}" stroke-width="${i===0?2:1.5}" ${i?'stroke-dasharray="3 3"':''}/>`:'').join('')}${shownSeries[0]?values[0].map((v,i)=>`<circle cx="${point(i,v/100)[0]}" cy="${point(i,v/100)[1]}" r="2.6" fill="#1d70f2" stroke="white" stroke-width="1"/>`).join(''):''}${labels.map(([x,y,anchor],i)=>`<g class="axis-label" data-dimension="${i}"><text x="${x}" y="${y}" text-anchor="${anchor}">${dimensions[i].name}</text><text class="value" x="${x}" y="${y+16}" text-anchor="${anchor}">${dimensions[i].score}</text></g>`).join('')}</svg>`;
}
function openDialog(title,body,eyebrow='评价详情',options={}) {
  const dialog = $('#detail-dialog');
  const gradePopover = $('#rubric-grade-popover');
  if (gradePopover) gradePopover.hidden = true;
  const isRubric = options.kind==='rubric';
  dialog.classList.toggle('rubric-dialog',isRubric);
  if (isRubric) { dialog.removeAttribute('aria-labelledby'); dialog.setAttribute('aria-label','四维观测点评分'); }
  else { dialog.removeAttribute('aria-label'); dialog.setAttribute('aria-labelledby','dialog-title'); }
  $('#dialog-title').textContent = title;
  $('#dialog-eyebrow').textContent = eyebrow;
  $('#dialog-eyebrow').hidden = !eyebrow;
  const subtitle = $('#dialog-subtitle');
  subtitle.textContent = options.subtitle || '';
  subtitle.hidden = !options.subtitle;
  const headerTabs = $('#dialog-header-tabs');
  headerTabs.innerHTML = options.headerTabs || '';
  headerTabs.hidden = !options.headerTabs;
  $('#dialog-body').innerHTML = body;
  if (!dialog.open) dialog.showModal();
}
const dimensionRoutes = ['attitude','content','method','literacy'];
const formatRubricScore = value => Number.isInteger(value) ? String(value) : value.toFixed(1);
function renderRubricPanel(index) {
  const dimension = dimensions[index];
  const indicators = rubricData[index].indicators;
  const cards = indicators.map((indicator,indicatorIndex)=>{
    const rows = indicator.points.map((point,pointIndex)=>{
      const scoreLabel = point.scored ? `<strong>${point.score===null?'—':formatRubricScore(point.score)}</strong><span> / ${point.max} 分</span>` : '<strong>不计分</strong>';
      const score = point.scored && point.grades.length ? `<button type="button" class="rubric-point-score ${point.score<8?'is-below':''}" data-rubric-score="${index}-${indicatorIndex}-${pointIndex}" aria-label="${escapeHTML(point.name)}：${point.score} 分，满分 ${point.max} 分；查看评分档位" aria-describedby="rubric-grade-popover">${scoreLabel}<span class="rubric-score-hint" aria-hidden="true">ⓘ</span></button>` : `<div class="rubric-point-score is-unscored">${scoreLabel}</div>`;
      return `<div class="rubric-point-row"><div class="rubric-point-name"><span>观测点 ${String(pointIndex+1).padStart(2,'0')}</span><h5>${escapeHTML(point.name)}</h5></div><div class="rubric-point-performance"><span>课堂表现</span><p>${escapeHTML(point.performance)}</p></div><div class="rubric-point-result">${score}</div></div>`;
    }).join('');
    const action = indicator.target ? `<button type="button" data-rubric-dimension="${index}" data-rubric-target="${escapeHTML(indicator.target)}" aria-label="查看${escapeHTML(indicator.name)}详细分析">查看分析 <span aria-hidden="true">↗</span></button>` : '';
    return `<article class="rubric-indicator-card" aria-labelledby="rubric-indicator-${index}-${indicatorIndex}"><div class="rubric-indicator-head"><div class="rubric-indicator-heading"><h4 id="rubric-indicator-${index}-${indicatorIndex}">${escapeHTML(indicator.name)}</h4></div>${action}</div><div class="rubric-point-list">${rows}</div></article>`;
  }).join('');
  return `<div class="rubric-dimension-summary"><div class="rubric-score-rule"><p>量表由一级维度、二级指标、三级观测点构成，根据各层配置自动计算得分。指标分和维度分均换算为百分制，保留 1 位小数。维度分 = 该维度下计分观测点的实际得分之和 ÷ 计分观测点的满分之和 × 100</p></div><div class="rubric-dimension-score"><strong>${dimension.score.toFixed(1)}</strong><span> / 100 分</span></div></div><div class="rubric-indicator-list">${cards}</div><p class="rubric-note">课堂表现与观测点判档取自《数字电子技术基础》（3.18）希沃原始报告及课堂实录 ASR；无证据项显示无法评估。</p>`;
}
function showRubricGradePopover(trigger) {
  const [dimensionIndex,indicatorIndex,pointIndex] = trigger.dataset.rubricScore.split('-').map(Number);
  const point = rubricData[dimensionIndex]?.indicators[indicatorIndex]?.points[pointIndex];
  const popover = $('#rubric-grade-popover');
  if (!point?.grades.length || !popover) return;
  popover.innerHTML = `<div class="rubric-grade-title"><strong>${escapeHTML(point.name)}</strong><span>${point.scored?'评分档位':'参考档位 · 不计分'}</span></div><div class="rubric-grade-list">${point.grades.map(grade=>`<div class="rubric-grade-row ${point.scored&&grade.level===point.matchedGrade?'is-matched':''}"><b>${grade.level} 档</b><span>${escapeHTML(grade.condition)}</span><strong>${formatRubricScore(grade.score)} 分</strong></div>`).join('')}</div>`;
  popover.hidden = false;
  const rect = trigger.getBoundingClientRect();
  const width = popover.offsetWidth, height = popover.offsetHeight;
  const dialogRect = $('#detail-dialog').getBoundingClientRect();
  const left = Math.min(Math.max(rect.right-width,dialogRect.left+12),dialogRect.right-width-12);
  const below = rect.bottom+10+height < Math.min(window.innerHeight-12,dialogRect.bottom-12);
  popover.style.left = `${left}px`;
  popover.style.top = `${below?rect.bottom+10:Math.max(dialogRect.top+12,rect.top-height-10)}px`;
}
function hideRubricGradePopover() {
  const popover = $('#rubric-grade-popover');
  if (popover) popover.hidden = true;
}
function setRubricDimension(index,focusTab=false) {
  if (!Number.isInteger(index) || index<0 || index>=dimensions.length) return;
  hideRubricGradePopover();
  const tabs = [...document.querySelectorAll('#detail-dialog [data-rubric-tab]')];
  tabs.forEach((tab,i)=>{
    const active = i===index;
    tab.setAttribute('aria-selected',String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  const panel = $('#rubric-panel');
  panel.setAttribute('aria-labelledby',`rubric-tab-${index}`);
  panel.innerHTML = renderRubricPanel(index);
  $('#dialog-body').scrollTop = 0;
  const strip = tabs[index].parentElement;
  if (strip.scrollWidth>strip.clientWidth) {
    const stripRect = strip.getBoundingClientRect();
    const tabRect = tabs[index].getBoundingClientRect();
    strip.scrollLeft += tabRect.left-stripRect.left-(strip.clientWidth-tabRect.width)/2;
  }
  if (focusTab) tabs[index].focus();
}
function dimensionDialog(index) {
  if (!Number.isInteger(index) || !dimensions[index]) return;
  const tabs = dimensions.map((dimension,i)=>`<button type="button" role="tab" id="rubric-tab-${i}" data-rubric-tab="${i}" aria-controls="rubric-panel" aria-selected="${i===index}" tabindex="${i===index?0:-1}"><span>${escapeHTML(dimension.name)}</span></button>`).join('');
  openDialog('',`<div id="rubric-panel" role="tabpanel" tabindex="0" aria-labelledby="rubric-tab-${index}"></div>`,'',{kind:'rubric',headerTabs:tabs});
  setRubricDimension(index);
}
function scoringDialog() {
  openDialog('AI 教评得分说明',`<p>总分 ${overallScore.toFixed(1)} 为平台五个评价维度的平均分：教学态度 73.8、教学内容 82.9、教学方法 90.0、教学素养 95.0、课堂效果 51.7（取自希沃原始报告）。课堂效果的学习参与度、学情监测、学习金字塔与学生行为等分项不作为报告指标展示，因此本报告展示教学态度、教学内容、教学方法与教学素养四个维度的得分。</p><table class="detail-table"><thead><tr><th>评价维度</th><th>本课节得分</th></tr></thead><tbody>${dimensions.map(d=>`<tr><td>${d.name}</td><td>${d.score.toFixed(1)}</td></tr>`).join('')}<tr><td>课堂效果（分项不展示）</td><td>51.7</td></tr></tbody></table><h3>AI 教评得分：${overallScore.toFixed(1)} 分</h3>`,'');
}
function exportReport() {
  const report = {title:'数字电子技术基础课堂评价报告',course:courseData.title,topic:courseData.topic,teacher:courseData.teacher,date:courseData.date,courseInfo:courseData,demo:false,score:overallScore,dimensions,rubric:rubricData,overviewInsights,attitude:attitudeData,content:contentData,method:methodData,literacy:literacyData,effect:effectData,reportTextEdits:getReportTextEdits()};
  const blob = new Blob([JSON.stringify(report,null,2)],{type:'application/json;charset=utf-8'});
  const url = URL.createObjectURL(blob), link = document.createElement('a');
  link.href = url; link.download = '课堂评价报告-数字电子技术基础-DEMO.json'; document.body.append(link); link.click(); link.remove(); setTimeout(()=>URL.revokeObjectURL(url),1000); toast('报告数据已导出');
}
document.addEventListener('click',event=>{
  const routeLink=event.target.closest('a[href^="#"]');
  if(routeLink && /^#(recording|overview|attitude(?:-(?:basics|attendance|dress|sensitive|body|posture|patrol|management|abnormal))?|content(?:-(?:goals|challenges|features|practice))?|method(?:-(?:behavior|language|questions|board|interaction|homework|teaching-methods))?|literacy(?:-(?:critical|communication|collaboration|values|advanced(?:-[0-2])?))?|effect(?:-(?:participation|monitoring|pyramid|anomalies|actions|expressions))?)$/.test(routeLink.getAttribute('href'))) {
    event.preventDefault();navigate(routeLink.getAttribute('href'));return;
  }
  const target = event.target.closest('button, [data-dimension]');
  if (!target) return;
  if (target.dataset.comparisonTab !== undefined) {
    selectedComparison=target.dataset.comparisonTab;
    renderDimensions();
    return;
  }
  if (target.dataset.rubricScore !== undefined) { showRubricGradePopover(target); return; }
  if (target.dataset.rubricTab !== undefined) { setRubricDimension(Number(target.dataset.rubricTab)); return; }
  if (target.dataset.rubricTarget !== undefined) {
    const route = dimensionRoutes[Number(target.dataset.rubricDimension)];
    if (route) { $('#detail-dialog').close();navigate(`#${route}-${target.dataset.rubricTarget}`); }
    return;
  }
  if (target.dataset.dimension !== undefined) return dimensionDialog(Number(target.dataset.dimension));
  if (target.dataset.series !== undefined) { const i=Number(target.dataset.series); if(i>0) return toast('暂无本课程、学院与全校对照数据，无法评估'); if(shownSeries[i] && shownSeries.filter(Boolean).length===1) return toast('至少保留一组对比数据'); shownSeries[i]=!shownSeries[i]; target.classList.toggle('selected',shownSeries[i]); target.setAttribute('aria-pressed',String(shownSeries[i])); renderRadar(); return; }
  switch(target.dataset.action) {
    case 'back-to-top': window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}); break;
    case 'close': $('#detail-dialog').close(); break;
    case 'scoring': scoringDialog(); break;
    case 'course': navigate('#recording'); break;
    case 'export': openDialog('导出课堂评价报告',`<p>可将当前报告导出为数据文件，或使用浏览器打印功能保存为 PDF。导出内容包含当前报告中的评价数据、ASR 证据与改进建议。</p><div class="dialog-actions"><button class="secondary-button" data-action="export-json">下载报告数据</button><button class="primary-button" data-action="print">打印 / 保存 PDF</button></div>`,'报告导出');break;
    case 'export-json':exportReport();$('#detail-dialog').close();break;
    case 'print':$('#detail-dialog').close();window.print();break;
  }
});
$('#detail-dialog').addEventListener('pointerover',event=>{
  const trigger = event.target.closest?.('[data-rubric-score]');
  if (trigger && !trigger.contains(event.relatedTarget)) showRubricGradePopover(trigger);
});
$('#detail-dialog').addEventListener('pointerout',event=>{
  const trigger = event.target.closest?.('[data-rubric-score]');
  if (trigger && !trigger.contains(event.relatedTarget)) hideRubricGradePopover();
});
$('#detail-dialog').addEventListener('focusin',event=>{
  const trigger = event.target.closest?.('[data-rubric-score]');
  if (trigger) showRubricGradePopover(trigger);
});
$('#detail-dialog').addEventListener('focusout',event=>{
  if (event.target.closest?.('[data-rubric-score]')) hideRubricGradePopover();
});
$('#dialog-body').addEventListener('scroll',hideRubricGradePopover,{passive:true});
document.addEventListener('keydown',event=>{
  const comparisonTab=event.target.closest?.('[data-comparison-tab]');
  if (comparisonTab && ['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) {
    event.preventDefault();
    const current=comparisonRanges.findIndex(range=>range.id===selectedComparison);
    const next=event.key==='Home'?0:event.key==='End'?comparisonRanges.length-1:(current+(event.key==='ArrowRight'?1:-1)+comparisonRanges.length)%comparisonRanges.length;
    selectedComparison=comparisonRanges[next].id;
    renderDimensions();
    document.querySelector(`[data-comparison-tab="${selectedComparison}"]`).focus();
    return;
  }
  const tab = event.target.closest?.('#detail-dialog [data-rubric-tab]');
  if (!tab || !['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
  event.preventDefault();
  const current = Number(tab.dataset.rubricTab);
  const next = event.key==='Home' ? 0 : event.key==='End' ? dimensions.length-1 : (current+(event.key==='ArrowRight'?1:-1)+dimensions.length)%dimensions.length;
  setRubricDimension(next,true);
});
$('#detail-dialog').addEventListener('click',event=>{if(event.target===$('#detail-dialog')){const r=event.target.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)event.target.close();}});
let sectionNav;
function navigate(hash) {
  if(location.hash!==hash) history.pushState(null,'',hash);
  renderRoute(true);
}
function renderRoute(scroll=false) {
  const isAttitude=/^#attitude(?:-(basics|attendance|dress|sensitive|body|posture|patrol|management|abnormal))?$/.test(location.hash);
  const isContent=/^#content(?:-(summary|goals|challenges|features|practice|depth-breadth|knowledge-errors))?$/.test(location.hash);
  const isMethod=/^#method(?:-(summary|behavior|language|questions|board|interaction|homework|teaching-methods))?$/.test(location.hash);
  const isLiteracy=/^#literacy(?:-(summary|critical|communication|collaboration|values|advanced(?:-[0-2])?))?$/.test(location.hash);
  const isEffect=/^#effect(?:-(summary|participation|monitoring|pyramid|anomalies|actions|expressions))?$/.test(location.hash);
  const page=location.hash==='#recording'?'recording':isAttitude?'attitude':isContent?'content':isMethod?'method':isEffect?'effect':isLiteracy?'literacy':'overview';
  setReportFloatingActionsPage(page);
  if($('#detail-dialog').open) $('#detail-dialog').close();
  ['recording','overview','attitude','content','method','literacy','effect'].forEach(id=>{$('#'+id).hidden=id!==page;});
  sectionNav?.sync(page);
  if(page==='recording' && document.body.classList.contains('ai-drawer-open')) window.dispatchEvent(new Event('recording:collapse-for-ai'));
  document.querySelectorAll('.topbar nav a').forEach(link=>{
    const active=link.getAttribute('href')==='#'+page;
    link.classList.toggle('active',active);
    if(active) link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
  });
  document.title=`${courseData.title} · ${{recording:'课程实录',overview:'报告总览',attitude:'教学态度',content:'教学内容',method:'教学方法',literacy:'教学素养',effect:'教学效果'}[page]} · 课堂评价报告`;
  if(scroll) {
    const target=page!=='overview' && location.hash!=='#'+page?document.getElementById(location.hash.slice(1)):null;
    if(target) target.scrollIntoView({block:'start',behavior:'instant'});else window.scrollTo({top:0,behavior:'instant'});
    sectionNav?.updateActive();
    const heading=(target || $('#'+page)).querySelector('h1,h2,h3');
    heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});
  }
}
window.addEventListener('hashchange',()=>renderRoute(true));
window.addEventListener('popstate',()=>renderRoute(true));
const topbar=document.querySelector('.topbar');
if(location.hash==='#recording'){document.querySelector('#recording').hidden=false;document.querySelector('#overview').hidden=true;}
function syncTopbarBackground(){topbar.classList.toggle('is-scrolled',window.scrollY>8);}
window.addEventListener('scroll',syncTopbarBackground,{passive:true});
syncTopbarBackground();
document.querySelector('.course-meta').innerHTML=[[`授课老师：`,courseData.teacher],[`学院：`,courseData.college],[`教室：`,courseData.classroom],[`班级：`,courseData.className],[`时间：`,courseData.schedule]].map(([label,value])=>`<span>${label}${escapeHTML(value)}</span>`).join('');
const runInitializer=(name,fn)=>{try{fn();}catch(error){console.error(`${name}初始化失败`,error);if(name==='课程实录')document.querySelector('#recording').innerHTML=`<div class="card"><h2>课程实录暂时无法加载</h2><p>${escapeHTML(error?.message||'脚本错误')}</p></div>`;}};
renderOverviewInsights();renderDimensions();runInitializer('教学态度',()=>initAttitude({openDialog}));runInitializer('教学内容',()=>initContent({openDialog,navigate}));runInitializer('教学方法',()=>initMethod({openDialog}));runInitializer('教学素养',()=>initLiteracy({openDialog}));runInitializer('课程实录',()=>initRecording({openDialog,toast}));runInitializer('AI助手',()=>initAiAssistant({toast}));runInitializer('浮动操作',()=>initReportFloatingActions({openDialog,toast}));sectionNav=initReportSectionNav({navigate});renderRadar();renderRoute(/^#literacy-/.test(location.hash));
setTimeout(()=>renderRoute(true),0);

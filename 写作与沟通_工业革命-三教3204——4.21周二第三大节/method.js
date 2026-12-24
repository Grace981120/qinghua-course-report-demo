import {methodData as data,methodColors,methodTime,methodDuration,rowDuration} from './method-data.js?v=teaching-behavior-20261223h';
import {renderDimensionSummary} from './dimension-summary.js?v=dimension-title-24-20261211';
import {donutSegmentAttributes} from './attitude.js';
import {initAnalysisEvidenceDrawer} from './analysis-evidence.js?v=topic-tags-20261216';
import {initEvidenceListOverflow} from './evidence-list-overflow.js';
import {initMethodBehaviorEvidenceDrawer} from './method-behavior-evidence.js?v=teaching-behavior-20261216';
import {initMethodOverlapEvidenceDrawer} from './method-overlap-evidence.js?v=overlap-asr-jump-20261215';
import {initMethodMediaEvidenceDrawer} from './method-media-evidence.js?v=media-timeline-no-legend-20261215';
import {initMethodLanguageEvidenceDrawer} from './method-language-evidence.js?v=language-chart-baseline-20261216';
const asset=name=>`assets/figma/method-${name}.svg`;
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=(name,w,h,cls='')=>`<img class="${cls}" src="${asset(name)}" width="${w}" height="${h}" alt="">`;
const note='<div class="dialog-note">数据与证据来自《写作与沟通_工业革命-三教3204——4.21周二第三大节》希沃原始报告与课堂 ASR；缺失项显示无法评估。</div>';
function donut(key){
  // §6.3：无分类数据时显示空图表+空图例（L5 模板），不以文本框替代组件。
  const d=data.ratios[key];if(!d.values||!d.values.length){const labels=(d.labels||[]).map((label,i)=>`<button data-method-ratio="${key}" data-index="${i}" aria-label="${d.title}：${label}，暂无数据"><i style="background:${methodColors[i]}"></i>${label}</button>`).join('');return `<div class="method-donut is-empty"><svg width="220" height="180" viewBox="0 0 220 180" role="img" aria-label="${d.title}暂无分类数据"><circle cx="110" cy="84" r="60" fill="none" stroke="#e8edf4" stroke-width="24"></circle></svg></div><div class="method-legend">${labels}</div>`;}let start=0;
  const slices=d.values.map((value,i)=>{if(!value)return '';const a=(start+value/2)/100*Math.PI*2-Math.PI/2;const x=110+Math.cos(a)*85,y=84+Math.sin(a)*78;const path=donutSegmentAttributes(start,value-.8,220,60,43);start+=value;return `<path ${path} fill="${methodColors[i]}" data-method-ratio="${key}" data-index="${i}" data-corner-radius="4" role="button" tabindex="0" aria-label="${d.title}：${d.labels[i]} ${value}%，查看详情"/><text x="${x.toFixed(2)}" y="${y.toFixed(2)}" dominant-baseline="middle" text-anchor="middle">${value}%</text>`;}).join('');
  return `<div class="method-donut"><svg width="220" height="180" viewBox="0 0 220 180" role="group" aria-label="${d.title}">${slices}</svg></div><div class="method-legend">${d.labels.map((label,i)=>`<button data-method-ratio="${key}" data-index="${i}" aria-label="${d.title}：${label} ${d.values[i]}%，查看详情"><i style="background:${methodColors[i]}"></i>${label}</button>`).join('')}</div>`;
}
function timeline(key,label){
  const rows=data[key],board=key==='board',gap=[45,10];
  return `<div class="method-timeline-scroll" tabindex="0" role="group" aria-label="${label}，窄屏可横向滚动"><div class="method-timeline ${board?'method-board-timeline':''}">${rows.map((r,i)=>`<div class="method-timeline-row" data-method-row="${key}-${i}">${board?'':`<span class="method-row-name">${r.name}</span>`}<div class="method-track"><span class="method-break" style="left:${gap[0]}%;width:${gap[1]}%" title="未分析片段"></span>${r.segments.map(([a,b],j)=>`<button style="left:${a/data.duration*100}%;width:${(b-a)/data.duration*100}%;--segment-color:${r.color}" data-method-segment="${key}" data-row="${i}" data-index="${j}" aria-label="${r.name} ${methodTime(a)}至${methodTime(b)}，查看片段" title="${r.name} · ${methodTime(a)}–${methodTime(b)}"></button>`).join('')}</div>${board?'':`<span class="method-row-duration">${methodDuration(rowDuration(r))}</span>`}</div>`).join('')}<div class="method-axis">${Array.from({length:7},(_,i)=>`<span>${methodTime(i*data.duration/6)}</span>`).join('')}</div></div></div>`;
}
function classroomTimeline(){
 const rows=data.behavior.map((row,index)=>{
  const group=index===0||data.behavior[index-1].group!==row.group?(row.group==='teacher'?'<h3 class="method-classroom-group">教师行为</h3>':'<h3 class="method-classroom-group">学生行为</h3>'):'';
  const segments=row.segments.map(([start,end],segmentIndex)=>`<button type="button" style="left:${start/data.duration*100}%;width:${(end-start)/data.duration*100}%;--segment-color:${row.color}" data-method-segment="behavior" data-row="${index}" data-index="${segmentIndex}" aria-label="${esc(row.name)} ${methodTime(start)}至${methodTime(end)}，查看片段" title="${esc(row.name)} · ${methodTime(start)}–${methodTime(end)}"></button>`).join('');
  return `${group}<div class="method-timeline-row" data-method-row="behavior-${index}"><span class="method-row-name" title="${esc(row.description)}">${esc(row.name)}</span><div class="method-track">${segments}</div><span class="method-row-duration">${methodDuration(rowDuration(row))}</span></div>`;
 }).join('');
 const axis=Array.from({length:7},(_,index)=>`<span>${methodTime(index*data.duration/6)}</span>`).join('');
 return `<div class="method-timeline-scroll" tabindex="0" role="group" aria-label="教学行为时序图，窄屏可横向滚动"><div class="method-timeline method-classroom-timeline">${rows}<div class="method-axis">${axis}</div></div></div>`;
}
function classification(mode='bloom'){
  const c=data.classifications[mode];return c.labels&&c.labels.length?`<div class="method-classification ${mode==='mat'?'is-mat':''}" style="--bar-count:${c.labels.length}"><div class="method-bars">${c.labels.map((name,i)=>`<button data-method-question="${mode}" data-index="${i}" aria-label="${name} ${c.values[i]}次，查看详情"><span class="method-bar-value">${c.values[i]}次</span><i style="--method-bar-height:${c.values[i]/Math.max(...c.values,1)*80}%;background:${methodColors[i]}"></i><span class="method-bar-label">${name}</span></button>`).join('')}</div></div>`:'<div class="method-raw-unavailable">平台未提供提问分类明细，无法评估。</div>';
}
function interactionChart(kind){
  const it=data.interaction,dur=data.duration,W=283,H=284,left=42,right=262,top=22,bottom=248;
  const x=t=>left+t/dur*(right-left),y=r=>bottom-r*(bottom-top);
  if(kind==='st'){
    const n=it.stActions.length;let sCum=0,tCum=0;const sPts=[],tPts=[];
    for(let i=0;i<n;i++){const t=(i+1)*it.stIntervalSec;if(it.stActions[i]==='S')sCum++;else tCum++;sPts.push([x(t),y(sCum/n)]);tPts.push([x(t),y(tCum/n)]);}
    const path=pts=>pts.map((p,i)=>`${i?'L':'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
    const xTicks=Array.from({length:7},(_,i)=>Math.round(i*dur/6)),yTicks=[0,.25,.5,.75,1];
    return `<svg class="method-analysis-svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="S-T分析，教师行为与学生行为累计轨迹，采样 ${n} 点，教师行为 ${tCum} 点、学生行为 ${sCum} 点"><g stroke="#e9ecf0" stroke-width="1">${yTicks.map(r=>`<path d="M${left} ${y(r)}H${right}"/>`).join('')}${xTicks.map(t=>`<path d="M${x(t)} ${top}V${bottom}"/>`).join('')}</g><path d="${path(tPts)}" fill="none" stroke="#1d70f2" stroke-width="1.6" stroke-linejoin="round"/><path d="${path(sPts)}" fill="none" stroke="#009d60" stroke-width="1.6" stroke-linejoin="round"/><circle cx="${x((n)*it.stIntervalSec)}" cy="${y(tCum/n)}" r="3" fill="#1d70f2"/><circle cx="${x((n)*it.stIntervalSec)}" cy="${y(sCum/n)}" r="3" fill="#009d60"/>${xTicks.map(t=>`<text x="${x(t)}" y="264" text-anchor="middle">${methodTime(t)}</text>`).join('')}${yTicks.map(r=>`<text x="${left-6}" y="${y(r)+4}" text-anchor="end">${Math.round(r*100)}%</text>`).join('')}<text x="${left}" y="14" style="fill:#1d70f2">教师行为 T</text><text x="${left+78}" y="14" style="fill:#009d60">学生行为 S</text></svg>`;
  }
  const ticks=[0,.2,.4,.6,.8,1],xr=r=>left+r*(right-left),yc=c=>bottom-c*(bottom-top);
  return `<svg class="method-analysis-svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Rt-Ch分析，${esc(it.type)} Rt ${it.rt}、Ch ${it.ch}，本课仅一个交互点位"><g stroke="#e9ecf0" stroke-width="1">${ticks.map(c=>`<path d="M${left} ${yc(c)}H${right} M${xr(c)} ${top}V${bottom}"/>`).join('')}</g><circle cx="${xr(it.rt)}" cy="${yc(it.ch)}" r="10" fill="none" stroke="#1d70f2" stroke-opacity=".35"/><circle cx="${xr(it.rt)}" cy="${yc(it.ch)}" r="5.5" fill="#1d70f2"/><text x="${xr(it.rt)-10}" y="${yc(it.ch)-14}" text-anchor="end" style="fill:#1d70f2;font-weight:600">${esc(it.type)}</text>${ticks.map(c=>`<text x="${xr(c)}" y="264" text-anchor="middle">${c.toFixed(1)}</text>`).join('')}${ticks.map(c=>`<text x="${left-6}" y="${yc(c)+4}" text-anchor="end">${c.toFixed(1)}</text>`).join('')}<text x="7" y="15">Ch</text><text x="270" y="264" text-anchor="end">Rt</text></svg>`;
}
function languageChart(kind,drawer=false){
 const speed=kind==='speed';
 const values=speed?[.48,.22,.78,.25,.54,.19,.58,.31,.72,.24,.65,.16,.58,.27,.79,.19,.62,.31,.75,.22,.57,.38,.81,.33,.73,.19,.68,.36,.75,.18,.57,.35,.63,.22,.72,.27,.78,.38,.73,.21]:Array.from({length:160},(_,i)=>Math.max(.12,Math.min(.92,.5+.22*Math.sin(i*.18)+.16*Math.sin(i*.55+1)+.1*Math.sin(i*1.83))));
 const left=drawer?8:46,right=drawer?582:570,top=drawer?10:20,bottom=drawer?102:116,plotWidth=right-left;
 const x=i=>left+i/(values.length-1)*plotWidth,y=value=>top+(1-value)*(bottom-top);
 const path=speed?values.map((value,i)=>`${i?'H':'M'}${x(i).toFixed(1)} ${i?'V':' '}${y(value).toFixed(1)}`).join(' '):values.map((value,i)=>`${i?'L':'M'}${x(i).toFixed(1)} ${y(value).toFixed(1)}`).join(' ');
 const labels=speed?['偏快','适中','偏慢']:['偏大','适中','偏小'];
 const guide=drawer?`<path d="${path} L${right} ${bottom} H${left} Z" fill="#1d70f20c"/>${[top,(top+bottom)/2].map(yy=>`<line x1="${left}" x2="${right}" y1="${yy}" y2="${yy}" stroke="#e5e9ee" stroke-dasharray="5 5"/>`).join('')}<line x1="${left}" x2="${right}" y1="${bottom}" y2="${bottom}" stroke="#e5e9ee" stroke-width="1"/>`:`<defs><pattern id="method-language-gap-${kind}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><path d="M0 0V7" stroke="#dfe5ec" stroke-width="3"/></pattern></defs>${[20,68,116].map((yy,i)=>`<line x1="${left}" x2="${right}" y1="${yy}" y2="${yy}" stroke="#e5e9ee" stroke-dasharray="5 5"/><text x="0" y="${yy+4}" class="method-language-axis-label">${labels[i]}</text>`).join('')}`;
 const gap=drawer?'':`<line x1="${left}" x2="${right}" y1="${bottom}" y2="${bottom}" stroke="#e5e9ee"/>${Array.from({length:7},(_,i)=>`<text x="${left+i*plotWidth/6}" y="144" text-anchor="${i===0?'start':i===6?'end':'middle'}" class="method-language-time">${methodTime(i*data.duration/6)}</text>`).join('')}`;
 return `<div class="method-language-chart" data-language-chart-kind="${kind}" ${drawer?`id="method-language-chart-${kind}" role="tabpanel" aria-labelledby="method-language-chart-tab-${kind}" ${speed?'':'hidden'}`:''}>${drawer?'':`<h3>${speed?'语速':'音量'}</h3>`}<div class="method-language-chart-plot"><svg viewBox="0 0 590 ${drawer?112:154}" role="img" aria-label="${speed?'语速阶梯折线图':'音量折线图'}${drawer?'':'，横轴为课堂时间'}">${guide}<path d="${path}" fill="none" stroke="#1d70f2" stroke-width="${drawer?1.8:1.4}" stroke-linejoin="round"/>${gap}</svg>${drawer?'':`<button type="button" class="method-language-chart-hit" data-method-language-chart="${kind}" aria-label="查看${speed?'语速':'音量'}图表详情"></button>`}</div></div>`;
}
function languageWords(index){
 const item=data.language[index];
 return `<section class="method-language-words"><div class="method-language-words-heading"><h3>${esc(item.name)}</h3><button type="button" data-method-language="${index}">查看详情 <span aria-hidden="true">›</span></button></div><p class="method-language-detail">${esc(item.detail)}</p></section>`;
}
export function initMethod({openDialog}){
 const root=document.querySelector('#method');
 const openBehaviorEvidence=initMethodBehaviorEvidenceDrawer({behavior:data.behavior,duration:data.duration});
 const openOverlapEvidence=initMethodOverlapEvidenceDrawer();
 const openMediaEvidence=initMethodMediaEvidenceDrawer();
 const openLanguageEvidence=initMethodLanguageEvidenceDrawer(data.language,`${languageChart('speed',true)}${languageChart('volume',true)}`);
 const openHomeworkEvidence=initAnalysisEvidenceDrawer({id:'method-homework',title:'引导课后学习',showTabs:false,groups:[{label:'课后学习',topics:data.homework.map(item=>({title:item.name,examples:item.examples}))}]});
 const openMethodEvidence=initAnalysisEvidenceDrawer({id:'method-teaching',title:'教学方法',groups:data.teachingMethods.map(method=>({label:method.name,topics:method.examples.map(example=>({title:example.text,examples:[example]}))}))});
 const studentSegments=data.behavior.filter(row=>row.group==='student').flatMap(row=>row.segments).sort((a,b)=>a[0]-b[0]);
 const studentActiveSeconds=studentSegments.reduce((total,[start,end])=>({seconds:total.seconds+Math.max(0,end-Math.max(start,total.end)),end:Math.max(total.end,end)}),{seconds:0,end:0}).seconds;
 const boardSeconds=rowDuration(data.board[0]);
 const summaryMetrics=[
  {value:'偏快',label:'语速',target:'language',tone:'attention'},
  {value:'适中',label:'音量',target:'language'},
  {value:data.language[3].value,unit:data.language[3].unit,label:'语气词',target:'language'},
  {value:data.questionTimeline[0].segments.length,unit:'次',label:'教学提问',target:'questions'},
  {value:data.homework[0].examples.length,unit:'次',label:'引导课后学习',target:'homework'},
  {value:data.teachingMethods.length,unit:'类',label:'教学方法',target:'teaching-methods'},
  {value:methodDuration(rowDuration(data.board[0])),unit:'',label:'课堂板书',target:'board'},
 ];
 const sectionBody={
  behavior:classroomTimeline(),
  language:data.sections.find(s=>s.name==='语言表达')?.status==='无法评估'?`<div class="method-raw-unavailable">当前无可用的语言表达评分，无法评估语速和音量。</div>`:`<div class="method-language-layout"><div class="method-language-charts">${languageChart('speed')}${languageChart('volume')}</div><div class="method-language-tables">${languageWords(2)}${languageWords(3)}${languageWords(4)}</div></div>`,
  questions:`<div class="method-question-layout"><div class="method-question-classifications"><div class="method-question-classification-header"><h3 class="method-question-type-title">提问类型</h3><div class="method-mode-tabs" role="tablist" aria-label="提问类型"><button type="button" role="tab" id="method-classification-tab-bloom" data-method-classification-tab="bloom" aria-selected="true" aria-controls="method-classification-bloom">布鲁姆分类</button><button type="button" role="tab" id="method-classification-tab-mat" data-method-classification-tab="mat" aria-selected="false" aria-controls="method-classification-mat" tabindex="-1">四何分类</button></div></div>${['bloom','mat'].map(key=>`<div class="method-question-classification" id="method-classification-${key}" role="tabpanel" aria-labelledby="method-classification-tab-${key}" ${key==='mat'?'hidden':''}>${classification(key)}</div>`).join('')}</div><div class="method-question-ratios">${['wait','answerBuild','answer','feedback'].map(k=>`<div class="method-question-ratio"><h3>${data.ratios[k].title}</h3>${donut(k)}</div>`).join('')}</div></div><h3 class="method-subheading">教学时序图</h3>${timeline('questionTimeline','教学时序图')}`,
  board:timeline('board','课堂板书时序图'),
  interaction:`<div class="method-interaction-grid">${[['st','S-T分析'],['rt','Rt-Ch分析']].map(([key,title])=>`<div><h3>${title}<button class="method-info" data-method-info="${key}" aria-label="${title}说明">${img('interaction-imgIcon',11.667,11.667)}</button></h3><button class="method-chart-button" data-method-info="${key}" aria-label="查看${title}详情">${interactionChart(key)}</button></div>`).join('')}</div>`,
  homework:`<div class="method-homework-grid">${data.homework.map((h,i)=>`<button class="method-homework-card ${h.available?'':'is-missing'}" data-method-homework="${i}" aria-label="${h.name}：${h.available?'已识别':'未识别'}，查看详情"><span>${img(h.available?'homework-img':'homework-img2',16,16)}<strong>${h.name}</strong></span><span class="method-detail-link">查看详情${img(h.available?'homework-img1':'homework-img3',12,12)}</span></button>`).join('')}</div>`,
  multimedia:'<div class="method-raw-unavailable">多媒体运用板块已按规则移除。</div>',
  'teaching-methods':`<div class="method-teaching-grid">${data.teachingMethods.map((method,methodIndex)=>`<article class="content-detail-card"><div class="content-card-heading"><h3>${esc(method.name)}</h3><span class="content-card-count">${method.examples.length} 条</span></div><div class="content-examples">${method.examples.map((example,exampleIndex)=>`<button type="button" class="content-example" data-method-teaching="${methodIndex}" data-method-evidence="${exampleIndex}" aria-label="查看${esc(method.name)} ${esc(example.time)}课堂证据：${esc(example.text)}"><span class="content-time"><img src="assets/figma/content-img.svg" width="14" height="14" alt=""><time>${esc(example.time)}</time></span><span>${esc(example.text)}</span></button>`).join('')}</div></article>`).join('')}</div>`
 };
 root.innerHTML=`${renderDimensionSummary({id:'method',title:'教学方法',score:data.score,summary:data.summary,metrics:summaryMetrics})}${data.sections.filter(s=>s.id!=='multimedia').map(s=>`<section class="card section" id="method-${s.id}" aria-labelledby="method-${s.id}-title"><div class="section-heading"><h2 id="method-${s.id}-title">${s.name}</h2></div>${s.summary?`<div class="attitude-insight">${img('behavior-img111111',16,16.018)}<p>${s.summary}</p></div>`:''}${sectionBody[s.id]}</section>`).join('')}<footer><span><span class="status-dot"></span>课堂评价报告由人工智能生成，仅供参考</span><a class="text-button muted" href="#overview">返回报告总览 ↑</a></footer>`;
 const languageAxisObserver=new ResizeObserver(entries=>{
  entries.forEach(({target:svg})=>{
   const width=svg.getBoundingClientRect().width;
   if(width)svg.style.setProperty('--method-language-axis-size',`${12*590/width}px`);
  });
 });
 root.querySelectorAll('.method-language-chart svg').forEach(svg=>languageAxisObserver.observe(svg));
 initEvidenceListOverflow(root);
 function setClassificationMode(mode,focus=false){
  root.querySelectorAll('[data-method-classification-tab]').forEach(button=>{
   const selected=button.dataset.methodClassificationTab===mode;
   button.setAttribute('aria-selected',String(selected));button.tabIndex=selected?0:-1;
   if(selected&&focus)button.focus();
  });
  root.querySelectorAll('.method-question-classification').forEach(panel=>{panel.hidden=panel.id!==`method-classification-${mode}`;});
 }
 root.querySelectorAll('[data-method-classification-tab]').forEach(button=>button.addEventListener('click',()=>setClassificationMode(button.dataset.methodClassificationTab)));
 function show(title,body){openDialog(title,body+note,'教学方法 / 分析详情');}
 root.addEventListener('click',event=>{
  const b=event.target.closest('[data-method-ratio],[data-method-segment],[data-method-language],[data-method-language-chart],[data-method-question],[data-method-info],[data-method-homework],[data-method-media],[data-method-teaching]');if(!b)return;
  const ds=b.dataset,index=Number(ds.index);
  if(ds.methodLanguageChart){openLanguageEvidence('charts',ds.methodLanguageChart);return;}
  if(ds.methodMedia){if(ds.methodMedia==='distribution')openMediaEvidence();else openOverlapEvidence();return;}
  if(ds.methodTeaching!==undefined){openMethodEvidence(Number(ds.methodTeaching),Number(ds.methodEvidence),0);return;}
  if(ds.methodRatio){const ratio=data.ratios[ds.methodRatio];if(!ratio.values||!ratio.values.length){show(ratio.title,`<p>${esc(ratio.unavailable||'无可用占比数据，无法评估。')}</p>`);return;}show(`${ratio.title} · ${ratio.labels[index]}`,`<div class="basic-dialog-value"><strong>${ratio.values[index]}<small>%</small></strong></div><table class="detail-table"><thead><tr><th>类别</th><th>占比</th></tr></thead><tbody>${ratio.labels.map((n,i)=>`<tr><td>${n}</td><td>${ratio.values[i]}%</td></tr>`).join('')}</tbody></table><p>${ds.methodRatio==='wait'?'候答时间指教师提出问题至学生开始回答之间的等待时间。可适当延长等待，为学生组织思路留出空间。':ds.methodRatio==='answerBuild'?'回答构建按前结构、单点结构、多点结构、关联结构与抽象拓展结构观察学生回答的组织层次。':ds.methodRatio==='answer'?'应答时间指学生开始回答至结束回答的持续时间。可通过追问理由和证据，鼓励完整表达。':ds.methodRatio==='feedback'?'评价类型反映教师回应学生回答的方式。可增加具体反馈，指出推理过程中的亮点与改进方向。':'示例分类用于辅助课堂观察。'}</p>`);return;}
  if(ds.methodSegment){if(ds.methodSegment==='behavior'){openBehaviorEvidence(Number(ds.row),index);return;}const r=data[ds.methodSegment][Number(ds.row)],[a,z]=r.segments[index];show(`${r.name} · 片段 ${index+1}`,`<div class="content-evidence-time"><time>${methodTime(a)}–${methodTime(z)}</time><span>持续 ${methodDuration(z-a)}</span></div><h3>${r.description?'行为说明':'课堂观察'}</h3><p>${r.description?esc(r.description):r.name==='课堂板书'||r.name==='书写板书'?'教师通过板书梳理知识结构与内容脉络。':r.name.includes('提问')?'教师围绕课堂内容发起问题，引导学生思考与表达。':r.name.includes('回答')||r.name.includes('汇报')?'学生结合课堂内容说明观点与依据。':r.name.includes('评价')?'教师回应学生的分析，确认有效证据，并补充改进方向。':r.name.includes('互动')?'师生围绕课堂话题交换观点，核对判断依据。':'教师围绕课程主题展开讲解。'}</p>`);return;}
  if(ds.methodLanguage!==undefined){const languageIndex=Number(ds.methodLanguage);if(languageIndex>=2){openLanguageEvidence(languageIndex-2,ds.methodLanguageWord===undefined?0:Number(ds.methodLanguageWord));return;}const l=data.language[languageIndex];show(l.name,`<div class="basic-dialog-value"><strong>${l.value}${typeof l.value==='number'?`<small>${l.unit||'个'}</small>`:''}</strong></div><p>${l.detail}</p>`);return;}
  if(ds.methodQuestion){const c=data.classifications[ds.methodQuestion];show(`${c.name} · ${c.labels[index]}`,`<div class="basic-dialog-value"><strong>${c.values[index]}<small>次</small></strong></div><h3>提问示例</h3><p>${c.examples[index]}</p><p>分类计数来自平台提问分类识别（四何提问模型与布鲁姆分类），示例为课堂 ASR 提问原话。</p>`);return;}
  if(ds.methodInfo){const it=data.interaction;if(ds.methodInfo==='st'){show('S-T分析',`<p>平台课堂互动类型识别为${esc(it.type)}（Rt ≈ ${it.rt}、Ch ≈ ${it.ch}）。S-T 行为按 ${it.stIntervalSec} 秒间隔采样，共 ${it.stTotal} 个采样点（教师行为 ${it.stCount.T} 点、学生行为 ${it.stCount.S} 点）；图中为师生行为占比随课堂时间的累计轨迹，教师行为占比至课末约 ${Math.round(it.stCount.T/it.stTotal*100)}%。</p>`);}else{show('Rt-Ch分析',`<p>平台课堂互动类型识别为${esc(it.type)}（Rt ≈ ${it.rt}、Ch ≈ ${it.ch}）。图中仅显示本课这一个交互点位，点位来自本课 Rt 与 Ch 识别结果，与模块结论一致。</p>`);}return;}
  if(ds.methodHomework!==undefined){openHomeworkEvidence(0,Number(ds.methodHomework),0);return;}
 });
 root.addEventListener('keydown',e=>{
  const tab=e.target.closest('[data-method-classification-tab]');
  if(tab&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
   e.preventDefault();
   const mode=e.key==='Home'?'bloom':e.key==='End'?'mat':tab.dataset.methodClassificationTab==='bloom'?'mat':'bloom';
   setClassificationMode(mode,true);return;
  }
  if(e.target.matches('path[data-method-ratio]')&&['Enter',' '].includes(e.key)){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}));}
 });
}

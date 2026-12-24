import {bindChartHover} from './chart-interactions.js';
import {renderBodyLanguageSVG} from './body-language-data.js?raw-body-language=1';
import {attitudeData as data, formatTime, formatDuration} from './attitude-data.js?v=source-hide-20261224';
import {patrolTrack} from './patrol-track-data.js?v=patrol-track-20261224';
import {initManagementEvidenceDrawer} from './management-evidence.js';
import {initBodyEvidenceDrawer} from './body-evidence.js?v=body-drawer-axis-20261216';
import {initDressEvidenceDrawer} from './dress-evidence.js';
import {initSensitiveEvidenceDrawer} from './sensitive-evidence.js';
import {initPostureEvidenceDrawer} from './posture-evidence.js';
import {initAttendanceEvidenceDrawer} from './attendance-evidence.js';
import {teacherAttendanceTimeline} from './teacher-attendance-timeline.js?v=plan-labels-20261219';
import {rawPostureSegments} from './posture-data.js?raw-posture=20261223';
const rawMoveSeconds=rawPostureSegments.reduce((n,[a,b])=>n+b-a,0);
data.posture=[{name:'站立',seconds:0,segments:[],color:'#1d70f2'},{name:'走动',seconds:rawMoveSeconds,segments:rawPostureSegments,color:'#00cc7e'},{name:'就坐',seconds:0,segments:[],color:'#e545d2'}];

const insight = text => `<div class="attitude-insight"><img src="assets/figma/attitude-img111111.svg" alt="" width="16" height="16"><p>${text}</p></div>`;
const sectionHead = (id,title,hint='') => `<div class="section-heading"><h2 id="${id}-title">${title}</h2>${hint?`<span class="section-hint">${hint}</span>`:''}</div>`;
// Hover values are read from the same exported curve that is drawn on screen.
function bodyChart() {
  return `<div class="body-chart" id="body-chart"><div class="body-chart-canvas"><svg viewBox="0 0 1360 96" role="img" aria-label="肢体语言丰富度随课堂时间变化"><text class="body-axis-label" x="0" y="12">丰富</text><text class="body-axis-label" x="0" y="87">单一</text><image href="assets/figma/attitude-imgGroup427321753.svg" x="45" y="7.5" width="1315" height="81"/><g id="body-trace" transform="translate(45 8)">${renderBodyLanguageSVG(data.duration)}</g><line id="body-crosshair" x1="45" x2="45" y1="8" y2="88" stroke="#1d70f2" stroke-dasharray="3 3" opacity="0"/><circle id="body-marker" cx="45" cy="50" r="3" fill="#1d70f2" stroke="white" stroke-width="1.5" opacity="0"/></svg><div class="body-time-axis">${Array.from({length:7},(_,i)=>`<span>${formatTime(i*data.duration/6)}</span>`).join('')}</div></div><div class="chart-hover-tooltip" id="body-tooltip" role="status" hidden></div></div>`;
}
// Circular fillets on all four corners; 220 viewBox units render at 190 CSS px.
export function roundedDonutSegment(start, percent, renderWidth=190, outer=63, inner=45) {
  const corner=4*220/renderWidth;
  const a=start/100*Math.PI*2-Math.PI/2;
  const b=(start+percent)/100*Math.PI*2-Math.PI/2;
  const outerOffset=Math.asin(corner/(outer-corner));
  const innerOffset=Math.asin(corner/(inner+corner));
  const outerSide=Math.sqrt((outer-corner)**2-corner**2);
  const innerSide=Math.sqrt((inner+corner)**2-corner**2);
  const point=(r,t)=>`${110+r*Math.cos(t)},${84+r*Math.sin(t)}`;
  return `M ${point(outer,a+outerOffset)}
    A ${outer} ${outer} 0 ${b-a-2*outerOffset>Math.PI?1:0} 1 ${point(outer,b-outerOffset)}
    A ${corner} ${corner} 0 0 1 ${point(outerSide,b)}
    L ${point(innerSide,b)}
    A ${corner} ${corner} 0 0 1 ${point(inner,b-innerOffset)}
    A ${inner} ${inner} 0 ${b-a-2*innerOffset>Math.PI?1:0} 0 ${point(inner,a+innerOffset)}
    A ${corner} ${corner} 0 0 1 ${point(innerSide,a)}
    L ${point(outerSide,a)}
    A ${corner} ${corner} 0 0 1 ${point(outer,a+outerOffset)} Z`;
}
// Keep the inner arc and 4px fillets fixed while extending only the outer edge.
export function donutSegmentAttributes(start,percent,renderWidth=190,outer=63,inner=45) {
  const resting=roundedDonutSegment(start,percent,renderWidth,outer,inner);
  const expanded=roundedDonutSegment(start,percent,renderWidth,outer*1.08,inner);
  return `d="${resting}" style="--donut-hover-path:path('${expanded.replace(/\s+/g,' ')}')"`;
}
function postureChart() {
  // 数据驱动：donut 占比、片段、脚注均由 posture-data.js 的 Move 时序计算，不再硬编码。
  const total=data.posture.reduce((n,p)=>n+p.seconds,0);
  if(!total) return `<div class="patrol-unavailable">本节课未检出教师姿态时序数据，站立、走动与就坐占比无法评估。</div>`;
  const pcts=data.posture.map(p=>Math.round(p.seconds/data.duration*100));
  const aria=data.posture.map((p,i)=>`${p.name} ${pcts[i]}%`).join('，');
  let cursor=0;
  const slices=data.posture.map((p,i)=>{
    if(!p.seconds)return '';
    const s=cursor;cursor+=pcts[i];
    const mid=(s+pcts[i]/2)/100*Math.PI*2-Math.PI/2;
    return `<path class="donut-segment" data-posture="${i}" tabindex="0" role="button" aria-label="查看${p.name}时序" ${donutSegmentAttributes(s,pcts[i])} fill="${p.color}" data-corner-radius="4"/><text x="${(110+Math.cos(mid)*54).toFixed(1)}" y="${(84+Math.sin(mid)*54).toFixed(1)}" class="donut-label">${pcts[i]}%</text>`;
  }).join('');
  return `<div class="posture-layout"><div class="posture-ratio"><h3>姿态占比</h3><div class="donut-wrap"><svg viewBox="0 0 220 180" role="group" aria-label="${aria}">${slices}</svg></div><div class="posture-legend">${[['站立','#1d70f2'],['走动','#00cc7e'],['就坐','#e545d2']].map(([n,c])=>`<span><i style="background:${c}"></i>${n}</span>`).join('')}</div></div><div class="posture-timeline"><h3>姿态时序图 <span>点击色块查看片段</span></h3>${data.posture.map((p,i)=>`<div class="posture-row"><span class="posture-row-label">${p.name}</span><div class="posture-track">${p.segments.map(([segStart,segEnd],j)=>`<button data-posture="${i}" data-segment="${j}" aria-label="${p.name} ${formatTime(segStart)}至${formatTime(segEnd)}" title="${p.name} · ${formatTime(segStart)}–${formatTime(segEnd)}" style="left:${segStart/data.duration*100}%;width:${(segEnd-segStart)/data.duration*100}%;background:${p.color}"></button>`).join('')}</div><span class="posture-duration">${formatDuration(p.seconds)}</span></div>`).join('')}<div class="posture-axis">${Array.from({length:7},(_,i)=>i*data.duration/6).map(t=>`<span style="left:${t/data.duration*100}%">${formatTime(t)}</span>`).join('')}</div><p class="chart-footnote">姿态占比与时序均来自本节课；检测结果归为“教师移动”，合计 ${formatDuration(total)}。</p></div></div>`;
}
function patrolChart() {
  // §6.3：无学生区域巡堂数据时不以文本框替代组件，始终渲染区域占比卡片与教室平面图。
  // 巡堂轨迹图：绘制教师真实位置轨迹（patrolTrackDetail 真实数据，见 patrol-track-data.js 来源登记）；
  // 本课全部轨迹点位于讲台区域（bevY=1.0、onPlatform 100%），x=bevX×1074 映射教室宽度，y=37 为前方过道线（与 Demo 前方路径同位）
  const hasTrack = patrolTrack.pathX.length > 1;
  const trackD = hasTrack ? patrolTrack.pathX.map((x, i) => `${i === 0 ? 'M' : 'L'}${(x * 1074).toFixed(1)} 37`).join('') : '';
  const podium = data.patrol.find(p => p.label.includes('讲台')) || data.patrol[0];
  const student = data.patrol.find(p => p.label.includes('学生')) || data.patrol[data.patrol.length - 1];
  const mapBody = hasTrack
    ? `<path class="patrol-path" d="${trackD}" fill="none" stroke="#1d70f2" stroke-width="3" stroke-linecap="round" stroke-opacity=".8"/>`
    : `<text x="537" y="145" text-anchor="middle" font-size="16" fill="#8490a0">未检出学生区域巡堂轨迹</text>`;
  const mapAria = hasTrack
    ? `巡堂轨迹：讲台区域 ${podium.percent}%、学生区域 ${student.percent}%，教师轨迹覆盖教室前方区域`
    : '巡堂轨迹';
  return `<div class="patrol-layout"><div class="patrol-stats">${data.patrol.map(p=>`<div class="patrol-stat attitude-duration-card" tabindex="0" data-duration-label="${p.label}时长 ${formatDuration(Math.round(data.duration * p.percent / 100))}" aria-label="${p.label}占比${p.percent}%，时长${formatDuration(Math.round(data.duration * p.percent / 100))}"><strong>${p.percent}<small>%</small></strong><span>${p.label}</span></div>`).join('')}</div><div class="classroom-map"><svg viewBox="0 0 1074 216" role="img" aria-label="${mapAria}"><rect x="394" y="0" width="322.162" height="10" rx="4" fill="#f3f5f7"/><rect class="student-area" x="255" y="70" width="580" height="146" rx="8" fill="#f3f5f7"/>${mapBody}</svg></div></div>`;
}
function managementChart() {
  return `<div class="management-chart"><div class="management-track">${data.management.map((e,i)=>`<button class="management-event" data-management="${i}" data-event-type="${e.type}" style="left:${e.time/data.duration*100}%;--event-color:${data.managementTypes[e.type].color};--event-offset:${i===8?'-9px':'0px'}" aria-label="${formatTime(e.time)} ${data.managementTypes[e.type].name}" title="${formatTime(e.time)} ${data.managementTypes[e.type].name}"><span></span></button>`).join('')}</div><div class="management-axis">${Array.from({length:7},(_,i)=>{const t=i*data.duration/6;return `<span style="left:${i/6*100}%">${formatTime(t)}</span>`}).join('')}</div><div class="management-legend" aria-label="课堂管理事件分类">${data.managementTypes.map((t,i)=>`<button type="button" data-management-type="${i}" aria-label="查看${t.name}事件"><i style="background:${t.color}"></i>${t.name}</button>`).join('')}</div></div>`;
}
function metricCard(metric, index) {
  const value = metric.value;
  const label = metric.label;
  const content = `<strong class="${metric.unit?'basic-count':value==='无'?'basic-none':''}${metric.status==='待核查'?' needs-review':''}">${value}${metric.unit?`<small>${metric.unit}</small>`:''}</strong><span>${label}</span>`;
  if(metric.action==='abnormal') return `<button type="button" class="basic-stat" data-attitude-abnormal aria-label="${label}：${value}${metric.unit||''}，查看异常行为记录">${content}</button>`;
  const target = metric.target || ['attendance','attendance','attendance','dress','sensitive'][metric.basicIndex];
  return `<a class="basic-stat" href="#attitude-${target}" aria-label="${label}：${value}${metric.unit||''}，跳转到${target==='attendance'?'教师考勤':label}模块">${content}</a>`;
}
function managementStats() {
  const counts = data.managementCounts || data.managementTypes.map((_, type) => data.management.filter(event => event.type === type).length);
  return `<div class="attitude-management-stats">${data.managementTypes.map((type, i) => `<button type="button" class="attitude-management-stat" data-management-type="${i}" aria-label="查看${type.name}事件，共${counts[i]}次"><strong>${counts[i]}<small>次</small></strong><span>${type.name}</span></button>`).join('')}</div>`;
}
function sensitiveTermList() {
  return `<div class="attitude-sensitive-list" aria-label="敏感词出现记录">${data.sensitiveTerms.map((item,index)=>`<button type="button" data-sensitive-term="${index}" aria-label="查看“${item.term}”出现时的视频与原话">“${item.term}” × ${item.count}</button>`).join('')}</div>`;
}
function abnormalTimeline() {
  const records=data.basics.slice(5);
  const colors=['#1d70f2','#00c987','#df40d4'];
  const toSeconds=time=>time.split(':').reduce((total,part)=>total*60+Number(part),0);
  return `<div class="attitude-abnormal-timeline" role="group" aria-label="教师异常行为时序图">${records.map((item,index)=>`<div class="attitude-abnormal-row"><span class="attitude-abnormal-label">${item.label}</span><div class="attitude-abnormal-track"><span class="attitude-abnormal-gap" aria-hidden="true"></span>${(item.events||[]).map(([time],eventIndex)=>`<button type="button" data-abnormal-type="${index}" data-abnormal-event="${eventIndex}" aria-label="查看${item.label} ${time} 的记录" title="${item.label} · ${time}" style="left:${toSeconds(time)/data.duration*100}%;--abnormal-color:${colors[index]}"></button>`).join('')}</div><span class="attitude-abnormal-count">${item.events?.length||0}次</span></div>`).join('')}<div class="attitude-abnormal-axis"><span></span><div>${Array.from({length:7},(_,i)=>`<span>${formatTime(i*data.duration/6)}</span>`).join('')}</div><span></span></div></div>`;
}

export function initAttitude({openDialog}) {
  const root = document.querySelector('#attitude');
  const openManagementEvidence=initManagementEvidenceDrawer({events:data.management,types:data.managementTypes,duration:data.duration});
  const openBodyEvidence=initBodyEvidenceDrawer(data.duration);
  const openDressEvidence=initDressEvidenceDrawer();
  const openSensitiveEvidence=initSensitiveEvidenceDrawer(data.sensitiveTerms);
  const openPostureEvidence=initPostureEvidenceDrawer({posture:data.posture,duration:data.duration});
  const openAttendanceEvidence=initAttendanceEvidenceDrawer();
  // 巡堂占比取"学生区域"条目；兼容单条目数据（4.21 仅一条学生区域巡堂占比）。
  const studentPatrol=data.patrol.find(p=>p.label.includes('学生区域'))||data.patrol[data.patrol.length-1]||{percent:0};
  // §6.1 有结果才显示卡片：先保留原始 basicIndex（锚点跳转依赖），再过滤无结果指标（如代课情况）。
  const summaryMetrics = [
    ...data.basics.slice(0,5).map((metric,basicIndex)=>({...metric,basicIndex})).filter(metric=>metric.value!=='无法评估'),
    {value:studentPatrol.percent,unit:'%',label:'巡堂占比',target:'patrol'},
    {value:`${(data.managementCounts||[]).reduce((a,b)=>a+b,0)}`,unit:'次',label:'课堂管理',target:'management'},
    {value:data.sections.find(section=>section.id==='bodylanguage').status,label:'肢体语言',target:'body'},
    {value:Math.round(data.posture[2].seconds/data.duration*100),unit:'%',label:'教师就坐',target:'posture'},
    {value:data.basics.slice(5).reduce((total,item)=>total+(Number(item.value)||0),0),unit:'次',label:'教师异常行为',target:'abnormal'}
  ];
  const rawSectionText=name=>{const section=data.sections.find(item=>item.name===name);return section?.observation||''};
  const rawInsight=name=>insight(rawSectionText(name));
  root.innerHTML = `<section class="card attitude-summary" id="attitude-basics"><div class="attitude-summary-intro"><h1>教学态度 <strong>${data.score}</strong></h1></div><div class="basic-grid">${summaryMetrics.map(metricCard).join('')}</div></section>
  <section class="card section attitude-brief" id="attitude-attendance" aria-labelledby="attendance-title" aria-description="点击或按 Enter 查看教师考勤视频与时间轴" tabindex="0">${sectionHead('attendance','教师考勤')}${insight(rawSectionText('教师考勤'))}${teacherAttendanceTimeline()}</section>
  <section class="card section attitude-brief" id="attitude-dress" aria-labelledby="dress-title">${sectionHead('dress','教师着装')}<div class="attitude-insight attitude-dress-insight"><img src="assets/figma/attitude-img111111.svg" alt="" width="16" height="16"><p>${rawSectionText('教师着装')}</p><button type="button" class="attitude-evidence-link inline" data-dress-evidence aria-label="查看教师着装视频截图">查看</button></div></section>
  <section class="card section attitude-brief" id="attitude-sensitive" aria-labelledby="sensitive-title">${sectionHead('sensitive','敏感词')}${rawInsight('敏感词')}${sensitiveTermList()}</section>
  <section class="card section" id="attitude-body" aria-labelledby="body-title">${sectionHead('body','肢体语言')}${insight(rawSectionText('肢体语言'))}${bodyChart()}</section>
  <section class="card section" id="attitude-posture" aria-labelledby="posture-title">${sectionHead('posture','教学姿态')}${rawMoveSeconds?insight(`教师移动（走动）时长合计 ${formatDuration(rawMoveSeconds)}，占全课 ${Math.round(rawMoveSeconds/data.duration*100)}%，课堂投入度较高；本节课未区分站立与就坐，故不评估站立与就坐占比。`):rawInsight('教学姿态')}${postureChart()}</section>
  <section class="card section" id="attitude-patrol" aria-labelledby="patrol-title">${sectionHead('patrol','巡堂轨迹')}${rawInsight('巡堂轨迹')}${patrolChart()}</section>
  <section class="card section attitude-management-summary" id="attitude-management" aria-labelledby="management-title">${sectionHead('management','课堂管理')}${rawInsight('课堂管理')}${managementStats()}${managementChart()}</section>
  <section class="card section attitude-abnormal-section" id="attitude-abnormal" aria-labelledby="abnormal-title">${sectionHead('abnormal','教师异常行为')}${rawInsight('教师异常行为')}${abnormalTimeline()}</section>
  <footer><span><span class="status-dot"></span>课堂评价报告由人工智能生成，仅供参考</span><a class="text-button muted" href="#overview">返回报告总览 ↑</a></footer>`;

  const openAbnormalDetails=(index=null)=>{
    const records=index===null?data.basics.slice(5):[data.basics.slice(5)[index]];
    openDialog('教师异常行为',`<div class="attitude-modal-rows">${records.map(item=>`<div class="attitude-modal-row"><span>${item.label}</span><p>${item.events?item.events.map(([time,detail])=>`${time} · ${detail}`).join('<br>'):item.detail}</p><span>${item.events?.length||0}次</span></div>`).join('')}</div>`,'教学态度 / 课堂观察');
  };
  root.addEventListener('click',e=>{
    if(e.target.closest('#attitude-attendance')){openAttendanceEvidence(e.target.closest('.attitude-attendance-event.leave')?1:0);return;}
    const t=e.target.closest('[data-posture],[data-management],[data-management-type],[data-dress-evidence],[data-sensitive-term],[data-attitude-abnormal],[data-abnormal-type]');
    if(!t) return;
    if(t.dataset.attitudeAbnormal!==undefined) return openAbnormalDetails();
    if(t.dataset.abnormalType!==undefined) return openAbnormalDetails(Number(t.dataset.abnormalType));
    if(t.dataset.dressEvidence!==undefined) return openDressEvidence();
    if(t.dataset.sensitiveTerm!==undefined) return openSensitiveEvidence(Number(t.dataset.sensitiveTerm));
    if(t.dataset.posture!==undefined) return openPostureEvidence(Number(t.dataset.posture),t.dataset.segment===undefined?0:Number(t.dataset.segment),t.dataset.postureSingleTime===undefined?undefined:Number(t.dataset.postureSingleTime));
    if(t.dataset.management!==undefined) {
      const i=Number(t.dataset.management),record=data.management[i];
      openManagementEvidence(record.type,i);return;
    }
    if(t.dataset.managementType!==undefined) return openManagementEvidence(Number(t.dataset.managementType));
  });
  root.querySelector('#attitude-attendance').addEventListener('keydown',event=>{if(event.target===event.currentTarget&&['Enter',' '].includes(event.key)){event.preventDefault();openAttendanceEvidence();}});
  root.addEventListener('keydown',e=>{const target=e.target.closest('svg [role="button"]');if(target&&['Enter',' '].includes(e.key)){e.preventDefault();target.dispatchEvent(new MouseEvent('click',{bubbles:true}));}});
  // donut 空白区点击：按各类姿态实际占比的累计边界定位，不再硬编码分界。
  const postureCum=(()=>{let acc=0;return data.posture.map(p=>(acc+=p.seconds/data.duration*100));})();
  root.querySelector('.donut-wrap svg')?.addEventListener('click',e=>{
    if(e.target.closest('[data-posture]'))return;
    const bounds=e.currentTarget.getBoundingClientRect();
    const x=(e.clientX-bounds.left)/bounds.width*220-110;
    const y=(e.clientY-bounds.top)/bounds.height*180-84;
    if(Math.hypot(x,y)<35||Math.hypot(x,y)>75)return;
    const position=((Math.atan2(y,x)+Math.PI/2+Math.PI*2)%(Math.PI*2))/(Math.PI*2)*100;
    openPostureEvidence(position<postureCum[0]?0:position<postureCum[1]?1:2);
  });
  let curvePoints;
  function showIntensity(i) {
    if(!curvePoints) {
      curvePoints = [];
      root.querySelectorAll('#body-trace path[stroke]').forEach(path=>{
        const length=path.getTotalLength();
        for(let l=0;l<=length;l+=1) {const p=path.getPointAtLength(l);curvePoints.push({x:p.x,y:p.y});}
      });
    }
    const localX=i/(data.duration/60)*1315, x=45+localX;
    let nearest=null;
    for(const point of curvePoints) if(!nearest || Math.abs(point.x-localX)<Math.abs(nearest.x-localX)) nearest=point;
    const available=nearest && Math.abs(nearest.x-localX)<3;
    const value=available?Math.round((79-nearest.y)/79*100):null;
    root.querySelector('#body-crosshair').setAttribute('x1',x);root.querySelector('#body-crosshair').setAttribute('x2',x);root.querySelector('#body-crosshair').setAttribute('opacity','1');
    const marker=root.querySelector('#body-marker');marker.setAttribute('cx',x);marker.setAttribute('cy',available?8+nearest.y:88);marker.setAttribute('opacity',available?'1':'0');
    const text=available?`${formatTime(i*60)} · 肢体语言${value>=60?'丰富':value>=35?'适中':'较少'}（原始时序）`:`${formatTime(i*60)} · 此时段暂无曲线数据`;
    return text;
  }
  bindChartHover({
    plot:root.querySelector('.body-chart-canvas > svg'),tooltip:root.querySelector('#body-tooltip'),max:data.duration/60,
    fromRatio:ratio=>(ratio*1360-45)/1315*(data.duration/60),inspect:showIntensity,
    clear:()=>{root.querySelector('#body-crosshair').setAttribute('opacity','0');root.querySelector('#body-marker').setAttribute('opacity','0');}
  });
  const bodyPlot=root.querySelector('.body-chart-canvas > svg');
  bodyPlot.setAttribute('aria-description','悬停查看数据；点击或按 Enter 打开视频与曲线。方向键切换时间。');
  bodyPlot.addEventListener('click',event=>{
    const bounds=bodyPlot.getBoundingClientRect();
    const minutes=Math.max(0,Math.min(data.duration/60,((event.clientX-bounds.left)/bounds.width*1360-45)/1315*(data.duration/60)));
    openBodyEvidence(Math.round(minutes*60));
  });
  bodyPlot.addEventListener('keydown',event=>{
    if(!['Enter',' '].includes(event.key))return;
    event.preventDefault();openBodyEvidence(Number(bodyPlot.getAttribute('aria-valuenow'))*60);
  });
}

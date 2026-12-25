import {bindChartHover} from './chart-interactions.js';
import {bodyTraceSVG} from './figma-chart-assets.js';
import {attitudeData as data, formatTime, formatDuration} from './attitude-data.js?v=attitude-duration-hover-20261208';
import {initManagementEvidenceDrawer} from './management-evidence.js';
import {initDressEvidenceDrawer} from './dress-evidence.js';
import {initSensitiveEvidenceDrawer} from './sensitive-evidence.js';
import {initPostureEvidenceDrawer} from './posture-evidence.js';

const insight = text => `<div class="attitude-insight"><img src="assets/figma/attitude-img111111.svg" alt="" width="16" height="16"><p>${text}</p></div>`;
const sectionHead = (id,title,hint='') => `<div class="section-heading"><h2 id="${id}-title">${title}</h2>${hint?`<span class="section-hint">${hint}</span>`:''}</div>`;
// Hover values are read from the same exported curve that is drawn on screen.
function bodyChart() {
  return `<div class="body-chart" id="body-chart"><div class="body-chart-canvas"><svg viewBox="0 0 1360 96" role="img" aria-label="肢体语言丰富度随课堂时间变化，Figma 示例曲线"><image href="assets/figma/attitude-imgGroup427321753.svg" x="45" y="7.5" width="1315" height="81"/><text class="body-axis-label" x="0" y="12">丰富</text><text class="body-axis-label" x="0" y="87">单一</text><g id="body-trace" transform="translate(45 8)">${bodyTraceSVG}</g><line id="body-crosshair" x1="45" x2="45" y1="8" y2="88" stroke="#1d70f2" stroke-dasharray="3 3" opacity="0"/><circle id="body-marker" cx="45" cy="50" r="3" fill="#1d70f2" stroke="white" stroke-width="1.5" opacity="0"/></svg><div class="body-time-axis">${Array.from({length:14},(_,i)=>`<span>${formatTime(i*600)}</span>`).join('')}</div></div><div class="chart-hover-tooltip" id="body-tooltip" role="status" hidden></div></div>`;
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
// 姿态占比只统计三类姿态时长。时序图仍按整节课定位。
function shares(seconds) {
  const total=seconds.reduce((sum,n)=>sum+n,0);
  const exact=seconds.map(n=>total?n*100/total:0);
  const rounded=exact.map(Math.floor);
  // 最大余数法保证显示值合计为 100%。
  const order=exact.map((n,i)=>i).sort((a,b)=>(exact[b]-rounded[b])-(exact[a]-rounded[a]));
  const remaining=total?100-rounded.reduce((a,b)=>a+b,0):0;
  for(let i=0;i<remaining;i++) {
    rounded[order[i]]++;
  }
  return {total,exact,rounded};
}
const ratio=shares(data.posture.map(p=>p.seconds));
const postureText=ratio.total
  ? '按站立、走动和就坐的合计时长计算，'+data.posture.map((p,i)=>p.name+'占 '+ratio.rounded[i]+'%').join('，')+'。'
  : '未识别到教师姿态，无法计算占比。';
export const seatedText=ratio.total?'教师就坐时长占三类姿态合计时长的 '+ratio.rounded[2]+'%。':postureText;
const observation=data.sections.find(s=>s.name==='教学姿态');
if(observation) observation.observation=postureText;

function postureChart() {
  let start=0;
  const slices=data.posture.map((p,i)=>{
    const size=ratio.exact[i];
    if(!size)return '';
    const angle=(start+size/2)*Math.PI/50-Math.PI/2;
    const radius=size===100?0:78;
    const offset=start;
    start+=size;
    return `<circle cx="110" cy="84" r="54" pathLength="100" fill="none" stroke="${p.color}" stroke-width="18" stroke-dasharray="${size} 100" stroke-dashoffset="${-offset}" transform="rotate(-90 110 84)" class="donut-segment" data-posture="${i}" tabindex="0" role="button" aria-label="查看${p.name}时序，${ratio.rounded[i]}%"/><text x="${110+radius*Math.cos(angle)}" y="${84+radius*Math.sin(angle)}" pointer-events="none" text-anchor="middle" dominant-baseline="central" class="donut-label">${ratio.rounded[i]}%</text>`;
  }).join('');
  return `<div class="posture-layout"><div class="posture-ratio"><h3>姿态占比</h3><div class="donut-wrap"><svg viewBox="0 0 220 180" role="group" aria-label="${postureText}">${slices||'<text x="110" y="84" text-anchor="middle">暂无数据</text>'}</svg></div><div class="posture-legend">${data.posture.map(p=>`<span><i style="background:${p.color}"></i>${p.name}</span>`).join('')}</div></div><div class="posture-timeline"><h3>姿态时序图 <span>点击色块查看片段</span></h3>${data.posture.map((p,i)=>`<div class="posture-row"><span class="posture-row-label">${p.name}</span><div class="posture-track">${p.segments.map(([start,end],j)=>`<button data-posture="${i}" data-segment="${j}" aria-label="${p.name} ${formatTime(start)}至${formatTime(end)}" title="${p.name} · ${formatTime(start)}–${formatTime(end)}" style="left:${start/data.duration*100}%;width:${(end-start)/data.duration*100}%;background:${p.color}"></button>`).join('')}</div><span class="posture-duration">${formatDuration(p.seconds)}</span></div>`).join('')}<div class="posture-axis">${Array.from({length:14},(_,i)=>`<span style="left:${i/13*100}%">${formatTime(i*600)}</span>`).join('')}</div></div></div>`;
}
function singlePostureSegments() {
  const boundaries=[...new Set([0,data.duration,...data.posture.flatMap(item=>item.segments.flat())])].sort((a,b)=>a-b);
  const slices=[];
  for(let i=0;i<boundaries.length-1;i++) {
    const start=boundaries[i],end=boundaries[i+1],middle=(start+end)/2;
    const type=[2,1,0].find(index=>data.posture[index].segments.some(([from,to])=>middle>=from&&middle<to))??-1;
    if(slices.at(-1)?.type===type)slices.at(-1).end=end;
    else slices.push({start,end,type});
  }
  return slices;
}
function postureSingleCard() {
  const slices=singlePostureSegments();
  const totals=data.posture.map((_,index)=>slices.filter(slice=>slice.type===index).reduce((sum,slice)=>sum+slice.end-slice.start,0));
  return `<section class="card section attitude-posture-single" id="attitude-posture-single" aria-labelledby="posture-single-title">${sectionHead('posture-single','教学姿态')}${insight('重叠时段只计一次，按就坐、走动、站立的顺序归类。')}<div class="posture-single-stats">${data.posture.map((item,index)=>`<button type="button" class="posture-single-stat attitude-duration-card" data-posture="${index}" data-duration-label="${item.name}时长 ${formatDuration(totals[index])}" aria-label="查看${item.name}时序，占比${shares(totals).rounded[index]}%，累计${formatDuration(totals[index])}"><span class="posture-single-stat-values"><strong>${shares(totals).rounded[index]}<small>%</small></strong></span><span class="posture-single-stat-name">${item.name}</span></button>`).join('')}</div><div class="posture-single-chart"><div class="posture-single-track" aria-label="站立、走动、就坐单轴时序">${slices.map(({start,end,type})=>type<0?`<span class="posture-single-gap" style="left:${start/data.duration*100}%;width:${(end-start)/data.duration*100}%"></span>`:`<button type="button" class="posture-single-segment" data-posture="${type}" data-posture-single-time="${start}" style="left:${start/data.duration*100}%;width:${(end-start)/data.duration*100}%;background:${data.posture[type].color}" aria-label="${data.posture[type].name} ${formatTime(start)}至${formatTime(end)}，查看视频" title="${data.posture[type].name} · ${formatTime(start)}–${formatTime(end)}"></button>`).join('')}</div><div class="posture-single-axis">${[0,10,20,30,40,50,60,70,80,90,100,110,120,130].map(t=>`<span style="left:${t/130*100}%">${formatTime(t*60)}</span>`).join('')}</div><div class="posture-single-legend" aria-label="姿态图例">${data.posture.map(item=>`<span><i style="--posture-color:${item.color}"></i>${item.name}</span>`).join('')}</div></div></section>`;
}
function patrolChart() {
  return `<div class="patrol-layout"><div class="patrol-stats">${data.patrol.map(p=>`<div class="patrol-stat attitude-duration-card" tabindex="0" data-duration-label="${p.label}时长 ${formatDuration(Math.round(data.duration * p.percent / 100))}" aria-label="${p.label}占比${p.percent}%，时长${formatDuration(Math.round(data.duration * p.percent / 100))}"><strong>${p.percent}<small>%</small></strong><span>${p.label}</span></div>`).join('')}</div><div class="classroom-map"><svg viewBox="0 0 1074 216" role="img" aria-label="巡堂轨迹：讲台区域67.2%，学生区域32.8%，路径覆盖前方及两侧过道"><rect x="394" y="0" width="322.162" height="10" rx="4" fill="#f3f5f7"/><rect class="student-area" x="255" y="70" width="580" height="146" rx="8" fill="#f3f5f7"/><image class="patrol-path" href="assets/figma/attitude-imgGroup1142813942.svg" x="358" y="34" width="365.244" height="182"/></svg></div></div>`;
}
function managementChart() {
  return `<div class="management-chart"><div class="management-track">${data.management.map((e,i)=>`<button class="management-event" data-management="${i}" data-event-type="${e.type}" style="left:${e.time/data.duration*100}%;--event-color:${data.managementTypes[e.type].color};--event-offset:${i===8?'-9px':'0px'}" aria-label="${formatTime(e.time)} ${data.managementTypes[e.type].name}" title="${formatTime(e.time)} ${data.managementTypes[e.type].name}"><span></span></button>`).join('')}</div><div class="management-axis">${[0,30,60,90,130].map(t=>`<span style="left:${t/130*100}%">${formatTime(t*60)}</span>`).join('')}</div><div class="management-legend" aria-label="课堂管理事件分类">${data.managementTypes.map((t,i)=>`<button type="button" data-management-type="${i}" aria-label="查看${t.name}事件"><i style="background:${t.color}"></i>${t.name}</button>`).join('')}</div></div>`;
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
  const counts = data.managementTypes.map((_, type) => data.management.filter(event => event.type === type).length);
  return `<div class="attitude-management-stats">${data.managementTypes.map((type, i) => `<button type="button" class="attitude-management-stat" data-management-type="${i}" aria-label="查看${type.name}事件，共${counts[i]}次"><strong>${counts[i]}<small>次</small></strong><span>${type.name}</span></button>`).join('')}</div>`;
}
function attendanceTimeline() {
  return `<div class="attitude-attendance-timeline" aria-label="教师考勤时间轴，13:27到课，15:57离开"><div class="attitude-attendance-top"><span>计划上课 13:30</span><span>计划下课 16:00</span></div><div class="attitude-attendance-track"><span class="attitude-attendance-block first"></span><span class="attitude-attendance-break" aria-label="课间休息 14:40 至 14:50"></span><span class="attitude-attendance-block second"></span><button type="button" class="attitude-attendance-event arrive" aria-label="教师13:27到课，提前3分钟"><span class="attendance-tip">13:27 · 教师到课 · 提前 3 分钟</span></button><button type="button" class="attitude-attendance-event leave" aria-label="教师15:57离开，提前3分钟"><span class="attendance-tip">15:57 · 教师离开 · 提前 3 分钟</span></button></div><div class="attitude-attendance-axis">${['13:30','13:45','14:00','14:15','14:30','14:45','15:00','15:15','15:30','15:45','16:00'].map(time=>`<span>${time}</span>`).join('')}</div><div class="attitude-attendance-legend"><span><i></i>教师到课</span><span><i></i>教师离开</span></div></div>`;
}
function sensitiveTermList() {
  return `<div class="attitude-sensitive-list" aria-label="敏感词出现记录">${data.sensitiveTerms.map((item,index)=>`<button type="button" data-sensitive-term="${index}" aria-label="查看“${item.term}”出现时的视频与原话">“${item.term}” × ${item.count}</button>`).join('')}</div>`;
}

export function initAttitude({openDialog}) {
  const root = document.querySelector('#attitude');
  const openManagementEvidence=initManagementEvidenceDrawer({events:data.management,types:data.managementTypes,duration:data.duration});
  const openDressEvidence=initDressEvidenceDrawer();
  const openSensitiveEvidence=initSensitiveEvidenceDrawer(data.sensitiveTerms);
  const openPostureEvidence=initPostureEvidenceDrawer({posture:data.posture,duration:data.duration});
  const summaryMetrics = [
    ...data.basics.slice(0,5).map((metric,basicIndex)=>({...metric,basicIndex})),
    {value:data.patrol[1].percent,unit:'%',label:'巡堂轨迹',target:'patrol'},
    {value:`${data.management.length}`,unit:'次',label:'课堂管理',target:'management'},
    {value:data.sections.find(section=>section.id==='body').status,label:'肢体语言',target:'body'},
    {value:ratio.total?ratio.rounded[2]:'—',unit:ratio.total?'%':'',label:'教师就坐',target:'posture-single'},
    {value:data.basics.slice(5).reduce((total,item)=>total+(Number(item.value)||0),0),unit:'次',label:'教师异常行为',action:'abnormal'}
  ];
  root.innerHTML = `<section class="card attitude-summary" id="attitude-basics"><div class="attitude-summary-intro"><h1>教学态度 <strong>${data.score}</strong><span class="tag">优秀</span></h1><p>${data.summary}</p></div><div class="basic-grid">${summaryMetrics.map(metricCard).join('')}</div></section>
  <section class="card section attitude-brief" id="attitude-attendance" aria-labelledby="attendance-title">${sectionHead('attendance','教师考勤')}${insight('教师于 13:27 到课，<strong>提前 3 分钟</strong>开始准备；15:57 离开，比计划下课时间早 3 分钟。授课人员匹配存在<strong>疑似代课</strong>线索，需结合排课与代课登记核查，当前不作代课事实认定。')}${attendanceTimeline()}</section>
  <section class="card section attitude-brief" id="attitude-dress" aria-labelledby="dress-title">${sectionHead('dress','教师着装')}${insight('教师着装整洁、仪态得体，当前课堂观察<strong>未记录着装异常</strong>。<button type="button" class="attitude-evidence-link" data-dress-evidence aria-label="查看教师着装视频截图">查看</button>')}</section>
  <section class="card section attitude-brief" id="attitude-sensitive" aria-labelledby="sensitive-title">${sectionHead('sensitive','敏感词')}${insight('授课过程中检测到 <strong>2 个敏感词线索</strong>，共提及 <strong>2 次</strong>。点击词条查看视频与课堂原话。')}${sensitiveTermList()}</section>
  <section class="card section" id="attitude-body" aria-labelledby="body-title">${sectionHead('body','肢体语言')}${insight('教师借助手势与流程图讲解<strong>医疗数据流向和辅助决策环节</strong>，建议结合学生复述与案例核验表现判断表达效果。')}${bodyChart()}</section>
  <section class="card section" id="attitude-posture" aria-labelledby="posture-title">${sectionHead('posture','教学姿态')}${insight(postureText)}${postureChart()}</section>
  ${postureSingleCard()}
  <section class="card section" id="attitude-patrol" aria-labelledby="patrol-title">${sectionHead('patrol','巡堂轨迹')}${insight('教师主要在讲台讲解规则推理、数据流程与模型指标。建议增加后排小组的病例核验指导，帮助学生说明结论依据与待确认信息。')}${patrolChart()}</section>
  <section class="card section attitude-management-summary" id="attitude-management" aria-labelledby="management-title">${sectionHead('management','课堂管理')}${insight('教师在 13:35 提醒考勤，随后围绕医疗案例材料、数据来源与笔记记录持续提醒，帮助学生跟进病例分析与核验任务。')}${managementStats()}${managementChart()}</section>
  <footer><span><span class="status-dot"></span>DEMO · 示例数据 · 有效分析片段共 130 分钟（不含休息与未分析片段）</span><a class="text-button muted" href="#overview">返回报告总览 ↑</a></footer>`;

  root.addEventListener('click',e=>{
    const t=e.target.closest('[data-posture],[data-management],[data-management-type],[data-dress-evidence],[data-sensitive-term],[data-attitude-abnormal]');
    if(!t) return;
    if(t.dataset.attitudeAbnormal!==undefined) {
      const records=data.basics.slice(5);
      openDialog('教师异常行为',`<div class="attitude-modal-rows">${records.map(item=>`<div class="attitude-modal-row"><span>${item.label}</span><p>${item.events?item.events.map(([time,detail])=>`${time} · ${detail}`).join('<br>'):item.detail}</p><span>${item.value}${item.unit||''}</span></div>`).join('')}</div>`,'教学态度 / 课堂观察');
      return;
    }
    if(t.dataset.dressEvidence!==undefined) return openDressEvidence();
    if(t.dataset.sensitiveTerm!==undefined) return openSensitiveEvidence(Number(t.dataset.sensitiveTerm));
    if(t.dataset.posture!==undefined) return openPostureEvidence(Number(t.dataset.posture),t.dataset.segment===undefined?0:Number(t.dataset.segment),t.dataset.postureSingleTime===undefined?undefined:Number(t.dataset.postureSingleTime));
    if(t.dataset.management!==undefined) {
      const i=Number(t.dataset.management),record=data.management[i];
      openManagementEvidence(record.type,i);return;
    }
    if(t.dataset.managementType!==undefined) return openManagementEvidence(Number(t.dataset.managementType));
  });
  root.addEventListener('keydown',e=>{const target=e.target.closest('svg [role="button"]');if(target&&['Enter',' '].includes(e.key)){e.preventDefault();target.dispatchEvent(new MouseEvent('click',{bubbles:true}));}});
  root.querySelector('.donut-wrap svg').addEventListener('keydown',event=>{
    if(event.target.hasAttribute('data-posture') && ['Enter',' '].includes(event.key)){
      event.preventDefault();
      openPostureEvidence(Number(event.target.dataset.posture));
    }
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
    const localX=i/130*1315, x=45+localX;
    let nearest=null;
    for(const point of curvePoints) if(!nearest || Math.abs(point.x-localX)<Math.abs(nearest.x-localX)) nearest=point;
    const available=nearest && Math.abs(nearest.x-localX)<3;
    const value=available?Math.round((79-nearest.y)/79*100):null;
    root.querySelector('#body-crosshair').setAttribute('x1',x);root.querySelector('#body-crosshair').setAttribute('x2',x);root.querySelector('#body-crosshair').setAttribute('opacity','1');
    const marker=root.querySelector('#body-marker');marker.setAttribute('cx',x);marker.setAttribute('cy',available?8+nearest.y:88);marker.setAttribute('opacity',available?'1':'0');
    const text=available?`${formatTime(i*60)} · 肢体语言${value>=60?'丰富':value>=35?'适中':'较少'}（示例曲线）`:`${formatTime(i*60)} · 此时段暂无曲线数据`;
    return text;
  }
  bindChartHover({
    plot:root.querySelector('.body-chart-canvas > svg'),tooltip:root.querySelector('#body-tooltip'),max:130,
    fromRatio:ratio=>(ratio*1360-45)/1315*130,inspect:showIntensity,
    clear:()=>{root.querySelector('#body-crosshair').setAttribute('opacity','0');root.querySelector('#body-marker').setAttribute('opacity','0');}
  });

}

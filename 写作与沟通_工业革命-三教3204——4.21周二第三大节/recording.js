import {courseData} from './course-data.js';
import {recordingData as data, recordingScore, transcriptIndex, recordingTime as time} from './recording-data.js?lecture12-rebuild=6';
import {playerTrack} from './recording-assets.js';
import {recordingSignal} from './recording-signals.js?v=labels-v7-20261223';
import {teacherAttendanceTimeline} from './teacher-attendance-timeline.js?v=plan-labels-20261219';

const asset = name => `assets/figma/recording-${name}.svg`;
const picture = name => `assets/figma/recording-${name}.png`;
const icon = (name, size=24) => `<img src="${asset(name)}" alt="" width="${size}" height="${size}">`;
const safe = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const signalValue = item => {
  if (!item.result) return '';
  const textOnly=/^[\u4e00-\u9fff]+$/.test(String(item.value));
  return `${item.prefix?`<small>${safe(item.prefix)}</small>`:''}<strong${textOnly?' class="is-text"':''}>${safe(item.value)}</strong>${item.unit?`<small>${safe(item.unit)}</small>`:''}`;
};
const storageKey = `teaching-recording-${courseData.id}-v1`;
const recordingTabs = [
  {id:'evaluation',label:'量表评价'},
  {id:'guide',label:'智能导读'},
  {id:'slides',label:'PPT 摘要'},
  {id:'transcript',label:'语言转写'},
  {id:'comments',label:'打点评价'}
];
const pendingPanel = ({id,label}) => `<section id="recording-${id}" class="recording-side-panel recording-pending-panel" role="tabpanel" aria-labelledby="recording-${id}-tab" hidden><div><h2>${label}</h2><p>内容待补充</p></div></section>`;
// 关键词来自本课程 ASR 高频词与课程核心概念（金字塔原理 2 次、初稿 12 次、板块 37 次、文献综述 8 次、摘要 23 次、工业体系 17 次）。
const guideKeywords = ['金字塔原理','初稿','板块','文献综述','摘要','工业体系'];
// 课节菜单与智能导读：兼容单录像（4.21 仅一条"课堂实录"）与多部分录像（基线跳过首部分取后续部分）。
const lessonMenu=data.lessons.length>1?data.lessons.slice(1).map((lesson,i)=>({lesson,lessonIndex:i+1})):data.lessons.map((lesson,i)=>({lesson,lessonIndex:i}));
const guideLessons = lessonMenu.map(({lesson},index,all)=>({
  label:`第${index+1}节`,
  slides:data.slides.filter(item=>item.time>=lesson.time && item.time<(all[index+1]?.lesson.time??Infinity))
}));
// 概览依据本课程 8 张 PPT 摘要与课堂 ASR 撰写。
const guideOverview = '本课围绕金字塔原理与学术写作初稿的板块规划展开。教师以购物清单记忆实验引出归类分组与逻辑递进原则，逐板块剖析论文范文的金字塔结构，借助开电池厂情境案例与比亚迪案例讲解工业体系及其对写作素材的启发，再比较罗列式与分类评述式文献综述、摘要写法的要素取舍，最后以竞聘演讲稿重构任务演练金字塔原则的迁移应用。';
// 课程目录仅展示已接入本报告的课次（4.21 单录像），其余课次实录未接入。
const catalogSessions = [{date:courseData.date,period:'第三大节',available:true}];
const catalogPanel = () => `<nav class="recording-catalog" aria-label="课程目录"><button type="button" class="recording-catalog-handle" data-rec-action="catalog" aria-controls="recording-catalog-panel" aria-expanded="false" aria-label="展开课程目录" title="课程目录"><svg aria-hidden="true" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg></button><div id="recording-catalog-panel" class="recording-catalog-panel" hidden><div class="recording-catalog-heading"><h2>目录</h2></div><div class="recording-catalog-list">${catalogSessions.map(item=>`<button type="button" class="recording-catalog-item${item.available?' is-current':''}" data-rec-catalog-date="${item.date}" ${item.available?'aria-current="true"':''} aria-label="${safe(item.date)} ${safe(item.period)}${item.available?'，当前课次':'，实录未接入'}" title="${item.available?'当前课次':'该课次实录尚未接入'}"><span class="recording-catalog-icon" aria-hidden="true"></span><span class="recording-catalog-copy"><small>${safe(item.date.slice(5))}</small><span>${safe(item.period)}</span></span></button>`).join('')}</div></div></nav>`;
const guideSummary = slides => `<ol class="recording-guide-timeline">${slides.map(item=>`<li class="recording-guide-event" data-guide-time="${item.time}"><button type="button" class="recording-guide-time" data-rec-time="${item.time}" aria-label="从 ${time(item.time)} 播放：${safe(item.summary)}">${time(item.time)}</button><span class="recording-guide-dot" aria-hidden="true"></span><div class="recording-guide-event-copy"><button type="button" data-rec-time="${item.time}" aria-label="从 ${time(item.time)} 播放：${safe(item.summary)}">${safe(item.summary)}</button><p>${safe(item.description)}</p></div></li>`).join('')}</ol>`;
const guideMindmap = slides => `<div class="recording-guide-map" role="list">${slides.map((item,index)=>`<div class="recording-guide-map-branch" role="listitem"><span class="recording-guide-map-index">${String(index+1).padStart(2,'0')}</span><div><button type="button" data-rec-time="${item.time}" aria-label="从 ${time(item.time)} 播放：${safe(item.summary)}">${safe(item.summary)}<span>${time(item.time)}</span></button><p>${safe(item.description)}</p></div></div>`).join('')}</div>`;
const slideTimeline = () => `<ol class="recording-slides-timeline">${data.slides.map((item,index)=>`<li class="recording-slide-item" data-slide-index="${index}"><button class="recording-slide-entry" data-rec-time="${item.time}" aria-label="定位到 ${time(item.time)}，${safe(item.summary)}"><time datetime="PT${Math.floor(item.time/60)}M${item.time%60}S">${time(item.time)}</time><span class="recording-slide-card"><span class="recording-slide-thumb"><img src="${safe(item.thumbnail)}" alt="${safe(item.summary)}缩略图" loading="lazy"><span class="recording-slide-badge" data-type="${safe(item.type)}">${safe(item.type)}</span>${item.type==='视频'?'<span class="recording-slide-play" aria-hidden="true">▶</span>':''}</span><span class="recording-slide-copy"><strong>${safe(item.summary)}</strong><span class="recording-slide-description">${safe(item.description)}</span></span></span></button></li>`).join('')}</ol>`;
const guidePanel = () => `<section id="recording-guide" class="recording-side-panel" role="tabpanel" aria-labelledby="recording-guide-tab" hidden><div class="recording-guide-scroll"><div class="recording-guide-section"><h2>关键词</h2><div class="recording-guide-keywords">${guideKeywords.map(word=>`<span>${safe(word)}</span>`).join('')}</div></div><div class="recording-guide-section recording-guide-overview"><h2>概览</h2><p id="recording-guide-overview-text" class="is-clamped">${safe(guideOverview)}</p><button type="button" data-rec-action="guide-overview" aria-expanded="false" aria-controls="recording-guide-overview-text">展开全部</button></div><div class="recording-guide-switch" role="tablist" aria-label="智能导读视图"><button type="button" role="tab" id="recording-guide-summary-tab" aria-controls="recording-guide-summary" aria-selected="true" data-guide-view="summary">摘要</button><button type="button" role="tab" id="recording-guide-map-tab" aria-controls="recording-guide-map" aria-selected="false" tabindex="-1" data-guide-view="map">思维导图</button><button type="button" role="tab" id="recording-guide-slides-tab" aria-controls="recording-guide-slides" aria-selected="false" tabindex="-1" data-guide-view="slides">PPT 摘要</button></div><div class="recording-guide-lesson"><select id="recording-guide-lesson-select" aria-label="选择智能导读课节">${guideLessons.map((lesson,index)=>`<option value="${index}">${lesson.label}</option>`).join('')}</select></div><div id="recording-guide-summary" role="tabpanel" aria-labelledby="recording-guide-summary-tab">${guideSummary(guideLessons[0].slides)}</div><div id="recording-guide-map" role="tabpanel" aria-labelledby="recording-guide-map-tab" hidden>${guideMindmap(guideLessons[0].slides)}</div><div id="recording-guide-slides" class="recording-guide-slides" role="tabpanel" aria-labelledby="recording-guide-slides-tab" hidden>${slideTimeline()}</div></div></section>`;
const slidePanel = () => `<section id="recording-slides" class="recording-side-panel" role="tabpanel" aria-labelledby="recording-slides-tab" hidden><div class="recording-slides-scroll">${slideTimeline()}</div></section>`;
const signalNav = () => `<div class="recording-signal-nav" aria-label="切换数据卡片" hidden><button type="button" data-rec-scroll="-1" aria-label="上一组数据卡片" disabled><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg></button><button type="button" data-rec-scroll="1" aria-label="下一组数据卡片"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></button></div>`;
function signalContent(panel) {
  return `<div class="recording-signal-row"><div class="recording-signal-grid${panel.metrics.length===1?' is-single':''}" data-signal="${panel.id}" role="group" aria-label="${safe(panel.label)}数据卡片，共${panel.metrics.length}个">${panel.metrics.map(item=>`<div class="recording-signal-stat${item.result?'':' is-resultless'}" style="--signal-color:${item.color}" title="${safe(item.label)}${item.result?` ${safe(item.result)}`:''}"><span>${safe(item.label)}</span>${item.result?`<div>${signalValue(item)}</div>`:''}</div>`).join('')}</div>${signalNav()}</div>${teacherAttendanceTimeline()}`;
}

export function initRecording({openDialog,toast}) {
  const root = document.querySelector('#recording');
  let saved;
  try { saved=JSON.parse(localStorage.getItem(storageKey)||'null'); } catch { /* A fresh demo remains usable without storage. */ }
  let answers=data.questions.map((_,i)=>data.ratings.some(r=>r.value===saved?.answers?.[i])?saved.answers[i]:null);
  let submitted=Boolean(saved?.submitted && answers.every(v=>v!==null));
  let current=data.initialTime, playing=false, speed=1, captions=false, muted=false, activeTab='evaluation', lastTick=0;
  root.innerHTML=`<div class="recording-layout">
    ${catalogPanel()}
    <div class="recording-main">
      <section class="card recording-video-card" aria-label="课堂实录播放器">
        <div class="recording-heading"><p class="recording-meta"><span>授课老师：${data.teacher}</span><span>学院：${data.college}</span><span>教室：${data.classroom}</span><span>班级：${data.className}</span><span>时间：${data.date}</span></p><div class="recording-heading-actions"><button class="recording-invite" data-rec-action="invite">${icon('img1',16)}邀请评价</button></div></div>
        <div class="recording-player" id="recording-player">
          <div class="recording-feeds"><figure class="recording-teacher"><img src="assets/recording-no-signal.png" alt="教师全景：教师在教室内授课" width="858" height="452"><figcaption>教师全景</figcaption></figure><figure class="recording-students"><img src="assets/recording-no-signal.png" alt="学生全景：无信号" width="430" height="227"><figcaption>学生全景</figcaption></figure><figure class="recording-screen"><img src="assets/recording-no-signal.png" alt="电脑画面：无信号" width="430" height="225"><figcaption>电脑画面</figcaption></figure></div>
          <div class="recording-caption" hidden></div>
          <div class="recording-controls"><div class="recording-progress"><div class="recording-progress-art" aria-hidden="true">${playerTrack}</div><input id="recording-seek" aria-label="播放进度" type="range" min="0" max="${data.duration}" step="1" value="${current}"></div>
            <div class="recording-control-row"><div class="recording-control-left"><button data-rec-action="play" class="recording-control" aria-label="播放" title="播放 / 暂停">${icon('img4')}<span hidden>暂停</span></button><output id="recording-time">${time(current)} / ${time(data.duration)}</output></div>
              <div class="recording-control-right"><div class="recording-lesson-picker"><button class="recording-lesson-trigger" data-rec-action="lessons" aria-expanded="false" aria-controls="recording-lesson-menu" aria-haspopup="true">选择课节</button><div class="recording-lesson-menu" id="recording-lesson-menu" hidden>${lessonMenu.map(({lesson,lessonIndex},index)=>`<button type="button" data-rec-lesson="${lessonIndex}" aria-current="${index===0?'true':'false'}"><span>${safe(lesson.label)}</span><small>${safe(lesson.range)}</small></button>`).join('')}</div></div><div class="recording-speed"><button type="button" data-rec-action="speed" aria-label="播放倍速，当前正常速度" aria-haspopup="true" aria-expanded="false" aria-controls="recording-speed-menu">倍速</button><div class="recording-speed-menu" id="recording-speed-menu" hidden>${[0.5,1,1.25,1.5,2].map(rate=>`<button type="button" data-rec-speed="${rate}" aria-current="${rate===1}">${rate===1?'正常':`${rate}×`}</button>`).join('')}</div></div><button data-rec-action="captions" class="recording-control" aria-label="开启字幕" title="字幕" aria-pressed="false">${icon('img5')}</button><button data-rec-action="mute" class="recording-control" aria-label="静音" title="音量" aria-pressed="false">${icon('imgIc')}</button><button data-rec-action="layout" class="recording-control" aria-label="切换为教师单画面" title="切换画面布局" aria-pressed="false">${icon('imgIc1')}</button><button data-rec-action="fit" class="recording-control" aria-label="完整显示画面" title="适应画面" aria-pressed="false">${icon('imgIc2')}</button><button data-rec-action="fullscreen" class="recording-control" aria-label="全屏播放" title="全屏">${icon('imgIc3')}</button></div>
            </div>
          </div>
        </div>
      </section>
      <section class="card recording-stat-card" aria-label="课堂标签数据"><div class="recording-signal-content" id="recording-signal-panel">${signalContent(recordingSignal)}</div></section>
    </div>
    <aside class="card recording-sidebar" aria-label="课程实录分析"><div class="recording-sidebar-head" data-current-label="量表评价"><div role="tablist" aria-label="实录侧栏">${recordingTabs.map(({id,label})=>`<button role="tab" id="recording-${id}-tab" aria-controls="recording-${id}" aria-selected="${id==='evaluation'}" ${id==='evaluation'?'':'tabindex="-1"'} data-rec-tab="${id}">${label}</button>`).join('')}</div><button class="recording-collapse" data-rec-action="collapse" aria-label="收起评价面板" aria-expanded="true" title="收起面板">${icon('img',20)}</button></div>
      <section id="recording-evaluation" class="recording-side-panel" role="tabpanel" aria-labelledby="recording-evaluation-tab"><form id="recording-evaluation-form" novalidate><div class="recording-form-scroll"><div class="recording-form-intro"><h2>写作与沟通课程评价表</h2><p>请结合课堂实录完成以下评价。每项占 25 分，总分 100 分。</p></div>${data.questions.map((q,i)=>`${i===0||q.section!==data.questions[i-1].section?`<h3 class="recording-form-section">${q.section}</h3>`:''}<fieldset class="recording-question" data-question="${i}"><legend><span class="recording-required" aria-hidden="true">*</span>${i+1}、${q.text}</legend><div class="recording-rating-options">${data.ratings.map(r=>`<label><input type="radio" name="rating-${i}" value="${r.value}" required ${answers[i]===r.value?'checked':''}><span>${r.label}</span></label>`).join('')}</div><p class="recording-field-error" hidden>请选择此项评价</p></fieldset>`).join('')}</div><div class="recording-submit-bar"><div><span>总计：</span><output id="recording-score">0</output><span>分/100</span><small id="recording-completion"></small></div><button class="primary-button" type="submit">提交</button></div></form></section>
      ${guidePanel()}${slidePanel()}
      <section id="recording-transcript" class="recording-side-panel" role="tabpanel" aria-labelledby="recording-transcript-tab" hidden><div class="recording-transcript-tools"><label><span class="sr-only">搜索转写内容</span><input type="search" placeholder="搜索转写内容" aria-label="搜索转写内容"></label><div><span>点击转写内容定位播放</span><label class="recording-follow"><input type="checkbox" checked>自动跟随</label></div></div><div class="recording-transcript-scroll"></div><div class="recording-transcript-footer"><span class="recording-transcript-count"></span><button class="text-button" data-rec-action="download">下载转写</button></div></section>
      ${pendingPanel(recordingTabs[4])}
    </aside>
  </div>`;
  const $ = selector=>root.querySelector(selector);
  // 功能演示入口已从页面移除，课程实录默认启用全部相关面板。
  const featureGuide=document.getElementById('feature-smart-guide')||{checked:true,addEventListener:()=>{}};
  const featureAi=document.getElementById('feature-ai-evaluation')||{checked:true,addEventListener:()=>{}};
  const availableTabs=()=>recordingTabs.filter(({id})=>id!=='guide'||featureGuide.checked).filter(({id})=>id!=='slides'||(featureAi.checked&&!featureGuide.checked));
  function switchGuideView(view) {
    if(view==='slides'&&!featureAi.checked)return;
    root.querySelectorAll('[data-guide-view]').forEach(tab=>{const active=tab.dataset.guideView===view;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;});
    for(const id of ['summary','map','slides'])$(`#recording-guide-${id}`).hidden=id!==view;
    $('.recording-guide-lesson').hidden=view==='slides';
  }
  function updateFeatureTabs() {
    const merged=featureGuide.checked&&featureAi.checked;
    $('[data-rec-tab="guide"]').hidden=!featureGuide.checked;
    $('[data-rec-tab="slides"]').hidden=!featureAi.checked||merged;
    $('[data-guide-view="slides"]').hidden=!merged;
    $('.recording-guide-switch').classList.toggle('has-slides',merged);
    if(activeTab==='slides'&&merged){switchTab('guide');switchGuideView('slides');}
    else if(activeTab==='guide'&&!featureGuide.checked)switchTab(featureAi.checked?'slides':'evaluation');
    else if(activeTab==='slides'&&!featureAi.checked)switchTab('evaluation');
    else if(!merged&&$('[data-guide-view="slides"]').getAttribute('aria-selected')==='true')switchGuideView('summary');
  }
  featureGuide.addEventListener('change',updateFeatureTabs);
  featureAi.addEventListener('change',updateFeatureTabs);
  function persist() {
    try {localStorage.setItem(storageKey,JSON.stringify({answers,submitted}));return true;} catch {toast('浏览器暂不支持保存，评价仅在本次访问中保留');return false;}
  }
  function updateScore() {
    $('#recording-score').textContent=recordingScore(answers);
    $('#recording-completion').textContent=`已评 ${answers.filter(v=>v!==null).length}/${answers.length} 项`;
    $('.recording-submit-bar button').textContent=submitted?'更新评价':'提交';
  }
  function renderTranscript() {
    const query=$('input[type="search"]').value.trim();
    const rows=data.transcript.map((row,i)=>({...row,index:i})).filter(row=>`${row.speaker}${row.text}`.includes(query));
    $('.recording-transcript-scroll').innerHTML=rows.length?rows.map(row=>`<button class="recording-transcript-item ${row.index===transcriptIndex(current)?'active':''}" data-rec-time="${row.time}" data-transcript-index="${row.index}" ${row.index===transcriptIndex(current)?'aria-current="true"':''}><span><strong>${row.speaker}</strong><time>${time(row.time)}</time></span><p>${safe(row.text).split(safe(query)).join(query?`<mark>${safe(query)}</mark>`:'')}</p></button>`).join(''):'<p class="recording-empty">没有找到相关内容，请尝试其他关键词。</p>';
    $('.recording-transcript-count').textContent=`共 ${rows.length} 条转写`;
  }
  function renderGuideLesson() {
    const lesson=guideLessons[Number($('#recording-guide-lesson-select').value)]||guideLessons[0];
    $('#recording-guide-summary').innerHTML=guideSummary(lesson.slides);
    $('#recording-guide-map').innerHTML=guideMindmap(lesson.slides);
    updateGuideCurrent();
  }
  function updateGuideCurrent() {
    const events=root.querySelectorAll('[data-guide-time]');
    let active=null;
    events.forEach(item=>{if(Number(item.dataset.guideTime)<=current)active=item;item.classList.remove('is-current');});
    active?.classList.add('is-current');
  }
  function updateTime(follow=false) {
    current=Math.min(data.duration,Math.max(0,current));
    const seconds=Math.floor(current),ratio=current/data.duration;
    $('#recording-seek').value=seconds;
    $('#recording-seek').setAttribute('aria-valuetext',`${time(seconds)}，总时长 ${time(data.duration)}`);
    $('#recording-time').textContent=`${time(seconds)} / ${time(data.duration)}`;
    const tracks=$('.recording-progress-art').querySelectorAll('path');
    const x=1288*ratio;
    tracks[0].setAttribute('d',`M0 0H${x}V3.75875H0Z`);
    tracks[1].setAttribute('d',`M${x} 0H1288V3.75875H${x}Z`);
    $('.recording-attendance-playhead').style.left=`${ratio*100}%`;
    const active=transcriptIndex(current);
    $('.recording-caption').textContent=data.transcript[active].text;
    root.querySelectorAll('[data-transcript-index]').forEach(item=>{
      const selected=Number(item.dataset.transcriptIndex)===active;
      item.classList.toggle('active',selected);
      if(selected)item.setAttribute('aria-current','true');else item.removeAttribute('aria-current');
    });
    const activeSlide=Math.max(0,data.slides.findLastIndex(item=>item.time<=current));
    root.querySelectorAll('[data-slide-index]').forEach(item=>{
      const selected=Number(item.dataset.slideIndex)===activeSlide;
      item.classList.toggle('is-current',selected);
      if(selected)item.querySelector('button').setAttribute('aria-current','true');
      else item.querySelector('button').removeAttribute('aria-current');
    });
    updateGuideCurrent();
    if(follow&&activeTab==='transcript'&&$('.recording-follow input').checked) {
      const row=$('.recording-transcript-item.active'),scroll=$('.recording-transcript-scroll');
      if(row)scroll.scrollTop=row.offsetTop-12;
    }
  }
  function pause() {
    playing=false;
    const button=$('[data-rec-action="play"]');
    button.setAttribute('aria-label','播放');button.querySelector('img').hidden=false;button.querySelector('span').hidden=true;
  }
  function seek(seconds) {current=seconds;updateTime(true);if(current>=data.duration)pause();}
  function closeLessons() {$('#recording-lesson-menu').hidden=true;$('[data-rec-action="lessons"]').setAttribute('aria-expanded','false');}
  function closeSpeed() {$('#recording-speed-menu').hidden=true;$('[data-rec-action="speed"]').setAttribute('aria-expanded','false');}
  function setSidebarCollapsed(collapsed) {
    $('.recording-layout').classList.toggle('sidebar-collapsed',collapsed);
    const button=$('[data-rec-action="collapse"]');
    button.setAttribute('aria-expanded',String(!collapsed));
    button.setAttribute('aria-label',collapsed?'展开评价面板':'收起评价面板');
    button.title=collapsed?'展开面板':'收起面板';
  }
  function setCatalogOpen(open) {
    $('.recording-layout').classList.toggle('catalog-open',open);
    $('#recording-catalog-panel').hidden=!open;
    const handle=$('[data-rec-action="catalog"]');
    handle.setAttribute('aria-expanded',String(open));
    handle.setAttribute('aria-label',open?'收起课程目录':'展开课程目录');
    if(open && document.activeElement===handle)$('.recording-catalog-item')?.focus();
  }
  $('.recording-catalog').addEventListener('pointerenter',event=>{if(event.pointerType!=='touch')setCatalogOpen(true);});
  $('.recording-catalog').addEventListener('pointerleave',event=>{if(event.pointerType!=='touch')setCatalogOpen(false);});
  $('.recording-catalog').addEventListener('focusin',()=>{if(matchMedia('(hover: hover)').matches)setCatalogOpen(true);});
  $('.recording-catalog').addEventListener('focusout',event=>{if(!event.currentTarget.contains(event.relatedTarget))setCatalogOpen(false);});
  window.addEventListener('recording:collapse-for-ai',()=>setSidebarCollapsed(true));
  window.addEventListener('recording:seek',event=>{seek(Number(event.detail?.time)||0);switchTab('transcript');});
  function switchTab(tab) {
    if(!recordingTabs.some(item=>item.id===tab))return;
    if(tab==='slides'&&featureGuide.checked&&featureAi.checked){switchTab('guide');switchGuideView('slides');return;}
    if(!availableTabs().some(item=>item.id===tab))return;
    activeTab=tab;
    $('.recording-sidebar-head').dataset.currentLabel=recordingTabs.find(item=>item.id===tab).label;
    root.querySelectorAll('[data-rec-tab]').forEach(button=>{const active=button.dataset.recTab===tab;button.setAttribute('aria-selected',active);button.tabIndex=active?0:-1;});
    recordingTabs.forEach(({id})=>{$(`#recording-${id}`).hidden=id!==tab;});
    const activeButton=$(`[data-rec-tab="${tab}"]`), tablist=activeButton.parentElement;
    if(activeButton.offsetLeft<tablist.scrollLeft)tablist.scrollLeft=activeButton.offsetLeft;
    else if(activeButton.offsetLeft+activeButton.offsetWidth>tablist.scrollLeft+tablist.clientWidth)tablist.scrollLeft=activeButton.offsetLeft+activeButton.offsetWidth-tablist.clientWidth;
    if(tab==='transcript')updateTime(true);
  }
  function updateSignalNav() {
    const grid=$('.recording-signal-grid'),nav=$('.recording-signal-nav');
    if(!grid?.clientWidth)return;
    const overflow=grid.scrollWidth>grid.clientWidth+2;
    nav.hidden=!overflow;
    if(!overflow)return;
    nav.querySelector('[data-rec-scroll="-1"]').disabled=grid.scrollLeft<=2;
    nav.querySelector('[data-rec-scroll="1"]').disabled=grid.scrollLeft>=grid.scrollWidth-grid.clientWidth-2;
  }
  root.addEventListener('click',async event=>{
    const button=event.target.closest('button');if(!button)return;
    if(button.dataset.attendanceTime!==undefined){seek(Number(button.dataset.attendanceTime));return;}
    if(button.dataset.recScroll!==undefined){const grid=$('.recording-signal-grid'),card=grid?.querySelector('.recording-signal-stat');if(!card)return;const gap=parseFloat(getComputedStyle(grid).columnGap)||0,step=card.getBoundingClientRect().width+gap,visible=Math.max(1,Math.round((grid.clientWidth+gap)/step));grid.scrollBy({left:Number(button.dataset.recScroll)*visible*step,behavior:'smooth'});return;}
    if(button.dataset.recCatalogDate!==undefined){if(button.dataset.recCatalogDate===courseData.date)seek(0);else toast('该课次的课堂实录尚未接入');return;}
    if(button.dataset.recLesson!==undefined){const index=Number(button.dataset.recLesson),lesson=data.lessons[index];if(!lesson)return;seek(lesson.time);root.querySelectorAll('[data-rec-lesson]').forEach(option=>option.setAttribute('aria-current',String(Number(option.dataset.recLesson)===index)));closeLessons();$('[data-rec-action="lessons"]').focus();return;}
    if(button.dataset.recSpeed!==undefined){speed=Number(button.dataset.recSpeed);root.querySelectorAll('[data-rec-speed]').forEach(option=>option.setAttribute('aria-current',String(Number(option.dataset.recSpeed)===speed)));const trigger=$('[data-rec-action="speed"]');trigger.textContent=speed===1?'倍速':`${speed}×`;trigger.setAttribute('aria-label',`播放倍速，当前${speed===1?'正常速度':`${speed}倍速`}`);closeSpeed();trigger.focus();return;}
    if(button.dataset.recTab){if($('.recording-layout').classList.contains('sidebar-collapsed'))setSidebarCollapsed(false);switchTab(button.dataset.recTab);return;}
    if(button.dataset.guideView){switchGuideView(button.dataset.guideView);return;}
    if(button.dataset.recTime!==undefined){seek(Number(button.dataset.recTime));return;}
    switch(button.dataset.recAction) {
      case 'play': if(playing){pause();break;}if(current>=data.duration)current=0;playing=true;lastTick=performance.now();button.setAttribute('aria-label','暂停');button.querySelector('img').hidden=true;button.querySelector('span').hidden=false;break;
      case 'lessons':{const menu=$('#recording-lesson-menu'),open=menu.hidden;closeSpeed();menu.hidden=!open;button.setAttribute('aria-expanded',String(open));if(open)menu.querySelector('[aria-current="true"]')?.focus();break;}
      case 'speed':{const menu=$('#recording-speed-menu'),open=menu.hidden;closeLessons();menu.hidden=!open;button.setAttribute('aria-expanded',String(open));if(open)menu.querySelector('[aria-current="true"]')?.focus();break;}
      case 'captions':captions=!captions;$('.recording-caption').hidden=!captions;button.setAttribute('aria-pressed',captions);button.setAttribute('aria-label',captions?'关闭字幕':'开启字幕');break;
      case 'mute':muted=!muted;button.setAttribute('aria-pressed',muted);button.setAttribute('aria-label',muted?'取消静音':'静音');button.classList.toggle('is-muted',muted);break;
      case 'layout':{const single=$('.recording-feeds').classList.toggle('single');button.setAttribute('aria-pressed',single);button.setAttribute('aria-label',single?'切换为三路画面':'切换为教师单画面');break;}
      case 'fit':{const contain=$('.recording-feeds').classList.toggle('contain');button.setAttribute('aria-pressed',contain);button.setAttribute('aria-label',contain?'填充显示画面':'完整显示画面');break;}
      case 'fullscreen':try{if(document.fullscreenElement)await document.exitFullscreen();else await $('#recording-player').requestFullscreen();}catch{toast('当前浏览器不支持全屏，可使用浏览器全屏查看');}break;
      case 'collapse':setSidebarCollapsed(!$('.recording-layout').classList.contains('sidebar-collapsed'));break;
      case 'catalog':setCatalogOpen(!$('.recording-layout').classList.contains('catalog-open'));break;
      case 'guide-overview':{const expanded=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(expanded));button.textContent=expanded?'收起':'展开全部';$('#recording-guide-overview-text').classList.toggle('is-clamped',!expanded);break;}
      case 'invite':{const url=new URL(location.href);url.hash='recording';openDialog('邀请评价',`<p>复制《${safe(courseData.title)}》课程实录链接，邀请同事结合课堂实录完成评价。</p><label class="field">课程实录链接<input class="recording-share-input" readonly value="${safe(url.href)}" aria-label="课程实录链接"></label><div class="dialog-note">访问线上课程实录需输入访问密码。</div><div class="dialog-actions"><button class="secondary-button" data-action="close">关闭</button><button class="primary-button" id="recording-copy-link">复制链接</button></div>`,'课程实录 / 邀请评价');document.querySelector('#recording-copy-link').onclick=async()=>{try{await navigator.clipboard.writeText(url.href);toast('课程实录链接已复制');}catch{document.querySelector('.recording-share-input').select();toast('请手动复制已选中的链接');}};break;}
      case 'download':{const content=data.transcript.map(row=>`[${time(row.time)}] ${row.speaker}\n${row.text}`).join('\n\n');const url=URL.createObjectURL(new Blob([`${data.title} · 语音转写\n\n${content}`],{type:'text/plain;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download=`${data.title}-课程实录-语音转写.txt`;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('转写文本已下载');break;}
    }
  });
  document.addEventListener('click',event=>{if(!root.contains(event.target)||!event.target.closest('.recording-lesson-picker'))closeLessons();if(!root.contains(event.target)||!event.target.closest('.recording-speed'))closeSpeed();});
  root.addEventListener('keydown',event=>{if(event.key!=='Escape')return;if($('.recording-layout').classList.contains('catalog-open')){setCatalogOpen(false);$('[data-rec-action="catalog"]').focus();}if(!$('#recording-lesson-menu').hidden){closeLessons();$('[data-rec-action="lessons"]').focus();}if(!$('#recording-speed-menu').hidden){closeSpeed();$('[data-rec-action="speed"]').focus();}});
  $('#recording-seek').addEventListener('input',event=>seek(Number(event.target.value)));
  $('#recording-guide-lesson-select').addEventListener('change',renderGuideLesson);
  $('input[type="search"]').addEventListener('input',renderTranscript);
  $('.recording-sidebar-head [role="tablist"]').addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const tabs=availableTabs(),index=tabs.findIndex(item=>item.id===activeTab),next=event.key==='Home'?0:event.key==='End'?tabs.length-1:(index+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;switchTab(tabs[next].id);$(`[data-rec-tab="${activeTab}"]`).focus();});
  $('#recording-evaluation-form').addEventListener('change',event=>{if(event.target.type!=='radio')return;const index=Number(event.target.name.split('-')[1]);answers[index]=Number(event.target.value);submitted=false;const field=$(`[data-question="${index}"]`);field.classList.remove('invalid');field.querySelector('.recording-field-error').hidden=true;field.querySelectorAll('input').forEach(input=>input.removeAttribute('aria-invalid'));updateScore();persist();});
  $('#recording-evaluation-form').addEventListener('submit',event=>{event.preventDefault();const missing=answers.findIndex(value=>value===null);root.querySelectorAll('.recording-question').forEach((field,i)=>{const invalid=answers[i]===null;field.classList.toggle('invalid',invalid);field.querySelector('.recording-field-error').hidden=!invalid;field.querySelectorAll('input').forEach(input=>input.setAttribute('aria-invalid',invalid));});if(missing!==-1){$(`[name="rating-${missing}"]`).focus();toast('请完成全部必填评价后提交');return;}submitted=true;const stored=persist();updateScore();if(stored)toast(`评价已保存，总分 ${recordingScore(answers)} 分`);});
  $('.recording-signal-content').addEventListener('scroll',event=>{if(event.target.matches('.recording-signal-grid'))updateSignalNav();},true);
  window.addEventListener('resize',updateSignalNav);
  setInterval(()=>{if(!playing)return;if(root.hidden||document.hidden){pause();return;}const now=performance.now();current+=(now-lastTick)/1000*speed;lastTick=now;updateTime(true);if(current>=data.duration)pause();},250);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
  new MutationObserver(()=>{if(root.hidden)pause();else updateSignalNav();}).observe(root,{attributes:true,attributeFilter:['hidden']});
  updateFeatureTabs();renderTranscript();updateScore();updateTime();updateSignalNav();
}

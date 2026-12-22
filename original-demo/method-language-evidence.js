import {recordingData,recordingTime} from './recording-data.js';

const safe=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function highlightWord(text,word){
  const content=String(text);
  let html='',start=0,index=content.indexOf(word);
  while(index!==-1){
    html+=safe(content.slice(start,index))+`<mark class="method-language-hit">${safe(word)}</mark>`;
    start=index+word.length;
    index=content.indexOf(word,start);
  }
  return html+safe(content.slice(start));
}
const examples={
  '概率论与数理统计':[
    {time:1578,text:'接下来用概率论与数理统计中的影像筛查案例梳理临床问题、输入数据、模型标记和人工复核。模型标记仍需核查。'},
    {time:4725,text:'现在演示概率论与数理统计中的模拟病历摘要。请检查摘要是否只使用了给定材料，有没有遗漏或无依据补充。'},
    {time:6240,text:'请从临床需求、算法验证和信息安全三个视角评议这个概率论与数理统计辅助决策方案，形成共同的风险检查表。'}
  ],
  '电子病历':{time:480,text:'电子病历包含叙述和结构化信息，使用前需要确认授权范围与脱敏要求。'},
  '辅助决策':{time:135,text:'本节课要理解概率论与数理统计的发展与辅助决策的定位，并评议一个具体方案。'},
  '模型验证':{time:3090,text:'模型验证不能只看一个准确率，还要比较漏报、误报和不同人群中的表现。'},
  '证据来源':{time:300,text:'讨论病例时要保留证据来源，避免把技术演示当作真实患者的诊断。'},
  '数据使用边界':{time:6990,text:'请从患者授权、最小必要使用和访问范围三个方面检查你们的方案。'},
  '对吧':{time:1104,text:'模型输出还需要检查使用情境和人工责任，对吧？接下来我们看这个案例。'},
  '好':{time:2360,text:'好，我们再看影像案例中的标记，哪些信息还需要人工确认？'},
  '那么':{time:1578,text:'那么接下来，我们用影像筛查案例梳理临床问题、输入数据和人工复核。'},
  '嗯':{time:1980,text:'嗯，请在笔记上区分假阳性和假阴性，这两个指标回答的问题不同。'},
  '是不是':{time:3090,text:'只看一个准确率是不是就足够了？请用刚才的计算结果说明理由。'},
  '我们来看':{time:642,text:'我们来看 CDF与PDF 的规则示意，区分输入事实、知识库规则与推理结果。'},
  '大家注意':{time:1930,text:'大家注意，筛查任务中的漏报和误报影响不同，需要结合实际任务解释指标。'},
  '明白了吗':{time:5480,text:'有引用不自动代表结论可靠，还要检查原文是否支持回答，明白了吗？'}
};
function wordEvidence(word){
  const matches=recordingData.transcript.filter(row=>row.text.includes(word));
  const extra=examples[word];
  const supplements=(Array.isArray(extra)?extra:[extra]).filter(Boolean);
  return (matches.length?matches.concat(supplements.filter(row=>!matches.some(match=>match.time===row.time))):supplements).sort((a,b)=>a.time-b.time);
}
function renderWordPanel(group,groupIndex){
  return `<div class="method-language-evidence-panel" id="method-language-panel-${groupIndex}" role="tabpanel" aria-labelledby="method-language-tab-${groupIndex}" ${groupIndex?'hidden':''}>
    <div class="method-language-evidence-words" role="group" aria-label="${safe(group.name)}词项">${group.words.map((word,wordIndex)=>`<button type="button" data-language-word="${wordIndex}" aria-pressed="${wordIndex===0}"><span>${safe(word.text)}</span><strong>${word.count}<small>次</small></strong></button>`).join('')}</div>
    <div class="method-language-evidence-results">${group.words.map((word,wordIndex)=>`<div class="method-language-evidence-term" data-language-word-panel="${wordIndex}" ${wordIndex?'hidden':''}>${wordEvidence(word.text).map(example=>`<button type="button" class="content-evidence-quote" data-language-seek="${example.time}" aria-label="播放 ${recordingTime(example.time)} 的${safe(word.text)}课堂转写"><span class="goal-evidence-item-meta"><span class="goal-evidence-play" aria-hidden="true">▶</span><time>${recordingTime(example.time)}</time></span><span class="goal-evidence-quote">${highlightWord(example.text,word.text)}</span></button>`).join('')}</div>`).join('')}</div>
  </div>`;
}

export function initMethodLanguageEvidenceDrawer(language,chartMarkup){
  const groups=language.slice(2,5);
  const duration=recordingData.duration;
  document.body.insertAdjacentHTML('beforeend',`<button class="method-language-evidence-backdrop" type="button" aria-label="关闭语言表达详情" tabindex="-1" hidden></button>
    <aside class="goal-evidence-drawer method-language-evidence-drawer" role="dialog" aria-modal="true" aria-labelledby="method-language-evidence-title" aria-hidden="true" tabindex="-1" inert hidden>
      <header class="goal-evidence-header"><h2 id="method-language-evidence-title">语言表达</h2><button class="goal-evidence-close" type="button" aria-label="关闭语言表达详情">×</button></header>
      <div class="goal-evidence-media"><div class="goal-evidence-player"><video class="goal-evidence-video" playsinline preload="metadata" poster="assets/smart-health/teacher-classroom.png" aria-label="语言表达课堂视频"><source src="assets/smart-health/goal-evidence-demo.mp4" type="video/mp4"></video>
        <div class="goal-evidence-controls"><div class="goal-evidence-scrub"><span class="goal-evidence-progress" aria-hidden="true"></span><input type="range" min="0" max="${duration}" step="1" value="0" aria-label="语言表达视频播放进度"></div><div class="goal-evidence-control-row"><div class="goal-evidence-control-left"><button class="goal-evidence-toggle" type="button" aria-label="播放视频" title="播放 / 暂停"><img src="assets/figma/recording-img4.svg" alt="" width="24" height="24"><span class="goal-evidence-pause-icon" aria-hidden="true" hidden></span></button><output>00:00 / ${recordingTime(duration)}</output></div><div class="goal-evidence-control-right"><button class="goal-evidence-control-button" type="button" data-language-action="mute" aria-label="静音" aria-pressed="false" title="音量"><img src="assets/figma/recording-imgIc.svg" alt="" width="24" height="24"></button><button class="goal-evidence-control-button" type="button" data-language-action="fullscreen" aria-label="全屏播放" title="全屏"><img src="assets/figma/recording-imgIc3.svg" alt="" width="24" height="24"></button></div></div></div></div><div class="goal-evidence-timeline method-language-timeline" hidden><div class="goal-evidence-ticks">${[0,30,60,90,120,150].map(value=>`<span>${String(value).padStart(2,'0')}:00</span>`).join('')}</div></div></div>
      <div class="goal-evidence-tabs method-language-evidence-tabs" role="tablist" aria-label="词语类型">${groups.map((group,index)=>`<button type="button" role="tab" id="method-language-tab-${index}" data-language-tab="${index}" aria-controls="method-language-panel-${index}" aria-selected="${index===0}" tabindex="${index===0?0:-1}">${safe(group.name)}</button>`).join('')}</div>
      <div class="goal-evidence-content method-language-evidence-content">${groups.map(renderWordPanel).join('')}</div>
      <div class="goal-evidence-content method-language-chart-content" hidden><div class="method-language-chart-stack">${chartMarkup}</div><div class="method-language-chart-switch" role="tablist" aria-label="图表类型"><button type="button" role="tab" id="method-language-chart-tab-speed" data-language-chart-tab="speed" aria-controls="method-language-chart-speed" aria-selected="true" tabindex="0">语速</button><button type="button" role="tab" id="method-language-chart-tab-volume" data-language-chart-tab="volume" aria-controls="method-language-chart-volume" aria-selected="false" tabindex="-1">音量</button></div></div>
    </aside>`);

  const drawer=document.querySelector('.method-language-evidence-drawer');
  const backdrop=document.querySelector('.method-language-evidence-backdrop');
  const video=drawer.querySelector('video');
  const seek=drawer.querySelector('input[type="range"]');
  const progress=drawer.querySelector('.goal-evidence-progress');
  const toggle=drawer.querySelector('.goal-evidence-toggle');
  let logicalTime=0,lastFocus=null;

  function paint(){
    const ratio=logicalTime/duration*100;
    seek.value=String(Math.floor(logicalTime));
    seek.setAttribute('aria-valuetext',`${recordingTime(Math.floor(logicalTime))}，总时长 ${recordingTime(duration)}`);
    progress.style.width=`${ratio}%`;
    drawer.querySelector('output').textContent=`${recordingTime(Math.floor(logicalTime))} / ${recordingTime(duration)}`;
    toggle.setAttribute('aria-label',video.paused?'播放视频':'暂停视频');
    toggle.querySelector('img').hidden=!video.paused;
    toggle.querySelector('span').hidden=video.paused;
  }
  function jump(time,play=false){
    logicalTime=Math.max(0,Math.min(duration,Number(time)||0));
    if(Number.isFinite(video.duration)&&video.duration>0)video.currentTime=Math.min(video.duration-.01,logicalTime/duration*video.duration);
    paint();if(play)video.play().catch(()=>{});
  }
  function selectTab(index,focus=false,wordIndex=0){
    if(!groups[index])return;
    drawer.querySelectorAll('[data-language-tab]').forEach((tab,tabIndex)=>{const active=tabIndex===index;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;if(active&&focus)tab.focus();});
    drawer.querySelectorAll('.method-language-evidence-panel').forEach((panel,panelIndex)=>{panel.hidden=panelIndex!==index;});
    selectWord(index,wordIndex);
  }
  function selectWord(groupIndex,wordIndex,focus=false){
    const panel=drawer.querySelector(`#method-language-panel-${groupIndex}`);
    if(!panel||!groups[groupIndex].words[wordIndex])return;
    panel.querySelectorAll('[data-language-word]').forEach((button,index)=>{const active=index===wordIndex;button.setAttribute('aria-pressed',String(active));if(active&&focus)button.focus();});
    panel.querySelectorAll('[data-language-word-panel]').forEach((results,index)=>{results.hidden=index!==wordIndex;});
    drawer.querySelectorAll('.content-evidence-quote.is-active').forEach(card=>card.classList.remove('is-active'));
    drawer.querySelector('.method-language-evidence-content').scrollTop=0;
  }
  function selectChart(kind,focus=false){
    if(kind!=='speed'&&kind!=='volume')return;
    drawer.querySelectorAll('[data-language-chart-tab]').forEach(tab=>{
      const active=tab.dataset.languageChartTab===kind;
      tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;
      if(active&&focus)tab.focus();
    });
    drawer.querySelectorAll('[data-language-chart-kind]').forEach(chart=>{chart.hidden=chart.dataset.languageChartKind!==kind;});
  }
  function open(index=0,wordIndex=0){
    const charts=index==='charts';
    if(!charts&&!groups[index])return;
    document.querySelector('.ai-drawer-open .ai-drawer-close')?.click();
    document.querySelector('.outline-panel-open [data-outline-close]')?.click();
    lastFocus=document.activeElement;
    drawer.hidden=false;backdrop.hidden=false;drawer.inert=false;drawer.setAttribute('aria-hidden','false');document.body.classList.add('method-language-evidence-open');
    drawer.querySelector('#method-language-evidence-title').textContent=charts?'语速与音量':'语言表达';
    drawer.querySelector('.method-language-evidence-tabs').hidden=charts;
    drawer.querySelector('.method-language-evidence-content').hidden=charts;
    drawer.querySelector('.method-language-chart-content').hidden=!charts;
    drawer.querySelector('.method-language-timeline').hidden=!charts;
    video.pause();jump(0);
    if(charts){selectChart(wordIndex==='volume'?'volume':'speed');drawer.querySelector('.method-language-chart-content').scrollTop=0;}
    else selectTab(index,false,wordIndex);
    drawer.querySelector('.goal-evidence-close').focus();
  }
  function close(){
    video.pause();drawer.hidden=true;backdrop.hidden=true;drawer.inert=true;drawer.setAttribute('aria-hidden','true');document.body.classList.remove('method-language-evidence-open');
    if(lastFocus instanceof HTMLElement&&lastFocus.isConnected)lastFocus.focus();
  }
  drawer.addEventListener('click',event=>{
    const button=event.target.closest('button');if(!button)return;
    if(button.classList.contains('goal-evidence-close'))return close();
    if(button.classList.contains('goal-evidence-toggle'))return video.paused?video.play().catch(()=>{}):video.pause();
    if(button.dataset.languageChartTab){selectChart(button.dataset.languageChartTab);return;}
    if(button.dataset.languageTab!==undefined){selectTab(Number(button.dataset.languageTab));return;}
    if(button.dataset.languageWord!==undefined){selectWord(Number(button.closest('.method-language-evidence-panel').id.split('-').at(-1)),Number(button.dataset.languageWord));return;}
    if(button.dataset.languageSeek!==undefined){drawer.querySelectorAll('.content-evidence-quote').forEach(card=>card.classList.toggle('is-active',card===button));jump(button.dataset.languageSeek,true);return;}
    if(button.dataset.languageAction==='mute'){video.muted=!video.muted;button.setAttribute('aria-pressed',String(video.muted));button.setAttribute('aria-label',video.muted?'取消静音':'静音');return;}
    if(button.dataset.languageAction==='fullscreen'){if(document.fullscreenElement)document.exitFullscreen?.();else drawer.querySelector('.goal-evidence-player').requestFullscreen?.();}
  });
  drawer.addEventListener('keydown',event=>{
    const chartTab=event.target.closest('[data-language-chart-tab]');
    if(chartTab&&['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){
      event.preventDefault();selectChart(event.key==='Home'?'speed':event.key==='End'?'volume':chartTab.dataset.languageChartTab==='speed'?'volume':'speed',true);return;
    }
    const tab=event.target.closest('[data-language-tab]');
    if(tab&&['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){
      event.preventDefault();const current=Number(tab.dataset.languageTab);
      selectTab(event.key==='Home'?0:event.key==='End'?groups.length-1:event.key==='ArrowRight'?(current+1)%groups.length:(current+groups.length-1)%groups.length,true);return;
    }
    if(event.key==='Escape'){event.preventDefault();close();return;}
    if(event.key!=='Tab')return;
    const focusable=[...drawer.querySelectorAll('button:not([disabled]):not([hidden]),input:not([disabled])')].filter(element=>element.getClientRects().length);
    const first=focusable[0],last=focusable.at(-1);
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  });
  seek.addEventListener('input',()=>jump(seek.value));
  video.addEventListener('click',()=>video.paused?video.play().catch(()=>{}):video.pause());
  video.addEventListener('loadedmetadata',()=>jump(logicalTime));
  video.addEventListener('timeupdate',()=>{if(video.duration>0&&!video.paused){logicalTime=video.currentTime/video.duration*duration;paint();}});
  for(const type of ['play','pause','ended'])video.addEventListener(type,paint);
  backdrop.addEventListener('click',close);
  return open;
}

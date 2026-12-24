import {recordingData,recordingTime} from './recording-data.js?merged-20261224b';

// 每条证据均取自当前课程合并 ASR 原话（已逐条核验存在于 recording-data.js transcript）；
// text 为 ASR 原话，relation 说明该证据与教学目标结论的关系。
const goalEvidence=[
  [
    {time:5046,text:'自博弈经纳是均衡和逆向归纳求解，是完全一。',relation:'点明子博弈精炼纳什均衡与逆向归纳的求解关联，对应目标要求的求解方法。'},
    {time:5375,text:'在第二信息，选择混合策略二分之一。',relation:'以二分之一的具体概率演示混合策略纳什均衡的求解。'},
    {time:5499,text:'这个求纳税均衡混合策略纳税均衡，纳税就包含混合策。',relation:'明确期末考核的求解范围包含混合策略纳什均衡。'}
  ],
  [
    {time:1084,text:'我们再倒推一步，如果你是二号。',relation:'以倒推示范信息完全动态博弈的推理过程。'},
    {time:3732,text:'那我们通过逆向归纳，就是从最后一个举证人的角色节点出发。',relation:'点明逆向归纳从最后局中人角色节点出发的核心路径。'},
    {time:4532,text:'为什么阶段越多，逆向归纳越难以依赖？',relation:'延伸讨论逆向归纳的适用边界，巩固核心推理能力。'}
  ],
  [
    {time:6996,text:'就是我们前面给大家所讲的那个知识揭示里面的高阶推理的能力。',relation:'教师点明沙盘演练的训练目标即高阶推理能力。'},
    {time:7001,text:'就是你要预判对方的预。',relation:'"预判对方的预判"是目标核心内涵的课堂原话。'},
    {time:7012,text:'我们设计呢，就是借助大家都很熟悉的，这个三国演义当中空城记的故事，来给大家做的一个设计。',relation:'空城计情境是沙盘演练"预判对方预判"的载体。'}
  ],
  [
    {time:1533,text:'但如果说你是一号的话，你有远见卓识是吧？',relation:'以一号角色引入远见卓识的素养培养。'},
    {time:1607,text:'所以这样一来的话呢，这个我希望大家课下按照自己的兴趣是吧，多一点自主的空间来。',relation:'课下按兴趣留有自主空间，对应自主学习的目标。'},
    {time:1856,text:'学会通过沟通的方式，把你个人的远见卓识呢，要变成大家的。',relation:'学会通过沟通把个人远见卓识变成集体共识。'}
  ]
];
const partLabel=time=>{const lesson=[...recordingData.lessons].reverse().find(item=>time>=item.time);return lesson?.label??'';};
const escapeHTML=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const evidence=goalEvidence;
const allEvidence=evidence.flatMap((rows,goalIndex)=>rows.map((row,evidenceIndex)=>({...row,goalIndex,evidenceIndex})));

export function initGoalEvidenceDrawer({goals,goalGroups}) {
  const tabNames=goalGroups.map(group=>group.title);
  const groupIndices=goalGroups.map((group,index)=>group.goalIndices??[index]);
  document.body.insertAdjacentHTML('beforeend',`<button class="goal-evidence-backdrop" type="button" aria-label="关闭教学目标详情" tabindex="-1" hidden></button>
    <aside class="goal-evidence-drawer" id="goal-evidence-drawer" role="dialog" aria-modal="true" aria-labelledby="goal-evidence-title" aria-hidden="true" tabindex="-1" inert hidden>
      <header class="goal-evidence-header"><h2 id="goal-evidence-title">教学目标</h2><button class="goal-evidence-close" type="button" aria-label="关闭教学目标详情">×</button></header>
      <div class="goal-evidence-media">
        <div class="goal-evidence-player"><video class="goal-evidence-video" id="goal-evidence-video" playsinline preload="metadata" poster="assets/recording-no-signal.png" aria-label="教学目标课堂视频"></video>
          <div class="goal-evidence-feed-grid" hidden aria-hidden="true"><img src="assets/recording-no-signal.png" alt=""><img src="assets/recording-no-signal.png" alt=""><img src="assets/recording-no-signal.png" alt=""></div>
          <div class="goal-evidence-caption" hidden></div>
          <div class="goal-evidence-controls"><div class="goal-evidence-scrub"><span class="goal-evidence-progress" aria-hidden="true"></span><input id="goal-evidence-seek" type="range" min="0" max="${recordingData.duration}" step="1" value="0" aria-label="视频播放进度"></div><div class="goal-evidence-control-row"><div class="goal-evidence-control-left"><button class="goal-evidence-toggle" type="button" aria-label="播放视频" title="播放 / 暂停"><img src="assets/figma/recording-img4.svg" alt="" width="24" height="24"><span class="goal-evidence-pause-icon" aria-hidden="true" hidden></span></button><output id="goal-evidence-current-time">00:00 / ${recordingTime(recordingData.duration)}</output></div><div class="goal-evidence-control-right"><div class="goal-evidence-speed"><button type="button" data-video-action="speed" aria-label="播放倍速" aria-haspopup="menu" aria-expanded="false">倍速</button><div class="goal-evidence-speed-menu" role="menu" aria-label="播放倍速" hidden>${[['0.5','0.5×'],['1','1×'],['1.25','1.25×'],['1.5','1.5×'],['2','2×']].map(([value,label])=>`<button type="button" role="menuitemradio" data-rate="${value}" aria-checked="${value==='1'}">${label}</button>`).join('')}</div></div><button type="button" class="goal-evidence-caption-toggle" data-video-action="captions" aria-label="开启字幕" aria-pressed="false" title="字幕">字幕</button><button type="button" class="goal-evidence-control-button" data-video-action="mute" aria-label="静音" aria-pressed="false" title="音量"><img src="assets/figma/recording-imgIc.svg" alt="" width="24" height="24"></button><button type="button" class="goal-evidence-control-button" data-video-action="layout" aria-label="切换为三路画面" aria-pressed="false" title="画面布局"><img src="assets/figma/recording-imgIc1.svg" alt="" width="24" height="24"></button><button type="button" class="goal-evidence-control-button" data-video-action="fullscreen" aria-label="全屏播放" title="全屏"><img src="assets/figma/recording-imgIc3.svg" alt="" width="24" height="24"></button></div></div></div>
        </div>
        <div class="goal-evidence-timeline"><div class="goal-evidence-ticks">${Array.from({length:7},(_,i)=>{const t=recordingData.duration*i/6;return `<span>${recordingTime(t)}</span>`}).join('')}</div><div class="goal-evidence-track" id="goal-evidence-track"><span class="goal-evidence-playhead" aria-hidden="true"></span><div class="goal-evidence-markers" aria-label="教学目标证据时间点">${allEvidence.map(row=>`<button type="button" class="goal-evidence-marker" data-evidence-time="${row.time}" style="left:${(row.time/recordingData.duration*100).toFixed(2)}%" aria-label="定位到 ${recordingTime(row.time)}，目标 ${row.goalIndex+1} 的第 ${row.evidenceIndex+1} 条课堂证据" title="${recordingTime(row.time)}"></button>`).join('')}</div></div></div>
      </div>
      <div class="goal-evidence-tabs" role="tablist" aria-label="教学目标分类">${tabNames.map((name,index)=>`<button type="button" role="tab" id="goal-evidence-tab-${index}" data-goal-tab="${index}" aria-controls="goal-evidence-section-${index}" aria-selected="${index===0}" tabindex="${index===0?0:-1}">${escapeHTML(name)}</button>`).join('')}</div>
      <div class="goal-evidence-content" id="goal-evidence-content">${goalGroups.map((group,groupIndex)=>`<section class="goal-evidence-section" id="goal-evidence-section-${groupIndex}" role="tabpanel" aria-labelledby="goal-evidence-tab-${groupIndex}" ${groupIndex?'hidden':''}>${groupIndices[groupIndex].map(goalIndex=>`<div class="goal-evidence-goal"><h3 id="goal-evidence-heading-${groupIndex}-${goalIndex}">${escapeHTML(goals[goalIndex])}</h3><div class="goal-evidence-list">${evidence[goalIndex].map((row,evidenceIndex)=>`<button type="button" class="goal-evidence-item" data-evidence-time="${row.time}" data-goal="${groupIndex}" data-goal-index="${goalIndex}" data-evidence="${evidenceIndex}" aria-label="播放 ${recordingTime(row.time)} 的课堂证据"><span class="goal-evidence-item-meta"><span class="goal-evidence-play" aria-hidden="true">▶</span><time>${recordingTime(row.time)}</time><span class="goal-evidence-part">${partLabel(row.time)}</span></span><span class="goal-evidence-quote">${escapeHTML(row.text)}</span>${row.relation?`<span class="goal-evidence-relation">${escapeHTML(row.relation)}</span>`:''}</button>`).join('')}</div></div>`).join('')}</section>`).join('')}</div>
    </aside>`);

  const drawer=document.getElementById('goal-evidence-drawer');
  const backdrop=document.querySelector('.goal-evidence-backdrop');
  const video=drawer.querySelector('video');
  const toggle=drawer.querySelector('.goal-evidence-toggle');
  const seek=drawer.querySelector('#goal-evidence-seek');
  const progress=drawer.querySelector('.goal-evidence-progress');
  const playhead=drawer.querySelector('.goal-evidence-playhead');
  const currentTime=drawer.querySelector('#goal-evidence-current-time');
  const content=drawer.querySelector('.goal-evidence-content');
  const caption=drawer.querySelector('.goal-evidence-caption');
  const feedGrid=drawer.querySelector('.goal-evidence-feed-grid');
  const speedMenu=drawer.querySelector('.goal-evidence-speed-menu');
  const speedTrigger=drawer.querySelector('[data-video-action="speed"]');
  let lastFocus=null;

  function setGoalTab(index,seekFirst=true,focus=false){
    if(!goalGroups[index])return;
    drawer.querySelectorAll('[data-goal-tab]').forEach((tab,tabIndex)=>{
      const active=tabIndex===index;
      tab.setAttribute('aria-selected',String(active));
      tab.tabIndex=active?0:-1;
      drawer.querySelector(`#goal-evidence-section-${tabIndex}`).hidden=!active;
      if(active&&focus)tab.focus();
    });
    content.scrollTop=0;
    if(seekFirst){const firstGoal=groupIndices[index][0];if(evidence[firstGoal]?.[0])jumpTo(evidence[firstGoal][0].time);}
  }

  function updatePlayer() {
    const time=Math.min(recordingData.duration,Math.max(0,video.currentTime||0));
    seek.value=String(Math.floor(time));
    seek.setAttribute('aria-valuetext',`${recordingTime(time)}，总时长 ${recordingTime(recordingData.duration)}`);
    progress.style.width=`${time/recordingData.duration*100}%`;
    playhead.style.left=`${time/recordingData.duration*100}%`;
    currentTime.textContent=`${recordingTime(time)} / ${recordingTime(recordingData.duration)}`;
    toggle.setAttribute('aria-label',video.paused?'播放视频':'暂停视频');
    toggle.querySelector('img').hidden=!video.paused;
    toggle.querySelector('span').hidden=video.paused;
    caption.textContent=recordingData.transcript.findLast(row=>row.time<=time)?.text||'';
    const active=allEvidence.findLast(row=>row.time<=time);
    drawer.querySelectorAll('.goal-evidence-item').forEach(item=>{
      const selected=Boolean(active&&Number(item.dataset.evidenceTime)===active.time);
      item.classList.toggle('is-active',selected);
      if(selected)item.setAttribute('aria-current','true');else item.removeAttribute('aria-current');
    });
    drawer.querySelectorAll('.goal-evidence-marker').forEach(marker=>marker.classList.toggle('is-active',Boolean(active&&Number(marker.dataset.evidenceTime)===active.time)));
  }
  function jumpTo(time,play=false) {
    const target=Math.min(recordingData.duration,Math.max(0,Number(time)||0));
    if(video.readyState===0){if(!video.querySelector('source')){seek.value=String(target);updatePlayer();return;}video.addEventListener('loadedmetadata',()=>{video.currentTime=target;updatePlayer();if(play)video.play().catch(()=>{});},{once:true});}
    else {video.currentTime=target;updatePlayer();if(play)video.play().catch(()=>{});}
  }
  function open(index=0) {
    if(!Number.isInteger(index)||index<0||index>=goalGroups.length)return;
    if(document.body.classList.contains('ai-drawer-open'))document.querySelector('.ai-drawer-close')?.click();
    lastFocus=document.activeElement;
    drawer.hidden=false;backdrop.hidden=false;drawer.removeAttribute('inert');drawer.setAttribute('aria-hidden','false');
    document.body.classList.add('goal-evidence-open');
    setGoalTab(index);
    requestAnimationFrame(()=>drawer.querySelector('.goal-evidence-close').focus());
  }
  function close(restoreFocus=true) {
    video.pause();document.body.classList.remove('goal-evidence-open');
    drawer.setAttribute('aria-hidden','true');drawer.setAttribute('inert','');drawer.hidden=true;backdrop.hidden=true;
    if(restoreFocus&&lastFocus instanceof HTMLElement&&lastFocus.isConnected)lastFocus.focus();
  }
  drawer.addEventListener('click',event=>{
    const button=event.target.closest('button');if(!button)return;
    if(!button.closest('.goal-evidence-speed')){speedMenu.hidden=true;speedTrigger.setAttribute('aria-expanded','false');}
    if(button.classList.contains('goal-evidence-close')){close();return;}
    if(button.dataset.goalTab!==undefined){setGoalTab(Number(button.dataset.goalTab),true);return;}
    if(button.classList.contains('goal-evidence-toggle')){if(video.paused)video.play().catch(()=>{});else video.pause();return;}
    if(button.dataset.videoAction==='speed'){speedMenu.hidden=!speedMenu.hidden;button.setAttribute('aria-expanded',String(!speedMenu.hidden));return;}
    if(button.dataset.rate!==undefined){video.playbackRate=Number(button.dataset.rate);speedTrigger.textContent=button.dataset.rate==='1'?'倍速':button.textContent;speedMenu.querySelectorAll('[data-rate]').forEach(option=>option.setAttribute('aria-checked',String(option===button)));speedMenu.hidden=true;speedTrigger.setAttribute('aria-expanded','false');speedTrigger.focus();return;}
    if(button.dataset.videoAction==='captions'){
      const enabled=button.getAttribute('aria-pressed')!=='true';
      button.setAttribute('aria-pressed',String(enabled));button.setAttribute('aria-label',enabled?'关闭字幕':'开启字幕');
      caption.hidden=!enabled;updatePlayer();return;
    }
    if(button.dataset.videoAction==='mute'){
      video.muted=!video.muted;button.setAttribute('aria-pressed',String(video.muted));button.setAttribute('aria-label',video.muted?'取消静音':'静音');return;
    }
    if(button.dataset.videoAction==='layout'){
      feedGrid.hidden=!feedGrid.hidden;button.setAttribute('aria-pressed',String(!feedGrid.hidden));button.setAttribute('aria-label',feedGrid.hidden?'切换为三路画面':'切换为教师画面');return;
    }
    if(button.dataset.videoAction==='fullscreen'){
      const player=drawer.querySelector('.goal-evidence-player');
      if(document.fullscreenElement)document.exitFullscreen?.()?.catch(()=>{});
      else player.requestFullscreen?.()?.catch(()=>{});
      return;
    }
    if(button.dataset.evidenceTime!==undefined){
      const goalIndex=button.dataset.goalIndex!==undefined?Number(button.dataset.goalIndex):allEvidence.find(row=>row.time===Number(button.dataset.evidenceTime))?.goalIndex;
      if(goalIndex!==undefined){
        const groupIndex=groupIndices.findIndex(list=>list.includes(goalIndex));
        if(groupIndex>=0&&drawer.querySelector(`[data-goal-tab="${groupIndex}"]`).getAttribute('aria-selected')!=='true')setGoalTab(groupIndex,false);
      }
      jumpTo(button.dataset.evidenceTime,true);
    }
  });
  seek.addEventListener('input',()=>jumpTo(seek.value));
  for(const type of ['loadedmetadata','timeupdate','play','pause','seeked','ended'])video.addEventListener(type,updatePlayer);
  video.addEventListener('click',()=>{if(video.paused)video.play().catch(()=>{});else video.pause();});
  backdrop.addEventListener('click',()=>close());
  drawer.addEventListener('keydown',event=>{
    if(event.target.matches('[data-goal-tab]')&&['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){
      event.preventDefault();
      const current=Number(event.target.dataset.goalTab);
      const next=event.key==='Home'?0:event.key==='End'?goalGroups.length-1:(current+(event.key==='ArrowRight'?1:-1)+goalGroups.length)%goalGroups.length;
      setGoalTab(next,true,true);return;
    }
    if(event.key==='Escape'&&!speedMenu.hidden){event.preventDefault();speedMenu.hidden=true;speedTrigger.setAttribute('aria-expanded','false');speedTrigger.focus();return;}
    if(event.key==='Escape'){event.preventDefault();close();return;}
    if(event.key==='Tab'){
      const focusable=[...drawer.querySelectorAll('button:not([disabled]):not([tabindex="-1"]),input:not([disabled])')];
      const first=focusable[0],last=focusable[focusable.length-1];
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
    }
  });
  return open;
}

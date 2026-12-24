import {recordingData,recordingTime} from './recording-data.js?lecture12-rebuild=3';
import {evidencePartTag,evidenceQuoteText} from './evidence-part.js';

const escapeHTML=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const tickLabels=Array.from({length:7},(_,index)=>`<span>${recordingTime(Math.round(recordingData.duration*index/6))}</span>`).join('');

export function initGoalEvidenceDrawer({goals,goalGroups,goalEvidence}) {
  const tabNames=goalGroups.map(group=>group.title);
  const groupOfGoal=goals.map(goal=>{
    const index=goalGroups.findIndex(group=>group.items.some(item=>item.text===goal));
    return index<0?0:index;
  });
  const evidence=(goalEvidence||[]).map(times=>times.map(time=>{
    const row=recordingData.transcript.find(item=>item.time===time);
    if(!row)return {time,speaker:'教师',text:'该时间点的课程证据待核查'};
    return row;
  }));
  const allEvidence=evidence.flatMap((rows,goalIndex)=>rows.map((row,evidenceIndex)=>({...row,goalIndex,evidenceIndex})));
  document.body.insertAdjacentHTML('beforeend',`<button class="goal-evidence-backdrop" type="button" aria-label="关闭教学目标详情" tabindex="-1" hidden></button>
    <aside class="goal-evidence-drawer" id="goal-evidence-drawer" role="dialog" aria-modal="true" aria-labelledby="goal-evidence-title" aria-hidden="true" tabindex="-1" inert hidden>
      <header class="goal-evidence-header"><h2 id="goal-evidence-title">教学目标</h2><button class="goal-evidence-close" type="button" aria-label="关闭教学目标详情">×</button></header>
      <div class="goal-evidence-media">
        <div class="goal-evidence-player"><video class="goal-evidence-video" id="goal-evidence-video" playsinline preload="metadata" poster="assets/recording-no-signal.png" aria-label="教学目标课堂视频"></video>
          <div class="goal-evidence-feed-grid" hidden aria-hidden="true"><img src="assets/recording-no-signal.png" alt=""><img src="assets/recording-no-signal.png" alt=""><img src="assets/recording-no-signal.png" alt=""></div>
          <div class="goal-evidence-caption" hidden></div>
          <div class="goal-evidence-controls"><div class="goal-evidence-scrub"><span class="goal-evidence-progress" aria-hidden="true"></span><input id="goal-evidence-seek" type="range" min="0" max="${recordingData.duration}" step="1" value="0" aria-label="视频播放进度"></div><div class="goal-evidence-control-row"><div class="goal-evidence-control-left"><button class="goal-evidence-toggle" type="button" aria-label="播放视频" title="播放 / 暂停"><img src="assets/figma/recording-img4.svg" alt="" width="24" height="24"><span class="goal-evidence-pause-icon" aria-hidden="true" hidden></span></button><output id="goal-evidence-current-time">00:00 / ${recordingTime(recordingData.duration)}</output></div><div class="goal-evidence-control-right"><div class="goal-evidence-speed"><button type="button" data-video-action="speed" aria-label="播放倍速" aria-haspopup="menu" aria-expanded="false">倍速</button><div class="goal-evidence-speed-menu" role="menu" aria-label="播放倍速" hidden>${[['0.5','0.5×'],['1','1×'],['1.25','1.25×'],['1.5','1.5×'],['2','2×']].map(([value,label])=>`<button type="button" role="menuitemradio" data-rate="${value}" aria-checked="${value==='1'}">${label}</button>`).join('')}</div></div><button type="button" class="goal-evidence-caption-toggle" data-video-action="captions" aria-label="开启字幕" aria-pressed="false" title="字幕">字幕</button><button type="button" class="goal-evidence-control-button" data-video-action="mute" aria-label="静音" aria-pressed="false" title="音量"><img src="assets/figma/recording-imgIc.svg" alt="" width="24" height="24"></button><button type="button" class="goal-evidence-control-button" data-video-action="layout" aria-label="切换为三路画面" aria-pressed="false" title="画面布局"><img src="assets/figma/recording-imgIc1.svg" alt="" width="24" height="24"></button><button type="button" class="goal-evidence-control-button" data-video-action="fullscreen" aria-label="全屏播放" title="全屏"><img src="assets/figma/recording-imgIc3.svg" alt="" width="24" height="24"></button></div></div></div>
        </div>
        <div class="goal-evidence-timeline"><div class="goal-evidence-ticks">${tickLabels}</div><div class="goal-evidence-track" id="goal-evidence-track"><span class="goal-evidence-playhead" aria-hidden="true"></span><div class="goal-evidence-markers" aria-label="教学目标证据时间点">${allEvidence.map(row=>`<button type="button" class="goal-evidence-marker" data-evidence-time="${row.time}" style="left:${(row.time/recordingData.duration*100).toFixed(2)}%" aria-label="定位到 ${recordingTime(row.time)}，目标 ${row.goalIndex+1} 的第 ${row.evidenceIndex+1} 条课堂证据" title="${recordingTime(row.time)}"></button>`).join('')}</div></div></div>
      </div>
      <div class="goal-evidence-tabs" role="tablist" aria-label="教学目标分类">${tabNames.map((name,index)=>`<button type="button" role="tab" id="goal-evidence-tab-${index}" data-goal-tab="${index}" aria-controls="goal-evidence-section-${index}" aria-selected="${index===0}" tabindex="${index===0?0:-1}">${escapeHTML(name)}</button>`).join('')}</div>
      <div class="goal-evidence-content" id="goal-evidence-content">${goals.map((goal,goalIndex)=>`<section class="goal-evidence-section" id="goal-evidence-section-${goalIndex}" role="tabpanel" aria-labelledby="goal-evidence-tab-${goalIndex}" ${goalIndex?'hidden':''}><h3 id="goal-evidence-heading-${goalIndex}">${escapeHTML(goal)}</h3><div class="goal-evidence-list">${evidence[goalIndex].map((row,evidenceIndex)=>`<button type="button" class="goal-evidence-item" data-evidence-time="${row.time}" data-goal="${goalIndex}" data-evidence="${evidenceIndex}" aria-label="播放 ${recordingTime(row.time)} 的课堂证据"><span class="goal-evidence-item-meta"><span class="goal-evidence-play" aria-hidden="true">▶</span><time>${recordingTime(row.time)}</time>${evidencePartTag(row.time)}</span><span class="goal-evidence-quote">${escapeHTML(evidenceQuoteText(row))}</span></button>`).join('')}</div></section>`).join('')}</div>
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

  function setGoalTab(index,seekFirst=true,focus=false,goalIndex=null){
    if(!tabNames[index])return;
    drawer.querySelectorAll('[data-goal-tab]').forEach((tab,tabIndex)=>{
      const active=tabIndex===index;
      tab.setAttribute('aria-selected',String(active));
      tab.tabIndex=active?0:-1;
      if(active&&focus)tab.focus();
    });
    drawer.querySelectorAll('.goal-evidence-section').forEach((section,sectionGoal)=>{
      section.hidden=goalIndex!==null?sectionGoal!==goalIndex:groupOfGoal[sectionGoal]!==index;
    });
    content.scrollTop=0;
    if(goalIndex!==null)drawer.querySelector(`#goal-evidence-section-${goalIndex}`)?.scrollIntoView({block:'start'});
    if(seekFirst){
      const first=goalIndex!==null?goalIndex:goals.findIndex((_,g)=>groupOfGoal[g]===index);
      if(first>=0&&evidence[first]?.length)jumpTo(evidence[first][0].time);
    }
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
    if(!Number.isInteger(index)||index<0||index>=goals.length)return;
    if(document.body.classList.contains('ai-drawer-open'))document.querySelector('.ai-drawer-close')?.click();
    lastFocus=document.activeElement;
    drawer.hidden=false;backdrop.hidden=false;drawer.removeAttribute('inert');drawer.setAttribute('aria-hidden','false');
    document.body.classList.add('goal-evidence-open');
    setGoalTab(groupOfGoal[index],true,false,index);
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
      const goalIndex=button.dataset.goal!==undefined?Number(button.dataset.goal):allEvidence.find(row=>row.time===Number(button.dataset.evidenceTime))?.goalIndex;
      if(goalIndex!==undefined){
        const currentTab=[...drawer.querySelectorAll('[data-goal-tab]')].findIndex(tab=>tab.getAttribute('aria-selected')==='true');
        if(currentTab!==groupOfGoal[goalIndex])setGoalTab(groupOfGoal[goalIndex],false,false,goalIndex);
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
      const next=event.key==='Home'?0:event.key==='End'?goals.length-1:(current+(event.key==='ArrowRight'?1:-1)+goals.length)%goals.length;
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

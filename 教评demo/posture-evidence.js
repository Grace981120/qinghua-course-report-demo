import {formatTime,formatDuration} from './attitude-data.js';
import {recordingData} from './recording-data.js';

const rates=[['0.5','0.5×'],['1','1×'],['1.25','1.25×'],['1.5','1.5×'],['2','2×']];

export function initPostureEvidenceDrawer({posture,duration}) {
  document.body.insertAdjacentHTML('beforeend',`<button class="posture-evidence-backdrop" type="button" aria-label="关闭教学姿态详情" tabindex="-1" hidden></button>
    <aside class="goal-evidence-drawer posture-evidence-drawer" id="posture-evidence-drawer" role="dialog" aria-modal="true" aria-labelledby="posture-evidence-title" aria-hidden="true" tabindex="-1" inert hidden>
      <header class="goal-evidence-header"><h2 id="posture-evidence-title">教学姿态</h2><button class="goal-evidence-close" type="button" aria-label="关闭教学姿态详情">×</button></header>
      <div class="goal-evidence-media"><div class="goal-evidence-player"><video class="goal-evidence-video" playsinline preload="metadata" poster="assets/smart-health/teacher-classroom.png" aria-label="教学姿态课堂视频"><source src="assets/smart-health/goal-evidence-demo.mp4" type="video/mp4"></video>
        <div class="goal-evidence-feed-grid" hidden aria-hidden="true"><img src="assets/smart-health/teacher-classroom.png" alt=""><img src="assets/figma/recording-imgRectangle3467773.png" alt=""><img src="assets/smart-health/course-slide.svg" alt=""></div><div class="goal-evidence-caption" hidden></div>
        <div class="goal-evidence-controls"><div class="goal-evidence-scrub"><span class="goal-evidence-progress" aria-hidden="true"></span><input class="posture-evidence-video-seek" type="range" min="0" max="${duration}" step="1" value="0" aria-label="教学姿态视频播放进度"></div><div class="goal-evidence-control-row"><div class="goal-evidence-control-left"><button type="button" class="goal-evidence-toggle" aria-label="播放视频" title="播放 / 暂停"><img src="assets/figma/recording-img4.svg" alt="" width="24" height="24"><span class="goal-evidence-pause-icon" aria-hidden="true" hidden></span></button><output>00:00 / ${formatTime(duration)}</output></div><div class="goal-evidence-control-right"><div class="goal-evidence-speed"><button type="button" data-video-action="speed" aria-label="播放倍速" aria-haspopup="menu" aria-expanded="false">倍速</button><div class="goal-evidence-speed-menu" role="menu" aria-label="播放倍速" hidden>${rates.map(([value,label])=>`<button type="button" role="menuitemradio" data-rate="${value}" aria-checked="${value==='1'}">${label}</button>`).join('')}</div></div><button type="button" class="goal-evidence-caption-toggle" data-video-action="captions" aria-label="开启字幕" aria-pressed="false" title="字幕">字幕</button><button type="button" class="goal-evidence-control-button" data-video-action="mute" aria-label="静音" aria-pressed="false" title="音量"><img src="assets/figma/recording-imgIc.svg" alt="" width="24" height="24"></button><button type="button" class="goal-evidence-control-button" data-video-action="layout" aria-label="切换为三路画面" aria-pressed="false" title="画面布局"><img src="assets/figma/recording-imgIc1.svg" alt="" width="24" height="24"></button><button type="button" class="goal-evidence-control-button" data-video-action="fullscreen" aria-label="全屏播放" title="全屏"><img src="assets/figma/recording-imgIc3.svg" alt="" width="24" height="24"></button></div></div></div>
      </div></div>
      <div class="posture-evidence-content"><h3>姿态时序图</h3><div class="posture-evidence-rows">${posture.map((item,i)=>`<div class="posture-evidence-row"><span class="posture-evidence-label">${item.name}</span><div class="posture-evidence-track"><span class="posture-evidence-playhead" aria-hidden="true"></span>${item.segments.map(([start,end],j)=>`<button type="button" class="posture-evidence-segment" data-posture="${i}" data-segment="${j}" style="left:${start/duration*100}%;width:${(end-start)/duration*100}%;background:${item.color}" aria-label="播放${item.name} ${formatTime(start)}至${formatTime(end)}片段" title="${item.name} · ${formatTime(start)}–${formatTime(end)}"></button>`).join('')}</div><span class="posture-evidence-duration">${formatDuration(item.seconds)}</span></div>`).join('')}</div><div class="posture-evidence-axis">${[0,30,60,90,120,150].map(t=>`<span>${formatTime(t*60)}</span>`).join('')}</div></div>
    </aside>`);

  const drawer=document.querySelector('#posture-evidence-drawer');
  const backdrop=document.querySelector('.posture-evidence-backdrop');
  const video=drawer.querySelector('video');
  const seek=drawer.querySelector('.posture-evidence-video-seek');
  const toggle=drawer.querySelector('.goal-evidence-toggle');
  const progress=drawer.querySelector('.goal-evidence-progress');
  const caption=drawer.querySelector('.goal-evidence-caption');
  const grid=drawer.querySelector('.goal-evidence-feed-grid');
  const speedMenu=drawer.querySelector('.goal-evidence-speed-menu');
  const speedTrigger=drawer.querySelector('[data-video-action="speed"]');
  let lastFocus=null;

  function update() {
    if(video.currentTime>duration){video.pause();video.currentTime=duration;}
    const time=Math.max(0,Math.min(duration,video.currentTime||0));
    seek.value=String(Math.floor(time));seek.setAttribute('aria-valuetext',`${formatTime(time)}，总时长 ${formatTime(duration)}`);
    progress.style.width=`${time/duration*100}%`;
    drawer.querySelector('output').textContent=`${formatTime(time)} / ${formatTime(duration)}`;
    toggle.setAttribute('aria-label',video.paused?'播放视频':'暂停视频');toggle.querySelector('img').hidden=!video.paused;toggle.querySelector('span').hidden=video.paused;
    caption.textContent=recordingData.transcript.findLast(row=>row.time<=time)?.text||'';
    drawer.querySelectorAll('.posture-evidence-playhead').forEach(line=>line.style.left=`${time/duration*100}%`);
    drawer.querySelectorAll('.posture-evidence-segment').forEach(button=>{
      const [start,end]=posture[Number(button.dataset.posture)].segments[Number(button.dataset.segment)];
      button.classList.toggle('is-current',time>=start&&time<end);
    });
  }
  function jumpTo(value,play=false) {
    const target=Math.max(0,Math.min(duration,Number(value)||0));
    if(video.readyState===0)video.addEventListener('loadedmetadata',()=>{video.currentTime=target;update();if(play)video.play().catch(()=>{});},{once:true});
    else {video.currentTime=target;update();if(play)video.play().catch(()=>{});}
  }
  function open(typeIndex=0,segmentIndex=0,atTime) {
    const segment=posture[typeIndex]?.segments[segmentIndex];
    if(!segment)return;
    if(document.body.classList.contains('ai-drawer-open'))document.querySelector('.ai-drawer-close')?.click();
    lastFocus=document.activeElement;
    drawer.hidden=false;backdrop.hidden=false;drawer.removeAttribute('inert');drawer.setAttribute('aria-hidden','false');document.body.classList.add('posture-evidence-open');
    jumpTo(atTime===undefined?segment[0]:atTime);drawer.querySelector('.goal-evidence-close').focus();
  }
  function close() {
    video.pause();drawer.hidden=true;backdrop.hidden=true;drawer.setAttribute('inert','');drawer.setAttribute('aria-hidden','true');document.body.classList.remove('posture-evidence-open');
    if(lastFocus instanceof HTMLElement&&lastFocus.isConnected)lastFocus.focus();
  }
  drawer.addEventListener('click',event=>{
    const button=event.target.closest('button');if(!button)return;
    if(!button.closest('.goal-evidence-speed')){speedMenu.hidden=true;speedTrigger.setAttribute('aria-expanded','false');}
    if(button.classList.contains('goal-evidence-close')){close();return;}
    if(button.classList.contains('goal-evidence-toggle')){if(video.paused)video.play().catch(()=>{});else video.pause();return;}
    if(button.dataset.videoAction==='speed'){speedMenu.hidden=!speedMenu.hidden;button.setAttribute('aria-expanded',String(!speedMenu.hidden));return;}
    if(button.dataset.rate!==undefined){video.playbackRate=Number(button.dataset.rate);speedTrigger.textContent=button.dataset.rate==='1'?'倍速':button.textContent;speedMenu.querySelectorAll('[data-rate]').forEach(option=>option.setAttribute('aria-checked',String(option===button)));speedMenu.hidden=true;speedTrigger.setAttribute('aria-expanded','false');speedTrigger.focus();return;}
    if(button.dataset.videoAction==='captions'){const enabled=button.getAttribute('aria-pressed')!=='true';button.setAttribute('aria-pressed',String(enabled));button.setAttribute('aria-label',enabled?'关闭字幕':'开启字幕');caption.hidden=!enabled;update();return;}
    if(button.dataset.videoAction==='mute'){video.muted=!video.muted;button.setAttribute('aria-pressed',String(video.muted));button.setAttribute('aria-label',video.muted?'取消静音':'静音');return;}
    if(button.dataset.videoAction==='layout'){grid.hidden=!grid.hidden;button.setAttribute('aria-pressed',String(!grid.hidden));button.setAttribute('aria-label',grid.hidden?'切换为三路画面':'切换为教师画面');return;}
    if(button.dataset.videoAction==='fullscreen'){const player=drawer.querySelector('.goal-evidence-player');if(document.fullscreenElement)document.exitFullscreen?.()?.catch(()=>{});else player.requestFullscreen?.()?.catch(()=>{});return;}
    if(button.dataset.posture!==undefined){const segment=posture[Number(button.dataset.posture)].segments[Number(button.dataset.segment)];jumpTo(segment[0],true);}
  });
  seek.addEventListener('input',()=>jumpTo(seek.value));
  video.addEventListener('click',()=>{if(video.paused)video.play().catch(()=>{});else video.pause();});
  for(const type of ['loadedmetadata','timeupdate','play','pause','seeked','ended'])video.addEventListener(type,update);
  backdrop.addEventListener('click',close);
  drawer.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&!speedMenu.hidden){event.preventDefault();speedMenu.hidden=true;speedTrigger.setAttribute('aria-expanded','false');speedTrigger.focus();return;}
    if(event.key==='Escape'){event.preventDefault();close();return;}
    if(event.key==='Tab'){const focusable=[...drawer.querySelectorAll('button:not([disabled]):not([tabindex="-1"]),input:not([disabled])')].filter(el=>!el.closest('[hidden]'));const first=focusable[0],last=focusable[focusable.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}}
  });
  return open;
}

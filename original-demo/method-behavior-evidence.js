import {methodTime} from './method-data.js?v=teaching-behavior-20261216';

const safe=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

export function initMethodBehaviorEvidenceDrawer({behavior,duration}) {
  const rows=behavior.map((row,rowIndex)=>`<div class="method-behavior-evidence-row${row.group==='student'&&behavior[rowIndex-1]?.group==='teacher'?' is-student-start':''}" role="group" aria-label="${safe(row.name)}时序"><span class="method-behavior-evidence-playhead" aria-hidden="true"></span>${row.segments.map(([start,end],segmentIndex)=>`<button type="button" class="method-behavior-evidence-segment" data-behavior-row="${rowIndex}" data-behavior-segment="${segmentIndex}" style="left:${start/duration*100}%;width:${(end-start)/duration*100}%;background:${row.color}" aria-label="播放${safe(row.name)} ${methodTime(start)}至${methodTime(end)}片段" title="${safe(row.name)} · ${methodTime(start)}–${methodTime(end)}"></button>`).join('')}</div>`).join('');
  const legend=behavior.map((row,index)=>`<span class="method-behavior-evidence-legend-item"><i style="background:${row.color}" aria-hidden="true"></i>${safe(row.name)}</span>`).join('');
  document.body.insertAdjacentHTML('beforeend',`<button class="method-behavior-evidence-backdrop" type="button" aria-label="关闭教学行为详情" tabindex="-1" hidden></button>
    <aside class="goal-evidence-drawer method-behavior-evidence-drawer" id="method-behavior-evidence-drawer" role="dialog" aria-modal="true" aria-labelledby="method-behavior-evidence-title" aria-hidden="true" tabindex="-1" inert hidden>
      <header class="goal-evidence-header"><h2 id="method-behavior-evidence-title">教学行为</h2><button class="goal-evidence-close" type="button" aria-label="关闭教学行为详情">×</button></header>
      <div class="goal-evidence-media"><div class="goal-evidence-player"><video class="goal-evidence-video" playsinline preload="metadata" poster="assets/smart-health/teacher-classroom.png" aria-label="教学行为视频"><source src="assets/smart-health/goal-evidence-demo.mp4" type="video/mp4"></video>
        <div class="goal-evidence-controls"><div class="goal-evidence-scrub"><span class="goal-evidence-progress" aria-hidden="true"></span><input type="range" min="0" max="${duration}" step="1" value="0" aria-label="教学行为视频播放进度"></div><div class="goal-evidence-control-row"><div class="goal-evidence-control-left"><button class="goal-evidence-toggle" type="button" aria-label="播放视频" title="播放 / 暂停"><img src="assets/figma/recording-img4.svg" alt="" width="24" height="24"><span class="goal-evidence-pause-icon" aria-hidden="true" hidden></span></button><output>00:00 / ${methodTime(duration)}</output></div><div class="goal-evidence-control-right"><button class="goal-evidence-control-button" type="button" data-video-action="mute" aria-label="静音" aria-pressed="false" title="音量"><img src="assets/figma/recording-imgIc.svg" alt="" width="24" height="24"></button><button class="goal-evidence-control-button" type="button" data-video-action="fullscreen" aria-label="全屏播放" title="全屏"><img src="assets/figma/recording-imgIc3.svg" alt="" width="24" height="24"></button></div></div></div>
      </div><div class="method-behavior-evidence-axis">${Array.from({length:6},(_,index)=>`<span>${methodTime(index*duration/5)}</span>`).join('')}</div></div>
      <div class="method-behavior-evidence-content"><div class="method-behavior-evidence-rows" aria-label="课堂行为时序图">${rows}</div><div class="method-behavior-evidence-legend" aria-label="课堂行为颜色图例">${legend}</div></div>
    </aside>`);

  const drawer=document.querySelector('#method-behavior-evidence-drawer');
  const backdrop=document.querySelector('.method-behavior-evidence-backdrop');
  const video=drawer.querySelector('video');
  const seek=drawer.querySelector('input[type="range"]');
  const progress=drawer.querySelector('.goal-evidence-progress');
  const toggle=drawer.querySelector('.goal-evidence-toggle');
  let logicalTime=0,lastFocus=null;

  function update(){
    const position=logicalTime/duration*100;
    seek.value=String(Math.floor(logicalTime));
    seek.setAttribute('aria-valuetext',`${methodTime(Math.floor(logicalTime))}，总时长 ${methodTime(duration)}`);
    progress.style.width=`${position}%`;
    drawer.querySelector('output').textContent=`${methodTime(Math.floor(logicalTime))} / ${methodTime(duration)}`;
    toggle.setAttribute('aria-label',video.paused?'播放视频':'暂停视频');
    toggle.querySelector('img').hidden=!video.paused;
    toggle.querySelector('span').hidden=video.paused;
    drawer.querySelectorAll('.method-behavior-evidence-playhead').forEach(line=>line.style.left=`${position}%`);
  }
  function seekTo(time,play=false){
    logicalTime=Math.max(0,Math.min(duration,Number(time)||0));
    if(Number.isFinite(video.duration)&&video.duration>0)video.currentTime=Math.min(video.duration-.01,logicalTime/duration*video.duration);
    update();
    if(play)video.play().catch(()=>{});
  }
  function open(rowIndex,segmentIndex){
    const segment=behavior[rowIndex]?.segments[segmentIndex];
    if(!segment)return;
    document.querySelector('.ai-drawer-open .ai-drawer-close')?.click();
    document.querySelector('.outline-panel-open [data-outline-close]')?.click();
    lastFocus=document.activeElement;
    drawer.hidden=false;backdrop.hidden=false;drawer.inert=false;drawer.setAttribute('aria-hidden','false');document.body.classList.add('method-behavior-evidence-open');
    video.pause();seekTo(segment[0]);
    drawer.querySelector('.goal-evidence-close').focus();
  }
  function close(){
    video.pause();drawer.hidden=true;backdrop.hidden=true;drawer.inert=true;drawer.setAttribute('aria-hidden','true');document.body.classList.remove('method-behavior-evidence-open');
    if(lastFocus instanceof HTMLElement&&lastFocus.isConnected)lastFocus.focus();
  }
  drawer.addEventListener('click',event=>{
    const button=event.target.closest('button');if(!button)return;
    if(button.classList.contains('goal-evidence-close'))return close();
    if(button.classList.contains('goal-evidence-toggle'))return video.paused?video.play().catch(()=>{}):video.pause();
    if(button.dataset.videoAction==='mute'){video.muted=!video.muted;button.setAttribute('aria-pressed',String(video.muted));button.setAttribute('aria-label',video.muted?'取消静音':'静音');return;}
    if(button.dataset.videoAction==='fullscreen'){if(document.fullscreenElement)document.exitFullscreen?.();else drawer.querySelector('.goal-evidence-player').requestFullscreen?.();return;}
    if(button.dataset.behaviorRow!==undefined){const [start]=behavior[Number(button.dataset.behaviorRow)].segments[Number(button.dataset.behaviorSegment)];seekTo(start,true);}
  });
  seek.addEventListener('input',()=>seekTo(seek.value));
  video.addEventListener('click',()=>video.paused?video.play().catch(()=>{}):video.pause());
  video.addEventListener('loadedmetadata',()=>seekTo(logicalTime));
  video.addEventListener('timeupdate',()=>{if(video.duration>0&&!video.paused){logicalTime=video.currentTime/video.duration*duration;update();}});
  for(const type of ['play','pause','ended'])video.addEventListener(type,update);
  backdrop.addEventListener('click',close);
  drawer.addEventListener('keydown',event=>{
    if(event.key==='Escape'){event.preventDefault();close();return;}
    if(event.key!=='Tab')return;
    const focusable=[...drawer.querySelectorAll('button:not([disabled]),input:not([disabled])')];
    const first=focusable[0],last=focusable[focusable.length-1];
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  });
  return open;
}

import {attitudeData} from './attitude-data.js?v=ch8-mmss-20261225';

const start=(16*60+31)*60;
const duration=6001;
const asSeconds=value=>{const [minutes,seconds]=value.split(':').map(Number);return minutes*60+seconds;};
const clock=offset=>{const value=start+Math.round(offset);return `${String(Math.floor(value/3600)).padStart(2,'0')}:${String(Math.floor((value%3600)/60)).padStart(2,'0')}`;};
// 时间轴双轨规则（§5.1/§5.2）：考勤时间轴显示物理时间——事件文案用 clock() 渲染的物理时刻（16:31/18:11），
// 标记定位仍用视频时长偏移（basics time 为视频坐标 00:00/100:01）。循 3.18 范式。
// 2026-12-25 Grace 裁定确认：教师考勤时间特殊，按物理时间计算并显示具体钟点（其余时间戳为 mm:ss）。
const events=[
  {label:'教师到达教室',time:clock(0),offset:asSeconds(attitudeData.basics[0].time)},
  {label:'教师离开教室',time:clock(duration),offset:asSeconds(attitudeData.basics[1].time)}
];

export function initAttendanceEvidenceDrawer() {
  document.body.insertAdjacentHTML('beforeend',`<button class="attendance-evidence-backdrop" type="button" aria-label="关闭教师考勤详情" tabindex="-1" hidden></button>
    <aside class="goal-evidence-drawer attendance-evidence-drawer" role="dialog" aria-modal="true" aria-labelledby="attendance-evidence-title" aria-hidden="true" tabindex="-1" inert hidden>
      <header class="goal-evidence-header"><h2 id="attendance-evidence-title">教师考勤</h2><button class="goal-evidence-close" type="button" aria-label="关闭教师考勤详情">×</button></header>
      <div class="attendance-evidence-layout"><div class="attendance-evidence-main">
        <div class="goal-evidence-player"><video class="goal-evidence-video" playsinline preload="metadata" poster="assets/recording-no-signal.png" aria-label="教师全景视频"></video><span class="attendance-evidence-feed-label">教师全景</span>
          <div class="goal-evidence-controls"><div class="goal-evidence-scrub"><span class="goal-evidence-progress" aria-hidden="true"></span><input type="range" min="0" max="${duration}" step="1" value="0" aria-label="教师考勤视频播放进度"></div><div class="goal-evidence-control-row"><div class="goal-evidence-control-left"><button type="button" class="goal-evidence-toggle" aria-label="播放视频" title="播放 / 暂停"><img src="assets/figma/recording-img4.svg" alt="" width="24" height="24"><span class="goal-evidence-pause-icon" aria-hidden="true" hidden></span></button><output>${clock(0)} / ${clock(duration)}</output></div><div class="goal-evidence-control-right"><button type="button" class="goal-evidence-control-button" data-attendance-control="mute" aria-label="静音" aria-pressed="false" title="音量"><img src="assets/figma/recording-imgIc.svg" alt="" width="24" height="24"></button><button type="button" class="goal-evidence-control-button" data-attendance-control="fullscreen" aria-label="全屏播放" title="全屏"><img src="assets/figma/recording-imgIc3.svg" alt="" width="24" height="24"></button></div></div></div>
        </div>
        <div class="attendance-evidence-timeline" aria-label="教师考勤时间轴"><div class="attendance-evidence-ticks">${Array.from({length:7},(_,i)=>`<span>${clock(duration*i/6)}</span>`).join('')}</div><div class="attendance-evidence-planned"><span>计划上课 ${clock(0)}</span><span>计划下课 ${clock(duration)}</span></div><div class="attendance-evidence-track"><span class="attendance-evidence-presence first"></span><span class="attendance-evidence-presence second"></span>${events.map((item,index)=>`<button type="button" class="attendance-evidence-marker" data-attendance-event="${index}" style="left:${item.offset/duration*100}%" aria-label="${item.time} ${item.label}" title="${item.time} ${item.label}"></button>`).join('')}<span class="attendance-evidence-playhead" aria-hidden="true"></span></div><div class="attendance-evidence-legend"><span><i></i>教师到课</span><span><i></i>教师离开</span></div></div>
      </div><div class="attendance-evidence-events">${events.map((item,index)=>`<button type="button" class="attendance-evidence-event" data-attendance-event="${index}" aria-label="定位到 ${item.time} ${item.label}"><span class="attendance-evidence-clock" aria-hidden="true">◷</span><time>${item.time}</time><span>${item.label}</span></button>`).join('')}</div></div>
    </aside>`);
  const drawer=document.querySelector('.attendance-evidence-drawer');
  const backdrop=document.querySelector('.attendance-evidence-backdrop');
  const video=drawer.querySelector('video');
  const seek=drawer.querySelector('input[type="range"]');
  const output=drawer.querySelector('output');
  const progress=drawer.querySelector('.goal-evidence-progress');
  const playhead=drawer.querySelector('.attendance-evidence-playhead');
  const toggle=drawer.querySelector('.goal-evidence-toggle');
  let lastFocus=null;
  function update() {
    const offset=Number.isFinite(video.duration)&&video.duration>0?Math.min(duration,video.currentTime/video.duration*duration):Number(seek.value);
    seek.value=String(Math.round(offset));
    output.textContent=`${clock(offset)} / ${clock(duration)}`;
    progress.style.width=`${offset/duration*100}%`;
    playhead.style.left=`${offset/duration*100}%`;
    toggle.setAttribute('aria-label',video.paused?'播放视频':'暂停视频');
    toggle.querySelector('img').hidden=!video.paused;
    toggle.querySelector('span').hidden=video.paused;
    drawer.querySelectorAll('.attendance-evidence-event').forEach((button,index)=>button.classList.toggle('is-active',index===0?offset<events[1].offset:offset>=events[1].offset));
  }
  function seekTo(offset) {
    const target=Math.max(0,Math.min(duration,Number(offset)||0));
    seek.value=String(target);
    if(Number.isFinite(video.duration)&&video.duration>0)video.currentTime=target/duration*video.duration;
    else video.addEventListener('loadedmetadata',()=>{video.currentTime=target/duration*video.duration;update();},{once:true});
    update();
  }
  function open(index=0) {
    document.querySelector('.goal-evidence-drawer:not([hidden]) .goal-evidence-close')?.click();
    document.querySelector('.ai-drawer-open .ai-drawer-close')?.click();
    lastFocus=document.activeElement;
    drawer.hidden=false;backdrop.hidden=false;drawer.inert=false;drawer.setAttribute('aria-hidden','false');document.body.classList.add('attendance-evidence-open');
    seekTo(events[index]?.offset??events[0].offset);
    drawer.querySelector('.goal-evidence-close').focus();
  }
  function close() {video.pause();drawer.hidden=true;backdrop.hidden=true;drawer.inert=true;drawer.setAttribute('aria-hidden','true');document.body.classList.remove('attendance-evidence-open');if(lastFocus instanceof HTMLElement&&lastFocus.isConnected)lastFocus.focus();}
  drawer.addEventListener('click',event=>{const button=event.target.closest('button');if(!button)return;if(button.classList.contains('goal-evidence-close'))return close();if(button.dataset.attendanceEvent!==undefined)return seekTo(events[Number(button.dataset.attendanceEvent)].offset);if(button.classList.contains('goal-evidence-toggle')){if(video.paused)video.play().catch(()=>{});else video.pause();return;}if(button.dataset.attendanceControl==='mute'){video.muted=!video.muted;button.setAttribute('aria-pressed',String(video.muted));button.setAttribute('aria-label',video.muted?'取消静音':'静音');}if(button.dataset.attendanceControl==='fullscreen'){if(document.fullscreenElement)document.exitFullscreen?.()?.catch(()=>{});else drawer.querySelector('.goal-evidence-player').requestFullscreen?.()?.catch(()=>{});}});
  seek.addEventListener('input',()=>seekTo(seek.value));
  video.addEventListener('click',()=>{if(video.paused)video.play().catch(()=>{});else video.pause();});
  for(const type of ['loadedmetadata','timeupdate','play','pause','seeked','ended'])video.addEventListener(type,update);
  backdrop.addEventListener('click',close);
  drawer.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();close();}else if(event.key==='Tab'){const nodes=[...drawer.querySelectorAll('button:not([disabled]),input:not([disabled])')];if(event.shiftKey&&document.activeElement===nodes[0]){event.preventDefault();nodes.at(-1).focus();}else if(!event.shiftKey&&document.activeElement===nodes.at(-1)){event.preventDefault();nodes[0].focus();}}});
  return open;
}

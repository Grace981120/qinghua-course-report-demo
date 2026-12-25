import {recordingData,recordingTime} from './recording-data.js?v=asr-audit-20261231g';
import {methodData} from './method-data.js?v=overlap-repetition-20261215';

const safe=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const slides=recordingData.slides.filter(slide=>slide.type==='PPT');
const evidence=slides.map((slide,index)=>({
  ...slide,
  repetition:methodData.multimedia.slideRepetition[index],
  transcript:recordingData.transcript.find(row=>row.time===slide.time)?.text||recordingData.transcript.find(row=>row.time>=slide.time)?.text||''
}));

export function initMethodOverlapEvidenceDrawer(){
  const duration=recordingData.duration;
  document.body.insertAdjacentHTML('beforeend',`<button class="method-overlap-backdrop" type="button" aria-label="关闭课件与讲授重合度" tabindex="-1" hidden></button>
    <aside class="goal-evidence-drawer method-overlap-drawer" role="dialog" aria-modal="true" aria-labelledby="method-overlap-title" aria-hidden="true" tabindex="-1" inert hidden>
      <header class="goal-evidence-header"><h2 id="method-overlap-title">课件与讲授重合度</h2><button class="goal-evidence-close" type="button" aria-label="关闭课件与讲授重合度">×</button></header>
      <div class="goal-evidence-media"><div class="goal-evidence-player"><video class="goal-evidence-video" playsinline preload="metadata" poster="${safe(evidence[0].thumbnail)}" aria-label="电脑画面视频"><source src="assets/smart-health/goal-evidence-demo.mp4" type="video/mp4"></video><div class="method-overlap-screen" aria-hidden="true"><img src="${safe(evidence[0].thumbnail)}" alt=""></div>
        <div class="goal-evidence-controls"><div class="goal-evidence-scrub"><span class="goal-evidence-progress" aria-hidden="true"></span><input type="range" min="0" max="${duration}" step="1" value="0" aria-label="电脑画面视频播放进度"></div><div class="goal-evidence-control-row"><div class="goal-evidence-control-left"><button class="goal-evidence-toggle" type="button" aria-label="播放视频" title="播放 / 暂停"><img src="assets/figma/recording-img4.svg" alt="" width="24" height="24"><span class="goal-evidence-pause-icon" aria-hidden="true" hidden></span></button><output>00:00 / ${recordingTime(duration)}</output></div><div class="goal-evidence-control-right"><button class="goal-evidence-control-button" type="button" data-overlap-action="mute" aria-label="静音" aria-pressed="false" title="音量"><img src="assets/figma/recording-imgIc.svg" alt="" width="24" height="24"></button><button class="goal-evidence-control-button" type="button" data-overlap-action="fullscreen" aria-label="全屏播放" title="全屏"><img src="assets/figma/recording-imgIc3.svg" alt="" width="24" height="24"></button></div></div></div></div>
        <div class="goal-evidence-timeline method-overlap-timeline"><div class="goal-evidence-ticks">${Array.from({length:7},(_,i)=>{const t=duration*i/6;return `<span>${recordingTime(t)}</span>`}).join('')}</div><div class="goal-evidence-track"><span class="goal-evidence-playhead" aria-hidden="true"></span><div class="goal-evidence-markers" aria-label="PPT 切换时间点">${evidence.map((slide,index)=>`<button class="goal-evidence-marker" type="button" data-overlap-slide="${index}" style="left:${slide.time/duration*100}%" aria-label="${recordingTime(slide.time)} 切换 PPT：${safe(slide.summary)}" title="${recordingTime(slide.time)} · ${safe(slide.summary)}"></button>`).join('')}</div></div></div>
      </div><div class="goal-evidence-content method-overlap-content">${evidence.map((slide,index)=>`<section class="method-overlap-item" data-overlap-item="${index}"><div class="method-overlap-heading"><span aria-hidden="true">✦</span><h3>${safe(slide.summary)}</h3><span class="method-overlap-tag">重复度 ${slide.repetition}%</span></div><button type="button" class="content-evidence-quote" data-overlap-seek="${slide.time}" aria-label="播放 ${recordingTime(slide.time)} 的课堂转写"><span class="goal-evidence-item-meta"><span class="goal-evidence-play" aria-hidden="true">▶</span><time>${recordingTime(slide.time)}</time></span><span class="goal-evidence-quote">${safe(slide.transcript)}</span></button></section>`).join('')}</div>
    </aside>`);
  const drawer=document.querySelector('.method-overlap-drawer');
  const backdrop=document.querySelector('.method-overlap-backdrop');
  const video=drawer.querySelector('video');
  const seek=drawer.querySelector('input[type="range"]');
  const progress=drawer.querySelector('.goal-evidence-progress');
  const toggle=drawer.querySelector('.goal-evidence-toggle');
  const screen=drawer.querySelector('.method-overlap-screen img');
  const playhead=drawer.querySelector('.goal-evidence-playhead');
  const content=drawer.querySelector('.method-overlap-content');
  let logicalTime=0,lastFocus=null,slideIndex=-1;
  function selectEvidence(index){
    const item=content.querySelector(`[data-overlap-item="${index}"]`);
    if(!item)return;
    content.querySelectorAll('.method-overlap-item').forEach((entry,entryIndex)=>entry.classList.toggle('is-active',entryIndex===index));
    const top=content.scrollTop+item.getBoundingClientRect().top-content.getBoundingClientRect().top-8;
    content.scrollTo({top,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  function paint(){
    const ratio=logicalTime/duration*100;
    seek.value=String(Math.floor(logicalTime));progress.style.width=`${ratio}%`;playhead.style.left=`${ratio}%`;
    drawer.querySelector('output').textContent=`${recordingTime(Math.floor(logicalTime))} / ${recordingTime(duration)}`;
    toggle.setAttribute('aria-label',video.paused?'播放视频':'暂停视频');
    toggle.querySelector('img').hidden=!video.paused;toggle.querySelector('span').hidden=video.paused;
    const current=evidence.reduce((active,slide,index)=>slide.time<=logicalTime?index:active,0);
    if(current!==slideIndex){slideIndex=current;screen.src=evidence[current].thumbnail;drawer.querySelectorAll('[data-overlap-slide]').forEach((marker,index)=>marker.classList.toggle('is-active',index===current));}
  }
  function jump(time,play=false){
    logicalTime=Math.max(0,Math.min(duration,Number(time)||0));
    if(Number.isFinite(video.duration)&&video.duration>0)video.currentTime=Math.min(video.duration-.01,logicalTime/duration*video.duration);
    paint();if(play)video.play().catch(()=>{});
  }
  function open(){
    document.querySelector('.ai-drawer-open .ai-drawer-close')?.click();
    document.querySelector('.outline-panel-open [data-outline-close]')?.click();
    lastFocus=document.activeElement;drawer.hidden=false;backdrop.hidden=false;drawer.inert=false;drawer.setAttribute('aria-hidden','false');document.body.classList.add('method-overlap-open');
    video.pause();jump(0);content.scrollTop=0;selectEvidence(0);drawer.querySelector('.goal-evidence-close').focus();
  }
  function close(){video.pause();drawer.hidden=true;backdrop.hidden=true;drawer.inert=true;drawer.setAttribute('aria-hidden','true');document.body.classList.remove('method-overlap-open');if(lastFocus instanceof HTMLElement&&lastFocus.isConnected)lastFocus.focus();}
  drawer.addEventListener('click',event=>{
    const button=event.target.closest('button');if(!button)return;
    if(button.classList.contains('goal-evidence-close'))return close();
    if(button.classList.contains('goal-evidence-toggle'))return video.paused?video.play().catch(()=>{}):video.pause();
    if(button.dataset.overlapAction==='mute'){video.muted=!video.muted;button.setAttribute('aria-pressed',String(video.muted));button.setAttribute('aria-label',video.muted?'取消静音':'静音');return;}
    if(button.dataset.overlapAction==='fullscreen'){if(document.fullscreenElement)document.exitFullscreen?.();else drawer.querySelector('.goal-evidence-player').requestFullscreen?.();return;}
    if(button.dataset.overlapSlide!==undefined){const index=Number(button.dataset.overlapSlide);jump(evidence[index].time,true);selectEvidence(index);return;}
    if(button.dataset.overlapSeek!==undefined){jump(button.dataset.overlapSeek,true);selectEvidence(Number(button.closest('[data-overlap-item]').dataset.overlapItem));}
  });
  seek.addEventListener('input',()=>jump(seek.value));
  video.addEventListener('click',()=>video.paused?video.play().catch(()=>{}):video.pause());
  video.addEventListener('loadedmetadata',()=>jump(logicalTime));
  video.addEventListener('timeupdate',()=>{if(video.duration>0&&!video.paused){logicalTime=video.currentTime/video.duration*duration;paint();}});
  for(const type of ['play','pause','ended'])video.addEventListener(type,paint);
  backdrop.addEventListener('click',close);
  drawer.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();close();return;}if(event.key!=='Tab')return;const focusable=[...drawer.querySelectorAll('button:not([disabled]),input:not([disabled])')];const first=focusable[0],last=focusable.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}});
  return open;
}

import {recordingData,recordingTime} from './recording-data.js?v=asr-audit-20261231g';

const safe=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const types=['全部','PPT','视频','其他'];
const items=recordingData.slides.map(slide=>({
  ...slide,
  transcript:recordingData.transcript.find(row=>row.time===slide.time)?.text||recordingData.transcript.find(row=>row.time>=slide.time)?.text||''
}));
// The sample segments total PPT 72%, video 18% and other 10% of the 150-minute lesson.
const timelineSegments=[
  {start:0,end:2500,type:'PPT'},
  {start:2500,end:3000,type:'视频'},
  {start:3000,end:5900,type:'PPT'},
  {start:5900,end:6200,type:'视频'},
  {start:6200,end:6650,type:'其他'},
  {start:6650,end:7730,type:'PPT'},
  {start:7730,end:8550,type:'视频'},
  {start:8550,end:9000,type:'其他'}
];
const segmentColors={PPT:'#1d70f2',视频:'#00bf85',其他:'#98a3b6'};

export function initMethodMediaEvidenceDrawer(){
  const duration=recordingData.duration;
  document.body.insertAdjacentHTML('beforeend',`<button class="method-media-backdrop" type="button" aria-label="关闭多媒体运用详情" tabindex="-1" hidden></button>
    <aside class="goal-evidence-drawer method-media-drawer" role="dialog" aria-modal="true" aria-labelledby="method-media-title" aria-hidden="true" tabindex="-1" inert hidden>
      <header class="goal-evidence-header"><h2 id="method-media-title">多媒体运用</h2><button class="goal-evidence-close" type="button" aria-label="关闭多媒体运用详情">×</button></header>
      <div class="goal-evidence-media"><div class="goal-evidence-player"><video class="goal-evidence-video" playsinline preload="metadata" poster="${safe(items[0].thumbnail)}" aria-label="电脑画面视频"><source src="assets/smart-health/goal-evidence-demo.mp4" type="video/mp4"></video><div class="method-media-screen" aria-hidden="true"><img src="${safe(items[0].thumbnail)}" alt=""></div>
        <div class="goal-evidence-controls"><div class="goal-evidence-scrub"><span class="goal-evidence-progress" aria-hidden="true"></span><input type="range" min="0" max="${duration}" step="1" value="0" aria-label="多媒体运用视频播放进度"></div><div class="goal-evidence-control-row"><div class="goal-evidence-control-left"><button class="goal-evidence-toggle" type="button" aria-label="播放视频" title="播放 / 暂停"><img src="assets/figma/recording-img4.svg" alt="" width="24" height="24"><span class="goal-evidence-pause-icon" aria-hidden="true" hidden></span></button><output>00:00 / ${recordingTime(duration)}</output></div><div class="goal-evidence-control-right"><button class="goal-evidence-control-button" type="button" data-media-action="mute" aria-label="静音" aria-pressed="false" title="音量"><img src="assets/figma/recording-imgIc.svg" alt="" width="24" height="24"></button><button class="goal-evidence-control-button" type="button" data-media-action="fullscreen" aria-label="全屏播放" title="全屏"><img src="assets/figma/recording-imgIc3.svg" alt="" width="24" height="24"></button></div></div></div></div>
        <div class="method-media-timeline" role="group" aria-label="PPT、视频和其他内容的课堂时序"><div class="method-media-timeline-axis">${Array.from({length:7},(_,i)=>{const t=duration*i/6;return `<span>${recordingTime(t)}</span>`}).join('')}</div><div class="method-media-timeline-track"><span class="method-media-timeline-playhead" aria-hidden="true"></span>${timelineSegments.map((segment,index)=>`<button type="button" class="method-media-timeline-segment" data-media-segment="${index}" style="left:${segment.start/duration*100}%;width:${(segment.end-segment.start)/duration*100}%;background:${segmentColors[segment.type]}" aria-label="${segment.type} ${recordingTime(segment.start)}至${recordingTime(segment.end)}，定位视频" title="${segment.type} · ${recordingTime(segment.start)}–${recordingTime(segment.end)}"></button>`).join('')}</div></div></div>
      <div class="goal-evidence-tabs method-media-tabs" role="tablist" aria-label="多媒体类型">${types.map((type,index)=>`<button type="button" role="tab" id="method-media-tab-${index}" data-media-tab="${index}" aria-controls="method-media-list" aria-selected="${index===0}" tabindex="${index===0?0:-1}">${type}</button>`).join('')}</div>
      <div class="goal-evidence-content method-media-content" id="method-media-list" role="tabpanel" aria-labelledby="method-media-tab-0">${items.map((item,index)=>`<section class="method-media-item" data-media-item="${index}" data-media-type="${safe(item.type)}"><div class="method-media-item-heading"><span aria-hidden="true">✦</span><h3>${safe(item.summary)}</h3><span class="content-evidence-category method-media-type is-${item.type==='PPT'?'ppt':item.type==='视频'?'video':'other'}">${safe(item.type)}</span></div><button type="button" class="content-evidence-quote" data-media-seek="${item.time}" aria-label="播放 ${recordingTime(item.time)} 的${safe(item.type)}课堂转写"><span class="goal-evidence-item-meta"><span class="goal-evidence-play" aria-hidden="true">▶</span><time>${recordingTime(item.time)}</time></span><span class="goal-evidence-quote">${safe(item.transcript)}</span></button></section>`).join('')}</div>
    </aside>`);
  const drawer=document.querySelector('.method-media-drawer');
  const backdrop=document.querySelector('.method-media-backdrop');
  const video=drawer.querySelector('video');
  const seek=drawer.querySelector('input[type="range"]');
  const progress=drawer.querySelector('.goal-evidence-progress');
  const toggle=drawer.querySelector('.goal-evidence-toggle');
  const screen=drawer.querySelector('.method-media-screen img');
  const content=drawer.querySelector('.method-media-content');
  const playhead=drawer.querySelector('.method-media-timeline-playhead');
  let logicalTime=0,lastFocus=null,screenIndex=-1;
  function paint(){
    seek.value=String(Math.floor(logicalTime));progress.style.width=`${logicalTime/duration*100}%`;
    playhead.style.left=`${logicalTime/duration*100}%`;
    drawer.querySelector('output').textContent=`${recordingTime(Math.floor(logicalTime))} / ${recordingTime(duration)}`;
    toggle.setAttribute('aria-label',video.paused?'播放视频':'暂停视频');toggle.querySelector('img').hidden=!video.paused;toggle.querySelector('span').hidden=video.paused;
    const segmentIndex=timelineSegments.findIndex((segment,index)=>logicalTime>=segment.start&&(logicalTime<segment.end||index===timelineSegments.length-1));
    const segment=timelineSegments[Math.max(0,segmentIndex)];
    const current=segment.type==='PPT'?items.reduce((active,item,index)=>item.type==='PPT'&&item.time<=logicalTime?index:active,0):segment.type==='视频'?items.findIndex(item=>item.type==='视频'):items.findIndex(item=>item.type==='其他');
    if(current!==screenIndex){screenIndex=current;screen.src=items[current].thumbnail;}
  }
  function jump(time,play=false){
    logicalTime=Math.max(0,Math.min(duration,Number(time)||0));
    if(Number.isFinite(video.duration)&&video.duration>0)video.currentTime=Math.min(video.duration-.01,logicalTime/duration*video.duration);
    paint();if(play)video.play().catch(()=>{});
  }
  function selectTab(index,focus=false){
    const type=types[index];
    drawer.querySelectorAll('[data-media-tab]').forEach((tab,tabIndex)=>{const selected=tabIndex===index;tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected?0:-1;if(selected&&focus)tab.focus();});
    drawer.querySelector('#method-media-list').setAttribute('aria-labelledby',`method-media-tab-${index}`);
    drawer.querySelectorAll('.method-media-item').forEach(item=>{item.hidden=type!=='全部'&&item.dataset.mediaType!==type;});
    content.scrollTop=0;
  }
  function selectItem(index){
    const item=content.querySelector(`[data-media-item="${index}"]`);
    content.querySelectorAll('.method-media-item').forEach((entry,entryIndex)=>entry.classList.toggle('is-active',entryIndex===index));
    if(item){const top=content.scrollTop+item.getBoundingClientRect().top-content.getBoundingClientRect().top-8;content.scrollTo({top,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
  }
  function open(){
    document.querySelector('.ai-drawer-open .ai-drawer-close')?.click();document.querySelector('.outline-panel-open [data-outline-close]')?.click();
    lastFocus=document.activeElement;drawer.hidden=false;backdrop.hidden=false;drawer.inert=false;drawer.setAttribute('aria-hidden','false');document.body.classList.add('method-media-open');
    video.pause();jump(0);selectTab(0);selectItem(0);drawer.querySelector('.goal-evidence-close').focus();
  }
  function close(){video.pause();drawer.hidden=true;backdrop.hidden=true;drawer.inert=true;drawer.setAttribute('aria-hidden','true');document.body.classList.remove('method-media-open');if(lastFocus instanceof HTMLElement&&lastFocus.isConnected)lastFocus.focus();}
  drawer.addEventListener('click',event=>{
    const button=event.target.closest('button');if(!button)return;
    if(button.classList.contains('goal-evidence-close'))return close();
    if(button.classList.contains('goal-evidence-toggle'))return video.paused?video.play().catch(()=>{}):video.pause();
    if(button.dataset.mediaAction==='mute'){video.muted=!video.muted;button.setAttribute('aria-pressed',String(video.muted));button.setAttribute('aria-label',video.muted?'取消静音':'静音');return;}
    if(button.dataset.mediaAction==='fullscreen'){if(document.fullscreenElement)document.exitFullscreen?.();else drawer.querySelector('.goal-evidence-player').requestFullscreen?.();return;}
    if(button.dataset.mediaTab!==undefined){selectTab(Number(button.dataset.mediaTab));return;}
    if(button.dataset.mediaSegment!==undefined){jump(timelineSegments[Number(button.dataset.mediaSegment)].start,true);return;}
    if(button.dataset.mediaSeek!==undefined){jump(button.dataset.mediaSeek,true);selectItem(Number(button.closest('[data-media-item]').dataset.mediaItem));}
  });
  drawer.querySelector('.method-media-tabs').addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const tabs=[...drawer.querySelectorAll('[data-media-tab]')],current=tabs.findIndex(tab=>tab.getAttribute('aria-selected')==='true');const next=event.key==='Home'?0:event.key==='End'?tabs.length-1:(current+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;selectTab(next,true);});
  seek.addEventListener('input',()=>jump(seek.value));
  video.addEventListener('click',()=>video.paused?video.play().catch(()=>{}):video.pause());
  video.addEventListener('loadedmetadata',()=>jump(logicalTime));
  video.addEventListener('timeupdate',()=>{if(video.duration>0&&!video.paused){logicalTime=video.currentTime/video.duration*duration;paint();}});
  for(const type of ['play','pause','ended'])video.addEventListener(type,paint);
  backdrop.addEventListener('click',close);
  drawer.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();close();return;}if(event.key!=='Tab')return;const focusable=[...drawer.querySelectorAll('button:not([disabled]):not([tabindex="-1"]),input:not([disabled])')].filter(element=>element.getClientRects().length);const first=focusable[0],last=focusable.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}});
  return open;
}

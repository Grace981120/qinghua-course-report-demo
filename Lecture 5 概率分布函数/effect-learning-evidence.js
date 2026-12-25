import {recordingData} from './recording-data.js?v=asr-audit-20261231g';
import {effectTime} from './effect-data.js?v=effect-summary-20261208';

const safe=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

export function initEffectLearningEvidenceDrawer({learning,duration}){
  const panels=learning.map((item,rowIndex)=>`<section class="effect-learning-evidence-panel" id="effect-learning-panel-${rowIndex}" role="tabpanel" aria-labelledby="effect-learning-tab-${rowIndex}" ${rowIndex?'hidden':''}>${item.segments.length?item.segments.map(([start,end],segmentIndex)=>{
    const transcript=recordingData.transcript.filter(row=>row.time>=start&&row.time<=end);
    return `<div class="effect-learning-evidence-card" data-learning-row="${rowIndex}" data-learning-segment="${segmentIndex}"><button type="button" class="effect-learning-evidence-card-time" data-learning-time="${start}" aria-label="播放${safe(item.name)} ${effectTime(start)}至${effectTime(end)}片段"><span class="goal-evidence-play" aria-hidden="true">▶</span><time>${effectTime(start)} – ${effectTime(end)}</time></button><div class="effect-learning-evidence-asr">${transcript.length?transcript.map(row=>`<button type="button" data-learning-time="${row.time}" aria-label="播放${effectTime(row.time)}的课堂发言"><b>${safe(row.speaker)}：</b>${safe(row.text)}</button>`).join(''):'<span>当前片段暂无语言转写。</span>'}</div></div>`;
  }).join(''):`<p class="effect-learning-evidence-empty">本课没有记录${safe(item.name)}片段。</p>`}</section>`).join('');
  document.body.insertAdjacentHTML('beforeend',`<button class="goal-evidence-backdrop effect-learning-evidence-backdrop" type="button" aria-label="关闭学习金字塔详情" tabindex="-1" hidden></button>
    <aside class="goal-evidence-drawer effect-learning-evidence-drawer" role="dialog" aria-modal="true" aria-labelledby="effect-learning-evidence-title" aria-hidden="true" tabindex="-1" inert hidden>
      <header class="goal-evidence-header"><h2 id="effect-learning-evidence-title">学习金字塔</h2><button class="goal-evidence-close" type="button" aria-label="关闭学习金字塔详情">×</button></header>
      <div class="goal-evidence-media effect-learning-evidence-media"><div class="goal-evidence-player"><video class="goal-evidence-video" playsinline preload="metadata" poster="assets/smart-health/teacher-classroom.png" aria-label="学习金字塔课堂视频"><source src="assets/smart-health/goal-evidence-demo.mp4" type="video/mp4"></video>
        <div class="goal-evidence-controls"><div class="goal-evidence-scrub"><span class="goal-evidence-progress" aria-hidden="true"></span><input type="range" min="0" max="${duration}" step="1" value="0" aria-label="学习金字塔视频播放进度"></div><div class="goal-evidence-control-row"><div class="goal-evidence-control-left"><button class="goal-evidence-toggle" type="button" aria-label="播放视频"><img src="assets/figma/recording-img4.svg" alt="" width="24" height="24"><span class="goal-evidence-pause-icon" aria-hidden="true" hidden></span></button><output>00:00 / ${effectTime(duration)}</output></div></div></div></div>
      </div>
      <div class="goal-evidence-tabs effect-learning-evidence-tabs" role="tablist" aria-label="学习行为类型">${learning.map((item,index)=>`<button type="button" role="tab" id="effect-learning-tab-${index}" data-learning-tab="${index}" aria-controls="effect-learning-panel-${index}" aria-selected="${index===0}" tabindex="${index===0?0:-1}">${safe(item.name)}</button>`).join('')}</div>
      <div class="goal-evidence-content effect-learning-evidence-content">${panels}</div>
    </aside>`);

  const drawer=document.querySelector('.effect-learning-evidence-drawer');
  const backdrop=document.querySelector('.effect-learning-evidence-backdrop');
  const content=drawer.querySelector('.effect-learning-evidence-content');
  const video=drawer.querySelector('video');
  const seek=drawer.querySelector('input[type="range"]');
  const progress=drawer.querySelector('.goal-evidence-progress');
  const output=drawer.querySelector('output');
  const toggle=drawer.querySelector('.goal-evidence-toggle');
  let logicalTime=0,lastFocus=null,activeRow=0,activeSegment=0;
  function update(){
    const percent=logicalTime/duration*100;
    seek.value=String(Math.round(logicalTime));progress.style.width=`${percent}%`;
    output.textContent=`${effectTime(Math.floor(logicalTime))} / ${effectTime(duration)}`;
    toggle.setAttribute('aria-label',video.paused?'播放视频':'暂停视频');toggle.querySelector('img').hidden=!video.paused;toggle.querySelector('span').hidden=video.paused;
    drawer.querySelectorAll('.effect-learning-evidence-card').forEach(item=>item.classList.toggle('is-active',Number(item.dataset.learningRow)===activeRow&&Number(item.dataset.learningSegment)===activeSegment));
  }
  function jumpTo(time,play=false){
    logicalTime=Math.max(0,Math.min(duration,Number(time)||0));
    if(video.duration>0)video.currentTime=logicalTime/duration*video.duration;
    update();if(play)video.play().catch(()=>{});
  }
  function selectTab(index,focus=false){
    if(!learning[index])return;
    activeRow=index;activeSegment=0;
    drawer.querySelectorAll('[data-learning-tab]').forEach((tab,tabIndex)=>{const selected=tabIndex===index;tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected?0:-1;drawer.querySelector(`#effect-learning-panel-${tabIndex}`).hidden=!selected;if(selected&&focus)tab.focus();});
    content.scrollTop=0;update();
  }
  function open(rowIndex=0,segmentIndex=0){
    if(!learning[rowIndex])return;
    document.querySelector('.goal-evidence-drawer:not([hidden]) .goal-evidence-close')?.click();
    document.querySelector('.ai-drawer-open .ai-drawer-close')?.click();
    lastFocus=document.activeElement;
    drawer.hidden=false;backdrop.hidden=false;drawer.inert=false;drawer.setAttribute('aria-hidden','false');document.body.classList.add('effect-learning-evidence-open');
    video.pause();selectTab(rowIndex);activeSegment=segmentIndex;
    jumpTo(learning[rowIndex].segments[segmentIndex]?.[0]??0);
    const card=drawer.querySelector(`.effect-learning-evidence-card[data-learning-row="${rowIndex}"][data-learning-segment="${segmentIndex}"]`);
    if(card)content.scrollTop=card.offsetTop-content.offsetTop;
    drawer.querySelector('.goal-evidence-close').focus();
  }
  function close(){video.pause();drawer.hidden=true;backdrop.hidden=true;drawer.inert=true;drawer.setAttribute('aria-hidden','true');document.body.classList.remove('effect-learning-evidence-open');if(lastFocus instanceof HTMLElement&&lastFocus.isConnected)lastFocus.focus();}
  drawer.addEventListener('click',event=>{
    const button=event.target.closest('button');if(!button)return;
    if(button.classList.contains('goal-evidence-close'))return close();
    if(button.classList.contains('goal-evidence-toggle'))return video.paused?video.play().catch(()=>{}):video.pause();
    if(button.dataset.learningTab!==undefined)return selectTab(Number(button.dataset.learningTab));
    if(button.dataset.learningTime!==undefined){const card=button.closest('.effect-learning-evidence-card');activeRow=Number(card.dataset.learningRow);activeSegment=Number(card.dataset.learningSegment);jumpTo(button.dataset.learningTime,true);}
  });
  drawer.querySelector('.effect-learning-evidence-tabs').addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?learning.length-1:(activeRow+(event.key==='ArrowRight'?1:-1)+learning.length)%learning.length;selectTab(next,true);});
  seek.addEventListener('input',()=>jumpTo(seek.value));
  video.addEventListener('click',()=>video.paused?video.play().catch(()=>{}):video.pause());
  video.addEventListener('timeupdate',()=>{if(video.duration>0&&!video.paused){logicalTime=video.currentTime/video.duration*duration;update();}});
  video.addEventListener('loadedmetadata',()=>jumpTo(logicalTime));
  for(const type of ['play','pause','ended'])video.addEventListener(type,update);
  backdrop.addEventListener('click',close);
  drawer.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();close();return;}if(event.key!=='Tab')return;const focusable=[...drawer.querySelectorAll('button:not([disabled]),input:not([disabled])')].filter(node=>node.offsetParent!==null);const first=focusable[0],last=focusable.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}});
  return open;
}

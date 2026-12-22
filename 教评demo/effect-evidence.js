import {effectTraces} from './effect-chart-assets.js';
import {effectData,effectColors,effectTime} from './effect-data.js?v=effect-summary-20261208';

const duration=9509;
const attendance={
  attendance:{title:'学生出勤率',image:'assets/smart-health/effect-attendance-classroom.png',alt:'课堂全景截图，标出学生区域及识别到的学生',stats:[['实到人数','33人'],['应到人数','50人']],legend:[['#ff4b42','学生区域']]},
  front:{title:'前排就坐率',image:'assets/smart-health/effect-front-row-classroom.png',alt:'课堂全景截图，标出学生区域、前排区域及前排学生',stats:[['前排人数','5人'],['前排座位数','25个']],legend:[['#ff4b42','学生区域'],['#02c98a','前排区域']]}
};

function participationChart(){
  const trace=effectTraces.participation;
  return `<div class="effect-evidence-curve" role="img" aria-label="学习参与度变化曲线。上方两条参考线为虚线，底部基线为实线。"><svg viewBox="0 0 ${trace.width} ${trace.height}" preserveAspectRatio="none" aria-hidden="true"><g class="effect-evidence-grid"><line x1="0" x2="${trace.width}" y1="${trace.height/3}" y2="${trace.height/3}"/><line x1="0" x2="${trace.width}" y1="${trace.height*2/3}" y2="${trace.height*2/3}"/></g>${trace.groups.map(group=>group).join('')}<line class="effect-evidence-baseline" x1="0" x2="${trace.width}" y1="${trace.height-.5}" y2="${trace.height-.5}"/></svg></div>`;
}

function studentChart(kind){
  const trace=effectTraces[kind];
  const labels=effectData.charts[kind].labels;
  return `<div class="effect-evidence-student-chart" role="img" aria-label="${kind==='actions'?'学生动作':'学生表情'}随时间变化曲线"><svg viewBox="0 0 ${trace.width} ${trace.height}" preserveAspectRatio="none" aria-hidden="true"><g class="effect-evidence-grid"><line x1="0" x2="${trace.width}" y1="${trace.height/3}" y2="${trace.height/3}"/><line x1="0" x2="${trace.width}" y1="${trace.height*2/3}" y2="${trace.height*2/3}"/></g>${trace.groups.map(group=>group).join('')}<line class="effect-evidence-baseline" x1="0" x2="${trace.width}" y1="${trace.height-.5}" y2="${trace.height-.5}"/></svg></div><div class="effect-evidence-series-legend" aria-label="曲线图例">${labels.map((label,index)=>`<span><i style="background:${effectColors[index]}"></i>${label}</span>`).join('')}</div>`;
}

export function initEffectEvidenceDrawer(){
  document.body.insertAdjacentHTML('beforeend',`<button class="effect-evidence-backdrop" type="button" aria-label="关闭教学效果详情" tabindex="-1" hidden></button>
    <aside class="goal-evidence-drawer effect-evidence-drawer" role="dialog" aria-modal="true" aria-labelledby="effect-evidence-title" aria-hidden="true" tabindex="-1" inert hidden>
      <header class="goal-evidence-header"><h2 id="effect-evidence-title"></h2><button class="goal-evidence-close" type="button" aria-label="关闭详情">×</button></header>
      <div class="effect-evidence-body"></div>
    </aside>`);
  const drawer=document.querySelector('.effect-evidence-drawer');
  const backdrop=document.querySelector('.effect-evidence-backdrop');
  const body=drawer.querySelector('.effect-evidence-body');
  let lastFocus=null;
  function syncVideo(){
    const video=body.querySelector('video');if(!video)return;
    const seek=body.querySelector('input[type="range"]');
    const progress=body.querySelector('.goal-evidence-progress');
    const output=body.querySelector('output');
    const toggle=body.querySelector('.goal-evidence-toggle');
    const playhead=body.querySelector('.effect-evidence-playhead');
    const update=()=>{const time=video.duration?video.currentTime/video.duration*duration:0;const percent=time/duration*100;seek.value=String(Math.floor(time));progress.style.width=`${percent}%`;if(playhead)playhead.style.left=`${percent}%`;output.textContent=`${effectTime(Math.floor(time))} / ${effectTime(duration)}`;toggle.setAttribute('aria-label',video.paused?'播放视频':'暂停视频');toggle.querySelector('img').hidden=!video.paused;toggle.querySelector('span').hidden=video.paused;};
    seek.addEventListener('input',()=>{if(video.duration)video.currentTime=Number(seek.value)/duration*video.duration;update();});
    toggle.addEventListener('click',()=>video.paused?video.play().catch(()=>{}):video.pause());
    video.addEventListener('click',()=>video.paused?video.play().catch(()=>{}):video.pause());
    video.addEventListener('timeupdate',update);
    video.addEventListener('play',update);video.addEventListener('pause',update);
    update();
  }
  function open(kind){
    const item=attendance[kind];
    lastFocus=document.activeElement;
    document.querySelector('.ai-drawer-open .ai-drawer-close')?.click();
    document.querySelector('.outline-panel-open [data-outline-close]')?.click();
    drawer.querySelector('h2').textContent=item?.title||(kind==='actions'?'学生动作':kind==='expressions'?'学生表情':'学习参与度');
    if(item){
      body.innerHTML=`<div class="effect-evidence-image-wrap"><img class="effect-evidence-image" src="${item.image}" alt="${item.alt}"></div><div class="effect-evidence-info"><div class="effect-evidence-stats">${item.stats.map(([label,value])=>`<span><b>${label}</b><strong>${value}</strong></span>`).join('')}</div><div class="effect-evidence-legend">${item.legend.map(([color,label])=>`<span><i style="background:${color}"></i>${label}</span>`).join('')}</div></div>`;
    }else if(kind==='actions'||kind==='expressions'){
      body.innerHTML=`<div class="goal-evidence-media effect-evidence-media"><div class="goal-evidence-player"><video class="goal-evidence-video" playsinline preload="metadata" poster="assets/smart-health/effect-student-overview.jpg" aria-label="${kind==='actions'?'学生动作':'学生表情'}课堂视频"><source src="assets/smart-health/goal-evidence-demo.mp4" type="video/mp4"></video><div class="goal-evidence-controls"><div class="goal-evidence-scrub"><span class="goal-evidence-progress" aria-hidden="true"></span><input type="range" min="0" max="${duration}" step="1" value="0" aria-label="课堂视频播放进度"></div><div class="goal-evidence-control-row"><div class="goal-evidence-control-left"><button class="goal-evidence-toggle" type="button" aria-label="播放视频"><img src="assets/figma/recording-img4.svg" alt="" width="24" height="24"><span class="goal-evidence-pause-icon" aria-hidden="true" hidden></span></button><output>00:00 / ${effectTime(duration)}</output></div></div></div></div><div class="goal-evidence-ticks effect-evidence-student-ticks">${Array.from({length:6},(_,i)=>`<span>${effectTime(i*duration/5)}</span>`).join('')}</div></div><div class="effect-evidence-student-chart-wrap">${studentChart(kind)}</div>`;
      syncVideo();
    }else{
      body.innerHTML=`<div class="goal-evidence-media effect-evidence-media"><div class="goal-evidence-player"><video class="goal-evidence-video" playsinline preload="metadata" poster="assets/smart-health/teacher-classroom.png" aria-label="学习参与度课堂视频"><source src="assets/smart-health/goal-evidence-demo.mp4" type="video/mp4"></video><div class="goal-evidence-controls"><div class="goal-evidence-scrub"><span class="goal-evidence-progress" aria-hidden="true"></span><input type="range" min="0" max="${duration}" step="1" value="0" aria-label="课堂视频播放进度"></div><div class="goal-evidence-control-row"><div class="goal-evidence-control-left"><button class="goal-evidence-toggle" type="button" aria-label="播放视频"><img src="assets/figma/recording-img4.svg" alt="" width="24" height="24"><span class="goal-evidence-pause-icon" aria-hidden="true" hidden></span></button><output>00:00 / ${effectTime(duration)}</output></div></div></div></div><div class="effect-evidence-timeline"><div class="effect-evidence-track"><span class="effect-evidence-playhead" aria-hidden="true"></span></div><div class="goal-evidence-ticks">${Array.from({length:6},(_,i)=>`<span>${effectTime(i*duration/5)}</span>`).join('')}</div></div></div><div class="effect-evidence-chart-wrap">${participationChart()}</div>`;
      syncVideo();
    }
    drawer.hidden=false;backdrop.hidden=false;drawer.inert=false;drawer.setAttribute('aria-hidden','false');document.body.classList.add('effect-evidence-open');drawer.querySelector('.goal-evidence-close').focus();
  }
  function close(){body.querySelector('video')?.pause();drawer.hidden=true;backdrop.hidden=true;drawer.inert=true;drawer.setAttribute('aria-hidden','true');document.body.classList.remove('effect-evidence-open');if(lastFocus instanceof HTMLElement&&lastFocus.isConnected)lastFocus.focus();}
  backdrop.addEventListener('click',close);drawer.querySelector('.goal-evidence-close').addEventListener('click',close);
  drawer.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();close();}else if(event.key==='Tab'){const nodes=[...drawer.querySelectorAll('button:not([disabled]),input:not([disabled])')];if(event.shiftKey&&document.activeElement===nodes[0]){event.preventDefault();nodes.at(-1).focus();}else if(!event.shiftKey&&document.activeElement===nodes.at(-1)){event.preventDefault();nodes[0].focus();}}});
  return open;
}

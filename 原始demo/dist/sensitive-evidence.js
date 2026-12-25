import {formatTime} from './attitude-data.js';
import {recordingData} from './recording-data.js';

export function initSensitiveEvidenceDrawer(terms) {
  document.body.insertAdjacentHTML('beforeend',`<button class="sensitive-evidence-backdrop" type="button" aria-label="关闭敏感词详情" tabindex="-1" hidden></button>
    <aside class="goal-evidence-drawer sensitive-evidence-drawer" id="sensitive-evidence-drawer" role="dialog" aria-modal="true" aria-labelledby="sensitive-evidence-title" aria-hidden="true" tabindex="-1" inert hidden>
      <header class="goal-evidence-header"><h2 id="sensitive-evidence-title">敏感词</h2><button class="goal-evidence-close" type="button" aria-label="关闭敏感词详情">×</button></header>
      <div class="goal-evidence-media"><div class="goal-evidence-player"><video class="goal-evidence-video sensitive-evidence-video" controls playsinline preload="metadata" poster="assets/smart-health/teacher-classroom.png" aria-label="敏感词出现时的课堂视频"><source src="assets/smart-health/goal-evidence-demo.mp4" type="video/mp4"></video></div></div>
      <div class="sensitive-evidence-content"><h3></h3><div class="sensitive-evidence-quote"><time></time><p></p></div></div>
    </aside>`);
  const drawer=document.querySelector('#sensitive-evidence-drawer');
  const backdrop=document.querySelector('.sensitive-evidence-backdrop');
  const video=drawer.querySelector('video');
  let lastFocus=null;
  function open(index) {
    const term=terms[index];
    if(!term)return;
    if(document.body.classList.contains('ai-drawer-open'))document.querySelector('.ai-drawer-close')?.click();
    lastFocus=document.activeElement;
    drawer.querySelector('h3').textContent=`“${term.term}”`;
    drawer.querySelector('time').textContent=formatTime(term.time);
    drawer.querySelector('.sensitive-evidence-quote p').textContent=recordingData.transcript.find(row=>row.time===term.time)?.text||'';
    drawer.hidden=false;backdrop.hidden=false;drawer.removeAttribute('inert');drawer.setAttribute('aria-hidden','false');document.body.classList.add('sensitive-evidence-open');
    if(video.readyState===0)video.addEventListener('loadedmetadata',()=>{video.currentTime=term.time;},{once:true});
    else video.currentTime=term.time;
    drawer.querySelector('.goal-evidence-close').focus();
  }
  function close() {
    video.pause();drawer.hidden=true;backdrop.hidden=true;drawer.setAttribute('inert','');drawer.setAttribute('aria-hidden','true');document.body.classList.remove('sensitive-evidence-open');
    if(lastFocus instanceof HTMLElement&&lastFocus.isConnected)lastFocus.focus();
  }
  drawer.querySelector('.goal-evidence-close').addEventListener('click',close);
  backdrop.addEventListener('click',close);
  drawer.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();close();}});
  return open;
}

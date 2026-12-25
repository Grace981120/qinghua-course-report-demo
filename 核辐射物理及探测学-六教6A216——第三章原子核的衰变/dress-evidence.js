export function initDressEvidenceDrawer() {
  document.body.insertAdjacentHTML('beforeend',`<button class="dress-evidence-backdrop" type="button" aria-label="关闭教师着装证据" tabindex="-1" hidden></button>
    <aside class="goal-evidence-drawer dress-evidence-drawer" id="dress-evidence-drawer" role="dialog" aria-modal="true" aria-labelledby="dress-evidence-title" aria-hidden="true" tabindex="-1" inert hidden>
      <header class="goal-evidence-header"><h2 id="dress-evidence-title">教师着装证据 · 核辐射物理及探测学·第三章原子核的衰变</h2><button class="goal-evidence-close" type="button" aria-label="关闭教师着装证据">×</button></header>
      <div class="dress-evidence-content"><img alt="本节课教师着装截图" src="assets/teacher-dress-chapter3.jpg"><div class="dress-evidence-error" role="status" hidden><strong>当前课程教师着装截图暂不可用</strong><p>教师着装结论为A级（10分）。</p></div></div>
    </aside>`);
  const drawer=document.querySelector('#dress-evidence-drawer');
  const backdrop=document.querySelector('.dress-evidence-backdrop');
  const image=drawer.querySelector('img');
  const error=drawer.querySelector('.dress-evidence-error');
  function handleImageError(){image.hidden=true;error.hidden=false;}
  image.addEventListener('error',handleImageError);
  if(image.complete&&!image.naturalWidth)handleImageError();
  let lastFocus=null;
  function open() {
    if(document.body.classList.contains('ai-drawer-open'))document.querySelector('.ai-drawer-close')?.click();
    lastFocus=document.activeElement;
    drawer.hidden=false;backdrop.hidden=false;drawer.removeAttribute('inert');drawer.setAttribute('aria-hidden','false');document.body.classList.add('dress-evidence-open');
    drawer.querySelector('.goal-evidence-close').focus();
  }
  function close() {
    drawer.hidden=true;backdrop.hidden=true;drawer.setAttribute('inert','');drawer.setAttribute('aria-hidden','true');document.body.classList.remove('dress-evidence-open');
    if(lastFocus instanceof HTMLElement&&lastFocus.isConnected)lastFocus.focus();
  }
  drawer.querySelector('.goal-evidence-close').addEventListener('click',close);
  backdrop.addEventListener('click',close);
  drawer.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();close();}});
  return open;
}

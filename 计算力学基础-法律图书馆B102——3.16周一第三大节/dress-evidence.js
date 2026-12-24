export function initDressEvidenceDrawer() {
  document.body.insertAdjacentHTML('beforeend',`<button class="dress-evidence-backdrop" type="button" aria-label="关闭教师着装截图" tabindex="-1" hidden></button>
    <aside class="goal-evidence-drawer dress-evidence-drawer" id="dress-evidence-drawer" role="dialog" aria-modal="true" aria-labelledby="dress-evidence-title" aria-hidden="true" tabindex="-1" inert hidden>
      <header class="goal-evidence-header"><h2 id="dress-evidence-title">教师着装</h2><button class="goal-evidence-close" type="button" aria-label="关闭教师着装截图">×</button></header>
      <div class="dress-evidence-content">
        <img id="dress-evidence-img" src="assets/recording-teacher-bending-moment.jpg" alt="教师全景：教师在计算力学基础弯矩图课堂授课" width="1920" height="1080">
        <p class="dress-evidence-caption">本节课教师着装规范度 10 分，教师穿着得体且规范，着装证据含教师全景截图。</p>
        <div class="dress-evidence-error" role="status" hidden><strong>教师着装截图暂时无法加载</strong><p>本节课教师着装规范度 10 分，教师穿着得体且规范。</p></div>
      </div>
    </aside>`);
  const drawer=document.querySelector('#dress-evidence-drawer');
  const backdrop=document.querySelector('.dress-evidence-backdrop');
  const img=drawer.querySelector('#dress-evidence-img');
  const caption=drawer.querySelector('.dress-evidence-caption');
  const errorBox=drawer.querySelector('.dress-evidence-error');
  let lastFocus=null;
  img.addEventListener('error',()=>{img.hidden=true;caption.hidden=true;errorBox.hidden=false;});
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
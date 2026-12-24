export function initDressEvidenceDrawer() {
  document.body.insertAdjacentHTML('beforeend',`<button class="dress-evidence-backdrop" type="button" aria-label="关闭教师着装截图" tabindex="-1" hidden></button>
    <aside class="goal-evidence-drawer dress-evidence-drawer" id="dress-evidence-drawer" role="dialog" aria-modal="true" aria-labelledby="dress-evidence-title" aria-hidden="true" tabindex="-1" inert hidden>
      <header class="goal-evidence-header"><h2 id="dress-evidence-title">教师着装 · 核辐射物理及探测学·第八章气体电离探测器</h2><button class="goal-evidence-close" type="button" aria-label="关闭教师着装截图">×</button></header>
      <div class="dress-evidence-content"><img src="assets/teacher-dress-ch8.jpg" alt="课堂视频截图：教师在核辐射物理及探测学第八章气体电离探测器课堂授课" width="1280" height="720"><div class="dress-evidence-error" role="status" hidden><strong>图片资源加载失败</strong><p>本课程教师着装截图（teacher-dress-ch8.jpg）暂时无法显示，请检查网络连接或刷新页面后重试。</p></div><p class="dress-evidence-note">图片说明：核辐射物理及探测学第八章气体电离探测器课堂教师全景截图。着装结论：着装规范度 10，教师穿着得体且规范；着装档位为 A。</p></div>
    </aside>`);
  const drawer=document.querySelector('#dress-evidence-drawer');
  const backdrop=document.querySelector('.dress-evidence-backdrop');
  // §18：图片加载失败时显示明确的资源错误状态，不得静默显示空白。
  const dressImg=drawer.querySelector('.dress-evidence-content img');
  const dressError=drawer.querySelector('.dress-evidence-error');
  const showDressError=()=>{dressImg.hidden=true;dressError.hidden=false;};
  if(dressImg.complete&&dressImg.naturalHeight===0)showDressError();
  else dressImg.addEventListener('error',showDressError);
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
export function initDressEvidenceDrawer() {
  document.body.insertAdjacentHTML('beforeend',`<button class="dress-evidence-backdrop" type="button" aria-label="关闭教师着装截图" tabindex="-1" hidden></button>
    <aside class="goal-evidence-drawer dress-evidence-drawer" id="dress-evidence-drawer" role="dialog" aria-modal="true" aria-labelledby="dress-evidence-title" aria-hidden="true" tabindex="-1" inert hidden>
      <header class="goal-evidence-header"><h2 id="dress-evidence-title">教师着装</h2><button class="goal-evidence-close" type="button" aria-label="关闭教师着装截图">×</button></header>
      <div class="dress-evidence-content"><img src="https://kdl-edge.ke.seewo.com/kindlink/resource-proxy/MTcyLjIwLjEyNy4xNjk/aHR0cDovLzE3Mi4yMC4xMjcuMTY5L3N0b3JhZ2Uvc3RvcmUtcHViLzIwMjYxMjIyL2xpdmUtZWRnZS8wLTAwLzIvMGQyZTAyZTcwNDJjNGE1OGE1Zjk5YTM0ZWY0YmVmMDIuanBn.jpg" alt="课堂视频截图：数字电子技术基础（汇文楼128）课堂教师着装画面" width="1280" height="720"></div>
    </aside>`);
  const drawer=document.querySelector('#dress-evidence-drawer');
  const backdrop=document.querySelector('.dress-evidence-backdrop');
  const dressContent=drawer.querySelector('.dress-evidence-content');
  const dressImg=dressContent.querySelector('img');
  // §18：图片加载失败时显示明确的资源错误状态，不得静默显示空白
  const showDressError=()=>{dressContent.innerHTML='<div class="dress-evidence-error" role="status"><strong>图片资源加载失败</strong><p>本课程教师着装截图暂时无法显示，请检查网络连接或刷新页面后重试。</p></div>';};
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

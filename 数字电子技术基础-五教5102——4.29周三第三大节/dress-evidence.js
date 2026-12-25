export function initDressEvidenceDrawer() {
  document.body.insertAdjacentHTML('beforeend',`<button class="dress-evidence-backdrop" type="button" aria-label="关闭教师着装截图" tabindex="-1" hidden></button>
    <aside class="goal-evidence-drawer dress-evidence-drawer" id="dress-evidence-drawer" role="dialog" aria-modal="true" aria-labelledby="dress-evidence-title" aria-hidden="true" tabindex="-1" inert hidden>
      <header class="goal-evidence-header"><h2 id="dress-evidence-title">教师着装</h2><button class="goal-evidence-close" type="button" aria-label="关闭教师着装截图">×</button></header>
      <div class="dress-evidence-content"><img id="dress-evidence-img" src="https://kdl-edge.ke.seewo.com/kindlink/resource-proxy/MTcyLjIwLjEyNy4xNjk/aHR0cDovLzE3Mi4yMC4xMjcuMTY5L3N0b3JhZ2Uvc3RvcmUtcHViLzIwMjYxMjIzL2xpdmUtZWRnZS8wLTAwLzIvMWE1NTFhZTM1NzRhNDMyOThjMDUwZGQwMjEyNzFmNDIuanBn.jpg" alt="原始报告教师着装证据截图" width="1920" height="1080"><p class="dress-evidence-note" style="margin:12px 0 0;font-size:13px;line-height:1.6;color:#8490a0;">教师着装规范、得体。</p></div>
    </aside>`);
  const drawer=document.querySelector('#dress-evidence-drawer');
  const backdrop=document.querySelector('.dress-evidence-backdrop');
  drawer.querySelector('#dress-evidence-img').addEventListener('error',()=>{
    drawer.querySelector('.dress-evidence-content').innerHTML='<div role="status" style="padding:48px 24px;text-align:center;color:#8490a0;font-size:14px;line-height:1.6;">教师着装截图资源加载失败。<br>请检查本课堂图片资源后重试。</div>';
  },{once:true});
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

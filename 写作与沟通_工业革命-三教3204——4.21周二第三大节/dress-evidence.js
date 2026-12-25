import {attitudeData} from './attitude-data.js?v=421copy2';

export function initDressEvidenceDrawer() {
  // §18：图片说明与着装结论取自当前课程数据；本课程无教师全景截图可用，按指令 §四.12 显示无信号占位图。
  const dressDetail=attitudeData.basics.find(item=>item.label.includes('着装'))?.detail||'';
  document.body.insertAdjacentHTML('beforeend',`<button class="dress-evidence-backdrop" type="button" aria-label="关闭教师着装截图" tabindex="-1" hidden></button>
    <aside class="goal-evidence-drawer dress-evidence-drawer" id="dress-evidence-drawer" role="dialog" aria-modal="true" aria-labelledby="dress-evidence-title" aria-hidden="true" tabindex="-1" inert hidden>
      <header class="goal-evidence-header"><h2 id="dress-evidence-title">教师着装</h2><button class="goal-evidence-close" type="button" aria-label="关闭教师着装截图">×</button></header>
      <div class="dress-evidence-content"><img src="https://kdl-edge.ke.seewo.com/kindlink/resource-proxy/MTcyLjIwLjEyNy4xNjk/aHR0cDovLzE3Mi4yMC4xMjcuMTY5L3N0b3JhZ2Uvc3RvcmUtcHViLzIwMjYxMjIxL2xpdmUtZWRnZS8wLTAwLzIvNjBlNDc4MjY2ZTNlNDhkYWE5YjNhMzNiODk1OGQzNTQuanBn.jpg" alt="《写作与沟通：工业革命》课堂教师全景" width="1280" height="720"><p class="dress-evidence-error" hidden>本节课教师全景截图加载失败。</p><p class="dress-evidence-note">${dressDetail}</p></div>
    </aside>`);
  const drawer=document.querySelector('#dress-evidence-drawer');
  const backdrop=document.querySelector('.dress-evidence-backdrop');
  // §18：图片加载失败时显示明确的资源错误状态，不得静默显示空白。
  const img=drawer.querySelector('.dress-evidence-content img');
  img.addEventListener('error',()=>{img.hidden=true;drawer.querySelector('.dress-evidence-error').hidden=false;});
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
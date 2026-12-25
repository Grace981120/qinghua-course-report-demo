import {attitudeData} from './attitude-data.js?v=mmss-20261225';

export function initDressEvidenceDrawer() {
  // §18：图片说明与着装结论取自当前课程数据；本课程无教师全景截图可用，按指令 §四.12 显示无信号占位图。
  const dressDetail=attitudeData.basics.find(item=>item.label.includes('着装'))?.detail||'';
  document.body.insertAdjacentHTML('beforeend',`<button class="dress-evidence-backdrop" type="button" aria-label="关闭教师着装截图" tabindex="-1" hidden></button>
    <aside class="goal-evidence-drawer dress-evidence-drawer" id="dress-evidence-drawer" role="dialog" aria-modal="true" aria-labelledby="dress-evidence-title" aria-hidden="true" tabindex="-1" inert hidden>
      <header class="goal-evidence-header"><h2 id="dress-evidence-title">教师着装</h2><button class="goal-evidence-close" type="button" aria-label="关闭教师着装截图">×</button></header>
      <div class="dress-evidence-content"><img src="assets/recording-no-signal.png" alt="《写作与沟通：工业革命》课堂教师全景（无信号占位图）" width="1280" height="720"><p class="dress-evidence-error" hidden>教师着装截图资源加载失败：assets/recording-no-signal.png 缺失或无法读取，请检查课程资源。</p><p class="dress-evidence-note">图片说明：《写作与沟通：工业革命》课堂（2026-12-21 12:12–13:52），本课程无教师全景截图可用，按规则显示无信号占位图。着装结论：${dressDetail}</p></div>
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
import {effectTime} from './effect-data.js?v=effect-summary-20261208';

const sampleTimes={
  '看手机':[581,1890,3015,6250,8100],
  '吃东西':[2160,7560],
  '睡觉':[],
  '随意走动':[780,2460,3420,5160,6720,8340],
  '交头接耳':[5640],
  '吸烟':[]
};
const order=['看手机','吃东西','睡觉','随意走动','交头接耳','吸烟'];
const photos={
  '看手机':Array.from({length:5},(_,index)=>`assets/smart-health/anomaly-phone-${index+1}.jpg`),
  '吃东西':Array.from({length:2},(_,index)=>`assets/smart-health/anomaly-food-${index+1}.jpg`),
  '随意走动':Array.from({length:6},(_,index)=>`assets/smart-health/anomaly-walk-${index+1}.jpg`),
  '交头接耳':['assets/smart-health/anomaly-talk-1.jpg']
};
const fallbackPhoto='assets/smart-health/effect-student-overview.jpg';
const photoIcon='<svg viewBox="0 0 20 20" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M3 3h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm0 2v8l3.2-3.2a1 1 0 0 1 1.4 0L10 12.2l2.4-2.4a1 1 0 0 1 1.4 0L17 13V5H3Z"/></svg>';

export function initEffectAnomalyEvidenceDrawer({anomalies}){
  const items=order.map(name=>anomalies.find(item=>item.name===name)).filter(Boolean);
  const panels=items.map((item,index)=>`<section class="effect-anomaly-panel" id="effect-anomaly-panel-${index}" role="tabpanel" aria-labelledby="effect-anomaly-tab-${index}" ${index?'hidden':''}>${(sampleTimes[item.name]||[]).length?sampleTimes[item.name].map((time,eventIndex)=>`<button type="button" class="effect-anomaly-record${eventIndex===0?' is-active':''}" data-anomaly-item="${index}" data-anomaly-event="${eventIndex}" aria-label="查看 ${effectTime(time)} 的${item.name}截图">${photoIcon}<time>${effectTime(time)}</time><span>1人${item.name}</span></button>`).join(''):`<p class="effect-anomaly-empty">本课未记录${item.name}行为。</p>`}</section>`).join('');
  document.body.insertAdjacentHTML('beforeend',`<button class="goal-evidence-backdrop effect-anomaly-backdrop" type="button" aria-label="关闭学生异常行为详情" tabindex="-1" hidden></button>
    <aside class="goal-evidence-drawer effect-anomaly-drawer" role="dialog" aria-modal="true" aria-labelledby="effect-anomaly-title" aria-hidden="true" tabindex="-1" inert hidden>
      <header class="goal-evidence-header"><h2 id="effect-anomaly-title">学生异常行为</h2><button class="goal-evidence-close" type="button" aria-label="关闭学生异常行为详情">×</button></header>
      <div class="goal-evidence-media effect-anomaly-media"><img class="effect-anomaly-image" src="${fallbackPhoto}" alt="学生异常行为课堂截图"></div>
      <div class="goal-evidence-tabs effect-anomaly-tabs" role="tablist" aria-label="学生异常行为类型">${items.map((item,index)=>`<button type="button" role="tab" id="effect-anomaly-tab-${index}" data-anomaly-tab="${index}" aria-controls="effect-anomaly-panel-${index}" aria-selected="${index===0}" tabindex="${index===0?0:-1}">${item.name}</button>`).join('')}</div>
      <div class="goal-evidence-content effect-anomaly-content">${panels}</div>
    </aside>`);
  const drawer=document.querySelector('.effect-anomaly-drawer');
  const backdrop=document.querySelector('.effect-anomaly-backdrop');
  const image=drawer.querySelector('.effect-anomaly-image');
  const content=drawer.querySelector('.effect-anomaly-content');
  let lastFocus=null,activeTab=0;
  function selectPhoto(index,eventIndex=0){
    const item=items[index];if(!item)return;
    image.src=photos[item.name]?.[eventIndex]||fallbackPhoto;
    image.alt=(sampleTimes[item.name]?.[eventIndex]===undefined?`${item.name}行为课堂截图`:`${effectTime(sampleTimes[item.name][eventIndex])} ${item.name}行为课堂截图`);
    drawer.querySelectorAll('.effect-anomaly-record').forEach(record=>record.classList.toggle('is-active',Number(record.dataset.anomalyItem)===index&&Number(record.dataset.anomalyEvent)===eventIndex));
  }
  function selectTab(index,focus=false){if(!items[index])return;activeTab=index;drawer.querySelectorAll('[data-anomaly-tab]').forEach((tab,tabIndex)=>{const selected=tabIndex===index;tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected?0:-1;drawer.querySelector(`#effect-anomaly-panel-${tabIndex}`).hidden=!selected;if(selected&&focus)tab.focus();});selectPhoto(index);content.scrollTop=0;}
  function open(name='看手机'){
    const index=Math.max(0,items.findIndex(item=>item.name===name));
    document.querySelector('.goal-evidence-drawer:not([hidden]) .goal-evidence-close')?.click();
    document.querySelector('.ai-drawer-open .ai-drawer-close')?.click();
    lastFocus=document.activeElement;drawer.hidden=false;backdrop.hidden=false;drawer.inert=false;drawer.setAttribute('aria-hidden','false');document.body.classList.add('effect-anomaly-open');
    selectTab(index);
    drawer.querySelector('.goal-evidence-close').focus();
  }
  function close(){drawer.hidden=true;backdrop.hidden=true;drawer.inert=true;drawer.setAttribute('aria-hidden','true');document.body.classList.remove('effect-anomaly-open');if(lastFocus instanceof HTMLElement&&lastFocus.isConnected)lastFocus.focus();}
  drawer.addEventListener('click',event=>{const button=event.target.closest('button');if(!button)return;if(button.classList.contains('goal-evidence-close'))return close();if(button.dataset.anomalyTab!==undefined){selectTab(Number(button.dataset.anomalyTab));return;}if(button.dataset.anomalyEvent!==undefined)selectPhoto(Number(button.dataset.anomalyItem),Number(button.dataset.anomalyEvent));});
  drawer.querySelector('.effect-anomaly-tabs').addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?items.length-1:(activeTab+(event.key==='ArrowRight'?1:-1)+items.length)%items.length;selectTab(next,true);});
  backdrop.addEventListener('click',close);
  drawer.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();close();return;}if(event.key!=='Tab')return;const focusable=[...drawer.querySelectorAll('button:not([disabled])')].filter(node=>node.offsetParent!==null);if(event.shiftKey&&document.activeElement===focusable[0]){event.preventDefault();focusable.at(-1).focus();}else if(!event.shiftKey&&document.activeElement===focusable.at(-1)){event.preventDefault();focusable[0].focus();}});
  return open;
}

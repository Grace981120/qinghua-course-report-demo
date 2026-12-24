const dimensionNames={attitude:'教学态度',content:'教学内容',method:'教学方法',literacy:'教学素养',effect:'教学效果'};
  const literacyTargets=['literacy-values','literacy-critical','literacy-communication','literacy-collaboration','literacy-advanced'];
const safe=value=>String(value).replace(/[&<>"']/g,character=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));

export function initReportSectionNav({navigate}) {
  document.body.insertAdjacentHTML('beforeend',`<aside class="report-section-nav" aria-label="指标目录" hidden>
    <nav class="report-section-nav-list" id="report-section-nav-list" aria-label="当前维度指标"></nav>
  </aside>`);
  const nav=document.querySelector('.report-section-nav');
  const list=nav.querySelector('.report-section-nav-list');
  let currentPage='';
  let items=[];
  const getItems=page=>{
    const root=document.getElementById(page);
    const overview=root.querySelector(':scope > section.card[id]');
    const targets=page==='literacy'?literacyTargets.map(id=>document.getElementById(id)):[...root.querySelectorAll(':scope > section.card.section[id]')];
    return [overview,...targets].filter(Boolean).map((target,index)=>({id:target.id,target,label:index===0?'概览':(document.getElementById(target.getAttribute('aria-labelledby'))||target.querySelector('h2,h3'))?.textContent.trim()||target.id}));
  };
  function position() {
    if(nav.hidden)return;
    const left=document.querySelector('.topbar-brand-logo')?.getBoundingClientRect().left??12;
    nav.classList.add('is-compact');
    nav.style.left=`${Math.max(12,left)}px`;
  }
  function updateActive() {
    if(nav.hidden||!items.length)return;
    let active=items[0].id;
    const threshold=Math.max(156,(document.querySelector('.topbar')?.offsetHeight||0)+48);
    for(const item of items){if(item.target.getBoundingClientRect().top<=threshold)active=item.id;else break;}
    list.querySelectorAll('a').forEach(link=>{const selected=link.hash===`#${active}`;link.classList.toggle('is-active',selected);if(selected)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
  }
  function sync(page) {
    if(!dimensionNames[page]){nav.hidden=true;currentPage='';return;}
    nav.hidden=false;
    if(currentPage!==page){
      currentPage=page;
      items=getItems(page);
      nav.setAttribute('aria-label',`${dimensionNames[page]}指标目录`);
      list.innerHTML=items.map(item=>`<a href="#${item.id}" aria-label="跳转到${safe(item.label)}"><span>${safe(item.label)}</span></a>`).join('');
      nav.classList.remove('is-expanded');
    }
    position();updateActive();
  }
  list.addEventListener('click',event=>{
    const link=event.target.closest('a[href^="#"]');
    if(!link)return;
    event.preventDefault();event.stopPropagation();
    if(nav.classList.contains('is-compact')&&matchMedia('(hover: none)').matches&&!nav.classList.contains('is-expanded')){nav.classList.add('is-expanded');return;}
    nav.classList.remove('is-expanded');
    navigate(link.getAttribute('href'));
  });
  nav.addEventListener('pointerleave',event=>{if(event.pointerType!=='touch')nav.classList.remove('is-expanded');});
  nav.addEventListener('focusout',event=>{if(!nav.contains(event.relatedTarget))nav.classList.remove('is-expanded');});
  document.addEventListener('pointerdown',event=>{if(!nav.contains(event.target))nav.classList.remove('is-expanded');});
  window.addEventListener('scroll',updateActive,{passive:true});
  window.addEventListener('resize',()=>{position();updateActive();},{passive:true});
  new ResizeObserver(position).observe(document.querySelector('.report-shell'));
  return {sync,updateActive};
}

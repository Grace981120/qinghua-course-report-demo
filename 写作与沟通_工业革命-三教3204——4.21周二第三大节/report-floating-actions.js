const storageKey = 'classroom-report-text-edits-v1';
const pages = ['overview','attitude','content','method','literacy','effect'];
const pageTitles = {attitude:'教学态度',content:'教学内容',method:'教学方法',literacy:'教学素养',effect:'教学效果'};
const originals = new Map();
let edits = {};

try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
  if (saved && typeof saved === 'object' && !Array.isArray(saved)) edits = saved;
} catch { /* The report remains editable for this visit. */ }

function editableNodes(page) {
  const root = document.getElementById(page);
  if (!root) return [];
  const selector = page === 'overview'
    ? '.overview-insight-item p'
    : '.attitude-summary-intro p, .attitude-insight p';
  return [...root.querySelectorAll(selector)];
}

function itemKey(page,index) { return `${page}:${index}`; }
function itemLabel(node,index) {
  if (node.closest('.attitude-summary-intro')) {
    const page = node.closest('main')?.id;
    return `${String(index+1).padStart(2,'0')} · ${pageTitles[page] || '维度概况'}`;
  }
  const heading = node.closest('article')?.querySelector('h4') || node.closest('section')?.querySelector('h1,h2,h3');
  return `${String(index+1).padStart(2,'0')} · ${heading?.textContent?.trim() || '报告内容'}`;
}
function persist(toast) {
  try { localStorage.setItem(storageKey,JSON.stringify(edits)); }
  catch { toast('修改已应用，本次访问内有效'); }
}

export function getReportTextEdits() { return {...edits}; }

export function initReportFloatingActions({openDialog,toast}) {
  pages.forEach(page=>editableNodes(page).forEach((node,index)=>{
    const key = itemKey(page,index);
    originals.set(key,node.textContent);
    if (typeof edits[key] === 'string') node.textContent = edits[key];
  }));

  window.addEventListener('scroll',syncBackToTopVisibility,{passive:true});
  window.addEventListener('resize',syncBackToTopVisibility);
  syncBackToTopVisibility();

  document.addEventListener('click',event=>{
    if (!event.target.closest('[data-action="edit-report"]')) return;
    const page = pages.find(id=>!document.getElementById(id).hidden);
    const nodes = editableNodes(page);
    if (!nodes.length) { toast('当前页面暂无可修改的文字'); return; }
    const options = nodes.map((node,index)=>`<option value="${index}">${itemLabel(node,index).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}</option>`).join('');
    openDialog('修改报告',`<form id="report-edit-form"><label class="report-edit-field" for="report-edit-target">选择内容<select id="report-edit-target">${options}</select></label><label class="report-edit-field" for="report-edit-text">报告文字<textarea id="report-edit-text" maxlength="2000" required></textarea></label><div class="dialog-actions"><button type="button" class="secondary-button" id="report-edit-restore">恢复原文</button><button type="submit" class="primary-button">保存修改</button></div></form>`,'报告编辑');
    const form = document.getElementById('report-edit-form');
    const select = document.getElementById('report-edit-target');
    const textarea = document.getElementById('report-edit-text');
    const sync = () => { textarea.value = nodes[Number(select.value)].textContent; };
    select.addEventListener('change',sync);
    sync();
    form.addEventListener('submit',submitEvent=>{
      submitEvent.preventDefault();
      const value = textarea.value.trim();
      if (!value) { textarea.focus(); return; }
      const index = Number(select.value);
      const key = itemKey(page,index);
      nodes[index].textContent = value;
      if (value === originals.get(key)) delete edits[key]; else edits[key] = value;
      persist(toast);
      document.getElementById('detail-dialog').close();
      toast('报告文字已修改');
    });
    document.getElementById('report-edit-restore').addEventListener('click',()=>{
      const index = Number(select.value);
      const key = itemKey(page,index);
      nodes[index].textContent = originals.get(key);
      delete edits[key];
      persist(toast);
      textarea.value = originals.get(key);
      toast('已恢复原文');
    });
  });
}

function syncBackToTopVisibility() {
  const button = document.querySelector('#report-floating-actions [data-action="back-to-top"]');
  if (!button) return;
  button.hidden = window.scrollY <= window.innerHeight;
}

export function setReportFloatingActionsPage(page) {
  const toolbar = document.getElementById('report-floating-actions');
  toolbar.hidden = !pages.includes(page);
  toolbar.inert = toolbar.hidden;
  toolbar.querySelector('[data-action="edit-report"]').hidden = page === 'recording';
  syncBackToTopVisibility();
}

(() => {
  const overflowDemo = document.querySelector('.ds-overflow-demo');
  overflowDemo.querySelector('.content-examples').innerHTML = Array.from({length:7}, (_, index) => `<button class="content-example" type="button"><span class="content-time"><img src="assets/figma/content-img.svg" alt=""><time>${String(10 + index).padStart(2, '0')}:00</time></span><span>课堂证据 ${index + 1}</span></button>`).join('');
  import('./evidence-list-overflow.js?v=dz132830-20261225-r10').then(({initEvidenceListOverflow}) => initEvidenceListOverflow(overflowDemo));
  const rootStyle = getComputedStyle(document.documentElement);
  document.querySelectorAll('[data-token]').forEach(item => {
    const value = rootStyle.getPropertyValue(item.dataset.token).trim();
    item.querySelector('i').style.background = value;
    item.querySelector('.ds-value').textContent = value || '未定义';
  });
  document.querySelectorAll('[data-type-sample]').forEach(sample => {
    const style = getComputedStyle(sample);
    const family = style.fontFamily.split(',')[0].replaceAll('"', '').replaceAll("'", '');
    sample.parentElement.querySelector('.ds-type-value').textContent = `${style.fontSize} / ${style.lineHeight} · ${style.fontWeight} · ${family}`;
  });

  const dialog = document.getElementById('detail-dialog');
  const body = document.getElementById('dialog-body');
  const title = document.getElementById('dialog-title');
  const eyebrow = document.getElementById('dialog-eyebrow');
  const tabs = document.getElementById('dialog-header-tabs');
  const evidenceDrawer = document.getElementById('ds-evidence-drawer');
  const evidenceBackdrop = document.querySelector('.goal-evidence-backdrop');
  const aiDrawer = document.getElementById('ds-ai-drawer');
  let returnFocus = null;

  const rubricNames = ['教学态度', '教学内容', '教学方法', '教学素养', '教学效果'];
  const rubricScores = ['92.1', '98.2', '82.1', '95.1', '93.8'];
  function renderRubric(index) {
    tabs.querySelectorAll('button').forEach((tab, i) => tab.setAttribute('aria-selected', String(i === index)));
    body.innerHTML = `<div class="rubric-dimension-summary"><div><h3>${rubricNames[index]}</h3><p>观测点结构样例 2 项 · 维度权重示意</p></div><div class="rubric-dimension-score"><strong>${rubricScores[index]}</strong><span>/ 100 分</span></div></div><div class="rubric-point-grid"><article class="rubric-point-card"><div class="rubric-point-head"><div><span class="rubric-point-index">观测点 01</span><h4>课堂表现</h4></div><div class="rubric-point-score"><strong>24.1</strong><span> / 25 分</span></div></div><div class="rubric-point-fields"><div><span>课堂表现</span><p>通过课程片段观察与记录。</p></div><div><span>匹配标准</span><p>结合证据判断目标达成情况。</p></div></div><div class="rubric-point-footer"><span class="rubric-status">清晰</span></div></article><article class="rubric-point-card"><div class="rubric-point-head"><div><span class="rubric-point-index">观测点 02</span><h4>分析建议</h4></div><div class="rubric-point-score is-below"><strong>21.8</strong><span> / 25 分</span></div></div><div class="rubric-point-fields"><div><span>课堂表现</span><p>仍需补充学生过程记录。</p></div><div><span>匹配标准</span><p>建议结合学生产出继续核验。</p></div></div><div class="rubric-point-footer"><span class="rubric-status is-attention">待深化</span></div></article></div><p class="rubric-note">此处仅展示弹窗结构与视觉状态，分数为界面样例。</p>`;
  }
  function openDialog(kind, trigger) {
    returnFocus = trigger;
    const rubric = kind === 'rubric';
    dialog.classList.toggle('rubric-dialog', rubric);
    tabs.hidden = !rubric;
    if (rubric) {
      dialog.removeAttribute('aria-labelledby');
      dialog.setAttribute('aria-label', '观测点评分弹窗');
      tabs.innerHTML = rubricNames.map((name, i) => `<button type="button" data-rubric-index="${i}" aria-selected="${i === 0}">${name} <strong>${rubricScores[i]}</strong></button>`).join('');
      renderRubric(0);
    } else {
      dialog.removeAttribute('aria-label');
      dialog.setAttribute('aria-labelledby', 'dialog-title');
      tabs.innerHTML = '';
      eyebrow.textContent = '教学素养 / 课堂证据';
      title.textContent = '思政元素讲授的丰富性';
      body.innerHTML = '<div class="content-evidence-time"><img src="assets/figma/content-img.svg" width="14" height="14" alt=""><time>09:21</time><span>课堂时间点</span></div><h3>课堂记录</h3><p class="ds-dialog-copy">尊重专业差异，开展跨学科合作。</p><div class="dialog-note">当前普通详情弹窗的宽度、头部、正文和说明区样式。</div>';
    }
    dialog.showModal();
  }
  function closeEvidence() {
    evidenceDrawer.hidden = true;
    evidenceBackdrop.hidden = true;
    document.body.classList.remove('goal-evidence-open');
    returnFocus?.focus();
  }
  function openEvidence(trigger) {
    returnFocus = trigger;
    evidenceDrawer.hidden = false;
    evidenceBackdrop.hidden = false;
    document.body.classList.add('goal-evidence-open');
    evidenceDrawer.querySelector('.goal-evidence-close').focus();
  }
  function closeAi() {
    document.body.classList.remove('ai-drawer-open');
    aiDrawer.setAttribute('aria-hidden', 'true');
    aiDrawer.setAttribute('inert', '');
    returnFocus?.focus();
  }
  function openAi(trigger) {
    returnFocus = trigger;
    document.body.classList.add('ai-drawer-open');
    aiDrawer.setAttribute('aria-hidden', 'false');
    aiDrawer.removeAttribute('inert');
    aiDrawer.querySelector('.ai-drawer-close').focus();
  }
  document.addEventListener('click', event => {
    const open = event.target.closest('[data-open]');
    if (open) {
      if (open.dataset.open === 'dialog' || open.dataset.open === 'rubric') openDialog(open.dataset.open, open);
      if (open.dataset.open === 'evidence') openEvidence(open);
      if (open.dataset.open === 'ai') openAi(open);
      return;
    }
    const demoTab = event.target.closest('[data-demo-tab]');
    if (demoTab) { demoTab.parentElement.querySelectorAll('[data-demo-tab]').forEach(item => item.setAttribute('aria-selected', String(item === demoTab))); return; }
    const series = event.target.closest('[data-demo-series]');
    if (series) { const selected = series.getAttribute('aria-pressed') !== 'true'; series.setAttribute('aria-pressed', String(selected)); series.classList.toggle('selected', selected); return; }
    if (event.target.closest('[data-demo-toast]')) { const toast = document.getElementById('ds-toast'); toast.textContent = '这是报告当前的提示反馈样式'; toast.classList.add('show'); clearTimeout(toast.hideTimer); toast.hideTimer = setTimeout(() => toast.classList.remove('show'), 2600); return; }
    const tab = event.target.closest('[data-rubric-index]');
    if (tab) { renderRubric(Number(tab.dataset.rubricIndex)); return; }
    if (event.target.closest('[data-close-dialog]') || event.target === dialog) dialog.close();
    if (event.target.closest('[data-close-evidence]')) closeEvidence();
    if (event.target.closest('[data-close-ai]')) closeAi();
  });
  dialog.addEventListener('close', () => returnFocus?.focus());
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (!evidenceDrawer.hidden) closeEvidence();
    if (document.body.classList.contains('ai-drawer-open')) closeAi();
  });

  const links = [...document.querySelectorAll('.ds-sidebar a')];
  const sections = links.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
    if (!visible) return;
    links.forEach(link => link.setAttribute('aria-current', String(link.hash === `#${visible.target.id}`)));
  }, { rootMargin: '-90px 0px -65% 0px' });
  sections.forEach(section => observer.observe(section));
})();

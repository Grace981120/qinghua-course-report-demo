const VISIBLE_ROWS = 5;

export function initEvidenceListOverflow(root) {
  root.querySelectorAll('.content-detail-card .content-examples').forEach(list => {
    const rows = [...list.children].filter(row => row.classList.contains('content-example'));
    if (rows.length <= VISIBLE_ROWS) return;
    rows.slice(VISIBLE_ROWS).forEach(row => { row.hidden = true; });
    list.insertAdjacentHTML('beforeend', '<button class="content-examples-more" type="button" aria-expanded="false">查看更多</button>');
  });

  root.addEventListener('click', event => {
    const button = event.target.closest('.content-examples-more');
    if (!button || !root.contains(button)) return;
    const expanded = button.getAttribute('aria-expanded') !== 'true';
    button.parentElement.querySelectorAll('.content-example').forEach((row, index) => {
      if (index >= VISIBLE_ROWS) row.hidden = !expanded;
    });
    button.setAttribute('aria-expanded', String(expanded));
    button.textContent = expanded ? '收起' : '查看更多';
  });
}

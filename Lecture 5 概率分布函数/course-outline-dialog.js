export function initCourseOutlineDialog() {
  const trigger = document.getElementById('course-outline-trigger');
  const dialog = document.getElementById('course-outline-dialog');
  if (!trigger || !dialog) return;
  const viewer = document.getElementById('course-outline-viewer');
  const zoomLabel = document.getElementById('course-outline-zoom');
  const tabs = [...dialog.querySelectorAll('[role="tab"]')];
  let zoom = 100;

  function selectTab(index, focus = false) {
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
    });
    if (focus) tabs[index].focus();
  }

  trigger.addEventListener('click', () => {
    selectTab(0);
    dialog.showModal();
  });
  dialog.querySelector('[data-outline-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  tabs.forEach((tab, index) => tab.addEventListener('click', () => selectTab(index)));
  dialog.querySelector('[role="tablist"]').addEventListener('keydown', event => {
    const keys = {ArrowLeft: -1, ArrowRight: 1, Home: -Infinity, End: Infinity};
    if (!(event.key in keys)) return;
    event.preventDefault();
    const current = tabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true');
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (current + keys[event.key] + tabs.length) % tabs.length;
    selectTab(next, true);
  });
  dialog.querySelectorAll('[data-outline-zoom]').forEach(button => button.addEventListener('click', () => {
    zoom = Math.max(75, Math.min(150, zoom + (button.dataset.outlineZoom === 'in' ? 25 : -25)));
    zoomLabel.textContent = `${zoom}%`;
    viewer.style.setProperty('--pdf-zoom', String(zoom / 100));
  }));
  dialog.querySelector('[data-outline-fullscreen]').addEventListener('click', () => {
    if (document.fullscreenElement === viewer) document.exitFullscreen();
    else viewer.requestFullscreen();
  });
}

(() => {
  const enhanced = new WeakSet();
  let open = null;
  let menuSerial = 0;

  function closeMenu() {
    if (!open) return;
    open.trigger.setAttribute('aria-expanded', 'false');
    open.trigger.removeAttribute('aria-controls');
    open.trigger.removeAttribute('aria-activedescendant');
    open.trigger.parentElement.classList.remove('ui-select-searching');
    open.searchInput?.remove();
    open.menu.remove();
    open = null;
  }

  function sync(select, trigger) {
    const selected = select.selectedOptions[0] || select.options[0];
    const label = selected?.textContent || '';
    if (trigger.textContent !== label) trigger.textContent = label;
    if (trigger.disabled !== select.disabled) trigger.disabled = select.disabled;
    trigger.classList.toggle('ui-select-placeholder', select.value === '' && ['类型', '条件', '参数'].includes(label));
    const wrapper = trigger.parentElement;
    wrapper?.classList.toggle('ui-select-has-value', select.value !== '' && [...select.options].some(option => option.value === ''));
    trigger.title = label;
  }

  function positionMenu() {
    if (!open) return;
    const rect = open.trigger.getBoundingClientRect();
    const availableBelow = window.innerHeight - rect.bottom - 8;
    const availableAbove = rect.top - 8;
    const above = availableBelow < 160 && availableAbove > availableBelow;
    const height = Math.min(264, Math.max(80, above ? availableAbove : availableBelow));
    open.menu.style.left = `${Math.max(8, Math.min(rect.left, window.innerWidth - rect.width - 8))}px`;
    open.menu.style.width = `${Math.max(rect.width, 106)}px`;
    open.menu.style.maxHeight = `${height}px`;
    open.menu.style.top = above ? `${Math.max(8, rect.top - Math.min(open.menu.scrollHeight, height) - 4)}px` : `${rect.bottom + 4}px`;
  }

  function visibleOptions(select) {
    const query = open?.searchInput?.value.trim().toLocaleLowerCase() || '';
    return [...select.options].filter(option =>
      !(option.value === '' && ['类型', '条件', '参数'].includes(option.textContent.trim())) &&
      (!query || option.textContent.toLocaleLowerCase().includes(query))
    );
  }

  function renderOptions() {
    if (!open) return;
    const { select, menu } = open;
    const options = visibleOptions(select);
    menu.replaceChildren();
    options.forEach((option, index) => {
      const item = document.createElement('div');
      item.className = 'ui-select-option';
      item.id = `${menu.id}-option-${index}`;
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', String(option.selected));
      item.setAttribute('aria-disabled', String(option.disabled));
      item.dataset.value = option.value;
      item.textContent = option.textContent;
      menu.append(item);
    });
    if (!options.length) {
      const empty = document.createElement('div');
      empty.className = 'ui-select-empty';
      empty.textContent = '暂无数据';
      menu.append(empty);
    }
    open.activeIndex = options.length ? Math.max(0, options.findIndex(option => option.selected && !option.disabled)) : -1;
    positionMenu();
    updateActive();
  }

  function updateActive() {
    if (!open) return;
    const items = [...open.menu.querySelectorAll('.ui-select-option')];
    items.forEach((item, index) => item.classList.toggle('ui-select-option-active', index === open.activeIndex));
    const active = items[open.activeIndex];
    if (active) {
      open.trigger.setAttribute('aria-activedescendant', active.id);
      active.scrollIntoView({ block: 'nearest' });
    }
  }

  function choose(value) {
    if (!open) return;
    const { select, trigger } = open;
    closeMenu();
    select.value = value;
    select.dispatchEvent(new Event('change', { bubbles: true }));
    if (select.isConnected) sync(select, trigger);
    if (trigger.isConnected) trigger.focus();
  }

  function moveActive(direction) {
    if (!open) return;
    const items = [...open.menu.querySelectorAll('.ui-select-option')];
    if (!items.length) return;
    let next = open.activeIndex;
    for (let step = 0; step < items.length; step++) {
      next = (next + direction + items.length) % items.length;
      if (items[next].getAttribute('aria-disabled') !== 'true') {
        open.activeIndex = next;
        updateActive();
        return;
      }
    }
  }

  function handleMenuKey(event) {
    if (!open) return;
    if (event.key === 'Escape') { event.preventDefault(); closeMenu(); return; }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      moveActive(event.key === 'ArrowDown' ? 1 : -1);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      const items = [...open.menu.querySelectorAll('.ui-select-option')];
      const order = event.key === 'Home' ? items : items.reverse();
      const item = order.find(option => option.getAttribute('aria-disabled') !== 'true');
      if (item) { open.activeIndex = [...open.menu.querySelectorAll('.ui-select-option')].indexOf(item); updateActive(); }
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const item = open.menu.querySelectorAll('.ui-select-option')[open.activeIndex];
      if (item?.getAttribute('aria-disabled') !== 'true') choose(item.dataset.value);
    }
  }

  function openMenu(select, trigger) {
    if (select.disabled) return;
    if (open?.select === select) { closeMenu(); return; }
    closeMenu();
    const menu = document.createElement('div');
    menu.className = 'ui-select-menu';
    menu.id = `ui-select-menu-${++menuSerial}`;
    menu.setAttribute('role', 'listbox');
    menu.setAttribute('aria-label', select.getAttribute('aria-label') || '选项');
    document.body.append(menu);
    open = { select, trigger, menu, activeIndex: 0 };
    trigger.setAttribute('aria-expanded', 'true');
    trigger.setAttribute('aria-controls', menu.id);
    const searchable = select.dataset.searchable === 'true' || (select.options.length > 8 && !select.closest('.pagination'));
    if (searchable) {
      const input = document.createElement('input');
      input.className = 'ui-select-search';
      input.type = 'search';
      input.autocomplete = 'off';
      input.setAttribute('aria-label', `搜索${select.getAttribute('aria-label') || '选项'}`);
      input.placeholder = select.value ? select.selectedOptions[0]?.textContent || '' : trigger.textContent;
      trigger.parentElement.append(input);
      trigger.parentElement.classList.add('ui-select-searching');
      open.searchInput = input;
      input.addEventListener('input', () => renderOptions());
      input.addEventListener('keydown', handleMenuKey);
      input.focus();
    }
    renderOptions();
    menu.addEventListener('click', event => {
      event.stopPropagation();
      const item = event.target.closest('.ui-select-option');
      if (item && item.getAttribute('aria-disabled') !== 'true') choose(item.dataset.value);
    });
  }

  function enhance(select) {
    if (enhanced.has(select)) return;
    enhanced.add(select);
    const wrapper = document.createElement('span');
    wrapper.className = 'ui-select';
    if (select.classList.contains('condition-field')) wrapper.classList.add('ui-select-field');
    if (select.classList.contains('condition-operator')) wrapper.classList.add('ui-select-operator');
    if (select.classList.contains('condition-value-select')) wrapper.classList.add('ui-select-value');
    if (select.id === 'college' || select.id === 'course-college') wrapper.classList.add('ui-select-college');
    if (['page-size', 'course-page-size', 'teacher-detail-page-size', 'course-detail-page-size'].includes(select.id)) wrapper.classList.add('ui-select-page-size');
    if (select.closest('.recording-speed')) wrapper.classList.add('ui-select-speed');
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'ui-select-trigger';
    trigger.setAttribute('role', 'combobox');
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-label', select.getAttribute('aria-label') || '选择选项');
    select.before(wrapper);
    wrapper.append(select, trigger);
    const clear = document.createElement('button');
    clear.type = 'button';
    clear.className = 'ui-select-clear';
    clear.setAttribute('aria-label', `清空${select.getAttribute('aria-label') || '选项'}`);
    clear.textContent = '×';
    wrapper.append(clear);
    select.classList.add('ui-select-native');
    select.tabIndex = -1;
    select.setAttribute('aria-hidden', 'true');
    sync(select, trigger);
    trigger.addEventListener('click', () => openMenu(select, trigger));
    clear.addEventListener('click', event => {
      event.stopPropagation();
      closeMenu();
      select.value = '';
      select.dispatchEvent(new Event('change', { bubbles: true }));
      sync(select, trigger);
      trigger.focus();
    });
    trigger.addEventListener('keydown', event => {
      if (['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', ' '].includes(event.key)) {
        event.preventDefault();
        if (!open || open.select !== select) {
          openMenu(select, trigger);
          if (event.key === 'Enter' || event.key === ' ') return;
        }
        if (open && !open.searchInput) handleMenuKey(event);
        if (open?.searchInput) open.searchInput.focus();
      } else if (event.key === 'Escape' && open?.select === select) {
        event.preventDefault();
        closeMenu();
      }
    });
    select.addEventListener('change', () => sync(select, trigger));
  }

  function scan() {
    if (open && !open.trigger.isConnected) closeMenu();
    document.querySelectorAll('select:not(.ui-select-native)').forEach(enhance);
    document.querySelectorAll('select.ui-select-native').forEach(select => {
      const trigger = select.parentElement?.querySelector('.ui-select-trigger');
      if (trigger) sync(select, trigger);
    });
  }

  function init() {
    scan();
    new MutationObserver(scan).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled'] });
    document.addEventListener('pointerdown', event => {
      if (open && !open.menu.contains(event.target) && !open.trigger.parentElement.contains(event.target)) closeMenu();
    }, true);
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
    window.addEventListener('resize', positionMenu);
    document.addEventListener('scroll', event => { if (open && !open.menu.contains(event.target)) closeMenu(); }, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { LuboUIProvider, Select, Input, InputNumber, Button, Checkbox, Table, Pagination, Modal, Tabs, Tag, Popover, message, zhCN } from '@cvte/lubo-ui-beta/antd';
import { SearchInput, TermAndTimeRangeSelector, createDateRangePresets } from '@cvte/lubo-ui-beta/ui';
import '@cvte/lubo-ui-beta/style.css';
import './ledger-lubo.css';

const h = React.createElement;
const roots = new WeakMap();
const mountedElements = new Set();
const nativeShow = HTMLDialogElement.prototype.showModal;
const nativeClose = HTMLDialogElement.prototype.close;
const dialogState = new Map();
const mountedDialogs = [...document.querySelectorAll('dialog')];

function fireValue(element, value, eventName = 'change') {
  element.value = value;
  element.dispatchEvent(new Event(eventName, { bubbles: true }));
}

function mountBefore(element, className, render) {
  if (element.dataset.luboMounted) return;
  const host = document.createElement('div');
  host.className = className;
  host.dataset.luboRoot = 'true';
  element.before(host);
  element.dataset.luboMounted = 'true';
  element.classList.add('lubo-native-source');
  const root = createRoot(host);
  roots.set(element, root);
  mountedElements.add(element);
  root.render(h(LuboUIProvider, { locale: zhCN, theme: { token: { colorPrimary: '#2970ff' } } }, render()));
  return { host, root };
}

function LegacySelect({ source }) {
  const inAdvancedFilter = !!source.closest('.advanced-panel');
  const [value, setValue] = useState(source.value);
  const [options, setOptions] = useState([...source.options].map(o => ({ value: o.value, label: o.textContent, disabled: o.disabled })));
  const [disabled, setDisabled] = useState(source.disabled);
  useEffect(() => {
    const sync = () => {
      setValue(source.value);
      setOptions([...source.options].map(o => ({ value: o.value, label: o.textContent, disabled: o.disabled })));
      setDisabled(source.disabled);
    };
    const observer = new MutationObserver(sync);
    observer.observe(source, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled', 'selected'] });
    const timer = setInterval(() => { if (source.value !== value) setValue(source.value); }, 300);
    return () => { observer.disconnect(); clearInterval(timer); };
  }, [source, value]);
  return h(Select, {
    value: value || undefined,
    placeholder: options.find(o => o.value === '')?.label || source.getAttribute('aria-label') || '请选择',
    options: options.filter(o => o.value !== ''),
    disabled,
    size: 'middle',
    showSearch: options.length > 8,
    allowClear: !!source.querySelector('option[value=""]'),
    getPopupContainer: trigger => inAdvancedFilter ? document.body : trigger.closest('dialog') || document.body,
    popupClassName: inAdvancedFilter ? 'lubo-advanced-dropdown' : undefined,
    className: 'lubo-legacy-select',
    onChange: next => { setValue(next ?? ''); fireValue(source, next ?? ''); },
    'aria-label': source.getAttribute('aria-label') || undefined,
  });
}

function LegacySearch({ source }) {
  const [value, setValue] = useState(source.value);
  useEffect(() => {
    const timer = setInterval(() => { if (source.value !== value) setValue(source.value); }, 250);
    return () => clearInterval(timer);
  }, [source, value]);
  return h(SearchInput, {
    value,
    placeholder: source.placeholder,
    'aria-label': source.getAttribute('aria-label') || undefined,
    searchOnBlur: false,
    onChange: event => { setValue(event.target.value); fireValue(source, event.target.value, 'input'); },
    onSearch: next => { setValue(next); fireValue(source, next, 'input'); },
  });
}

function LegacyInput({ source }) {
  const [value, setValue] = useState(source.value);
  const numeric = source.type === 'number';
  const common = {
    value: numeric ? (value === '' ? null : Number(value)) : value,
    placeholder: source.placeholder,
    disabled: source.disabled,
    'aria-label': source.getAttribute('aria-label') || undefined,
    onChange: event => {
      const next = numeric ? String(event ?? '') : event.target.value;
      setValue(next);
      fireValue(source, next, 'input');
    },
  };
  return numeric ? h(InputNumber, { ...common, min: source.min ? Number(source.min) : undefined, max: source.max ? Number(source.max) : undefined, controls: false }) : h(Input, common);
}

function SourceSelect({ keyName }) {
  const settings = window.ledgerDataSettings;
  const definition = settings.sourceDefs.find(item => item.key === keyName);
  const [value, setValue] = useState(settings.draftSource(keyName));
  useEffect(() => {
    const sync = () => setValue(settings.draftSource(keyName));
    document.addEventListener('lubo:settings-opened', sync);
    return () => document.removeEventListener('lubo:settings-opened', sync);
  }, [keyName]);
  return h(Select, {
    mode: 'multiple',
    value,
    options: definition.options.map(option => ({ value: option.id, label: option.name, title: option.meta })),
    placeholder: definition.placeholder,
    showSearch: true,
    maxTagCount: 1,
    getPopupContainer: trigger => trigger.closest('dialog') || document.body,
    onChange: next => { setValue(next); settings.setSourceDraft(keyName, next); },
    'aria-label': definition.label,
    className: 'lubo-source-select',
  });
}

function TimeSelector() {
  const settings = window.ledgerDataSettings;
  const toValue = () => {
    const time = settings.draftTime;
    return time.mode === 'semester'
      ? { type: 'term', key: time.term, label: time.term, range: null }
      : { type: 'custom', range: [new Date(`${time.from}T00:00:00`).valueOf(), new Date(`${time.to}T23:59:59`).valueOf()] };
  };
  const [value, setValue] = useState(toValue);
  useEffect(() => {
    const sync = () => setValue(toValue());
    document.addEventListener('lubo:settings-opened', sync);
    document.addEventListener('lubo:settings-time-updated', sync);
    return () => {
      document.removeEventListener('lubo:settings-opened', sync);
      document.removeEventListener('lubo:settings-time-updated', sync);
    };
  }, []);
  return h(TermAndTimeRangeSelector, {
    value,
    termOptions: settings.termOptions,
    presets: createDateRangePresets(),
    labels: { placeholder: '请选择统计时间', terms: '学年学期', custom: '自定义' },
    'aria-label': '统计时间',
    onChange: next => { if (next) { settings.setTimeDraft(next); setValue(next); } },
  });
}

function LegacyCheckbox({ source, label }) {
  const [checked, setChecked] = useState(source.checked);
  return h(Checkbox, {
    checked,
    disabled: source.disabled,
    onChange: event => {
      setChecked(event.target.checked);
      source.checked = event.target.checked;
      source.dispatchEvent(new Event('change', { bubbles: true }));
    },
  }, label);
}

function LegacyButton({ source }) {
  const [active, setActive] = useState(source.classList.contains('active'));
  const [disabled, setDisabled] = useState(source.disabled);
  const [, refresh] = useState(0);
  useEffect(() => {
    const observer = new MutationObserver(() => { setActive(source.classList.contains('active')); setDisabled(source.disabled); refresh(value => value + 1); });
    observer.observe(source, { attributes: true, childList: true, subtree: true, attributeFilter: ['class', 'disabled', 'aria-label'] });
    return () => observer.disconnect();
  }, [source]);
  const primary = /^(apply-filter|.*-apply)$/.test(source.id);
  const icon = source.classList.contains('icon-button') || source.classList.contains('remove-condition');
  const link = source.classList.contains('add-condition') || source.classList.contains('remove-condition') || source.id.endsWith('-back') || source.id.endsWith('-restore');
  return h(Button, {
    type: primary ? 'primary' : link ? 'link' : 'default',
    disabled,
    className: `lubo-action-button ${active ? 'is-active' : ''} ${source.classList.contains('is-filtered') ? 'is-filtered' : ''} ${icon ? 'is-icon' : ''}`,
    title: source.title || undefined,
    'aria-label': source.getAttribute('aria-label') || undefined,
    onClick: () => source.click(),
  }, h('span', { dangerouslySetInnerHTML: { __html: source.innerHTML } }));
}

function AppliedFilters({ tab }) {
  const read = () => window.advancedFilter?.getApplied(tab) || [];
  const [conditions, setConditions] = useState(read);
  useEffect(() => {
    const update = () => setConditions(read());
    document.addEventListener('ledger:filters-changed', update);
    return () => document.removeEventListener('ledger:filters-changed', update);
  }, [tab]);
  if (!conditions.length) return null;
  const remove = (index, event) => {
    event?.preventDefault();
    event?.stopPropagation();
    window.advancedFilter.removeApplied(tab, index);
  };
  const chip = (condition, index) => h(Tag, {
    key: `${index}-${condition.field}-${condition.operator}`,
    className: 'lubo-filter-tag',
    closable: true,
    closeIcon: h('img', { src: 'assets/ledger/filter-tag-close.svg', alt: '', width: 12, height: 12 }),
    onClose: event => remove(index, event),
    title: condition.label,
  }, h('span', { className: 'lubo-filter-tag-text' }, condition.label));
  const remaining = conditions.slice(3);
  return h('div', { className: 'lubo-filter-tags', 'aria-label': `已应用${conditions.length}个高级筛选条件` },
    ...conditions.slice(0, 3).map(chip),
    remaining.length ? h(Popover, {
      key: 'more',
      trigger: ['hover', 'focus'],
      placement: 'bottomLeft',
      arrow: false,
      overlayClassName: 'lubo-filter-more-popover',
      content: h('div', { className: 'lubo-filter-more-list' }, remaining.map((condition, index) => chip(condition, index + 3))),
    }, h(Tag, { className: 'lubo-filter-tag lubo-filter-more', tabIndex: 0 },
      h('span', null, `更多(${remaining.length})`),
      h('img', { src: 'assets/ledger/filter-more-arrow.svg', alt: '', width: 12, height: 12 }),
    )) : null,
  );
}

function tableSnapshot(table) {
  const headers = [...table.querySelectorAll('thead th')];
  const rows = [...table.querySelectorAll('tbody tr')];
  const cols = [...table.querySelectorAll('colgroup col')];
  if (!headers.length) return { columns: [], data: [] };
  const columns = headers.map((header, index) => ({
    key: `col-${index}`,
    title: header.textContent.trim(),
    width: Number.parseFloat(cols[index]?.style.width) || (header.classList.contains('fixed-right') ? 80 : 160),
    fixed: header.classList.contains('fixed-left') ? 'left' : header.classList.contains('fixed-right') ? 'right' : undefined,
    render: (_, row) => {
      const cell = row.cells[index];
      const button = cell?.querySelector('button');
      if (button) return h(Button, { type: 'link', size: 'small', onClick: () => button.click() }, button.textContent.trim());
      return h('span', { title: cell?.textContent?.trim() || '' }, cell?.textContent?.trim() || '');
    },
  }));
  const data = rows.filter(row => row.cells.length === headers.length).map((row, index) => ({ key: index, cells: [...row.cells] }));
  return { columns, data };
}

function LegacyTable({ source }) {
  const [snapshot, setSnapshot] = useState(() => tableSnapshot(source));
  useEffect(() => {
    const observer = new MutationObserver(() => setSnapshot(tableSnapshot(source)));
    observer.observe(source, { subtree: true, childList: true, characterData: true });
    return () => observer.disconnect();
  }, [source]);
  const x = snapshot.columns.reduce((sum, column) => sum + column.width, 0);
  const fixedLeftWidth = snapshot.columns.filter(column => column.fixed === 'left').reduce((sum, column) => sum + column.width, 0);
  const fixedRightWidth = snapshot.columns.filter(column => column.fixed === 'right').reduce((sum, column) => sum + column.width, 0);
  return h('div', {
    className: 'lubo-table-shell',
    style: { '--lubo-fixed-left-width': `${fixedLeftWidth}px`, '--lubo-fixed-right-width': `${fixedRightWidth}px` },
  }, h(Table, {
    columns: snapshot.columns,
    dataSource: snapshot.data,
    pagination: false,
    size: 'middle',
    scroll: { x },
    locale: { emptyText: '暂无数据' },
    className: 'lubo-ledger-table',
  }));
}

function paginationSnapshot(source) {
  const total = Number(source.querySelector('span')?.textContent.match(/\d+/)?.[0] || 0);
  const current = Number(source.querySelector('button.current')?.textContent || 1);
  const sizeSelect = source.querySelector('select');
  return { total, current, size: Number(sizeSelect?.value || 10), sizeSelect };
}

function LegacyPagination({ source }) {
  const [snapshot, setSnapshot] = useState(() => paginationSnapshot(source));
  useEffect(() => {
    const observer = new MutationObserver(() => setSnapshot(paginationSnapshot(source)));
    observer.observe(source, { subtree: true, childList: true, characterData: true });
    return () => observer.disconnect();
  }, [source]);
  const navigate = (page, size) => {
    if (size !== snapshot.size && snapshot.sizeSelect) {
      fireValue(snapshot.sizeSelect, String(size));
      return;
    }
    const button = [...source.querySelectorAll('button')].find(item => Number(item.dataset.page ?? item.dataset.coursePage ?? item.dataset.detailPage ?? item.dataset.courseDetailPage) === page);
    button?.click();
  };
  return h(Pagination, {
    current: snapshot.current,
    total: snapshot.total,
    pageSize: snapshot.size,
    pageSizeOptions: [10, 20, 50],
    showSizeChanger: true,
    showTotal: total => `共 ${total} 条`,
    onChange: navigate,
  });
}

function LegacyTabs({ source }) {
  const getActive = () => source.querySelector('[aria-selected="true"]')?.dataset.tab || 'teachers';
  const [active, setActive] = useState(getActive);
  useEffect(() => {
    const observer = new MutationObserver(() => setActive(getActive()));
    observer.observe(source, { subtree: true, attributes: true, attributeFilter: ['aria-selected'] });
    return () => observer.disconnect();
  }, [source]);
  return h(Tabs, {
    activeKey: active,
    items: [...source.querySelectorAll('[data-tab]')].map(tab => ({ key: tab.dataset.tab, label: tab.textContent.trim() })),
    onChange: key => { source.querySelector(`[data-tab="${key}"]`)?.click(); setActive(key); },
    className: 'lubo-ledger-tabs',
  });
}

function DialogBody({ dialog }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (ref.current && dialog.parentElement !== ref.current) ref.current.append(dialog);
  });
  return h('div', { ref });
}

function Dialogs() {
  const [, update] = useState(0);
  useEffect(() => {
    const rerender = () => update(value => value + 1);
    document.addEventListener('lubo:dialog-changed', rerender);
    return () => document.removeEventListener('lubo:dialog-changed', rerender);
  }, []);
  return h(React.Fragment, null, mountedDialogs.map(dialog => h(Modal, {
    key: dialog.id,
    open: dialogState.get(dialog) === true,
    width: dialog.id === 'data-settings-dialog' ? 572 : dialog.id === 'detail-dialog' ? 480 : 400,
    footer: null,
    closable: false,
    centered: true,
    destroyOnClose: false,
    className: 'lubo-ledger-modal',
    onCancel: () => {
      const closeButton = dialog.querySelector('[id$="-close"], #dialog-close');
      if (closeButton) closeButton.click();
      else dialog.close();
    },
  }, h(DialogBody, { dialog }))));
}

function mountControl(element) {
  if (element.dataset.luboMounted || element.closest('[data-lubo-root]')) return;
  if (element.matches('select') && !element.closest('.pagination, .data-settings-popover')) {
    const width = element.getBoundingClientRect().width;
    const result = mountBefore(element, 'lubo-select-host', () => h(LegacySelect, { source: element }));
    if (result) result.host.style.width = `${width || (element.classList.contains('condition-select') ? 106 : 160)}px`;
  } else if (element.matches('#search, #course-search, #teacher-course-search, #course-detail-search')) {
    const label = element.closest('label');
    if (!label || label.dataset.luboMounted) return;
    const width = label.getBoundingClientRect().width;
    const result = mountBefore(label, 'lubo-search-host', () => h(LegacySearch, { source: element }));
    if (result) result.host.style.width = `${width || (element.id === 'course-search' ? 280 : 220)}px`;
  } else if (element.matches('.condition-input')) {
    const width = element.getBoundingClientRect().width;
    const result = mountBefore(element, 'lubo-input-host', () => h(LegacyInput, { source: element }));
    if (result) result.host.style.width = `${width || 106}px`;
  } else if (element.matches('.column-check')) {
    const label = element.closest('label');
    if (!label || label.dataset.luboMounted) return;
    const result = mountBefore(label, 'lubo-checkbox-host', () => h(LegacyCheckbox, { source: element, label: label.querySelector('span')?.textContent || '' }));
    if (result) result.host.style.flex = '1';
  } else if (element.matches('button') && element.matches('.toolbar-actions button, .advanced-panel button, .columns-foot button, .data-settings-foot button, .teacher-detail-actions button, .teacher-detail-breadcrumb button, #data-settings, .columns-head button, .data-settings-head button')) {
    const result = mountBefore(element, 'lubo-button-host', () => h(LegacyButton, { source: element }));
    if (result && (element.classList.contains('icon-button') || element.classList.contains('remove-condition'))) result.host.classList.add('is-icon');
  }
}

function scan() {
  document.querySelectorAll('select, #search, #course-search, #teacher-course-search, #course-detail-search, .condition-input, .column-check, button').forEach(mountControl);
  for (const [id, tab] of [['advanced-filter', 'teachers'], ['course-advanced-filter', 'courses']]) {
    const button = document.getElementById(id);
    if (!button || button.dataset.luboAppliedMounted) continue;
    const host = document.createElement('div');
    host.className = 'lubo-applied-host';
    host.dataset.luboRoot = 'true';
    button.after(host);
    button.dataset.luboAppliedMounted = 'true';
    createRoot(host).render(h(LuboUIProvider, { locale: zhCN, theme: { token: { colorPrimary: '#2970ff' } } }, h(AppliedFilters, { tab })));
  }
  document.querySelectorAll('#ledger-table, #course-table, #teacher-detail-table, #course-detail-table').forEach(table => {
    if (table.dataset.luboMounted) return;
    mountBefore(table, 'lubo-table-host', () => h(LegacyTable, { source: table }));
  });
  document.querySelectorAll('#pagination, #course-pagination, #teacher-detail-pagination, #course-detail-pagination').forEach(source => {
    if (source.dataset.luboMounted) return;
    mountBefore(source, 'lubo-pagination-host', () => h(LegacyPagination, { source }));
  });
  const tabs = document.querySelector('.tabs-line .tabs');
  if (tabs && !tabs.dataset.luboMounted) mountBefore(tabs, 'lubo-tabs-host', () => h(LegacyTabs, { source: tabs }));
  const time = document.getElementById('settings-time');
  if (time && !time.dataset.luboMounted) {
    mountBefore(time, 'lubo-time-host', () => h(TimeSelector));
  }
  document.querySelectorAll('[data-settings-source]').forEach(source => {
    if (source.dataset.luboMounted) return;
    mountBefore(source, 'lubo-source-host', () => h(SourceSelect, { keyName: source.dataset.settingsSource }));
  });
}

function start() {
  HTMLDialogElement.prototype.showModal = function () {
    if (!mountedDialogs.includes(this)) return nativeShow.call(this);
    dialogState.set(this, true);
    this.setAttribute('open', '');
    this.classList.add('lubo-modal-legacy-dialog');
    document.dispatchEvent(new Event('lubo:dialog-changed'));
    if (this.id === 'data-settings-dialog') document.dispatchEvent(new Event('lubo:settings-opened'));
  };
  HTMLDialogElement.prototype.close = function () {
    if (!mountedDialogs.includes(this)) return nativeClose.call(this);
    dialogState.set(this, false);
    this.removeAttribute('open');
    document.dispatchEvent(new Event('lubo:dialog-changed'));
  };
  const dialogRoot = document.createElement('div');
  dialogRoot.dataset.luboModalRoot = 'true';
  document.body.append(dialogRoot);
  createRoot(dialogRoot).render(h(LuboUIProvider, { locale: zhCN, theme: { token: { colorPrimary: '#2970ff' } } }, h(Dialogs)));
  const feedback = document.getElementById('toast');
  if (feedback) {
    let previous = '';
    const feedbackObserver = new MutationObserver(() => {
      if (!feedback.classList.contains('show') || !feedback.textContent || feedback.textContent === previous) return;
      previous = feedback.textContent;
      message.open({ type: feedback.classList.contains('warning') ? 'warning' : 'success', content: previous, duration: 2.3 });
      setTimeout(() => { previous = ''; }, 2500);
    });
    feedbackObserver.observe(feedback, { attributes: true, childList: true, characterData: true });
    feedback.classList.add('lubo-native-source');
  }
  scan();
  const observer = new MutationObserver(() => {
    for (const element of mountedElements) {
      if (!element.isConnected) { roots.get(element)?.unmount(); mountedElements.delete(element); }
    }
    scan();
  });
  observer.observe(document.body, { childList: true, subtree: true });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
else start();

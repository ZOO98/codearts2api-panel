export type DetailPair = [string, string, boolean?];

export function openRecordDetail(title: string, sub: string, pairs: DetailPair[]): void {
  const dlg = document.getElementById('recordDetailDialog') as HTMLDialogElement | null;
  if (!dlg) return;
  const titleEl = document.getElementById('recordDetailTitle');
  const subEl = document.getElementById('recordDetailSub');
  const bodyEl = document.getElementById('recordDetailBody');
  if (titleEl) titleEl.textContent = title;
  if (subEl) {
    subEl.textContent = sub;
    subEl.hidden = !sub;
  }
  if (bodyEl) {
    bodyEl.textContent = '';
    const list = document.createElement('div');
    list.className = 'agy-det-list';
    for (const [label, value, full] of pairs) {
      const row = document.createElement('div');
      row.className = full ? 'agy-det-row full' : 'agy-det-row';
      const k = document.createElement('span');
      k.className = 'dk';
      k.textContent = label;
      const v = document.createElement('span');
      v.className = 'dv';
      v.textContent = value || '—';
      row.append(k, v);
      list.appendChild(row);
    }
    bodyEl.appendChild(list);
  }
  if (!dlg.open) {
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else dlg.setAttribute('open', '');
  }
}

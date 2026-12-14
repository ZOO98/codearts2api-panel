export function installTableColResizers(root: HTMLElement): () => void {
  if (typeof document === 'undefined') return () => {};

  const attach = () => {
    if (document.documentElement.dataset.view === 'mobile') return;
    root.querySelectorAll<HTMLTableCellElement>('table thead th').forEach((th) => {
      if (th.querySelector('.agy-col-resizer')) return;
      const handle = document.createElement('span');
      handle.className = 'agy-col-resizer';
      handle.title = '拖动调整列宽（双击重置）';
      handle.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        th.style.width = '';
      });
      handle.addEventListener('mousedown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const startX = e.clientX;
        const startW = th.getBoundingClientRect().width;
        handle.classList.add('dragging');
        const onMove = (mv: MouseEvent) => {
          const next = Math.max(48, Math.round(startW + (mv.clientX - startX)));
          th.style.width = `${next}px`;
        };
        const onUp = () => {
          handle.classList.remove('dragging');
          window.removeEventListener('mousemove', onMove);
          window.removeEventListener('mouseup', onUp);
        };
        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseup', onUp);
      });
      th.appendChild(handle);
    });
  };

  attach();
  if (typeof MutationObserver === 'undefined') return () => {};
  const observer = new MutationObserver(() => attach());
  observer.observe(root, { childList: true, subtree: true });
  return () => observer.disconnect();
}

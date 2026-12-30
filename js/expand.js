/* «На весь экран» для всех заданий с картинками: окно отдаётся картинкам целиком,
   а задание пропорционально увеличивается (или уменьшается), чтобы всё помещалось.
   «Найди пару» раскладывает карточки сама — см. fitPairs() в grid_search.js. */
(function () {
  const modal = document.getElementById('modal'), area = document.getElementById('task-area');
  const btn = document.getElementById('expand-btn');
  const PICS = '.pr-grid, .diff-cell, svg';
  let queued = false;

  function fit() {
    queued = false;
    const has = !!area.querySelector(PICS) && !area.querySelector('.lgp');
    btn.classList.toggle('show', has);
    if (!has) modal.classList.remove('big');
    const big = modal.classList.contains('big');
    btn.textContent = big ? '✕ Свернуть' : '⛶ На весь экран';
    area.style.transform = '';
    if (area.querySelector('.pr-grid')) return window.fitPairs();
    if (!big) return;
    /* рамка вокруг всего видимого содержимого */
    let l = Infinity, r = -Infinity, b = -Infinity;
    area.querySelectorAll('*').forEach(e => {
      if (e.ownerSVGElement || (e.children.length && !/^(svg|button)$/i.test(e.tagName))) return;
      let q = e.getBoundingClientRect();
      if (!q.width || !q.height) return;
      b = Math.max(b, q.bottom);
      if (!/^(svg|button|img)$/i.test(e.tagName) && !e.matches('.diff-cell')) {
        /* у текста берём ширину самих букв; подписи у правого края (таймер) на ширину не влияют */
        if (/right|end/.test(getComputedStyle(e).textAlign)) return;
        const range = document.createRange(); range.selectNodeContents(e); q = range.getBoundingClientRect();
        if (!q.width) return;
      }
      l = Math.min(l, q.left); r = Math.max(r, q.right);
    });
    if (r <= l) return;
    const a = area.getBoundingClientRect(), mid = a.left + a.width / 2;
    const half = Math.max(mid - l, r - mid);
    const H = window.innerHeight - a.top - modal.querySelector('.modal-foot').offsetHeight - 16;
    const k = Math.min(3, (window.innerWidth - 24) / (2 * half), H / (b - a.top));
    area.style.transform = `scale(${k.toFixed(3)})`;
  }
  const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(fit); } };

  btn.onclick = () => { modal.classList.toggle('big'); modal.scrollTop = 0; schedule(); };
  new MutationObserver(schedule).observe(area, { childList: true, subtree: true });
  new MutationObserver(() => {       // окно закрыли — в следующий раз обычный вид; появилась «Далее» — пересчитать
    if (!document.getElementById('overlay').classList.contains('open')) modal.classList.remove('big');
    schedule();
  }).observe(document.getElementById('overlay'), { attributes: true, attributeFilter: ['class'] });
  new MutationObserver(schedule).observe(document.getElementById('nxt-btn'), { attributes: true });
  window.addEventListener('resize', schedule);
})();

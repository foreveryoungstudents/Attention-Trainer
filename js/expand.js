/* Кнопка «На весь экран» для заданий с картинками: разворачивает всю область задания (вместе с вопросом). */
(function () {
  const SEL = '.pr-grid, .diff-wrap, .fr-grid, .fr-scene, .bg-wrap';
  let on = false, pic = null, btn, area;

  function fit() {
    if (pic) pic.style.zoom = '';
    if (!on || !pic) return;
    const svg = pic.matches('.fr-scene') && pic.querySelector('svg');
    if (svg) {                                     // сцена: вся высота, что осталась под вопросом
      svg.style.height = '200px';
      const free = area.clientHeight - area.scrollHeight;
      svg.style.height = Math.max(200, 200 + free - 8) + 'px';
    } else if (pic.matches('.pr-grid')) {          // «Найди пару»: колонки и размер под всё окно
      window.dispatchEvent(new Event('pairs-fit'));
    } else {                                       // остальное: увеличиваем только картинки, пока всё помещается
      let lo = .5, hi = 4;
      for (let i = 0; i < 9; i++) {
        const k = (lo + hi) / 2;
        pic.style.zoom = k;
        // низ самого нижнего блока в экранных пикселях: scrollHeight при zoom может отставать
        const bottom = Math.max(...[...area.children].map(e => e.getBoundingClientRect().bottom));
        if (bottom <= area.getBoundingClientRect().bottom - 8 && area.scrollWidth <= area.clientWidth + 1 &&
            pic.scrollWidth <= pic.clientWidth + 1) lo = k; else hi = k;
      }
      pic.style.zoom = lo.toFixed(3);
    }
  }

  function set(v) {
    on = v;
    area.classList.toggle('xl', on);
    btn.textContent = on ? 'Свернуть' : 'На весь экран';
    if (!on) area.querySelectorAll('.fr-scene svg').forEach(s => s.style.height = '');
    fit();
    if (on) setTimeout(fit, 200);   // повторный замер: часть заданий пересчитывает размеры после разворота
    if (!on && pic && pic.matches('.pr-grid')) window.dispatchEvent(new Event('pairs-fit'));
  }

  function sync() {
    const found = area.querySelector(SEL);
    const next = document.getElementById('nxt-btn');
    if (found !== pic) {                           // новое задание или новый экран задания
      pic = found;
      if (on) set(false);
    }
    if (on && next.style.display === 'block') set(false);   // ответ дан — возвращаемся к «Далее»
    if (pic && !btn.isConnected) area.prepend(btn);
    if (!pic && btn.isConnected) btn.remove();
  }

  area = document.getElementById('task-area');
  btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'xl-btn'; btn.textContent = 'На весь экран';
  btn.onclick = () => set(!on);
  new MutationObserver(sync).observe(area, { childList: true, subtree: true });
  new MutationObserver(sync).observe(document.getElementById('nxt-btn'), { attributes: true, attributeFilter: ['style'] });
  window.addEventListener('resize', () => { if (on) fit(); });
})();

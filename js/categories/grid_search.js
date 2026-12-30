/* ── НАЙДИ ПАРУ (бывший «Поиск в сетке»; id grid_search сохранён) ──
   Картинки берутся из готовых наборов: DIFF_THEMES (diff.js), picSvg (pictures.js) и FR_POOL, frSvg (face_recall.js).
   Все карточки с самого начала закрыты. Ошибки не считаются: зачёт, когда открыты все пары. */
(function () {
  const LV = [
    //  пар, что на карточках
    { n: 6,  kind: 'emoji',   info: 'разные картинки' },
    { n: 8,  kind: 'alike',   info: 'похожие картинки' },
    { n: 10, kind: 'faces',   info: 'лица' },
    { n: 12, kind: 'similar', info: 'похожие лица' }
  ];

  function pictures(cfg) {
    if (cfg.kind === 'faces' || cfg.kind === 'similar') {
      let src = FR_POOL;
      if (cfg.kind === 'similar') { const g = pick(['m', 'f']); src = src.filter(p => p.face.g === g); }
      const list = frApart(src, cfg.n);
      for (const p of shu(src)) {                     // не хватило очень разных — добираем отличающиеся хотя бы тремя чертами
        if (list.length >= cfg.n) break;
        if (!list.includes(p) && list.every(q => frSeen(p.face, q.face) >= 3)) list.push(p);
      }
      return list.map(p => frSvg(p.face, 100));
    }
    if (cfg.kind === 'emoji') {                       // по одной картинке из разных «семейств»
      return shu(Object.values(DIFF_THEMES).filter(t => t !== DIFF_THEMES['Печатные символы']).flat())
        .slice(0, cfg.n).map(f => picSvg(pick(f)));
    }
    // похожие: по две картинки из одного семейства, всё из одной темы
    const theme = pick(Object.values(DIFF_THEMES).filter(t =>
      t.reduce((s, f) => s + Math.min(f.length, 2), 0) >= cfg.n));
    return shu(theme).flatMap(f => shu(f).slice(0, 2)).slice(0, cfg.n).map(picSvg);
  }

  CATS.grid_search = {
    name: 'Найди пару', desc: 'Открой все пары карточек',
    icon: '🃏', bg: '#eaf3de', fg: '#27500a',
    gen() { return { type: 'pairs' }; }
  };

  /* карточки заполняют всё свободное место ровной сеткой */
  function fit() {
    const grid = document.querySelector('#task-area .pr-grid');
    if (!grid) return;
    const n = grid.children.length, gap = 10;
    const modal = document.getElementById('modal'), big = modal.classList.contains('big');
    const foot = modal.querySelector('.modal-foot').offsetHeight;
    const W = grid.parentElement.clientWidth;
    const H = window.innerHeight - grid.getBoundingClientRect().top - foot - (big ? 44 : 50);
    let best = null;
    for (let cols = 3; cols <= 12; cols++) {
      if (n % cols) continue;                                // только ровные ряды
      const rows = n / cols;
      let cw = (W - gap * (cols - 1)) / cols, ch = (H - gap * (rows - 1)) / rows;
      cw = Math.min(cw, ch * 1.5); ch = Math.min(ch, cw * 1.45);   // не слишком широкая и не слишком вытянутая
      if (!best || cw * ch > best.cw * best.ch) best = { cols, cw, ch };   // где занято больше всего экрана
    }
    let { cw, ch } = best;
    if (!big) { const k = Math.min(1, 260 / cw); cw *= k; ch *= k; }
    grid.style.setProperty('--c', Math.floor(Math.max(48, cw)) + 'px');
    grid.style.setProperty('--h', Math.floor(Math.max(58, ch)) + 'px');
    grid.style.setProperty('--cols', best.cols);
  }
  window.fitPairs = fit;
  window.addEventListener('resize', fit);

  window.renderPairs = function () {
    const cfg = LV[getLvl().id - 1];
    const cards = shu(pictures(cfg).flatMap((html, id) =>
      // у второй копии лица свои id внутри SVG, иначе она берёт обрезку волос у закрытой первой
      [{ id, html }, { id, html: html.replace(/\bfr([cn]\d+)/g, 'fr$1x') }]));
    const S = STATE.scratch = { open: [], found: 0, done: false };
    const area = document.getElementById('task-area');

    area.innerHTML = `
      <div class="pr-grid">${cards.map((c, i) =>
        `<button type="button" class="pr-card" data-i="${i}" aria-label="Карточка ${i + 1}"><span>${c.html}</span></button>`).join('')}</div>
      <div class="pr-status" id="pr-status">Найдено пар: 0 из ${cfg.n}</div>`;

    const els = [...area.querySelectorAll('.pr-card')];
    fit();
    const status = () => document.getElementById('pr-status').textContent = `Найдено пар: ${S.found} из ${cfg.n}`;
    const alive = () => STATE.scratch === S && els[0].isConnected;   // задание не сменилось

    const closeWrong = () => {
      if (S.open.length < 2) return;
      S.open.forEach(i => els[i].classList.remove('open', 'no'));
      S.open = [];
    };

    const finish = () => {
      S.done = true; STATE.answered = true;
      STATE.scTot++; STATE.scOk++;
      els.forEach(e => e.disabled = true);
      updScore(); showFb(true, '');
      document.getElementById('nxt-btn').style.display = 'block';
    };

    els.forEach((el, i) => el.onclick = () => {
      if (S.done) return;
      closeWrong();                                  // неверная пара закрывается сразу по следующему клику
      if (el.classList.contains('open')) return;
      el.classList.add('open'); S.open.push(i);
      if (S.open.length < 2) return;
      const [a, b] = S.open;
      if (cards[a].id === cards[b].id) {
        els[a].classList.add('ok'); els[b].classList.add('ok');
        S.open = []; S.found++; status();
        if (S.found === cfg.n) finish();
      } else {
        els[a].classList.add('no'); els[b].classList.add('no');
        const pair = S.open;
        setTimeout(() => { if (alive() && S.open === pair) closeWrong(); }, 1000);
      }
    });
  };
})();

/* ── LOGIC GRID KITCHEN: кухонные логические таблицы ── */
(function () {
  const bank = (head, verb, ask, rows, g) => ({
    head, verb, ask, g, items: rows.map(([n, p, d, f, gf]) => ({ n, p, d, f, g: gf }))
  });

  const rows = str => str.split(';').map(r => r.split('|'));
  const grp = (str, yesList) => rows(str).map((r, i) => [r[0], r[1], r[2], undefined, yesList[i]]);

  const B = {
    dish: bank('БЛЮДА', 'готовит', 'какое блюдо готовит', rows(
      'Борщ|борщ|красный суп со свёклой;Плов|плов|блюдо из риса, которое томят в казане;Омлет|омлет|блюдо из взбитых яиц с молоком;Пицца|пиццу|открытый итальянский пирог;Сырники|сырники|творожные лепёшки на сковороде;Окрошка|окрошку|холодный суп на квасе или кефире;Рагу|рагу|тушёную смесь овощей или мяса')),
    product: bank('ПРОДУКТЫ', 'использует', 'какой продукт использует', rows(
      'Мука|муку|то, из чего замешивают тесто;Рис|рис|крупу для суши и ризотто;Яйца|яйца|продукт в скорлупе;Сыр|сыр|то, что делают из молока и выдерживают головками;Грибы|грибы|дары леса с ножкой и шляпкой;Томаты|томаты|основу кетчупа;Фасоль|фасоль|бобы, из которых варят лобио')),
    packs: bank('КОЛИЧЕСТВО', 'берёт', 'сколько упаковок берёт', grp(
      '1 уп.|одну упаковку;2 уп.|две упаковки;3 уп.|три упаковки;4 уп.|четыре упаковки;5 уп.|пять упаковок;6 уп.|шесть упаковок;7 уп.|семь упаковок', [0, 1, 0, 1, 0, 1, 0]),
      { y: 'берёт чётное число упаковок', n: 'берёт нечётное число упаковок' }),
    portions: bank('ПОРЦИИ', 'накрывает на', 'на сколько порций накрывает', grp(
      '2 порц.|две порции;3 порц.|три порции;4 порц.|четыре порции;5 порц.|пять порций;6 порц.|шесть порций;7 порц.|семь порций;8 порц.|восемь порций', [1, 0, 1, 0, 1, 0, 1]),
      { y: 'накрывает на чётное число порций', n: 'накрывает на нечётное число порций' }),
    stock: bank('ДОСТУПНОСТЬ', 'берёт продукты', 'откуда берёт продукты', grp(
      'Холодильник|из холодильника;Морозилка|из морозилки;Кладовая|из кладовой;Балкон|с балкона;Рынок|с рынка;Магазин|из магазина;Доставка|из доставки', [1, 1, 1, 1, 0, 0, 0]),
      { y: 'обходится домашними запасами', n: 'пользуется продуктами не из домашних запасов' }),
    reason: bank('ПРИЧИНА', 'выбирает рецепт ради', 'ради чего выбирает рецепт', rows(
      'Скорость|скорости|экономии времени у плиты;Польза|пользы|заботы о здоровье;Экономия|экономии|сбережения денег;Традиция|семейной традиции|того, как готовили бабушки;Вкус|яркого вкуса|удовольствия от каждого кусочка;Сытность|сытности|долгого чувства насыщения;Простота|простоты|того, чтобы справился и новичок')),
  };

  const NAMES = ['Алексей', 'Мария', 'Дмитрий', 'Анна', 'Сергей', 'Елена', 'Иван', 'Ольга', 'Павел', 'Наталья'];
  const SUBJ = ['поваров', 'участников кулинарного шоу', 'соседей по кухне'];
  const THEMES = ['dish portions', 'dish stock', 'dish reason', 'product packs', 'product stock', 'product reason', 'packs stock', 'portions reason']
    .map(t => t.split(' ').map(k => B[k]));

  const SIZE = [3, 4, 5, 5];
  const PD = [0.15, 0.5, 0.75, 0.9];
  const PF = [0.3, 0.6, 0.8, 0.9];

  const cache = {};
  function perms(n) {
    if (cache['p' + n]) return cache['p' + n];
    const out = [];
    (function rec(a, rest) {
      if (!rest.length) return out.push(a);
      rest.forEach((x, i) => rec([...a, x], rest.filter((_, j) => j !== i)));
    })([], [...Array(n).keys()]);
    return cache['p' + n] = out;
  }
  function all(n) {
    if (cache['a' + n]) return cache['a' + n];
    const p = perms(n), out = [];
    p.forEach(c => p.forEach(h => out.push({ c, h })));
    return cache['a' + n] = out;
  }

  function make(n, L, strict, A, B, names) {
    const P = shu(names).slice(0, n), C = shu(A.items).slice(0, n), H = shu(B.items).slice(0, n);
    const tc = pick(perms(n)), th = pick(perms(n));
    const at = c => tc.indexOf(c);
    const cand = [];
    for (let p = 0; p < n; p++) for (let c = 0; c < n; c++)
      cand.push(tc[p] === c ? { k: 'pc', p, c, f: s => s.c[p] === c } : { k: 'npc', p, c, f: s => s.c[p] !== c });
    for (let p = 0; p < n; p++) for (let h = 0; h < n; h++)
      cand.push(th[p] === h ? { k: 'ph', p, h, f: s => s.h[p] === h } : { k: 'nph', p, h, f: s => s.h[p] !== h });
    for (let c = 0; c < n; c++) for (let h = 0; h < n; h++)
      cand.push(th[at(c)] === h
        ? { k: 'ch', c, h, f: s => s.h[s.c.indexOf(c)] === h }
        : { k: 'nch', c, h, f: s => s.h[s.c.indexOf(c)] !== h });
    if (B.g) {
      for (let p = 0; p < n; p++) { const v = H[th[p]].g; cand.push({ k: 'psp', p, v, f: s => H[s.h[p]].g === v }); }
      for (let c = 0; c < n; c++) { const v = H[th[at(c)]].g; cand.push({ k: 'csp', c, v, f: s => H[s.h[s.c.indexOf(c)]].g === v }); }
    }

    if (L > 2) for (let p = 0; p < n; p++) for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) {
      if (tc[p] === a || tc[p] === b) cand.push({ k: 'orc', p, a, b, f: s => s.c[p] === a || s.c[p] === b });
      if (th[p] === a || th[p] === b) cand.push({ k: 'orh', p, a, b, f: s => s.h[p] === a || s.h[p] === b });
    }

    const direct = k => k === 'pc' || k === 'ph';
    const pool = cand.filter(x => !(strict && L === 4 && direct(x.k)))
      .map(x => ({ x, w: Math.random() + (L <= 2 && !/^n/.test(x.k) ? 0 : 0.5) + (/^or/.test(x.k) ? 0.3 : 0) }))
      .sort((a, b) => a.w - b.w).map(o => o.x);

    let sols = all(n);
    const chosen = [];
    for (const x of pool) {
      const nf = sols.filter(x.f);
      if (nf.length < sols.length) { chosen.push(x); sols = nf; if (sols.length === 1) break; }
    }
    if (sols.length !== 1) return null;
    for (let i = chosen.length - 1; i >= 0; i--) {
      let s = all(n);
      chosen.forEach((x, j) => { if (j !== i) s = s.filter(x.f); });
      if (s.length === 1) chosen.splice(i, 1);
    }
    if (strict && chosen.length > [5, 7, 10, 13][L - 1]) return null;
    return { n, P, C, H, A, B, tc, th, clues: chosen };
  }

  const obj = (it, L) => (it.d && Math.random() < PD[L - 1] ? it.d : it.p);
  const yes = (bk, it, L) => (it.f && Math.random() < PF[L - 1] ? it.f : `${bk.verb} ${obj(it, L)}`);
  const no = (bk, it, L) => `не ${bk.verb} ${obj(it, L)}`;

  function text(g, L, x) {
    const { P, C, H, A, B } = g;
    const who = () => 'Тот' + (Math.random() < 0.5 ? ' из ' + g.subj : '') + ', кто';
    switch (x.k) {
      case 'pc':  return `${P[x.p]} ${yes(A, C[x.c], L)}.`;
      case 'npc': return `${P[x.p]} ${no(A, C[x.c], L)}.`;
      case 'ph':  return `${P[x.p]} ${yes(B, H[x.h], L)}.`;
      case 'nph': return `${P[x.p]} ${no(B, H[x.h], L)}.`;
      case 'ch':  return `${who()} ${yes(A, C[x.c], L)}, ${yes(B, H[x.h], L)}.`;
      case 'nch': return `${who()} ${yes(A, C[x.c], L)}, ${no(B, H[x.h], L)}.`;
      case 'orc': return `${P[x.p]} ${A.verb} ${obj(C[x.a], L)} или ${obj(C[x.b], L)}.`;
      case 'orh': return `${P[x.p]} ${B.verb} ${obj(H[x.a], L)} или ${obj(H[x.b], L)}.`;
      case 'psp': return `${P[x.p]} ${x.v ? B.g.y : B.g.n}.`;
      case 'csp': return `${who()} ${yes(A, C[x.c], L)}, ${x.v ? B.g.y : B.g.n}.`;
    }
  }

  function html(g, clues) {
    const { n, P, C, H, A, B } = g;
    const rows = P.map((p, i) => `<tr><th class="r">${p}</th>${
      Array.from({ length: 2 * n }, (_, k) =>
        `<td class="lgp-c lgk-c${k === n ? ' sep' : ''}" data-p="${i}" data-k="${k}" data-s="0" onclick="lgkTap(this)"></td>`).join('')
    }</tr>`).join('');
    const vh = a => a.map((o, k) => `<th class="v${k === 0 ? ' sep' : ''}"><span>${o.n}</span></th>`).join('');
    return `<div class="lgp">
      <ol class="lgp-cl">${clues.map(c => `<li onclick="this.classList.toggle('x')">${c}</li>`).join('')}</ol>
      <div class="lgp-n">У каждого — по одному варианту из каждой группы.</div>
      <div>
        <div class="lgp-sc"><table class="lgp-t">
          <tr><th class="r" rowspan="2"></th><th class="g" colspan="${n}">${A.head}</th><th class="g sep" colspan="${n}">${B.head}</th></tr>
          <tr>${vh(C)}${vh(H)}</tr>
          ${rows}
        </table></div>
        <div class="lgp-hr"><div class="lgp-h">Тап: ✓ → ✕ → ○ → пусто. Подсказку можно вычеркнуть.</div><button class="lgp-fsb" onclick="lgpFs()">⛶ На весь экран</button><span class="lgp-clock" id="lgk-clock">⏱ 0 с</span></div>
        <div class="lgp-res" id="lgp-res" style="display:none"></div>
        <div class="lgp-bb"><button class="opt lgp-b" id="lgk-check" onclick="lgkCheck()">Проверить</button><button class="opt lgp-b" id="lgk-redo" onclick="lgkRedo()" style="display:none">↻ Решить заново</button><button class="opt lgp-b" id="lgp-next" onclick="lgpNext()" style="display:none">Далее →</button></div>
      </div>
    </div>`;
  }

  /* ── секундомер: идёт вверх, не сбрасывается при смене уровня, стоит на паузе при закрытом окне ── */
  let clock = null;
  const isOpen = () => { const o = document.getElementById('overlay'); return !!o && o.classList.contains('open'); };
  const fmt = ms => {
    const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), c = s % 60;
    return h ? `${h} ч ${m} мин ${c} с` : m ? `${m} мин ${c} с` : `${c} с`;
  };
  function tick() {
    if (!clock) return;
    const now = Date.now();
    if (!clock.done && isOpen()) clock.ms += now - clock.last;
    clock.last = now;
    const el = document.getElementById('lgk-clock');
    if (el) el.textContent = '⏱ ' + fmt(clock.ms);
  }
  function startClock() {
    const same = clock && !clock.done && clock.cats === STATE.sessCats && clock.idx === STATE.sessIdx;
    if (same) { clock.last = Date.now(); return; }
    if (clock) clearInterval(clock.iv);
    clock = { cats: STATE.sessCats, idx: STATE.sessIdx, ms: 0, last: Date.now(), done: false };
    clock.iv = setInterval(tick, 250);
  }

  window.lgkTap = el => {
    if (STATE.answered) return;
    const st = STATE.curTask.lg.st, p = +el.dataset.p, k = +el.dataset.k;
    st[p][k] = (st[p][k] + 1) % 4;
    el.dataset.s = st[p][k];
    el.textContent = ['', '✓', '✕', '○'][st[p][k]];
  };

  window.lgkCheck = () => {
    if (STATE.answered) return;
    const t = STATE.curTask, { n, tc, th, st } = t.lg;
    let ok = true, errs = 0;
    document.querySelectorAll('.lgk-c').forEach(el => {
      const p = +el.dataset.p, k = +el.dataset.k;
      const truth = k < n ? tc[p] === k : th[p] === k - n;
      const on = st[p][k] === 1;
      if (on !== truth) { ok = false; errs++; }
      if (on && !truth) el.classList.add('no');
      if (!on && truth) { el.classList.add('miss'); el.textContent = '✓'; }
    });
    tick();
    clock.done = true;
    clearInterval(clock.iv);
    t.explain = 'Время решения: ' + fmt(clock.ms) + (errs ? '. Ошибок в клетках: ' + errs : '');
    STATE.answered = true;
    stopTimer();
    if (!t.noCount) { STATE.scTot++; if (ok) STATE.scOk++; t.counted = ok; }
    showFb(ok, t.ans);
    document.getElementById('fb').scrollIntoView({ block: 'nearest' });
    updScore();
    document.getElementById('lgk-check').disabled = true;
    document.getElementById('lgk-redo').style.display = '';
    document.getElementById('nxt-btn').style.display = 'block';
    window.lgpAfter && lgpAfter(ok, ok ? '✓ Верно! ' + fmt(clock.ms) : '✕ Неверно, ошибок в клетках: ' + errs + '. Пропущенные — синим.');
  };

  window.lgkRedo = () => {
    const t = STATE.curTask;
    if (!STATE.answered || !t || !t.lg) return;
    if (t.counted) t.noCount = true; else if (!t.noCount) STATE.scTot--;
    t.counted = undefined;
    t.lg.st.forEach(r => r.fill(0));
    document.querySelectorAll('.lgk-c').forEach(el => { el.dataset.s = 0; el.textContent = ''; el.classList.remove('no', 'miss'); });
    document.querySelectorAll('.lgp-cl li').forEach(li => li.classList.remove('x'));
    STATE.answered = false;
    t.explain = '';
    document.getElementById('fb').style.display = 'none';
    document.getElementById('nxt-btn').style.display = 'none';
    window.lgpReset && lgpReset();
    document.getElementById('lgk-check').disabled = false;
    document.getElementById('lgk-redo').style.display = 'none';
    startClock();
    updScore();
  };

  if (typeof document !== 'undefined') {
    !document.getElementById('lgp-css') && document.head.insertAdjacentHTML('beforeend', `<style id="lgp-css">
.modal:has(.lgp) .tbar-wrap{display:none}
.modal:has(.lgp) .modal-body{max-width:1500px;padding-top:.4rem;padding-bottom:.6rem}
.modal:has(.lgp) .modal-head{padding-top:.5rem;padding-bottom:.5rem}
.modal:has(.lgp) .sess-lbl{margin-bottom:.2rem}
.modal:has(.lgp) .task-lvl{margin:2px 0 6px}
.modal:has(.lgp) .task-q{margin-bottom:.5rem;line-height:1.4}
.modal:has(.lgp) .task-vis{padding:.7rem 1rem;line-height:1.45}
.lgp-top{text-align:right;margin-bottom:10px}
.lgp-clock{flex:none;display:inline-block;background:var(--surface2);border:1px solid var(--border);border-radius:999px;padding:4px 14px;font-size:14px;font-weight:700;color:var(--title);font-variant-numeric:tabular-nums}
.lgp{font-size:clamp(15px,.45vw + 11.5px,20px);display:flex;flex-wrap:nowrap;justify-content:flex-start;align-items:stretch;gap:1.6em;width:100%;min-width:0;min-height:20em;max-height:calc(100vh - 19rem);max-height:calc(100dvh - 19rem);margin:0 auto;text-align:left;line-height:1.45;-webkit-text-size-adjust:100%;text-size-adjust:100%}
.lgp>*{min-width:0;min-height:0}
.lgp>:first-child{flex:1 1 18em;overflow-y:auto;padding-right:.6em;overscroll-behavior:contain}
.lgp>:last-child{flex:0 1 auto;max-width:62%;display:flex;flex-direction:column;margin-left:auto}
.lgp-cl{margin:0;padding-left:1.3em;font-size:1em;color:var(--text)}
.lgp-cl li{margin:0 0 .5em;cursor:pointer}
.lgp-cl li:last-child{margin-bottom:0}
.lgp-cl li.x{text-decoration:line-through;opacity:.45}
.lgp-cl.s li{cursor:default}
.lgp-sc{flex:0 1 auto;min-height:0;max-width:100%;overflow:auto;-webkit-overflow-scrolling:touch}
.lgp-t{border-collapse:separate;border-spacing:0;margin:0 auto;width:max-content;font-size:.9em;border-top:1px solid var(--border2);border-left:1px solid var(--border2)}
.lgp-t th,.lgp-t td{border:solid var(--border2);border-width:0 1px 1px 0;padding:0;text-align:center}
.lgp-t th{background:var(--surface2);color:var(--title);font-weight:700}
.lgp-t .g{font-size:.85em;height:2.2em;padding:0 .4em;line-height:1}
.lgp-t .v{min-width:2.2em;vertical-align:bottom;padding:0 .1em}
.lgp-t .v span{display:inline-block;writing-mode:vertical-rl;transform:rotate(180deg);white-space:normal;max-height:9.5em;line-height:1.2;text-align:left;padding:.5em .15em;font-size:1em}
.lgp-t .r{position:sticky;left:0;z-index:1;text-align:left;padding:0 .6em;max-width:10em}
.lgp-t tr:first-child th{position:sticky;top:0;z-index:3}
.lgp-t tr:nth-child(2) th{position:sticky;top:calc(1.87em - 1px);z-index:3}
.lgp-t tr:first-child th.r{z-index:4}
.lgp-t .sep{border-left:2px solid var(--text3)}
.lgp-c{min-width:2.2em;height:calc(2.2em*var(--k,1));cursor:pointer;font-size:1.1em;font-weight:700;user-select:none;touch-action:manipulation;color:var(--text3);background:var(--bg)}
.lgp-c[data-s="1"]{background:var(--green-bg);color:var(--green)}
.lgp-c[data-s="3"]{background:rgba(250,204,21,.28);color:#e0a800}
.lgp-c.no{background:rgba(229,57,53,.42);color:#ff5252;box-shadow:inset 0 0 0 2px #e53935}
.lgp-c.miss{background:rgba(30,136,229,.3);color:#42a5f5;box-shadow:inset 0 0 0 2px #1e88e5}
.lgp-hr{flex:none;display:flex;align-items:center;justify-content:space-between;gap:.8em;margin:.5em 0}
.lgp-h{font-size:.85em;color:var(--text3);margin:0}
.lgp-n{font-size:.85em;color:var(--text3)}
.lgp-bb{flex:none;display:flex;gap:.6em}
.lgp-b{flex:1;font-size:1em;padding:.5em .8em}
.lgp-i{margin:.8em 0 0;font-size:.95em}
@media(max-width:900px){.lgp-c{min-width:2.6em;height:2.6em}.lgp-t .v{min-width:2.6em}.lgp{flex-wrap:wrap;justify-content:center;max-height:none}.lgp>:first-child{flex:1 1 100%;overflow:visible;padding:0}.lgp>:last-child{max-width:100%;margin:0 auto}}
</style>`);
  }
  if (typeof ICON_PATHS !== 'undefined')
    ICON_PATHS.logic_grid_kitchen = '<path d="M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z"/><path d="M6 17h12"/>';

  if (typeof window !== 'undefined' && !window.lgpFit) {
    window.lgpFit = () => {
      const el = document.querySelector('.lgp');
      if (!el) return;
      if (innerWidth <= 900) { el.style.maxHeight = ''; el.style.removeProperty('--k'); return; }
      const m = el.closest('.modal'), f = document.querySelector('.modal-foot');
      const top = el.getBoundingClientRect().top + (m ? m.scrollTop : 0);
      el.style.maxHeight = Math.max(320, innerHeight - top - (f ? f.offsetHeight : 0) - 24) + 'px';
      el.style.removeProperty('--k');
      const sc = el.querySelector('.lgp-sc'), c = el.querySelector('.lgp-c');
      if (!sc || !c || sc.scrollHeight <= sc.clientHeight + 1) return;
      const rows = el.querySelectorAll('.lgp-t tr').length - 2, h = c.offsetHeight;
      el.style.setProperty('--k', Math.max(0.65, (h - (sc.scrollHeight - sc.clientHeight) / rows) / h).toFixed(3));
    };
    window.lgpSoon = () => [0, 150, 600].forEach(d => setTimeout(window.lgpFit, d));
    addEventListener('resize', () => window.lgpFit());
  }

  if (typeof window !== 'undefined' && !window.lgpFs) {
    let full = false;
    const $ = id => document.getElementById(id);
    const sync = () => {
      const el = document.querySelector('.lgp'); if (!el) return;
      el.classList.toggle('fs', full);
      const b = el.querySelector('.lgp-fsb'); if (b) b.textContent = full ? '⤡ Свернуть' : '⛶ На весь экран';
      document.body.style.overflow = full ? 'hidden' : '';
      if (window.lgpFit) { lgpFit(); setTimeout(lgpFit, 60); }
    };
    window.lgpFs = () => {
      full = !full;
      try {
        const de = document.documentElement;
        if (full) { if (de.requestFullscreen) de.requestFullscreen().catch(() => {}); }
        else if (document.fullscreenElement) document.exitFullscreen();
      } catch (e) {}
      sync();
    };
    window.lgpNext = () => { if (full) lgpFs(); $('nxt-btn').click(); };
    window.lgpAfter = (ok, txt) => {
      const r = $('lgp-res'), n = $('lgp-next');
      if (r) { r.style.display = ''; r.className = 'lgp-res ' + (ok ? 'ok' : 'bad'); r.textContent = txt; }
      if (n) n.style.display = '';
    };
    window.lgpReset = () => {
      const r = $('lgp-res'), n = $('lgp-next');
      if (r) r.style.display = 'none';
      if (n) n.style.display = 'none';
    };
    document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement && full) { full = false; sync(); }
    });
    const soon = window.lgpSoon;
    window.lgpSoon = () => { setTimeout(sync, 0); if (soon) soon(); };
    if (!$('lgp-fs-css')) document.head.insertAdjacentHTML('beforeend', `<style id="lgp-fs-css">
.lgp-fsb{flex:none;font-size:12px;padding:.3em .8em;border:1px solid var(--border2);border-radius:8px;background:var(--surface2);color:var(--title);cursor:pointer;white-space:nowrap}
.lgp-res{flex:none;font-size:14px;font-weight:700;margin:.3em 0}
.lgp-res.ok{color:var(--green)}
.lgp-res.bad{color:#ff5252}
.lgp:not(.fs) #lgp-next{display:none!important}
.lgp.fs{position:fixed;inset:0;z-index:1000;height:100vh;height:100dvh;max-height:none!important;margin:0;padding:12px 16px;box-sizing:border-box;background:var(--bg);font-size:clamp(16px,.8vw + 9px,22px)}
.lgp.fs>:first-child{flex:0 0 30%;overflow-y:auto}
.lgp.fs>:last-child{flex:1 1 60%;max-width:none}
@media(max-width:900px){.lgp.fs{flex-direction:column;flex-wrap:nowrap}.lgp.fs>:first-child{flex:0 0 auto;max-height:38%}.lgp.fs>:last-child{flex:1 1 0;max-width:none}}
</style>`);
  }

  CATS.logic_grid_kitchen = {
    name: 'Кухонная логика', desc: 'Кто что готовит и почему',
    icon: '🍳', bg: '#ede4f6', fg: '#4a2a6b',
    gen() {
      const L = getLvl().id, n = SIZE[L - 1];
      let [A, B] = shu(pick(THEMES));
      if (A.g && !B.g) [A, B] = [B, A];
      let g = null;
      for (let i = 0; i < 15 && !g; i++) g = make(n, L, true, A, B, NAMES);
      while (!g) g = make(n, L, false, A, B, NAMES);
      g.subj = pick(SUBJ);
      const clues = shu(g.clues).map(x => text(g, L, x));
      startClock();
      lgpSoon();
      return {
        q: `Определи, кто из ${g.subj} ${A.ask} и ${B.ask}.`,
        vis: html(g, clues),
        opts: [],
        ans: g.P.map((p, i) => `${p} — ${g.C[g.tc[i]].n}, ${g.H[g.th[i]].n.toLowerCase()}`).join('; '),
        timer: 86400,
        lg: { n, tc: g.tc, th: g.th, st: g.P.map(() => Array(2 * n).fill(0)) }
      };
    }
  };
})();

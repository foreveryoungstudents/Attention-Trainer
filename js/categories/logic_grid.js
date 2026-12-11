/* ── LOGIC GRID: логическая таблица ── */
(function () {
  const NAMES = ['Коля','Наташа','Маша','Саша','Таня','Дима','Катя','Вова','Оля','Миша'];
  const CITIES = [
    { name: 'Казань',          p: ['живёт в Казани', 'живёт в столице Татарстана'],
                               n: ['не живёт в Казани', 'не живёт в столице Татарстана'] },
    { name: 'Санкт-Петербург', p: ['живёт в Санкт-Петербурге', 'живёт в городе на Неве'],
                               n: ['не живёт в Санкт-Петербурге', 'не живёт в городе на Неве'] },
    { name: 'Екатеринбург',    p: ['живёт в Екатеринбурге', 'живёт в столице Урала'],
                               n: ['не живёт в Екатеринбурге', 'не живёт в столице Урала'] },
    { name: 'Москва',          p: ['живёт в Москве', 'живёт в столице Российской Федерации'],
                               n: ['не живёт в Москве', 'не живёт в столице Российской Федерации'] },
    { name: 'Новосибирск',     p: ['живёт в Новосибирске', 'живёт в городе, через который протекает река Обь'],
                               n: ['не живёт в Новосибирске', 'не живёт в городе, через который протекает река Обь'] },
  ];
  const HOBS = [
    { name: 'Плавание',         p: ['занимается плаванием', 'ходит в бассейн'],
                               n: ['не занимается плаванием', 'не ходит в бассейн'] },
    { name: 'Футбол',           p: ['играет в футбол', 'хорошо забивает голы'],
                               n: ['не играет в футбол', 'не забивает голы'] },
    { name: 'Литература',       p: ['любит литературу', 'любит ходить в библиотеку'],
                               n: ['не любит литературу', 'не любит ходить в библиотеку'] },
    { name: 'Фигурное катание', p: ['занимается фигурным катанием', 'катается на коньках'],
                               n: ['не занимается фигурным катанием', 'не катается на коньках'] },
    { name: 'Музыка',           p: ['занимается музыкой', 'играет на пианино'],
                               n: ['не занимается музыкой', 'не играет на пианино'] },
  ];

  const SIZE   = [3, 4, 5, 5];
  const RIDDLE = [0, 0.3, 0.6, 0.85];
  const TIMER  = [60, 120, 200, 260];
  const MAXCL  = [4, 6, 9, 9];

  const perms = n => {
    const out = [];
    (function f(a, rest) {
      if (!rest.length) { out.push(a); return; }
      rest.forEach((x, i) => f([...a, x], rest.filter((_, j) => j !== i)));
    })([], [...Array(n).keys()]);
    return out;
  };

  const countSol = (n, clues, limit) => {
    const P = perms(n);
    const cp = P.filter(c => clues.every(k => k.t !== 'pc' || ((c[k.a] === k.b) !== k.neg)));
    const hp = P.filter(h => clues.every(k => k.t !== 'ph' || ((h[k.a] === k.b) !== k.neg)));
    let cnt = 0;
    for (const c of cp) for (const h of hp) {
      if (clues.every(k => k.t !== 'ch' || ((h[c.indexOf(k.a)] === k.b) !== k.neg)) && ++cnt >= limit) return cnt;
    }
    return cnt;
  };

  function makeClues(n, cs, hs, lvl) {
    const cand = [];
    for (let p = 0; p < n; p++) for (let c = 0; c < n; c++) cand.push({ t: 'pc', a: p, b: c, neg: cs[p] !== c });
    for (let p = 0; p < n; p++) for (let h = 0; h < n; h++) cand.push({ t: 'ph', a: p, b: h, neg: hs[p] !== h });
    for (let c = 0; c < n; c++) for (let h = 0; h < n; h++) cand.push({ t: 'ch', a: c, b: h, neg: hs[cs.indexOf(c)] !== h });
    const bias = lvl <= 2 ? 0.6 : 0;
    const sorted = cand.map(k => [Math.random() + (k.neg ? bias : 0) + (k.t === 'ch' && lvl >= 3 ? -0.3 : 0), k])
                       .sort((x, y) => x[0] - y[0]).map(x => x[1]);
    let clues = [];
    for (const k of sorted) {
      clues.push(k);
      if (countSol(n, clues, 2) === 1) break;
    }
    for (const k of shu(clues)) {
      const rest = clues.filter(x => x !== k);
      if (rest.length && countSol(n, rest, 2) === 1) clues = rest;
    }
    return shu(clues);
  }

  function clueText(k, names, cities, hobs, rp) {
    const w = (it, neg) => { const a = neg ? it.n : it.p; return a[a.length > 1 && Math.random() < rp ? 1 + Math.floor(Math.random() * (a.length - 1)) : 0]; };
    if (k.t === 'pc') return `${names[k.a]} ${w(cities[k.b], k.neg)}.`;
    if (k.t === 'ph') return `${names[k.a]} ${w(hobs[k.b], k.neg)}.`;
    return Math.random() < 0.5
      ? `Тот, кто ${w(cities[k.a], false)}, ${w(hobs[k.b], k.neg)}.`
      : `Тот, кто ${w(hobs[k.b], false)}, ${w(cities[k.a], k.neg)}.`;
  }

  if (typeof document !== 'undefined' && !document.getElementById('lg-css')) {
    const st = document.createElement('style');
    st.id = 'lg-css';
    st.textContent = `
.lg-t { border-collapse: collapse; margin: 0 auto; }
.lg-t th, .lg-t td { border: 1px solid var(--border2); }
.lg-t .lg-g { font-size: 13px; font-weight: 700; letter-spacing: .09em; text-transform: uppercase; color: var(--text2); padding: 6px 4px; border-width: 2px; background: var(--surface2); }
.lg-t .lg-h { width: clamp(32px, 6vw, 44px); height: 132px; padding: 6px 2px; background: var(--surface); }
.lg-t .lg-h span { display: block; writing-mode: vertical-rl; transform: rotate(180deg); margin: 0 auto; max-height: 120px; font-size: 13px; font-weight: 600; line-height: 1.15; color: var(--text); }
.lg-t .lg-r { padding: 0 14px; font-size: 16px; font-weight: 600; color: var(--text); background: var(--surface); text-align: center; white-space: nowrap; }
.lg-t td { width: clamp(32px, 6vw, 44px); height: clamp(32px, 6vw, 44px); text-align: center; font-size: 20px; font-weight: 700; line-height: 1; cursor: pointer; user-select: none; background: var(--surface); color: var(--text); transition: background .15s; }
.lg-t td:hover { background: var(--surface2); }
.lg-t td.lg-x { color: var(--text3); }
.lg-t td.lg-sep, .lg-t .lg-g.lg-sep, .lg-t .lg-h.lg-sep { border-left: 2px solid var(--text2); }
.lg-t td.ok { background: var(--green-bg); color: var(--green); }
.lg-t td.no { background: var(--red-bg); color: var(--red); }
.lg-t td.miss { box-shadow: inset 0 0 0 2px var(--green-bd); }
.lg-cl { display: inline-block; text-align: left; font-size: 17px; line-height: 1.6; padding-left: 1.5rem; }
.lg-cl li::marker { font-weight: 700; }
.lg-act { margin-top: 1rem; }`;
    document.head.appendChild(st);
  }

  window.lgCell = function (p, j) {
    const L = STATE.scratch.lg;
    if (!L || STATE.answered) return;
    L.g[p][j] = (L.g[p][j] + 1) % 3;
    const td = document.getElementById(`lg-${p}-${j}`);
    td.textContent = ['', '✗', '✓'][L.g[p][j]];
    td.classList.toggle('lg-x', L.g[p][j] === 1);
  };

  window.lgCheck = function () {
    const L = STATE.scratch.lg;
    if (!L || STATE.answered) return;
    STATE.answered = true;
    stopTimer();
    STATE.scTot++;
    let ok = true;
    for (let p = 0; p < L.n; p++) for (let j = 0; j < 2 * L.n; j++) {
      const right = j === L.cs[p] || j === L.n + L.hs[p];
      const mark = L.g[p][j] === 2;
      const td = document.getElementById(`lg-${p}-${j}`);
      if (mark && right) td.classList.add('ok');
      else if (mark) { td.classList.add('no'); ok = false; }
      else if (right) { td.classList.add('miss'); ok = false; }
    }
    if (ok) STATE.scOk++;
    showFb(ok, L.ans);
    updScore();
    const b = document.getElementById('lg-chk'); if (b) b.disabled = true;
    document.getElementById('nxt-btn').style.display = 'block';
  };

  const DEFAULT = {
    intro: 'Подумай и определи, кто из детей в каком городе живёт и чем любит заниматься.',
    names: NAMES, A: { title: 'Города', items: CITIES }, B: { title: 'Хобби', items: HOBS }
  };

  const cl = s => String(s).replace(/[<>&"]/g, '');
  const cleanItems = g => ({ title: cl(g.title), items: g.items.map(i => ({ name: cl(i.name), p: i.p.map(cl), n: i.n.map(cl) })) });

  function build(cfg, lvl) {
    const n = Math.min(SIZE[lvl - 1], cfg.names.length, cfg.A.items.length, cfg.B.items.length);
    const gA = cleanItems(cfg.A), gB = cleanItems(cfg.B);
    const names = shu(cfg.names.map(cl)).slice(0, n), A = shu(gA.items).slice(0, n), B = shu(gB.items).slice(0, n);
    const cs = shu([...Array(n).keys()]), hs = shu([...Array(n).keys()]);
    let clues;
    for (let i = 0; i < 30; i++) { clues = makeClues(n, cs, hs, lvl); if (clues.length <= MAXCL[lvl - 1]) break; }
    const ans = names.map((nm, p) => `${nm} — ${A[cs[p]].name}, ${B[hs[p]].name.toLowerCase()}`).join('; ');
    (STATE.scratch = STATE.scratch || {}).lg = { n, cs, hs, ans, g: names.map(() => Array(2 * n).fill(0)) };

    const hd = (nm, sep) => `<th class="lg-h${sep ? ' lg-sep' : ''}"><span>${nm}</span></th>`;
    const blank = '<th style="border:none;background:none"></th>';
    const head =
      `<tr>${blank}<th class="lg-g" colspan="${n}">${gA.title}</th><th class="lg-g lg-sep" colspan="${n}">${gB.title}</th></tr>` +
      `<tr>${blank}${A.map(c => hd(c.name, 0)).join('')}${B.map((h, i) => hd(h.name, i === 0)).join('')}</tr>`;
    const rows = names.map((nm, p) =>
      `<tr><th class="lg-r">${nm}</th>${Array.from({ length: 2 * n }, (_, j) =>
        `<td id="lg-${p}-${j}" class="${j === n ? 'lg-sep' : ''}" onclick="lgCell(${p},${j})"></td>`).join('')}</tr>`).join('');
    const list = clues.map(k => `<li>${clueText(k, names, A, B, RIDDLE[lvl - 1])}</li>`).join('');
    const intro = cfg.intro || `Заполни таблицу по условиям: ${gA.title.toLowerCase()} и ${gB.title.toLowerCase()}.`;
    return {
      q: `<div style="font-weight:700;margin-bottom:.5rem">${intro}</div><ol class="lg-cl">${list}</ol>`,
      vis: `<table class="lg-t">${head}${rows}</table>
            <div class="lg-act"><button class="next-btn" id="lg-chk" onclick="lgCheck()">Проверить</button></div>
            <div style="font-size:14px;color:var(--text3);margin-top:8px">Клик по клетке: ✗ → ✓ → пусто</div>`,
      ans, opts: [], timer: TIMER[lvl - 1]
    };
  }

  window.LOGIC_GRID = { build };

  CATS.logic_grid = {
    name: 'Логическая таблица', desc: 'Определи, кто где живёт и чем увлекается',
    icon: '🧩', bg: '#e6f1fb', fg: '#0c447c',
    gen: () => build(DEFAULT, getLvl().id)
  };

  const sec = SECTIONS.find(s => s.label === 'Мышление и логика');
  if (sec && !sec.cats.includes('logic_grid')) sec.cats.push('logic_grid');
  if (typeof ICON_PATHS !== 'undefined') ICON_PATHS.logic_grid =
    '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M9 3v18"/><path d="m12 15 2 2 4-4"/>';
})();

/* ═══════════════════════════════════════════════════════════
   МАТЕМАТИЧЕСКИЙ КРОССВОРД — одна категория, 4 уровня
   Три строки-примера (по 3–4 действия) и столбцы-примеры из двух действий.
   Часть чисел и знаков спрятана: их нужно вписать (числа) или выбрать нажатием на «?» (знаки).
   Приоритет действий обычный: × и : раньше + и −. На 1 не умножаем и не делим.
   Уровень берётся из движка (getLvl().id), своего выбора уровня и таймера нет.
   1 — 3 числа в строке, окошки для промежуточного результата, × и :
   2 — 4 числа, все четыре действия
   3 — 4 числа, часть знаков скрыта
   4 — числа до 50, больше скрытых знаков
   Засчитывается, если сетка решена без подсказок. «Ответ» показывает решение (не засчитывается).
   Чтобы подсказки не лишали балла — поставьте MCW_HINT_BREAKS_SCORE = false.
═══════════════════════════════════════════════════════════ */

const MCW_HINT_BREAKS_SCORE = true;

/* ===== Математический кроссворд: ядро (генератор + проверка) ===== */
(function (root) {
  const MAXV = 999;
  const SYM = { '*': '×', '/': ':', '+': '+', '-': '−' };

  // Настройки 4 уровней
  const LEVELS = {
    1: { name: 'Лёгкий',  K: 3, vcols: [0, 1, 3], scratch: true, ops: ['*', '/'],           startLo: 6, startHi: 40, lo: 2, hi: 12, hiddenNums: 6,  hiddenOps: 0, eqCap: 3, minRes: 6 },
    2: { name: 'Средний', K: 4, vcols: [0, 2, 4], ops: ['*', '/', '+', '-'], startLo: 6, startHi: 60, lo: 2, hi: 20, hiddenNums: 9,  hiddenOps: 0, eqCap: 3, minRes: 6 },
    3: { name: 'Сложный', K: 4, vcols: [0, 2, 4], ops: ['*', '/', '+', '-'], startLo: 8, startHi: 90, lo: 2, hi: 30, hiddenNums: 9, hiddenOps: 2, eqCap: 4, minRes: 8 },
    4: { name: 'Экстрем', K: 4, vcols: [0, 2, 4], ops: ['*', '/', '+', '-'], startLo: 10, startHi: 150, lo: 2, hi: 50, hiddenNums: 10, hiddenOps: 4, eqCap: 4, minRes: 10 }
  };

  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // x o y: только целые положительные результаты, деление нацело
  // Умножение и деление на 1 не допускаются (18 : 1 и 18 × 1 — один и тот же результат, решение стало бы неоднозначным)
  function applyOp(x, o, y) {
    let r;
    if (o === '*') { if (x === 1 || y === 1) return null; r = x * y; }
    else if (o === '/') { if (!y || y === 1 || x % y) return null; r = x / y; }
    else if (o === '+') r = x + y;
    else r = x - y;
    return (r > 0 && r <= MAXV) ? r : null;
  }

  // Цепочка a o b o c o d с обычным приоритетом (× и : раньше + и −)
  function evalChain(nums, ops) {
    const terms = [nums[0]], adds = [];
    for (let i = 0; i < ops.length; i++) {
      const o = ops[i], n = nums[i + 1];
      if (o === '*' || o === '/') {
        const r = applyOp(terms[terms.length - 1], o, n);
        if (r == null) return null;
        terms[terms.length - 1] = r;
      } else { adds.push(o); terms.push(n); }
    }
    let acc = terms[0];
    for (let k = 0; k < adds.length; k++) {
      acc = adds[k] === '+' ? acc + terms[k + 1] : acc - terms[k + 1];
      if (acc <= 0 || acc > MAXV) return null;
    }
    return acc;
  }

  function divisors(t, lo, hi) {
    const d = [];
    for (let i = lo; i <= hi && i <= t; i++) if (t % i === 0) d.push(i);
    return d;
  }

  // Строка: 4 числа + результат, 3 знака
  function genChain(cfg) {
    for (let t = 0; t < 200; t++) {
      const ops = []; for (let i = 0; i < cfg.K - 1; i++) ops.push(pick(cfg.ops));
      const nums = [rnd(cfg.startLo, cfg.startHi)];
      let term = nums[0], ok = true;
      for (let i = 0; i < cfg.K - 1; i++) {
        const o = ops[i]; let n;
        if (o === '*') { n = rnd(cfg.lo, cfg.hi); term *= n; }
        else if (o === '/') {
          const d = divisors(term, cfg.lo, cfg.hi);
          if (!d.length) { ok = false; break; }
          n = pick(d); term /= n;
        } else { n = rnd(cfg.lo, cfg.hi); term = n; }
        nums.push(n);
      }
      if (!ok) continue;
      const res = evalChain(nums, ops);
      if (res == null || res < cfg.minRes) continue;
      return { nums: [...nums, res], ops };
    }
    return null;
  }

  function allCombos(ops, len) {
    let out = [[]];
    for (let i = 0; i < len; i++) { const nx = []; for (const p of out) for (const o of ops) nx.push([...p, o]); out = nx; }
    return shuffle(out);
  }

  // Нижняя строка: известны числа в столбцах vcols (из вертикалей), остальные подбираем
  function solveRow(cfg, z) {
    const K = cfg.K, free = [];
    for (let c = 0; c < K; c++) if (cfg.vcols.indexOf(c) < 0) free.push(c);
    const base = new Array(K + 1);
    cfg.vcols.forEach((c, j) => { base[c] = z[j]; });
    const combos = allCombos(cfg.ops, K - 1);
    const vals = []; for (let v = cfg.lo; v <= cfg.hi; v++) vals.push(v);
    const tryFree = (idx, row, combo) => {
      if (idx === free.length) return evalChain(row.slice(0, K), combo) === row[K] ? row.slice() : null;
      const order = shuffle(vals.slice());
      for (const v of order) { row[free[idx]] = v; const r = tryFree(idx + 1, row, combo); if (r) return r; }
      return null;
    };
    for (const combo of combos) {
      const r = tryFree(0, base.slice(), combo);
      if (r) return { nums: r, ops: combo };
    }
    return null;
  }


  // Можно ли восстановить все скрытые клетки, решая равенства с одной неизвестной
  function solvable(p, cfg, hid) {
    const K = cfg.K, N = K + 1, VC = cfg.vcols;
    const kN = hid.n.map(r => r.map(h => !h));
    const kH = hid.h.map(r => r.map(h => !h));
    const kV = hid.v.map(h => !h);
    let changed = true;
    while (changed) {
      changed = false;
      for (let r = 0; r < 3; r++) {
        const unN = [], unO = [];
        for (let c = 0; c < N; c++) if (!kN[r][c]) unN.push(c);
        for (let k = 0; k < K - 1; k++) if (!kH[r][k]) unO.push(k);
        if (unN.length + unO.length !== 1) continue;
        const nums = p.nums[r].slice(0, K), ops = p.hops[r].slice(), res = p.nums[r][K];
        if (unN.length) {
          const c = unN[0]; let cnt = 0;
          for (let v = 1; v <= MAXV; v++) {
            let ok;
            if (c === K) ok = evalChain(nums, ops) === v;
            else { const t = nums.slice(); t[c] = v; ok = evalChain(t, ops) === res; }
            if (ok && ++cnt > 1) break;
          }
          if (cnt === 1) { kN[r][c] = true; changed = true; }
        } else {
          const k = unO[0]; let cnt = 0;
          for (const o of cfg.ops) { const t = ops.slice(); t[k] = o; if (evalChain(nums, t) === res) cnt++; }
          if (cnt === 1) { kH[r][k] = true; changed = true; }
        }
      }
      for (let j = 0; j < 3; j++) {
        const c = VC[j];
        const unN = [], unO = [];
        for (let r = 0; r < 3; r++) if (!kN[r][c]) unN.push(r);
        if (!kV[j]) unO.push(0);
        if (unN.length + unO.length !== 1) continue;
        const x = p.nums[0][c], y = p.nums[1][c], z = p.nums[2][c], o = p.vops[j];
        if (unN.length) {
          const r = unN[0]; let cnt = 0;
          for (let v = 1; v <= MAXV; v++) {
            const X = r === 0 ? v : x, Y = r === 1 ? v : y, Z = r === 2 ? v : z;
            if (applyOp(X, o, Y) === Z && ++cnt > 1) break;
          }
          if (cnt === 1) { kN[r][c] = true; changed = true; }
        } else {
          let cnt = 0;
          for (const oo of cfg.ops) if (applyOp(x, oo, y) === z) cnt++;
          if (cnt === 1) { kV[j] = true; changed = true; }
        }
      }
    }
    return kN.every(r => r.every(Boolean)) && kH.every(r => r.every(Boolean)) && kV.every(Boolean);
  }

  // Считает решения головоломки с пропусками (до 2). Возвращает 0, 1 или 2 (2 = «несколько или не удалось доказать»).
  function countSolutions(p, cfg, hid) {
    const K = cfg.K, N = K + 1, VC = cfg.vcols;
    let nodes = 0, sols = 0, aborted = false;
    const st0 = {
      n: p.nums.map((r, i) => r.map((v, c) => hid.n[i][c] ? 0 : v)),
      h: p.hops.map((r, i) => r.map((o, k) => hid.h[i][k] ? null : o)),
      v: p.vops.map((o, j) => hid.v[j] ? null : o)
    };
    const clone = s => ({ n: s.n.map(r => r.slice()), h: s.h.map(r => r.slice()), v: s.v.slice() });

    // Все равенства: строки и столбцы; возвращает список неизвестных каждого
    function unknownsOf(s) {
      const eqs = [];
      for (let r = 0; r < 3; r++) {
        const u = [];
        for (let c = 0; c < N; c++) if (!s.n[r][c]) u.push({ t: 'n', r, c });
        for (let k = 0; k < K - 1; k++) if (!s.h[r][k]) u.push({ t: 'h', r, k });
        eqs.push({ kind: 'row', r, u });
      }
      for (let j = 0; j < 3; j++) {
        const u = [];
        for (let r = 0; r < 3; r++) if (!s.n[r][VC[j]]) u.push({ t: 'n', r, c: VC[j] });
        if (!s.v[j]) u.push({ t: 'v', j });
        eqs.push({ kind: 'col', j, u });
      }
      return eqs;
    }
    function holds(s, e) {
      if (e.kind === 'row') return evalChain(s.n[e.r].slice(0, K), s.h[e.r]) === s.n[e.r][K];
      const c = VC[e.j];
      return applyOp(s.n[0][c], s.v[e.j], s.n[1][c]) === s.n[2][c];
    }
    const setCell = (s, x, val) => { if (x.t === 'n') s.n[x.r][x.c] = val; else if (x.t === 'h') s.h[x.r][x.k] = val; else s.v[x.j] = val; };
    const domain = x => x.t === 'n' ? null : cfg.ops;

    // Выводим всё, что можно, из равенств с одной неизвестной. false — противоречие.
    function propagate(s) {
      let changed = true;
      while (changed) {
        changed = false;
        for (const e of unknownsOf(s)) {
          if (e.u.length === 0) { if (!holds(s, e)) return false; continue; }
          if (e.u.length !== 1) continue;
          const x = e.u[0], found = [];
          if (x.t === 'n') { for (let v = 1; v <= MAXV && found.length < 2; v++) { setCell(s, x, v); if (holds(s, e)) found.push(v); } }
          else for (const o of cfg.ops) { setCell(s, x, o); if (holds(s, e)) found.push(o); }
          setCell(s, x, x.t === 'n' ? 0 : null);
          if (found.length === 0) return false;
          if (found.length === 1) { setCell(s, x, found[0]); changed = true; }
        }
      }
      return true;
    }

    function solve(s) {
      if (aborted || sols >= 2) return;
      if (++nodes > 400) { aborted = true; return; }
      if (!propagate(s)) return;
      const eqs = unknownsOf(s).filter(e => e.u.length > 0);
      if (!eqs.length) { sols++; return; }
      // ветвимся по знакам, если есть; иначе по числу из самого «короткого» равенства
      let cell = null;
      for (const e of eqs) for (const x of e.u) if (x.t !== 'n') { cell = x; break; }
      if (!cell) { eqs.sort((a, b) => a.u.length - b.u.length); cell = eqs[0].u[0]; }
      const vals = cell.t === 'n' ? Array.from({ length: MAXV }, (_, i) => i + 1) : cfg.ops;
      for (const val of vals) {
        const t = clone(s); setCell(t, cell, val);
        // быстрый отсев: равенства, где клетка участвует
        solve(t);
        if (aborted || sols >= 2) return;
      }
    }
    solve(clone(st0));
    if (aborted) return 2;
    return sols;
  }

  // Прячем клетки так, чтобы решение было единственным
  function dig(p, cfg) {
    const K = cfg.K, N = K + 1;
    const hid = { n: [0, 1, 2].map(() => new Array(N).fill(false)),
                  h: [0, 1, 2].map(() => new Array(K - 1).fill(false)), v: [false, false, false] };
    const cells = [];
    for (let r = 0; r < 3; r++) for (let c = 0; c < N; c++) cells.push({ t: 'n', r, c });
    for (let r = 0; r < 3; r++) for (let k = 0; k < K - 1; k++) cells.push({ t: 'h', r, k });
    for (let j = 0; j < 3; j++) cells.push({ t: 'v', j });
    const set = (x, val) => { if (x.t === 'n') hid.n[x.r][x.c] = val; else if (x.t === 'h') hid.h[x.r][x.k] = val; else hid.v[x.j] = val; };
    let nN = 0, nO = 0;
    shuffle(cells);
    // сначала дешёвая логическая проверка, затем полный подсчёт решений
    for (const x of cells) {
      const isN = x.t === 'n';
      if (isN ? nN >= cfg.hiddenNums : nO >= cfg.hiddenOps) continue;
      set(x, true);
      if (solvable(p, cfg, hid) || countSolutions(p, cfg, hid) === 1) { if (isN) nN++; else nO++; }
      else set(x, false);
    }
    return hid;
  }

  function generate(level) {
    const cfg = LEVELS[level];
    for (let att = 0; att < 40000; att++) {
      const r0 = genChain(cfg), r1 = genChain(cfg);
      if (!r0 || !r1) continue;
      const vops = [], z = []; let good = true;
      for (const c of cfg.vcols) {
        const cand = cfg.ops.filter(o => { const q = applyOp(r0.nums[c], o, r1.nums[c]); return q != null && q >= 4; });
        if (!cand.length) { good = false; break; }
        const o = pick(cand);
        vops.push(o); z.push(applyOp(r0.nums[c], o, r1.nums[c]));
      }
      if (!good) continue;
      const r2 = solveRow(cfg, z);
      if (!r2) continue;
      const p = { level, ops: cfg.ops, K: cfg.K, vcols: cfg.vcols, scratch: !!cfg.scratch,
        nums: [r0.nums, r1.nums, r2.nums], hops: [r0.ops, r1.ops, r2.ops], vops };
      p.hidden = dig(p, cfg);
      return p;
    }
    return null;
  }

  // Проверка заполненной сетки: любое решение, где все равенства верны
  function check(nums, hops, vops, K, vcols) {
    const rows = [0, 1, 2].map(r => evalChain(nums[r].slice(0, K), hops[r]) === nums[r][K]);
    const cols = [0, 1, 2].map(j => applyOp(nums[0][vcols[j]], vops[j], nums[1][vcols[j]]) === nums[2][vcols[j]]);
    return { rows, cols, ok: rows.every(Boolean) && cols.every(Boolean) };
  }

  root.MathCrossword = { LEVELS, SYM, generate, check, evalChain, applyOp };
  if (typeof module !== 'undefined') module.exports = root.MathCrossword;
})(typeof window !== 'undefined' ? window : globalThis);

/* ===== Категория и задание ===== */
CATS.math_crossword = {
  name: 'Математический кроссворд', desc: 'впиши числа и знаки, чтобы примеры сошлись',
  icon: '🧩', bg: '#faeeda', fg: '#633806',
  gen() { return makeMathCrosswordTask(getLvl().id); }
};

function makeMathCrosswordTask(level) {
  let puz = window.MathCrossword.generate(level);
  for (let i = 0; !puz && i < 3; i++) puz = window.MathCrossword.generate(level);   // генерация вероятностная
  if (!puz) puz = window.MathCrossword.generate(1);
  return {
    type: 'math_crossword', level: puz.level, puz,
    vals: {},      // 'n-r-c' / 'm-r' -> введённая строка
    ops: {},       // 'h-r-k' / 'v-j' -> выбранный знак ('' если не выбран)
    hinted: {},    // ключи клеток, открытых подсказкой
    hints: 0, done: false
  };
}

/* ===== Интерфейс ===== */
function renderMathCrossword() {
  const t = STATE.curTask, M = window.MathCrossword, p = t.puz;
  const area = document.getElementById('task-area');
  const K = p.K, N = K + 1;

  area.innerHTML = `
    <div class="task-q">Заполните пустые клетки так, чтобы все примеры по строкам и столбцам были верными.</div>
    <div class="mcw">
      <div class="mcw-board"><div class="mcw-grid" id="mcw-grid"></div></div>
      ${p.scratch ? '<p class="mcw-note">Пунктирные окошки для промежуточного результата первого действия.</p>' : ''}
      <div class="mcw-msg" id="mcw-msg"></div>
      <div class="mcw-actions">
        <button type="button" class="next-btn" id="mcw-check">Проверить</button>
        <button type="button" class="btn-sm" id="mcw-hint">Подсказка</button>
        <button type="button" class="btn-sm" id="mcw-show">Ответ</button>
      </div>
      <div class="mcw-stats">Подсказок: <b id="mcw-hints">${t.hints}</b></div>
   </div>`;

  const grid = document.getElementById('mcw-grid');
  const cells = [];
  for (let R = 0; R < 5; R++) for (let C = 0; C < 9; C++) {
    const d = document.createElement('div'); d.className = 'mcw-c void'; grid.appendChild(d); cells.push(d);
  }
  const at = (R, C) => cells[R * 9 + C];
  const setStatic = (el, cls, txt) => { el.className = 'mcw-c ' + cls; el.textContent = txt; };
  // логический столбец -> колонка сетки; знак k -> колонка сетки; колонка последнего «=»
  const numCol = p.scratch ? [0, 2, 6, 8] : [0, 2, 4, 6, 8];
  const opCol = p.scratch ? [1, 5] : [1, 3, 5];

  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < N; c++) {
      const el = at(r * 2, numCol[c]);
      if (p.hidden.n[r][c]) mcwInput(el, 'n-' + r + '-' + c, false);
      else setStatic(el, 'num', p.nums[r][c]);
    }
    for (let k = 0; k < K - 1; k++) {
      const el = at(r * 2, opCol[k]);
      if (p.hidden.h[r][k]) mcwOp(el, 'h-' + r + '-' + k);
      else setStatic(el, 'op', M.SYM[p.hops[r][k]]);
    }
    setStatic(at(r * 2, 7), 'eq', '=');
    if (p.scratch) { setStatic(at(r * 2, 3), 'eq', '='); mcwInput(at(r * 2, 4), 'm-' + r, true); }
  }
  p.vcols.forEach((c, j) => {
    const C = numCol[c], el = at(1, C);
    if (p.hidden.v[j]) mcwOp(el, 'v-' + j); else setStatic(el, 'op', M.SYM[p.vops[j]]);
    setStatic(at(3, C), 'eq', '=');
  });

  document.getElementById('mcw-check').onclick = mcwCheck;
  document.getElementById('mcw-hint').onclick = () => mcwReveal(true);
  document.getElementById('mcw-show').onclick = mcwGiveUp;

  const first = grid.querySelector('input:not(.scratch)'); if (first && !t.done) first.focus();
}

function mcwInput(el, key, scratch) {
  const t = STATE.curTask;
  el.className = 'mcw-c';
  const i = document.createElement('input');
  i.type = 'text'; i.inputMode = 'numeric'; i.maxLength = 3; i.autocomplete = 'off';
  i.dataset.key = key; i.value = t.vals[key] || '';
  if (scratch) { i.className = 'scratch'; i.placeholder = '·'; i.title = 'Промежуточный результат (по желанию)'; }
  i.addEventListener('input', () => {
    i.value = i.value.replace(/\D/g, '').slice(0, 3);
    t.vals[key] = i.value; mcwClearMarks(); mcwMsg('');
  });
  i.addEventListener('keydown', e => { if (e.key === 'Enter') mcwCheck(); });
  el.appendChild(i);
}

function mcwOp(el, key) {
  const t = STATE.curTask, M = window.MathCrossword;
  el.className = 'mcw-c';
  const b = document.createElement('button');
  b.type = 'button'; b.dataset.key = key;
  if (!(key in t.ops)) t.ops[key] = '';
  b.textContent = t.ops[key] ? M.SYM[t.ops[key]] : '?';
  b.addEventListener('click', () => {
    if (t.done || STATE.answered || b.classList.contains('hint')) return;
    const list = t.puz.ops, cur = list.indexOf(t.ops[key]);
    t.ops[key] = list[(cur + 1) % list.length];
    b.textContent = M.SYM[t.ops[key]];
    mcwClearMarks(); mcwMsg('');
  });
  el.appendChild(b);
}

function mcwClearMarks() {
  document.querySelectorAll('#mcw-grid .bad,#mcw-grid .ok').forEach(e => e.classList.remove('bad', 'ok'));
}
function mcwMsg(txt, cls) {
  const m = document.getElementById('mcw-msg'); if (!m) return;
  m.textContent = txt; m.className = 'mcw-msg' + (cls ? ' ' + cls : '');
}
const mcwEl = key => document.querySelector('#mcw-grid [data-key="' + key + '"]');

/* Текущие значения (null — клетка не заполнена) */
function mcwRead() {
  const t = STATE.curTask, p = t.puz;
  const nums = p.nums.map(r => r.slice()), hops = p.hops.map(r => r.slice()), vops = p.vops.slice();
  let empty = 0;
  for (let r = 0; r < 3; r++) for (let c = 0; c <= p.K; c++) if (p.hidden.n[r][c]) {
    const v = t.vals['n-' + r + '-' + c] || '';
    if (v === '') { empty++; nums[r][c] = null; } else nums[r][c] = +v;
  }
  Object.keys(t.ops).forEach(k => {
    const q = k.split('-');
    if (!t.ops[k]) { empty++; return; }
    if (q[0] === 'h') hops[+q[1]][+q[2]] = t.ops[k]; else vops[+q[1]] = t.ops[k];
  });
  return { nums, hops, vops, empty };
}

function mcwCheck() {
  const t = STATE.curTask;
  if (!t || t.type !== 'math_crossword' || t.done || STATE.answered) return;
  const M = window.MathCrossword, p = t.puz, v = mcwRead();
  if (v.empty) { mcwMsg('Заполните все пустые клетки (осталось ' + v.empty + ')'); return; }
  const res = M.check(v.nums, v.hops, v.vops, p.K, p.vcols);
  mcwClearMarks();

  // окошки промежуточных результатов: если заполнены, должны совпасть с первым действием
  let badScratch = 0;
  if (p.scratch) for (let r = 0; r < 3; r++) {
    const e = mcwEl('m-' + r);
    if (e && e.value !== '' && +e.value !== M.applyOp(v.nums[r][0], v.hops[r][0], v.nums[r][1])) { e.classList.add('bad'); badScratch++; }
  }
  if (res.ok && !badScratch) { mcwFinish(true); return; }

  const mark = key => { const e = mcwEl(key); if (e) e.classList.add('bad'); };
  res.rows.forEach((ok, r) => { if (!ok) {
    for (let c = 0; c <= p.K; c++) mark('n-' + r + '-' + c);
    for (let k = 0; k < p.K - 1; k++) mark('h-' + r + '-' + k);
  }});
  res.cols.forEach((ok, j) => { if (!ok) {
    for (let r = 0; r < 3; r++) mark('n-' + r + '-' + p.vcols[j]);
    mark('v-' + j);
  }});
  const wrong = res.rows.filter(x => !x).length + res.cols.filter(x => !x).length;
  if (wrong) mcwMsg('Неверных примеров: ' + wrong + '. Красным выделены клетки из них.', 'bad');
  else mcwMsg('Примеры верны, но в промежуточных окошках ошибка. Исправьте или очистите их.', 'bad');
}

/* Завершение задания: solved=true — сетка решена, false — показан ответ */
function mcwFinish(solved) {
  const t = STATE.curTask;
  t.done = true; STATE.answered = true; STATE.scTot++;
  const clean = solved && !(MCW_HINT_BREAKS_SCORE && t.hints > 0);
  if (clean) STATE.scOk++;
  document.querySelectorAll('#mcw-grid input,#mcw-grid button').forEach(e => {
    if (e.tagName === 'INPUT') e.readOnly = true;
    if (solved) e.classList.add('ok');
  });
  ['mcw-check', 'mcw-hint', 'mcw-show'].forEach(id => { const b = document.getElementById(id); if (b) b.disabled = true; });
  showFb(clean, solved ? '' : 'решение показано в сетке');
  if (solved && !clean) {
    const fb = document.getElementById('fb');
    fb.textContent = 'Сетка решена, но с подсказками — задание не засчитано';
  }
  mcwMsg('');
  updScore();
  document.getElementById('nxt-btn').style.display = 'block';
}

/* Открыть клетки: одну случайную (подсказка) или все (ответ) */
function mcwReveal(onlyOne) {
  const t = STATE.curTask;
  if (!t || t.done || STATE.answered) return;
  const M = window.MathCrossword, p = t.puz;
  const targets = [];
  document.querySelectorAll('#mcw-grid input:not(.scratch)').forEach(i => { if (!t.hinted[i.dataset.key]) targets.push(i); });
  document.querySelectorAll('#mcw-grid button').forEach(b => { if (!t.hinted[b.dataset.key]) targets.push(b); });
  const list = onlyOne ? [targets[Math.floor(Math.random() * targets.length)]].filter(Boolean) : targets;
  list.forEach(el => {
    const key = el.dataset.key, q = key.split('-');
    if (el.tagName === 'INPUT') { el.value = p.nums[+q[1]][+q[2]]; t.vals[key] = el.value; el.readOnly = true; }
    else { const o = q[0] === 'h' ? p.hops[+q[1]][+q[2]] : p.vops[+q[1]]; t.ops[key] = o; el.textContent = M.SYM[o]; }
    t.hinted[key] = true; el.classList.add('hint');
  });
  if (!onlyOne && p.scratch) for (let r = 0; r < 3; r++) {
    const e = mcwEl('m-' + r);
    if (e) { e.value = M.applyOp(p.nums[r][0], p.hops[r][0], p.nums[r][1]); e.readOnly = true; e.classList.add('hint'); }
  }
  if (onlyOne && list.length) {
    t.hints++; document.getElementById('mcw-hints').textContent = t.hints;
    mcwClearMarks(); mcwMsg('');
  }
}

function mcwGiveUp() {
  const t = STATE.curTask;
  if (!t || t.done || STATE.answered) return;
  mcwReveal(false);
  mcwFinish(false);
}

/* ═══════════════════════════════════════════════════════════
   НАЙДИ СЛОВА ПО СТРЕЛКАМ — одна категория, 4 уровня
   Таблица букв. У каждого слова указан старт и цепочка стрелок; нужно пройти по таблице и записать буквы.
   Ответ набирают нажатием на клетки (или буквами с клавиатуры); нажатые клетки слова подсвечиваются.
   1 — 7×7, 6 слов по 5–8 букв; первая буква видна, клетка старта помечена номером; стрелки ↑ ↓ ← →
   2 — 8×8, 8 слов по 6–9 букв; старт только по координате (В4); много похожих букв-ловушек
   3 — 9×9, 8 слов по 7–10 букв; 8 направлений (диагонали); сжатая запись «→×3»
   4 — 8×8, 5 слов по 8–10 букв; перед каждым словом своё правило (зеркало / верх-низ наоборот / поворот на 90°);
       слова идут цепочкой: следующее начинается там, где закончилось предыдущее; стрелки видны ограниченное время
   Идёт секундомер, лучшее время по уровню запоминается. Настройки — ARW_LEVELS; слова — ARW_WORDS (заглавные; алфавит полный, 33 буквы: Ё, Й, Ъ, Ь не выбрасывать).
   Использует классы .dc-* из style.css.
═══════════════════════════════════════════════════════════ */

const ARW_KEY = 'attn_arrows_times_v1';
const ARW_COLS = 'АБВГДЕЁЖЗИ';          // подписи столбцов: первые 10 букв алфавита
const ARW_O4 = [[0, -1], [0, 1], [-1, 0], [1, 0]];
const ARW_D4 = [[1, -1], [1, 1], [-1, 1], [-1, -1]];
const ARW_CH = { '0,-1': '↑', '0,1': '↓', '-1,0': '←', '1,0': '→', '1,-1': '↗', '1,1': '↘', '-1,1': '↙', '-1,-1': '↖' };
/* f: настоящее направление → то, что нарисовано (правило нужно применить в обратную сторону) */
const ARW_RULES = {
  n:   { name: '',                              f: ([x, y]) => [x, y] },
  mir: { name: '↔ зеркало',                     f: ([x, y]) => [-x, y] },
  inv: { name: '↕ верх и низ наоборот',         f: ([x, y]) => [x, -y] },
  rot: { name: '⟳ поворот на 90° по часовой',   f: ([x, y]) => [y, -x] },
};
/* start: 'letter' — видна первая буква и номер клетки, 'coord' — только координата; mem — на сколько секунд открываются стрелки слова по клику на него (0 — всегда видны); число открытий считается */
const ARW_LEVELS = {
  1: { size: 7,  n: 6, min: 5, max: 8,  dirs: 4, start: 'letter', pack: false, rules: false, chain: false, mem: 0 },
  2: { size: 8,  n: 8, min: 6, max: 9,  dirs: 4, start: 'coord',  pack: false, rules: false, chain: false, mem: 0 },
  3: { size: 9,  n: 8, min: 7, max: 10, dirs: 8, start: 'coord',  pack: true,  rules: false, chain: false, mem: 0 },
  4: { size: 8,  n: 5, min: 8, max: 10, dirs: 8, start: 'coord',  pack: true,  rules: true,  chain: true,  mem: 5 },
};
const ARW_FILL = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ'.split('');   // весь алфавит, 33 буквы
const ARW_LOOK = { О: 'ЭС', Н: 'ИП', Р: 'ВБ', Ш: 'ЩЦ', Щ: 'ШЦ', Ц: 'ЩШ', Ч: 'У', Т: 'ГП', Л: 'ДЛ', К: 'Х', З: 'ЭВ', Ы: 'ИЬ', Е: 'ЭЁ', Ё: 'Е', А: 'Я', И: 'НЙ', Й: 'ИУ', В: 'РБ', Д: 'ЛА', Г: 'ТР', У: 'ЧЙ', Х: 'К', С: 'ОЕ', П: 'НТ', Б: 'ВЬ', Я: 'А', Э: 'ЗО', Ь: 'ЪБ', Ъ: 'Ь', Ф: 'Ю', Ю: 'ФО', М: 'Н' };
const ARW_WORDS = ('ОТЕЛЬ ТУРИСТ БИЛЕТ НОМЕР ВОКЗАЛ КАССА ПАСПОРТ ЧЕМОДАН МАРШРУТ БАГАЖ ТАМОЖНЯ КУРОРТ ТУРБАЗА ХОСТЕЛ СУВЕНИР АВТОБУС САМОЛЁТ ПУТЁВКА ПАНСИОН ПЕРЕЛЁТ ОТПУСК ' +
  'ТРАНСФЕР АЭРОПОРТ ТЕРМИНАЛ НАВИГАТОР ПАНОРАМА РЕСТОРАН ПРОГУЛКА КАМПАНИЯ КЛУБНИКА МАНДАРИН ' +
  'ЭКСКУРСИЯ ГОСТИНИЦА ВЕЛОСИПЕД ПОБЕРЕЖЬЕ ЗАПОВЕДНИК АВИАБИЛЕТ ПЕРЕСАДКА СТРАХОВКА ЗАСЕЛЕНИЕ НАВИГАЦИЯ ПОКУПАТЕЛЬ БРЕНДИНГ ТАРГЕТИНГ АУДИТОРИЯ ПОЛОТЕНЦЕ МОРОЖЕНОЕ ПРОГРАММА ЭКСПЕДИЦИЯ ' +
  'ПРОДВИЖЕНИЕ ПРОЖИВАНИЕ РАСПИСАНИЕ ПРИКЛЮЧЕНИЕ ХОЛОДИЛЬНИК ПОДОКОННИК ЭЛЕКТРИЧКА КОНСТРУКТОР СВЕТИЛЬНИК ' +
  'ПУТЕШЕСТВИЕ РЕГИСТРАЦИЯ БРОНИРОВАНИЕ ТУРОПЕРАТОР ЭКСКУРСОВОД ПРЕЗЕНТАЦИЯ ВОЗВРАЩЕНИЕ ' +
  'ПУТЕВОДИТЕЛЬ ОБСЛУЖИВАНИЕ КОМАНДИРОВКА ' +
  'ТРАМВАЙ МУЗЕЙ ПЕЙЗАЖ ТАЙМЕР МАЙОНЕЗ ЧЕМПИОНАТ ВЕРТОЛЁТ ПОЛЁТ ЖЁЛТЫЙ ЧЁРНЫЙ ОБЪЕКТ ОБЪЕКТИВ ОБЪЯВЛЕНИЕ ПОДЪЕЗД ОТЪЕЗД СЪЁМКА ПОДЪЁМ ВЪЕЗД ' +
  'РЕКЛАМА ЛОГОТИП ПЛАКАТ БАННЕР СЛОГАН ПОДАРОК ШОКОЛАД ПЕЧЕНЬЕ ЗАВТРАК ПОДУШКА ОДЕЯЛО').split(' ');

CATS.arrow_words = {
  name: 'Найди слова по стрелкам', desc: 'иди по таблице за стрелками, учитывай правила и записывай слова',
  icon: '🧭', bg: '#e3f1e8', fg: '#1f5a3a'
};
CATS.arrow_words.gen = function () { return makeArrowsTask(getLvl().id); };

/* ── Запись времени ── */
function arwLoad() { try { return JSON.parse(localStorage.getItem(ARW_KEY)) || {}; } catch (e) { return {}; } }
function arwSave(level, time) {
  const all = arwLoad(), rec = all[level] || { best: null };
  const isBest = rec.best === null || time < rec.best;
  if (isBest) rec.best = time;
  all[level] = rec;
  try { localStorage.setItem(ARW_KEY, JSON.stringify(all)); } catch (e) {}
  return { isBest, best: rec.best };
}
function arwFmt(sec) {
  const s = Math.floor(sec);
  return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
}

/* ── Генерация ── */
let arwN = 0;
function arwWalk(grid, size, dirs, w, k, cell, path) {
  if (++arwN > 20000) return null;
  if (grid[cell] && grid[cell] !== w[k]) return null;
  if (k === w.length - 1) return path;
  const x = cell % size, y = (cell / size) | 0;
  for (const [dx, dy] of shu(dirs)) {
    const nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= size || ny >= size) continue;
    const nc = ny * size + nx;
    if (path.includes(nc)) continue;
    const p = arwWalk(grid, size, dirs, w, k + 1, nc, [...path, nc]);
    if (p) return p;
  }
  return null;
}
/* chain: слово пишется с клетки СЛЕДУЮЩЕЙ за s (клетка s — конец предыдущего слова, её буква не входит) */
function arwPath(grid, L, w, s, chain) {
  arwN = 0;
  const dirs = L.dirs === 8 ? ARW_O4.concat(ARW_D4) : ARW_O4;
  if (!chain) return arwWalk(grid, L.size, dirs, w, 0, s, [s]);
  const x = s % L.size, y = (s / L.size) | 0;
  for (const [dx, dy] of shu(dirs)) {
    const nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= L.size || ny >= L.size) continue;
    const nc = ny * L.size + nx;
    const p = arwWalk(grid, L.size, dirs, w, 0, nc, [s, nc]);
    if (p) return p;
  }
  return null;
}
function arwBuild(L, n) {
  const grid = Array(L.size * L.size).fill(''), starts = new Set(), words = [];
  const pool = shu(ARW_WORDS.filter(w => w.length >= L.min && w.length <= L.max));
  let prevEnd = -1;
  for (const w of pool) {
    if (words.length === n) break;
    const chain = L.chain && words.length > 0;
    let path = null;
    if (chain) path = arwPath(grid, L, w, prevEnd, true);
    else for (const s of shu([...grid.keys()])) {
      if (starts.has(s)) continue;
      path = arwPath(grid, L, w, s, false);
      if (path) { starts.add(s); break; }
    }
    if (!path) continue;
    path.slice(chain ? 1 : 0).forEach((c, i) => grid[c] = w[i]);
    words.push({ w, path, chain });
    prevEnd = path[path.length - 1];
  }
  return words.length === n ? { grid, words } : null;
}

function makeArrowsTask(level) {
  const L = ARW_LEVELS[level], S = L.size;
  let b = null;
  for (let i = 0; i < 300 && !b; i++) b = arwBuild(L, L.n);
  for (let n = L.n - 1; n >= 2 && !b; n--) for (let i = 0; i < 100 && !b; i++) b = arwBuild(L, n);
  const used = [...new Set(b.words.flatMap(o => [...o.w]))];
  const fill = () => {                                              // заполнение: буквы слов, похожие буквы-ловушки, случайные
    const k = r(20);
    if (k < 11) return pick(used);
    if (k < 16) { const look = ARW_LOOK[pick(used)]; if (look) return pick([...look]); }
    return pick(ARW_FILL);
  };
  const grid = b.grid.map(c => c || fill());
  const list = L.chain ? b.words : shu(b.words);
  const words = list.map(o => {
    const rule = L.rules && r(5) < 4 ? pick(['mir', 'inv', 'rot']) : 'n';
    const steps = o.path.slice(1).map((c, i) => {
      const p = o.path[i];
      return ARW_CH[ARW_RULES[rule].f([(c % S) - (p % S), ((c / S) | 0) - ((p / S) | 0)]).join(',')];
    });
    return { w: o.w, path: o.path, start: o.path[0], chain: o.chain, rule, steps };
  });
  return {
    type: 'arrows', level, size: S, grid, words,
    typed: words.map(() => ''), trail: words.map(() => []), active: 0, checked: false,
    anim: {}, started: !L.mem, shown: new Set(), timers: [], peeks: 0, t0: 0, time: 0,
  };
}

/* ── Экран задания ── */
let ARW_IV = null;

/* рабочая область на весь экран (состояние живёт между заданиями) */
let awFull = false;
(() => {
  const st = document.createElement('style');
  st.textContent = '.aw-work.full{position:fixed;inset:0;z-index:1000;overflow:auto;padding:16px;background:var(--bg,#fff);box-sizing:border-box}' +
    '.aw-card{display:inline-block;width:20px;height:26px;border-radius:6px;border:1.5px solid var(--amber-bd);box-sizing:border-box;vertical-align:middle;' +
    'background:repeating-linear-gradient(45deg,var(--amber-bg) 0 4px,transparent 4px 8px)}' +
    '@keyframes awflip{from{transform:perspective(160px) rotateY(90deg);opacity:.2}to{transform:none;opacity:1}}' +
    '.aw-flip{animation:awflip .35s ease-out}';
  document.head.appendChild(st);
})();
function awRerender() { const t = STATE.curTask; if (t && t.type === 'arrows' && document.getElementById('aw-work')) renderArrows(); }
function awExitFull() {
  if (!awFull) return;
  awFull = false;
  try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
}
document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement && awFull) { awFull = false; awRerender(); }
});
addEventListener('resize', awRerender);

/* стрелки в первой строке сетки, буквы-ячейки во второй: каждая стрелка стоит над буквой, к которой ведёт; «→×3» занимает три колонки */
function arwCells(o, L, hidden, shift, flip) {
  const groups = [];
  if (L.pack && !hidden) o.steps.forEach(s => { const g = groups[groups.length - 1]; if (g && g[0] === s) g[1]++; else groups.push([s, 1]); });
  else o.steps.forEach(s => groups.push([s, 1]));
  let col = shift;      // первая стрелка всегда в 3-й колонке: у обычного слова она над 2-й буквой (1-я — старт), у продолжения цепочки — над 1-й
  return groups.map(([s, n]) => {
    const h = `<span${flip ? ' class="aw-flip"' : ''} style="align-self:end;grid-row:1;grid-column:${col + 1} / span ${n};text-align:center;font-size:22px;font-weight:600;line-height:1.15">${hidden ? '<span class="aw-card"></span>' : s}${n > 1 && !hidden ? '<small style="font-size:16px;font-weight:700;vertical-align:sub">×' + n + '</small>' : ''}</span>`;
    col += n;
    return h;
  }).join('');
}

function renderArrows() {
  const t = STATE.curTask, area = document.getElementById('task-area'), done = t.checked;
  const L = ARW_LEVELS[t.level], S = t.size, coord = L.start === 'coord';
  const hideAll = !!L.mem && !done;
  if (L.mem && !t.started && !done) {          /* вступление до карточки задания */
    area.innerHTML = `<div id="aw-work" class="aw-work"><div class="task-q">Иди по таблице за стрелками и запиши слова.</div>
      <div class="dc-theme" style="font-size:16px;color:var(--text2);text-align:left;max-width:560px;margin:0 auto 14px;line-height:1.5">🧠 Тренируем пространственную память по шагам. Запоминай направления и двигайся по памяти, поворачивая стрелки согласно правилу слова.<br>Нажми на слово — его стрелки откроются на ${L.mem} с. Открывать можно сколько угодно раз, число открытий считается.</div>
      <div class="dc-actions"><button type="button" class="next-btn" id="aw-start">Начать</button></div></div>`;
    document.getElementById('aw-start').onclick = () => { t.started = true; renderArrows(); };
    return;
  }
  const allFull = t.words.every((o, i) => t.typed[i].length === o.w.length);

  /* размеры: тонкие поля; всё должно помещаться в экран. Слова и таблица рядом; в вертикальном телефоне слова над таблицей */
  const W = awFull ? innerWidth - 32 : (area.clientWidth || 600);
  const stack = matchMedia('(orientation: portrait)').matches && W < 820;
  const N = S + (coord ? 1 : 0), GAP = 2, PAD = 6;
  const maxLen = Math.max(...t.words.map(o => o.w.length));
  const availH = awFull ? innerHeight - 96 : Math.max(240, innerHeight - 190);
  const tblW = stack ? W - 8 : Math.min(awFull ? 900 : 560, Math.max(220, W - 300 - 28));
  const cell = Math.max(20, Math.min(awFull ? 72 : 52, Math.floor((tblW - 2 * PAD - 2) / N) - GAP));
  const cellH = Math.max(20, Math.min(Math.round(cell * 0.8), Math.floor((availH - 2 * PAD - 2) / N) - GAP));
  const cellFs = Math.min(Math.round(cell * 0.52), Math.floor(cellH * 0.7));      // шрифт прежний, уменьшается только если не влезает
  const tw = N * (cell + GAP) + GAP + 2 * PAD + 2;
  const slot = Math.max(18, Math.min(30, Math.floor(((stack ? W : W - tw - 28) - 140) / maxLen) - 3));
  const num = {};
  t.words.forEach((o, i) => num[o.start] = i + 1);
  const trail = t.trail[t.active] || [];
  const head = coord ? `<tr><th></th>${[...Array(S)].map((_, x) => `<th style="font-size:14px;color:var(--text3)">${ARW_COLS[x]}</th>`).join('')}</tr>` : '';
  const table = head + [...Array(S)].map((_, y) =>
    '<tr>' + (coord ? `<th style="font-size:14px;color:var(--text3)">${y + 1}</th>` : '') + [...Array(S)].map((_, x) => {
      const c = y * S + x, n = !coord && num[c], on = trail.includes(c), last = trail[trail.length - 1] === c;
      const st = 'position:relative' + (n ? ';border-color:var(--amber-bd)' : '') + (on ? ';background:var(--amber-bg);border-color:var(--amber-bd)' : '') + (last ? ';box-shadow:0 0 0 2px var(--amber-bd) inset' : '');
      return `<td><button type="button" class="dc-cell" data-c="${c}" data-ch="${t.grid[c]}"${done ? ' disabled' : ''} style="${st};height:${cellH}px;font-size:${cellFs}px">` +
        (n ? `<span style="position:absolute;top:1px;left:4px;font-size:11px;font-weight:700;color:var(--amber)">${n}</span>` : '') + `${t.grid[c]}</button></td>`;
    }).join('') + '</tr>'
  ).join('');

  const chip = 'padding:1px 8px;border:1px solid var(--amber-bd);border-radius:7px;background:var(--amber-bg);color:var(--amber);font-weight:700;font-size:20px';
  const rows = t.words.map((o, i) => {
    const typed = t.typed[i];
    const chain = o.chain, n = o.w.length;
    const lc = k => chain ? k + 3 : k + 2;                    // колонка буквы k: 1 — номер, 2 — «голова» (метка старта), дальше буквы
    const slots = [...o.w].map((_, k) => `<span class="dc-slot" style="grid-row:2;grid-column:${lc(k)}${k === 0 && !chain ? ';justify-self:' + (coord ? 'end' : 'center') : ''}">${typed[k] || ''}</span>`).join('');
    const cls = 'dc-row' + (done ? (typed === o.w ? ' ok' : ' no') : i === t.active ? ' act' : '');
    const fix = done && typed !== o.w ? `<span class="dc-fix" style="padding-left:2.2em">${o.w}</span>` : '';
    const lead = chain ? `<span style="${chip}">№${i}▶</span>`
      : coord ? `<span style="${chip}">${ARW_COLS[o.start % S]}<span style="opacity:.7;margin:0 3px">·</span>${((o.start / S) | 0) + 1}</span>` : `<b style="font-size:22px;line-height:1.15">${o.w[0]}</b>`;
    const rule = o.rule !== 'n' ? `<div style="padding-left:2.2em;margin-bottom:2px"><span style="font-size:16px;padding:1px 8px;border:1px dashed var(--border2);border-radius:7px;color:var(--text2)">${ARW_RULES[o.rule].name}</span></div>` : '';
    return `<div class="${cls}" data-row="${i}" style="flex-direction:column;align-items:stretch;flex-wrap:nowrap;gap:2px;padding:3px 8px">${rule}` +
      `<div style="display:grid;grid-template-columns:2.2em max-content repeat(${chain ? n : n - 1}, var(--dc-slot));column-gap:3px;row-gap:0;justify-content:start;align-items:end">` +
      `<span class="dc-num" style="grid-row:1;grid-column:1;align-self:end">${i + 1}.</span>` +
      `<span style="grid-row:1;grid-column:2;align-self:end;justify-self:center">${lead}</span>` +
      `${arwCells(o, L, hideAll && !t.shown.has(i), 2, t.anim[i])}${slots}</div>${fix}</div>`;
  }).join('');

  t.anim = {};
  const best = (arwLoad()[t.level] || {}).best;
  const info = [
    L.start === 'letter' ? 'Старт — клетка с номером.' : 'Старт — столбец и строка.',
    L.dirs === 8 ? 'Есть диагонали.' : '',
    L.pack ? '→×3 — три шага.' : '',
    L.chain ? '№N▶ — старт с конца слова №N, его букву не пиши.' : '',
    L.rules ? '⟳ стрелки на 90° по часовой; ↔ ←/→ наоборот; ↕ ↑/↓ наоборот.' : '',
  ].filter(Boolean).join(' ');
  const clock = done ? arwFmt(t.time) : arwFmt(t.t0 ? (Date.now() - t.t0) / 1000 : 0);

  area.innerHTML = `<div id="aw-work" class="aw-work${awFull ? ' full' : ''}">
    <div class="task-q">Иди по таблице за стрелками и запиши слова.</div>
    <div class="dc-theme" style="margin:-6px 0 ${awFull ? 6 : 12}px">⏱ <span id="aw-clock">${clock}</span>${best != null && !awFull ? ` · рекорд ${arwFmt(best)}` : ''}${L.mem ? ` · открытий стрелок: <b>${t.peeks}</b>` : ''} · <button type="button" class="btn-sm" id="aw-full">${awFull ? '⤡ Свернуть' : '⛶ На весь экран'}</button></div>
    <div class="dc" style="--dc-cell:${cell}px;--dc-slot:${slot}px;display:grid;gap:12px 20px;width:100%${stack ? ';grid-template-columns:minmax(0,1fr);justify-items:center' : ';grid-template-columns:minmax(260px,1fr) auto;align-items:start;justify-items:stretch'}">
      <div class="dc-words" style="gap:5px;min-width:0;width:100%;max-width:${stack ? 780 : 9999}px">${rows}</div>
      <div style="width:max-content;max-width:100%">
        <div class="dc-keywrap" style="padding:${PAD}px;max-width:100%;overflow-x:auto"><table class="dc-key" style="border-spacing:${GAP}px" aria-label="Таблица">${table}</table></div>
        ${awFull ? '' : `<div class="dc-theme" style="font-size:14px;margin:8px 0 0;text-align:left;width:0;min-width:100%">${info}</div>`}
      </div>
    </div>
    ${done ? '' : `<div class="dc-actions">
      <button type="button" class="btn-sm" id="aw-back">⌫ Стереть</button>
      <button type="button" class="next-btn" id="aw-check"${allFull ? '' : ' disabled'}>Проверить</button>
    </div>`}
  </div>`;

  area.querySelectorAll('.dc-cell').forEach(b => b.onclick = () => arwType(b.dataset.ch, +b.dataset.c));
  area.querySelectorAll('.dc-row').forEach(el => el.onclick = () => { if (!t.checked) { t.active = +el.dataset.row; arwPeek(t, t.active); renderArrows(); } });
  document.getElementById('aw-full').onclick = () => {
    awFull = !awFull;
    try {
      const de = document.documentElement;
      if (awFull) { if (de.requestFullscreen) de.requestFullscreen().catch(() => {}); }
      else if (document.fullscreenElement) document.exitFullscreen();
    } catch (e) {}
    renderArrows();
  };
  const bk = document.getElementById('aw-back'); if (bk) bk.onclick = arwBack;
  const ck = document.getElementById('aw-check'); if (ck) ck.onclick = arwCheck;

  /* секундомер */
  if (!done && (!ARW_IV || ARW_IV.t !== t)) {
    if (ARW_IV) clearInterval(ARW_IV.id);
    if (!t.t0) t.t0 = Date.now();
    const iv = setInterval(() => {
      const el = document.getElementById('aw-clock');
      if (STATE.curTask !== t || t.checked || !el) { clearInterval(iv); if (ARW_IV && ARW_IV.id === iv) ARW_IV = null; return; }
      el.textContent = arwFmt((Date.now() - t.t0) / 1000);
    }, 1000);
    ARW_IV = { t, id: iv };
  }
}

/* ── Открытие стрелок слова по клику (сколько угодно раз; открытия считаются) ── */
function arwPeek(t, i) {
  const L = ARW_LEVELS[t.level];
  if (!L.mem || t.checked) return;
  if (!t.shown.has(i)) { t.peeks++; t.anim[i] = 1; }
  t.shown.add(i);
  clearTimeout(t.timers[i]);
  t.timers[i] = setTimeout(() => { t.shown.delete(i); t.anim[i] = 1; if (STATE.curTask === t && !t.checked) renderArrows(); }, L.mem * 1000);
}

/* ── Ввод ── */
function arwNextOpen(t, from) {
  for (let k = 1; k <= t.words.length; k++) {
    const j = (from + k) % t.words.length;
    if (t.typed[j].length < t.words[j].w.length) return j;
  }
  return -1;
}
function arwType(ch, idx) {
  const t = STATE.curTask;
  if (!t || t.type !== 'arrows' || t.checked || STATE.answered || !t.started) return;
  if (t.typed[t.active].length >= t.words[t.active].w.length) {
    const j = arwNextOpen(t, t.active);
    if (j < 0) return;
    t.active = j;
  }
  t.typed[t.active] += ch;
  t.trail[t.active].push(idx == null ? -1 : idx);
  if (t.typed[t.active].length >= t.words[t.active].w.length) {
    const j = arwNextOpen(t, t.active);
    if (j >= 0) t.active = j;
  }
  renderArrows();
}
function arwBack() {
  const t = STATE.curTask;
  if (!t || t.type !== 'arrows' || t.checked || STATE.answered) return;
  if (!t.typed[t.active]) {
    for (let k = 1; k < t.words.length; k++) {
      const j = (t.active - k + t.words.length) % t.words.length;
      if (t.typed[j]) { t.active = j; break; }
    }
  }
  t.typed[t.active] = t.typed[t.active].slice(0, -1);
  t.trail[t.active].pop();
  renderArrows();
}

/* ── Проверка ── */
function arwCheck() {
  const t = STATE.curTask;
  if (!t || t.type !== 'arrows' || t.checked || STATE.answered) return;
  if (!t.words.every((o, i) => t.typed[i].length === o.w.length)) return;
  t.checked = true; STATE.answered = true;
  t.time = +((Date.now() - (t.t0 || Date.now())) / 1000).toFixed(1);
  const wrong = t.words.map((o, i) => t.typed[i] === o.w ? -1 : i).filter(i => i >= 0);
  const ok = wrong.length === 0;
  STATE.scTot++; if (ok) STATE.scOk++;
  let msg = wrong.map(i => `№${i + 1} — ${t.words[i].w}`).join('; ');
  if (ok) { const s = arwSave(t.level, t.time); msg = `Время ${arwFmt(t.time)}` + (ARW_LEVELS[t.level].mem ? ` · открытий стрелок: ${t.peeks}` : '') + (s.isBest ? ' · 🏆 новый рекорд' : ` · рекорд ${arwFmt(s.best)}`); }
  awExitFull();
  t.timers.forEach(clearTimeout); t.shown.clear();
  t.explain = 'Слова: ' + t.words.map(o => o.w).join(', ') + '.';
  renderArrows();
  showFb(ok, msg);
  updScore();
  document.getElementById('nxt-btn').style.display = 'block';
}

/* ── Клавиатура: буквы из таблицы, Backspace, Enter ── */
document.addEventListener('keydown', e => {
  const t = STATE.curTask;
  if (!t || t.type !== 'arrows' || t.checked || STATE.answered) return;
  const ov = document.getElementById('overlay');
  if (!ov || !ov.classList.contains('open')) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'Backspace') { e.preventDefault(); arwBack(); return; }
  if (e.key === 'Enter') { arwCheck(); return; }
  const ch = (e.key || '').toUpperCase();
  if (ch.length === 1 && t.grid.includes(ch)) { e.preventDefault(); arwType(ch); }
});

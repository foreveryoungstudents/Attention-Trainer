/* ═══════════════════════════════════════════════════════════
   НАЙДИ СЛОВА ПО СТРЕЛКАМ — одна категория, 4 уровня
   Таблица букв. У каждого слова указана стартовая клетка (помечена номером) и цепочка стрелок ↑ ↓ ← →.
   Нужно пройти по таблице за стрелками и записать буквы. Ответ набирают нажатием на клетки (или буквами с клавиатуры).
   1 — таблица 4×4, 4 слова по 3–4 буквы, видна первая буква
   2 — таблица 5×5, 6 слов по 4–5 букв, видна первая буква
   3 — таблица 5×5, 8 слов по 4–6 букв, видна первая буква
   4 — таблица 6×6, 8 слов по 4–7 букв, первая буква НЕ показана (только номер клетки)
   Слова в таблице пересекаются общими клетками. Свои слова — в ARW_WORDS (заглавными, без Ъ и Ё).
   Использует классы .dc-* из style.css.
═══════════════════════════════════════════════════════════ */

const ARW_LEVELS = {
  1: { size: 4, n: 4, min: 3, max: 4, letter: true },
  2: { size: 5, n: 6, min: 4, max: 5, letter: true },
  3: { size: 5, n: 8, min: 4, max: 6, letter: true },
  4: { size: 6, n: 8, min: 4, max: 7, letter: false },
};
const ARW_DIRS = [[0, -1, '↑'], [0, 1, '↓'], [-1, 0, '←'], [1, 0, '→']];
const ARW_FILL = 'АБВГДЕЖЗИКЛМНОПРСТУХЧШЫЮЯ'.split('');
const ARW_WORDS = ('ДОМ СОН ЛЕС ДУБ КОТ РОТ МАК ЛУК СЫР ЧАЙ МЕД ЛЕД ДЫМ ЗУБ ЛЕВ ВОЛК ЛИСА ЗАЯЦ КОЗА ОВЦА РЫБА ПТИЦА ' +
  'ДОРОГА ВОЛНА ЗВЕЗДА ЛУНА НЕБО ЗЕМЛЯ ГОРА РЕКА ОЗЕРО МОРЕ ПЛЯЖ ТУРИСТ ОТЕЛЬ НОМЕР БИЛЕТ ВИЗА КАРТА ГИД ТУР ' +
  'ОКНО ДВЕРЬ СТОЛ СТУЛ ШКАФ ЛАМПА ПОЛКА КОВЕР ЧАШКА ЛОЖКА ВИЛКА ТАРЕЛКА ХЛЕБ МОЛОКО КОФЕ ЧАЙНИК СУП КАША ' +
  'ШАПКА ШАРФ ЮБКА ПЛАЩ КУРТКА САПОГИ ПЕРЧАТКИ ШКОЛА УРОК ПАРТА РУЧКА ПЕНАЛ МЕЛ ДОСКА КНИГА СЛОВО БУКВА ' +
  'ГОРОД УЛИЦА МОСТ ПАРК САД ЦВЕТОК РОЗА МАМА ПАПА БРАТ СЕСТРА ДРУГ ГОСТЬ ПОЕЗД ТАКСИ МЕТРО АВТОБУС ЛОДКА ' +
  'ПОДАРОК ПРАЗДНИК МУЗЫКА КИНО ТЕАТР ВЫСТАВКА МУЗЕЙ КАРТИНА РАМА ПЕСНЯ ТАНЕЦ СПОРТ МЯЧ ЛЫЖИ').split(' ');

CATS.arrow_words = {
  name: 'Найди слова по стрелкам', desc: 'иди по таблице за стрелками и записывай буквы',
  icon: '🧭', bg: '#e3f1e8', fg: '#1f5a3a',
  gen() { return makeArrowsTask(getLvl().id); }
};

/* ── Генерация ── */
function arwDfs(grid, size, w, k, cell, path) {
  if (grid[cell] && grid[cell] !== w[k]) return null;
  if (k === w.length - 1) return path;
  const x = cell % size, y = (cell / size) | 0;
  for (const [dx, dy] of shu(ARW_DIRS)) {
    const nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= size || ny >= size) continue;
    const nc = ny * size + nx;
    if (path.includes(nc)) continue;
    const p = arwDfs(grid, size, w, k + 1, nc, [...path, nc]);
    if (p) return p;
  }
  return null;
}

function arwBuild(L, n) {
  const grid = Array(L.size * L.size).fill(''), starts = new Set(), words = [];
  const pool = shu(ARW_WORDS.filter(w => w.length >= L.min && w.length <= L.max));
  for (const w of pool) {
    for (const s of shu([...grid.keys()])) {
      if (starts.has(s)) continue;
      const path = arwDfs(grid, L.size, w, 0, s, [s]);
      if (!path) continue;
      path.forEach((c, i) => grid[c] = w[i]);
      starts.add(s);
      words.push({ w, start: s, path });
      break;
    }
    if (words.length === n) return { grid, words };
  }
  return null;
}

function makeArrowsTask(level) {
  const L = ARW_LEVELS[level];
  let b = null;
  for (let i = 0; i < 200 && !b; i++) b = arwBuild(L, L.n);
  for (let n = L.n - 1; n >= 2 && !b; n--) b = arwBuild(L, n);
  const used = [...new Set(b.words.flatMap(o => [...o.w]))];
  const grid = b.grid.map(c => c || pick(r(3) ? used : ARW_FILL));
  const words = shu(b.words).map(o => ({
    w: o.w, start: o.start, path: o.path,
    steps: o.path.slice(1).map((c, i) => {
      const d = c - o.path[i];
      return d === -L.size ? '↑' : d === L.size ? '↓' : d === -1 ? '←' : '→';
    }),
  }));
  return {
    type: 'arrows', level, size: L.size, letter: L.letter, grid, words,
    typed: words.map(() => ''), active: 0, checked: false,
  };
}

/* ── Экран задания ── */
function renderArrows() {
  const t = STATE.curTask, area = document.getElementById('task-area'), done = t.checked;
  const allFull = t.words.every((o, i) => t.typed[i].length === o.w.length);
  const num = {};
  t.words.forEach((o, i) => num[o.start] = i + 1);

  const table = [...Array(t.size)].map((_, y) =>
    '<tr>' + [...Array(t.size)].map((_, x) => {
      const c = y * t.size + x, n = num[c];
      return `<td><button type="button" class="dc-cell" data-ch="${t.grid[c]}"${done ? ' disabled' : ''} style="position:relative${n ? ';border-color:var(--amber-bd);background:var(--amber-bg)' : ''}">` +
        (n ? `<span style="position:absolute;top:1px;left:4px;font-size:11px;font-weight:700;color:var(--amber)">${n}</span>` : '') + `${t.grid[c]}</button></td>`;
    }).join('') + '</tr>'
  ).join('');

  const rows = t.words.map((o, i) => {
    const typed = t.typed[i];
    const slots = [...o.w].map((_, k) => `<span class="dc-slot">${typed[k] || ''}</span>`).join('');
    const cls = 'dc-row' + (done ? (typed === o.w ? ' ok' : ' no') : i === t.active ? ' act' : '');
    const fix = done && typed !== o.w ? `<span class="dc-fix">${o.w}</span>` : '';
    return `<div class="${cls}" data-row="${i}"><span class="dc-num">${i + 1}.</span>` +
      `<span class="dc-syms" style="gap:10px;font-size:24px;font-weight:600">${t.letter ? o.w[0] : '●'}${o.steps.map(s => `<span>${s}</span>`).join('')}</span>` +
      `<span class="dc-slots">${slots}</span>${fix}</div>`;
  }).join('');

  area.innerHTML = `
    <div class="task-q">Иди по таблице за стрелками и запиши слова.</div>
    <div class="dc-theme">${t.letter ? 'Старт — клетка с номером слова; первая буква указана' : 'Старт — клетка с номером слова; первую букву найди сам'}</div>
    <div class="dc">
      <div class="dc-keywrap"><table class="dc-key" aria-label="Таблица">${table}</table></div>
      <div class="dc-words">${rows}</div>
    </div>
    ${done ? '' : `<div class="dc-actions">
      <button type="button" class="btn-sm" id="aw-back">⌫ Стереть</button>
      <button type="button" class="next-btn" id="aw-check"${allFull ? '' : ' disabled'}>Проверить</button>
    </div>`}`;

  area.querySelectorAll('.dc-cell').forEach(b => b.onclick = () => arwType(b.dataset.ch));
  area.querySelectorAll('.dc-row').forEach(el => el.onclick = () => { if (!t.checked) { t.active = +el.dataset.row; renderArrows(); } });
  const bk = document.getElementById('aw-back'); if (bk) bk.onclick = arwBack;
  const ck = document.getElementById('aw-check'); if (ck) ck.onclick = arwCheck;
}

/* ── Ввод ── */
function arwNextOpen(t, from) {
  for (let k = 1; k <= t.words.length; k++) {
    const j = (from + k) % t.words.length;
    if (t.typed[j].length < t.words[j].w.length) return j;
  }
  return -1;
}
function arwType(ch) {
  const t = STATE.curTask;
  if (!t || t.type !== 'arrows' || t.checked || STATE.answered) return;
  if (t.typed[t.active].length >= t.words[t.active].w.length) {
    const j = arwNextOpen(t, t.active);
    if (j < 0) return;
    t.active = j;
  }
  t.typed[t.active] += ch;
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
  renderArrows();
}

/* ── Проверка ── */
function arwCheck() {
  const t = STATE.curTask;
  if (!t || t.type !== 'arrows' || t.checked || STATE.answered) return;
  if (!t.words.every((o, i) => t.typed[i].length === o.w.length)) return;
  t.checked = true; STATE.answered = true;
  const wrong = t.words.map((o, i) => t.typed[i] === o.w ? -1 : i).filter(i => i >= 0);
  const ok = wrong.length === 0;
  STATE.scTot++; if (ok) STATE.scOk++;
  t.explain = 'Слова: ' + t.words.map(o => o.w).join(', ') + '.';
  renderArrows();
  showFb(ok, wrong.map(i => `№${i + 1} — ${t.words[i].w}`).join('; '));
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

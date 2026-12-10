/* ═══════════════════════════════════════════════════════════
   РАСШИФРУЙ СЛОВА — одна категория, 4 уровня
   Ключ: таблица 4×5. Строка = цвет, столбец = фигура, в клетке — буква.
   Каждое слово записано рядом фигур разного цвета; букву по фигуре находят в таблице.
   Ответ набирают, нажимая на клетки таблицы (или буквами с клавиатуры).
   1 — 4 слова по 3–5 букв, тема подписана
   2 — 5 слов по 4–7 букв, тема подписана
   3 — 6 слов по 3–8 букв, тема подписана, среди слов может быть лишнее (а может и не быть)
   4 — 7 слов по 3–9 букв, тема НЕ подписана, лишнее слово может быть; строки и столбцы таблицы перемешаны
   Задание засчитывается, если верны все слова и лишнее слово (или его отсутствие) определено верно.
   Таблица каждый раз новая: буквы текущих слов + случайные «лишние» буквы.
   Свои слова — в DC_THEMES (слова заглавными, без Ъ и Ё; в слове должно быть не больше 20 разных букв суммарно на задание).
═══════════════════════════════════════════════════════════ */

const DC_SHAPES = ['tri', 'dia', 'cir', 'inv', 'sq'];          // △ ◇ ○ ▽ □  (порядок столбцов на уровнях 1–3)
const DC_COLORS = ['red', 'green', 'yellow', 'blue'];          // порядок строк на уровнях 1–3
const DC_FILL   = { red: '#d93a2f', green: '#2f9e55', yellow: '#f2d92b', blue: '#2b5fc2', none: 'none' };
const DC_COLOR_NAME = { red: 'красный', green: 'зелёный', yellow: 'жёлтый', blue: 'синий' };
const DC_SHAPE_NAME = { tri: 'треугольник', dia: 'ромб', cir: 'круг', inv: 'перевёрнутый треугольник', sq: 'квадрат' };
const DC_CELLS = DC_SHAPES.length * DC_COLORS.length;          // 20 клеток = максимум разных букв в одном задании
const DC_ALPHABET = 'АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЭЮЯЫЬ'.split('');   // откуда берутся «лишние» буквы для заполнения таблицы

/* Параметры уровней: n — слов в задании, min/max — длина слов, odd — вероятность лишнего слова, theme — подписана ли тема,
   shuffleAxes — перемешать порядок строк и столбцов таблицы */
const DC_LEVELS = {
  1: { n: 4, min: 3, max: 5, odd: 0,   theme: true,  shuffleAxes: false },
  2: { n: 5, min: 4, max: 7, odd: 0,   theme: true,  shuffleAxes: false },
  3: { n: 6, min: 3, max: 8, odd: 0.6, theme: true,  shuffleAxes: false },
  4: { n: 7, min: 3, max: 9, odd: 0.6, theme: false, shuffleAxes: true  },
};

/* Темы. group — «родня»: лишнее слово берётся только из темы ДРУГОЙ группы (чтобы оно было заведомо лишним) */
const DC_THEMES = [
  { name: 'Продукты питания', group: 'food', words: ['МОЛОКО','ХЛЕБ','МАСЛО','СОЛЬ','СЫР','МУКА','КОЛБАСА','МАКАРОНЫ','КЕФИР','БУЛКА','СОСИСКИ','РИС','САХАР','ЯЙЦО','ТВОРОГ','КАША','ВАРЕНЬЕ','ЙОГУРТ','СМЕТАНА','ПЕЧЕНЬЕ'] },
  { name: 'Овощи и фрукты', group: 'food', words: ['ЯБЛОКО','ГРУША','БАНАН','ЛИМОН','АПЕЛЬСИН','МОРКОВЬ','КАПУСТА','ЛУК','ТОМАТ','ОГУРЕЦ','КАРТОФЕЛЬ','СВЕКЛА','ПЕРЕЦ','СЛИВА','ВИШНЯ','АРБУЗ','ДЫНЯ','ЧЕСНОК','ПЕРСИК','АНАНАС'] },
  { name: 'Животные', group: 'animals', words: ['КОТ','СОБАКА','ЛОШАДЬ','КОРОВА','КОЗА','ОВЦА','ЗАЯЦ','ЛИСА','ВОЛК','МЕДВЕДЬ','СЛОН','ЖИРАФ','ТИГР','ЛЕВ','БЕЛКА','ОЛЕНЬ','ОБЕЗЬЯНА','КРОКОДИЛ','ВЕРБЛЮД','ЗЕБРА'] },
  { name: 'Профессии', group: 'work', words: ['ВРАЧ','ПОВАР','УЧИТЕЛЬ','ПИЛОТ','ШОФЕР','ПЕКАРЬ','ХУДОЖНИК','СТРОИТЕЛЬ','ПРОДАВЕЦ','ЮРИСТ','ЛЕТЧИК','БАРМЕН','ПОЧТАЛЬОН','МЕНЕДЖЕР','ОФИЦИАНТ','ПОЖАРНЫЙ','ПАРИКМАХЕР','ИНЖЕНЕР','ПЕВЕЦ','ПЛОТНИК'] },
  { name: 'Транспорт', group: 'trip', words: ['АВТОБУС','ТРАМВАЙ','ПОЕЗД','САМОЛЕТ','КОРАБЛЬ','ТАКСИ','МЕТРО','ВЕЛОСИПЕД','МОТОЦИКЛ','ТРОЛЛЕЙБУС','ЛОДКА','ЯХТА','ГРУЗОВИК','ПАРОХОД','ВЕРТОЛЕТ','СКУТЕР','ПАРОМ'] },
  { name: 'Путешествие и отель', group: 'trip', words: ['ОТЕЛЬ','ПЛЯЖ','ПАСПОРТ','БИЛЕТ','ЧЕМОДАН','ВИЗА','ТУРИСТ','ЭКСКУРСИЯ','МАРШРУТ','ГОСТИНИЦА','НОМЕР','БРОНЬ','ТРАНСФЕР','ПАЛАТКА','КУРОРТ','СУВЕНИР','БАГАЖ','РЕСЕПШН'] },
  { name: 'Одежда', group: 'wear', words: ['ШАПКА','ШАРФ','КУРТКА','ПЛАТЬЕ','ЮБКА','БРЮКИ','ПЛАЩ','ПЕРЧАТКИ','НОСКИ','ШОРТЫ','ПАЛЬТО','ДЖИНСЫ','КОФТА','ТУФЛИ','САПОГИ','ВАРЕЖКИ','РУБАШКА','ФУТБОЛКА','ПИДЖАК','ЖИЛЕТ'] },
  { name: 'Школа', group: 'school', words: ['ПАРТА','КЛАСС','УРОК','ТЕТРАДЬ','РУЧКА','ПЕНАЛ','ДОСКА','МЕЛ','ЛИНЕЙКА','УЧЕБНИК','ПОРТФЕЛЬ','ЛАСТИК','ДНЕВНИК','ПЕРЕМЕНА','ЗВОНОК','КАРАНДАШ','ОЦЕНКА','ЗАДАЧА'] },
  { name: 'Мебель', group: 'home', words: ['СТОЛ','СТУЛ','ДИВАН','ШКАФ','КРОВАТЬ','КРЕСЛО','ПОЛКА','ТУМБА','КОМОД','ТАБУРЕТ','ДИВАНЧИК','КОМНАТА','ЛАМПА','ТУМБОЧКА','БУФЕТ'] },
  { name: 'Цветы', group: 'nature', words: ['РОМАШКА','РОЗА','ТЮЛЬПАН','ЛАНДЫШ','ВАСИЛЕК','МАК','ОРХИДЕЯ','НАРЦИСС','ПИОН','ГВОЗДИКА','ЛИЛИЯ','ФИАЛКА','ПОДСОЛНУХ','ЖАСМИН','СИРЕНЬ'] },
];

/* ── Категория ── */
CATS.decode = {
  name: 'Расшифруй слова', desc: 'фигуры и цвета → буквы; найди лишнее слово',
  icon: '🔑', bg: '#ede4f6', fg: '#4a2a6b',
  gen() { return makeDecodeTask(getLvl().id); }
};

/* ── Генерация ── */
const dcUniq = (a) => [...new Set(a)];

function dcPickWords(level) {
  const L = DC_LEVELS[level];
  for (let attempt = 0; attempt < 60; attempt++) {
    const relax = attempt >= 40;                                    // в крайнем случае — на одно слово меньше
    const th = pick(DC_THEMES);
    const wantOdd = Math.random() < L.odd;
    const needMain = Math.max(3, L.n - (wantOdd ? 1 : 0) - (relax ? 1 : 0));
    const pool = shu(th.words.filter(w => w.length >= L.min && w.length <= L.max));
    const chosen = []; const letters = new Set();
    for (const w of pool) {
      if (dcUniq([...letters, ...w]).length > DC_CELLS) continue;
      chosen.push(w); [...w].forEach(x => letters.add(x));
      if (chosen.length === needMain) break;
    }
    if (chosen.length < needMain) continue;
    let odd = null;
    if (wantOdd) {
      const others = shu(DC_THEMES.filter(t => t.group !== th.group).flatMap(t => t.words))
        .filter(w => w.length >= L.min && w.length <= L.max);
      odd = others.find(w => dcUniq([...letters, ...w]).length <= DC_CELLS);
      if (!odd) continue;
    }
    return { th, chosen, odd };
  }
  const th = DC_THEMES[0];                                          // запасной вариант — не должен понадобиться
  return { th, chosen: ['МОЛОКО', 'ХЛЕБ', 'МАСЛО', 'СОЛЬ'], odd: null };
}

function makeDecodeTask(level) {
  const L = DC_LEVELS[level];
  const { th, chosen, odd } = dcPickWords(level);
  const words = chosen.slice();
  let oddIdx = -1;
  if (odd) { oddIdx = r(words.length + 1); words.splice(oddIdx, 0, odd); }

  const colors = L.shuffleAxes ? shu(DC_COLORS) : DC_COLORS.slice();
  const shapes = L.shuffleAxes ? shu(DC_SHAPES) : DC_SHAPES.slice();

  // буквы таблицы: все буквы слов + случайные до 20 клеток
  const need = dcUniq(words.join('').split(''));
  const fill = shu(DC_ALPHABET.filter(c => !need.includes(c))).slice(0, DC_CELLS - need.length);
  const letters = shu([...need, ...fill]);

  const cells = colors.map(() => []);
  const map = {};                                                   // буква → {c, s}
  letters.forEach((ch, i) => {
    const ci = Math.floor(i / shapes.length), si = i % shapes.length;
    cells[ci][si] = ch;
    map[ch] = { c: colors[ci], s: shapes[si] };
  });

  return {
    type: 'decode', level,
    themeName: th.name, showTheme: L.theme, oddOn: L.odd > 0,
    words, odd: oddIdx,
    colors, shapes, cells, map,
    typed: words.map(() => ''), active: 0, sel: -1, checked: false,
  };
}

/* ── Рисунки ── */
function dcShapeSvg(c, s, extra) {
  const body = {
    tri: '<polygon points="12,3 22,21 2,21"/>',
    dia: '<polygon points="12,2 22,12 12,22 2,12"/>',
    cir: '<circle cx="12" cy="12" r="9.5"/>',
    inv: '<polygon points="2,3 22,3 12,21"/>',
    sq:  '<rect x="3" y="3" width="18" height="18"/>',
  }[s];
  return `<svg class="dc-sym${extra ? ' ' + extra : ''}" viewBox="0 0 24 24" fill="${DC_FILL[c]}" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" role="img" aria-label="${DC_COLOR_NAME[c] || 'контур'} ${DC_SHAPE_NAME[s]}">${body}</svg>`;
}
function dcBlobSvg(c) {
  return `<svg class="dc-sym dc-blob" viewBox="0 0 24 24" fill="${DC_FILL[c]}" stroke="currentColor" stroke-width="1.2" role="img" aria-label="${DC_COLOR_NAME[c]}"><path d="M4.5 9c1-3.7 6-5.5 9.5-4s6.5 1 6.5 5.2-3 4.3-3.6 7.3-5.2 4.8-8.4 2.6S3.2 14 4.5 9z"/></svg>`;
}

/* ── Экран задания ── */
function renderDecode() {
  const t = STATE.curTask, area = document.getElementById('task-area');
  const done = t.checked;
  const allFull = t.words.every((w, i) => t.typed[i].length === w.length);

  const head = `<tr><th></th>${t.shapes.map(s => `<th>${dcShapeSvg('none', s)}</th>`).join('')}</tr>`;
  const body = t.colors.map((c, ci) =>
    `<tr><th>${dcBlobSvg(c)}</th>${t.cells[ci].map(ch => `<td><button type="button" class="dc-cell" data-ch="${ch}"${done ? ' disabled' : ''}>${ch}</button></td>`).join('')}</tr>`
  ).join('');

  const rows = t.words.map((w, i) => {
    const typed = t.typed[i];
    // каждая буква — колонка: фигура, а ровно под ней — её слот с буквой
    const cols = [...w].map((ch, k) =>
      `<span class="dc-col" style="display:flex;flex-direction:column;align-items:center">${dcShapeSvg(t.map[ch].c, t.map[ch].s)}<span class="dc-slot">${typed[k] || ''}</span></span>`
    ).join('');
    let cls = 'dc-row';
    if (done) cls += typed === w ? ' ok' : ' no';
    else if (i === t.active) cls += ' act';
    if (done && i === t.odd) cls += ' is-odd';
    const oddBtn = t.oddOn
      ? `<button type="button" class="dc-odd${t.sel === i ? ' on' : ''}" data-odd="${i}"${done ? ' disabled' : ''} title="Это слово лишнее">лишнее</button>` : '';
    const fix = done && typed !== w ? `<span class="dc-fix">${w}</span>` : '';
    // background:transparent — залишку из CSS не видно; border-width/outline-width:1px — тонкая рамка у активного блока
    const style = `background:transparent;${i === t.active && !done ? 'border-width:1px; outline-width:1px;' : ''}`;
    return `<div class="${cls}" data-row="${i}" style="${style}"><span class="dc-num">${i + 1}.</span><span class="dc-syms" style="display:flex;gap:10px;align-items:flex-start">${cols}</span>${oddBtn}${fix}</div>`;
  }).join('');

  const q = t.oddOn ? 'Расшифруй слова. Найди и отметь лишнее слово, если оно есть.' : 'Расшифруй слова.';
  const theme = t.showTheme ? `<div class="dc-theme">Тема: ${t.themeName}</div>` : '';

  area.innerHTML = `
    <div class="task-q">${q}</div>
    ${theme}
    <div class="dc">
      <div class="dc-keywrap"><table class="dc-key" aria-label="Ключ">${head}${body}</table></div>
      <div class="dc-words">${rows}</div>
    </div>
    ${done ? '' : `<div class="dc-actions">
      <button type="button" class="btn-sm" id="dc-back">⌫ Стереть</button>
      <button type="button" class="next-btn" id="dc-check"${allFull ? '' : ' disabled'}>Проверить</button>
    </div>`}`;

  area.querySelectorAll('.dc-cell').forEach(b => b.onclick = () => dcType(b.dataset.ch));
  area.querySelectorAll('.dc-row').forEach(el => el.onclick = () => { if (!t.checked) { t.active = +el.dataset.row; renderDecode(); } });
  area.querySelectorAll('.dc-odd').forEach(b => b.onclick = e => {
    e.stopPropagation();
    if (t.checked) return;
    t.sel = t.sel === +b.dataset.odd ? -1 : +b.dataset.odd;
    renderDecode();
  });
  const bk = document.getElementById('dc-back'); if (bk) bk.onclick = dcBack;
  const ck = document.getElementById('dc-check'); if (ck) ck.onclick = dcCheck;
}

/* ── Ввод ── */
function dcNextOpen(t, from) {                                      // ближайшее слово после from (по кругу), где ещё есть пустые места
  for (let k = 1; k <= t.words.length; k++) {
    const j = (from + k) % t.words.length;
    if (t.typed[j].length < t.words[j].length) return j;
  }
  return -1;
}
function dcType(ch) {
  const t = STATE.curTask;
  if (!t || t.type !== 'decode' || t.checked || STATE.answered) return;
  if (t.typed[t.active].length >= t.words[t.active].length) {
    const j = dcNextOpen(t, t.active);
    if (j < 0) return;
    t.active = j;
  }
  t.typed[t.active] += ch;
  if (t.typed[t.active].length >= t.words[t.active].length) {
    const j = dcNextOpen(t, t.active);
    if (j >= 0) t.active = j;
  }
  renderDecode();
}
function dcBack() {
  const t = STATE.curTask;
  if (!t || t.type !== 'decode' || t.checked || STATE.answered) return;
  if (!t.typed[t.active]) {                                         // пусто — шаг назад к слову, где что-то набрано
    for (let k = 1; k < t.words.length; k++) {
      const j = (t.active - k + t.words.length) % t.words.length;
      if (t.typed[j]) { t.active = j; break; }
    }
  }
  t.typed[t.active] = t.typed[t.active].slice(0, -1);
  renderDecode();
}

/* ── Проверка ── */
function dcCheck() {
  const t = STATE.curTask;
  if (!t || t.type !== 'decode' || t.checked || STATE.answered) return;
  if (!t.words.every((w, i) => t.typed[i].length === w.length)) return;
  t.checked = true; STATE.answered = true;
  const wrong = t.words.map((w, i) => t.typed[i] === w ? -1 : i).filter(i => i >= 0);
  const oddOk = !t.oddOn || t.sel === t.odd;
  const ok = wrong.length === 0 && oddOk;
  STATE.scTot++; if (ok) STATE.scOk++;

  const parts = wrong.map(i => `№${i + 1} — ${t.words[i]}`);
  if (!oddOk) parts.push(t.odd >= 0 ? `лишнее слово: №${t.odd + 1} ${t.words[t.odd]}` : 'лишнего слова нет');
  STATE.curTask.explain = `Тема набора: ${t.themeName}.` + (t.oddOn ? (t.odd >= 0 ? ` Лишнее слово — ${t.words[t.odd]}.` : ' Лишнего слова не было.') : '');
  renderDecode();
  showFb(ok, parts.join('; '));
  updScore();
  document.getElementById('nxt-btn').style.display = 'block';
}

/* ── Клавиатура: буквы из таблицы, Backspace, Enter ── */
document.addEventListener('keydown', e => {
  const t = STATE.curTask;
  if (!t || t.type !== 'decode' || t.checked || STATE.answered) return;
  const ov = document.getElementById('overlay');
  if (!ov || !ov.classList.contains('open')) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'Backspace') { e.preventDefault(); dcBack(); return; }
  if (e.key === 'Enter') { dcCheck(); return; }
  const ch = (e.key || '').toUpperCase();
  if (ch.length === 1 && t.map[ch]) { e.preventDefault(); dcType(ch); }
});

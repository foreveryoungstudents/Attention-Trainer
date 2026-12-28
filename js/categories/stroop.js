/* ── СТРУПП: замена категории «Цвета» ──
   Одна карточка CATS.stroop, один крупный формат для большого монитора.

   Уровни (getLvl().id), в сессии идут 1 → 4, в «Случайном наборе» берётся выбранный:
     1 — Цвета          (слово и цвет чернил)
     2 — Направления    (стрелка + слово + рамка-правило; ориентир на слово → кнопки-стрелки,
                         ориентир на стрелку → кнопки-слова)
     3 — Фигуры-«сэндвичи» (по одному признаку дано, два собрать)
     4 — Для взрослых   (5 задач: правило по рамке, английские слова, два слова-цвета,
                         выборочный счёт, слово наоборот)

   Размер задания подгоняется под свободное место окна (единицы cqh/cqw относительно
   области .task-vis), поэтому всё помещается на экран без прокрутки.
   Кнопка «Ещё» добавляется рядом с «Далее» (см. блок в конце файла).

   Контракт gen() прежний: { q, vis, ans, opts } — ans строго совпадает с одной из opts.
   Используются глобальные getLvl(), pick(), shu() из основного приложения.
   Стили — в конце style.css (блок «Струпп»). */
(function () {

  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const chance = p => Math.random() < p;

  /* Перемешанная очередь: варианты выпадают поровну, один и тот же — не больше maxRun раз подряд.
     drawn: за один gen() значение выбирается один раз, даже если задание пересоздаётся. */
  const bags = {}, runs = {};
  let drawn = {};
  function next(key, values, maxRun = 2) {
    if (key in drawn) return drawn[key];
    const run = runs[key] || (runs[key] = { v: undefined, n: 0 });
    const ok = v => !(v === run.v && run.n >= maxRun);
    let bag = bags[key] || [];
    if (!bag.some(ok)) bag = bag.concat(shu([...values, ...values]));
    const v = bag.splice(bag.findIndex(ok), 1)[0];
    bags[key] = bag;
    run.n = v === run.v ? run.n + 1 : 1; run.v = v;
    return (drawn[key] = v);
  }

  /* 4 варианта ответа: правильный + «острые» отвлекающие + случайные добавки */
  function opts4(ans, must, pool) {
    const s = new Set([ans, ...must]);
    for (const x of shu(pool.slice())) { if (s.size >= 4) break; s.add(x); }
    return shu([...s]);
  }

  /* Цвета: чуть темнее жёлтый, чтобы читался на светлом фоне; без чёрного/серого —
     они сливаются с фоном в одной из тем */
  const INK = {
    'красный':    '#E01E1E',
    'синий':      '#1E4FE0',
    'жёлтый':     '#E8B400',
    'зелёный':    '#1E8A3C',
    'оранжевый':  '#F07800',
    'фиолетовый': '#7A2AA8'
  };

  /* Обёртка задания. Размер стимула — переменная --sz, её формулу задаёт каждое задание (fit):
     через cqh/cqw она привязана к свободной области, так что шрифт максимальный из возможных. */
  function wrap(inner, fit) {
    return `<div class="stx" style="--sz:${fit};color:var(--text);font-family:Arial,sans-serif">${inner}</div>`;
  }

  const fs = k => `font-size:calc(var(--sz)*${k})`;
  const stage = (inner, css) =>
    `<div style="position:relative;margin:0 auto;width:100%;max-width:calc(var(--sz)*14);` +
    `height:calc(var(--sz)*3);${css || ''}">${inner}</div>`;

  /* позиции слова внутри рамки */
  const SIDE = {
    left:  'left:4%;top:50%;transform:translateY(-50%)',
    right: 'right:4%;top:50%;transform:translateY(-50%)',
    up:    'top:4%;left:50%;transform:translateX(-50%)',
    down:  'bottom:4%;left:50%;transform:translateX(-50%)'
  };
  const OPP = { left: 'right', right: 'left', up: 'down', down: 'up' };
  const sideWord = (txt, side) =>
    `<span style="position:absolute;${SIDE[side]};${fs(0.5)};font-weight:700;white-space:nowrap">${txt}</span>`;


  /* ═════════ УРОВЕНЬ 1 — ЦВЕТА ═════════ */
  let last1 = { word: null, ink: null };
  function lvl1() {
    const pool = ['красный', 'синий', 'жёлтый', 'зелёный'];
    const askInk = next('l1', [true, false]);
    let word, ink, ans, tries = 0;
    do {
      /* слово и цвет чернил не повторяют предыдущее задание; ответ тоже не повторяется */
      word = pick(pool.filter(c => c !== last1.word));
      ink  = chance(0.10) ? word : pick(pool.filter(c => c !== word && c !== last1.ink));
      ans  = askInk ? ink : word;
    } while (ans === last1.ans && ++tries < 20);
    last1 = { word, ink, ans };
    return {
      fit: 'min(40cqh, 12cqw)',
      q: askInk ? '<b>Цвет</b>' : '<b>Слово</b>',
      vis: `<span style="${fs(1)};font-weight:700;color:${INK[ink]}">${word}</span>`,
      ans: ans,
      opts: shu(pool.slice())
    };
  }


  /* ═════════ УРОВЕНЬ 2 — НАПРАВЛЕНИЯ ═════════
     Рамка вокруг задания — это правило:
       сплошная — по стрелке · пунктирная — по слову · двойная — НАОБОРОТ от стрелки */
  const DIRS = {
    'влево':  { side: 'left',  ang: 180, word: 'ВЛЕВО',  opt: 'влево', arr: '←'  },
    'вправо': { side: 'right', ang: 0,   word: 'ВПРАВО', opt: 'вправо', arr: '→' },
    'вверх':  { side: 'up',    ang: 270, word: 'ВВЕРХ',  opt: 'вверх', arr: '↑'  },
    'вниз':   { side: 'down',  ang: 90,  word: 'ВНИЗ',   opt: 'вниз', arr: '↓'   }
  };
  const DIR_NAMES = Object.keys(DIRS);
  const DIR_OPP = { 'влево': 'вправо', 'вправо': 'влево', 'вверх': 'вниз', 'вниз': 'вверх' };

  const arrowSvg = ang =>
    `<svg viewBox="0 0 100 100" style="position:absolute;left:50%;top:50%;width:calc(var(--sz)*1.7);` +
    `height:calc(var(--sz)*1.7);margin:calc(var(--sz)*-0.85) 0 0 calc(var(--sz)*-0.85);` +
    `transform:rotate(${ang}deg)"><path d="M10 50h68M52 22l28 28-28 28" fill="none" ` +
    `stroke="currentColor" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  function lvl2() {
    const a = pick(DIR_NAMES);                                   // куда смотрит стрелка
    const w = chance(0.85) ? pick(DIR_NAMES.filter(d => d !== a)) : a;   // слово
    const rule = next('l2', ['arrow', 'word', 'opp']);
    /* слово чаще стоит на стороне, противоположной своему смыслу */
    const wSide = chance(0.7) ? OPP[DIRS[w].side] : pick(Object.keys(SIDE));

    const frame = {
      arrow: 'border:5px solid var(--text2);',
      word:  'border:5px dashed var(--text2);',
      opp:   'border:10px double var(--text2);'
    }[rule];

    const chip = (css, txt) =>
      `<span style="display:inline-block;padding:2px 12px;margin:3px 6px;font:600 clamp(14px,1.5vw,24px) Manrope,Arial,sans-serif;${css}">${txt}</span>`;
    const legend =
      `<div style="margin-bottom:12px">` +
      chip('border:3px solid var(--text2)',  'сплошная — по стрелке') +
      chip('border:3px dashed var(--text2)', 'пунктир — по слову') +
      chip('border:6px double var(--text2)', 'двойная — наоборот от стрелки') +
      `</div>`;

    const ans = rule === 'arrow' ? a : rule === 'word' ? w : DIR_OPP[a];
    /* ориентир — слово → на кнопках СТРЕЛКИ; ориентир — стрелка (прямо или наоборот) → на кнопках СЛОВА */
    const onArrows = rule === 'word';
    const label = d => onArrows ? DIRS[d].arr : DIRS[d].opt;
    return {
      fit: 'min(calc((100cqh - 64px) / 3), 7cqw)',
      q: 'Hаправление? => Смотри на <b>рамку</b>.',
      vis: legend + stage(arrowSvg(DIRS[a].ang) + sideWord(DIRS[w].word, wSide), frame),
      ans: label(ans),
      opts: DIR_NAMES.map(label)      // порядок фиксирован: влево, вправо / вверх, вниз
    };
  }


  /* ═════════ УРОВЕНЬ 3 — ЦИФРЫ И РАЗМЕР ═════════ */
  const DIG = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
  const row = items => `<div style="display:flex;gap:calc(var(--sz)*0.9);justify-content:center;align-items:center;min-height:calc(var(--sz)*2.4)">${items.join('')}</div>`;

  /* Фигуры-«сэндвичи»: сверху 5 эталонов (цвет, форма, цифра). Под каждым поле ответа, где уже есть
     один признак; два других выбираются на панели, которая всплывает поверх эталонов. */
  const F_COLORS = ['красный', 'синий', 'жёлтый', 'зелёный', 'фиолетовый'];
  const SHAPES = {
    'круг':          '<circle cx="50" cy="50" r="46"/>',
    'квадрат':       '<rect x="8" y="8" width="84" height="84" rx="4"/>',
    'треугольник':   '<polygon points="50,3 98,92 2,92"/>',
    'ромб':          '<polygon points="50,2 92,50 50,98 8,50"/>',
    'шестиугольник': '<polygon points="27,8 73,8 97,50 73,92 27,92 3,50"/>'
  };
  const F_NUMS = ['1', '2', '3', '4', '5'];
  const F_KEYS = ['color', 'shape', 'num'];
  const BLOB = '<path d="M30,12C55,0 62,20 82,22C100,32 86,52 94,70C92,96 64,82 46,94C22,104 8,86 12,66C-4,46 12,20 30,12Z"/>';

  /* рисунок по тому, что уже известно: нет формы — «клякса», нет цвета — светлый фон */
  function figSvg(f) {
    const body = f.shape ? SHAPES[f.shape] : f.color ? BLOB : '';
    const fill = f.color ? INK[f.color] : 'var(--surface2)';
    const ink = !f.color ? 'var(--text)' : f.color === 'жёлтый' ? '#222' : '#fff';
    return `<svg viewBox="0 0 100 100" aria-hidden="true" class="stf-fig">` +
      `<g fill="${fill}" stroke="${f.shape && !f.color ? 'var(--text2)' : 'none'}" stroke-width="4">${body}</g>` +
      (f.num ? `<text x="50" y="${f.shape === 'треугольник' ? 80 : 66}" text-anchor="middle" font-size="44" font-weight="800" fill="${ink}">${f.num}</text>` : '') + `</svg>`;
  }

  function figTask() {
    const colors = shu(F_COLORS), shapes = shu(Object.keys(SHAPES)), nums = shu(F_NUMS);
    const figs = colors.map((c, i) => ({ color: c, shape: shapes[i], num: nums[i] }));
    const given = shu(['color', 'color', 'shape', 'shape', 'num', 'num']).slice(0, 5);
    return { type: 'stroop_fig', figs, given, picked: given.map((k, i) => ({ [k]: figs[i][k] })), active: -1, chosen: [] };
  }

  window.renderStroopFig = function () {
    const t = STATE.curTask, done = STATE.answered;
    const full = x => F_KEYS.every(k => x[k]);
    const right = i => F_KEYS.every(k => t.picked[i][k] === t.figs[i][k]);
    const cols = items => `<div class="stf-row">${items.join('')}</div>`;
    const refs = cols(t.figs.map(f => `<div class="stf-ref">${figSvg(f)}</div>`));
    const fields = cols(t.picked.map((x, i) =>
      `<button type="button" class="stf-field${done ? (right(i) ? ' ok' : ' no') : i === t.active ? ' act' : ''}" data-i="${i}"${done ? ' disabled' : ''} aria-label="Ответ ${i + 1}">${figSvg(x)}</button>`));

    /* панель ложится поверх эталонов; в ней только два недостающих признака */
    let panel = '';
    if (!done && t.active >= 0) {
      const i = t.active;
      const line = (k, list, draw) => t.given[i] === k ? '' : `<div class="stf-row">${list.map(v =>
        `<button type="button" class="stf-pick${t.chosen.includes(k) && t.picked[i][k] === v ? ' on' : ''}" data-k="${k}" data-v="${v}" aria-label="${v}">${draw(v)}</button>`).join('')}</div>`;
      panel = `<div class="stf-panel">` +
        line('color', F_COLORS, v => `<span class="stf-dot" style="background:${INK[v]}"></span>`) +
        line('shape', Object.keys(SHAPES), v => figSvg({ shape: v })) +
        line('num', F_NUMS, v => `<b>${v}</b>`) + `</div>`;
    }

    document.getElementById('task-area').innerHTML = `<div class="stf">
      <div class="task-q">Собери каждую фигуру: нажми на поле под эталоном и добавь два признака</div>
      <div class="stf-board">
        <div class="stf-top">${refs}${panel}</div>
        ${fields}
        ${done ? '' : `<div class="stf-actions"><button type="button" class="next-btn" id="stf-check"${t.active < 0 && t.picked.every(full) ? '' : ' disabled'}>Проверить</button></div>`}
      </div>
    </div>`;
    if (done) return;

    document.querySelectorAll('.stf-field').forEach(b => b.onclick = () => {
      if (t.active >= 0) return;          // пока панель открыта, поле не меняется
      t.active = +b.dataset.i; t.chosen = [];
      window.renderStroopFig();
    });
    document.querySelectorAll('.stf-pick').forEach(b => b.onclick = () => {
      const i = t.active;
      t.picked[i][b.dataset.k] = b.dataset.v;
      if (!t.chosen.includes(b.dataset.k)) t.chosen.push(b.dataset.k);
      if (t.chosen.length === 2) t.active = -1;   // выбраны оба признака — панель закрывается
      window.renderStroopFig();
    });
    document.getElementById('stf-check').onclick = () => {
      const n = t.picked.filter((_, i) => right(i)).length, ok = n === t.figs.length;
      STATE.answered = true; STATE.scTot++; if (ok) STATE.scOk++;
      window.renderStroopFig();
      showFb(ok, `верно собрано ${n} из ${t.figs.length}`);
      updScore();
      document.getElementById('nxt-btn').style.display = 'block';
    };
  };


  /* ═════════ УРОВЕНЬ 4 — ДЛЯ ВЗРОСЛЫХ ═════════
     Пять задач на конфликт и переключение правил: 6 цветов, чужой язык, чтение наоборот,
     выборочный счёт, правило по рамке. Арифметика («цифра + число словом») убрана намеренно. */
  const COL = Object.keys(INK);                       // 6 цветов
  const other = (arr, ...ex) => pick(arr.filter(x => !ex.includes(x)));
  const wordSpan = (txt, ink, k, extra) =>
    `<span style="${fs(k)};font-weight:700;color:${INK[ink]};${extra || ''}">${txt}</span>`;
  const INS = { 'красный': 'красным', 'синий': 'синим', 'жёлтый': 'жёлтым',
                'зелёный': 'зелёным', 'оранжевый': 'оранжевым', 'фиолетовый': 'фиолетовым' };
  const EN  = { 'красный': 'RED', 'синий': 'BLUE', 'жёлтый': 'YELLOW',
                'зелёный': 'GREEN', 'оранжевый': 'ORANGE', 'фиолетовый': 'PURPLE' };

  /* А) три правила по рамке: сплошная — цвет чернил, пунктир — слово, двойная — число букв */
  function l4Rules() {
    const word = pick(COL), ink = other(COL, word);            // конфликт всегда
    const rule = next('l4r', ['ink', 'word', 'len']);
    const frame = {
      ink:  'border:5px solid var(--text2);',
      word: 'border:5px dashed var(--text2);',
      len:  'border:10px double var(--text2);'
    }[rule];
    const chip = (css, txt) =>
      `<span style="display:inline-block;padding:2px 12px;margin:3px 6px;font:600 clamp(14px,1.5vw,24px) Manrope,Arial,sans-serif;${css}">${txt}</span>`;
    const legend = `<div style="margin-bottom:12px">` +
      chip('border:3px solid var(--text2)',  'сплошная — цвет чернил') +
      chip('border:3px dashed var(--text2)', 'пунктир — слово') +
      chip('border:6px double var(--text2)', 'двойная — число букв') + `</div>`;
    const inner = `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">` +
                  wordSpan(word, ink, 1.2) + `</div>`;
    let ans, opts;
    if (rule === 'len') {
      ans = String(word.length);
      opts = opts4(ans, [], ['5', '6', '7', '8', '9', '10']);
    } else {
      ans = rule === 'ink' ? ink : word;
      opts = opts4(ans, [ink, word], COL);
    }
    return {
      fit: 'min(calc((100cqh - 64px) / 3), 7cqw)',
      q: 'Что назвать? Смотри на <b>рамку</b>.',
      vis: legend + stage(inner, frame),
      ans, opts
    };
  }

  /* Б) чужой язык: английское слово-цвет чужими чернилами */
  function l4English() {
    const m = pick(COL), ink = other(COL, m);
    const askInk = next('l4e', [true, false]);
    const ans = askInk ? ink : m;
    return {
      fit: 'min(36cqh, 9cqw)',
      q: askInk ? '<b>Цвет</b>' : '<b>Слово</b>',
      vis: wordSpan(EN[m], ink, 1.2, 'letter-spacing:.04em'),
      ans, opts: opts4(ans, [ink, m], COL)
    };
  }

  /* В) два слова-цвета: найти слово по смыслу и назвать цвет его чернил */
  function l4TwoWords() {
    const m1 = pick(COL), m2 = other(COL, m1);
    const i1 = other(COL, m1), i2 = other(COL, m2, i1);
    const items = shu([{ m: m1, i: i1 }, { m: m2, i: i2 }]);
    const t = pick(items), o = items.find(x => x !== t);
    return {
      fit: 'min(34cqh, 7.5cqw)',
      q: `Каким <b>цветом</b> написано слово «${t.m}»?`,
      vis: row(items.map(x => wordSpan(x.m, x.i, 0.9))),
      ans: t.i,
      opts: opts4(t.i, [t.m, o.i, o.m], COL)
    };
  }

  const near = n => [n - 2, n - 1, n + 1, n + 2].filter(x => x >= 1).map(String);

  /* Г) выборочный счёт: слова-цвета вперемешку, считаем по чернилам или по смыслу */
  function l4Select() {
    const T = pick(COL), byInk = next('l4s', [true, false]);
    const c = rnd(2, 5), N = rnd(9, 11);
    const items = [];
    for (let k = 0; k < N; k++) {
      let m, i;
      if (k < c) {                                   // подходящие
        if (byInk) { i = T; m = other(COL, T); } else { m = T; i = other(COL, T); }
      } else {                                       // неподходящие; первые три — ловушки
        if (byInk) { i = other(COL, T); m = k < c + 3 ? T : pick(COL); }
        else       { m = other(COL, T); i = k < c + 3 ? T : pick(COL); }
      }
      items.push({ m, i });
    }
    const list = shu(items).map(x =>
      `<span style="margin:.12em .3em;white-space:nowrap">${wordSpan(x.m, x.i, 0.55)}</span>`).join('');
    return {
      fit: 'min(26cqh, 8cqw)',
      q: byInk ? `Сколько слов написано <b>${INS[T]}</b> цветом?` : `Сколько слов <b>означают</b> «${T}»?`,
      vis: `<div style="max-width:calc(var(--sz)*13);margin:0 auto;display:flex;flex-wrap:wrap;` +
           `align-items:center;justify-content:center">${list}</div>`,
      ans: String(c),
      opts: opts4(String(c), [], near(c))
    };
  }

  /* Д) слово наоборот: «йынсарк» — прочитать и назвать цвет (или цвет чернил) */
  function l4Reverse() {
    const m = pick(COL), ink = other(COL, m);
    const askMeaning = next('l4v', [true, false]);
    const ans = askMeaning ? m : ink;
    return {
      fit: 'min(36cqh, 9cqw)',
      q: askMeaning ? 'Какой цвет написан <b>задом наперёд</b>?' : '<b>Цвет</b>',
      vis: wordSpan([...m].reverse().join(''), ink, 1.1),
      ans, opts: opts4(ans, [m, ink], COL)
    };
  }

  const L4 = [l4Rules, l4English, l4TwoWords, l4Select, l4Reverse];
  /* типы задач перемешаны, два одинаковых подряд не выпадают */
  const lvl4 = () => next('t4', L4, 1)();

  /* ═════════ СБОРКА ═════════ */
  let lastAns = null;
  CATS.stroop = {
    name: 'Переключение',
    desc: 'Цвета, направления, числа и необычные конфликты',
    icon: '🧠',
    bg: '#eeedfe',
    fg: '#3c3489',

    gen() {
      const id = getLvl().id;
      const t = id === 1 ? lvl1 : id === 2 ? lvl2 : lvl4;
      drawn = {};
      if (id === 3) return figTask();
      let r;
      for (let k = 0; k < 8; k++) {          // не даём одному и тому же ответу идти подряд
        r = t();
        if (r.ans !== lastAns) break;
      }
      lastAns = r.ans;
      return { q: r.q, vis: wrap(r.vis, r.fit), ans: r.ans, opts: r.opts };
    }
  };

  /* ═════════ КНОПКА «ЕЩЁ» ═════════
     Стоит по центру нижней панели, пока на экране задание Струппа, и исчезает в других
     категориях. Показывает новое задание ТОГО ЖЕ уровня на месте: setTaskLevel(уровень, true)
     из engine.js. То же делает клавиша «Пробел». */
  if (typeof document !== 'undefined' && !window.__stroopMoreInit) {
    window.__stroopMoreInit = true;

    const overlayOpen = () => {
      const o = document.getElementById('overlay');
      return !!o && o.classList.contains('open');
    };
    const stroopOnScreen = () => overlayOpen() && !!document.querySelector('#overlay .stx, #overlay .stf');

    function more() {
      if (typeof setTaskLevel === 'function' && typeof STATE !== 'undefined') {
        setTaskLevel(STATE.level, true);
        return;
      }
      const lv = document.querySelector('#overlay .task-lvl .lvl-btn.active');
      if (lv) lv.click();
    }

    const sync = () => {
      document.querySelectorAll('.modal').forEach(modal => {
        const has = !!modal.querySelector('.stx, .stf');
        const btn = modal.querySelector('.st-more');
        if (has && !btn) {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'st-more';
          b.textContent = 'Ещё';
          b.title = 'Новое задание этого уровня (клавиша «Пробел»)';
          b.onclick = more;
          (modal.querySelector('.modal-foot') || modal).appendChild(b);
        } else if (!has && btn) {
          btn.remove();
        }
      });
    };

    /* Пробел = «Ещё». Не мешаем вводу текста; перехватываем и нажатие, и отпускание, чтобы
       сфокусированная кнопка (например, только что нажатый ответ) не сработала повторно. */
    const isTyping = el => el && (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable);
    const isSpace = e => e.code === 'Space' || e.key === ' ';
    document.addEventListener('keydown', e => {
      if (!isSpace(e) || isTyping(e.target) || !stroopOnScreen()) return;
      e.preventDefault(); e.stopPropagation();
      if (e.repeat) return;                         // зажатый пробел не сыплет заданиями
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
      more();
    }, true);
    document.addEventListener('keyup', e => {
      if (!isSpace(e) || isTyping(e.target) || !stroopOnScreen()) return;
      e.preventDefault(); e.stopPropagation();
    }, true);

    new MutationObserver(sync).observe(document.body, { childList: true, subtree: true });
    sync();
  }

})();

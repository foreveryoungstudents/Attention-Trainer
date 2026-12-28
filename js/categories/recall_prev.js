/* ═══════════════════════════════════════════════════════════
   ВСПОМНИ ПРЕДЫДУЩЕЕ — гибкость (n-back), 4 уровня
   Уровень приложения (Лёгкий…Экстрем) = уровень упражнения:
   1 — только ЦВЕТ, совпал с 1 назад (форма не важна)
   2 — только ФОРМА, совпала со 2 назад (цвет не важен)
   3 — ЦВЕТ / ФОРМА, совпало с 1 назад
   4 — ЦВЕТ / ФОРМА, совпало со 2 назад
   Ответ — всегда кнопка. Пропуск или лишнее нажатие → показывается верный ответ.
   Одна карточка = серия из RP_SERIES показов; верно, если точность ≥ RP_PASS.

   ВНЕШНИЙ ВИД: все цвета интерфейса берутся из переменных css/style.css
   (--surface, --border, --text*, --blue*, --green*, --red*, --radius-lg).
   Свои значения только в RP_PALETTE (цвета фигур) и в блоке RP_CSS ниже.
═══════════════════════════════════════════════════════════ */

const RP_SERIES  = 20;          // показов в одной карточке
const RP_PASS    = 0.8;         // доля верных показов, чтобы карточка засчиталась
const RP_MS_MIN  = 500;         // самый быстрый темп: 0,5 с на фигуру
const RP_MS_MAX  = 4000;        // самый медленный темп: 4 с на фигуру
const RP_STEP    = 250;         // шаг ползунка и режима «авто»
const RP_GAP     = 500;         // минимальная пауза между фигурами: в ней загорается рамка (при медленном ритме пауза длиннее)
const RP_KEY     = 'attn_recallprev_v1';
const RP_PALETTE = ['#d63031', '#2e6fdb', '#1e9e5a', '#e6a817'];   // красный, синий, зелёный, жёлтый
const RP_CNAMES  = ['красный', 'синий', 'зелёный', 'жёлтый'];
const RP_SHAPES  = ['circle', 'square', 'triangle', 'star'];
const RP_SNAMES  = ['круг', 'квадрат', 'треугольник', 'звезда'];
const RP_PATHS = {
  circle:   '<circle cx="50" cy="50" r="40"/>',
  square:   '<rect x="12" y="12" width="76" height="76" rx="9"/>',
  triangle: '<polygon points="50,10 92,86 8,86" stroke-linejoin="round"/>',
  star:     '<polygon points="50,8 61,38 93,38 67,57 77,89 50,70 23,89 33,57 7,38 39,38"/>',
};

/* t: 'c' цвет, 's' форма; k: на сколько показов назад смотрим */
const RP_LEVELS = {
  1: { title: 'цвет · 1 назад',   ms: 3000, warm: 1,
       rule: 'Если цвет фигуры совпал с цветом предыдущей — жми кнопку. Форма не важна.',
       spec: [{ t: 'c', k: 1, label: 'Цвет совпал с 1 назад' }] },
  2: { title: 'форма · 2 назад',  ms: 3000, warm: 2,
       rule: 'Если форма совпала со второй назад — жми кнопку. Цвет не важен.',
       spec: [{ t: 's', k: 2, label: 'Форма совпала с 2 назад' }] },
  3: { title: 'цвет и форма · 1 назад', ms: 3000, warm: 1,
       rule: 'Сравнивай с предыдущей фигурой. Жми ЦВЕТ, ФОРМА или обе, если совпало.',
       spec: [{ t: 'c', k: 1, label: 'ЦВЕТ' }, { t: 's', k: 1, label: 'ФОРМА' }] },
  4: { title: 'цвет и форма · 2 назад', ms: 3500, warm: 2,
       rule: 'Сравнивай со второй назад. Жми ЦВЕТ, ФОРМА или обе, если совпало.',
       spec: [{ t: 'c', k: 2, label: 'ЦВЕТ' }, { t: 's', k: 2, label: 'ФОРМА' }] },
};

CATS.recall_prev = {
  name: 'Вспомни предыдущее',
  desc: 'Совпал ли цвет или форма с предыдущей фигурой',
  icon: '🔁', bg: '#e6f1fb', fg: '#0c447c',
  gen() { return { type: 'recall_prev', level: getLvl().id }; }
};

/* ── Настройки и рекорды ── */
function rpLoad() {
  try { return JSON.parse(localStorage.getItem(RP_KEY)) || {}; } catch (e) { return {}; }
}
function rpSave(p) { try { localStorage.setItem(RP_KEY, JSON.stringify(p)); } catch (e) {} }

/* ── Стили (один блок, цвета из переменных приложения) ── */
const RP_CSS = `
  /* Адаптивные размеры: подгоняются под ширину и высоту окна (телефон, ноутбук, большой монитор) */
  /* цвета рамки (одно место): верно / пропуск / неверно */
  .rp-wrap { --rp-good:#2e9e5b; --rp-skip:#f2b01e; --rp-bad:#d63031;
    --rp-w: min(100%, 640px); --rp-fs: clamp(16px, .4vw + 13px, 19px);
    display:flex; flex-direction:column; align-items:center; gap:clamp(10px, 2vh, 18px); text-align:center; width:100%; }
  .rp-info { font-size:var(--rp-fs); color:var(--text3); }
  .rp-rule { font-size:var(--rp-fs); line-height:1.4; color:var(--text2); max-width:var(--rp-w); }
  .rp-stage { position:relative; width:var(--rp-w); padding:clamp(12px, 2.5vh, 24px); display:flex; flex-direction:column;
    align-items:center; justify-content:center; background:var(--surface); border:2px solid var(--border);
    border-radius:var(--radius-lg); transition:border-color .15s;
    min-height:clamp(210px, 38vh, 440px); min-height:clamp(210px, 38dvh, 440px); }
  .rp-stage.good, .rp-stage.miss, .rp-stage.err { border-color:var(--rp-c);
    box-shadow:0 0 10px color-mix(in srgb, var(--rp-c) 40%, transparent); }
  .rp-stage.good { --rp-c:var(--rp-good); }
  .rp-stage.miss { --rp-c:var(--rp-skip); }
  .rp-stage.err  { --rp-c:var(--rp-bad); }
  .rp-shape svg { display:block; width:clamp(110px, min(26vh, 46vw), 280px); height:clamp(110px, min(26vh, 46vw), 280px);
    width:clamp(110px, min(26dvh, 46vw), 280px); height:clamp(110px, min(26dvh, 46vw), 280px); }
  .rp-stage .rp-info { margin-top:clamp(6px, 1.5vh, 14px); font-size:var(--rp-fs); }
  .rp-fb { min-height:1.4em; margin-top:8px; font-size:var(--rp-fs); font-weight:600; color:var(--text); }
  .rp-fb .row { display:flex; gap:10px; align-items:center; justify-content:center; margin-top:8px; font-weight:400;
    color:var(--text2); flex-wrap:wrap; font-size:var(--rp-fs); }
  .rp-fb svg { width:clamp(34px, 6vh, 52px); height:clamp(34px, 6vh, 52px); }
  .rp-btns { display:grid; gap:clamp(8px, 1.6vh, 14px); width:var(--rp-w); grid-template-columns:1fr; }
  .rp-btns.c2 { grid-template-columns:1fr 1fr; }
  .rp-btns .opt { width:100%; padding:clamp(16px, 3vh, 28px) 10px; text-align:center; font-size:var(--rp-fs); font-weight:400; }
  .rp-btns .opt.sel  { border-color:var(--blue-bd); background:var(--blue-bg); color:var(--blue); box-shadow:inset 0 0 0 2px var(--blue-bd); transform:scale(.97); }   /* реакция на нажатие: цвета темы */
  .rp-ctl { display:flex; gap:12px 22px; align-items:center; justify-content:center; flex-wrap:wrap; font-size:var(--rp-fs); color:var(--text3); }
  .rp-ctl label { display:inline-flex; align-items:center; gap:10px; }
  .rp-ctl input[type=range] { width:clamp(150px, 34vw, 280px); accent-color:var(--blue-bd); }
  .rp-ctl input[type=checkbox] { width:1.2em; height:1.2em; accent-color:var(--blue-bd); }
  .rp-end { font-size:var(--rp-fs); }
  .rp-ctl b { color:var(--text); min-width:3.2em; text-align:left; }
  .rp-wrap .btn-main { width:var(--rp-w); padding:clamp(14px, 2.4vh, 22px) 20px; font-size:var(--rp-fs); font-weight:400; }
  .rp-sum { display:grid; grid-template-columns:repeat(2,1fr); gap:10px; width:min(100%, 440px); margin-top:10px; }
  .rp-sum div { background:var(--surface2); border-radius:var(--radius); padding:10px; font-size:var(--rp-fs); color:var(--text3); }
  .rp-sum b { display:block; font-size:var(--rp-fs); font-weight:700; color:var(--text); }
  .rp-big { font-size:clamp(52px, 12vh, 96px); font-weight:800; letter-spacing:-.03em; color:var(--title); }`;

function rpInstallStyles() {
  if (document.getElementById('rp-style')) return;
  const st = document.createElement('style');
  st.id = 'rp-style'; st.textContent = RP_CSS;
  document.head.appendChild(st);
}

function rpSvg(f) {
  const c = RP_PALETTE[f.c];
  return `<svg viewBox="0 0 100 100" fill="${c}" stroke="${c}" stroke-width="2" role="img" aria-label="${RP_CNAMES[f.c]} ${RP_SNAMES[f.s]}">${RP_PATHS[RP_SHAPES[f.s]]}</svg>`;
}

/* ── Рендер ── */
let RP_TOKEN = 0;
let RP_KEYS_BOUND = false;

function renderRecallPrev() {
  rpInstallStyles();
  const tb0 = document.getElementById('tbar');
  if (tb0) { tb0.style.transition = ''; tb0.style.width = '100%'; }
  const lv = STATE.curTask.level || getLvl().id;
  const L = RP_LEVELS[lv];
  const prefs = rpLoad();
  prefs.ms = prefs.ms || {}; prefs.best = prefs.best || {};
  if (prefs.auto === undefined) prefs.auto = true;

  let ms = clamp(prefs.ms[lv] || L.ms, RP_MS_MIN, RP_MS_MAX);
  const token = ++RP_TOKEN;
  let hist = [], trial = 0, running = false, locked = false, tm = null;
  let cur = null, need = null, pressed = new Set(), t0 = 0, rt = null;
  let st = { ok: 0, sc: 0, hit: 0, miss: 0, fa: 0, rts: [], streak: 0 };

  const $ = id => document.getElementById(id);
  const alive = () => token === RP_TOKEN && $('rp-stage');
  const single = L.spec.length === 1;

  $('task-area').innerHTML = `
    <div class="rp-wrap" id="rp">
      <div class="rp-info">Уровень ${lv} · ${L.title}</div>
      <div class="rp-rule">${L.rule}</div>
      <div class="rp-stage" id="rp-stage">
        <div class="rp-shape" id="rp-shape"></div>
        <div class="rp-info" id="rp-st"></div>
        <div class="rp-fb" id="rp-fb"></div>
      </div>
      <div class="rp-btns c${L.spec.length}" id="rp-btns">
        ${L.spec.map((s, i) => `<button type="button" class="opt" data-i="${i}">${s.label}</button>`).join('')}
      </div>
      <div class="rp-ctl">
        <label>Темп <span class="rp-end">медленно</span><input type="range" id="rp-spd" min="${RP_MS_MIN}" max="${RP_MS_MAX}" step="${RP_STEP}" aria-label="Темп: слева медленно, справа быстро"><span class="rp-end">быстро</span> <b id="rp-spdv"></b></label>
        <label><input type="checkbox" id="rp-auto"> авто</label>
      </div>
      <button type="button" class="btn-main" id="rp-go">Начать</button>
    </div>`;

  const spd = $('rp-spd'), auto = $('rp-auto');
  /* Ползунок = темп: влево медленнее, вправо быстрее (значение развёрнуто относительно времени показа) */
  const showMs = () => { spd.value = RP_MS_MIN + RP_MS_MAX - ms; $('rp-spdv').textContent = (ms / 1000).toFixed(1) + ' с'; };
  showMs(); auto.checked = !!prefs.auto;
  spd.oninput = () => { ms = RP_MS_MIN + RP_MS_MAX - +spd.value; showMs(); };
  auto.onchange = () => { prefs.auto = auto.checked; rpSave(prefs); };

  const btns = [...document.querySelectorAll('#rp-btns .opt')];
  btns.forEach((b, i) => b.onclick = () => press(i));
  $('rp-go').onclick = start;


  if (!RP_KEYS_BOUND) {
    RP_KEYS_BOUND = true;
    document.addEventListener('keydown', e => {
      if (!document.getElementById('rp-stage') || e.target.tagName === 'INPUT') return;
      const n = +e.key;
      if (n >= 1 && n <= 2 && window.__rpPress) window.__rpPress(n - 1);
      else if ((e.key === ' ') && window.__rpPress && e.target.tagName !== 'BUTTON') { e.preventDefault(); window.__rpPress(0); }
    });
  }
  window.__rpPress = i => { if (token === RP_TOKEN && i < L.spec.length) press(i); };

  /* ── Логика ── */
  function matches(f) {
    const m = new Set();
    L.spec.forEach((s, i) => { if (hist.length >= s.k && hist[hist.length - s.k][s.t] === f[s.t]) m.add(i); });
    return m;
  }

  /* Сколько раз в серии показан каждый цвет и каждая форма (для равномерности) */
  let use = { c: [0, 0, 0, 0], s: [0, 0, 0, 0] };

  function gen() {
    const all = [];
    for (let c = 0; c < 4; c++) for (let s = 0; s < 4; s++) all.push({ c, s });
    all.forEach(f => f.m = matches(f));
    const n = hist.length, l1 = hist[n - 1], l2 = hist[n - 2];

    /* Нужное количество совпадений (≈35% показов); на первых показах серии — любая фигура */
    let pool = all;
    if (trial >= L.warm) {
      const want = Math.random() < 0.35;
      const byTarget = all.filter(f => want ? f.m.size > 0 : f.m.size === 0);
      pool = byTarget.length ? byTarget : all;
    }

    /* Запреты: не показывать ту же фигуру дважды подряд и не больше двух одинаковых цветов или форм подряд */
    const same = f => l1 && f.c === l1.c && f.s === l1.s;
    const run2 = f => l1 && l2 && ((f.c === l1.c && f.c === l2.c) || (f.s === l1.s && f.s === l2.s));
    let cand = pool.filter(f => !same(f) && !run2(f));
    if (!cand.length) cand = pool.filter(f => !same(f));
    if (!cand.length) cand = pool;

    /* Равномерность: из допустимых берём наименее показанные цвета и формы */
    const score = f => use.c[f.c] + use.s[f.s];
    const min = Math.min(...cand.map(score));
    return pick(cand.filter(f => score(f) <= min + 1));
  }

  function start() {
    running = true; hist = []; trial = 0; use = { c: [0, 0, 0, 0], s: [0, 0, 0, 0] };
    st = { ok: 0, sc: 0, hit: 0, miss: 0, fa: 0, rts: [], streak: 0 };
    $('rp-go').style.display = 'none';
    next();
  }

  function bar(dur) {
    const b = $('tbar'); if (!b) return;
    b.dataset.state = 'ok';
    b.style.transition = 'none'; b.style.width = '100%'; void b.offsetWidth;
    b.style.transition = `width ${dur}ms linear`; b.style.width = '0%';
  }
  function barReset() {
    const b = $('tbar'); if (!b) return;
    b.style.transition = ''; b.style.width = '100%'; b.dataset.state = 'ok';
  }

  function next() {
    if (!alive() || !running) return;
    if (trial >= L.warm + RP_SERIES) return finish();
    cur = gen(); need = cur.m; use.c[cur.c]++; use.s[cur.s]++; pressed = new Set(); locked = false; rt = null;
    btns.forEach(b => b.className = 'opt');
    $('rp-stage').className = 'rp-stage';
    $('rp-fb').innerHTML = '';
    $('rp-shape').innerHTML = rpSvg(cur);
    $('rp-shape').style.visibility = 'visible';
    $('rp-st').textContent = '';          // в рабочей области во время серии текста нет
    bar(ms);
    t0 = performance.now();
    tm = setTimeout(end, ms);
  }

  /* Рамка реагирует сразу на нажатие: зелёная — нужное нажатие, красная — лишнее.
     Жёлтая (пропуск) появляется в конце показа. Если нажимать не требовалось и не нажали — рамка не горит. */
  function setFrame(c) { $('rp-stage').className = 'rp-stage' + (c ? ' ' + c : ''); }

  function press(i) {
    if (!running || locked || pressed.has(i)) return;     // каждое нажатие засчитывается один раз
    if (rt === null) rt = performance.now() - t0;
    pressed.add(i); btns[i].classList.add('sel');
    if (trial < L.warm) return;                            // на первых показах отвечать ещё не нужно
    if (!need.has(i)) setFrame('err');
    else if (!$('rp-stage').classList.contains('err')) setFrame('good');
  }

  function end() {
    if (!alive()) return;
    locked = true;
    const warm = trial < L.warm;
    let good = true, missed = false, wrong = false;
    btns.forEach(b => b.className = 'opt');     // кнопки после показа не подсвечиваются
    if (!warm) {
      L.spec.forEach((s, i) => {
        const n = need.has(i), p = pressed.has(i);
        if (n && p)       st.hit++;
        else if (n)       { st.miss++; good = false; missed = true; }
        else if (p)       { st.fa++;   good = false; wrong = true; }
      });
      st.sc++;
      if (rt !== null && pressed.size) st.rts.push(rt);
      if (good) { st.ok++; st.streak++; } else { st.streak = 0; }
      /* рамка: зелёная — верно, жёлтая — пропуск, красная — неверно (любое лишнее нажатие) */
      setFrame(wrong ? 'err' : missed ? 'miss' : pressed.size ? 'good' : '');   // без действия и без ошибки рамка не горит
      if (auto.checked) {
        ms = clamp(ms + (good ? (st.streak && st.streak % 5 === 0 ? -RP_STEP : 0) : RP_STEP), RP_MS_MIN, RP_MS_MAX);
        showMs();
      }
    }
    hist.push(cur); if (hist.length > 4) hist.shift();
    trial++;
    $('rp-shape').style.visibility = 'hidden';   // пауза между фигурами: одинаковые подряд не сливаются
    tm = setTimeout(next, clamp(ms * 0.15, RP_GAP, 1800));   // пауза: фигуры нет, рамка горит зелёным, жёлтым или красным
  }

  function finish() {
    running = false; barReset();
    const acc = Math.round(st.ok / st.sc * 100);
    const rts = st.rts.length ? Math.round(st.rts.reduce((a, b) => a + b, 0) / st.rts.length) : 0;
    const isBest = prefs.best[lv] == null || acc > prefs.best[lv];
    if (isBest) prefs.best[lv] = acc;
    prefs.ms[lv] = ms; rpSave(prefs);

    $('rp-shape').style.visibility = 'visible';
    $('rp-shape').innerHTML = `<div class="rp-big">${acc}%</div>`;
    $('rp-st').textContent = 'Серия завершена';
    $('rp-stage').className = 'rp-stage';
    $('rp-fb').innerHTML = `<div class="rp-sum" style="margin:6px auto 0">
      <div><b>${st.hit}</b>попаданий</div><div><b>${st.miss}</b>пропусков</div>
      <div><b>${st.fa}</b>лишних нажатий</div><div><b>${rts ? rts + ' мс' : '—'}</b>средняя реакция</div></div>`;

    if (acc >= RP_PASS * 100) STATE.scOk++;
    STATE.scTot++;
    STATE.answered = true;
    updScore();
    document.getElementById('nxt-btn').style.display = 'block';
  }
}

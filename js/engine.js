/* ═══════════════════════════════════════
   ENGINE — session control + UI shell
═══════════════════════════════════════ */

/* Сколько карточек в сессии одной категории */
const CARDS_PER_SESSION = 5;

/* ─── Уровень на главной ───
   Выбирается кнопками на главной и действует на ВСЮ следующую сессию
   (и на «Случайный набор», и на открытие категории). Запоминается в браузере.
   Смена уровня внутри карточки влияет только на это задание;
   «Далее» всегда возвращает уровень, выбранный на главной. */
const HOME_LEVEL_KEY = 'attn_home_level_v1';
const PREV_SESS_KEY  = 'attn_prev_session_v1';

function loadHomeLevel() {
  try {
    const v = parseInt(localStorage.getItem(HOME_LEVEL_KEY), 10);
    if (v >= 1 && v <= LEVELS.length) return v;
  } catch (e) {}
  return 2;
}
STATE.homeLevel = loadHomeLevel();   // выбранный на главной
STATE.sessLevel = STATE.homeLevel;   // зафиксированный на старте текущей сессии

function renderLevelPicker() {
  const lp = document.getElementById('level-picker');
  if (!lp) return;
  lp.innerHTML = LEVELS.map(l => `
    <button type="button" class="lvl-btn${STATE.homeLevel === l.id ? ' active' : ''}" onclick="setHomeLevel(${l.id})">
      <span class="lvl-dot lvl-${l.id}" aria-hidden="true"></span>
      <span class="lvl-label">${l.label}</span>
    </button>`).join('');
}

function setHomeLevel(id) {
  STATE.homeLevel = id;
  try { localStorage.setItem(HOME_LEVEL_KEY, String(id)); } catch (e) {}
  renderLevelPicker();
}

/* ─── Grid render ─── */
function renderGrid() {
  const root = document.getElementById('grid-root');
  root.innerHTML = SECTIONS.map(sec => `
    <div class="section-label">${sec.label}</div>
    <div class="grid">${sec.cats.map(id => {
      const c = CATS[id];
      return `<div class="card" onclick="openCat('${id}')">
        <div class="card-icon" style="background:${c.bg};color:${c.fg}">${catIcon(id, c.icon)}</div>
        <div class="card-name">${c.name}</div>
        <div class="card-desc">${c.desc}</div>
      </div>`;
    }).join('')}</div>`).join('');
}

/* ─── Запуск сессии ───
   ids — список id категорий (по одной карточке на id).
   Уровень сессии фиксируется здесь и больше не зависит от смены уровня на карточках. */
function beginSession(ids, mode) {
  STATE.sessIds = ids;
  STATE.sessCats = ids.map(id => CATS[id]);
  STATE.sessMode = mode;
  STATE.sessLevel = STATE.homeLevel;
  STATE.sessIdx = 0; STATE.scOk = 0; STATE.scTot = 0; STATE.played = [];
  STATE.results = [];
  STATE.sessSaved = false;
  STATE.sessStart = Date.now();
  try { localStorage.setItem(PREV_SESS_KEY, JSON.stringify([...new Set(ids)])); } catch (e) {}
  startSess();
}

/* Одна категория: CARDS_PER_SESSION карточек подряд */
function openCat(id) {
  beginSession(Array(CARDS_PER_SESSION).fill(id), 'cat');
}

/* ─── Случайный набор: RANDOM_SET_SIZE разных категорий ───
   Категории не повторяются внутри сессии и не повторяют предыдущую сессию.
   По возможности берутся из разных разделов. Уровень — тот, что выбран на главной. */
const RANDOM_SET_SIZE = 5;

function shuffle(a) {
  const arr = [...a];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = r(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function prevSessionIds() {
  try { return JSON.parse(localStorage.getItem(PREV_SESS_KEY)) || []; } catch (e) { return []; }
}

function pickRandomIds(n, exclude) {
  const ex = new Set(exclude);
  const chosen = [];
  // 1-й проход: не больше одной категории из раздела
  // 2-й проход: добираем из оставшихся, если разделов не хватило
  for (let pass = 0; pass < 2 && chosen.length < n; pass++) {
    for (const sec of shuffle(SECTIONS)) {
      if (chosen.length >= n) break;
      const free = sec.cats.filter(id => id && CATS[id] && !ex.has(id) && !chosen.includes(id));
      if (!free.length) continue;
      if (pass === 0 && sec.cats.some(id => chosen.includes(id))) continue;
      chosen.push(pick(free));
    }
  }
  return chosen;
}

function startRandom() {
  const prev = prevSessionIds();
  let ids = pickRandomIds(RANDOM_SET_SIZE, prev);
  // если категорий мало и исключения не оставили выбора — разрешаем повтор с прошлой сессией
  if (ids.length < RANDOM_SET_SIZE) ids = pickRandomIds(RANDOM_SET_SIZE, ids);
  if (!ids.length) return;
  beginSession(ids, 'random');
}

/* ─── Start session ─── */
function startSess() {
  STATE.curCat = STATE.sessCats[STATE.sessIdx];
  document.getElementById('m-title').textContent = STATE.curCat.name;
  setBadge(); updScore(); loadTask();
  document.getElementById('overlay').classList.add('open');
}

function setBadge() {
  const b = document.getElementById('m-badge');
  const total = STATE.sessCats.length;
  b.textContent = total > 1 ? `${STATE.sessIdx + 1}/${total}` : STATE.curCat.name;
  b.style.background = STATE.curCat.bg;
  b.style.color = STATE.curCat.fg;
}

/* ─── Load next task ─── */
/* Уровень каждой новой карточки = уровень, выбранный на главной перед стартом сессии.
   На карточке его можно сменить (только для этого задания); «Далее» вернёт уровень сессии. */

function renderTaskLevels() {
  const el = document.getElementById('task-lvl');
  if (!el) return;
  el.innerHTML = LEVELS.map(l => `
    <button type="button" class="lvl-btn${STATE.level === l.id ? ' active' : ''}" onclick="setTaskLevel(${l.id})">
      <span class="lvl-dot lvl-${l.id}" aria-hidden="true"></span>
      <span class="lvl-label">${l.label}</span>
    </button>`).join('');
}

/* Смена уровня на карточке: задание генерируется заново.
   • если за это задание уже получена звезда — повторы счёт не меняют (freeze);
   • если задание было провалено — неудачная попытка отменяется, звезду ещё можно заработать. */
function setTaskLevel(id) {
  if (STATE.level === id) return;
  if (STATE.answered) {
    if (STATE.scOk > STATE.baseOk) STATE.frozen = { ok: STATE.scOk, tot: STATE.scTot };
    else { STATE.scOk = STATE.baseOk; STATE.scTot = STATE.baseTot; }
  }
  STATE.level = id;
  stopTimer();
  loadTask(true);
  updScore();
}

function loadTask(keepScore) {
  if (!keepScore) {
    STATE.level = STATE.sessLevel;
    STATE.frozen = null;
    STATE.baseOk = STATE.scOk; STATE.baseTot = STATE.scTot;
  }
  STATE.answered = false;
  STATE.scratch = {};
  STATE.curTask = STATE.curCat.gen();
  document.getElementById('sess-lbl').textContent =
    STATE.sessCats.length > 1
      ? `Задание ${STATE.sessIdx + 1} из ${STATE.sessCats.length}: ${STATE.curCat.name}`
      : '';
  document.getElementById('fb').style.display = 'none';
  document.getElementById('nxt-btn').style.display = 'none';
  document.getElementById('task-area').innerHTML = '';
  renderTaskLevels();

  const tp = STATE.curTask.type;
  const noAutoTimer = ['tongue','schulte','memory','text_recall','diff','bihem_match','anagram','grid_memory','snowball','bihem_rhythm','recall_prev','decode'];

  if      (tp === 'schulte')     renderSchulte();
  else if (tp === 'memory')      renderMem1();
  else if (tp === 'text_recall') renderTextRecall();
  else if (tp === 'diff')        renderDiff();
  else if (tp === 'tongue')      renderTongue();
  else if (tp === 'bihem_match') renderBihemMatch();
  else if (tp === 'anagram')     renderAnagram();
  else if (tp === 'grid_memory') renderGridMemory();
  else if (tp === 'snowball')    renderSnowball();
  else if (tp === 'bihem_rhythm') renderBihemRhythm();
  else if (tp === 'recall_prev') renderRecallPrev();
  else if (tp === 'decode')      renderDecode();
  else if (tp === 'speech_odd')  renderExc();
  else if (tp === 'except')      renderExc();
  else                           renderStd();

  if (!noAutoTimer.includes(tp)) startTimer(STATE.curTask.timer || 35);
  else stopTimer();
}

/* ─── Next task / advance ─── */
function nextTask() {
  STATE.played.push(STATE.level);
  updScore();                 // применяет freeze, если он был
  STATE.results.push({
    id: STATE.sessIds[STATE.sessIdx],
    name: STATE.curCat.name,
    level: STATE.level,                       // уровень, на котором задание закончено
    ok: STATE.scOk > STATE.baseOk             // звезда за это задание получена?
  });
  STATE.sessIdx++;
  if (STATE.sessIdx < STATE.sessCats.length) {
    STATE.curCat = STATE.sessCats[STATE.sessIdx];
    document.getElementById('m-title').textContent = STATE.curCat.name;
    setBadge(); loadTask();
  } else {
    showSummary();
  }
}

/* ─── Summary screen ───
   Шкала на 5 звёзд: заполненные звёзды пропорциональны
   доле верных ответов (при CARDS_PER_SESSION = 5 это
   ровно 1 звезда за каждую верную карточку). */
function showSummary() {
  stopTimer();
  saveSessionToJournal(true);
  const pct = STATE.scTot ? Math.round(STATE.scOk / STATE.scTot * 100) : 0;
  const starsFilled = STATE.scTot ? Math.round(STATE.scOk / STATE.scTot * 5) : 0;
  const stars = '★'.repeat(starsFilled) + '☆'.repeat(5 - starsFilled);
  const dots = STATE.played.map(id => `<span class="lvl-dot lvl-${id}" aria-hidden="true" title="${LEVELS[id - 1].label}"></span>`).join(' ');
  document.getElementById('task-area').innerHTML = `
    <div class="summary">
      <div class="summary-stars">${stars}</div>
      <div class="summary-score">${STATE.scOk} из ${STATE.scTot}</div>
      <div class="summary-sub">${pct}% верных ответов</div>
      <div style="font-size:14px;color:var(--text3);margin-top:6px">Уровни заданий: ${dots}</div>
      <button class="next-btn" style="margin-top:1.5rem" onclick="closeModal()">Завершить</button>
    </div>`;
  document.getElementById('fb').style.display = 'none';
  document.getElementById('nxt-btn').style.display = 'none';
}

/* ─── Modal close ─── */
function closeModal() {
  stopTimer();
  saveSessionToJournal(false);   // незавершённая сессия тоже попадает в дневник, если есть пройденные задания
  document.getElementById('overlay').classList.remove('open');
}
function overlayClick(e) {
  if (e.target === document.getElementById('overlay')) closeModal();
}

/* ─── Boot ─── */
document.addEventListener('DOMContentLoaded', () => {
  renderLevelPicker();
  renderGrid();
});

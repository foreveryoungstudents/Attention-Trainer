/* ═══════════════════════════════════════
   ENGINE — session control + UI shell
═══════════════════════════════════════ */

/* Сколько карточек в сессии одной категории */
const CARDS_PER_SESSION = 5;

/* ─── Level picker render ─── */
function renderLevelPicker() {
  const lp = document.getElementById('level-picker');
  if (!lp) return;            // общий выбор уровня убран: уровень растёт по заданиям и меняется на карточке
  lp.innerHTML = LEVELS.map(l => `
    <button class="lvl-btn${STATE.level === l.id ? ' active' : ''}" onclick="setLevel(${l.id})">
      <span class="lvl-dot lvl-${l.id}" aria-hidden="true"></span>
      <span class="lvl-label">${l.label}</span>
    </button>`).join('');
}

function setLevel(id) {
  STATE.level = id;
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

/* ─── Open single category ───
   Сессия из CARDS_PER_SESSION карточек одной и той же
   категории — "Далее" переключает карточки внутри неё,
   а не сразу выкидывает на экран результата. */
function openCat(id) {
  STATE.reqLevel = null;      // обычная сессия: без порога зачёта, уровень растёт с заданием
  STATE.sessCats = Array(CARDS_PER_SESSION).fill(CATS[id]);
  STATE.sessIdx = 0; STATE.scOk = 0; STATE.scTot = 0; STATE.played = [];
  STATE.frozen = null; STATE.baseOk = 0; STATE.baseTot = 0;
  startSess();
}

/* ─── Random set: RANDOM_SET_SIZE заданий из разных разделов ───
   Перед стартом пользователь выбирает уровень; все задания стартуют
   на нём. Уровень можно менять на карточке и решать задание несколько
   раз, но звезда засчитывается только за верное решение на уровне не
   ниже выбранного (STATE.reqLevel). Категории не повторяются. */
const RANDOM_SET_SIZE = 5;

function shuffle(a) {
  const arr = [...a];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = r(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/* Шаг 1: экран выбора уровня в том же модальном окне */
function startRandom() {
  stopTimer();
  STATE.reqLevel = null;
  STATE.answered = false;
  document.getElementById('m-title').textContent = 'Случайный набор';
  const b = document.getElementById('m-badge');
  b.textContent = 'выбор уровня';
  b.style.background = 'var(--surface2)';
  b.style.color = 'var(--text2)';
  document.getElementById('sess-lbl').textContent = '';
  document.getElementById('task-lvl').innerHTML = '';
  document.getElementById('fb').style.display = 'none';
  document.getElementById('nxt-btn').style.display = 'none';
  document.getElementById('sc-ok').textContent = '0';
  document.getElementById('sc-tot').textContent = '0';
  document.getElementById('task-area').innerHTML = `
    <div class="task-q">Выберите уровень<br>
      <span style="font-size:14px;font-weight:400;color:var(--text2)">
        Все ${RANDOM_SET_SIZE} заданий будут из разных категорий на этом уровне.
        Уровень можно менять внутри карточки и решать задание несколько раз —
        звезда засчитывается за верное решение на выбранном уровне или выше.
      </span>
    </div>
    <div class="opts">
      ${LEVELS.map(l => `
        <button type="button" class="opt" onclick="startRandomAt(${l.id})">
          <span class="lvl-dot lvl-${l.id}" aria-hidden="true"></span> ${l.label}
        </button>`).join('')}
    </div>`;
  document.getElementById('overlay').classList.add('open');
}

/* Шаг 2: запуск набора на выбранном уровне */
function startRandomAt(level) {
  STATE.reqLevel = level;                       // порог зачёта звезды
  // по одной случайной валидной категории из каждого раздела
  const picks = SECTIONS
    .map(sec => sec.cats.filter(id => id && CATS[id]))
    .filter(ids => ids.length)
    .map(ids => CATS[pick(ids)]);
  // берём ровно RANDOM_SET_SIZE разных разделов
  STATE.sessCats = shuffle(picks).slice(0, RANDOM_SET_SIZE);
  STATE.sessIdx = 0; STATE.scOk = 0; STATE.scTot = 0; STATE.played = [];
  STATE.frozen = null; STATE.baseOk = 0; STATE.baseTot = 0;
  startSess();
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
/* Случайный набор: все задания стартуют на выбранном уровне (STATE.reqLevel).
   Обычная сессия: уровень растёт с номером задания (1-е — Лёгкий, … 4-е и 5-е — Экстрем).
   На любой карточке уровень можно сменить; в случайном наборе звезда засчитывается
   только за верное решение на уровне не ниже выбранного. */
function defaultLevel() {
  if (STATE.reqLevel) return STATE.reqLevel;
  return clamp(STATE.sessIdx + 1, 1, LEVELS.length);
}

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
   • если за это задание уже получена зачётная звезда — повторы счёт не меняют (freeze);
   • если задание было провалено или решено ниже порога — попытка отменяется, звезду ещё можно заработать.
   force=true — перегенерировать даже на том же уровне (кнопка «начать заново» у Шульте). */
function setTaskLevel(id, force) {
  if (STATE.level === id && !force) return;
  if (STATE.answered) {
    const qualifies = !STATE.reqLevel || STATE.level >= STATE.reqLevel;
    if (STATE.scOk > STATE.baseOk && (qualifies || STATE.frozen)) {
      STATE.frozen = { ok: STATE.scOk, tot: STATE.scTot };
    } else if (!STATE.frozen) {
      STATE.scOk = STATE.baseOk; STATE.scTot = STATE.baseTot;
    }
  }
  STATE.level = id;
  stopTimer();
  loadTask(true);
  updScore();
}

function loadTask(keepScore) {
  if (!keepScore) {
    STATE.level = defaultLevel();
    STATE.frozen = null;
    STATE.baseOk = STATE.scOk; STATE.baseTot = STATE.scTot;
  }
  STATE.answered = false;
  STATE.scratch = {};
  STATE.curTask = STATE.curCat.gen();
  document.getElementById('sess-lbl').textContent =
    STATE.sessCats.length > 1
      ? `Задание ${STATE.sessIdx + 1} из ${STATE.sessCats.length}: ${STATE.curCat.name}` +
        (STATE.reqLevel ? ` · зачёт: ${LEVELS[STATE.reqLevel - 1].label} и выше` : '')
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
  // Порог зачёта случайного набора: верное решение ниже выбранного уровня звезду не даёт.
  // Уже замороженная (зачётная) звезда не трогается.
  if (STATE.reqLevel && !STATE.frozen && STATE.scOk > STATE.baseOk && STATE.level < STATE.reqLevel) {
    STATE.scOk = STATE.baseOk;
  }
  STATE.played.push(STATE.level);
  updScore();                 // применяет freeze, если он был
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
   доле верных ответов (при 5 заданиях это ровно 1 звезда
   за каждое засчитанное задание). */
function showSummary() {
  stopTimer();
  const pct = STATE.scTot ? Math.round(STATE.scOk / STATE.scTot * 100) : 0;
  const starsFilled = STATE.scTot ? Math.round(STATE.scOk / STATE.scTot * 5) : 0;
  const stars = '★'.repeat(starsFilled) + '☆'.repeat(5 - starsFilled);
  const dots = STATE.played.map(id => `<span class="lvl-dot lvl-${id}" aria-hidden="true" title="${LEVELS[id - 1].label}"></span>`).join(' ');
  document.getElementById('task-area').innerHTML = `
    <div class="summary">
      <div class="summary-stars">${stars}</div>
      <div class="summary-score">${STATE.scOk} из ${STATE.scTot}</div>
      <div class="summary-sub">${pct}% верных ответов</div>
      ${STATE.reqLevel ? `<div style="font-size:14px;color:var(--text3);margin-top:6px">Уровень набора: ${LEVELS[STATE.reqLevel - 1].label} и выше</div>` : ''}
      <div style="font-size:14px;color:var(--text3);margin-top:6px">Уровни заданий: ${dots}</div>
      <button class="next-btn" style="margin-top:1.5rem" onclick="closeModal()">Завершить</button>
    </div>`;
  document.getElementById('fb').style.display = 'none';
  document.getElementById('nxt-btn').style.display = 'none';
}

/* ─── Modal close ─── */
function closeModal() {
  stopTimer();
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

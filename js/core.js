/* ═══════════════════════════════════════
   CORE — utils, state, engine
═══════════════════════════════════════ */

/* ─── Utils ─── */
const r = (n) => Math.floor(Math.random() * n);
const shu = (a) => [...a].sort(() => Math.random() - 0.5);
const pick = (a) => a[r(a.length)];
const esc = (s) => String(s).replace(/'/g, "&#39;");
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

/* ─── Difficulty levels ─── */
const LEVELS = [
  { id: 1, label: 'Лёгкий',    emoji: '🟢', timerMul: 1.5,  gridSz: [3,3], seqLen: [4,5], numRange: [5,20],  wordsN: [4,5] },
  { id: 2, label: 'Средний',   emoji: '🟡', timerMul: 1.0,  gridSz: [4,4], seqLen: [5,6], numRange: [10,50], wordsN: [5,6] },
  { id: 3, label: 'Сложный',   emoji: '🟠', timerMul: 0.7,  gridSz: [4,5], seqLen: [6,7], numRange: [15,99], wordsN: [6,7] },
  { id: 4, label: 'Экстрем',   emoji: '🔴', timerMul: 0.45, gridSz: [5,5], seqLen: [7,8], numRange: [20,150],wordsN: [7,8] },
];

/* ─── Global state ─── */
const STATE = {
  level: 2,           // 1–4
  reqLevel: null,     // уровень, выбранный перед случайным набором; null = без порога зачёта
  sessCats: [],
  sessIdx: 0,
  curCat: null,
  curTask: null,
  scOk: 0,
  scTot: 0,
  answered: false,
  frozen: null,       // {ok,tot}: балл за задание уже получен, повторы после смены уровня его не меняют
  baseOk: 0,          // счёт на момент начала текущего задания
  baseTot: 0,
  played: [],         // уровни заданий сессии (для итогового экрана)
  tim: null,
  timLeft: 30,
  timTotal: 30,
  // scratch for complex tasks
  scratch: {},
};

function getLvl() { return LEVELS[STATE.level - 1]; }

/* ─── Timer ─── */
function startTimer(baseSec) {
  const sec = Math.round(baseSec * getLvl().timerMul);
  STATE.timLeft = sec;
  STATE.timTotal = sec;
  updateBar(sec, sec);
  clearInterval(STATE.tim);
  STATE.tim = setInterval(() => {
    STATE.timLeft -= 0.1;
    if (STATE.timLeft <= 0) {
      STATE.timLeft = 0;
      clearInterval(STATE.tim);
      if (!STATE.answered) {
        STATE.answered = true;
        STATE.scTot++;
        showFb(false, STATE.curTask.ans || '?');
        updScore();
        document.querySelectorAll('.opt').forEach(b => {
          b.disabled = true;
          if (STATE.curTask.ans && b.textContent.trim() === STATE.curTask.ans)
            b.classList.add('ok');
        });
        document.getElementById('nxt-btn').style.display = 'block';
      }
    }
    updateBar(STATE.timLeft, STATE.timTotal);
  }, 100);
}
function stopTimer() { clearInterval(STATE.tim); updateBar(1, 1); }
function updateBar(left, total) {
  const p = clamp(left / total * 100, 0, 100);
  const bar = document.getElementById('tbar');
  if (!bar) return;
  bar.style.width = p + '%';
  bar.dataset.state = p > 50 ? 'ok' : p > 25 ? 'mid' : 'low';   // цвета — в css/style.css (.tbar)
}

/* ─── Score ─── */
function updScore() {
  if (STATE.frozen) { STATE.scOk = STATE.frozen.ok; STATE.scTot = STATE.frozen.tot; }
  document.getElementById('sc-ok').textContent = STATE.scOk;
  document.getElementById('sc-tot').textContent = STATE.scTot;
}

/* ─── Feedback ─── */
function showFb(ok, ans) {
  const fb = document.getElementById('fb');
  fb.style.display = 'block';
  fb.className = 'feedback ' + (ok ? 'ok' : 'no');
  fb.textContent = ok ? '✓ Верно!' : '✗ Правильный ответ: ' + ans;
  // Верно, но уровень ниже выбранного для случайного набора — звезда не засчитается
  if (ok && STATE.reqLevel && STATE.level < STATE.reqLevel) {
    fb.textContent += ' Уровень ниже выбранного — звезда не засчитана.';
  }
  // Необязательное пояснение: если задача вернула explain, показываем его под вердиктом
  const ex = STATE.curTask && STATE.curTask.explain;
  if (ex) {
    const d = document.createElement('div');
    d.textContent = ex;   // textContent, а не innerHTML — текст выводится как есть
    d.style.cssText = 'margin-top:6px;font-size:14px;opacity:.85';
    fb.appendChild(d);
  }
}

/* ─── Standard answer check ─── */
function checkAns(btn, val, ans, useOpts) {
  if (STATE.answered) return;
  STATE.answered = true;
  stopTimer();
  STATE.scTot++;
  const ok = val === ans;
  if (ok) STATE.scOk++;
  if (useOpts) {
    document.querySelectorAll('.opt').forEach(b => {
      b.disabled = true;
      if (b.textContent.trim() === ans) b.classList.add('ok');
    });
  }
  btn.classList.add(ok ? 'ok' : 'no');
  showFb(ok, ans);
  updScore();
  document.getElementById('nxt-btn').style.display = 'block';
}

/* ─── Render standard task ─── */
function renderStd() {
  const t = STATE.curTask;
  document.getElementById('task-area').innerHTML = `
    <div class="task-q">${t.q}</div>
    <div class="task-vis">${t.vis}</div>
    <div class="opts">${t.opts.map(o =>
      `<button class="opt" onclick="checkAns(this,'${esc(o)}','${esc(t.ans)}',true)">${o}</button>`
    ).join('')}</div>`;
}

/* ═══════════════════════════════════════════════════════════
   JOURNAL — дневник прохождений (хранится в браузере, localStorage)
   Запись сессии: { id, ts, mode, level, complete, ok, tot,
                    tasks: [{ id, name, level, ok }] }
   Можно отправить преподавателю: файл (общий лист/почта), копирование текста.
═══════════════════════════════════════════════════════════ */
const JR_KEY      = 'attn_journal_v1';
const JR_NAME_KEY = 'attn_journal_student_v1';
const JR_MAIL_KEY = 'attn_journal_teacher_v1';
const JR_MAX      = 500;   // сколько последних сессий хранить

let jrMem = [];            // запасной вариант, если localStorage недоступен

function jrLoad() {
  try {
    const v = JSON.parse(localStorage.getItem(JR_KEY));
    if (Array.isArray(v)) return v;
  } catch (e) {}
  return jrMem;
}
function jrSave(list) {
  jrMem = list;
  try { localStorage.setItem(JR_KEY, JSON.stringify(list)); } catch (e) {}
}
function jrGet(key) { try { return localStorage.getItem(key) || ''; } catch (e) { return ''; } }
function jrSet(key, v) { try { localStorage.setItem(key, v); } catch (e) {} }

const jrEsc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const jrDate = (ts) => new Date(ts).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const jrMode = (m) => m === 'random' ? 'Случайный набор' : 'Категория';

/* ─── Запись сессии (вызывается из engine.js) ─── */
function saveSessionToJournal(complete) {
  if (STATE.sessSaved || !STATE.results || !STATE.results.length) return;
  STATE.sessSaved = true;
  const tasks = STATE.results.map(t => ({ id: t.id, name: t.name, level: t.level, ok: !!t.ok }));
  const ok = tasks.filter(t => t.ok).length;
  const list = jrLoad().slice();
  list.push({
    id: STATE.sessStart || Date.now(),
    ts: new Date().toISOString(),
    mode: STATE.sessMode,
    level: STATE.sessLevel,
    complete: !!complete,
    ok, tot: tasks.length, tasks
  });
  jrSave(list.slice(-JR_MAX));
}

/* ─── Текстовый отчёт и CSV ─── */
function jrReportText(list) {
  const name = jrGet(JR_NAME_KEY).trim();
  const ok = list.reduce((a, s) => a + s.ok, 0), tot = list.reduce((a, s) => a + s.tot, 0);
  const lines = ['Дневник тренажёра внимания'];
  if (name) lines.push('Ученик: ' + name);
  lines.push(`Сессий: ${list.length}, верно заданий: ${ok} из ${tot}`, '');
  list.slice().reverse().forEach(s => {
    const lvl = LEVELS[s.level - 1] ? LEVELS[s.level - 1].label : s.level;
    lines.push(`${jrDate(s.ts)} — ${jrMode(s.mode)}, уровень «${lvl}» — ${s.ok}/${s.tot}${s.complete ? '' : ' (не завершена)'}`);
    s.tasks.forEach((t, i) => {
      const tl = LEVELS[t.level - 1] ? LEVELS[t.level - 1].label : t.level;
      lines.push(`  ${i + 1}. ${t.name} (${tl}) ${t.ok ? '✓ верно' : '✗ не верно'}`);
    });
    lines.push('');
  });
  return lines.join('\n');
}

function jrReportCsv(list) {
  const q = (v) => '"' + String(v).replace(/"/g, '""') + '"';
  const head = ['Ученик', 'Дата', 'Режим', 'Уровень сессии', 'Завершена', '№', 'Задание', 'Уровень задания', 'Результат'];
  const name = jrGet(JR_NAME_KEY).trim();
  const rows = [];
  list.forEach(s => s.tasks.forEach((t, i) => rows.push([
    name, jrDate(s.ts), jrMode(s.mode), LEVELS[s.level - 1] ? LEVELS[s.level - 1].label : s.level,
    s.complete ? 'да' : 'нет', i + 1, t.name, LEVELS[t.level - 1] ? LEVELS[t.level - 1].label : t.level,
    t.ok ? 'верно' : 'не верно'
  ])));
  // BOM + «;» — чтобы Excel в русской локали открыл без «кракозябр»
  return '\ufeff' + [head, ...rows].map(r => r.map(q).join(';')).join('\r\n');
}

/* ─── Окно дневника ─── */
function openJournal() {
  document.getElementById('jr-name').value = jrGet(JR_NAME_KEY);
  document.getElementById('jr-mail').value = jrGet(JR_MAIL_KEY);
  jrRender();
  document.getElementById('jr-overlay').classList.add('open');
}
function closeJournal() { document.getElementById('jr-overlay').classList.remove('open'); }
function jrOverlayClick(e) { if (e.target === document.getElementById('jr-overlay')) closeJournal(); }
function jrFieldChange() {
  jrSet(JR_NAME_KEY, document.getElementById('jr-name').value);
  jrSet(JR_MAIL_KEY, document.getElementById('jr-mail').value);
}

function jrRender() {
  const list = jrLoad();
  const box = document.getElementById('jr-list');
  const stat = document.getElementById('jr-stat');
  const btns = document.querySelectorAll('.jr-need-data');
  btns.forEach(b => b.disabled = !list.length);
  if (!list.length) {
    stat.textContent = '';
    box.innerHTML = '<p class="jr-empty">Пока пусто. Пройдите сессию — результат появится здесь.</p>';
    return;
  }
  const ok = list.reduce((a, s) => a + s.ok, 0), tot = list.reduce((a, s) => a + s.tot, 0);
  stat.textContent = `Сессий: ${list.length} · верно: ${ok} из ${tot} (${tot ? Math.round(ok / tot * 100) : 0}%)`;

  // группировка по дням (новые сверху)
  const byDay = {};
  list.slice().reverse().forEach(s => {
    const day = new Date(s.ts).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
    (byDay[day] = byDay[day] || []).push(s);
  });
  box.innerHTML = Object.keys(byDay).map(day => `
    <div class="jr-day">${jrEsc(day)}</div>
    ${byDay[day].map(s => {
      const lvl = LEVELS[s.level - 1];
      const time = new Date(s.ts).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
      return `<details class="jr-sess">
        <summary>
          <span class="jr-time">${time}</span>
          <span class="lvl-dot lvl-${s.level}" aria-hidden="true"></span>
          <span class="jr-mode">${jrMode(s.mode)}${s.complete ? '' : ' · не завершена'}</span>
          <span class="jr-score">${s.ok}/${s.tot}</span>
        </summary>
        <ul class="jr-tasks">${s.tasks.map(t => `
          <li class="${t.ok ? 'ok' : 'no'}"><span>${t.ok ? '✓' : '✗'}</span> ${jrEsc(t.name)}
            <i class="lvl-dot lvl-${t.level}" title="${LEVELS[t.level - 1] ? LEVELS[t.level - 1].label : ''}"></i></li>`).join('')}
        </ul></details>`;
    }).join('')}`).join('');
}

function jrClear() {
  if (!confirm('Удалить все записи дневника в этом браузере? Это нельзя отменить.')) return;
  jrSave([]); jrRender();
}

function jrMsg(t) {
  const el = document.getElementById('jr-msg');
  el.textContent = t;
  clearTimeout(jrMsg._t); jrMsg._t = setTimeout(() => { el.textContent = ''; }, 6000);
}

function jrFileName(ext) {
  const name = jrGet(JR_NAME_KEY).trim().replace(/[^\p{L}\p{N}_-]+/gu, '_');
  return `dnevnik${name ? '_' + name : ''}_${new Date().toISOString().slice(0, 10)}.${ext}`;
}
function jrDownload(blob, fname) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = fname;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

function jrDownloadCsv() {
  jrDownload(new Blob([jrReportCsv(jrLoad())], { type: 'text/csv;charset=utf-8' }), jrFileName('csv'));
  jrMsg('Файл сохранён (CSV открывается в Excel и Google Таблицах).');
}
function jrDownloadTxt() {
  jrDownload(new Blob([jrReportText(jrLoad())], { type: 'text/plain;charset=utf-8' }), jrFileName('txt'));
  jrMsg('Текстовый файл сохранён.');
}
function jrCopy() {
  const text = jrReportText(jrLoad());
  const done = () => jrMsg('Текст дневника скопирован — вставьте его в письмо или мессенджер.');
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => jrMsg('Не удалось скопировать.'));
  else { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); done(); } catch (e) { jrMsg('Не удалось скопировать.'); } t.remove(); }
}

/* Отправить преподавателю:
   • на телефоне — системное меню «Поделиться» с файлом (почта, Telegram, WhatsApp…);
   • на компьютере — сохраняется файл и открывается письмо; файл нужно прикрепить вручную
     (браузер не умеет сам прикреплять файлы к письму). */
async function jrSend() {
  jrFieldChange();
  const list = jrLoad(); if (!list.length) return;
  const name = jrGet(JR_NAME_KEY).trim();
  const ok = list.reduce((a, s) => a + s.ok, 0), tot = list.reduce((a, s) => a + s.tot, 0);
  const subject = 'Дневник тренажёра внимания' + (name ? ' — ' + name : '');
  const file = new File([jrReportText(list)], jrFileName('txt'), { type: 'text/plain' });

  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: subject, text: subject }); return; }
    catch (e) { if (e && e.name === 'AbortError') return; }
  }
  jrDownload(file, file.name);
  const body = `Здравствуйте! Мой дневник тренажёра внимания${name ? ' (' + name + ')' : ''}: сессий ${list.length}, верно ${ok} из ${tot}. Файл во вложении.`;
  const to = jrGet(JR_MAIL_KEY).trim();
  window.location.href = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  jrMsg('Файл сохранён в «Загрузки» — прикрепите его к открывшемуся письму.');
}

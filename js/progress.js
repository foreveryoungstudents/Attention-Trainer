/* progress.js — календарь занятий. Записи лежат в памяти браузера и в текстовом файле
   на устройстве, никуда не отправляются. Строка: дата | время | задание | уровень | верно/всего */
(() => {
  const KEY = 'progress_log';
  let memory = [], session = [];
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || memory; } catch (e) { return memory; } };
  const store = a => { memory = a; try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} };
  const merge = lines => store([...new Set([...load(), ...lines])].sort());
  const LINE = /^(\d{4}-\d\d-\d\d) \| \d\d:\d\d:\d\d \| [^|<>]+ \| [^|<>]+ \| (\d+)\/(\d+)$/;
  const two = n => String(n).padStart(2, '0');
  const day = d => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
  const NOTE = 'Хранится только на вашем устройстве в текстовом файле и никому не передаётся.';

  function download() {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\ufeffКалендарь занятий\n' + load().join('\n') + '\n'], { type: 'text/plain;charset=utf-8' }));
    a.download = 'kalendar-zanyatiy.txt';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  /* ── запись заданий сессии ── */
  const next0 = window.nextTask, start0 = window.startSess, sum0 = window.showSummary;
  window.startSess = function () { session = []; start0.apply(this, arguments); };
  window.nextTask = function () {
    const tot = (STATE.frozen ? STATE.frozen.tot : STATE.scTot) - STATE.baseTot;
    const ok = (STATE.frozen ? STATE.frozen.ok : STATE.scOk) - STATE.baseOk;
    if (tot > 0) {
      const d = new Date(), lvl = STATE.frozen ? STATE.frozen.level : STATE.level;
      session.push(`${day(d)} | ${two(d.getHours())}:${two(d.getMinutes())}:${two(d.getSeconds())} | ${STATE.curCat.name} | ${LEVELS[lvl - 1].label} | ${ok}/${tot}`);
    }
    next0.apply(this, arguments);
  };
  window.showSummary = function () {
    sum0.apply(this, arguments);
    const box = document.querySelector('#task-area .summary');
    if (!box || !session.length) return;
    box.insertAdjacentHTML('beforeend', `<div class="pg-save"><button type="button" class="btn-sm btn-main">Сохранить прогресс в ваш календарь занятий</button><p class="pg-note">${NOTE}</p></div>`);
    const btn = box.querySelector('.pg-save button');
    btn.onclick = () => { merge(session); download(); btn.textContent = '✓ Сохранено в календарь'; btn.disabled = true; };
  };

  /* ── календарь ── */
  let month, chosen, dlg;
  function draw() {
    const rows = load().map(l => ({ l, m: l.match(LINE) })).filter(r => r.m);
    const days = new Set(rows.map(r => r.m[1]));
    const y = month.getFullYear(), m = month.getMonth();
    let cells = '<span></span>'.repeat((new Date(y, m, 1).getDay() + 6) % 7);
    for (let i = 1; i <= new Date(y, m + 1, 0).getDate(); i++) {
      const d = day(new Date(y, m, i));
      cells += `<button type="button" data-d="${d}" class="${days.has(d) ? 'has' : ''} ${d === chosen ? 'sel' : ''}">${i}</button>`;
    }
    const list = rows.filter(r => r.m[1] === chosen);
    const sum = i => list.reduce((s, r) => s + Number(r.m[i]), 0);
    dlg.innerHTML = `
      <div class="pg-head"><button type="button" data-a="prev" aria-label="Предыдущий месяц">‹</button>
        <b>${month.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' })}</b>
        <button type="button" data-a="next" aria-label="Следующий месяц">›</button></div>
      <div class="pg-grid">${['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map(n => `<small>${n}</small>`).join('')}${cells}</div>
      <p><b>${chosen.split('-').reverse().join('.')}</b>: ${list.length ? `верно ${sum(2)} из ${sum(3)}` : 'занятий нет'}</p>
      <ul>${list.map(r => { const p = r.l.split(' | '); return `<li>${p[1].slice(0, 5)} · ${p[2]} · ${p[3]} · ${p[4]}</li>`; }).join('')}</ul>
      <div class="pg-foot"><button type="button" data-a="save">Сохранить в файл</button>
        <label>Загрузить из файла<input type="file" accept=".txt,text/plain" hidden></label>
        <button type="button" data-a="close">Закрыть</button></div>
      <p class="pg-note">${NOTE}</p>`;
    dlg.querySelector('input').onchange = async e => {
      const text = await e.target.files[0].text();
      merge(text.split(/\r?\n/).filter(l => LINE.test(l))); draw();
    };
  }
  function open() {
    if (!dlg) {
      dlg = document.createElement('dialog'); dlg.className = 'pg'; document.body.appendChild(dlg);
      dlg.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.a === 'close') return dlg.close();
        if (b.dataset.a === 'save') return download();
        if (b.dataset.a) month = new Date(month.getFullYear(), month.getMonth() + (b.dataset.a === 'next' ? 1 : -1), 1);
        else chosen = b.dataset.d;
        draw();
      });
    }
    month = new Date(); chosen = day(month); draw(); dlg.showModal();
  }
  const bar = document.querySelector('.header-actions');
  if (bar) {
    bar.insertAdjacentHTML('afterbegin', '<button class="theme-btn" type="button" id="pg-open">Календарь</button>');
    document.getElementById('pg-open').onclick = open;
  }
})();

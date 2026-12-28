/* ── ЦИТАТЫ ПО НОМЕРАМ (Сент-Экзюпери) ──
   Две таблицы: буквы и номера. Буква, стоящая на месте номера 1, — первая, номера 2 — вторая и т. д.
   Уровень задаёт длину фразы и подсказки: 4 — пустые клетки заняты лишними буквами, деление на слова скрыто. */
const QG_QUOTES = [
  {"full": "Ты живешь в своих поступках, а не в теле. Ты — это твои действия,", "parts": ["Ты живешь в своих поступках, а не в теле.", "Ты — это твои действия,"]},
  {"full": "Есть такое твердое правило. Встал поутру, умылся, приведи в порядок себя и свою планету.", "parts": ["Есть такое твердое правило.", "Встал поутру, умылся, приведи в порядок себя и свою планету."]},
  {"full": "Мой цветок напоил благоуханием всю мою планету,", "parts": ["Мой цветок напоил благоуханием всю мою планету,"]},
  {"full": "Никогда не надо слушать, что говорят цветы.", "parts": ["Никогда не надо слушать, что говорят цветы."]},
  {"full": "Все взрослые сначала были детьми, только мало кто из них об этом помнит.", "parts": ["Все взрослые сначала были детьми,", "только мало кто из них об этом помнит."]},
  {"full": "У людей уже не хватает времени что-либо узнавать. Они покупают вещи готовыми в магазинах.", "parts": ["У людей уже не хватает времени что-либо узнавать.", "Они покупают вещи готовыми в магазинах."]},
  {"full": "Самого главного глазами не увидишь. Зорко одно лишь сердце.", "parts": ["Самого главного глазами не увидишь.", "Зорко одно лишь сердце."]},
  {"full": "Но ведь нет таких магазинов, где торговали бы друзьями, и потому люди больше не имеют друзей.", "parts": ["Но ведь нет таких магазинов, где торговали бы друзьями,", "и потому люди больше не имеют друзей."]},
  {"full": "Слова только мешают понимать друг друга. Ты навсегда в ответе за того, кого приручил.", "parts": ["Слова только мешают понимать друг друга.", "Ты навсегда в ответе за того, кого приручил."]},
  {"full": "Себя судить куда труднее, чем других. Все дороги ведут к людям.", "parts": ["Себя судить куда труднее, чем других.", "Все дороги ведут к людям."]},
  {"full": "Если ты сумеешь правильно судить себя, значит, ты поистине мудр.", "parts": ["Если ты сумеешь правильно судить себя,", "значит, ты поистине мудр."]},
  {"full": "Хотел бы я знать, зачем звезды светятся. Наверно, затем, чтобы рано или поздно каждый мог вновь отыскать свою.", "parts": ["Хотел бы я знать, зачем звезды светятся.", "Наверно, затем, чтобы рано или поздно каждый мог вновь отыскать свою."]},
  {"full": "Должна же я стерпеть двух-трех гусениц, если хочу познакомиться с бабочками.", "parts": ["Должна же я стерпеть двух-трех гусениц, если хочу познакомиться с бабочками."]},
  {"full": "У каждого человека свои звезды. Одним они указывают путь. Для других это просто огоньки.", "parts": ["У каждого человека свои звезды. Одним они указывают путь.", "Для других это просто огоньки."]},
  {"full": "Знаешь, отчего хороша пустыня? Где-то в ней скрываются родники.", "parts": ["Знаешь, отчего хороша пустыня?", "Где-то в ней скрываются родники."]},
  {"full": "Если идти все прямо да прямо, далеко не уйдешь...", "parts": ["Если идти все прямо да прямо, далеко не уйдешь..."]},
  {"full": "я боюсь стать таким, как взрослые, которым ничто не интересно, кроме цифр", "parts": ["я боюсь стать таким, как взрослые, которым", "ничто не интересно, кроме цифр"]},
  {"full": "Тщеславные люди глухи ко всему, кроме похвал. Ведь тщеславные люди воображают, что все ими восхищаются.", "parts": ["Тщеславные люди глухи ко всему, кроме похвал.", "Ведь тщеславные люди воображают, что все ими восхищаются."]},
  {"full": "Любить – это не значит смотреть друг на друга, любить – это значит смотреть в одном направлении.", "parts": ["Любить – это не значит смотреть друг на друга,", "любить – это значит смотреть в одном направлении."]},
  {"full": "Меня не возмущают те, кому больше по вкусу кабацкая музыка. Другой они и не знают.", "parts": ["Меня не возмущают те, кому больше по вкусу кабацкая музыка."]},
  {"full": "Меня возмущает содержатель кабака. Не выношу, когда уродуют людей.", "parts": ["Меня возмущает содержатель кабака. Не выношу, когда уродуют людей."]},
];

const QG_LEVELS = [ [1,22], [23,30], [31,40], [41,64] ];   // длина фразы в буквах
const qgUsed = [];
const qgLetters = s => s.toUpperCase().replace(/[^А-ЯЁ]/g, '');

CATS.quote_grid = {
  name: 'Цитаты по номерам', desc: 'Собери фразу Экзюпери, читая буквы по порядку чисел',
  icon: '❝', bg: '#eaf3de', fg: '#27500a',
  gen() {
    const lv = getLvl().id, [min, max] = QG_LEVELS[lv - 1];
    const all = QG_QUOTES.flatMap(q => q.parts.map(p => ({ p, full: q.full })))
      .filter(x => { const n = qgLetters(x.p).length; return n >= min && n <= max; });
    let pool = all.filter(x => !qgUsed.includes(x.p));
    if (!pool.length) pool = all;
    const { p, full } = pick(pool);
    qgUsed.push(p); if (qgUsed.length > 15) qgUsed.shift();

    const text = qgLetters(p);
    const cols = text.length <= 25 ? 5 : text.length <= 36 ? 6 : 7;
    const size = cols * Math.max(cols, Math.ceil(text.length / cols));
    const nums = shuffle([...Array(size)].map((_, i) => i + 1));
    const abc = [...'АВЕИКЛМНОПРСТУ'];
    const cells = nums.map(n => ({ n, ch: text[n - 1] || (lv === 4 ? pick(abc) : '') }));
    return {
      type: 'quote_grid', cols, cells, text, ans: p, picked: [],
      words: lv === 4 ? [text.length] : p.split(' ').map(w => qgLetters(w).length).filter(Boolean),
      explain: `${full !== p ? 'Целиком: ' + full + ' ' : ''}— Антуан де Сент-Экзюпери`,
    };
  }
};

function renderQuoteGrid() {
  const t = STATE.curTask, done = STATE.answered;
  const grid = (label, html) => `<div class="qg-box"><div class="qg-label">${label}</div>
    <div class="qg-grid" style="--qg-cols:${t.cols}">${html}</div></div>`;
  const letters = t.cells.map((c, i) => `<button type="button" class="qg-cell${t.picked.includes(i) ? ' on' : ''}" data-i="${i}"${done || !c.ch ? ' disabled' : ''}>${c.ch}</button>`).join('');
  const nums = t.cells.map(c => `<span class="qg-cell qg-num">${c.n}</span>`).join('');
  let k = 0;
  const line = t.words.map(len => `<span class="qg-word">${[...Array(len)].map(() => {
    const p = t.picked[k], ch = p === undefined ? '' : t.cells[p].ch;
    const cls = done ? (ch === t.text[k] ? ' ok' : ' no') : (k === t.picked.length ? ' act' : '');
    k++;
    return `<span class="qg-slot${cls}">${ch}</span>`;
  }).join('')}</span>`).join('');

  document.getElementById('task-area').innerHTML = `
    <div class="task-q">Найди число 1 и нажми букву на том же месте, затем 2, 3 и так далее</div>
    <div class="qg-tables">${grid('Буквы', letters)}${grid('Порядок', nums)}</div>
    <div class="qg-line">${line}</div>
    ${done ? '' : `<div class="qg-actions">
      <button type="button" class="btn-sm" id="qg-back"${t.picked.length ? '' : ' disabled'}>⌫ Стереть</button>
      <button type="button" class="next-btn" id="qg-check"${t.picked.length === t.text.length ? '' : ' disabled'}>Проверить</button>
    </div>`}`;
  if (done) return;

  document.querySelectorAll('button.qg-cell').forEach(b => b.onclick = () => {
    const i = +b.dataset.i;
    if (t.picked.includes(i) || t.picked.length >= t.text.length) return;
    t.picked.push(i); renderQuoteGrid();
  });
  document.getElementById('qg-back').onclick = () => { t.picked.pop(); renderQuoteGrid(); };
  document.getElementById('qg-check').onclick = () => {
    const ok = t.picked.map(i => t.cells[i].ch).join('') === t.text;
    STATE.answered = true; STATE.scTot++; if (ok) STATE.scOk++;
    renderQuoteGrid(); showFb(ok, t.ans); updScore();
    document.getElementById('nxt-btn').style.display = 'block';
  };
}

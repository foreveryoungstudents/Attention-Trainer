/* ═══════════════════════════════════════════════════════════
   ARCHAEOLOGIST — «Археолог»
   В поле случайных букв («песок раскопа») спрятана фраза: нужно найти каждое её слово
   и нажать на любую его букву. Слова лежат по одному в строке, не перекрываясь.
   Когда все слова найдены — пауза 20 с (отвести взгляд вдаль), затем показывается фраза:
   её нужно сказать вслух по памяти.

   Уровень берётся из движка (getLvl().id). Фразы отсортированы по числу слов:
     1 — 8–9 слов, 2 — 9–10, 3 — 10–12, 4 — 12–14   (см. ARCH_POOLS: номера фраз в ARCH_TASKS)
   Чтобы добавить фразу — допишите объект в ARCH_TASKS и его номер в нужные уровни ARCH_POOLS.
   Формат фразы: rows — строки поля по 15 букв; words — { t: слово, r: строка, a/b: первая/последняя колонка }.

   Засчитывается, когда найдены все слова. «Показать слова» открывает остальные (не засчитывается).
   Размер букв меняется ползунком и запоминается (localStorage, ключ arch-fs).
═══════════════════════════════════════════════════════════ */

const ARCH_W = 15;                         // букв в строке

const ARCH_TASKS = [{"phrase": "Быть пессимистом потрясающе — всегда прав, либо приятно удивлен!", "note": "", "rows": ["юеньичьбытьрвзп", "хзрбмябююхчлшьи", "впйпессимистомц", "шшкцгдёгзщэбнйл", "юшбрзхююхуогжвй", "потрясающечшрдс", "ффшйявсегдаыпюц", "взцнлнправкяэцу", "гжуылибоцгьцэео", "бчддюофйвмяюэол", "тпприятноэюэщъп", "члзкзхэудивленн"], "words": [{"t": "быть", "r": 0, "a": 7, "b": 10}, {"t": "пессимистом", "r": 2, "a": 3, "b": 13}, {"t": "потрясающе", "r": 5, "a": 0, "b": 9}, {"t": "всегда", "r": 6, "a": 5, "b": 10}, {"t": "прав", "r": 7, "a": 6, "b": 9}, {"t": "либо", "r": 8, "a": 4, "b": 7}, {"t": "приятно", "r": 10, "a": 2, "b": 8}, {"t": "удивлен", "r": 11, "a": 7, "b": 13}]}, {"phrase": "Мужчина был в прекрасной форме — правда, она уже не застегивалась.", "note": "", "rows": ["юйчьмужчинапхзр", "былбмрвзбююхчлш", "бхюибшбёзюогдёг", "прекраснойлзщэб", "нйформешбрзхююх", "рправдаыжьонаып", "юцвзцнлнкяэцууч", "ыцгьцэеоачддюоф", "йвмяюэолтчзчдчб", "ыцебпжужезжьдяй", "вяюиэюэщъпчлнен", "щщзастегивалась"], "words": [{"t": "мужчина", "r": 0, "a": 4, "b": 10}, {"t": "был", "r": 1, "a": 0, "b": 2}, {"t": "в", "r": 1, "a": 6, "b": 6}, {"t": "прекрасной", "r": 3, "a": 0, "b": 9}, {"t": "форме", "r": 4, "a": 2, "b": 6}, {"t": "правда", "r": 5, "a": 1, "b": 6}, {"t": "она", "r": 5, "a": 10, "b": 12}, {"t": "уже", "r": 9, "a": 6, "b": 8}, {"t": "не", "r": 10, "a": 12, "b": 13}, {"t": "застегивалась", "r": 11, "a": 2, "b": 14}]}, {"phrase": "Продавец спрашивает: «Вам пакет с ручками?» — «Нет, с ножками, чтобы рядом бежал».", "note": "Пакеты бывают с ручками, а бывают с прорезами: те менее прочные.", "rows": ["тпродавецдщрыюц", "кэбцечьрвзпхзрб", "мябспрашиваетхч", "лшьибшбёзюогдёг", "лвамщэбнпакетйл", "юшбрзхсхуогжвйь", "ручкамиояуыпюцв", "зцнлнетнкяэцууч", "ыцгьцэеоачдсдюо", "ножкамиугячтобы", "дшюэолтчзчдчбце", "бпжнзжьйрядомвя", "юиэюэбежалщъпчл", "лргнщфщщгуутдюч"], "words": [{"t": "продавец", "r": 0, "a": 1, "b": 8}, {"t": "спрашивает", "r": 2, "a": 3, "b": 12}, {"t": "вам", "r": 4, "a": 1, "b": 3}, {"t": "пакет", "r": 4, "a": 8, "b": 12}, {"t": "с", "r": 5, "a": 6, "b": 6}, {"t": "ручками", "r": 6, "a": 0, "b": 6}, {"t": "нет", "r": 7, "a": 4, "b": 6}, {"t": "с", "r": 8, "a": 11, "b": 11}, {"t": "ножками", "r": 9, "a": 0, "b": 6}, {"t": "чтобы", "r": 9, "a": 10, "b": 14}, {"t": "рядом", "r": 11, "a": 8, "b": 12}, {"t": "бежал", "r": 12, "a": 5, "b": 9}]}, {"phrase": "Обожаю читать гороскопы — это единственное место, где у меня есть деньги, путешествия, идеальные отношения.", "note": "", "rows": ["ыюобожаюцвзцнлн", "читатькяэцуучыц", "гьцэбгороскопыд", "ачддэтофйвмяюэо", "йединственноекл", "тчзместочдчбцеб", "пжнзжьдяйвяюиэю", "тэщъпчгдегнщфщщ", "гймтдючаэёфдяиа", "бщхпчщыбьтхуэшг", "менящбщёестьяыю", "тхденьгичхёылйк", "овщюшызлсьгзяжл", "зжэофёшйэятцйлч", "йьэоыщбжюмхьйщл", "иылвчсцвюйюяеап", "нжпутешествияэл", "еочжтцяюмхсчюмх", "хняидеальныепые", "ащзотношенияяищ"], "words": [{"t": "обожаю", "r": 0, "a": 2, "b": 7}, {"t": "читать", "r": 1, "a": 0, "b": 5}, {"t": "гороскопы", "r": 2, "a": 5, "b": 13}, {"t": "это", "r": 3, "a": 4, "b": 6}, {"t": "единственное", "r": 4, "a": 1, "b": 12}, {"t": "место", "r": 5, "a": 3, "b": 7}, {"t": "где", "r": 7, "a": 6, "b": 8}, {"t": "у", "r": 9, "a": 11, "b": 11}, {"t": "меня", "r": 10, "a": 0, "b": 3}, {"t": "есть", "r": 10, "a": 8, "b": 11}, {"t": "деньги", "r": 11, "a": 2, "b": 7}, {"t": "путешествия", "r": 16, "a": 2, "b": 12}, {"t": "идеальные", "r": 18, "a": 3, "b": 11}, {"t": "отношения", "r": 19, "a": 3, "b": 11}]}, {"phrase": "Кактус, десять лет простоявший у компьютера, начал раздавать вай-фай.", "note": "", "rows": ["црыюцэбцечьрвзп", "хзрзкактусхчлшь", "ююдесятьибшбёзю", "огдёгзщэблетнйл", "простоявшийюшбр", "зхюуюхсйгжвйьшр", "дсшкомпьютераып", "ювначалзцнлнкяэ", "цуучыцгьцэеоачд", "крюофйвмяюэолтч", "раздаватькзчдчб", "ыцебпжнзжьдяйвя", "юиэюэщъвай-файп"], "words": [{"t": "кактус", "r": 1, "a": 4, "b": 9}, {"t": "десять", "r": 2, "a": 2, "b": 7}, {"t": "лет", "r": 3, "a": 9, "b": 11}, {"t": "простоявший", "r": 4, "a": 0, "b": 10}, {"t": "у", "r": 5, "a": 3, "b": 3}, {"t": "компьютера", "r": 6, "a": 3, "b": 12}, {"t": "начал", "r": 7, "a": 2, "b": 6}, {"t": "раздавать", "r": 10, "a": 0, "b": 8}, {"t": "вай-фай", "r": 12, "a": 7, "b": 13}]}];

/* номера фраз ARCH_TASKS по уровням (внутри уровня фраза выбирается случайно, без повтора подряд) */
const ARCH_POOLS = { 1: [0, 4], 2: [4, 1], 3: [1, 2], 4: [2, 3] };
let _archLast = -1, _archTimer = null, _archRest = null, _archAutoFs = null;

CATS.archaeologist = {
  name: 'Археолог', desc: 'Найди в «песке» из букв слова фразы',
  icon: '🏺', bg: '#f5ecd7', fg: '#6b4a12',
  gen() {
    const lv = getLvl().id, pool = ARCH_POOLS[lv] || ARCH_POOLS[1];
    let opts = pool.filter(i => i !== _archLast); if (!opts.length) opts = pool;
    const idx = pick(opts); _archLast = idx;
    return { type: 'archaeologist', level: lv, idx, T: ARCH_TASKS[idx] };
  }
};

/* пересчёт размера букв при изменении окна (один раз на всё приложение) */
window.addEventListener('resize', () => { if (_archAutoFs && document.getElementById('arch-field')) _archAutoFs(); });

function renderArchaeologist() {
  const t = STATE.curTask, T = t.T, W = ARCH_W;
  clearTimeout(_archTimer); clearInterval(_archRest);
  const area = document.getElementById('task-area');
  area.innerHTML = `
    <div class="task-q">Найдите каждое слово и нажмите на любую его букву. Не торопитесь.</div>
    <div class="arch">
      <div class="arch-slots" id="arch-slots"></div>
      <div class="arch-tools">
        <span>Размер букв:</span>
        <button type="button" class="btn-sm" id="arch-smaller" aria-label="Меньше">А−</button>
        <input type="range" id="arch-size" min="16" max="56" step="2" aria-label="Размер букв">
        <button type="button" class="btn-sm" id="arch-bigger" aria-label="Больше">А+</button>
        <span class="arch-sp"></span>
        <span id="arch-stat"></span>
      </div>
      <div class="arch-field" id="arch-field"><div class="arch-grid" id="arch-grid"></div></div>
      <p class="arch-note" id="arch-note" aria-live="polite"></p>
      <div class="arch-actions"><button type="button" class="btn-sm" id="arch-giveup">Показать слова</button></div>
      <div class="arch-done" id="arch-done">
        <div id="arch-rest">
          <div>Отведите взгляд вдаль, например в окно. Потом скажите фразу вслух по памяти.</div>
          <div class="arch-cnt" id="arch-cnt">20</div>
          <div class="arch-row"><button type="button" class="btn-sm" id="arch-skip">Пропустить паузу</button></div>
        </div>
        <div id="arch-show" hidden><button type="button" class="btn-sm btn-main" id="arch-reveal">Показать фразу</button></div>
        <div id="arch-res" hidden><q class="arch-phrase" id="arch-phrase"></q><div class="arch-sub" id="arch-pnote"></div></div>
      </div>
    </div>`;

  const q = id => document.getElementById(id);
  const grid = q('arch-grid'), size = q('arch-size'), field = q('arch-field');
  const found = new Set(), owner = {};
  let streak = 0, manual = false;
  T.words.forEach((w, i) => { for (let k = w.a; k <= w.b; k++) owner[w.r * W + k] = i; });

  /* размер букв */
  const setFs = (v, save) => {
    v = Math.max(16, Math.min(56, v)); grid.style.setProperty('--fs', v + 'px'); size.value = v;
    if (save) { manual = true; try { localStorage.setItem('arch-fs', v); } catch (e) {} }
  };
  const autoFs = () => { if (!manual) setFs(Math.floor(Math.min(40, Math.max(18, (field.clientWidth - 16) / W / 1.45))), false); };
  _archAutoFs = autoFs;
  let saved = null; try { saved = localStorage.getItem('arch-fs'); } catch (e) {}
  if (saved) manual = true;
  setFs(saved ? +saved : 28, false);
  requestAnimationFrame(autoFs);            // окно к этому моменту уже открыто и имеет ширину
  q('arch-bigger').onclick  = () => setFs(+size.value + 4, true);
  q('arch-smaller').onclick = () => setFs(+size.value - 4, true);
  size.oninput = () => setFs(+size.value, true);

  /* поле и «ячейки» слов */
  T.rows.forEach((row, ri) => {
    const d = document.createElement('div'); d.className = 'arch-r';
    [...row].forEach((ch, ci) => {
      const c = document.createElement('div'); c.className = 'arch-c'; c.textContent = ch; c.dataset.i = ri * W + ci; d.appendChild(c);
    });
    grid.appendChild(d);
  });
  T.words.forEach((w, i) => {
    const s = document.createElement('span'); s.className = 'arch-slot'; s.id = 'arch-s' + i; s.textContent = '·'.repeat(w.t.length);
    q('arch-slots').appendChild(s);
  });
  const stat = () => { q('arch-stat').textContent = 'Слов: ' + found.size + ' из ' + T.words.length; };
  const clearHint = () => grid.querySelectorAll('.hint').forEach(e => e.classList.remove('hint'));
  const mark = (w, cls) => {
    const word = T.words[w];
    for (let k = word.a; k <= word.b; k++) grid.children[word.r].children[k].classList.add(cls);
    const s = q('arch-s' + w); s.textContent = word.t; s.classList.add('on'); if (cls === 'm') s.classList.add('m');
  };
  stat();

  /* нажатия по буквам */
  grid.addEventListener('click', e => {
    const c = e.target.closest('.arch-c'); if (!c || t.done || STATE.answered) return;
    const i = +c.dataset.i, w = owner[i];
    if (w === undefined) {
      streak++; c.classList.remove('x'); void c.offsetWidth; c.classList.add('x');
      if (streak >= 4) {
        const next = T.words.findIndex((_, k) => !found.has(k));
        if (next >= 0) {
          clearHint(); grid.children[T.words[next].r].classList.add('hint');
          q('arch-note').textContent = 'Подсказка: следующее слово лежит в выделенной строке.';
        }
      }
      return;
    }
    if (found.has(w)) return;
    found.add(w); streak = 0; clearHint(); q('arch-note').textContent = '';
    mark(w, 'f'); stat();
    if (found.size === T.words.length) finish(true);
  });

  /* пауза для глаз → показ фразы */
  const toReveal = () => { clearInterval(_archRest); q('arch-rest').hidden = true; q('arch-show').hidden = false; };
  q('arch-skip').onclick = toReveal;
  q('arch-reveal').onclick = () => {
    q('arch-phrase').textContent = T.phrase; q('arch-pnote').textContent = T.note || '';
    q('arch-show').hidden = true; q('arch-res').hidden = false;
  };

  function finish(solved) {
    t.done = true; STATE.answered = true; STATE.scTot++; if (solved) STATE.scOk++;
    clearTimeout(_archTimer); clearHint(); q('arch-giveup').hidden = true;
    q('arch-note').textContent = '';
    if (solved) {
      showFb(true); document.getElementById('fb').textContent = '✓ Все слова найдены!';
    } else {
      T.words.forEach((_, w) => { if (!found.has(w)) mark(w, 'm'); });
      showFb(false, 'недостающие слова подсвечены в поле');
    }
    updScore();
    document.getElementById('nxt-btn').style.display = 'block';
    const done = q('arch-done'); done.classList.add('show');
    if (solved) {
      let n = 20; q('arch-cnt').textContent = n;
      _archRest = setInterval(() => {
        if (!document.body.contains(done)) { clearInterval(_archRest); return; }
        n--; q('arch-cnt').textContent = n; if (n <= 0) toReveal();
      }, 1000);
    } else { q('arch-rest').hidden = true; q('arch-show').hidden = false; }
    done.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  q('arch-giveup').onclick = () => { if (!t.done && !STATE.answered) finish(false); };

  /* напоминание «отдохните», если задание длится дольше 5 минут */
  _archTimer = setTimeout(() => {
    const n = document.getElementById('arch-note');
    if (n && !t.done) n.textContent = 'Прошло 5 минут. Отведите взгляд вдаль на 20 секунд и поморгайте.';
  }, 300000);
}

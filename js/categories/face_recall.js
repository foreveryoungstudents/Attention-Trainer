/* ══════════════════════════════════════════════════════════════
   face_recall.js — задание «Лица и имена». Лица — фотопортреты img/faces/01–83.jpg.
   Уровни 1–3: 2 / 3 / 4 лица с именами. Уровень 4: по очереди 5 лиц
   и «толпа» (9 человек → новый набор: отметить 4 знакомых или 4 новых).
   FR_POOL, frApart, frPic использует и «Найди пару».
   ══════════════════════════════════════════════════════════════ */
// по порядку файлов: пол, группа похожих (вместе не показываются), заметные черты, спорные черты
const FR_DATA = [
  'm a - freckles,blond', 'm b curly freckles', 'm c - freckles', 'f d long,earrings -', 'm e blond -',
  'm f red,freckles curly', 'm g dark -', 'f h long earrings,blond,freckles', 'f i long,blond,earrings -', 'f j long,dark,earrings -',
  'm a - freckles,curly,blond', 'm b curly,dark,freckles -', 'f j long,dark,earrings freckles', 'm c - freckles,curly', 'f i long,blond,earrings,freckles -',
  'm f red,curly,freckles -', 'f j long,dark earrings,freckles', 'f h long earrings,blond,freckles', 'f k long,red,freckles,earrings -', 'm g dark,stubble curly',
  'm l scarf curly,blond', 'f m hat,grey,necklace,earrings,bus curly', 'm n beard,mustache dark,stubble', 'f o braid,shawl,long freckles,earrings', 'm p blond,mountains curly,freckles',
  'm q cap,grey,beard,mustache,smile,beer hat', 'f r long,red,curly,freckles,smile necklace,earrings', 'm s beret,mustache,grey hat,stubble,beard', 'f t long,necklace curly,freckles,earrings', 'm u curly,headphones blond,freckles',
  'm v - blond,freckles', 'f w long,freckles,scarf,bus,earrings smile', 'm x - freckles,dark', 'f o braid,flowers,long smile,freckles,earrings', 'm p blond,mountains freckles,curly,scarf',
  'm y red,curly,freckles,smile,stick -', 'f r long,red,curly,freckles smile,necklace', 'm z glasses,scarf curly,freckles,dark', 'f t long,flag freckles,smile,earrings', 'm u curly,headphones blond,freckles,dark',
  'm n1 beer,curly,smile,stubble beard,dark',
  'f n2 red,long,curly,freckles,scarf braid',
  'm n3 ushanka,scarf dark,stubble',
  'f n4 shawl,smile kerchief,long,dark',
  'm n5 blond curly,stubble,smile',
  'f n6 red,long,curly,freckles,smile -',
  'm n7 mustache,dark grey,stubble',
  'm n8 ball,smile blond,freckles',
  'f n9 braid,long,smile blond,freckles',
  'm n10 cap,grey,mustache,pipe beard,stubble',
  'f n11 glasses,blond,book long,curly',
  'm n12 umbrella,grey dark,stubble',
  'f n13 blond,scarf,smile,earrings grey,curly',
  'm n14 curly,dark,headphones,stubble beard,mustache',
  'f n15 grey,curly,glasses,necklace,cup earrings,smile',
  'm n16 cap,smile blond,freckles',
  'f n17 beanie,bubble,scarf,long blond,freckles,red',
  'f n18 kerchief shawl,grey,scarf',
  'm n19 beanie,beard mustache,stubble',
  'f n20 sunglasses,wink,smile,long,blond glasses,freckles',
  'f n21 beret,glasses,grey,scarf curly,hat',
  'f n22 braid,long,toy,smile blond,freckles',
  'm n23 curly,dark,camera,scarf,stubble beard,mustache',
  'f n24 beanie,long,blond curly',
  'm n10 cap,grey,beard,pipe mustache,stubble',
  'm n25 glasses,beard,apron,smile grey,mustache,stubble,dark',
  'm n26 curly,headphones blond,dark',
  'f n6 red,long,curly freckles,smile,earrings',
  'm n27 glasses,blond,book,freckles curly',
  'f n18 kerchief shawl,grey,scarf',
  'f n28 long,skateboard blond,braid,freckles,curly,earrings',
  'm n29 captain,grey,mustache beard,stubble,hat,cap',
  'f n30 glasses,curly long,dark,earrings,freckles',
  'm n31 smile blond,curly,stubble,freckles',
  'f n13 blond,scarf,cup curly,grey,earrings,smile',
  'f n32 headphones,long,smile curly,dark',
  'm n33 beanie,smile blond,freckles',
  'f n34 kerchief,grey shawl,scarf,long',
  'm n19 beanie,beard mustache,stubble,dark',
  'f n35 long,curly,flowers,smile blond,freckles,red',
  'm n12 grey dark,stubble',
  'm n36 glasses,grey,beard,smile mustache',
  'm n37 curly,smile,stubble blond,beard,freckles'
];
const FR_TRAITS = { glasses: 'очки', beard: 'борода', mustache: 'усы', stubble: 'щетина', freckles: 'веснушки', blond: 'светлые волосы', red: 'рыжие волосы', dark: 'тёмные волосы', grey: 'седые волосы', curly: 'кудрявые волосы', long: 'длинные волосы', braid: 'коса', hat: 'шляпа', cap: 'кепка', beret: 'берет', shawl: 'платок с цветами', scarf: 'шарф', headphones: 'наушники', necklace: 'бусы', earrings: 'серьги', smile: 'улыбка во весь рот', beer: 'бокал пива', flowers: 'цветы', flag: 'флажок', stick: 'деревянная клюшка', mountains: 'горы на фоне', bus: 'автобус на фоне', ushanka: 'шапка-ушанка', beanie: 'вязаная шапка', captain: 'капитанская фуражка', kerchief: 'платок на голове', pipe: 'курительная трубка', ball: 'футбольный мяч', umbrella: 'зонт', book: 'книги', toy: 'плюшевый заяц', camera: 'фотоаппарат', skateboard: 'скейтборд', apron: 'фартук', cup: 'чашка', bubble: 'пузырь из жвачки', sunglasses: 'тёмные очки на голове', wink: 'подмигивает' };

const frShuf = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
const FR_FN = {   // имена (по 50): часть — нечастые
  m: ['Аркадий', 'Тимур', 'Эмиль', 'Зиновий', 'Ярослав', 'Родион', 'Святослав', 'Фёдор', 'Прохор', 'Савелий',
      'Елисей', 'Мирон', 'Герман', 'Глеб', 'Макар', 'Платон', 'Ростислав', 'Всеволод', 'Захар', 'Назар',
      'Лаврентий', 'Ермолай', 'Корней', 'Любомир', 'Мстислав', 'Вадим', 'Тарас', 'Демьян', 'Эраст', 'Остап',
      'Богдан', 'Кирилл', 'Леон', 'Мирослав', 'Нестор', 'Орест', 'Порфирий', 'Руслан', 'Станислав', 'Трофим',
      'Устин', 'Фаддей', 'Харитон', 'Эдгар', 'Юлиан', 'Валентин', 'Антон', 'Борис', 'Вениамин', 'Гордей'],
  f: ['Алевтина', 'Ариадна', 'Василиса', 'Глафира', 'Дарья', 'Евдокия', 'Злата', 'Зинаида', 'Инесса', 'Капитолина',
      'Клавдия', 'Лада', 'Лидия', 'Любава', 'Мирра', 'Нонна', 'Оксана', 'Пелагея', 'Прасковья', 'Раиса',
      'Регина', 'Серафима', 'Снежана', 'Тамара', 'Таисия', 'Ульяна', 'Фаина', 'Феодора', 'Христина', 'Элеонора',
      'Эльвира', 'Юлия', 'Яна', 'Агата', 'Аделина', 'Беата', 'Варвара', 'Виола', 'Габриэла', 'Дина',
      'Жанна', 'Ия', 'Каролина', 'Ксения', 'Лилия', 'Милена', 'Ника', 'Вера', 'Надежда', 'Мария']
};
// основы отчеств: основа + «вич» / «вна»
const FR_PS = ['Александро', 'Борисо', 'Викторо', 'Геннадье', 'Георгие', 'Григорье', 'Денисо', 'Дмитрие', 'Евгенье', 'Игоре',
  'Константино', 'Леонидо', 'Максимо', 'Михайло', 'Николае', 'Олего', 'Романо', 'Сергее', 'Станиславо', 'Фёдоро',
  'Юрье', 'Аркадье', 'Валерье', 'Василье', 'Владимиро', 'Вячеславо', 'Тимофее', 'Анатолье', 'Андрее', 'Эдуардо'];
// фамилии (мужская форма; женская строится автоматически)
const FR_SN = ['Агафонов', 'Белозёров', 'Вершинин', 'Гаврилов', 'Дроздов', 'Ермаков', 'Зубов', 'Исаев', 'Копылов', 'Лаптев',
  'Мартынов', 'Нестеров', 'Овчинников', 'Панфилов', 'Рогов', 'Селезнёв', 'Тарасов', 'Устинов', 'Фомин', 'Хохлов',
  'Цветков', 'Чернов', 'Шаров', 'Щербаков', 'Юдин', 'Воронцов', 'Горбунов', 'Данилов', 'Елисеев', 'Зайцев',
  'Ильин', 'Князев', 'Литвинов', 'Маслов', 'Никитин', 'Орлов', 'Поляков', 'Румянцев', 'Сорокин', 'Трофимов',
  'Ушаков', 'Федотов', 'Харитонов', 'Шестаков', 'Горский', 'Левицкий', 'Озерский', 'Рябинин', 'Соколовский', 'Тихомиров'];
const frFem = s => /ий$/.test(s) ? s.slice(0, -2) + 'ая' : s + 'а';

const FR_POOL = (() => {
  const count = { m: 0, f: 0 };
  return FR_DATA.map((row, i) => {
    const [g, fam, tr, maybe] = row.split(' '), k = count[g]++, fem = g === 'f', sur = FR_SN[(k * 7 + (fem ? 19 : 3)) % 50];
    const list = s => s === '-' ? [] : s.split(',');
    return { g, fam, traits: list(tr), maybe: list(maybe), src: `img/faces/${String(i + 1).padStart(2, '0')}.jpg`,
      n: FR_FN[g][k], pat: FR_PS[(k * 11 + (fem ? 7 : 5)) % 30] + (fem ? 'вна' : 'вич'), sur: fem ? frFem(sur) : sur };
  });
})();
const frNm = (p, L) => L <= 2 ? p.n : L === 3 ? p.n + ' ' + p.pat : p.n + ' ' + p.pat + ' ' + p.sur;
const frPic = (p, w = 100) => `<img class="fr-face" src="${p.src}" width="${w}" height="${Math.round(w * 1.2)}" alt="Лицо" draggable="false">`;
// n случайных людей без похожих друг на друга (и на уже занятых)
function frApart(from, n, taken = []) {
  const out = [], used = new Set(taken.map(p => p.fam));
  for (const p of frShuf(from)) if (out.length < n && !used.has(p.fam) && !taken.includes(p)) { out.push(p); used.add(p.fam); }
  return out;
}

/* ───────── Категория ───────── */
const FR_CFG = [
  { n: 2, sec: 20, t: ['name', 'face'] }, { n: 3, sec: 25, t: ['name', 'face', 'trait'] },
  { n: 4, sec: 30, t: ['name', 'face', 'trait'] }, { n: 5, sec: 35, t: ['name', 'face', 'trait'] }
];
let frTurn = 0;
CATS.face_recall = {
  name: 'Лица и имена', desc: 'Запомни лица, имена и людей в толпе',
  icon: '🙂', bg: '#e6f1fb', fg: '#0c447c',
  gen() {
    const L = Math.min(getLvl().id, 4);
    if (L === 4 && frTurn++ % 2) return frGenCrowd();
    const c = FR_CFG[L - 1], NL = Math.min(L, 3);
    const people = frApart(FR_POOL, c.n).map(p => ({ ...p, name: frNm(p, NL) }));
    const ti = Math.floor(Math.random() * c.n), T = people[ti];
    const kind = pick(T.traits.length ? c.t : c.t.filter(k => k !== 'trait'));
    const it = { lvl: L, sec: c.sec, people, ti, kind };
    const others = FR_POOL.filter(p => p.g === T.g && !people.some(q => q.src === p.src));
    if (kind === 'name') {
      const near = people.filter(p => p !== T && p.g === T.g).map(p => p.name);
      it.opts = frShuf([T.name, ...near.concat(frShuf(others).map(p => frNm(p, NL))).slice(0, 3)]);
      it.ans = it.opts.indexOf(T.name);
    } else if (kind === 'face') {
      const near = [T, ...frShuf(people.filter(p => p !== T && p.g === T.g)).slice(0, 2)];
      const opts = frShuf([...near, ...frApart(others, 4 - near.length, people)]);
      it.opts = opts; it.ans = opts.findIndex(p => p.src === T.src);
    } else {
      const right = pick(T.traits);
      const wrong = frShuf(Object.keys(FR_TRAITS).filter(k => !T.traits.includes(k) && !T.maybe.includes(k))).slice(0, 3);
      it.opts = frShuf([right, ...wrong]).map(k => FR_TRAITS[k]); it.ans = it.opts.indexOf(FR_TRAITS[right]);
    }
    return { type: 'face_recall', item: it };
  }
};

/* ───────── Уровень 4: «толпа» ───────── */
function frGenCrowd() {
  const absent = Math.random() < .5, k = 4;
  const a = frApart(FR_POOL, 9), fresh = frApart(FR_POOL, absent ? k : 11, a);
  if (fresh.length < (absent ? k : 11)) return frGenCrowd();
  const known = frShuf(a).slice(0, absent ? 8 : k);
  const b = frShuf([...known.map(p => ({ ...p, hit: !absent })), ...fresh.map(p => ({ ...p, hit: absent }))]);
  return { type: 'face_recall', item: { kind: 'crowd', lvl: 4, sec: 45, k, absent, a, b } };
}
// стена портретов; marks: 'pick' — выбор, массив классов — результат
function frWall(list, marks) {
  return `<div class="task-vis fr-grid fr-wall">${list.map((p, i) => marks === 'pick'
    ? `<button type="button" class="fr-hit" id="fr-h${i}" aria-label="Лицо ${i + 1}" aria-pressed="false" onclick="frTog(${i})">${frPic(p)}</button>`
    : `<span class="fr-hit ${marks ? marks[i] : ''}">${frPic(p)}</span>`).join('')}</div>`;
}

/* ───────── Таймер запоминания ───────── */
let FR_T = null;
function frStop() { clearInterval(FR_T); FR_T = null; }
function frStart(sec) {
  const end = Date.now() + sec * 1000, task = STATE.curTask;
  frStop();
  FR_T = setInterval(() => {
    const left = Math.max(0, end - Date.now()), bar = document.getElementById('fr-bar'), num = document.getElementById('fr-sec');
    if (STATE.curTask !== task || !bar) { frStop(); return; }   // задание сменилось
    bar.style.width = left / (sec * 10) + '%';
    bar.dataset.state = left < sec * 250 ? 'low' : left < sec * 500 ? 'mid' : '';
    num.textContent = Math.ceil(left / 1000) + ' с';
    if (left <= 0) frReady();
  }, 100);
}

/* ───────── Отрисовка ───────── */
function frCard(p, w, hl, tags) {
  return `<div class="fr-card${hl ? ' fr-hl' : ''}">${frPic(p, w)}<b>${p.name}</b>` +
    (tags ? `<span class="fr-tags">${p.traits.slice(0, 4).map(t => FR_TRAITS[t]).join(', ')}</span>` : '') + '</div>';
}

function renderFaceRecall() {
  const it = STATE.curTask.item, crowd = it.kind === 'crowd';
  if (typeof stopTimer === 'function') stopTimer();
  frStop();
  STATE.scratch = { phase: 'study', sel: [] };
  document.getElementById('task-area').innerHTML = `
    <div class="task-q"><span class="tr-title">${crowd ? 'Запомни этих людей' : 'Запомни лица и имена'}</span>
      <span class="tr-hint">${crowd ? 'Потом состав группы изменится' : 'У каждого найди самую заметную черту'}. Время: ${it.sec} с</span></div>
    <div class="fr-sec" id="fr-sec">${it.sec} с</div>
    <div class="tbar-wrap"><div class="tbar" id="fr-bar"></div></div>
    <div class="tr-row"><button class="btn-sm btn-main" onclick="frReady()">Я готов — показать вопрос</button></div>
    ${crowd ? frWall(it.a)
      : `<div class="task-vis fr-grid">${it.people.map(p => frCard(p, it.people.length > 3 ? 104 : 128)).join('')}</div>`}
`;
  frStart(it.sec);
}

function frReady() {
  if (!STATE.curTask || STATE.curTask.type !== 'face_recall' || STATE.scratch.phase !== 'study') return;
  frStop();
  if (STATE.curTask.item.kind === 'crowd') { STATE.scratch.phase = 'ask'; return frCrowdAsk(STATE.curTask.item); }
  const it = STATE.curTask.item, T = it.people[it.ti];
  STATE.scratch.phase = 'ask';
  const q = it.kind === 'name' ? 'Как зовут этого человека?'
    : it.kind === 'face' ? `Кто из них — <b>${T.name}</b>?`
    : `Что отличало человека по имени <b>${T.name}</b>?`;
  const f = it.kind === 'face';
  document.getElementById('task-area').innerHTML = `
    <div class="task-q">${q}</div>
    ${it.kind === 'name' ? `<div class="task-vis fr-grid">${frPic(T, 150)}</div>` : ''}
    <div class="opts${f ? ' fr-opts-f' : ''}">${it.opts.map((o, i) =>
      `<button class="opt" onclick="frFinish(${i})">${f ? frPic(o, 110) : o}</button>`).join('')}</div>
    <div class="tr-row"><button class="btn-sm" onclick="frFinish(-1)">Не помню</button></div>`;
}

function frFinish(sel) {
  if (STATE.answered) return;
  const it = STATE.curTask.item, T = it.people[it.ti], ok = sel === it.ans;
  STATE.scratch.phase = 'done';
  STATE.answered = true;
  STATE.scTot++; if (ok) STATE.scOk++;

  const A = i => it.kind === 'face' ? `<span class="fr-mini">${frPic(it.opts[i], 48)}</span>` : it.opts[i];
  document.getElementById('task-area').innerHTML = `
    <div class="tr-verdict">Ваш ответ: <b>${sel >= 0 ? A(sel) : '—'}</b>
      <span class="tr-st ${ok ? 'ok' : 'no'}">${ok ? '✓ Верно' : '✕ Не верно'}</span></div>
    <div class="tr-correct">Правильный ответ: <b>${A(it.ans)}</b>${it.kind === 'face' ? ' — ' + T.name : ''}</div>
    <div class="fr-cap">Вы запоминали:</div>
    <div class="task-vis fr-grid">${it.people.map((p, i) => frCard(p, it.people.length > 3 ? 96 : 110, i === it.ti, true)).join('')}</div>`;

  updScore();
  document.getElementById('fb').style.display = 'none';
  document.getElementById('nxt-btn').style.display = 'block';
}

/* ───────── Уровень 4: вопрос и результат ───────── */
function frCrowdAsk(it) {
  document.getElementById('task-area').innerHTML = `
    <div class="task-q">${it.absent ? 'Кого раньше не было?' : 'Кто из них был раньше?'}
      <span class="tr-hint">Отметьте ${it.absent ? 'новые' : 'знакомые'} лица (не больше ${it.k}).</span></div>
    ${frWall(it.b, 'pick')}
    <div class="fr-cnt" id="fr-cnt">Отмечено: 0 из ${it.k}</div>
    <div class="tr-row"><button class="btn-sm btn-main" onclick="frCrowdCheck()">Проверить</button>
      <button class="btn-sm" onclick="frCrowdCheck(true)">Не помню</button></div>`;
}

function frTog(i) {
  if (STATE.answered || !STATE.curTask || STATE.scratch.phase !== 'ask') return;
  const s = STATE.scratch.sel, k = STATE.curTask.item.k, j = s.indexOf(i);
  if (j >= 0) s.splice(j, 1); else if (s.length < k) s.push(i); else return;
  const el = document.getElementById('fr-h' + i); el.classList.toggle('sel', j < 0); el.setAttribute('aria-pressed', j < 0);
  document.getElementById('fr-cnt').textContent = `Отмечено: ${s.length} из ${k}`;
}

function frCrowdCheck(giveUp) {
  if (STATE.answered) return;
  const it = STATE.curTask.item, sel = giveUp ? [] : STATE.scratch.sel;
  const hit = sel.filter(i => it.b[i].hit).length, wrong = sel.length - hit;
  const ok = hit === it.k, part = !ok && hit >= it.k - 1;
  STATE.scratch.phase = 'done';
  STATE.answered = true;
  STATE.scTot++; if (ok || part) STATE.scOk++;      // верно и «отчасти» — засчитываем

  const cls = ok ? 'ok' : part ? 'part' : 'no', mark = ok ? '✓ Верно' : part ? '✓ Отчасти правильно' : '✕ Не верно';
  const m2 = it.b.map((o, i) => o.hit ? (sel.includes(i) ? 'ok' : 'miss') : sel.includes(i) ? 'no' : '');
  document.getElementById('task-area').innerHTML = `
    <div class="tr-verdict">Найдено: <b>${hit} из ${it.k}</b> <span class="tr-st ${cls}">${mark}</span></div>
    ${wrong ? `<div class="tr-correct">Лишних отметок: <b>${wrong}</b></div>` : ''}
    <div class="fr-cap">Зелёным — узнанные, пунктиром — пропущенные, красным — ошибочные</div>
    ${frWall(it.b, m2)}
    <div class="fr-cap">Сначала были:</div>
    ${frWall(it.a)}`;

  updScore();
  document.getElementById('fb').style.display = 'none';
  document.getElementById('nxt-btn').style.display = 'block';
}

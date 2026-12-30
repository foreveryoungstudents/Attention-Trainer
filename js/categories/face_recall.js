/* ══════════════════════════════════════════════════════════════
   face_recall.js — задание «Лица и имена»
   Поток: запоминание лиц с именами (таймер) → «Я готов» или время вышло →
          лица скрыты, виден вопрос → выбор ответа → результат: ваш ответ + оценка,
          правильный ответ, те же лица с именами и заметными чертами.
   Типы вопросов: name (как зовут?), face (кто из них — X?), trait (что отличало X?).
   Оценка: верно / не верно (верно — одна звезда).

   Подключение: тег script с src="js/categories/face_recall.js" до engine.js.
   В engine.js для типа 'face_recall' вызывать renderFaceRecall() (как для 'text_recall').
   Оформление — блок «Лица и имена» в css/style.css (классы .fr-*).
   Повторно используются: task-q, task-vis, opts/opt, tbar-wrap/tbar, btn-sm, btn-main,
   tr-title, tr-hint, tr-row, tr-verdict, tr-st, tr-correct.
   Нужны из engine: CATS, STATE, getLvl(), pick(), updScore(), (stopTimer — если есть).

   Лица рисуются кодом (SVG) из набора параметров — картинок не нужно.

   УРОВНИ:  что запоминаем                              время
   1        2 лица, имя                                 20 с
   2        3 лица, имя                                 25 с
   3        4 лица, имя + отчество                      30 с
   4        «Толпа»: 9 человек в одном месте → другое место; отметить 4 знакомых
            или 4 новых («кого там не было?»)                  45 с
            Сюжеты: зал ожидания → самолёт, эскалатор → метро, переход → остановка,
            либо две из: кинозал, концерт, стол, супермаркет. Есть дети; похожих друг на друга людей нет.
   Уровни 1–3 берут людей из общего списка FR_POOL (100 персон с постоянными
   лицами), поэтому персоны смешиваются, а лица можно выучить.
   Настраивается в FR_CFG / FR_CROWD. Новые черты — в FR_OPT / FR_TR / frSvg().
   Оценка на уровне 4: все 4 — верно, 3 из 4 — отчасти (засчитывается), иначе не верно.
   ══════════════════════════════════════════════════════════════ */

const FR_OPT = {
  shape: ['oval', 'round', 'square', 'long', 'heart'],
  skin:  ['#f6d9c3', '#e9bf9b', '#cf9c72', '#a8734a', '#6f4a2f'],
  hairC: ['#2a1d17', '#6a4026', '#c9a45c', '#b4492a', '#bdbdbd'],
  hairS: { m: ['short', 'side', 'buzz', 'bald', 'curly', 'dreads', 'afro'], f: ['long', 'bob', 'curly', 'bun', 'braids', 'pony', 'dreads', 'afro'] },
  brow: ['thin', 'thick', 'arched', 'straight'], eyeS: [0, 1, 2], eyeG: [0, 1, 2],
  nose: ['small', 'wide', 'long'], mouth: ['thin', 'full', 'wide'], ears: ['small', 'big'],
  glasses: ['none', 'round', 'square'], beard: ['none', 'mustache', 'beard', 'stubble'],
  extra: ['none', 'freckles', 'mole']
};
const FR_KEYS = ['shape', 'skin', 'hairS', 'hairC', 'brow', 'eyeS', 'eyeG', 'nose', 'mouth', 'ears', 'glasses', 'beard', 'extra'];
const FR_COV = [];   // причёсок, скрывающих уши, больше нет (оставлено для frHas / frDiff)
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
const FR_CFG = [
  { n: 2, sec: 20, k: 5, t: ['name', 'face'] },
  { n: 3, sec: 25, k: 4, t: ['name', 'face', 'trait'] },
  { n: 4, sec: 30, k: 3, t: ['name', 'face', 'trait'] },
  { n: 5, sec: 35, k: 2, t: ['name', 'face', 'trait'] }   // 4 уровень: чередуется с «толпой»
];
// [параметр, значение, подпись] — порядок = приоритет «заметности»
const FR_TR = [
  ['glasses', 'round', 'круглые очки'], ['glasses', 'square', 'квадратные очки'],
  ['beard', 'beard', 'борода'], ['beard', 'mustache', 'усы'], ['beard', 'stubble', 'щетина'],
  ['extra', 'freckles', 'веснушки'], ['extra', 'mole', 'родинка на щеке'],
  ['hairC', FR_OPT.hairC[2], 'светлые волосы'], ['hairC', FR_OPT.hairC[3], 'рыжие волосы'],
  ['hairC', FR_OPT.hairC[4], 'седые волосы'], ['hairC', FR_OPT.hairC[0], 'чёрные волосы'],
  ['hairS', 'bald', 'лысина'], ['hairS', 'curly', 'кудрявые волосы'], ['hairS', 'long', 'длинные волосы'],
  ['hairS', 'bob', 'каре'], ['head', 'skullcap', 'тюбетейка'], ['head', 'turban', 'тюрбан'], ['head', 'hijab', 'хиджаб'], ['head', 'kerchief', 'платок'], ['nose', 'hook', 'нос с горбинкой'], ['hairS', 'bun', 'пучок'], ['hairS', 'braids', 'косы'], ['hairS', 'dreads', 'дрэды'],
  ['hairS', 'afro', 'пышная шевелюра'], ['hairS', 'pony', 'хвост'],
  ['shape', 'square', 'квадратное лицо'], ['shape', 'round', 'круглое лицо'],
  ['shape', 'long', 'вытянутое лицо'], ['shape', 'heart', 'лицо «сердечком»'],
  ['brow', 'thick', 'густые брови'], ['brow', 'thin', 'тонкие брови'], ['brow', 'arched', 'изогнутые брови'],
  ['eyeG', 0, 'близко посаженные глаза'], ['eyeG', 2, 'широко посаженные глаза'], ['eyeS', 2, 'большие глаза'],
  ['ears', 'big', 'оттопыренные уши'], ['nose', 'wide', 'широкий нос'], ['nose', 'long', 'длинный нос'],
  ['mouth', 'full', 'пухлые губы'], ['mouth', 'thin', 'тонкие губы']
];

/* ───────── Категория ───────── */
let frTurn = 0;
CATS.face_recall = {
  name: 'Лица и имена', desc: 'Запомни лица, имена и людей в толпе',
  icon: '🙂', bg: '#e6f1fb', fg: '#0c447c',
  gen() {
    const L = Math.min(getLvl().id, 4);
    if (L === 4 && frTurn % 2) { frTurn++; return frGenCrowd(); }   // 4 уровень по очереди: лица → толпа
    const c = FR_CFG[L - 1];
    const src = FR_POOL;
    const people = frApart(src, c.n).map(p => ({ ...p, name: frNm(p, Math.min(L, 3)) }));
    const ti = Math.floor(Math.random() * c.n), T = people[ti], kind = pick(c.t);
    const same = people.filter(p => p !== T && p.g === T.g);
    const it = { lvl: L, sec: c.sec, people, ti, kind };

    if (kind === 'name') {
      const dec = frShuf(src.filter(p => p.g === T.g)).map(p => frNm(p, Math.min(L, 3))).filter(n => !people.some(q => q.name === n));
      const o = same.map(p => p.name).concat(dec).slice(0, 3);
      it.opts = frShuf([T.name, ...o]); it.ans = it.opts.indexOf(T.name);
    } else if (kind === 'face') {
      const near = [T, ...frShuf(same).slice(0, 2)];
      // остальные варианты — посторонние, не похожие ни на кого из показанных
      const opts = [...near, ...frApart(src.filter(p => p.g === T.g), 4 - near.length, people)];
      if (opts.length < 4) return this.gen();           // не хватило непохожих — подбираем заново
      it.opts = frShuf(opts); it.ans = it.opts.indexOf(T);
    } else {
      const right = pick(frTraits(T.face).slice(0, 4));
      const bad = FR_TR.filter(t => !frHas(T.face, t) && !frClash(T.face, t) && t[0] !== right[0]);
      const seen = bad.filter(t => people.some(p => p !== T && frHas(p.face, t)));
      const ord = L >= 3 ? frShuf(seen).concat(frShuf(bad.filter(t => !seen.includes(t)))) : frShuf(bad);
      const wr = [];
      ord.forEach(t => { if (wr.length < 3 && !wr.some(w => w[0] === t[0])) wr.push(t); });
      it.opts = frShuf([right, ...wr]).map(t => t[2]); it.ans = it.opts.indexOf(right[2]);
    }
    if (L === 4) frTurn++;
    return { type: 'face_recall', item: it };
  }
};

/* ───────── Генерация лиц ───────── */
const frShuf = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
// типы внешности: вес, палитры и головные уборы [что, вероятность]. Волосы — только цвета из FR_OPT.hairC (для подписей черт)
const [HB0, HB1, HB2, HB3] = FR_OPT.hairC;
const HB_RUS = '#8d7256', HB_CHEST = '#4a2a1c';   // русые и каштановые — только у европейцев
const FR_ETH = {
  slav:    { w: 1 / 9, skin: ['#f6d9c3', '#f1cfb4'], hairC: [HB0, HB1, HB2, HB3, HB_RUS, HB_CHEST], nose: ['small', 'long', 'wide'], iris: ['#3f6fa8', '#5c7a4a', '#6b4a2f', '#6d7f8f'], head: { f: ['kerchief', .12] }, nat: { m: 'vyshiv', f: 'vyshiv' } },
  north:   { w: 1 / 9, skin: ['#fbe4d6', '#f6d9c3'], hairC: [HB2, HB2, HB_RUS, HB_RUS, HB3], nose: ['small', 'long'], iris: ['#4a86c5', '#6fa0b8', '#7d8a93', '#5c8a55'] },
  medit:   { w: 1 / 9, skin: ['#efc9a4', '#e3b58c'], hairC: [HB0, HB1, HB_CHEST], nose: ['long', 'hook', 'small'], brow: ['thick', 'arched', 'straight'], iris: ['#4a2e1a', '#6b4a2f', '#5c6b3a'] },
  cauc:    { w: 1 / 9, skin: ['#e9bf9b', '#dcab84', '#cf9c72'], hairC: [HB0, HB1], nose: ['hook', 'long'], brow: ['thick', 'arched'], iris: ['#3a2616', '#4f3a22', '#4f5e3a'], head: { m: ['turban', .12], f: ['kerchief', .3] }, nat: { m: 'cherkeska', f: 'ornament' } },
  central: { w: 1 / 9, skin: ['#e8c096', '#d9a97c'], hairC: [HB0, HB1], nose: ['small', 'wide'], iris: ['#2a1a10'], head: { m: ['skullcap', .45], f: ['kerchief', .25] }, nat: { m: 'chapan', f: 'chapan' } },
  east:    { w: 1 / 9, skin: ['#f3d5b5', '#e9c39b'], hairC: [HB0], nose: ['small', 'wide'], iris: ['#22150c'], nat: { m: 'mandarin', f: 'mandarin' } },
  south:   { w: 1 / 9, skin: ['#b9845a', '#a8734a'], hairC: [HB0], nose: ['long', 'small'], brow: ['thick', 'arched'], iris: ['#2a1a10'], head: { m: ['turban', .2] }, nat: { m: 'kurta', f: 'sari' } },
  arab:    { w: 1 / 9, skin: ['#d4a47a', '#c08e63'], hairC: [HB0, HB1], nose: ['hook', 'long'], brow: ['thick', 'arched'], iris: ['#33210f'], head: { f: ['hijab', .55] }, nat: { m: 'thobe', f: 'ornament' } },
  afr:     { w: 1 / 9, skin: ['#7a5236', '#6f4a2f'], hairC: [HB0], nose: ['wide'], mouth: ['full'], iris: ['#22150c'], nat: { m: 'boubou', f: 'boubou' } }
};
const FR_HID = ['kerchief', 'hijab', 'turban'];   // уборы, скрывающие волосы
const frStyles = (g, e) => e === 'afr' ? (g === 'm' ? ['short', 'buzz', 'curly', 'afro', 'dreads'] : ['curly', 'afro', 'dreads', 'braids', 'bun'])
  : FR_OPT.hairS[g].filter(x => x !== 'dreads' && x !== 'afro' && !(e === 'east' && x === 'curly'));
const frEth = R => { let x = R(), k; for (k in FR_ETH) { x -= FR_ETH[k].w; if (x <= 0) break; } return k; };
const frVals = (k, g, e) => (FR_ETH[e] && FR_ETH[e][k]) || (k === 'hairS' ? frStyles(g, e) : (k === 'beard' && g === 'f') ? ['none'] : FR_OPT[k]);

// яркость цвета: чтобы волосы не сливались с кожей
const frLum = c => { const n = parseInt(c.slice(1), 16); return ((n >> 16) * 299 + (n >> 8 & 255) * 587 + (n & 255) * 114) / 1000; };
const frFixHair = (f, P) => { while (Math.abs(frLum(f.skin) - frLum(f.hairC)) < 15) f.hairC = P(FR_OPT.hairC); return f; };
function frRand(g, R, eth) {
  R = R || Math.random;
  const P = a => a[Math.floor(R() * a.length)], f = { g, eth: eth || frEth(R) }, E = FR_ETH[f.eth];
  FR_KEYS.forEach(k => f[k] = P(frVals(k, g, f.eth)));
  f.iris = P(E.iris); f.lid = f.eth === 'east' || (f.eth === 'central' && R() < .3) ? 'mono' : '';
  const hd = E.head && E.head[g]; f.head = hd && R() < hd[1] ? hd[0] : ''; f.hc2 = P(['#c0392b', '#2e7d6b', '#35558a', '#8e4a8e', '#d08a2e']);
  frFixHair(f, P);
  if (R() < .65) f.glasses = 'none';
  if (g === 'm' && R() < (f.eth === 'cauc' ? .3 : f.eth === 'east' ? .85 : .55)) f.beard = 'none';
  if (R() < .6) f.extra = 'none';
  return f;
}
// число отличий; скрытые параметры (цвет лысины, уши под волосами) не считаем
function frDiff(a, b) {
  return FR_KEYS.filter(k => a[k] !== b[k] &&
    !(k === 'hairC' && a.hairS === 'bald' && b.hairS === 'bald') &&
    !(k === 'ears' && FR_COV.includes(a.hairS) && FR_COV.includes(b.hairS))).length;
}
// что на лице не видно: под платком и хиджабом — причёска, уши и овал, под тюрбаном — причёска
const frHidden = f => {
  const h = [], cov = f.age !== 'child' && FR_HID.includes(f.head);
  if (cov) h.push('hairS');
  if (cov && (f.head === 'hijab' || f.head === 'kerchief')) h.push('shape', 'ears');
  if (f.hairS === 'bald' && !cov) h.push('hairC');
  return h;
};
// число ВИДИМЫХ отличий (frDiff выше остаётся для пула: от него зависят постоянные лица)
const frSeen = (a, b) => { const h = [...frHidden(a), ...frHidden(b)]; return FR_KEYS.filter(k => a[k] !== b[k] && !h.includes(k)).length; };
// похожие люди: один пол и меньше трёх бросающихся в глаза отличий — таких вместе не показываем
const frFam = h => ['short', 'side', 'buzz'].includes(h) ? 'short' : h;
/* считаем только заметные различия: почти одинаковые тона кожи не в счёт */
const frAlike = (a, b) => a.g === b.g && [frFam(a.hairS) !== frFam(b.hairS), a.hairC !== b.hairC, Math.abs(frLum(a.skin) - frLum(b.skin)) > 25,
  a.shape !== b.shape, (a.glasses === 'none') !== (b.glasses === 'none'), a.beard !== b.beard, a.head !== b.head].filter(Boolean).length < 3;
// n непохожих персон: ни на тех, кто уже занят, ни друг на друга
function frApart(from, n, taken = []) {
  const out = [];
  /* берём по очереди из каждого типа внешности, чтобы ни один не преобладал */
  const groups = {};
  for (const p of frShuf(from)) (groups[p.face.eth] = groups[p.face.eth] || []).push(p);
  const lists = frShuf(Object.values(groups)), queue = [];
  for (let i = 0; lists.some(l => i < l.length); i++) lists.forEach(l => l[i] && queue.push(l[i]));
  for (const p of queue) if (out.length < n && [...taken, ...out].every(q => !frAlike(p.face, q.face))) out.push(p);
  return out;
}
const frHas = (f, t) => !(frHidden(f).includes(t[0]) || (t[0] === 'hairC' && FR_HID.includes(f.head) && f.age !== 'child')) && f[t[0]] === t[1];
const frTraits = f => FR_TR.filter(t => frHas(f, t));
// спорный вариант ответа: формально неверен, но глазами не отличить от верного
const FR_NEAR = { long: ['braids', 'pony', 'dreads', 'bob'], bob: ['long'], curly: ['afro', 'dreads'], afro: ['curly', 'dreads'], bun: ['pony'] };
const frClash = (f, [k, v]) =>
  (k === 'beard' && ((f.beard === 'beard' && v !== 'beard') || (f.beard === 'stubble' && v === 'beard'))) ||   // у бороды есть и усы
  (k === 'hairS' && (FR_NEAR[v] || []).includes(f.hairS)) || (k === 'head' && !!f.head) ||
  frHidden(f).includes(k) || (k.startsWith('hair') && FR_HID.includes(f.head));

/* ───────── Пул из 100 персон (постоянные лица, детерминированная генерация) ───────── */
const frRng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const frFem = s => /ий$/.test(s) ? s.slice(0, -2) + 'ая' : s + 'а';
const FR_POOL = (() => {
  const R = frRng(20260101), pool = [];
  for (let i = 0; i < 100; i++) {
    const g = i % 2 ? 'f' : 'm', k = i >> 1, fem = g === 'f';
    const sur = FR_SN[(k * 7 + (fem ? 19 : 3)) % 50];
    let face, t = 0;
    const eth = Object.keys(FR_ETH)[(k + (k / 9 | 0)) % 9];   // все типы поровну, европейских три из девяти
    do { face = frRand(g, R, eth); } while (pool.some(p => frDiff(p.face, face) < 3) && ++t < 80);
    if (R() < .18) { face.age = 'old'; face.hairC = FR_OPT.hairC[4]; }
    face.bd = [.86, 1, 1, 1.22][Math.floor(R() * 4)]; face.ht = .92 + R() * .11;
    pool.push({ g, n: FR_FN[g][k], pat: FR_PS[(k * 11 + (fem ? 7 : 5)) % 30] + (fem ? 'вна' : 'вич'), sur: fem ? frFem(sur) : sur, face });
  }
  return pool;
})();
// как показывать имя на уровне: 1–2 — имя, 3 — + отчество, 4 — + фамилия
const frNm = (p, L) => L <= 2 ? p.n : L === 3 ? p.n + ' ' + p.pat : p.n + ' ' + p.pat + ' ' + p.sur;
/* ───────── Уровень 4: «толпа» ───────── */
const FR_CROWD = { n1: 9, n2: 15, n2a: 12, k: 4, sec: 45 };   // лиц: 1-я толпа, 2-я («кто был»), 2-я («кого не было»); искомых; секунд
const FR_SCN = { cinema: 'кинозал', concert: 'концерт', table: 'праздничный стол', market: 'супермаркет', lounge: 'зал ожидания в аэропорту', plane: 'салон самолёта',
  escalator: 'эскалатор', metro: 'поезд метро', crossing: 'пешеходный переход', busstop: 'очередь на автобус' };
const FR_FULL = ['market', 'metro', 'crossing', 'busstop', 'escalator'];   // люди стоят в полный рост
const FR_STORIES = [['lounge', 'plane'], ['escalator', 'metro'], ['crossing', 'busstop'], null];   // null — две из кинозал/концерт/стол/супермаркет
const FR_PANTS = ['#2f3b52', '#4a4f57', '#7a6a58', '#3b5a4a', '#5c4a6a', '#8a8f98'];
const FR_SHIRTS = ['#6f8294', '#a65a4a', '#4f7a5a', '#8c6bb1', '#c9a14a', '#3f5f8f', '#b5677d', '#5b5b66', '#d0d4d8', '#2f4858'];
// раскладка рядами в шахматном порядке; на эскалаторе — по диагонали
function frLay(n, cols, sc) {
  const W = 360, w = W / (cols + .6), h = w * 1.2, rows = Math.ceil(n / cols), x0 = (W - (cols + .5) * w) / 2, pos = [];
  const full = FR_FULL.includes(sc), slope = sc === 'escalator' ? h * .3 : 0;
  // шаг рядов и место под последним рядом (в долях высоты лица)
  const dy = h * (full ? 1.45 : { lounge: 1.5, plane: 1.25, table: 1.25, cinema: 1.1, concert: 1 }[sc]);
  const tail = h * (full ? 3.34 : { lounge: 2.85, plane: 1.95, table: 2.05, cinema: 2, concert: 1.95 }[sc]) + 6;
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / cols), c = i % cols;
    pos.push({ x: x0 + c * w + (r % 2 ? w / 2 : 0) + (Math.random() - .5) * w * .06, y: 28 + r * dy + c * slope });
  }
  return { W, w, h, dy, rows, cols, pos, slope, H: Math.round(28 + dy * (rows - 1) + tail + slope * (cols - 1)) };
}
const frKid = () => {
  const g = pick(['m', 'f']), f = frRand(g);
  f.age = 'child'; f.beard = 'none'; f.bd = .9; if (f.hairS === 'bald') f.hairS = 'short';
  if (f.hairC === FR_OPT.hairC[4]) f.hairC = FR_OPT.hairC[1];
  return { g, face: f };
};
function frGenCrowd() {
  const c = FR_CROWD, sc = pick(FR_STORIES) || frShuf(['cinema', 'concert', 'table', 'market']).slice(0, 2);
  const absent = sc[0] === 'lounge' || Math.random() < .4;            // «кого там не было?»
  const kid = taken => { let k, t = 0; do k = frKid(); while (taken.some(q => frAlike(k.face, q.face)) && ++t < 60); return k; };
  const grown = frApart(FR_POOL, c.n1 - 2), k1 = kid(grown), first = frShuf([...grown, k1, kid([...grown, k1])]);
  // новые люди не похожи ни на тех, кто был, ни друг на друга
  const extra = kid(first), others = frShuf([...frApart(FR_POOL, c.n2 - c.k - 1, [...first, extra]), extra]);
  if (first.length < c.n1 || others.length < c.n2 - c.k) return frGenCrowd();
  const a = first.map((p, i) => ({ face: p.face, role: !absent && i < c.k ? 'T' : '' }));
  const b = absent
    ? [...first.slice(0, c.n2a - c.k).map(p => ({ face: p.face })), ...others.slice(0, c.k).map(p => ({ face: p.face, role: 'T' }))]
    : [...a.slice(0, c.k), ...others.slice(0, c.n2 - c.k)];
  const place = (arr, sn) => {
    const stand = FR_FULL.includes(sn) || sn === 'lounge', n = arr.length;   // stand: раскладка пошире
    const L = frLay(n, stand ? (n === 12 ? 4 : 5) : n > 12 ? 5 : n > 9 ? 4 : 3, sn);
    const off = Math.floor(Math.random() * 40);
    return [frShuf(arr).map((p, i) => {
      const z = p.face.age === 'child' ? .76 : (stand ? p.face.ht || 1 : 1) * (p.face.g === 'f' ? .95 : 1);
      return { face: p.face, role: p.role, ...frWear(p.face), arm: off + i, flip: Math.random() < .5, s: z, x: L.pos[i].x + L.w * (1 - z) / 2, y: L.pos[i].y + L.h * (FR_FULL.includes(sn) ? FR_FOOT * (1 - z) : sn === 'lounge' ? 1.9 - 1.86 * z : 1.1 * (1 - z)) };
    }), L];
  };
  const [pa, l1] = place(a, sc[0]), [pb, l2] = place(b, sc[1]);
  return { type: 'face_recall', item: { kind: 'crowd', lvl: 4, sec: c.sec, k: c.k, absent, sc1: sc[0], sc2: sc[1], a: pa, b: pb, l1, l2 } };
}

// одежда выбирается заново для каждого появления — по ней людей не узнать
const FR_ACCENT = ['#f4f1ea', '#e8b53a', '#d9534f', '#3aa6a0', '#f08cae', '#2f3b52', '#8fbf5a'];
const FR_TOPS = { m: ['tee', 'stripes', 'jacket', 'hoodie', 'shirt', 'coat', 'suit', 'sport', 'scarf'], f: ['tee', 'stripes', 'jacket', 'hoodie', 'shirt', 'coat', 'suit', 'sport', 'scarf', 'dress', 'dress'] };
const FR_LOWS = { m: ['pants', 'pants', 'shorts'], f: ['pants', 'skirt', 'skirt', 'shorts'] };
const frWear = f => {
  const g = f.g, kid = f.age === 'child', w = { sh: pick(FR_SHIRTS), c2: pick(FR_ACCENT), pn: pick(FR_PANTS), top: pick(kid ? ['tee', 'stripes', 'hoodie', 'sport'] : FR_TOPS[g]), low: pick(FR_LOWS[g]),
    bag: pick(kid ? [0, 0, 3] : [0, 0, 0, 1, 2, 3]), shoe: pick(['#2b2b33', '#7a4a2f', '#f0f0f0', '#b23b3b']) };
  w.pose = pick([0, 0, 1, 2]); w.arm = pick([0, 0, 1, 2, 3]);
  if (!kid && FR_ETH[f.eth].nat && Math.random() < .35) {   // национальный костюм
    w.nat = w.top = FR_ETH[f.eth].nat[g];
    const own = { vyshiv: '#f4efe6', thobe: '#f4f4f0', cherkeska: pick(['#2b2b33', '#4a2630', '#2f3b52']) }[w.top];
    if (own) { w.sh = own; w.c2 = w.top === 'cherkeska' ? '#c9c2b0' : '#c0392b'; }
  }
  if (w.top === 'coat' && w.low === 'shorts') w.low = 'pants';   // под пальто не бывает голых ног из-под шорт
  return w;
};

// уровни сцены в долях высоты лица h: подошвы стоящих и верх сиденья
const FR_FOOT = 3.24, FR_SEAT = 1.95;
const frShade = (c, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(c.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
// звено конечности: «капсула» с разной толщиной на концах
function frBone([ax, ay], ra, [bx, by], rb) {
  const d = Math.hypot(bx - ax, by - ay), th = Math.atan2(by - ay, bx - ax);
  const beta = Math.acos(Math.max(-1, Math.min(1, (ra - rb) / (d || 1))));
  const P = (x, y, r, a) => (x + r * Math.cos(a)).toFixed(1) + ',' + (y + r * Math.sin(a)).toFixed(1);
  return `M${P(ax, ay, ra, th - beta)}L${P(bx, by, rb, th - beta)}A${rb.toFixed(1)},${rb.toFixed(1)} 0 ${beta > Math.PI / 2 ? 1 : 0} 1 ${P(bx, by, rb, th + beta)}` +
    `L${P(ax, ay, ra, th + beta)}A${ra.toFixed(1)},${ra.toFixed(1)} 0 ${beta < Math.PI / 2 ? 1 : 0} 1 ${P(ax, ay, ra, th - beta)}Z`;
}
const FR_ARM = { d: [.46,1.46,.47,1.84], hip: [.58,1.42,.3,1.7], cl: [.47,1.45,.07,1.74], x: [.45,1.42,-.2,1.36], x2: [.45,1.52,-.2,1.46],
  pk: [.5,1.45,.27,1.8], bk: [.53,1.42,.22,1.66], ph: [.47,1.48,.18,1.34], ear: [.58,1.22,.37,.74], wv: [.6,1.18,.57,.76], book: [.48,1.46,.22,1.45], cup: [.48,1.47,.27,1.4],
  kn: [.46,1.5,.24,1.93], lap: [.46,1.52,.07,1.86], tb: [.47,1.42,.24,1.54], tc: [.47,1.42,.06,1.54], ch: [.48,1.46,.07,1.4] };
const FR_POSES = {
  stand: ['d d','hip hip','cl cl','d wv','x x2','pk pk','d ph','bk bk','d hip','d ear','book book','d cup','pk hip'],
  sit: ['kn kn','lap lap','x x2','kn ph','book book','kn cup','kn ear','kn lap','kn wv'],
  bust: ['d d','x x2','d ph','d wv','ch ch','d ear','book book','d cup'],
  table: ['tb tb','tc tc','tb cup','x x2','tb ph','tb wv','book book','tb ear'] };
// рука — одна цельная форма: плечо → скруглённый локоть → запястье
function frTube(A, B, C, ra, rb, rc) {
  const mix = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
  const P = mix(B, A, .45), Q = mix(B, C, .45), pts = [];
  for (let i = 0; i < 5; i++) pts.push(mix(A, P, i / 5));
  for (let i = 0; i <= 10; i++) pts.push(mix(mix(P, B, i / 10), mix(B, Q, i / 10), i / 10));
  for (let i = 1; i <= 5; i++) pts.push(mix(Q, C, i / 5));
  const n = pts.length - 1, L = [], R = [], rad = [];
  pts.forEach(([x, y], i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const t = i / n, r = t < .5 ? ra + (rb - ra) * t * 2 : rb + (rc - rb) * (t - .5) * 2, nx = -(b[1] - a[1]) / l * r, ny = (b[0] - a[0]) / l * r;
    L.push((x + nx).toFixed(1) + ',' + (y + ny).toFixed(1)); R.push((x - nx).toFixed(1) + ',' + (y - ny).toFixed(1)); rad.push(r.toFixed(1));
  });
  const line = (side, i, j) => 'M' + side.slice(i, j + 1).join('L');
  const shape = (i = 0, j = n) => `${line(L, i, j)}A${rad[j]},${rad[j]} 0 0 0 ${R[j]}L${R.slice(i, j).reverse().join('L')}A${rad[i]},${rad[i]} 0 0 0 ${L[i]}Z`;
  return { L, R, n, line, shape };
}
// сначала все контуры, потом все заливки — суставы получаются без швов; parts: [путь, цвет]
const frJoin = parts => parts.map(([d]) => `<path d="${d}" fill="none" stroke="rgba(0,0,0,.34)" stroke-width="1.5"/>`).join('') +
  parts.map(([d, c]) => `<path d="${d}" fill="${c}"/>`).join('');
// кисть: запястье в точке p, пальцы смотрят по направлению ang (рад), side — с какой стороны большой палец
function frHand([x, y], ang, side, w, skin) {
  const k = w * 1.12, line = 'fill="none" stroke="rgba(60,25,10,.45)" stroke-width=".008" stroke-linecap="round"';
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(ang * 180 / Math.PI - 90).toFixed(0)}) scale(${(side * k).toFixed(2)} ${k.toFixed(2)})">` +
    frJoin([[frBone([.022, .03], .022, [.064, .092], .015), skin]]).replace(/stroke-width="1.5"/g, `stroke-width="${(1.5 / k).toFixed(4)}"`) +
    `<path d="M-.035,-.008C-.056,.03 -.058,.085 -.05,.13Q-.042,.156 -.025,.14Q-.017,.176 .001,.154Q.012,.178 .026,.152Q.046,.166 .048,.125C.052,.08 .05,.03 .035,-.008Z" fill="${skin}" stroke="rgba(0,0,0,.34)" stroke-width="${(1 / k).toFixed(4)}"/>` +
    `<path d="M-.025,.138L-.022,.094M.001,.152L.001,.096M.026,.15L.023,.096" ${line}/></g>`;
}
// человек: mode = 'stand' | 'sit' | 'bust' (виден по пояс: за столом, в кресле, в толпе)
// возвращает [под лицом, поверх лица, перед столом]
function frFig(o, w, h, mode, table) {
  const cx = o.x + w / 2, bd = o.face.bd || 1, sk = o.face.skin, sit = mode === 'sit', stand = mode === 'stand';
  const pt = ([x, y]) => [cx + x * w, o.y + y * h];                                // точка в долях фигуры → пиксели
  const X = k => (cx + k * w * bd).toFixed(1), Y = k => (o.y + k * h).toFixed(1);
  const st = 'stroke="rgba(0,0,0,.24)" stroke-width=".9"';
  const R = (x, y, wd, ht, fill, r = 0, ex = st) => `<rect x="${X(x)}" y="${Y(y)}" width="${(wd * w * bd).toFixed(1)}" height="${(ht * h).toFixed(1)}" rx="${(r * w).toFixed(1)}" fill="${fill}" ${ex}/>`;
  const P = (pts, fill, ex = st) => `<polygon points="${pts.map(([x, y]) => X(x) + ',' + Y(y)).join(' ')}" fill="${fill}" ${ex}/>`;
  const xy = ([x, y]) => X(x) + ',' + Y(y);
  const S = (d, c, t, ex = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${(t * w).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
  const Ln = (x1, y1, x2, y2, c, t, ex) => S(`M${xy([x1, y1])}L${xy([x2, y2])}`, c, t, ex);
  const C = (x, y, r, fill) => `<circle cx="${X(x)}" cy="${Y(y)}" r="${(r * w).toFixed(1)}" fill="${fill}"/>`;
  const bone = (a, ra, b, rb) => frBone(pt(a), ra * w, pt(b), rb * w);
  const crease = (x, y, dx, dy, bend) => `<path d="M${pt([x - dx, y - dy]).map(n => n.toFixed(1))}Q${pt([x, y + bend]).map(n => n.toFixed(1))} ${pt([x + dx, y - dy]).map(n => n.toFixed(1))}" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="1" stroke-linecap="round"/>`;
  const { top, low } = o, lg = o.face.age === 'child' ? 1 : o.face.g === 'f' ? .84 : 1.1, dress = top === 'dress', HEM = { cherkeska: 2.6, chapan: 2.6, kurta: 2.45, thobe: 3.02, boubou: 2.9, ornament: 2.95, sari: 3, coat: 2.5, scarf: 2.5, dress: 2.5 };
  const hem = HEM[top] && mode !== 'bust' ? Math.min(HEM[top], sit ? 2.3 : 9) : 0, len = hem || 1.9;
  const bare = dress || (low === 'skirt' && !HEM[top]), shorts = low === 'shorts' && !bare && !HEM[top];
  const legC = bare ? sk : o.pn;
  let u = '', v = '', front = '';

  const leg = (a, ra, b, rb) => bone(a, ra * lg, b, rb * lg);
  // ── ноги и обувь: бедро — колено — щиколотка
  const shoe = ([x, y], d) => { const X0 = cx + x * w, Y0 = o.y + y * h, P0 = (a, b) => (X0 + a * w + d * w * .015).toFixed(1) + ',' + (Y0 + b * h).toFixed(1);
    return `<path d="M${P0(-.065, -.04)}Q${P0(-.14, .02)} ${P0(-.12, .065)}Q${P0(0, .09)} ${P0(.12, .065)}Q${P0(.14, .02)} ${P0(.065, -.04)}Z" fill="${o.shoe}" ${st}/>` +
      `<path d="M${P0(-.115, .062)}Q${P0(0, .087)} ${P0(.115, .062)}" fill="none" stroke="rgba(0,0,0,.45)" stroke-width="1.2"/>`; };
  if (stand) {
    u += `<ellipse cx="${cx.toFixed(1)}" cy="${Y(FR_FOOT)}" rx="${(.46 * w).toFixed(1)}" ry="${(.075 * h).toFixed(1)}" fill="rgba(0,0,0,.2)"/>`;
    const LEGS = [[[[-.14, 1.86], [-.165, 2.5], [-.19, 3.14]], [[.14, 1.86], [.165, 2.5], [.19, 3.14]]],
      [[[-.14, 1.86], [-.14, 2.5], [-.15, 3.15]], [[.14, 1.86], [.24, 2.47], [.24, 3.12]]],
      [[[-.14, 1.86], [-.21, 2.48], [-.28, 3.11]], [[.14, 1.86], [.14, 2.5], [.12, 3.15]]]][o.pose || 0];
    LEGS.forEach(([a, k, f], i) => {
      const d = i ? 1 : -1, sl = bare || shorts, c = sl ? sk : o.pn;
      u += frJoin([[leg(a, sl ? .095 : .12, k, sl ? .058 : .082), c], [leg(k, sl ? .06 : .082, f, sl ? .037 : .058), c]]);
      if (shorts) u += frJoin([[leg(a, .12, [a[0] + (k[0] - a[0]) * .7, a[1] + (k[1] - a[1]) * .7], .09), o.pn]]);
      u += crease(k[0], k[1] + .02, .045, sl ? .025 : .01, sl ? .03 : .015) + shoe(f, d);
    });
    if (!bare) u += P([[-.27, 1.76], [.27, 1.76], [.25, 2.02], [0, 1.94], [-.25, 2.02]], o.pn, '');
    if (low === 'skirt' && !dress && !HEM[top]) u += P([[-.3, 1.76], [.3, 1.76], [.4, 2.42], [-.4, 2.42]], o.pn);
  }
  const KNEE = 2.13, lap = () => {                       // сидящие: голени за коленями, колени ближе к зрителю
    [-1, 1].forEach(d => {
      const k = [d * .2, KNEE], f = [d * .21, 2.63], c = bare || shorts ? sk : o.pn;
      u += frJoin([[leg(k, bare || shorts ? .07 : .09, f, bare || shorts ? .042 : .062), c]]) + shoe(f, d);
    });
    u += P([[-.3, 1.77], [.3, 1.77], [.28, 2.02], [-.28, 2.02]], legC, '');
    [-1, 1].forEach(d => {
      u += frJoin([[leg([d * .16, 1.9], .1, [d * .22, KNEE], .118), legC]]);
      u += `<ellipse cx="${X(d * .22 / bd)}" cy="${Y(KNEE - .015)}" rx="${(.065 * w).toFixed(1)}" ry="${(.042 * h).toFixed(1)}" fill="rgba(255,255,255,.17)"/>` +
        crease(d * .22, KNEE + .055, .075, .03, .032);
    });
    if (low === 'skirt' && !dress && !HEM[top]) u += `<path d="M${xy([-.3, 1.76])}L${xy([.3, 1.76])}L${xy([.35, 2.14])}Q${xy([.2, 2.31])} ${xy([.02, 2.17])}L${xy([-.02, 2.17])}Q${xy([-.2, 2.31])} ${xy([-.35, 2.14])}Z" fill="${o.pn}" ${st}/>`;
  };
  if (sit) lap();

  // ── телосложение и туловище
  const kid = o.face.age === 'child', fem = !kid && o.face.g === 'f', male = !kid && !fem;
  const T = fem ? { sx: .34, ws: .21, hp: .35, ar: .07, el: .052, wr: .033, hd: .92, nk: .09 } : male ? { sx: .43, ws: .31, hp: .3, ar: .098, el: .07, wr: .046, hd: 1.17, nk: .14 }
    : { sx: .36, ws: .27, hp: .31, ar: .08, el: .057, wr: .038, hd: 1, nk: .1 };
  const bot = mode === 'bust' ? 1.95 : 1.9, short = top === 'tee' || dress;
  const list = FR_POSES[table ? 'table' : mode], names = list[(o.arm || 0) % list.length].split(' ');
  if (o.flip) names.reverse();
  const pose = { '-1': names[0], 1: names[1] };
  const arms = [-1, 1].map(d => {
    const n = pose[d], [ex, ey, hx, hy] = FR_ARM[n], wide = T.sx * bd - .39;
    const a = [d * (T.sx * bd - T.ar), 1.08], b = [d * (ex + wide), ey], c = [d * (hx + (hx > .3 ? wide : 0)), hy];
    return { d, n, c, B: pt(b), tube: frTube(pt(a), pt(b), pt(c), T.ar * w, T.el * w, T.wr * w) };
  });
  const under = q => `<path d="${q}" fill="none" stroke="rgba(0,0,0,.34)" stroke-width="1.5"/>`;
  const pack = stand && o.bag === 3 && !o.nat, bw = T.sx * bd + .06;
  if (pack) u += `<rect x="${(cx - bw * w).toFixed(1)}" y="${Y(.98)}" width="${(2 * bw * w).toFixed(1)}" height="${(.68 * h).toFixed(1)}" rx="${(.16 * w).toFixed(1)}" fill="#46566b" ${st}/>`;
  for (const m of arms) u += under(m.tube.shape()) + (m.n === 'bk' ? `<path d="${m.tube.shape()}" fill="${short ? sk : o.sh}"/>` : '');
  u += `<path d="M${xy([-T.nk, .84])}L${xy([T.nk, .84])}Q${xy([T.sx * .84, .9])} ${xy([T.sx, 1.1])}L${xy([T.ws, 1.55])}L${xy([T.hp, bot])}L${xy([-T.hp, bot])}L${xy([-T.ws, 1.55])}L${xy([-T.sx, 1.1])}Q${xy([-T.sx * .84, .9])} ${xy([-T.nk, .84])}Z" fill="${o.sh}" ${st}/>`;
  if (fem) u += S(`M${xy([-.2, 1.24])}Q${xy([-.12, 1.38])} ${xy([-.02, 1.27])}M${xy([.02, 1.27])}Q${xy([.12, 1.38])} ${xy([.2, 1.24])}`, 'rgba(0,0,0,.2)', .018);
  if (hem) {
    const wd = top === 'boubou' ? .52 : .43;
    u += P([[-.28, 1.55], [.28, 1.55], [wd, hem], [-wd, hem]], o.sh);
    if (sit) [-1, 1].forEach(d => u += crease(d * .2, 2.14, .08, .06, .05));      // колени проступают под подолом
  }
  const belt = (y, c = o.c2) => R(-.29, y, .58, .09, c);
  if (dress) u += belt(1.52);
  if (top === 'coat' || top === 'scarf') u += Ln(0, 1.1, 0, len - .05, 'rgba(0,0,0,.3)', .02) + belt(1.62);
  if (top === 'stripes') for (const y of [1.08, 1.3, 1.52, 1.74]) u += Ln(-.26, y, .26, y, o.c2, .08);
  if (top === 'jacket') u += R(-.11, .95, .22, .93, o.c2, 0, '') + Ln(-.11, 1, -.11, 1.86, 'rgba(0,0,0,.35)', .025) + Ln(.11, 1, .11, 1.86, 'rgba(0,0,0,.35)', .025);
  if (top === 'hoodie') u += P([[-.18, 1.48], [.18, 1.48], [.25, 1.8], [-.25, 1.8]], 'rgba(0,0,0,.16)', '');
  if (top === 'shirt' || top === 'kurta') { u += Ln(0, 1, 0, 1.84, 'rgba(0,0,0,.25)', .015); for (const y of [1.14, 1.36, 1.58]) u += C(0, y, .025, o.c2); }
  if (top === 'suit' && fem) u += P([[-.12, .93], [.12, .93], [0, 1.4]], '#f4f1ea', '');
  if (top === 'suit' && !fem) u += P([[-.15, .95], [.15, .95], [0, 1.55]], '#f4f1ea', '') + P([[-.045, 1], [.045, 1], [.07, 1.45], [0, 1.58], [-.07, 1.45]], o.c2, '');
  if (top === 'sport') u += Ln(0, 1, 0, 1.86, 'rgba(0,0,0,.35)', .02) + belt(1.78);
  if (top === 'vyshiv') u += Ln(0, .98, 0, 1.6, o.c2, .1, 'stroke-dasharray="2 2"') + belt(1.6) + Ln(-.29, 1.86, .29, 1.86, o.c2, .06, 'stroke-dasharray="3 2"');
  if (top === 'cherkeska') { u += belt(1.6, '#15151a') + C(0, 1.645, .05, o.c2); for (const d of [-1, 1]) for (let i = 0; i < 4; i++) u += Ln(d * (.08 + i * .065), 1.14, d * (.08 + i * .065), 1.36, o.c2, .035); }
  if (top === 'chapan') { for (const x of [-.22, -.08, .08, .22]) u += Ln(x, 1, x * 1.5, len - .06, o.c2, .035); u += belt(1.62, '#2f3b52'); }
  if (top === 'mandarin') for (const y of [1.08, 1.28, 1.48]) u += Ln(-.08, y, .08, y, o.c2, .035) + C(0, y, .03, o.c2);
  if (top === 'sari') u += P([[-.34, 1.78], [.12, .9], [.36, 1.02], [-.16, 1.92], [-.34, Math.min(2.3, len)]], o.c2) + (hem ? Ln(-.38, hem - .08, .38, hem - .08, o.c2, .07) : '');
  if (top === 'ornament') u += (hem ? Ln(-.37, hem - .1, .37, hem - .1, o.c2, .08, 'stroke-dasharray="3 2"') : '') + belt(1.58) + Ln(0, 1, 0, 1.55, o.c2, .06, 'stroke-dasharray="2 2"');
  if (top === 'thobe') u += Ln(0, 1, 0, 1.6, 'rgba(0,0,0,.25)', .02);
  if (top === 'boubou') for (const [x, y] of [[-.2, 1.3], [.2, 1.3], [0, 1.65], [-.25, 2.05], [.25, 2.05], [0, 2.4]]) u += C(x, Math.min(y, len - .15), .065, o.c2);

  if (pack) for (const d of [-1, 1]) {
    const q = `M${xy([d * .15, .9])}Q${xy([d * .25, 1.02])} ${xy([d * .22, 1.3])}Q${xy([d * .21, 1.48])} ${xy([d * T.sx * .86, 1.54])}`;
    u += S(q, '#27313f', .085) + S(q, '#46566b', .055) + R(d * .22 - .035, 1.3, .07, .05, '#27313f', .01, '');
  }
  if (o.bag === 2 && !o.nat && (stand || sit)) {
    const q = `M${xy([-T.sx * .7, .95])}Q${xy([-.02, 1.3])} ${xy([T.ws, 1.66])}`;
    u += S(q, '#4a2f20', .06) + S(q, '#7a5138', .032) + R(T.ws - .14, 1.6, .28, .3, '#8a5a3c', .06) + R(T.ws - .14, 1.6, .28, .11, '#7a4c30', .05);
  }

  // ── руки: цельная заливка поверх одежды, края только там, где рука лежит на теле
  const hands = {};
  let over = '';
  for (const m of arms) {
    const { d, n, c, B, tube } = m, c0 = pt(c), col = short ? sk : o.sh, E = q => `<path d="${q}" fill="none" stroke="rgba(0,0,0,.3)" stroke-width="1"/>`;
    hands[d] = c0;
    if (n === 'bk') continue;                            // руки за спиной — уже под туловищем
    const L0 = +tube.L[4].split(',')[0], R0 = +tube.R[4].split(',')[0], inner = Math.abs(L0 - cx) < Math.abs(R0 - cx) ? tube.L : tube.R;
    const fill = (i = 0) => `<path d="${tube.shape(i)}" fill="${col}"/>` + E(tube.line(tube.L, 15, tube.n)) + E(tube.line(tube.R, 15, tube.n)) +
      (short ? '' : `<path d="${tube.shape(tube.n - 1)}" fill="rgba(0,0,0,.2)"/>`);
    u += fill() + E(tube.line(inner, 2, 6));
    if (short) u += `<path d="${tube.shape(0, 4)}" fill="${o.sh}"/>` + E('M' + tube.L[4] + 'L' + tube.R[4]);
    let g = '';
    if (n !== 'pk') g += frHand(c0, n === 'kn' ? Math.PI / 2 : Math.atan2(c0[1] - B[1], c0[0] - B[0]), -d, w * T.hd, sk);
    else g += Ln(c[0] - .07, c[1] - .02, c[0] + .07, c[1] + .02, 'rgba(0,0,0,.45)', .025);   // край кармана
    const box = (dx, dy, bw, bh, f) => `<rect x="${(c0[0] + dx * w).toFixed(1)}" y="${(c0[1] + dy * h).toFixed(1)}" width="${(bw * w).toFixed(1)}" height="${(bh * h).toFixed(1)}" rx="2" fill="${f}" ${st}/>`;
    const X0 = v => (c0[0] + v * w).toFixed(1), Y0 = v => (c0[1] + v * h).toFixed(1);
    if (n === 'ph' || n === 'ear') g += box(-.06, -.15, .12, .2, '#1d2733') + box(-.045, -.125, .09, .14, '#7fb6d9') +
      `<circle cx="${X0(0)}" cy="${Y0(.033)}" r="${(w * .011).toFixed(1)}" fill="#c9d2dc"/>`;
    if (n === 'cup') g +=   // кружка: ручка, сужающийся корпус, кофе и пар
      `<path d="M${X0(.055)},${Y0(-.085)}C${X0(.14)},${Y0(-.095)} ${X0(.135)},${Y0(.005)} ${X0(.045)},${Y0(-.005)}" fill="none" stroke="#c0392b" stroke-width="${(w * .028).toFixed(1)}"/>` +
      `<path d="M${X0(-.07)},${Y0(-.12)}L${X0(.07)},${Y0(-.12)}L${X0(.052)},${Y0(.03)}Q${X0(0)},${Y0(.055)} ${X0(-.052)},${Y0(.03)}Z" fill="#d9534f" ${st}/>` +
      `<ellipse cx="${X0(0)}" cy="${Y0(-.12)}" rx="${(w * .07).toFixed(1)}" ry="${(h * .018).toFixed(1)}" fill="#5a3420" stroke="#f4f1ea" stroke-width="1.5"/>` +
      `<path d="M${X0(-.025)},${Y0(-.155)}q${(w * .03).toFixed(1)},${(-h * .03).toFixed(1)} 0,${(-h * .06).toFixed(1)}M${X0(.03)},${Y0(-.155)}q${(w * .03).toFixed(1)},${(-h * .03).toFixed(1)} 0,${(-h * .06).toFixed(1)}" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="1.5" stroke-linecap="round"/>`;
    if (n === 'ear') over += fill(10) + g; else if (table) front += fill(10) + g; else u += g;
  }

  if (pose[1] === 'book') {
    const [bx, by] = pt([0, 1.34]), book = `<rect x="${(bx - w * .24).toFixed(1)}" y="${by.toFixed(1)}" width="${(w * .48).toFixed(1)}" height="${(h * .2).toFixed(1)}" rx="2" fill="${o.c2}" ${st}/>` +
      `<path d="M${bx},${by}v${(h * .2).toFixed(1)}" stroke="rgba(0,0,0,.4)"/>`;
    if (table) front += book; else u += book;
  }

  // ── детали у шеи и сумки
  if (top === 'tee' || dress) v += P([[-.1, .855], [0, .99], [.1, .855]], sk, '');
  if (top === 'shirt' || top === 'coat') v += P([[-.16, .86], [-.03, 1.04], [0, .9]], o.c2) + P([[.16, .86], [.03, 1.04], [0, .9]], o.c2);
  if (top === 'jacket') v += P([[-.2, .9], [-.11, 1.28], [-.04, .92]], o.sh) + P([[.2, .9], [.11, 1.28], [.04, .92]], o.sh);
  if (top === 'hoodie') v += Ln(-.06, .93, -.07, 1.27, '#f4f1ea', .025) + Ln(.06, .93, .07, 1.27, '#f4f1ea', .025);
  if (top === 'scarf') v += R(-.2, .86, .4, .16, o.c2, .08) + P([[.04, .95], [.17, .95], [.2, 1.55], [.03, 1.56]], o.c2) +
    [.045, .08, .115, .15, .185].map(x => Ln(x, 1.555, x, 1.64, o.c2, .022)).join('') + Ln(.035, 1.45, .195, 1.44, 'rgba(0,0,0,.25)', .025);
  if (o.bag === 1) {
    if (stand && pose[cx < 180 ? 1 : -1] === 'd') {                             // сумка висит на ручке в кисти
      const [hx, hy] = hands[cx < 180 ? 1 : -1], bw = w * .34;
      u += `<path d="M${hx - bw * .28},${hy + h * .24}Q${hx},${hy - h * .06} ${hx + bw * .28},${hy + h * .24}" fill="none" stroke="#7d2e2c" stroke-width="2"/>` +
        `<rect x="${(hx - bw / 2).toFixed(1)}" y="${(hy + h * .22).toFixed(1)}" width="${bw.toFixed(1)}" height="${(h * .25).toFixed(1)}" rx="3" fill="#d9534f" ${st}/>`;
    } else if (sit) u += R(.3, 2.42, .26, .33, '#d9534f', .03) + Ln(.37, 2.42, .37, 2.3, '#555', .025) + Ln(.49, 2.42, .49, 2.3, '#555', .025);   // чемодан на полу
  }
  return [u, v, front, over];
}
// сцена: mode = 'plain' | 'pick' (кликабельные лица) | массив классов результата
function frScene(sc, items, L, mode) {
  const { W, H, w, h } = L, sit = sc === 'lounge', stand = FR_FULL.includes(sc);
  const R = (x, y, wd, ht, fill, r = 0, ex = '') => `<rect x="${x}" y="${y}" width="${wd}" height="${ht}" rx="${r}" fill="${fill}" ${ex}/>`;
  const Ln = (x1, y1, x2, y2, c, t) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${t}" stroke-linecap="round"/>`;
  const E = (x, y, rx, ry, fill, ex = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${ex}/>`;
  const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  // линия пола: чуть выше ног самого дальнего ряда, чтобы все стояли на полу
  const G = 28 + h * (sit ? 2.75 - .6 : FR_FOOT - .62);
  let bg = R(0, 0, W, H, { cinema: '#161a26', concert: '#1a1030', table: '#efe0c6', market: '#e6ebf0', lounge: '#dfe7ee', plane: '#e9e6df',
    escalator: '#d8d4cc', metro: '#cfd6d9', crossing: '#bfe0f2', busstop: '#cfe3d5' }[sc]), body = '';
  if (sc === 'cinema') bg += E(180, 0, 190, 46, '#8fb3ff', 'opacity=".28"');
  if (sc === 'concert') bg += [[40, '#ff4f9a'], [150, '#4fd1ff'], [260, '#ffd24f']].map(([x, c]) => `<polygon points="${x},0 ${x + 40},0 ${x + 90},${H} ${x - 50},${H}" fill="${c}" opacity=".14"/>`).join('');
  if (sc === 'table') bg += many(15, i => `<circle cx="${12 + i * 24}" cy="${9 + 4 * Math.sin(i)}" r="4.5" fill="${['#d9534f', '#e8b53a', '#4f9d69', '#4a7fc1'][i % 4]}"/>`);
  if (sc === 'market') {
    bg += many(3, t => { const by = 8 + (t + 1) * (G - 14) / 3;
      return R(0, by - 4, W, 4, '#9aa5ae') + many(24, i => { const ph = 14 + ((i * 5 + t) % 3) * 4; return R(i * 15 + 3, by - 4 - ph, 10 + ((i * 7 + t * 3) % 4) * 3, ph, ['#d9534f', '#e8b53a', '#4f9d69', '#4a7fc1', '#8c6bb1', '#e07b39', '#f2f2f2'][(i * 3 + t * 2) % 7], 2); }); }) +
      R(0, G, W, H - G, '#c9d2d9') + many(9, i => Ln(i * 45, G, (i * 45 - 180) * 1.8 + 180, H, '#b3bec7', 1.5));
  }
  if (sit) bg += R(12, 8, 336, G - 16, '#9fcdee', 4) + `<path d="M70,62q10,-12 40,-12h120q30,2 40,16q-10,8 -40,8h-120q-30,-2 -40,-12zM150,66l-46,38h24l70,-36zM248,54l20,-30h14l-8,32z" fill="#fff"/>` +
    many(6, i => R(12 + i * 67, 8, 3, G - 16, '#7d8b97')) + R(246, G - 52, 104, 44, '#1f2a36', 4) + many(4, i => R(254, G - 45 + i * 9, 88 - i * 9, 3, '#ffd24f')) + R(0, G, W, H - G, '#b9b4ab') + R(0, G, W, 3, '#8f8a82');
  if (sc === 'plane') bg += R(0, 0, W, 22, '#cfcac0') + many(L.rows, r => [-4, 346].map(x => R(x, 46 + r * L.dy, 18, 30, '#8cc4ec', 9, 'stroke="#aaa49a" stroke-width="3"')).join(''));
  if (sc === 'escalator') bg += many(8, i => Ln(0, i * H / 7 - 60, W, i * H / 7 + 90, '#c3beb3', 10)) + R(14, 12, 60, 34, '#3b6ea8', 4) + R(96, 12, 40, 34, '#d9534f', 4);
  if (sc === 'metro') bg += R(0, 0, W, 14, '#8b979e') + many(3, i => R(14 + i * 118, 30, 96, G * .5, '#27313d', 10, 'stroke="#7b8890" stroke-width="4"') + Ln(30 + i * 118, 30 + G * .2, 92 + i * 118, 30 + G * .2, '#ffd98a', 2)) +
    R(0, G, W, H - G, '#8f979d') + R(0, G, W, 3, '#6d757b') + Ln(0, 22, W, 22, '#e8b53a', 4) + [62, 298].map(x => Ln(x, 22, x, G + h * .9, '#e8b53a', 5) + E(x, G + h * .9, 9, 3, '#6d757b')).join('');
  if (sc === 'crossing') bg += many(6, i => { const bh = G * (.45 + ((i * 3) % 4) * .1), top = G - bh; return R(i * 60, top, 56, bh, ['#c98f6b', '#a7b0bb', '#d9c28f'][i % 3]) + many(6, k => R(i * 60 + 9 + (k % 2) * 24, top + 8 + Math.floor(k / 2) * 20, 14, 11, '#5f7f99')); }) +
    R(0, G, W, H - G, '#5b6068') + many(Math.ceil((H - G) / 34), i => R(20, G + 8 + i * 34, 320, 16, '#e8e8e4')) + R(340, G - 100, 14, 40, '#222', 4) + `<circle cx="347" cy="${G - 71}" r="5" fill="#35d06a"/>` + R(345, G - 60, 4, 80, '#333');
  if (sc === 'busstop') bg += R(0, G, W, H - G, '#b4aea4') + R(0, G, W, 3, '#8d877d') + R(14, 16, 290, G - 8, 'rgba(180,215,235,.55)', 4, 'stroke="#56636d" stroke-width="4"') + R(6, 8, 310, 14, '#3f4b55', 5) +
    many(3, i => Ln(90 + i * 72, 22, 90 + i * 72, G + 8, '#56636d', 3)) + Ln(340, 30, 340, G + 22, '#56636d', 5) + E(340, G + 23, 10, 3, '#56636d') + R(322, 18, 34, 30, '#2f6fbf', 6) + R(328, 25, 22, 13, '#fff', 3);

  for (let r = 0; r < L.rows; r++) {
    const ry = 28 + r * L.dy, last = r === L.rows - 1, row = items.map((o, i) => [o, i]).filter(([, i]) => Math.floor(i / L.cols) === r).map(p => p[0]);
    const off = r % 2 ? w / 2 : 0, x0 = (W - (L.cols + .5) * w) / 2 + off;
    let front = '', bodies = '', heads = '', tops = '';
    if (sc === 'escalator') {   // лестница под рядом: проступь под каждым местом, снизу сплошной бок
      const sy = c => ry + h * FR_FOOT + c * L.slope, cs = Array.from({ length: L.cols + 4 }, (_, i) => i - 2);
      const d = 'M' + cs.map(c => `${x0 + c * w},${sy(c)}L${x0 + (c + 1) * w},${sy(c)}`).join('L') +
        `L${x0 + (L.cols + 2) * w},${sy(L.cols + 1) + h * .62}L${x0 - 2 * w},${sy(-2) + h * .62}Z`;
      body += `<path d="${d}" fill="#8d949c" stroke="#5c626a" stroke-width="1.2"/>` + cs.map(c => Ln(x0 + c * w + 1, sy(c) + 2, x0 + (c + 1) * w - 1, sy(c) + 2, '#e8c33a', 2.5)).join('');
    }
    row.forEach(o => {
      const wi = w * o.s, hi = h * o.s, cx = o.x + wi / 2;
      if (sc === 'plane') body += R(cx - w * .48, ry, w * .96, h * 1.8, '#3d5a80', 14) + R(cx - w * .3, ry + h * .05, w * .6, h * .2, '#e8e4da', 6);
      if (sc === 'cinema') body += R(cx - w * .46, ry + h * .72, w * .92, h * 1.3, '#7d2a3b', 12, 'stroke="#56202c" stroke-width="1.5"');
      if (sc === 'table') body += R(cx - w * .4, ry + h * .75, w * .8, h, '#8a5a3c', 10, 'stroke="#5e3b26" stroke-width="1.5"');
      if (sit) {      // кресло стоит на полу и не зависит от роста сидящего
        const sy = ry + h * FR_SEAT, fl = ry + h * 2.75, leg = k => Ln(cx + w * k, sy + h * .15, cx + w * k, fl, '#6d7680', 3.5);
        body += E(cx, fl, w * .56, h * .06, 'rgba(0,0,0,.18)') + leg(-.44) + leg(.44) + R(cx - w * .48, ry + h * .78, w * .96, h * 1.2, '#4a6274', 10) +
          R(cx - w * .52, sy, w * 1.04, h * .17, '#33424f', 4);
      }
      const [u, v, f, t] = frFig(o, wi, hi, stand ? 'stand' : sit ? 'sit' : 'bust', sc === 'table');
      bodies += u; heads += frSvg(o.face, wi, o) + v; tops += t; front += f;
    });
    body += bodies + heads + tops;
    const bottom = y => last ? H : y;
    if (sc === 'cinema') {       // спинки переднего ряда и подлокотники
      const t = ry + h * 1.55;
      body += R(0, t, W, bottom(t + h * .6) - t, '#6b2433', 8) + R(0, t, W, 3, '#8c3345') + many(L.cols + 2, i => R(x0 + (i - 1) * w - 3, t - 5, 6, h * .4, '#4d1a26', 3));
    }
    if (sc === 'concert') {      // тёмная толпа и ограждение перед сценой
      const t = ry + h * 1.72;
      body += R(0, t, W, H - t, '#140d26');
      if (last) body += Ln(0, t, W, t, '#aab3bf', 5) + many(19, i => Ln(i * 20 + 4, t, i * 20 + 4, H, '#6d7680', 3));
    }
    if (sc === 'plane') {        // спинки кресел следующего ряда
      const t = ry + h * 1.55;
      body += R(0, t, W, bottom(t + h * .45) - t, '#2f476a', 8) + many(L.cols + 2, i => R(x0 + (i - 1) * w - 1.5, t, 3, bottom(t + h * .45) - t, '#1f3354')) +
        row.map(o => [-.47, .47].map(k => R(o.x + w * o.s / 2 + w * o.s * k - 6, ry + h * 1.48, 12, 7, '#9aa3b2', 3)).join('')).join('');
    }
    if (sc === 'table') {        // стол: столешница, скатерть, посуда — и руки на столе
      const t = ry + h * 1.47, end = bottom(ry + h * 2.05);
      body += R(0, t, W, h * .2, '#d8cbb4') + R(0, t + h * .2, W, end - t - h * .2, '#a9362f') + R(0, t + h * .2, W, 3, '#7f241f') +
        many(L.cols + 1, i => { const px = x0 + i * w; return E(px, t + h * .1, w * .14, h * .055, '#fff', 'stroke="#c9bfae"') + E(px, t + h * .1, w * .07, h * .028, ['#e8b53a', '#4f9d69', '#e07b39'][i % 3]); }) + front;
    }
    if (sc === 'escalator') {    // балюстрада с поручнем перед рядом
      const ya = ry + h * 2.12 - (x0 + w / 2) / w * L.slope, yb = ya + W / w * L.slope;
      body += `<polygon points="0,${ya} ${W},${yb} ${W},${yb + h * 1.02} 0,${ya + h * 1.02}" fill="#bcd6e6" opacity=".22"/>` +
        many(5, i => Ln(20 + i * 80, ya + (yb - ya) * (20 + i * 80) / W, 20 + i * 80, ya + (yb - ya) * (20 + i * 80) / W + h * 1.02, '#8d949c', 2)) + Ln(0, ya, W, yb, '#2b2b33', 5);
    }
  }
  const hits = mode === 'plain' ? '' : items.map((o, i) => {
    const pick = mode === 'pick', cls = Array.isArray(mode) ? (mode[i] || '') : '', wi = w * o.s, hi = h * o.s;
    return `<ellipse ${pick ? `id="fr-h${i}" tabindex="0" role="button" aria-label="Лицо ${i + 1}" aria-pressed="false" onclick="frTog(${i})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();frTog(${i})}"` : ''} class="fr-hit ${cls}" ` +
      `cx="${(o.x + wi * .5).toFixed(1)}" cy="${(o.y + hi * .45).toFixed(1)}" rx="${(wi * .44).toFixed(1)}" ry="${(hi * .417).toFixed(1)}"/>`;   // овал вокруг головы
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Люди: ${FR_SCN[sc]}">${bg}${body}${hits}</svg>`;
}

// носы: тень объёма, линии спинки и крыльев, ноздри [смещение, высота], блик на кончике
const FR_NOSES = {
  long: ['M97,104C96,118 93,131 90,138Q85,146 94,148Q97,151 100,151Q103,151 106,148Q115,146 110,138C107,131 104,118 103,104Z',
    'M97,108C96,120 94,130 92,136M92,138Q85,143 90,148Q94,150 96,147Q100,154 104,147Q106,150 110,148Q115,143 108,138', 6, 147, 141],
  hook: ['M95,104C97,115 97,126 95,136Q85,141 90,148Q95,149 96,148Q100,156 104,148Q112,150 112,143Q112,138 106,135C105,130 112,121 104,112Q101,108 101,104Z',
    'M101,105C102,112 112,118 107,127Q105,132 108,137M94,138Q86,143 90,148Q95,150 96,147Q100,157 104,147Q107,150 111,147Q115,142 107,137', 6.5, 147, 142],
  snub: ['M98,113C97,123 94,128 92,132Q87,140 94,141Q100,137 106,141Q113,140 108,132C106,128 103,123 102,113Z',
    'M97,115Q96,125 94,129M93,132Q86,139 93,141Q96,142 97,139Q100,136 103,139Q104,142 107,141Q114,139 107,132', 5.5, 139, 132],
  bulb: ['M97,108C97,122 93,128 90,134Q82,143 90,147Q95,149 96,146Q100,152 104,146Q105,149 110,147Q118,143 110,134C107,128 103,122 103,108Z',
    'M97,112Q97,123 94,129M93,139C90,128 110,128 107,139M91,135Q82,143 90,147Q94,149 96,146Q100,152 104,146Q106,149 110,147Q118,143 109,135', 8, 144.5, 137],
  broad: ['M96,107C96,122 93,130 90,137Q83,143 89,147Q94,149 96,146Q100,150 104,146Q106,149 111,147Q117,143 110,137C107,130 104,122 104,107Z',
    'M96,111C96,124 94,130 92,135M91,137Q83,143 89,147Q94,149 96,146Q100,150 104,146Q106,149 111,147Q117,143 109,137', 7.5, 145.5, 140] };
function frNose(f, k) {
  const kind = f.nose === 'small' ? 'snub' : f.nose !== 'wide' ? f.nose : (FR_OPT.shape.indexOf(f.shape) + FR_OPT.eyeG.indexOf(f.eyeG)) % 2 ? 'bulb' : 'broad';
  const [, line, nx, ny, tip] = FR_NOSES[kind];
  // без замкнутого контура: спинка вырастает из брови и проявляется книзу — нос часть лица, а не накладка
  const cut = line.indexOf('M', 1), wings = line.slice(cut), [, x0, y0, rest] = line.slice(0, cut).match(/^M(\d+),(\d+)(.*)$/);
  const x = +x0, bridge = `M${x < 100 ? x - 5 : x + 5},99Q${x},101 ${x},${y0}${rest}`, id = 'frn' + (++FR_UID);
  const L = 'fill="none" stroke-linecap="round" stroke-linejoin="round"';
  return `<g transform="translate(100 128) scale(${k}) translate(-100 -128)">` +
    `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="99" x2="0" y2="140"><stop offset="0" stop-color="#5f2d19" stop-opacity="0"/><stop offset="1" stop-color="#5f2d19" stop-opacity=".55"/></linearGradient>` +
    `<path d="${bridge}" ${L} stroke="url(#${id})" stroke-width="7" opacity=".22"/><path d="${bridge}" ${L} stroke="url(#${id})" stroke-width="1.8"/>` +
    `<ellipse cx="100" cy="${ny + 4}" rx="${nx + 5}" ry="3.5" fill="rgba(110,50,25,.11)"/><ellipse cx="100" cy="${tip}" rx="3.5" ry="4" fill="rgba(255,255,255,.14)"/>` +
    `<path d="${wings}" ${L} stroke="rgba(95,45,25,.5)" stroke-width="1.8"/>` +
    [-nx, nx].map(d => `<ellipse cx="${100 + d}" cy="${ny}" rx="2.5" ry="1.3" fill="rgba(70,25,15,.55)"/>`).join('') + '</g>';
}

// фасоны усов: щёточка, густые «моржовые», закрученные, аккуратные
const FR_MUST = [
  'M0,1C7,-3 18,0 23,8Q25,12 28,14Q17,16 9,13Q3,10 0,12Q-3,10 -9,13Q-17,16 -28,14Q-25,12 -23,8C-18,0 -7,-3 0,1Z',
  'M0,0C11,-4 25,1 30,15Q22,13 18,16Q12,12 8,15Q4,11 0,13Q-4,11 -8,15Q-12,12 -18,16Q-22,13 -30,15C-25,1 -11,-4 0,0Z',
  'M0,2C6,-3 16,0 22,7Q29,12 35,8Q40,4 36,1Q45,0 44,8C42,18 28,19 17,14Q7,10 0,12Q-7,10 -17,14C-28,19 -42,18 -44,8Q-45,0 -36,1Q-40,4 -35,8Q-29,12 -22,7C-16,0 -6,-3 0,2Z',
  'M0,3Q5,0 11,3Q18,6 24,13Q13,9 0,10Q-13,9 -24,13Q-18,6 -11,3Q-5,0 0,3Z'];
// фасон выводится из черт лица: у человека он всегда один и тот же
function frMustache(f, color) {
  const n = (FR_OPT.nose.indexOf(f.nose) + FR_OPT.shape.indexOf(f.shape) + FR_OPT.eyeG.indexOf(f.eyeG)) % 4;
  const top = { small: 148, wide: 151, long: 153, hook: 154 }[f.nose];   // вплотную под носом
  return `<g transform="translate(100 ${top})"><path d="${FR_MUST[(n + 4) % 4]}" fill="${color}" stroke="rgba(0,0,0,.3)" stroke-width="1"/>` +
    `<path d="M-2,3Q-9,4 -17,11M-3,6Q-6,7 -9,10M-8,2Q-16,4 -21,11M2,3Q9,4 17,11M3,6Q6,7 9,10M8,2Q16,4 21,11" fill="none" stroke="rgba(255,255,255,${n === 3 ? 0 : .26})" stroke-width="1" stroke-linecap="round"/></g>`;
}

// лицо персоны или «двойника»
const frPic = (o, w) => frSvg(o.face, w);

/* ───────── Рисование лица (SVG) ───────── */
const FR_PATH = {
  oval:   'M100,40C140,40 152,80 152,115C152,155 130,190 100,190C70,190 48,155 48,115C48,80 60,40 100,40Z',
  round:  'M100,45C150,45 158,90 158,120C158,160 135,188 100,188C65,188 42,160 42,120C42,90 50,45 100,45Z',
  square: 'M100,42C145,42 152,60 152,90L152,140C152,170 135,188 100,188C65,188 48,170 48,140L48,90C48,60 55,42 100,42Z',
  long:   'M100,35C132,35 144,70 144,110C144,160 125,198 100,198C75,198 56,160 56,110C56,70 68,35 100,35Z',
  heart:  'M100,42C150,42 156,80 154,105C152,140 125,186 100,194C75,186 48,140 46,105C44,80 50,42 100,42Z'
};
const FR_HW = { oval: 52, round: 58, square: 52, long: 44, heart: 54 };
let FR_UID = 0;

/* Разрезы глаз: u/l — высота верхней и нижней половины, t — подъём внешнего уголка,
   w — длина, i — радужка, x — где верхнее веко выше всего (+ к внешнему уголку), c — складка века */
const FR_EYE = {
  wide:    { u: 1.85, l: 1.45, t: 0,   w: 1.04, i: .86, x: 0,  c: 1, min: 6 },   // широко открытые
  open:    { u: 1.5,  l: 1.2,  t: 0,   w: 1,    i: .76, x: 0,  c: 1 },   // открытые
  almond:  { u: 1.15, l: .9,   t: 1,   w: 1.12, i: .66, x: 2,  c: 1 },   // миндалевидные
  sharp:   { u: 1.05, l: .9,   t: 1,   w: 1.1,  i: .66, x: 1,  c: 1 },   // с прищуром
  deep:    { u: .9,   l: .85,  t: 0,   w: 1.05, i: .62, x: -1, c: 2 },   // глубоко посаженные
  soft:    { u: 1.25, l: 1,    t: -2,  w: 1.05, i: .72, x: -2, c: 1 },   // с опущенными уголками
  mono:    { u: .9,   l: .75,  t: 3.5, w: 1.1,  i: .62, x: 2,  c: 0 },   // без складки века
  monoBig: { u: 1.15, l: .9,   t: 2.5, w: 1.05, i: .68, x: 1,  c: 0 },
  old:     { u: .85,  l: .8,   t: -2,  w: 1,    i: .6,  x: -1, c: 2 },   // нависшее веко
  child:   { u: 1.65, l: 1.35, t: 0,   w: .98,  i: .9,  x: 0,  c: 1 }
};
const FR_EYE_BY = { north: ['wide', 'open', 'deep', 'wide'], medit: ['wide', 'almond', 'open', 'soft'], slav: ['wide', 'open', 'soft', 'wide', 'deep'],
  cauc: ['almond', 'wide', 'deep'], arab: ['wide', 'almond', 'open'], south: ['wide', 'open', 'almond'],
  central: ['open', 'almond', 'wide'], east: ['mono', 'monoBig'], afr: ['wide', 'open', 'soft'] };
/* выбор по чертам лица, а не случайно: у одного человека глаза всегда одни и те же */
function frEye(f) {
  if (f.age === 'child') return FR_EYE.child;
  if (f.age === 'old' && !f.lid) return FR_EYE.old;
  const n = ['shape', 'nose', 'mouth', 'brow', 'hairS'].reduce((h, k) => h * 31 + String(f[k]).split('').reduce((a, c) => a + c.charCodeAt(0), 0), 7);
  const list = f.lid ? ['mono', 'monoBig'] : FR_EYE_BY[f.eth] || FR_EYE_BY.slav;
  return FR_EYE[list[Math.abs(n % 997) % list.length]];
}

function frSvg(f, w, o) {   // o = {x, y, sh}: лицо внутри сцены (без фона, своя одежда)
  const id = 'frc' + (++FR_UID), hc = f.hairC, sk = f.skin, hw = FR_HW[f.shape];
  const kid = f.age === 'child', fem = !kid && f.g === 'f', male = !kid && !fem;
  // челюсть: у женщин сужается к подбородку, у мужчин шире
  const jk = fem ? -.17 : male ? .1 : 0, FP = FR_PATH[f.shape].replace(/(\d+),(\d+)/g, (q, x, y) => y > 122 ? `${(100 + (x - 100) * (1 + jk * Math.min(1, (y - 122) / 55))).toFixed(1)},${y}` : q);
  const X = [18, 25, 31][f.eyeG], rx = [6, 8, 10][f.eyeS] * (kid ? 1.15 : 1), ry = [4, 5.5, 7.5][f.eyeS] * (kid ? 1.2 : 1);
  const L = 'fill="none" stroke="rgba(40,20,10,.6)" stroke-linecap="round" stroke-width="2.5"';
  const Lh = 100 - hw - 8, Rh = 100 + hw + 8, bd = f.beard === 'beard';
  let s = (o ? `<svg x="${o.x.toFixed(1)}" y="${o.y.toFixed(1)}" viewBox="0 0 200 240" width="${w.toFixed(1)}" height="${(w * 1.2).toFixed(1)}">`
    : `<svg class="fr-face" viewBox="0 0 200 240" width="${w}" height="${Math.round(w * 1.2)}" role="img" aria-label="Лицо">`) +
    `<defs><clipPath id="${id}"><path d="${FP}"/></clipPath><clipPath id="${id}t"><rect width="200" height="108"/></clipPath></defs>` +
    (o ? '' : '<rect width="200" height="240" fill="#e8eeec"/>');
  // волосы за головой: повторяют ширину головы, ушей не закрывают
  const HB = {
    long: `<path d="M${Lh},112C${Lh - 8},8 ${Rh + 8},8 ${Rh},112C${Rh + 6},150 ${Rh + 10},190 ${Rh + 4},218L${Lh - 4},218C${Lh - 10},190 ${Lh - 6},150 ${Lh},112Z"/>`,
    bob: `<path d="M${Lh},112C${Lh - 8},8 ${Rh + 8},8 ${Rh},112L${Rh + 3},150Q${Rh + 3},162 ${Rh - 9},162L${Lh + 9},162Q${Lh - 3},162 ${Lh - 3},150Z"/>`,
    bun: '<circle cx="100" cy="30" r="17"/>',
    braids: [-1, 1].map(d => [0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="${100 + d * (hw + Math.min(14, i * 6))}" cy="${100 + i * 19}" rx="9" ry="12" stroke="rgba(0,0,0,.3)"/>`).join('') + `<circle cx="${100 + d * (hw + 14)}" cy="212" r="6" fill="#d9534f"/>`).join(''),
    pony: `<path d="M${100 + hw - 10},62C${Rh + 34},50 ${Rh + 30},130 ${Rh + 16},180C${Rh + 6},140 ${Rh + 4},110 ${100 + hw - 8},100Z"/>`,
    dreads: [-1, 1].map(d => [0, 1, 2, 3].map(i => `<path d="M${100 + d * (hw - 30 + i * 8)},${52 + i * 6}Q${100 + d * (hw + 12 + i * 3)},${75 + i * 8} ${100 + d * (hw + 4 + i * 6)},${180 - i * 8}" fill="none" stroke="${hc}" stroke-width="10" stroke-linecap="round" stroke-dasharray="7 9"/>`).join('')).join(''),
    afro: `<circle cx="100" cy="82" r="${hw + 27}"/>`,
    curly: [195, 220, 245, 270, 295, 320, 345].map(a => { const r = a * Math.PI / 180; return `<circle cx="${(100 + (hw + 5) * Math.cos(r)).toFixed(1)}" cy="${(105 + 66 * Math.sin(r)).toFixed(1)}" r="17"/>`; }).join('')
  };
  if (HB[f.hairS] && !(FR_HID.includes(f.head) && f.age !== 'child' && ['bun', 'afro', 'dreads'].includes(f.hairS))) s += `<g fill="${hc}">${HB[f.hairS]}</g>`;
  if (!o) s += '<path d="M20,240C20,206 66,196 100,206C134,196 180,206 180,240Z" fill="#6f8294"/>'.replace(/d="[^"]+"/, fem ? 'd="M38,240C38,214 74,200 100,208C126,200 162,214 162,240Z"' : male ? 'd="M6,240C6,202 62,190 100,205C138,190 194,202 194,240Z"' : '$&');   // в сцене плечи рисует frFig
  const er = f.ears === 'big' ? [12, 17] : [7, 11];
  [-1, 1].forEach(d => s += `<ellipse cx="${100 + d * hw}" cy="118" rx="${er[0]}" ry="${er[1]}" fill="${sk}" stroke="rgba(0,0,0,.2)"/>`);
  if (fem) [-1, 1].forEach(d => s += `<circle cx="${100 + d * (hw + 2)}" cy="${121 + er[1]}" r="4.5" fill="#e8b53a" stroke="rgba(0,0,0,.4)"/>`);
  s += `<rect x="${fem ? 88 : male ? 79 : 85}" y="165" width="${fem ? 24 : male ? 42 : 30}" height="45" fill="${sk}"/><rect x="${fem ? 88 : male ? 79 : 85}" y="165" width="${fem ? 24 : male ? 42 : 30}" height="45" fill="rgba(0,0,0,.12)"/>` +
       `<path d="${FP}" fill="${sk}" stroke="rgba(0,0,0,.2)" stroke-width="1.5"/>`;
  if (bd || f.beard === 'stubble') {
    // бакенбарды от висков → линия по щекам → под носом; борода чуть выступает за контур подбородка
    const a = 100 - hw, b = 100 + hw;
    const edge = `M${a + 8},104C${a + 10},136 ${a + 18},147 78,153Q90,147 100,151Q110,147 122,153C${b - 18},147 ${b - 10},136 ${b - 8},104`;
    const area = `${edge}L200,104L200,240L0,240L0,104Z`;
    const tex = bd   // волоски: светлые и тёмные штрихи
      ? '<path d="M1,1q2,3 0,6M6,4q-2,3 0,6" fill="none" stroke="rgba(255,255,255,.2)"/><path d="M4,0q2,2 0,4M8,5q-1,2 0,4" fill="none" stroke="rgba(0,0,0,.32)"/>'
      : '<path d="M1.5,2h.1M6,1h.1M3.8,5.6h.1M8,7h.1M1,7.8h.1M5.6,3.6h.1" stroke="#2a1d17" stroke-width="1.1" stroke-linecap="round"/>';
    s += `<defs><pattern id="${id}p" width="9" height="9" patternUnits="userSpaceOnUse">${tex}</pattern>` +
      `<clipPath id="${id}b"><path d="${FP}" transform="translate(-6 -7.8) scale(1.06)"/></clipPath></defs>`;
    s += bd
      ? `<g clip-path="url(#${id}b)"><path d="${area}" fill="${hc}"/><path d="${area}" fill="url(#${id}p)"/></g>` +
        `<path d="${edge}" fill="none" stroke="${hc}" stroke-width="7" stroke-dasharray="1.3 2.2" opacity=".75" clip-path="url(#${id})"/>`
      : `<g clip-path="url(#${id})"><path d="${area}" fill="#3a2a22" opacity=".07"/><path d="${area}" fill="url(#${id}p)" opacity=".45"/></g>`;
  }
  if (f.extra === 'freckles')
    [[-30, 128], [-22, 134], [-36, 136], [30, 128], [22, 134], [36, 136]].forEach(p => s += `<circle cx="${100 + p[0]}" cy="${p[1]}" r="1.8" fill="#a0623a"/>`);
  if (f.extra === 'mole') s += '<circle cx="124" cy="140" r="2.6" fill="#3a2418"/>';
  [-1, 1].forEach(d => {
    const cx = 100 + d * X, a = { thin: 1.5, thick: 1.5, arched: 4.5, straight: 0 }[f.brow], bw = { thin: 2, thick: 5.5, arched: 3.5, straight: 3.5 }[f.brow], by = (f.glasses === 'none' ? 96 : 89) + (male ? 3 : -1);
    const B = frEye(f), z = B.min ? Math.max(1, B.min / ry) : 1;   // широко открытые не бывают крошечными
    const E = { ...B, u: B.u * z, l: B.l * z, i: B.i * z };
    const ew = rx * E.w * Math.sqrt(z), up = 108 - ry * E.u, dn = 108 + ry * E.l, cid = id + (d < 0 ? 'el' : 'er');
    const inX = cx - d * ew, outX = cx + d * ew, inY = 108 + E.t / 2, outY = 108 - E.t / 2;
    const top = `M${inX},${inY}Q${cx + d * E.x},${up} ${outX},${outY}`, eye = `${top}Q${cx},${dn} ${inX},${inY}Z`;
    s += `<g><clipPath id="${cid}"><path d="${eye}"/></clipPath><path d="${eye}" fill="#f6f1ec"/>` +
      `<g clip-path="url(#${cid})"><circle cx="${cx}" cy="108" r="${ry * E.i}" fill="${f.iris || '#2b2118'}"/><circle cx="${cx}" cy="108" r="${ry * E.i * .46}" fill="#120b07"/></g>` +
      `<path d="${eye}" fill="none" stroke="rgba(60,25,10,.35)"/><path d="${top}" fill="none" stroke="#3a2418" stroke-width="${fem ? 2.4 : 1.9}" stroke-linecap="round"/>` +
      (E.c ? `<path d="M${inX},${inY - ry * .5}Q${cx + d * E.x},${up - (E.c > 1 ? 2 : 6)} ${outX},${outY - ry * .5}" fill="none" stroke="rgba(60,25,10,.3)" stroke-width="${E.c > 1 ? 2.4 : 1.3}" stroke-linecap="round"/>` : '') +
      (f.age === 'old' ? `<path d="M${outX + d * 3},${outY}l${d * 6},-3M${outX + d * 3},${outY + 3}l${d * 6},2M${cx - ew * .7},${dn + 1}Q${cx},${dn + 5} ${cx + ew * .7},${dn + 1}" fill="none" stroke="rgba(60,30,10,.32)" stroke-width="1.3" stroke-linecap="round"/>` : '') + `</g>` +
      `<path d="M${cx - 13},${by}Q${cx},${by - 2 * a} ${cx + 13},${by}" fill="none" stroke="${hc}" stroke-width="${bw * (fem ? .72 : male ? 1.3 : 1)}" stroke-linecap="round"/>`;
    if (fem) s += `<path d="M${outX},${outY}l${d * 5},-3M${outX - d * 3},${outY - ry * .3}l${d * 4},-4" fill="none" stroke="#1c100a" stroke-width="2" stroke-linecap="round"/>`;
  });
  s += frNose(f, fem ? .8 : male ? 1.1 : 1);
  s += bd || f.beard === 'mustache' ? '<g transform="translate(100 173) scale(.65) translate(-100 -165)">' : '<g>';   // под усами рот меньше и ниже
  if (bd) s += `<ellipse cx="100" cy="${f.mouth === 'wide' ? 169 : 167}" rx="${{ thin: 15, full: 16, wide: 25 }[f.mouth]}" ry="${{ thin: 5, full: 9, wide: 10 }[f.mouth]}" fill="${sk}"/>`;
  if (fem && f.mouth !== 'full') s += `<path d="${f.mouth === 'thin' ? 'M88,165Q94,161 100,163Q106,161 112,165Q100,171 88,165Z' : 'M78,160Q100,172 122,160Q100,188 78,160Z'}" fill="#c4506a"/>`;
  else s += { thin: `<path d="M88,165Q100,167 112,165" ${L}/>`,
         full: '<path d="M86,164Q100,157 114,164Q100,178 86,164Z" fill="' + (male ? '#b47a68' : '#c4506a') + '" stroke="rgba(120,30,30,.5)"/>',
         wide: `<path d="M78,160Q100,180 122,160" ${L.replace('2.5', '3')}/>` }[f.mouth];
  s += '</g>';
  if (f.age === 'old') s += '<path d="M78,70Q100,65 122,70M84,79Q100,75 116,79M82,141Q72,150 69,167M118,141Q128,150 131,167M58,106l9,3M142,106l-9,3" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="1.7" stroke-linecap="round"/>';
  if (bd || f.beard === 'mustache') s += frMustache(f, hc);
  if (kid) s += '<circle cx="70" cy="136" r="9" fill="#e8736b" opacity=".35"/><circle cx="130" cy="136" r="9" fill="#e8736b" opacity=".35"/>';
  if (f.glasses !== 'none') {
    s += '<g stroke="#2a2a2a" stroke-width="2.5" fill="rgba(255,255,255,.18)">';
    [-1, 1].forEach(d => { const cx = 100 + d * X; s += f.glasses === 'round' ? `<circle cx="${cx}" cy="108" r="15"/>` : `<rect x="${cx - 16}" y="96" width="32" height="24" rx="4"/>`; });
    s += `<path d="M${100 - X + 15},106L${100 + X - 15},106" fill="none"/></g>`;
  }
  // волосы спереди: заливка ровно по форме головы (clip) — без щелей — плюс «объём» по контуру черепа
  if (f.hairS !== 'bald' && !(f.head === 'turban' && f.age !== 'child')) {
    const arch = f.hairS === 'side' ? 'L150,108C148,92 140,76 122,68C104,84 74,80 50,100L-10,100Z' : 'L150,108C144,80 128,64 100,64C72,64 56,80 50,108L-10,108Z';
    s += `<g clip-path="url(#${id})"><path d="M-10,-10H210V108${arch}" fill="${hc}" stroke="rgba(0,0,0,.28)" stroke-width="2"${f.hairS === 'buzz' ? ' opacity=".55"' : ''}/></g>`;
    if (f.hairS !== 'buzz') s += `<path d="${FP}" fill="none" stroke="${hc}" stroke-width="8" clip-path="url(#${id}t)"/>`;
  }
  const head = f.age === 'child' && f.head !== 'skullcap' ? '' : f.head, A = 100 - hw - 8, B = 100 + hw + 8, col = f.hc2;
  if (head === 'kerchief') s += `<path d="M${A},120C${A - 10},4 ${B + 10},4 ${B},120L${B - 12},112C${B - 16},38 ${A + 16},38 ${A + 12},112ZM${A},112L${A - 8},196L${A + 14},180L${A + 12},112ZM${B},112L${B + 8},196L${B - 14},180L${B - 12},112Z" fill="${col}"/>`;
  if (head === 'hijab') s += `<path fill-rule="evenodd" d="M100,8C${B + 18},8 ${B + 14},110 ${B + 12},160L${B + 24},214Q100,246 ${A - 24},214L${A - 12},160C${A - 14},110 ${A - 18},8 100,8ZM100,63C${B - 14},63 ${B - 13},100 ${B - 16},130C${B - 24},176 118,193 100,193C82,193 ${A + 24},176 ${A + 16},130C${A + 13},100 ${A + 14},63 100,63Z" fill="${col}"/>`;
  if (head === 'skullcap') s += `<path d="M${A + 16},64C${A + 18},18 ${B - 18},18 ${B - 16},64Q100,46 ${A + 16},64Z" fill="#1f2a3a"/><path d="M${A + 20},56Q100,36 ${B - 20},56" fill="none" stroke="#f4f1ea" stroke-width="4" stroke-dasharray="3 6"/>`;
  if (head === 'turban') {   // чёрный тюрбан: высокий купол и широкие ленты ткани внахлёст
    const l = A - 14, r = B + 14;
    const d = `M${A + 1},104C${l - 6},98 ${l - 6},44 ${A + 6},20C${A + 26},-4 ${B - 26},-4 ${B - 6},20C${r + 6},44 ${r + 6},98 ${B - 1},104L${B - 10},86C${B - 18},68 130,58 114,52C96,66 ${A + 22},68 ${A + 10},86Z`;
    const wraps = [   // снизу вверх: каждая следующая лента лежит поверх предыдущей
      `M${r},44C${B - 10},10 100,-2 ${A},24`, `M${r + 4},68C${B - 8},32 108,16 ${l},48`,
      `M${r},92C${B - 6},60 130,40 104,36`,
      `M${l},94C${A},62 100,44 ${B - 6},14`, `M${l - 4},72C${A - 4},42 84,20 134,2`,
      `M${A},104C${A + 6},72 92,62 124,42`];
    s += `<clipPath id="${id}h"><path d="${d}"/></clipPath><path d="${d}" fill="#232126"/><g clip-path="url(#${id}h)" fill="none">` +
      wraps.map((p, i) => `<path d="${p}" stroke="#0c0b0e" stroke-width="19"/><path d="${p}" stroke="${i % 2 ? '#2b292f' : '#232126'}" stroke-width="15"/>` +
        `<path d="${p}" transform="translate(0 -4)" stroke="#413e47" stroke-width="2"/>`).join('') +
      `</g><path d="${d}" fill="none" stroke="#000" stroke-width="1.5"/>`;
  }
  if (o && o.nat) s += `<path d="M80,206L100,238L120,206" fill="none" stroke="${o.c2}" stroke-width="8" stroke-dasharray="4 2"/>`;
  return s + frDetail(f, o, id, FP) + '</svg>';
}

/* Проработанность по уровням: 1 — плоский рисунок; 2 — блики в глазах, румянец, воротник;
   3 и 4 — ещё объём лица, пряди волос и складки одежды. Черты лица не меняются. */
function frDetail(f, o, id, FP) {
  const d = STATE.curTask && STATE.curTask.item ? STATE.curTask.item.lvl : STATE.level;
  if (d < 2) return '';
  const X = [18, 25, 31][f.eyeG];
  let s = [-1, 1].map(k => `<circle cx="${102 + k * X}" cy="106.5" r="1.3" fill="#fff"/><ellipse cx="${100 + k * 32}" cy="138" rx="11" ry="7" fill="#d9604f" opacity=".16"/>`).join('');
  if (!o) s += '<path d="M78,205L100,232L122,205L112,200L100,214L88,200Z" fill="#f4f1ea" stroke="rgba(0,0,0,.25)"/>';
  if (d < 3) return s;
  s += `<radialGradient id="${id}v" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3a1608" stop-opacity=".3"/></radialGradient>` +
    `<path d="${FP}" fill="url(#${id}v)"/>`;
  if (!f.head && !['bald', 'buzz'].includes(f.hairS))
    s += '<path d="M68,66Q84,48 108,47M74,74Q92,56 124,58M112,49Q134,56 143,76" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="2.2" stroke-linecap="round"/>';
  if (!o) s += '<path d="M52,215Q60,228 58,240M148,215Q140,228 142,240M100,232V240" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="2.5" stroke-linecap="round"/>';
  return s;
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
    (tags ? `<span class="fr-tags">${frTraits(p.face).slice(0, 4).map(t => t[2]).join(', ')}</span>` : '') + '</div>';
}

function renderFaceRecall() {
  const it = STATE.curTask.item, crowd = it.kind === 'crowd';
  if (typeof stopTimer === 'function') stopTimer();
  frStop();
  STATE.scratch = { phase: 'study', sel: [] };
  document.getElementById('task-area').innerHTML = `
    <div class="task-q"><span class="tr-title">${crowd ? 'Запомни людей: ' + FR_SCN[it.sc1] : 'Запомни лица и имена'}</span>
      <span class="tr-hint">${crowd ? 'Дальше будет другое место: заметьте, кто здесь есть' : 'У каждого найди самую заметную черту'}. Время: ${it.sec} с</span></div>
    <div class="fr-sec" id="fr-sec">${it.sec} с</div>
    <div class="tbar-wrap"><div class="tbar" id="fr-bar"></div></div>
    <div class="tr-row"><button class="btn-sm btn-main" onclick="frReady()">Я готов — показать вопрос</button></div>
    ${crowd ? `<div class="task-vis fr-scene">${frScene(it.sc1, it.a, it.l1, 'plain')}</div>`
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
    <div class="task-q">${it.absent ? 'Кого на первой картинке не было?' : 'Кто из них был на первой картинке?'}
      <span class="tr-hint">Теперь это ${FR_SCN[it.sc2]}. Отметьте ${it.absent ? 'новые лица' : 'знакомые лица'} (не больше ${it.k}).</span></div>
    <div class="task-vis fr-scene">${frScene(it.sc2, it.b, it.l2, 'pick')}</div>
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
  const hit = sel.filter(i => it.b[i].role === 'T').length, wrong = sel.length - hit;
  const ok = hit === it.k, part = !ok && hit >= it.k - 1;
  STATE.scratch.phase = 'done';
  STATE.answered = true;
  STATE.scTot++; if (ok || part) STATE.scOk++;      // верно и «отчасти» — засчитываем

  const cls = ok ? 'ok' : part ? 'part' : 'no', mark = ok ? '✓ Верно' : part ? '✓ Отчасти правильно' : '✕ Не верно';
  const m2 = it.b.map((o, i) => o.role === 'T' ? (sel.includes(i) ? 'ok' : 'miss') : sel.includes(i) ? 'no' : '');
  const m1 = it.a.map(o => o.role === 'T' ? 'ok' : '');
  document.getElementById('task-area').innerHTML = `
    <div class="tr-verdict">Найдено: <b>${hit} из ${it.k}</b> <span class="tr-st ${cls}">${mark}</span></div>
    ${wrong ? `<div class="tr-correct">Лишних отметок: <b>${wrong}</b></div>` : ''}
    <div class="fr-cap">Зелёным — узнанные, пунктиром — пропущенные, красным — ошибочные</div>
    <div class="task-vis fr-scene">${frScene(it.sc2, it.b, it.l2, m2)}</div>
    <div class="fr-cap">Первая картинка: ${FR_SCN[it.sc1]}</div>
    <div class="task-vis fr-scene">${frScene(it.sc1, it.a, it.l1, m1)}</div>`;

  updScore();
  document.getElementById('fb').style.display = 'none';
  document.getElementById('nxt-btn').style.display = 'block';
}

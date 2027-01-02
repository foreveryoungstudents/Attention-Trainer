/* ── DINNER: 42 ситуации «что заказать / приготовить» ── */
(function () {
  // название|кухня|мин|цена ₽|метки|продукт:на порцию
  const D = `Борщ|ru|90|390|soup|говядина:100 свёкла:0.5 капуста:80 картофель:1
Куриная лапша|ru|45|320|soup|курица:100 лапша:40 морковь:0.5 лук:0.5
Сырники|ru|30|350|sweet|творог:150 яйца:0.5 мука:30 сметана:30
Гречка с грибами|ru|30|330||гречка:80 грибы:120 лук:0.5
Голубцы|ru|80|450||свинина:120 капуста:150 рис:30 сметана:30
Окрошка|ru|20|340|soup cold|кефир:250 колбаса:60 огурцы:1 яйца:1 картофель:1
Паста карбонара|it|25|590||макароны:100 свинина:60 яйца:1 сыр:30
Маргарита|it|35|620||мука:120 помидоры:1 сыр:90
Ризотто с грибами|it|40|640||рис:90 грибы:100 сыр:30 сливки:50
Минестроне|it|45|420|soup|фасоль:50 помидоры:1 морковь:0.5 кабачки:0.5
Роллы с лососем|jp|40|690|cold|рис:100 лосось:80 огурцы:0.5 водоросли:5
Мисо-суп|jp|15|290|soup|тофу:60 водоросли:5 мисо:20
Рамен|jp|60|650|soup|свинина:90 лапша:100 яйца:1 соевый_соус:20
Курица гунбао|cn|30|560|spicy|курица:150 арахис:30 перец:1 соевый_соус:20
Овощной вок|cn|20|440||рис:80 перец:1 морковь:0.5 кабачки:0.5
Пельмени|cn|50|430||мука:80 свинина:100 лук:0.5
Хачапури|ge|40|480||мука:120 сыр:120 яйца:1
Лобио|ge|45|390||фасоль:120 лук:1 орехи:20
Харчо|ge|80|470|soup spicy|говядина:120 рис:40 орехи:20 помидоры:1
Луковый суп|fr|60|460|soup|лук:3 хлеб:50 сыр:40
Рататуй|fr|50|490||баклажаны:0.5 кабачки:0.5 помидоры:2 перец:0.5
Крем-брюле|fr|50|420|sweet cold|сливки:120 яйца:1 сахар:30
Тако с говядиной|mx|30|540|spicy|лепёшка:2 говядина:120 помидоры:1
Гуакамоле с начос|mx|15|470|cold spicy|авокадо:1 кукуруза:60 помидоры:0.5
Дал из чечевицы|in|40|410|soup spicy|чечевица:90 лук:0.5 помидоры:1
Чикен карри|in|45|610|spicy|курица:150 йогурт:60 рис:80
Палак панир|in|35|520||шпинат:150 сыр:100 сливки:40
Том ям|th|35|690|soup spicy|креветки:100 грибы:60 лимон:0.5
Пад тай|th|25|620||лапша:100 креветки:80 арахис:20 яйца:1
Манго с клейким рисом|th|30|430|sweet|рис:80 манго:1 кокосовое_молоко:80
Греческий салат|gr|15|450|cold|огурцы:1 помидоры:1 сыр:60 оливки:30
Мусака|gr|90|630||баклажаны:1 баранина:120 молоко:80 мука:15
Шакшука|tr|25|420|spicy|яйца:2 помидоры:2 перец:1
Кебаб в лаваше|tr|40|490||баранина:150 лаваш:1 лук:0.5
Паэлья|es|60|890||рис:100 креветки:60 мидии:60 перец:0.5
Гаспачо|es|20|380|soup cold|помидоры:3 огурцы:1 перец:0.5
Бургер|us|30|560||говядина:150 хлеб:80 сыр:30
Банановые панкейки|us|20|390|sweet|бананы:1 мука:50 яйца:1 молоко:60
Плов|uz|75|480||баранина:130 рис:100 морковь:1
Запечённый лосось|fr|35|950||лосось:180 лимон:0.5 шпинат:80
Щи|ru|70|360|soup|говядина:90 капуста:120 картофель:1 морковь:0.5
Драники|ru|35|340||картофель:3 яйца:0.5 мука:20 сметана:30
Лазанья|it|70|690||мука:60 говядина:100 помидоры:1 сыр:50 молоко:100
Тирамису|it|30|480|sweet cold|сыр:80 яйца:1 печенье:50 кофе:10
Онигири|jp|30|320|cold|рис:120 тунец:40 водоросли:3
Чахохбили|ge|60|540||курица:180 помидоры:2 лук:1
Самса|uz|60|290||мука:90 баранина:80 лук:1
Хумус с лепёшкой|tr|20|360|cold|нут:90 кунжут:20 лимон:0.5 лепёшка:1
Фалафель|tr|40|430||нут:120 лук:0.5 лаваш:1`.split('\n').map(s => {
    const [name, cu, time, price, tags, ing] = s.split('|');
    return { name, cu, time: +time, price: +price, t: tags.split(' '), need: ing.split(' ').map(x => x.split(':')).map(([k, q]) => [k, +q]) };
  });

  const has = list => r => r.need.some(([k]) => list.split(' ').includes(k));
  const not = f => r => !f(r);
  const tag = t => r => r.t.includes(t);
  const meat = has('курица говядина свинина баранина колбаса'), sea = has('лосось тунец креветки мидии');
  const milk = has('молоко сыр сливки сметана творог кефир йогурт'), egg = has('яйца');
  const C = {
    meat: ['мясное', meat], pork: ['свинину', has('свинина колбаса')], beef: ['говядину', has('говядина')],
    sea: ['рыбу и морепродукты', sea, 'морепродукты'], milk: ['молочное', milk], egg: ['яйца', egg],
    gluten: ['глютен', has('мука макароны лапша хлеб лаваш лепёшка печенье соевый_соус')], nuts: ['орехи и арахис', has('орехи арахис'), 'орехи'],
    mush: ['грибы', has('грибы')], onion: ['лук', has('лук')], tomato: ['помидоры', has('помидоры')],
    rice: ['рис', has('рис')], cheese: ['сыр', has('сыр')],
    spicy: ['острое', tag('spicy')], soup: ['суп', tag('soup')], sweet: ['сладкое', tag('sweet')], cold: ['холодное блюдо', tag('cold'), 'холодное'],
    vegan: ['веганское', r => !meat(r) && !sea(r) && !milk(r) && !egg(r)],
    veg: ['блюдо без мяса и рыбы', r => !meat(r) && !sea(r), 'без мяса и рыбы'],
    fast: ['блюдо не дольше 30 минут', r => r.time <= 30, 'до 30 мин'],
    local: ['местную кухню', (r, cu) => r.cu === cu, 'местное']
  };

  // место|ситуация|участник[*порций]:правило  (! запрет, + обязательно, без знака пожелание; *0 — не ест, правило для всех)
  const S = `h|Воскресный ужин всей семьёй|Бабушка:!spicy Сын:!mush Папа:meat Мама:soup Дочь:cheese
h|К студентам внезапно пришли гости|Олег:+fast Лиза:!meat Тимур:cheese Вера:tomato
h|Ужин для ребёнка с аллергией|Врач*0:!egg Врач*0:!nuts Малыш:sweet Мама:fast Папа:rice
h|Великий пост у бабушки|Бабушка:+vegan Внук:soup Дед:mush Мама:fast
h|Спортсмен после тренировки|Тренер*0:!sweet Антон:meat Антон:rice Жена:fast
h|Жара, плиту включать не хочется|Ира:cold Костя:soup Ира:veg Костя:fast
h|Простуда в доме|Больной:!cold Больной:soup Мама:onion Папа:meat
h|Свидание дома|Она:!onion Она:sea Он:cheese Он:sweet
h|Дети остались на хозяйстве|Родители*0:+fast Родители*0:!spicy Петя:sweet Катя:cheese
h|Соседи по квартире|Рустам:!pork Яна:!milk Глеб:meat Яна:rice Рустам:spicy
r|Деловой ужин с партнёрами|Партнёр:!pork Директор:sea Юрист:!spicy Директор:soup
r|День рождения подруги|Именинница:sweet Света:!gluten Нина:cheese Оля:veg
r|Первое свидание|Она:+veg Он:!onion Она:tomato Он:rice
r|Обеденный перерыв 30 минут|Бухгалтер:+fast Дизайнер:!milk Дизайнер:soup Бухгалтер:meat
r|Семья с придирчивым ребёнком|Ребёнок:!mush Ребёнок:!onion Ребёнок:sweet Мама:fast Папа:meat
r|Веган и мясоед за одним блюдом|Веган:+vegan Мясоед:spicy Мясоед:soup Веган:rice
r|Гурман-критик|Критик:!sweet Критик:sea Критик:spicy Шеф:tomato
r|Ужин после стоматолога|Стоматолог*0:!spicy Стоматолог*0:!nuts Пациент:soup Пациент:cold
r|Корпоратив: одна общая закуска|Анна:!sea Борис:!egg Вика:cheese Гоша:tomato Дина:fast
r|Бабушка впервые в модном месте|Бабушка:!spicy Внучка:local Бабушка:soup Внучка:cheese
a:jp:¥:1.7|Турист из Индии в Токио|Радж:!beef Радж:!pork Радж:local Радж:spicy
a:it:€:0.011|Немец с непереносимостью глютена в Риме|Ханс:!gluten Ханс:local Ханс:meat Грета:soup
a:ge:лари:0.03|Японка в Тбилиси|Юки:!nuts Юки:local Юки:soup Гид:cheese
a:th:бат:0.4|Россиянин с аллергией в Бангкоке|Иван:!sea Иван:!nuts Иван:local Жена:sweet
a:fr:€:0.012|Американцы в Париже|Джон:local Мэри:!egg Джон:soup Мэри:veg
a:mx:песо:0.2|Британец в Мехико|Оливер:!spicy Оливер:local Эмма:veg Эмма:cold
a:in:рупий:1|Француз в Дели|Пьер:+veg Пьер:!spicy Пьер:local Пьер:cheese
a:cn:юаней:0.09|Египтянин в Пекине|Омар:!pork Омар:local Омар:rice Омар:fast
a:es:€:0.011|Китаец без лактозы в Барселоне|Ли:!milk Ли:local Ли:sea Мэй:cold
a:ru:₽:1|Итальянка в Казани|Джулия:!pork Джулия:local Джулия:soup Марко:sweet
h|Поход: ужин на костре|Инструктор:!cold Саша:soup Лена:meat Макс:fast
h|Конец месяца, полупустой холодильник|Аня:fast Борис:meat Аня:onion Борис:cheese
h|Родители мужа в гостях|Свекровь:!spicy Свёкор:meat Невестка:fast Муж:tomato
h|Подросток стал веганом|Дочь:+vegan Отец:spicy Мать:soup Брат:rice
h|Ночная смена закончилась|Медсестра:+fast Медсестра:!spicy Муж:sweet Муж:cheese
r|Ресторан на вокзале перед поездом|Пассажир:+fast Пассажир:!milk Проводник:meat Пассажир:soup
r|Выпускной одноклассников|Катя:!nuts Рома:meat Лера:sweet Стас:spicy
r|Юбилей дедушки|Дедушка:!spicy Дедушка:soup Бабушка:local Внук:cheese
a:tr:лир:0.45|Швед с аллергией на орехи в Стамбуле|Эрик:!nuts Эрик:local Анна:veg Анна:fast
a:uz:сумов:140|Кореянка в Самарканде|Суджин:!onion Суджин:local Суджин:rice Гид:meat
a:gr:€:0.011|Семья из Бразилии в Афинах|Педро:!sea Педро:local Лусия:cheese Лусия:cold
a:us:$:0.012|Араб в Нью-Йорке|Юсуф:!pork Юсуф:local Юсуф:sweet Лейла:cheese`.split('\n').map(s => {
    const [place, title, ppl] = s.split('|');
    return { place: place.split(':'), title, ppl: ppl.split(' ').map(x => x.split(':')) };
  });

  const PCS = 'яйца картофель морковь лук помидоры огурцы перец баклажаны кабачки свёкла лимон бананы авокадо манго лаваш лепёшка'.split(' ');
  const unit = k => PCS.includes(k) ? 'шт' : 'г';
  const nm = k => k.replace('_', ' ');
  const total = (k, q, n) => unit(k) === 'шт' ? Math.ceil(q * n) : q * n;
  const rnd = (a, b) => a + Math.random() * (b - a);

  const combos = (m, k, from = 0) => k ? Array.from({ length: m }, (_, i) => i).filter(i => i >= from).flatMap(i => combos(m, k - 1, i + 1).map(c => [i, ...c])) : [[]];

  function make(sc, L) {
    const [type, cu0, cur, rate] = sc.place, home = type === 'h', cu = cu0 || 'ru';
    const eat = [], glob = [], E = {};
    let W = sc.ppl.filter(p => !/\*0:?$/.test(p[0]) && !/^[!+]/.test(p[1])).length;
    sc.ppl.forEach(([nm, r]) => {
      const m = nm.match(/^([^*]+)(?:\*(\d+))?$/), who = m[1], cnt = m[2] === undefined ? 1 : +m[2];
      const hd = /^[!+]/.test(r), c = C[hd ? r.slice(1) : r], rule = { who, ban: r[0] === '!', c };
      if (!cnt) return glob.push({ ...rule, ban: r[0] === '!' });
      const e = E[who] || (E[who] = { who, cnt, hard: [], wish: [] });
      if (!eat.includes(e)) eat.push(e);
      hd ? e.hard.push(rule) : e.wish.push({ who, c, w: W-- });
    });
    const N = eat.reduce((s, e) => s + e.cnt, 0);
    const hard = [...glob, ...eat.flatMap(e => e.hard)];
    const wish = eat.flatMap(e => e.wish).sort((a, b) => b.w - a.w);
    const okHard = (e, r) => [...glob, ...e.hard].every(h => h.c[1](r, cu) !== h.ban);

    const must = [];
    eat.forEach(e => { const f = shu(D.filter(r => okHard(e, r))); if (f.length) must.push(f[0]); });
    const loc = type === 'a' ? shu(D.filter(r => r.cu === cu)).slice(0, 2) : [];
    const base = [...new Set([...must, ...loc])];
    const size = Math.max([6, 8, 10, 12][L - 1], base.length);
    const menu = shu([...base, ...shu(D.filter(r => !base.includes(r))).slice(0, size - base.length)]);

    const stock = {}, stop = [];
    if (home) menu.forEach(r => {
      const m = 1 + (Math.random() * (N - (N > 1 && Math.random() < 0.6 ? 1 : 0)) | 0);
      r.need.forEach(([k, q]) => {
        const v = total(k, q, m) * rnd(1, 1.3);
        stock[k] = Math.max(stock[k] || 0, unit(k) === 'шт' ? Math.floor(v) : Math.floor(v / 5) * 5);
      });
    });
    else stop.push(...shu([...new Set(menu.flatMap(r => r.need.map(x => x[0])))]).slice(0, L > 2 ? 2 : 1));
    const budget = 100 * Math.round(rnd(5, 8));
    const money = v => Math.round(v * (rate || 1)) + ' ' + (cur || '₽');

    const res = menu.map((r, i) => {
      const price = Math.round(r.price * rnd(0.85, 1.15) / 10) * 10;
      return {
        r, i, price,
        over: !home && price > budget,
        gone: !home && r.need.some(x => stop.includes(x[0])),
        feed: home && r.need.every(([k, q]) => total(k, q, N) <= stock[k])
      };
    });
    const ok = eat.map(e => res.map(x => !x.over && !x.gone && okHard(e, x.r)));
    if (ok.some(a => !a.some(Boolean))) return null;
    if (hard.some(h => !res.some(x => h.c[1](x.r, cu) === h.ban))) return null;
    const pts = eat.map(e => res.map(x => e.wish.reduce((s, w) => s + (w.c[1](x.r, cu) ? w.w : 0), 0)));

    function plan(S) {
      if (!S.length || S.length > eat.length) return null;
      let best = null;
      const asg = Array(eat.length);
      (function rec(i) {
        if (i === eat.length) {
          if (!S.every(d => asg.includes(d))) return;
          if (home) {
            const cnt = {}, use = {};
            asg.forEach((d, j) => { cnt[d] = (cnt[d] || 0) + eat[j].cnt; });
            for (const d in cnt) menu[d].need.forEach(([k, q]) => { use[k] = (use[k] || 0) + total(k, q, cnt[d]); });
            if (Object.keys(use).some(k => use[k] > stock[k])) return;
          }
          const score = asg.reduce((s, d, j) => s + pts[j][d], 0);
          if (!best || score > best.score) best = { score, asg: [...asg] };
          return;
        }
        for (const d of S) if (ok[i][d]) { asg[i] = d; rec(i + 1); }
      })(0);
      return best;
    }

    let opt = 0, kmin = 0, bestSet = null, bestPl = null;
    if (home) {
      for (let k = 1; k <= Math.min(3, eat.length) && !bestPl; k++)
        combos(menu.length, k).forEach(S => {
          const p = plan(S);
          if (p && (!bestPl || p.score > bestPl.score)) { bestPl = p; bestSet = S; kmin = k; }
        });
      if (!bestPl) return null;
      opt = bestPl.score;
    } else {
      const asg = eat.map((_, j) => res.reduce((b, x, d) => (ok[j][d] && (b < 0 || pts[j][d] > pts[j][b]) ? d : b), -1));
      bestSet = [...new Set(asg)];
      bestPl = plan(bestSet);
      opt = bestPl.score;
    }
    if (!opt) return null;
    return { sc, home, cu, N, eat, glob, hard, wish, stock, stop, budget, money, res, plan, opt, kmin, best: { set: bestSet, pl: bestPl } };
  }

  function html(g) {
    const sh = c => c[2] || c[0], abroad = r => g.sc.place[0] === 'a' && r.cu === g.cu;
    const blocks = [
      ['УСЛОВИЯ', g.hard.map(h => [`${h.who} ${h.ban ? '✕' : 'только'} ${sh(h.c)}`, x => h.c[1](x.r, g.cu) !== h.ban])],
      g.home ? ['ЗАПАСЫ', [[`хватает на ${g.N} порц.`, x => x.feed]]]
        : ['КАССА', [['по бюджету', x => !x.over], ['не в стоп-листе', x => !x.gone]]],
      ['БАЛЛЫ', g.wish.map(w => [`${w.who} +${w.w} ${sh(w.c)}`, x => w.c[1](x.r, g.cu)])]
    ].filter(b => b[1].length);
    const cols = blocks.flatMap(b => b[1].map((c, i) => ({ n: c[0], f: c[1], sep: !i ? ' sep' : '' })));
    g.truth = g.res.map(x => cols.map(c => c.f(x)));
    const li = (a, x = '') => a.map(v => `<li${x}>${v}</li>`).join('');
    const names = [...new Set(g.glob.map(h => h.who))];
    const info = g.home
      ? `<div class="lgp-i"><b>Продукты дома:</b> ${Object.entries(g.stock).map(([k, v]) => `${nm(k)} ${v} ${unit(k)}`).join(', ')}.</div>`
      : `<div class="lgp-i"><b>Бюджет на блюдо:</b> ${g.money(g.budget)}. <b>Стоп-лист:</b> ${g.stop.map(nm).join(', ')}.</div>`;
    const eaters = `<div class="lgp-i"><b>Едят:</b> ${g.eat.map(e => e.who + (e.cnt > 1 ? ' ×' + e.cnt : '')).join(', ')} — ${g.N} порц.${g.home ? ' Состав в списке — на 1 порцию.' : ''}${names.length ? ` Условия ${names.join(', ')} — для всех.` : ''}</div>`;
    const clues = [
      ...g.hard.map(h => `${h.who}: ${h.ban ? 'нельзя' : 'только'} ${h.c[0]}`),
      ...g.wish.map(w => `${w.who} хочет ${w.c[0]} (+${w.w})`)
    ];
    return `<div class="lgp dn"><div><b>${g.sc.title}</b>
<ol class="lgp-cl">${li(clues, ` onclick="this.classList.toggle('x')"`)}</ol>
${eaters}${info}
<details class="lgp-i"${innerWidth > 900 ? ' open' : ''}><summary><b>Рецепты</b></summary><ul class="lgp-cl s">${li(g.res.map(({ r, price }) => `<b>${r.name}</b>${abroad(r) ? ' ★ местное' : ''}, ${r.time} мин${g.home ? '' : ', ' + g.money(price)}: ${r.need.map(([k, q]) => g.home ? `${nm(k)} ${q} ${unit(k)}` : nm(k)).join(', ')}`))}</ul></details>
</div>
<div><div class="lgp-sc"><table class="lgp-t">
<tr><th class="r" rowspan="2">БЛЮДО</th><th class="g sep">ИТОГ</th>${blocks.map(b => `<th class="g sep" colspan="${b[1].length}">${b[0]}</th>`).join('')}</tr>
<tr><th class="v sep"><span>${g.home ? 'выбор' : 'выбор'}</span></th>${cols.map(c => `<th class="v${c.sep}" title="${c.n}"><span>${c.n}</span></th>`).join('')}</tr>
${g.res.map((x, i) => `<tr><th class="r" title="${x.r.name}">${x.r.name}</th><td class="lgp-c dn-p sep" data-i="${i}" data-s="0" onclick="dnPick(this)"></td>${cols.map((c, k) => `<td class="lgp-c dn-c${c.sep}" data-i="${i}" data-k="${k}" data-s="0" onclick="dnTap(this)"></td>`).join('')}`).join('</tr>')}</tr>
</table></div>
<div class="lgp-hr"><div class="lgp-h">Тап: ✓ → ✕ → ○ → пусто. Блюда — в столбце «ИТОГ». Условие можно вычеркнуть.</div><button class="lgp-fsb" onclick="lgpFs()">⛶ На весь экран</button></div>
<div class="lgp-res" id="lgp-res" style="display:none"></div>
<div class="lgp-bb"><button class="opt lgp-b" id="dn-check" onclick="dnCheck()">Проверить</button><button class="opt lgp-b" id="dn-redo" onclick="dnRedo()" style="display:none">↻ Решить заново</button><button class="opt lgp-b" id="lgp-next" onclick="lgpNext()" style="display:none">Далее →</button></div></div></div>`;
  }

  window.dnTap = el => {
    if (STATE.answered) return;
    const s = (+el.dataset.s + 1) % 4;
    el.dataset.s = s;
    el.textContent = ['', '✓', '✕', '○'][s];
  };

  window.dnPick = el => {
    if (STATE.answered) return;
    const on = el.dataset.s === '1';
    el.dataset.s = on ? 0 : 1;
    el.textContent = on ? '' : '✓';
  };

  window.dnCheck = () => {
    const picks = [...document.querySelectorAll('.dn-p[data-s="1"]')];
    if (STATE.answered) return;
    if (!picks.length) {
      const rs = document.getElementById('lgp-res');
      rs.style.display = ''; rs.className = 'lgp-res bad';
      rs.textContent = 'Сначала отметьте блюда в столбце «ИТОГ»: тап по ячейке → ✓';
      return;
    }
    const t = STATE.curTask, g = t.dn, S = picks.map(e => +e.dataset.i), p = g.plan(S);
    const ok = !!p && p.score === g.opt && (!g.home || S.length === g.kmin);
    document.querySelectorAll('.dn-c').forEach(el => {
      const v = g.truth[+el.dataset.i][+el.dataset.k], s = +el.dataset.s;
      if ((s === 1 && !v) || (s === 2 && v)) el.classList.add('no');
      if (s === 3) el.dataset.s = 0;
      el.textContent = v ? '✓' : '✕';
    });
    if (!ok) {
      picks.forEach(el => { if (!g.best.set.includes(+el.dataset.i)) el.classList.add('no'); });
      g.best.set.forEach(i => {
        if (S.includes(i)) return;
        const el = document.querySelector(`.dn-p[data-i="${i}"]`);
        el.classList.add('miss');
        el.textContent = '✓';
      });
    }
    t.explain = 'Лучший план: ' + g.best.pl.asg.map((d, j) => `${g.eat[j].who} — ${g.res[d].r.name}`).join('; ') + `. Баллы: ${g.opt}` + (g.home ? `, блюд: ${g.kmin}.` : '.');
    STATE.answered = true;
    stopTimer();
    if (!t.noCount) { STATE.scTot++; if (ok) STATE.scOk++; t.counted = ok; }
    showFb(ok, t.ans);
    document.getElementById('fb').scrollIntoView({ block: 'nearest' });
    updScore();
    document.getElementById('dn-check').disabled = true;
    document.getElementById('dn-redo').style.display = '';
    document.getElementById('nxt-btn').style.display = 'block';
    lgpAfter(ok, ok ? '✓ Верно' : '✕ Неверно. Лучший набор: ' + t.ans);
  };

  window.dnRedo = () => {
    const t = STATE.curTask;
    if (!STATE.answered || !t || !t.dn) return;
    if (t.counted) t.noCount = true; else if (!t.noCount) STATE.scTot--;
    t.counted = undefined;
    document.querySelectorAll('.dn-c,.dn-p').forEach(el => { el.dataset.s = 0; el.textContent = ''; el.classList.remove('no', 'miss'); });
    document.querySelectorAll('.lgp-cl li').forEach(li => li.classList.remove('x'));
    STATE.answered = false;
    t.explain = '';
    document.getElementById('fb').style.display = 'none';
    document.getElementById('nxt-btn').style.display = 'none';
    document.getElementById('dn-check').disabled = false;
    document.getElementById('dn-redo').style.display = 'none';
    lgpReset();
    updScore();
  };

  if (typeof document !== 'undefined')
    !document.getElementById('lgp-css') && document.head.insertAdjacentHTML('beforeend', `<style id="lgp-css">
.modal:has(.lgp) .tbar-wrap{display:none}
.modal:has(.lgp) .modal-body{max-width:1500px;padding-top:.4rem;padding-bottom:.6rem}
.modal:has(.lgp) .modal-head{padding-top:.5rem;padding-bottom:.5rem}
.modal:has(.lgp) .sess-lbl{margin-bottom:.2rem}
.modal:has(.lgp) .task-lvl{margin:2px 0 6px}
.modal:has(.lgp) .task-q{margin-bottom:.5rem;line-height:1.4}
.modal:has(.lgp) .task-vis{padding:.7rem 1rem;line-height:1.45}
.lgp-top{text-align:right;margin-bottom:10px}
.lgp-clock{flex:none;display:inline-block;background:var(--surface2);border:1px solid var(--border);border-radius:999px;padding:4px 14px;font-size:14px;font-weight:700;color:var(--title);font-variant-numeric:tabular-nums}
.lgp{font-size:clamp(15px,.45vw + 11.5px,20px);display:flex;flex-wrap:nowrap;justify-content:flex-start;align-items:stretch;gap:1.6em;width:100%;min-width:0;min-height:20em;max-height:calc(100vh - 19rem);max-height:calc(100dvh - 19rem);margin:0 auto;text-align:left;line-height:1.45;-webkit-text-size-adjust:100%;text-size-adjust:100%}
.lgp>*{min-width:0;min-height:0}
.lgp>:first-child{flex:1 1 18em;overflow-y:auto;padding-right:.6em;overscroll-behavior:contain}
.lgp>:last-child{flex:0 1 auto;max-width:62%;display:flex;flex-direction:column;margin-left:auto}
.lgp-cl{margin:0;padding-left:1.3em;font-size:1em;color:var(--text)}
.lgp-cl li{margin:0 0 .5em;cursor:pointer}
.lgp-cl li:last-child{margin-bottom:0}
.lgp-cl li.x{text-decoration:line-through;opacity:.45}
.lgp-cl.s li{cursor:default}
.lgp-sc{flex:0 1 auto;min-height:0;max-width:100%;overflow:auto;-webkit-overflow-scrolling:touch}
.lgp-t{border-collapse:separate;border-spacing:0;margin:0 auto;width:max-content;font-size:.9em;border-top:1px solid var(--border2);border-left:1px solid var(--border2)}
.lgp-t th,.lgp-t td{border:solid var(--border2);border-width:0 1px 1px 0;padding:0;text-align:center}
.lgp-t th{background:var(--surface2);color:var(--title);font-weight:700}
.lgp-t .g{font-size:.85em;height:2.2em;padding:0 .4em;line-height:1}
.lgp-t .v{min-width:2.2em;vertical-align:bottom;padding:0 .1em}
.lgp-t .v span{display:inline-block;writing-mode:vertical-rl;transform:rotate(180deg);white-space:normal;max-height:9.5em;line-height:1.2;text-align:left;padding:.5em .15em;font-size:1em}
.lgp-t .r{position:sticky;left:0;z-index:1;text-align:left;padding:0 .6em;max-width:10em}
.lgp-t tr:first-child th{position:sticky;top:0;z-index:3}
.lgp-t tr:nth-child(2) th{position:sticky;top:calc(1.87em - 1px);z-index:3}
.lgp-t tr:first-child th.r{z-index:4}
.lgp-t .sep{border-left:2px solid var(--text3)}
.lgp-c{min-width:2.2em;height:calc(2.2em*var(--k,1));cursor:pointer;font-size:1.1em;font-weight:700;user-select:none;touch-action:manipulation;color:var(--text3);background:var(--bg)}
.lgp-c[data-s="1"]{background:var(--green-bg);color:var(--green)}
.lgp-c[data-s="3"]{background:rgba(250,204,21,.28);color:#e0a800}
.lgp-c.no{background:rgba(229,57,53,.42);color:#ff5252;box-shadow:inset 0 0 0 2px #e53935}
.lgp-c.miss{background:rgba(30,136,229,.3);color:#42a5f5;box-shadow:inset 0 0 0 2px #1e88e5}
.lgp-hr{flex:none;display:flex;align-items:center;justify-content:space-between;gap:.8em;margin:.5em 0}
.lgp-h{font-size:.85em;color:var(--text3);margin:0}
.lgp-n{font-size:.85em;color:var(--text3)}
.lgp-bb{flex:none;display:flex;gap:.6em}
.lgp-b{flex:1;font-size:1em;padding:.5em .8em}
.lgp-i{margin:.8em 0 0;font-size:.95em}
@media(max-width:900px){.lgp-c{min-width:2.6em;height:2.6em}.lgp-t .v{min-width:2.6em}.lgp{flex-wrap:wrap;justify-content:center;max-height:none}.lgp>:first-child{flex:1 1 100%;overflow:visible;padding:0}.lgp>:last-child{max-width:100%;margin:0 auto}}
</style>`);

  if (typeof window !== 'undefined' && !window.lgpFit) {
    window.lgpFit = () => {
      const el = document.querySelector('.lgp');
      if (!el) return;
      if (innerWidth <= 900) { el.style.maxHeight = ''; el.style.removeProperty('--k'); return; }
      const m = el.closest('.modal'), f = document.querySelector('.modal-foot');
      const top = el.getBoundingClientRect().top + (m ? m.scrollTop : 0);
      el.style.maxHeight = Math.max(320, innerHeight - top - (f ? f.offsetHeight : 0) - 24) + 'px';
      el.style.removeProperty('--k');
      const sc = el.querySelector('.lgp-sc'), c = el.querySelector('.lgp-c');
      if (!sc || !c || sc.scrollHeight <= sc.clientHeight + 1) return;
      const rows = el.querySelectorAll('.lgp-t tr').length - 2, h = c.offsetHeight;
      el.style.setProperty('--k', Math.max(0.65, (h - (sc.scrollHeight - sc.clientHeight) / rows) / h).toFixed(3));
    };
    window.lgpSoon = () => [0, 150, 600].forEach(d => setTimeout(window.lgpFit, d));
    addEventListener('resize', () => window.lgpFit());
  }

  if (typeof window !== 'undefined' && !window.lgpFs) {
    let full = false;
    const $ = id => document.getElementById(id);
    const sync = () => {
      const el = document.querySelector('.lgp'); if (!el) return;
      el.classList.toggle('fs', full);
      const b = el.querySelector('.lgp-fsb'); if (b) b.textContent = full ? '⤡ Свернуть' : '⛶ На весь экран';
      document.body.style.overflow = full ? 'hidden' : '';
      if (window.lgpFit) { lgpFit(); setTimeout(lgpFit, 60); }
    };
    window.lgpFs = () => {
      full = !full;
      try {
        const de = document.documentElement;
        if (full) { if (de.requestFullscreen) de.requestFullscreen().catch(() => {}); }
        else if (document.fullscreenElement) document.exitFullscreen();
      } catch (e) {}
      sync();
    };
    window.lgpNext = () => { if (full) lgpFs(); $('nxt-btn').click(); };
    window.lgpAfter = (ok, txt) => {
      const r = $('lgp-res'), n = $('lgp-next');
      if (r) { r.style.display = ''; r.className = 'lgp-res ' + (ok ? 'ok' : 'bad'); r.textContent = txt; }
      if (n) n.style.display = '';
    };
    window.lgpReset = () => {
      const r = $('lgp-res'), n = $('lgp-next');
      if (r) r.style.display = 'none';
      if (n) n.style.display = 'none';
    };
    document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement && full) { full = false; sync(); }
    });
    const soon = window.lgpSoon;
    window.lgpSoon = () => { setTimeout(sync, 0); if (soon) soon(); };
    if (!$('lgp-fs-css')) document.head.insertAdjacentHTML('beforeend', `<style id="lgp-fs-css">
.lgp-fsb{flex:none;font-size:12px;padding:.3em .8em;border:1px solid var(--border2);border-radius:8px;background:var(--surface2);color:var(--title);cursor:pointer;white-space:nowrap}
.lgp-res{flex:none;font-size:14px;font-weight:700;margin:.3em 0}
.lgp-res.ok{color:var(--green)}
.lgp-res.bad{color:#ff5252}
.lgp:not(.fs) #lgp-next{display:none!important}
.lgp.fs{position:fixed;inset:0;z-index:1000;height:100vh;height:100dvh;max-height:none!important;margin:0;padding:12px 16px;box-sizing:border-box;background:var(--bg);font-size:clamp(16px,.8vw + 9px,22px)}
.lgp.fs>:first-child{flex:0 0 30%;overflow-y:auto}
.lgp.fs>:last-child{flex:1 1 60%;max-width:none}
@media(max-width:900px){.lgp.fs{flex-direction:column;flex-wrap:nowrap}.lgp.fs>:first-child{flex:0 0 auto;max-height:38%}.lgp.fs>:last-child{flex:1 1 0;max-width:none}}
</style>`);
  }

  /* ─── компактная вёрстка «Что на ужин?» + полный экран ─── */
  if (typeof document !== 'undefined') {
    !document.getElementById('lgp-dn-css') && document.head.insertAdjacentHTML('beforeend', `<style id="lgp-dn-css">
.lgp.dn>:first-child{flex:0 0 36%}
.lgp.dn>:last-child{flex:1 1 62%;max-width:62%;margin-left:0}
.lgp.dn .lgp-t{margin:0;width:100%}
.lgp.dn .lgp-t .g{font-size:12px;height:28px}
.lgp.dn .lgp-t .v{min-width:4.6em;height:3.2em;vertical-align:middle;padding:.2em .3em}
.lgp.dn .lgp-t .v span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;writing-mode:horizontal-tb;transform:none;max-height:none;padding:0;font-size:12px;line-height:1.2;text-align:center}
.lgp.dn .lgp-t .r{width:9em;max-width:9em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13px}
.lgp.dn .lgp-cl{font-size:15px}
.lgp.dn .lgp-t .v{padding:.1em .2em;height:2.8em}
.lgp.dn .lgp-t tr:nth-child(2) th{top:27px}
.lgp.dn .lgp-c{min-width:4.6em;height:calc(40px*var(--k,1))}
.lgp.dn .lgp-i{margin:.5em 0 0;font-size:14px;line-height:1.4}
.lgp.dn .lgp-cl li{margin:0 0 .35em}
.lgp.dn summary{cursor:pointer}
.lgp.dn .lgp-hr{margin:.4em 0}
.lgp.dn .lgp-h{font-size:12px}
.lgp.dn .lgp-bb{position:sticky;bottom:0;background:var(--bg);padding-top:.4em}
.lgp.dn.fs{position:fixed;inset:0;z-index:1000;height:100vh;height:100dvh;max-height:none!important;margin:0;padding:12px 16px;box-sizing:border-box;background:var(--bg);font-size:clamp(16px,.8vw + 9px,22px)}
.lgp.dn.fs>:first-child{flex:0 0 34%;overflow-y:auto}
.lgp.dn.fs>:last-child{flex:1 1 66%;max-width:none}
@media(max-width:900px){
.lgp.dn .lgp-c{height:2.6em;min-width:52px}
.lgp.dn .lgp-t .v{min-width:52px}
.lgp.dn .lgp-t{width:max-content}
.lgp.dn .lgp-t .v span{width:50px;-webkit-line-clamp:4;font-size:11px;overflow-wrap:anywhere}
.modal:has(.lgp) .modal-foot{position:sticky;bottom:0;z-index:10;background:var(--bg)}
.lgp.dn .lgp-t .r{white-space:normal;line-height:1.2;overflow-wrap:anywhere;width:8.5em;max-width:8.5em;min-width:8.5em}
.lgp.dn>:first-child{flex:1 1 100%}
.lgp.dn>:last-child{flex:1 1 100%;max-width:100%}
.lgp.dn.fs{flex-direction:column;flex-wrap:nowrap}
.lgp.dn.fs>:first-child{flex:0 0 auto;max-height:38%}
.lgp.dn.fs>:last-child{flex:1 1 0;max-width:none}}
</style>`);
  }

  let deck = [];
  CATS.dinner = {
    name: 'Что на ужин?', desc: 'Накорми каждого: дом, ресторан, заграница',
    icon: '🍲', bg: '#fdebd3', fg: '#6b3f0a',
    gen() {
      const L = getLvl().id;
      let g = null;
      while (!g) {
        if (!deck.length) deck = shu(S);
        const sc = deck.pop();
        for (let i = 0; i < 200 && !g; i++) g = make(sc, L);
      }
      lgpSoon();
      return {
        q: g.home
          ? 'Какие блюда приготовить? Накормите каждого с учётом ограничений: чем меньше блюд, тем лучше, затем больше баллов.'
          : 'Какие блюда заказать? Каждый берёт своё блюдо с учётом ограничений; наберите максимум баллов.',
        vis: html(g), opts: [], ans: g.best.set.map(i => g.res[i].r.name).join(', '), timer: 86400, dn: g
      };
    }
  };
})();

/* ── TOUR: «подбери тур клиенту» (учебный каталог, цены и визы условные) ── */
(function () {
  // название|тыс ₽/чел|дней|ч в пути|виза 0-нет 1-по прилёте/эл. 2-консульская|нагрузка 1-3|метки
  const sec = ['МОРЕ', 'ГОРОДА', 'ПРИРОДА И КРУИЗЫ'];
  const D = [`Анталья, «всё включено»|90|8|4|0|1|warm sea sand ai kids medic
Белек, отель 16+|140|8|4|0|1|warm sea sand ai quiet adult spa medic
Хургада, риф|85|10|5|1|1|warm sea ai dive kids
Дубай, пляж и город|160|6|5|0|2|warm sea sand kids shop medic halal access
Нячанг|130|12|10|0|1|warm sea sand food spa
Мальдивы, вилла|320|8|8|1|1|warm sea sand quiet dive spa unique
Занзибар|210|10|11|1|2|warm sea sand quiet unique animals
Шри-Ланка, аюрведа|170|14|9|1|1|warm sea spa vegan quiet medic
Варадеро|220|12|13|0|1|warm sea sand ai party
Сочи, санаторий|70|14|0|0|1|mild sea spa medic train access quiet
Пхукет, зимовка|250|30|9|0|1|warm sea sand wifi kids
Иордания, Петра и Мёртвое море|150|8|5|1|2|warm sea hist
Абхазия, Гагра|45|8|3|0|1|warm sea food quiet
Гоа|120|12|7|1|1|warm sea sand party food
Крит|190|8|5|2|1|warm sea sand quiet food kids`,
`Стамбул|75|5|4|0|3|mild hist food shop halal
Казань|35|4|0|0|2|cold hist food halal train access kids
Петербург|45|5|0|0|2|cold hist art train access
Ереван и Дилижан|65|6|3|0|2|mild hist food wine mount quiet
Тбилиси и Кахетия|70|7|3|0|3|mild hist food wine party
Самарканд и Бухара|95|8|4|0|2|warm hist food halal unique
Рим и Ватикан|230|8|9|2|2|mild hist art food wine
Токио и Киото|340|10|10|2|3|mild hist food art unique shop wifi
Пекин и Сиань|180|9|8|0|3|cold hist food unique
Белград|80|5|6|0|2|mild food party wifi
Суздаль, выходные|20|2|0|0|2|mild hist train kids food
Выборг, замок|12|2|0|0|2|mild hist train
Нижний Новгород|30|3|0|0|2|mild hist food train
Калининград|60|5|2|0|2|mild hist food
Прага и замки|170|7|6|2|2|mild hist art food`,
`Камчатка, вулканы|280|9|8|0|3|mild mount animals unique quiet
Алтай, глэмпинг|90|8|4|0|2|mild mount quiet spa animals
Байкал зимой|110|7|6|0|2|cold unique mount food
Мурманск, сияние|65|4|0|0|1|cold nord animals train kids
Карелия, усадьба|40|5|0|0|1|mild quiet animals train kids spa
Волга, круиз|80|8|0|0|1|mild cruise hist quiet medic train
Кения, сафари|350|9|12|1|2|warm animals unique
Марокко, Атлас|180|9|8|0|3|warm mount hist food halal unique
Норвегия, фьорды|290|8|6|2|1|cold cruise mount quiet access
Оман, горы и пустыня|190|8|6|0|2|warm mount sea quiet halal unique dive
Кавминводы|80|14|3|0|1|mild spa medic quiet
Дагестан, каньоны|55|6|3|0|2|mild mount hist food halal
Приэльбрусье|75|7|3|0|3|cold mount unique
Соловки|60|5|0|0|2|cold hist quiet train
Исландия|330|8|9|2|2|cold mount nord unique`];
  const P = D.flatMap((s, g) => s.split('\n').map(l => {
    const [n, p, d, f, v, w, t] = l.split('|');
    return { n, g, p: +p, d: +d, f: +f, v: +v, w: +w, t: t.split(' ') };
  }));

  const X = `Анталья:teen disco rides apart sun fruit alco porridge meat guide
Белек:sun fruit alco meat master
Хургада:sun camel quest ruins teen guide alco porridge
Дубай:teen rides hitech guide bus camel fruit safe apart meat
Нячанг:fruit mud apart sun self master bung mineral
Мальдивы:bung safe sun fruit alco
Занзибар:bung fruit sun village extreme
Шри-Ланка:kids elephant fruit porridge kitchen bung village master meet
Варадеро:disco concert alco horse teen meat sun
Сочи:dom mineral air pet kitchen porridge safe sun apart rides
Пхукет:apart kitchen fruit elephant teen sun self master
Иордания:ruins camel mud sun pilgrim guide
Стамбул:bus apart meet ruins meat fruit self pet
Казань:dom bus pet expo quest hitech master meat safe self
Петербург:dom expo concert roof library quest castle apart pet self bus
Ереван:rfp village master meet pilgrim alco apart
Тбилиси:disco alco master meet village meat roof self
Самарканд:camel bus pilgrim meet master fruit guide
Рим:expo castle pilgrim ruins bus guide apart concert library
Токио:hitech expo rides guide meet factory safe
Пекин:ruins guide bus factory meet
Белград:disco concert apart self stalk roof pet meet
Суздаль:dom village horse master pet safe porridge bus self
Выборг:dom castle quest roof pet self stalk safe
Камчатка:dom geyser mineral air extreme rafting pet safe guide meet
Алтай:dom horse rafting air kitchen pet safe village apart bung alt extreme
Байкал:dom extreme air alt safe village
Мурманск:dom extreme safe guide alt stalk
Карелия:dom rafting kitchen pet safe air village porridge apart bung quest horse teen
Волга:dom bus library concert porridge expo meet
Кения:bung guide extreme
Марокко:camel village guide ruins master
Норвегия:castle village guide safe
Оман:camel extreme guide air
Кавминводы:dom mineral mud air salt porridge safe kitchen pet
Абхазия, Гагра:rfp fruit apart self sun village
Гоа:disco fruit bung meet
Крит:ruins fruit sun apart village
Нижний Новгород:dom roof expo apart self
Калининград:dom castle quest expo apart self
Прага и замки:castle expo roof library concert guide
Дагестан, каньоны:dom village guide meet
Приэльбрусье:dom air extreme alt guide horse
Соловки:dom pilgrim guide safe
Исландия:extreme guide air`.split('\n');
  X.forEach(l => { const [n, tg] = l.split(':'); P.find(x => x.n.startsWith(n)).t.push(...tg.split(' ')); });
  P.forEach(x => { if (x.t.includes('mud') && !x.t.includes('spa')) x.t.push('spa'); });

  // клиент|история|кто|документы R-паспорт РФ(невыездной) Z-загран без консульской визы V-с визой|дней|условия|пожелания
  const WHO = { solo: ['один', () => true], pair: ['пара', () => true], friends: ['друзья', x => !x.t.includes('kids') || !x.t.includes('medic')], kids: ['с ребёнком', x => x.t.includes('kids')], baby: ['семья с малышом', x => x.t.includes('kids') && x.f <= 5 && (x.t.includes('medic') || x.f <= 4)], teen: ['с подростком', x => !x.t.includes('adult') && x.w > 1], old: ['пожилые', x => x.w <= 2], access: ['коляска', x => x.t.includes('access') || x.t.includes('dom') && x.w < 2] };
  const DOC = { R: ['паспорт РФ', x => x.t.includes('dom') || x.t.includes('rfp')], Z: ['загран без визы', x => x.v <= 1], V: ['загран + виза', () => true] };
  const S = `Вы молодожёны|Вам обоим под тридцать: она корректор, он настраивает пианино. Свадьба на 120 гостей вымотала так, что хочется молчать вдвоём и гладить чужого кота. Паспорт жены на переоформлении, самолётов боитесь.|pair|R|9|без самолёта=f0|тишина=quiet;животные=animals;спа=spa
Вы бабушка с внуком 6 лет|Вам 63, вы бывший бухгалтер и после операции на суставе ходите осторожно. Внуку Мише 6 лет, он собирает ракушки и впервые увидит море. Без врача под боком вы спать не будете.|kids|Z|9|врач рядом=medic;мало ходить=w1;перелёт ≤4 ч=f4;до 100 тыс=p100|море=sea;всё включено=ai
Вы одинокий IT-фрилансер|Вам 29, вы программист с совиным режимом. Отдыхом считаете смену вида за ноутбуком, от жары «зависаете», а вечером не прочь выйти туда, где играет музыка.|solo|Z|5|интернет=wifi;не жара=!warm;до 100 тыс=p100|дискотеки=disco;уединиться в апартаментах=apart
Вы с супругом, вам по 70|Вам обоим за 70: он инженер на пенсии и ходит с тростью, вы преподавали литературу. Летать запретил кардиолог, а желание увидеть старинные города никто не отменял.|old|R|9|без самолёта=f0;история=hist;ходить мало=w1|экскурс. автобус=bus;концерты=concert
Вы фотограф, едете один|Вам 41, вы снимаете животных для журналов и неделями можете ждать один кадр. Паспорт есть, шенгена нет, от жары садятся и вы, и батареи.|solo|Z|14|животные=animals;не жара=!warm;до 300 тыс=p300|гейзеры=geyser;экстрим=extreme
Вы с вашей семьёй веганов|Вам с супругом около сорока, двое детей 8 и 11 лет, вся семья не ест животного. У мамы спина после офиса, у всех усталость от уведомлений.|kids|Z|14|спа=spa;веган-меню=vegan;до 200 тыс=p200|слоны=elephant;много фруктов=fruit
Вы с мужем: медовый месяц|Вам 25 и 27, это первые дни после никаха. Для вас важны халяльный стол и уединение, а долгий перелёт после свадебных хлопот не выдержать.|pair|Z|9|халяль=halal;перелёт ≤6 ч=f6;тишина=quiet|верблюды=camel;море=sea
Вы с женой-антитусовщицей|Вам 45: муж живёт ради погружений, а жена ради шезлонга без соседей. Двадцать лет вместе научили: отпуск должен устроить обоих.|pair|Z|9|дайвинг=dive;песок=sand;уединение=quiet|бунгало=bung;спа=spa
Вы преподаватель-историк (оклад)|Вам 34, вы преподаёте историю в колледже в основном на оклад. Колени ноют после шести пар на ногах, а каникулы короткие.|solo|R|5|история=hist;нагрузка не выше средней=w2;до 80 тыс=p80|выставки=expo;библиотека=library;крыши=roof
Вы историк + репетиторство|Вам 34, после года репетиторства появились первые свободные деньги. Хочется Востока, о котором вы рассказывали ученикам только по картинкам.|solo|Z|9|история=hist;нагрузка не выше средней=w2;до 130 тыс=p130|паломнические места=pilgrim;верблюды=camel
Вы историк + репетиторство и лекции|Вам 36: оклад, репетиторы и публичные лекции наконец дали приличный доход. Шенген открыт, в голове список подлинников, которые вы цитировали студентам.|solo|V|9|история=hist;нагрузка не выше средней=w2;до 250 тыс=p250;заграница=!dom|замки=castle;руины=ruins;выставки=expo
Вы пара без детей|Вам обоим по 33, он хирург, она дизайнер. Дети в ваши планы на отпуск не входят: хочется спать, плавать и не слышать визга у бассейна.|pair|Z|9|море=sea;всё включено=ai;без детей=!kids|спа=spa;алкоголь включён=alco
Вы с друзьями-выпускниками|Вам по 22, дипломы получены, вас пятеро. Спать собираетесь днём, деньги накоплены подработками, ждать визу никто не будет.|friends|Z|14|тепло=warm;дискотеки=disco;до 250 тыс=p250|море=sea;концерты=concert
Вы на коляске, едете с другом|Вам 38, вы после травмы передвигаетесь на коляске, друг взял отпуск вместе с вами. Море не видели пять лет, заграничный паспорт так и не оформили.|access|R|14|море=sea;до 100 тыс=p100|тишина=quiet;спа=spa
Вы гастроблогер с друзьями|Вам около тридцати, вы с друзьями ведёте блог о еде. Спина не переносит долгие перелёты, зато вы готовы весь день ходить по рынкам и винным дворикам.|friends|Z|9|вино=wine;перелёт ≤3 ч=f3|мастер-классы=master;знакомства=meet;дискотеки=disco
Вы одинокая мама с дочкой 5 лет|Вам 31, вы медсестра и растите дочь одна. Отпуск всего пять дней, а Соня нарисовала зелёное небо и оленя и ждёт именно их. Самолёта она панически боится.|kids|R|5|сияние=nord;без самолёта=f0|гид=guide;животные=animals
Вы пенсионерка, едете одна|Вам 66, вы сорок лет проработали на почте и откладывали понемногу. Соседки были в Турции, а вы хотите рассказать то, чего во дворе ещё не слышали.|old|Z|9|редкое=unique;нагрузка не выше средней=w2;до 130 тыс=p130|тепло=warm;фрукты=fruit
Вы директор после выгорания|Вам 48, вы руководите заводом и забыли, когда выключали телефон. Нужен остров, тишина и никаких совещаний даже мысленно.|solo|Z|9|море=sea;тишина=quiet;редкое=unique|бунгало=bung;без вирусных рисков=safe
Вы с семьёй, у ребёнка астма|Вам с мужем по 35, с вами дочка 4 лет с астмой. Педиатр велел погреть ребёнка у моря, а ипотека велела не увлекаться.|baby|Z|9|тепло=warm;врач=medic;до 120 тыс=p120|аттракционы=rides;каши=porridge
Вы студент-историк|Вам 20, вы на третьем курсе истфака. Стипендия и подработка курьером дают скромную сумму, загранпаспорта нет.|solo|R|5|до 40 тыс=p40;история=hist|халяль=halal;квесты=quest
Вы отец с сыном 14 лет|Вам 46, сыну 14, после развода это ваш первый большой совместный отпуск. Хочется такого, чтобы сын сам убрал телефон.|teen|R|14|горы=mount;животные=animals;до 300 тыс=p300|гейзеры=geyser;сплав=rafting
Вы с мужем после инфаркта|Вам обоим около 60. Муж после инфаркта, но дома сидеть отказывается: хочет смотреть на горы с палубы или из окна.|old|V|9|мало ходить=w1;горы=mount|круиз=cruise;замки=castle
Вы с друзьями, любите Азию|Вам по 27, вас трое, и корейские сериалы с рыночной лапшой давно зовут на восток. Отпуск накоплен за два года, возиться с визами не хочется.|friends|Z|14|море=sea;кухня=food;от 10 дней=D10;до 150 тыс=p150|грязи=mud;мастер-классы=master
Вы классный руководитель|Вам 43, вы везёте 7 «Б» на каникулах. Один ученик на коляске, родители собрали скромную сумму, у детей только паспорта и свидетельства РФ.|access|R|5|поезд=train;до 40 тыс=p40|история=hist;хайтек=hitech;квесты=quest
Вы с мужем-пляжником|Вам 40: вы ведёте небольшой салон и любите витрины, муж признаёт только песок и горизонт. На двоих всего шесть дней.|pair|Z|9|шопинг=shop;песок=sand|хайтек=hitech;верблюды=camel
Вы офисный сотрудник с собакой|Вам 32, вы пять дней в неделю сводите таблицы и соскучились по живым фактам. Корги по кличке Байт едет с вами, это не обсуждается.|solo|R|5|можно с собакой=pet;история=hist;до 60 тыс=p60|выставки=expo;хайтек=hitech;квесты=quest
Вы с бабушкой, дедушкой и младенцем|Едут трое поколений: малыш 9 месяцев, родители и бабушка с дедушкой, которым тяжело ходить. Всем нужно море, а малышу ещё и его привычная каша.|baby|Z|14|море=sea;нагрузка только лёгкая=w1|кухня в номере=kitchen;без вирусных рисков=safe;каши=porridge
Вы удалёнщик с семьёй|Вам с супругом по 37, оба работаете удалённо, дочери 7 лет и она на семейном обучении. Ноябрьскую слякоть решили пропустить целиком.|kids|Z|30|интернет=wifi;тепло=warm;от 21 дня=D21|слоны=elephant;своя кухня=kitchen
Вы с друзьями на выходные|Вам по 24, вас четверо, отпусков нет, есть только выходные. Хочется приключения, о котором можно рассказывать до следующего лета.|friends|R|2|поезд=train|сталкерство=stalk;по крышам=roof;замки=castle
Вы пара дизайнеров|Ей нужны базары, ему древние камни, на всё пять дней.|pair|Z|5|история=hist;шопинг=shop|руины=ruins;фрукты=fruit
Вы вдовец 58 лет, инженер|Хочется тихо посидеть с бокалом и подумать.|solo|R|9|вино=wine;тишина=quiet|паломнические места=pilgrim;деревни=village
Вы семья с сыном-ныряльщиком|Сын сдал на первый дайверский разряд, бюджет расписан.|kids|Z|14|дайвинг=dive|верблюды=camel;квесты=quest
Вы супруги-биологи|Всю жизнь изучали жирафов по статьям.|pair|V|9|животные=animals;тепло=warm|редкое=unique;бунгало=bung
Вы трое друзей-кулинаров|Нужны горы, халяльный стол и новые специи.|friends|Z|9|горы=mount;халяль=halal|верблюды=camel;мастер-классы=master;деревни=village
Вы геймдизайнер, едете один|Ищете идеи для киберпанк-уровня.|solo|V|14|хайтек=hitech|аттракционы=rides;шопинг=shop
Вы клуб любителей производства|Пятеро технологов хотят увидеть старину и цеха.|friends|Z|9|история=hist;фабрики=factory|гид-переводчик=guide;руины=ruins
Вы друзья-моржи|Жара вас утомляет, лёд бодрит.|friends|R|9|экстрим=extreme;холод=cold|альтернативная история=alt;деревни=village
Вы мама с дочкой-наездницей|Есть только выходные, дочь грезит конями.|kids|R|2|лошади=horse;поезд=train|молочные каши=porridge;деревни=village
Вы дедушка с бабушкой и суставами|Врач прописал грязи, а телевизор надоел.|old|R|14|грязи=mud;минводы=mineral|соляные пещеры=salt;своя кухня=kitchen
Вы реставратор, едете одна|Мечтаете о городе, вырезанном в скале.|solo|Z|9|руины=ruins;море=sea|паломнические места=pilgrim;грязи=mud
Вы пара путешественников-бывалых|Обычные пляжи наскучили.|pair|Z|14|редкое=unique;песок=sand;деревни=village|экстрим=extreme;животные=animals
Вы пенсионер с радикулитом|Хочется моря, грязи и свободы от расписания.|old|Z|14|грязи=mud;море=sea|дикарём=self;мастер-классы=master
Вы семья с двумя подростками|Подросткам нужны кони и вёсла, паспорта только РФ.|teen|R|9|лошади=horse;сплав=rafting|альтернативная история=alt;бунгало=bung
Вы четверо коллег-геологов|Хочется увидеть, как земля кипит.|friends|R|9|гейзеры=geyser|экстрим=extreme;горный воздух=air
Вы друзья-астрономы|Ловите небо, самолёты переносите нормально.|friends|R|5|сияние=nord|сталкерство=stalk;альтернативная история=alt
Вы компания диджеев|Крыши днём, танцы ночью, визы некогда.|friends|Z|5|по крышам=roof;дискотеки=disco|сталкерство=stalk;концерты=concert
Вы отец с дочерью 15 лет|Дочь согласна ехать только туда, где есть квесты и крыши.|teen|R|5|квесты=quest;по крышам=roof|выставки=expo;концерты=concert
Вы бывший библиотекарь|Ходить тяжело, а читать и слушать хочется.|old|R|9|круиз=cruise|концерты=concert;библиотека=library
Вы семья с мальчиком и спаниелем|Собаку не с кем оставить, сын просит байдарку.|kids|R|5|можно с собакой=pet;сплав=rafting|лошади=horse;тишина=quiet
Вы друзья-сомелье|Вино днём, музыка ночью, долго не летаете.|friends|Z|9|вино=wine;дискотеки=disco|мастер-классы=master;деревни=village
Вы востоковед, едете одна|Защитили диссертацию и хотите увидеть караваны.|solo|Z|9|верблюды=camel;история=hist|паломнические места=pilgrim;гид-переводчик=guide
Вы веган-инструктор по йоге|Едете одна за тишиной и слонами.|solo|Z|14|веган-меню=vegan;слоны=elephant|деревни=village;встречи с людьми=meet
Вы пара на годовщину|Мечтаете о домике над водой.|pair|Z|9|бунгало=bung;дайвинг=dive|низкий риск инфекций=safe;уединение=quiet
Вы семья с сыном на коляске|Сыну 10, он мечтает об аттракционах и море.|kids|Z|9|доступная среда=access;аттракционы=rides|хайтек=hitech;низкий риск инфекций=safe
Вы семья писателя|Пишете роман и зимуете вместе с детьми.|kids|Z|30|слоны=elephant;от 21 дня=D21|своя кухня=kitchen;мастер-классы=master
Вы пара архитекторов|Шенген открыт, хочется замков с воды.|pair|V|9|круиз=cruise;замки=castle|гид-переводчик=guide;горы=mount
Вы танцоры сальсы|Едете компанией к музыке и лошадям.|friends|Z|14|лошади=horse;дискотеки=disco|концерты=concert;мясное меню=meat
Вы пара шеф-поваров в отпуске|Хотите не готовить, а учиться и отдыхать.|pair|Z|9|всё включено=ai;спа=spa|мастер-классы=master;алкоголь включён=alco
Вы на коляске, с вами мама и пёс|Море нужно всем, пса не бросите.|access|R|14|море=sea;можно с собакой=pet|своя кухня=kitchen;низкий риск инфекций=safe`.split('\n').map(l => {
    const [title, story, who, doc, days, hard, wish] = l.split('|');
    const kv = s => s.split(';').map(x => x.split('='));
    return { title, story, who, doc, days: +days, hard: kv(hard), wish: kv(wish) };
  });
  const I = `корректор и настройщик, 130|она берёт ночные тексты, +25|35|60
пенсия и подработка в архиве, 55|консультации по отчётности, +20|90|100
программист, 180|заказы на фрилансе, +70|80|100
две пенсии инженера и учителя, 75|сдают гараж, +8|80|90
фотограф на гонорарах, 150|продажа снимков в фотобанки, +50|100|300
офис и ветклиника, 260|мама печёт веган-торты, +40|170|200
два младших специалиста, 170|он переводит с арабского, +40|190|200
владелец сервиса и юрист, 600|сдают квартиру, +60|320|350
оклад преподавателя, 60|репетиторство, +30|45|80
оклад и репетиторство, 90|публичные лекции, +50|90|130
оклад, репетиторы и лекции, 180|летние курсы, +40|180|250
хирург и дизайнер, 380|дежурства и частные проекты, +80|140|150
пять выпускников, по 55|летняя работа курьером, +25|220|250
инженер на удалёнке, 90|сборка сайтов, +20|70|100
маркетолог и блог, 140|рекламные интеграции, +40|65|80
медсестра, 75|уколы на дому, +15|65|70
пенсия, 32|вязание на заказ, +10|95|130
руководитель завода, 500|место в совете директоров, +100|240|330
семья с ипотекой, 160|мама ведёт соцсети клиентов, +25|90|120
стипендия и курьерство, 35|экскурсии для школьников, +15|30|40
инженер, 220|монтаж по выходным, +60|150|300
две пенсии, 80|сдают дачу, +25|290|300
три молодых специалиста, по 110|фриланс, +30|130|150
учитель с классным руководством, 65|репетиторство, +25|35|40
салон и менеджер по продажам, 250|она продаёт онлайн-курсы, +50|160|170
бухгалтер-операционист, 80|отчёты для ИП, +30|30|60
два инженера и две пенсии, 280|дедушка чинит технику, +20|90|100
два удалёнщика, 350|сдают квартиру на время зимовки, +60|250|260
четверо начинающих, по 60|ведущие на праздниках, +15|12|15
два фрилансера, 160|иллюстрации на заказ, +30|65|90
инженер, 110|чертежи по вечерам, +25|70|90
прораб и кассир, 170|ремонты по выходным, +30|85|100
два доцента, 220|экспертизы, +80|300|360
три повара, по 90|банкеты, +30|180|200
разработчик игр, 320|лекции, +40|340|380
технологи, по 120|консалтинг, +40|180|200
монтажники, по 100|альпинистские работы, +50|110|130
бухгалтер, 70|отчёты ИП, +10|20|30
две пенсии, 60|продажа рассады, +10|80|90
реставратор, 110|частные заказы, +50|150|170
юрист и врач, 300|консультации, +50|210|240
пенсия и охрана, 65|ремонт часов, +15|90|140
водитель и фельдшер, 140|такси по вечерам, +30|40|100
геологи, по 180|отчёты по договорам, +40|280|300
инженеры, по 85|репетиторство, +20|65|80
диджеи, по 80|свадьбы, +40|80|100
менеджер, 130|аренда гаража, +10|45|60
пенсия, 30|корректура, +15|85|90
учитель и электрик, 120|проводка на дачах, +20|40|55
официанты, по 75|дегустации, +25|70|85
научный сотрудник, 80|переводы, +40|95|110
инструктор, 120|онлайн-группы, +40|175|200
два менеджера, 350|инвестиции, +40|320|350
два инженера, 280|чертежи, +40|160|180
гонорары и зарплата, 330|сценарии, +60|250|300
архитекторы, 380|проекты коттеджей, +70|300|340
тренеры, по 95|выступления, +35|230|250
два шефа, 260|кейтеринг, +40|150|180
удалённый оператор и пенсия, 90|набор текстов, +15|70|80`.split('\n');
  // на тур идёт только подработка; состав: взрослые:возраст детей
  const GROUP = '2 1:6 1 2 1 2:8,11 2 2 1 1 1 2 5 2 3 1:5 1 1 2:4 1 1:14 2 3 1:13,13,13,13,13,13 2 1 4:0.75 2:7 4 2 1 2:12 2 3 1 5 4 1:10 2 1 2 1 2:13,15 4 4 4 1:15 1 2:9 4 1 1 2 2:10 2:7,10 2 4 2 2'.split(' ');
  const share = a => a < 2 ? 0.1 : a < 12 ? 0.8 : 1; // учебное упрощение
  const cost = (s, x) => Math.round(x.p * s.units);
  // дополнительные пожелания (по порядку заданий): чтобы плюсы можно было набрать по 3–4 пунктам
  const MORE = ["гастрономия=food","история=hist;гид-переводчик=guide","мастер-классы=master;знакомства=meet","знакомства=meet;животные=animals","деревни=village;гид-переводчик=guide","деревни=village;гид-переводчик=guide","гид-переводчик=guide;спа=spa","","горы=mount","выставки=expo;гастрономия=food","тишина=quiet","замки=castle;мастер-классы=master","лошади=horse;квесты=quest","","гастрономия=food","","мастер-классы=master;знакомства=meet","знакомства=meet;спа=spa","животные=animals;гид-переводчик=guide","деревни=village;выставки=expo","гид-переводчик=guide;спа=spa","спа=spa;тишина=quiet","горы=mount;спа=spa","выставки=expo","тишина=quiet;гид-переводчик=guide","замки=castle","лошади=horse","квесты=quest;мастер-классы=master","гастрономия=food","мастер-классы=master;знакомства=meet","мастер-классы=master;знакомства=meet","знакомства=meet;гид-переводчик=guide","деревни=village;гид-переводчик=guide","гид-переводчик=guide","гид-переводчик=guide;спа=spa","спа=spa;гастрономия=food","горы=mount;выставки=expo","выставки=expo;гастрономия=food","тишина=quiet;замки=castle","замки=castle;история=hist","лошади=horse;тишина=quiet","квесты=quest;гастрономия=food","гастрономия=food;животные=animals","история=hist;знакомства=meet","мастер-классы=master;животные=animals","знакомства=meet;животные=animals","животные=animals;замки=castle","деревни=village;выставки=expo","гид-переводчик=guide;спа=spa","спа=spa;гастрономия=food","горы=mount;гастрономия=food","выставки=expo;тишина=quiet","замки=castle;спа=spa","замки=castle;гид-переводчик=guide","","квесты=quest;деревни=village","","история=hist;тишина=quiet","мастер-классы=master;спа=spa"];
  S.forEach((s, i) => {
    if (MORE[i]) s.wish.push(...MORE[i].split(';').map(x => x.split('=')));
    const [job, side, b0, b] = I[i].split('|');
    Object.assign(s, { job, side, b0: +b0, b: +b, hard: s.hard.filter(h => !/^p\d/.test(h[1])) });
    const [ad, ages] = GROUP[i].split(':');
    s.adults = +ad;
    s.kids = ages ? ages.split(',').map(Number) : [];
    s.units = s.adults + s.kids.reduce((a, k) => a + share(k), 0);
    s.rate = +side.split('+')[1] * (/по \d+/.test(job) ? s.adults : 1);
  });
  const base = (s, b = s.b) => [['Кто: ' + WHO[s.who][0], WHO[s.who][1]], [DOC[s.doc][0], DOC[s.doc][1]], [`до ${s.days} дн.`, x => x.d <= s.days], ['хватает накоплений', x => cost(s, x) <= b]];
  const conds = (s, b) => [...base(s, b), ...s.hard.map(([n, c]) => [n, x => test(c, x)])];

  const test = (c, x) => {
    if (c[0] === '!') return !x.t.includes(c.slice(1));
    const m = c.match(/^([pdDfvw])(\d+)$/);
    if (!m) return x.t.includes(c);
    return m[1] === 'D' ? x.d >= +m[2] : x[m[1]] <= +m[2];
  };
  const pass = (s, x, b) => conds(s, b).every(([, f]) => f(x));
  const score = (s, x) => s.wish.reduce((a, [, c], i) => a + (test(c, x) ? s.wish.length - i : 0), 0) - Math.ceil(cost(s, x) / s.rate);
  const solve = (s, b = s.b) => {
    const ok = P.filter(x => pass(s, x, b)).sort((a, b) => score(s, b) - score(s, a) || a.p - b.p);
    return { ok, max: ok[0] ? score(s, ok[0]) : 0, win: ok.slice(0, 1) };
  };
  S.forEach(s => {
    const ok = P.filter(x => pass(s, x, Infinity)).sort((a, b) => score(s, b) - score(s, a) || a.p - b.p);
    const min = Math.min(...ok.map(x => cost(s, x)));
    s.rate = Math.max(s.rate, Math.ceil(min / 12 / 5) * 5);
    s.months = Math.min(12, Math.ceil(cost(s, ok[0]) / s.rate));
    s.months = Math.max(s.months, Math.ceil(min / s.rate));
    s.b = s.rate * s.months;
  });
  if (typeof module !== 'undefined') module.exports = { S, P, solve, score, conds };

  const TAG = { warm: 'тепло', mild: 'умеренно', cold: 'холодно', sea: 'море', sand: 'песок', ai: 'всё включено', kids: 'для детей', quiet: 'тихо', party: 'ночная жизнь', hist: 'история', food: 'гастрономия', spa: 'спа', dive: 'дайвинг', train: 'поезд', medic: 'врач рядом', wifi: 'быстрый интернет', unique: 'редкое направление', mount: 'горы', animals: 'животные', vegan: 'веган-меню', halal: 'халяль', nord: 'сияние', access: 'доступная среда', cruise: 'круиз', adult: 'только 16+', shop: 'шопинг', art: 'искусство', wine: 'вино', teen: 'клуб подростков', pet: 'можно с питомцем', disco: 'дискотеки', guide: 'гид-переводчик', safe: 'низкий риск инфекций', alt: 'альтернативная история', extreme: 'экстрим', bus: 'экскурс. автобус', self: 'можно дикарём', apart: 'апартаменты', bung: 'бунгало', fruit: 'фрукты', kitchen: 'своя кухня', meat: 'мясное меню', porridge: 'молочные каши', alco: 'алкоголь включён', master: 'мастер-классы', mud: 'грязи', mineral: 'минводы', salt: 'соляные пещеры', geyser: 'гейзеры', sun: 'солнце', air: 'горный воздух', rafting: 'сплав', camel: 'верблюды', horse: 'лошади', elephant: 'слоны', ruins: 'руины', stalk: 'сталкерство', roof: 'крыши', quest: 'квесты', rides: 'аттракционы', meet: 'встречи с людьми', expo: 'выставки', concert: 'концерты', library: 'библиотека', hitech: 'хайтек', castle: 'замки', factory: 'фабрики', village: 'деревни', pilgrim: 'паломничество', dom: 'по России', rfp: 'въезд по паспорту РФ' };
  const VISA = ['без визы', 'виза по прилёте/эл.', 'консульская виза'];
  const info = (x, s) => `<b>${x.n}</b>: ${cost(s, x)} тыс ₽, ${x.d} дн., ${x.f ? x.f + ' ч лёта' : 'поезд'}, ${VISA[x.v]}, физ. нагрузка ${['лёгкая', 'средняя', 'высокая'][x.w - 1]}; ${x.t.map(t => TAG[t]).join(', ')}`;

  function make(s, L) {
    const { max, win: [w] } = solve(s), size = [6, 8, 10, 12][L - 1];
    const fits = x => base(s).slice(0, 3).every(([, f]) => f(x));
    const given = P.filter(fits).length >= 6; // иначе выбирать не из чего: условия остаются строками
    const rest = shu(P.filter(x => x !== w && (!given || fits(x))));
    const trap = rest.filter(x => !pass(s, x) && score(s, x) >= max).slice(0, 2);
    const near = rest.filter(x => !trap.includes(x) && (pass(s, x) || conds(s).filter(([, f]) => !f(x)).length === 1)).slice(0, size >> 1);
    const fill = rest.filter(x => !trap.includes(x) && !near.includes(x));
    const rows = [w, ...trap, ...near, ...fill].slice(0, size).sort((a, b) => a.g - b.g || Math.random() - 0.5);
    const blocks = [
      ['ЧТО НУЖНО', given ? base(s).slice(3) : base(s)],
      ['ОГРАНИЧЕНИЯ', s.hard.map(([n, c]) => [n, x => test(c, x)])],
      ['БАЛЛЫ', s.wish.map(([n, c], i) => [`+${s.wish.length - i} ${n}`, x => test(c, x)])]
    ].filter(b => b[1].length);
    const cols = blocks.flatMap(b => b[1].map(([n, f], i) => ({ n, f, sep: i ? '' : ' sep' })));
    return { s, w, rows, blocks, cols, max, given };
  }

  function html({ s, rows, blocks, cols, given }) {
    const sep = i => !i || rows[i - 1].g !== rows[i].g ? ' sep' : '';
    let k = 0;
    const body = blocks.map(([name, list]) => `<tr><th class="tr-s" colspan="${rows.length + 1}">${name}</th></tr>` + list.map(() => {
      const c = k++;
      return `<tr><th class="r">${cols[c].n}</th>${rows.map((x, i) => `<td class="lgp-c tr-c${sep(i)}" data-i="${i}" data-k="${c}" data-s="0" onclick="trTap(this)"></td>`).join('')}</tr>`;
    }).join('')).join('');
    const head = sec.map((name, g) => {
      const n = rows.filter(x => x.g === g).length;
      return n ? `<th class="g sep" colspan="${n}">${name}</th>` : '';
    }).join('');
    return `<div class="lgp"><div><b>${s.title}</b><p>${s.story}</p><p><b>Едут:</b> взрослых ${s.adults}${s.kids.length ? `; дети: ${s.kids.map(k => `${k < 1 ? '9 мес.' : k + ' л.'} (${share(k) * 100}% цены)`).join(', ')}` : ''}. Цены туров указаны сразу за всех, кто едет.<br><b>Вариант подработки:</b> ${s.side.split(', +')[0]}, ${s.rate} тыс ₽ в месяц на всех; копим ${s.months} мес. Зарплата идёт на жизнь.</p>
<p><b>Хотим:</b> ${s.wish.map(([n], i) => `${n} (+${s.wish.length - i})`).join(', ')}.${s.months ? ' Каждый месяц накоплений: −1 балл.' : ''}</p>
<ul class="lgp-cl s">${rows.map(x => `<li><details${innerWidth > 900 ? ' open' : ''}><summary><b>${x.n}</b> · ${cost(s, x)} тыс ₽</summary>${info(x, s).replace(/^<b>.*?<\/b>: /, '')}</details></li>`).join('')}</ul></div>
<div><div class="lgp-sc"><table class="lgp-t">
<tr><th class="r${given ? ' lgp-given' : ''}" rowspan="2">${given ? `УЖЕ УЧТЕНО:${base(s).slice(0, 3).map(([n]) => `<div>${n}</div>`).join('')}` : 'ЧТО ПОЛУЧАЕМ →'}</th>${head}</tr>
<tr>${rows.map((x, i) => `<th class="v tr-p${sep(i)}" data-i="${i}" onclick="trPick(this)"><span>${x.n}</span></th>`).join('')}</tr>${body}${s.months ? `<tr><th class="r">копить, мес. (−1 балл за мес.)</th>${rows.map((x, i) => `<td class="lgp-c${sep(i)}"><input class="tr-m" size="2" style="width:2.2em" data-i="${i}" type="text" inputmode="numeric" maxlength="2" autocomplete="off" aria-label="Сколько месяцев копить: ${x.n}"></td>`).join('')}</tr>` : ''}
</table></div>
<div class="lgp-hr"><div class="lgp-h">Ячейки: ✓ → ✕ → пусто. Ответ: тап по названию тура.</div><button class="lgp-fsb" onclick="lgpFs()">⛶ На весь экран</button></div>
<div class="lgp-res" id="lgp-res" style="display:none"></div>
<div class="lgp-bb"><button class="opt lgp-b" id="tr-check" onclick="trCheck()">Проверить</button><button class="opt lgp-b" id="lgp-next" onclick="lgpNext()" style="display:none">Далее →</button></div></div></div>`;
  }

  if (typeof window !== 'undefined') {
    window.trTap = el => {
      if (STATE.answered) return;
      const v = (+el.dataset.s + 1) % 3;
      el.dataset.s = v;
      el.textContent = ['', '✓', '✕'][v];
    };
    window.trPick = el => {
      if (STATE.answered) return;
      document.querySelectorAll('.tr-p').forEach(e => e.classList.toggle('on', e === el));
    };
    window.trCheck = () => {
      const el = document.querySelector('.tr-p.on'), t = STATE.curTask;
      if (STATE.answered || !el) return;
      const g = t.tr, ok = g.rows[el.dataset.i] === g.w;
      document.querySelectorAll('.tr-c').forEach(c => {
        const v = g.cols[c.dataset.k].f(g.rows[c.dataset.i]), m = c.textContent;
        if ((m === '✓' && !v) || (m === '✕' && v)) c.classList.add('no');
        c.textContent = v ? '✓' : '✕';
      });
      document.querySelectorAll('.tr-m').forEach(m => {
        const v = Math.ceil(cost(g.s, g.rows[m.dataset.i]) / g.s.rate);
        if (m.value.trim() && +m.value !== v) m.parentNode.classList.add('no');
        m.value = v;
        m.disabled = true;
      });
      if (!ok) el.classList.add('bad');
      document.querySelector(`.tr-p[data-i="${g.rows.indexOf(g.w)}"]`).classList.add('good');
      const extra = g.s.months ? null : solve(g.s, g.s.b0).win[0];
      t.explain = `${g.s.months ? '' : `Без подработки (до ${g.s.b0} тыс): ${extra ? extra.n : 'ни один тур не подходит'}. `}Решение: ${g.w.n}. Проходит все условия, баллы: ${g.max}. Альтернативы: ${solve(g.s).ok.slice(1).map(x => x.n).join(', ') || 'нет'}.`;
      STATE.answered = true;
      stopTimer();
      STATE.scTot++;
      if (ok) STATE.scOk++;
      showFb(ok, t.ans);
      updScore();
      document.getElementById('tr-check').disabled = true;
      document.getElementById('nxt-btn').style.display = 'block';
      window.lgpAfter && lgpAfter(ok, ok ? '✓ Верно' : '✕ Неверно. Верный тур: ' + g.w.n);
    };
  }

  let deck = [];
  if (typeof CATS !== 'undefined') CATS.tour = {
    name: 'Подбери тур', desc: 'Тренажёр менеджера по туризму',
    icon: '🧳', bg: '#dceefb', fg: '#0b3d63',
    gen() {
      if (!deck.length) deck = shu(S);
      const g = make(deck.pop(), getLvl().id);
      window.lgpSoon && lgpSoon();
      return { q: 'Выберите единственный тур: все условия обязательны, затем максимум баллов, при равенстве дешевле.', vis: html(g), opts: [], ans: g.w.n, timer: 86400, tr: g };
    }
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

  if (typeof document !== 'undefined' && !document.getElementById('tour-css')) document.head.insertAdjacentHTML('beforeend', `<style id="tour-css">
.lgp-t .tr-s{text-align:left;padding:.2em .6em;font-size:.8em}
.lgp-t th.tr-s{background:var(--border2);color:var(--title);letter-spacing:.08em;padding:.45em .7em;box-shadow:inset 4px 0 0 var(--title)}
.lgp-t input.tr-m{box-sizing:border-box!important;width:2.2em!important;min-width:0!important;max-width:2.2em!important;height:2em!important;margin:0!important;padding:0!important;border:1px solid var(--border2)!important;border-radius:6px!important;background:transparent!important;color:inherit;font:inherit;text-align:center!important}
.lgp-t .lgp-given{font-size:.85em;line-height:1.3;padding:.5em .6em;vertical-align:middle}
.lgp-t .lgp-given div{font-weight:400;margin-top:.3em}
.lgp-t .tr-p{cursor:pointer}
.lgp summary{cursor:pointer;padding:.25em 0}
.modal:has(.lgp) .modal-foot{position:sticky;bottom:0;z-index:10;background:var(--bg)}
.lgp-t .tr-p.on{box-shadow:inset 0 0 0 2px var(--title)}
.lgp-t .tr-p.good{background:var(--green-bg);color:var(--green)}
.lgp-t .tr-p.bad{background:rgba(229,57,53,.42)}
</style>`);
})();

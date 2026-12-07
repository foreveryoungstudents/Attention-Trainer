/* ═══════════════════════════════════════
   СКОРОВОРКИ  (раздел «Речь и словесное внимание»)
   ГРУППЫ ПО ДЛИНЕ: все скороговорки поровну делятся на 4 группы (короткие / средние / длинные / очень длинные — по числу букв)
          + личная группа «★ Мои» (избранное). В группе — поле номеров по числу скороговорок/* ═══════════════════════════════════════
   СКОРОВОРКИ  (раздел «Речь и словесное внимание»)
   РАЗДЕЛЫ ПО ДЛИНЕ: 100 скороговорок поровну делятся на 4 раздела по 25 (по числу букв: короткие → длинные). Каждый уровень берёт
          скороговорки ТОЛЬКО из своего раздела (ур. 1 — раздел 1, … ур. 4 — раздел 4). Поле выбора — 5×5 клеток; клетка открывает
          одну случайную скороговорку раздела. Личная подборка «★ Мои» (из любых разделов) включается кнопкой. На карточке: «★ В избранное»,
          «🎲 Другая» (случайная из того же раздела), счётчик прочтений.
   1 ур.: поле 5×5 из скороговорок раздела 1 → выбранную прочитать вслух, записать себя, прослушать запись; рядом — прошлая попытка для сравнения
   2 ур.: поле 5×5 из скороговорок раздела 2 → метроном на 60 секунд с выбранной; темп и громкость регулируются, можно запускать снова;
          «Разгон» (+10 уд/мин каждые 15 с), подсветка слов в такт; запоминается рекорд темпа
   3 ур.: «Снежный ком» (как в категории Snowball) на скороговорках раздела 3: части (слова) появляются по одной и исчезают;
          на контрольных остановках надо нажать ВСЕ части с самого начала по порядку; одна ошибка — конец цепочки
   4 ур.: раздел 4 (самые длинные, 25 шт.) = 5 сетов по 5 скороговорок (+ «случайный сет»): прочитать сет вслух, записать себя, прослушать; речь проверяется по всему сету
   Озвучки нет — только запись своего голоса и её прослушивание.
   Проверка речи (уровень 1): распознавание голоса браузером (Web Speech API) сверяет слова и темп → 🌱 росток / 🌸 цветочек / 🌞 солнышко
   (пороги — SPEECH_ACC_OK и SPEECH_FAST). Если распознавания нет (Firefox, нет интернета, нет доступа) — те же три значка кнопками, оценка сама.

   ОФОРМЛЕНИЕ
     Весь внешний вид — в style.css, раздел «Скороговорки» (классы tg-*). В этом файле нет цветов и размеров,
     только имена классов; кнопки и плашки берутся из общих .btn-sm / .btn-main / .next-btn / .opt.
     Весь вид категории — раздел «Скороговорки» в style.css: цвета, шрифты и размеры задаются переменными --tg-* в начале раздела
     (менять там, в одном месте); в этом файле стилей нет, кроме ширины полосы прогресса метронома.
     Единственный «живой» размер, который ставит скрипт, — ширина полоски метронома (style.width).

   КАК ПОДКЛЮЧИТЬ
     index.html : <script src="js/categories/tongue.js"></script>
     engine.js  : в noAutoTimer добавить 'tongue'; в loadTask добавить
                  else if (tp === 'tongue') renderTongue();
     registry.js: в раздел «Речь и словесное внимание» добавить 'tongue' в cats
   КАК МЕНЯТЬ ТЕКСТЫ
     Все тексты записаны строфами: каждая строка стиха — на своей строке, пустая строка — граница строфы.
     Везде на экране тексты показываются именно так (white-space: pre-line).
     TG_LONG   — все скороговорки: РОВНО 100 (4 раздела × 25). НОМЕР = ПОЗИЦИЯ В СПИСКЕ (с 1): номера считаются
                 автоматически по порядку, комментарий // N после каждого текста — для удобства поиска.
                 Раздел определяется длиной текста (по числу букв): 25 самых коротких → раздел 1 (ур. 1), следующие 25 → раздел 2 (ур. 2),
                 дальше раздел 3 (ур. 3) и раздел 4 (ур. 4, самые длинные). Добавил/удалил текст — разделы пересчитаются сами;
                 чтобы везде оставалось 5×5, держи общее число скороговорок кратным 4 (лучше ровно 100).
     TG_SNOW   — СЕЙЧАС НЕ ИСПОЛЬЗУЕТСЯ: «снежный ком» берёт скороговорки своего раздела (snowTexts); список оставлен, чтобы тексты не пропали.
                 (Если в текст вставить «|», ком будет расти по частям-словосочетаниям, а не по словам.) */
(function () {
  /* Номер фрагмента = позиция в списке (с 1). null — пустое место (номера нет). */
  const TG_LONG = [
`Зачерпнула цапля чашкой
чай целебный из ромашки.
Целый чан у цапли чая.
Цапля — врач, больных встречает.`,  // 1
`Череповчане те же англичане,
только не чают про тех англичане.`,  // 2
`Цыплёнок с курицей
пьёт чай на улице.`,  // 3
`Сачок зацепился за сучок.`,  // 4
`Як якчонка поучает
и нотации читает:
«Делай так, как як вещает» —
строго-настрого стращает —
«Станет явью мечта ячея —
стать бы яком настоящим».`,  // 5
`В ночи не кирпичи
лопочут на печи,
лопочут на печи
в опаре калачи.`,  // 6
`Чёрной ночью чёрный кот
прыгнул в чёрный дымоход.`,  // 7
`Наша дочь речистая.
У неё речь чистая.
Течёт речка.
Печёт печка.`,  // 8
`Были галчата в гостях у волчат.
Были волчата в гостях у галчат.
Нынче волчата галдят как галчата,
и как волчата, галчата молчат.`,  // 9
`Добыл бобов бобыль,
забыл бобыль костыль,
а баба бобыля
добыла киселя.`,  // 10
`Белый снег, белый мел.
Белый сахар тоже бел.
А вот белка не бела.
Белой даже не была.`,  // 11
`Дубовый столб стоит столбом.
В него баран уперся лбом.
Хотя не жаль барану лба,
но лбом не сбить ему столба.`,  // 12
`Бык тупогуб,
тупогубенький бычок.
У быка бела губа была тупа.`,  // 13
`Бублик сахарный
в блюдце плюхнулся.`,  // 14
`Все бобры для своих бобрят добры.`,  // 15
`Банкир бросал банкноты из блокнота.
Банкрот, бурча, бранил банкира мота.`,  // 16
`Брит Клим брат,
брит Игнат брат,
а брат Панкрат бородат.`,  // 17
`У боярина-бобра
нет богатства, нет добра.
Два бобрёнка у бобра —
лучше всякого добра.`,  // 18
`А в лесу у лисы на носу оса,
а в песках на спине у осла — полоса.
От укуса осы у лисы — две слезы,
от седла — полоса на спине у осла.`,  // 19
`Съел Валерик вареник,
а Валюшка — ватрушку.`,  // 20
`Стоит воз овса,
а возле воза — овца.`,  // 21
`Варвара варенье доваривала,
доваривала, да приговаривала:
«Варись, ты моё вареньице,
всем внукам на угощеньице».`,  // 22
`Расчувствовавшаяся Варвара
расчувствовала черствого барана.`,  // 23
`Громкоголосые гавайцы
громко готовили гарнир.`,  // 24
`Бабе-Яге магия не помогает.`,  // 25
`Гво́здики в заборе,
а гвозди́ки в вазоне.`,  // 26
`На неё глазели глаза газели.`,  // 27
`Змей Горыныч, взгромоздясь,
сел на гору весь дымясь.`,  // 28
`Грозди рябины на солнце горят.
Рябит от рябины в глазах у ребят.`,  // 29
`Собирала Маргарита
маргаритки на горе,
потеряла Маргарита
маргаритки во дворе.`,  // 30
`Сапог не в пору Прасковье до поры.
До города — в гору, от города — с горы.
С горы — не в гору,
в гору — не с горы.
Мы новые Прасковье купили сапоги.`,  // 31
`Из кузова в кузов шла перегрузка арбузов.
В грозу в грязи от груза арбузов
развалился кузов.`,  // 32
`Тащил Авдей мешок гвоздей.
Тащил Гордей мешок груздей.
Авдей Гордею дал гвоздей,
Гордей Авдею дал груздей.`,  // 33
`Пал град на пять гряд.
Грач сгоряча осерчал на грача.`,  // 34
`Дятел лечит древний дуб.
Добрый дятел дубу люб.`,  // 35
`А мне не до недомогания.`,  // 36
`Догу Гогу не догнать.
Долго Гогу догу гнать.`,  // 37
`Не видно — ликвидны ли акции
или неликвидны.`,  // 38
`Без дна ли бездна?`,  // 39
`Дорогие диадемы
дарят дамам в дни рожденья.`,  // 40
`Несдержанность сдержим
внутренним стержнем.`,  // 41
`Ужа ужалила ужица.
Ужу с ужицей не ужиться.
Уж от ужаса стал уже.
Ужа ужица съест на ужин.`,  // 42
`Жук жужжит над абажуром.`,  // 43
`Жужжит над жимолостью жук.
Тяжёлый на жуке кожух.
Я жук, давно я тут живу.
Жужжу, кружу, с ежом дружу.`,  // 44
`У ежа в гостях ужата,
у ужа в гостях ежата.
Учит бегать ёж ежат.
Учит ползать уж ежат.`,  // 45
`Цветные одежды дарили надежду,
цвели на Надежде цветные одежды.`,  // 46
`Все клёны стали рыжие,
и ни один не дразнится:
раз всё равно все рыжие,
кому какая разница.`,  // 47
`Женя с Жанной подружилась.
Дружба с Жанной не сложилась.
Чтобы жить с друзьями дружно,
обижать друзей не нужно.`,  // 48
`Дирижёр пейзажем поражён.`,  // 49
`У Зины-Зинули болит задний зуб.
Поэтому Зина не может есть суп.`,  // 50
`Встретиться змей и змея захотели.
Встретиться змей и змея не сумели.
Змей — в облаках, а змея — на земле.
Надо бы змею спуститься к змее.`,  // 51
`Зелёная берёза стоит в лесу,
Зоя под берёзой поймала стрекозу.`,  // 52
`Зимним утром от мороза
на заре звенят берёзы.`,  // 53
`Верзила-динозавр дерзил зря.`,  // 54
`Зарядка требуется
для тренировки и разрядки.`,  // 55
`Лизкина киска лизнула Лизку.`,  // 56
`Зимой поле белое,
промёрзло-заледенелое.`,  // 57
`Майе на ярмарке в мае
купили маленькую майку с каймой.`,  // 58
`Села мышка в уголок,
съела бублика кусок.`,  // 59
`Зиновий, познакомь-ка
знакомого с незнакомкой.`,  // 60
`Из соседнего колодца
целый день водица льётся.`,  // 61
`Палку толкал лапкой Полкан,
потом Полкан из Байкала лакал.`,  // 62
`Свёкла у Фёклы мокла и сохла.
Сохла и мокла, пока не поблёкла.`,  // 63
`Рите — открытка с Кипра,
а Виктору — открытка с Крита.
От Риты — открытка с Крита,
от Виктора — открытка с Кипра.`,  // 64
`Сорок сорок в короткий срок
съели сырок.`,  // 65
`Утром, присев на зелёном пригорке,
учат сороки скороговорки.`,  // 66
`Оксана таксе по таксофону
такси заказала.
Сев в такси, спросила такса:
«А у вас какая такса?»
Ей таксист ответил так:
«Возим такс мы просто так-с».`,  // 67
`Если с таксой драться,
такса станет кусаться.
Если к таксе с лаской,
станет такса сказкой.`,  // 68
`Микромир комара Макара
микроскопический,
а макромир комара Макара
макроскопический.`,  // 69
`Кровельщик Кирилл
криво крышу крыл.
Перекрыть крышу
пригласили Гришу.`,  // 70
`Крошка-картошка
нравится кошке,
лежит на окошке —
стынет немножко.`,  // 71
`Мы ели, ели ершей у ели.
Их еле-еле у ели доели.`,  // 72
`На мели мы налима лениво ловили.
Меняли налима вы мне на линя.
О любви не меня ли вы мило молили,
и в туманы лимана манили меня?`,  // 73
`Марина грибы мариновала.
Марина малину перебирала.
Марина малину ела,
малину ела и млела.
Корзинку малины умяла.
Марине корзины мало.
Звала по малину Марина Галину.
Галина Марину звала по калину.`,  // 74
`Мыла Мила мишку мылом.
Мила мыло уронила.
Уронила Мила мыло,
мишку Мила не домыла.`,  // 75
`Вымыли мышки миску для мишки.`,  // 76
`Лилипут на плоту
ловил плотву.`,  // 77
`Переплелась и перезапуталась
петля полёта птеродактиля.`,  // 78
`Про пёстрых птиц поёт петух,
про перья пышные, про пух.`,  // 79
`Проверяли, проверяли,
да недопроверили.
Перепроверять пробовали,
да недоперепроверили.`,  // 80
`Речистый парень не плечист,
плечистый парень не речист.`,  // 81
`Изобретательный изобретатель
изобрёл хитрое приспособление.`,  // 82
`Природа рада
приросту растительности.`,  // 83
`У пруда в траве во мраке
шуршат раки в шумной драке.`,  // 84
`Стаффордширский терьер ретив,
а черношерстный ризеншнауцер резв.`,  // 85
`К Габсбургам из Страсбурга.`,  // 86
`Рекламный ролик
разрекламировал картриджи.`,  // 87
`Антиквары отдают приоритет раритету.`,  // 88
`Аудитория рьяно аплодировала оратору.`,  // 89
`Баркас приехал в порт Мадрас.
Матрос принёс на борт матрас.
В порту Мадрас матрас матроса
порвали в драке альбатросы.`,  // 90
`В Кабардино-Балкарии
валокордин из Болгарии.`,  // 91
`Ворон Карлсону оторвал карман.
Карлсон завёл моторчик и пропал.`,  // 92
`Король «орёл» пароль завёл.`,  // 93
`На корме, кроме Ромы,
Егор и Артём.
На корме, кроме Марка,
Римма с Томаркой.`,  // 94
`Слоны умны, слоны смирны,
слоны спокойны и сильны.`,  // 95
`Скворец скроил сороконожке
из кожи красные сапожки.
Сошьёт скворец исправно в срок
все сорок скроенных сапог.`,  // 96
`Продавец продаёт сухие продукты:
сухарики, сушки и сухофрукты.
Сухие баранки и крекеры есть.
Но всухомятку не нужно их есть.`,  // 97
`Настины сласти —
сластёнино счастье.`,  // 98
`Две мартышки бежали вприпрыжку,
неся под мышкой Мишкины книжки.`,  // 99
`Саша — само совершенство,
да ещё и самосовершенствуется!`,  // 100
  ];

  /* Длинные скороговорки для уровня 3 («снежный ком»).
     «|» делит скороговорку на части-словосочетания — ком растёт ровно по этим долям.
     Строки и пустые строки (строфы) — только для вида, на части они не влияют. */
  /* не используется (см. snowTexts): оставлено, чтобы тексты не пропали */
  const TG_SNOW = [
`Из-под Костромы, | из-под Костромищи |
везёт Сенька | Саньку с Сонькой | на санках. |
Везёт да | скороговорками | так и сыплет: |
мол, тетерев | сидел | на дереве, |
от дерева — | тень тетерева; |
мол, у гусыни | усов не ищи, | не сыщешь; |
мол, каков Савва, | такова и слава. |

Скороговорил, | скороговорил, да так |
всех скороговорок |
и не перевыскороговорил.`,  // 1
`Два дровосека, | два дровокола, | два дроворуба |
говорили | про Ларьку, | про Варьку, | про Ларькину жену, |
спорили, | что у осы | не усы, | не усищи, | а усики, |
что сшит колпак | не по-колпаковски, |
что вылит колокол | не по-колоколовски.`,  // 2
`От топота копыт |
пыль по полю летит — |
едет баба | из города, |
везёт вестей | с три короба: |
мол, съел молодец | тридцать три пирога | с пирогом, |
да все с творогом; |
мол, пришёл Прокоп | кипятить | свой укроп; |
мол, супруги Пото | играли в лото. |

А от топота копыт |
да пыль по полю летит. |
Тому, кто приносит | дурные вести, |
в день бы плетей | по двести.`,  // 3
`Маланья-болтунья | болтала, |
что тридцать три корабля |
лавировали-лавировали, |
да так и не вылавировали. |
Болтала-болтала, |
но всего так и | не выболтала.`,  // 4
`В четверг | четвёртого числа |
в четыре | с четвертью часа |
шли три попа, | три Прокопия попа, | три Прокопьевича — |
шли, шли, | вдруг пред ними река — |
широка, как Ока, | да не Ока. |

А на том берегу |
стоит поп на копне, |
колпак на попе, |
копна под попом, |
поп под колпаком. |

Увидали попы, |
рты раскрыли попы, |
закричали попы, |
побежали попы.`,  // 5
`От топота копыт |
пыль по полю летит. |
То курьера курьер | обгоняет в карьер. |

Только бык-тупогуб | никуда не спешил, |
у дороги лежал, | головой лишь мотал, |
бык-тупогуб, | тупогубенький бычок, |
у быка бела губа | была тупа.`,  // 6
`Тень-тень-потетень, |
выше города | плетень. |
Слушайте, | кому не лень, |
сказку-небылицу | про красную девицу, |
Маланью-болтунью, | что молоко болтала, |
выбалтывала, да не выболтала, |
а дала Ромаше | сыворотку из-под простокваши. |

Но Ромаша | своё на уме: |
ел не ел, | а за столом просидел, |
по усам текло, | да в рот не попало! |

Вот вам сказка, |
а нам | бубликов связка.`,  // 7
`Ромаше дала | сыворотку |
из-под | простокваши, |
просто сыворотку из-под | простокваши, |
а он всем говорил, | что, мол, |
я удалец-молодец, | съел холодец, |
да ещё | тридцать три пирога с пирогом, |
да все | с творогом, |
да один пирог с грибами, |
да один с потрохами… |
Болтал-болтал, молол-молол, |
язык болтает, | а голова | не знает.`,  // 8
`Языком | не расскажешь, |
так и пальцем | не растычешь, |
нечего руками | рассуждать, |
коли бог | ума не дал, |
речь умом | не красна, |
а если язык | шепеляв, |
то и проговори | скороговорочку | за скороговорочкой. |

Нужно |
все скороговорки перескороговорить, |
перевыскороговорить, | и тогда |
так заговоришь — | словно речка | зажурчишь.`,  // 9
`Наш Филат | не бывает виноват, |
у нашего Филата | всегда Маланья | виновата, |
у самого | лоб что лопата, |
да ума | небогато. |

Пойдёт — | не дойдёт, |
сядет | да вздремнёт, |
а вздремнуть | не вздремнёт, |
так хоть всхрапнёт | да присвистнет, |
присвистнет | да проснётся, |
проснётся | да внове свернётся: |
мол, я не я, |
да и лошадь | не моя. |

Так и живёт: |
себе не гож, |
да и людям | не пригож.`,  // 10
`Жили-были три японца: |
Як, |
Як Цидрак, |
Як Цидрак Цидрак Цикадрони. |

Жили-были три японки: |
Цыпа, |
Цыпа Дрыпа, |
Цыпа Дрыпа Лимпомпони. |

Все они переженились: |
Як на Цыпе, |
Як Цидрак на Цыпе Дрыпе, |
Як Цидрак Цидрак Цикадрони |
на Цыпе Дрыпе | Лимпомпони. |

И родились | у них дети: |
у Яка с Цыпой — Шах, |
у Як Цидрака | с Цыпой Дрыпой — | Шах Шарах, |
у Як Цидрак Цидрак Цикадрони | с Цыпой Дрыпой Лимпомпони — | Шах Шарах Шарах Шарони.`,  // 11
`Граф Пото | играл в лото, |
а графиня Пото | не знала про то, |
что граф Пото играл | в лото. |
А граф Пото | знал про то, |
что графиня Пото | не знала про то, |
что граф Пото | играет в лото. |

Но так пошло, | что графиня Пото |
узнала про то, | что граф Пото | играет в лото. |
Но граф Пото | не узнал про то, |
что графиня Пото | узнала про то, |
что граф Пото | играет в лото. |

Так и получилось, |
что граф Пото | не знает про то, |
что графиня Пото | знает про то, |
что граф Пото | играет в лото.`,  // 12
  ];

  const SNOW_CHECKS = 18;    // примерно сколько контрольных остановок за одну скороговорку (шаг проверки считается от длины)
  const SNOW_MS_BASE = 1000, SNOW_MS_WORD = 450;   // сколько мс показывается часть: база + за каждое слово в ней
  const SNOW_GAP = 250;     // пауза между частями, мс
  const METRO_SEC = 60;     // длительность метронома (уровень 2)
  const ACCEL_SEC = 15, ACCEL_STEP = 10;   // «Разгон» метронома: каждые ACCEL_SEC секунд темп растёт на ACCEL_STEP уд/мин
  const BPM_MIN = 40, BPM_MAX = 200, BPM_DEF = 100;   // диапазон темпа, ударов в минуту
  let tgBpm = BPM_DEF, tgVol = 60;                    // текущие темп и громкость (%) — помнятся между запусками метронома

  /* ── вспомогательное ── */
  const $ = id => document.getElementById(id);
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const frag = n => (typeof TG_LONG[n - 1] === 'string' ? TG_LONG[n - 1] : '');            // фрагмент №n (пустой, если в списке дыра)
  /* текст для показа как стихотворение: убирает «|», чистит пробелы в каждой строке, сохраняет переводы строк
     и пустые строки, делает каждую строку с большой буквы (перед первой буквой могут стоять «—», кавычки и т. п.).
     Выравнивание влево и строфы держит CSS (.tg-text, .tg-full, .tg-card, .tg-frag: text-align: left, white-space: pre-line) */
  const capLine = l => l.replace(/^([^\p{L}\p{N}]*)(\p{L})/u, (m, pre, c) => pre + c.toUpperCase());
  const lines = t => String(t == null ? '' : t)
    .replace(/\|/g, ' ')
    .split('\n').map(l => capLine(l.replace(/[ \t]+/g, ' ').trim())).join('\n')
    .replace(/\n{3,}/g, '\n\n').trim();
  const beatsOf = t => (t = String(t == null ? '' : t)).includes('|')
    ? t.split('|').map(x => x.replace(/\s+/g, ' ').trim()).filter(Boolean)
    : t.split(/\s+/).filter(w => w && !/^[—–-]+$/.test(w));
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const rnd = n => Math.floor(Math.random() * n);

  const plural = (n, a, b, c) => (n % 10 === 1 && n % 100 !== 11) ? a : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) ? b : c;
  const fmtDate = ts => { try { return new Date(ts).toLocaleString('ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } };

  /* ── что помнится между запусками (localStorage; если он недоступен — всё работает, просто без сохранения) ──
       tg_fav_v1   — избранное (id скороговорок)
       tg_stats_v1 — статистика: id → { n: сколько раз прочитано, bpm: рекорд темпа метронома, ts: когда последний раз }
       tg_pref_v1  — настройки: разгон, подсветка слов, последняя открытая группа
     id скороговорки считается от её текста, поэтому при удалении/добавлении других скороговорок статистика и избранное не «съезжают».
     (Если поправить сам текст скороговорки — у неё начнётся новая статистика.) */
  const store = {
    load(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const TG_FAV = new Set([].concat(store.load('tg_fav_v1', [])));
  const TG_ST = Object.assign({}, store.load('tg_stats_v1', {}));
  const TG_PREF = Object.assign({}, store.load('tg_pref_v1', {}));
  let tgAccel = !!TG_PREF.accel, tgHl = TG_PREF.hl !== false, tgFavList = !!TG_PREF.favList;
  const savePref = () => store.save('tg_pref_v1', { accel: tgAccel, hl: tgHl, favList: tgFavList });

  const idCache = [];
  const idOf = n => idCache[n] || (idCache[n] = (() => {
    const t = lines(frag(n)); let h = 5381;
    for (let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  })());
  /* статистика хранится по ключу: id скороговорки или ключ сета (уровень 4) */
  const triesOfK = k => (TG_ST[k] || {}).n | 0;
  const markOfK = k => { const st = TG_ST[k] || {}; return st.last && EMO[st.last] ? ' ' + EMO[st.last] : (st.n ? ' ✓' : ''); };   // 🌞/🌸/🌱 по последней оценке, иначе ✓
  const triesOf = n => triesOfK(idOf(n));
  const markOf = n => markOfK(idOf(n));
  const addTry = (n, bpm, kind) => addTryK(idOf(n), bpm, kind);
  function addTryK(key, bpm, kind) {       // kind: 'sun' | 'flower' | 'sprout' (оценка речи) — необязательно
    const st = TG_ST[key] || (TG_ST[key] = { n: 0, bpm: 0 });
    st.n = (st.n | 0) + 1; st.ts = Date.now();
    if (bpm && bpm > (st.bpm | 0)) st.bpm = bpm;
    if (kind) { st[kind] = (st[kind] | 0) + 1; st.last = kind; }
    store.save('tg_stats_v1', TG_ST);
  }

  /* ── 4 РАЗДЕЛА по длине (по числу букв, поровну: 100 скороговорок = 4 × 25) + личная подборка «★ Мои» ──
     Уровень берёт скороговорки ТОЛЬКО из своего раздела: 1 ур. — раздел 1 (самые короткие), 2 ур. — раздел 2,
     3 ур. (снежный ком) — раздел 3, 4 ур. (сеты) — раздел 4 (самые длинные). «★ Мои» — отмеченные ★ из любых разделов. */
  let GRP = null;
  function groups() {
    if (GRP) return GRP;
    const all = [];
    for (let n = 1; n <= TG_LONG.length; n++) {
      const t = frag(n);
      if (t) all.push({ n, len: (t.match(/\p{L}/gu) || []).length });
    }
    all.sort((a, b) => a.len - b.len || a.n - b.n);
    const out = [[], [], [], []];
    all.forEach((x, i) => out[Math.min(3, Math.floor(i * 4 / all.length))].push(x.n));
    out.forEach(g => g.sort((a, b) => a - b));
    return (GRP = out);
  }
  const favNums = () => { const r = []; for (let n = 1; n <= TG_LONG.length; n++) if (frag(n) && TG_FAV.has(idOf(n))) r.push(n); return r; };

  /* «поле»: клетка №k хранит одну скороговорку группы; раскладка случайная и не меняется, пока открыта страница */
  const tgDeal = {};
  function dealOf(g) {
    const members = g === 4 ? favNums() : groups()[g];
    const old = (tgDeal[g] || []).filter(n => members.includes(n));
    return (tgDeal[g] = old.concat(mix(members.filter(n => !old.includes(n)))));
  }
  const poolFor = S => S.grp >= 0 && S.grp <= 3 ? groups()[S.grp] : S.grp === 4 ? favNums() : (groups()[(S.level || 1) - 1] || []);

  /* ── жизненный цикл карточки: всё останавливается, если окно закрыли или карточку сменили ── */
  const alive = S => !S.dead && STATE.scratch === S && $('overlay') && $('overlay').classList.contains('open') && S.root && S.root.isConnected;
  function cleanup(S) {
    if (S.dead) return;
    S.dead = true;
    clearInterval(S.watch); clearTimeout(S.metro); clearInterval(S.clock); clearTimeout(S.snowT);
    recAbort(S);
    if (S.recUrl) { try { URL.revokeObjectURL(S.recUrl); } catch (e) {} S.recUrl = null; }
    if (S.prevUrl) { try { URL.revokeObjectURL(S.prevUrl); } catch (e) {} S.prevUrl = null; }
  }
  function watch(S) { S.watch = setInterval(() => { if (!alive(S)) cleanup(S); }, 200); }

  function finish(S) {
    if (STATE.answered || STATE.scratch !== S) return;
    STATE.answered = true; STATE.scOk++; STATE.scTot++;
    updScore(); showFb(true, '');
    $('fb').textContent = '✓ Выполнено!';
    $('nxt-btn').style.display = 'block';
  }

  /* ── запись голоса ── */
  function recStop(S) { try { if (S.rec && S.rec.state !== 'inactive') S.rec.stop(); } catch (e) {} }
  function recAbort(S) {
    clearInterval(S.recTimer);
    if (S.sr) { S.sr.stopping = true; clearTimeout(S.sr.wait); try { if (S.sr.inst) S.sr.inst.abort(); } catch (e) {} S.sr = null; }
    if (S.rec) { S.rec.onstop = null; try { if (S.rec.state !== 'inactive') S.rec.stop(); } catch (e) {} S.rec = null; }
    if (S.stream) { S.stream.getTracks().forEach(t => t.stop()); S.stream = null; }
  }

  /* ── проверка речи (Web Speech API: Chrome, Edge, Safari; в Firefox её нет — тогда оценка кнопками) ──
     Слова из распознавания сверяются со словами скороговорки (с допуском на опечатки распознавания).
       🌱 росток  — слов верно меньше SPEECH_ACC_OK (спотыкалась / плохо / ошибки)
       🌸 цветочек — слова верные, но темп ниже SPEECH_FAST
       🌞 солнышко — слова верные и темп не ниже SPEECH_FAST
     Темп — слогов в секунду (гласных в тексте / время речи). Время речи считается по появлению слов в распознавании,
     поэтому оно приблизительное: пороги ниже подбираются на практике. */
  const SPEECH_ACC_OK = 0.8;        // доля верно услышанных слов, с которой считаем «чисто»
  const SPEECH_FAST = 5.5;          // слогов в секунду: от этого темпа — «быстро»
  const SPEECH_FAST_SET = 4.5;      // то же для сета из нескольких скороговорок (между ними паузы, поэтому порог ниже)
  const EMO = { sun: '🌞', flower: '🌸', sprout: '🌱' };
  const SR_FATAL = ['not-allowed', 'service-not-allowed', 'audio-capture', 'network', 'language-not-supported'];
  const SR_CTOR = () => window.SpeechRecognition || window.webkitSpeechRecognition;

  const normW = w => w.toLowerCase().replace(/ё/g, 'е').replace(/[^\p{L}\p{N}]/gu, '');
  const rawWords = t => String(t).replace(/\|/g, ' ').split(/[\s\-–—]+/).filter(w => normW(w));
  function lev(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  const sameW = (a, b) => {
    if (a === b) return true;
    const m = Math.max(a.length, b.length), lim = m >= 8 ? 2 : m >= 4 ? 1 : 0;   // короткие слова — только точное совпадение
    return lim > 0 && Math.abs(a.length - b.length) <= lim && lev(a, b) <= lim;
  };
  /* какие слова скороговорки нашлись в услышанном (по порядку, наибольшая общая подпоследовательность) */
  function alignWords(tw, hw) {
    const n = tw.length, m = hw.length, d = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++)
      d[i][j] = sameW(tw[i - 1], hw[j - 1]) ? d[i - 1][j - 1] + 1 : Math.max(d[i - 1][j], d[i][j - 1]);
    const hit = new Array(n).fill(false);
    let i = n, j = m;
    while (i > 0 && j > 0) {
      if (sameW(tw[i - 1], hw[j - 1]) && d[i][j] === d[i - 1][j - 1] + 1) { hit[i - 1] = true; i--; j--; }
      else if (d[i - 1][j] >= d[i][j - 1]) i--; else j--;
    }
    return hit;
  }
  /* итог: { kind, acc, rate, miss[], heard } */
  function judge(target, heard, measuredMs, totalSec, fast) {
    const raw = rawWords(target), tw = raw.map(normW), hw = rawWords(heard).map(normW);
    const hit = alignWords(tw, hw), ok = hit.filter(Boolean).length;
    const acc = ok / Math.max(tw.length, hw.length, 1);
    const syl = (String(target).match(/[аеёиоуыэюя]/gi) || []).length;
    // время речи: от первого до последнего слова в распознавании (+ поправка на первое слово); если слов мало — по длине записи
    let dur = measuredMs / 1000;
    dur = (dur >= 0.7 && hw.length >= 2) ? dur * hw.length / (hw.length - 1) : Math.max(0.8, totalSec - 1.0);
    const rate = syl / dur;
    const kind = acc < SPEECH_ACC_OK ? 'sprout' : rate >= (fast || SPEECH_FAST) ? 'sun' : 'flower';
    return { kind, acc, rate, heard, miss: raw.filter((w, i) => !hit[i]) };
  }
  /* запуск распознавания на время записи; Chrome сам выключает его при паузе — тогда перезапускаем, накапливая текст */
  function startSr(S) {
    const sr = { base: '', text: '', t1: 0, t2: 0, ended: false, stopping: false, fatal: false, err: '', inst: null, onEnd: null, wait: 0, done: false };
    S.sr = sr;
    try {
      const r = new (SR_CTOR())(); sr.inst = r;
      r.lang = 'ru-RU'; r.continuous = true; r.interimResults = true; r.maxAlternatives = 1;
      r.onresult = e => {
        const txt = Array.from(e.results).map(x => x[0].transcript).join(' ').trim();
        if (txt && txt !== sr.text) { const now = performance.now(); if (!sr.t1) sr.t1 = now; sr.t2 = now; }
        sr.text = txt;
      };
      r.onerror = e => { if (SR_FATAL.includes(e.error)) { sr.fatal = true; sr.err = e.error; } };
      r.onend = () => {
        if (!sr.stopping && !sr.fatal && S.sr === sr && !S.dead) {
          sr.base = (sr.base + ' ' + sr.text).trim(); sr.text = '';
          try { r.start(); return; } catch (e) {}
        }
        sr.ended = true; if (sr.onEnd) sr.onEnd();
      };
      r.start();
    } catch (e) { sr.fatal = true; sr.err = 'start'; sr.ended = true; }
  }

  /* ── хранилище записей (для «сравни с прошлой попыткой»): IndexedDB, а если его нет — память страницы ── */
  const recStore = (() => {
    const mem = new Map(); let dbp = null;
    const open = () => dbp || (dbp = new Promise(res => {
      try {
        const r = indexedDB.open('tongue_rec', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('r');
        r.onsuccess = () => res(r.result);
        r.onerror = r.onblocked = () => res(null);
      } catch (e) { res(null); }
    }));
    return {
      async get(k) {
        const db = await open();
        if (!db) return mem.get(k) || null;
        return new Promise(res => {
          try {
            const q = db.transaction('r', 'readonly').objectStore('r').get(k);
            q.onsuccess = () => res(q.result || mem.get(k) || null);
            q.onerror = () => res(mem.get(k) || null);
          } catch (e) { res(mem.get(k) || null); }
        });
      },
      async set(k, v) {
        mem.set(k, v);
        const db = await open();
        if (!db) return;
        try { db.transaction('r', 'readwrite').objectStore('r').put(v, k); } catch (e) {}
      }
    };
  })();

  /* ── блок «надиктуй — прослушай себя» (уровни 1 и 4) ── */
  function studioHTML() {
    const mk = (n, t) => `<div class="tg-step"><span id="tg-m${n}" class="tg-mark"></span>${n}. ${t}</div>`;
    return `<div id="tg-studio">
      ${mk(1, 'Прочитай вслух и запиши себя')}
      <div class="tg-row">
        <button id="tg-rec" class="btn-sm">● Запись</button>
        <button id="tg-recstop" class="btn-sm" disabled>■ Стоп</button>
        <span id="tg-rt" class="tg-muted"></span>
      </div>
      <div id="tg-recmsg" class="tg-muted tg-recmsg"></div>
      <div id="tg-res" class="tg-res" hidden></div>
      ${mk(2, 'Прослушай себя')}
      <audio id="tg-aud" class="tg-aud" controls></audio>
      <div id="tg-prev" class="tg-prev" hidden>
        <div id="tg-prevlbl" class="tg-muted"></div>
        <audio id="tg-prevaud" class="tg-aud" controls></audio>
      </div>
      <div class="tg-center"><button id="tg-done" class="btn-sm btn-main" disabled>Готово</button></div>
    </div>`;
  }
  const RES_TXT = {
    sun: ['🌞', 'Солнышко! Быстро и чисто', 'Так и держи — можно брать следующую.'],
    flower: ['🌸', 'Цветочек: слова верные, но пока не быстро', 'Прочитай то же самое чуть быстрее, не теряя чёткости.'],
    sprout: ['🌱', 'Росток — так держать!', 'Читай медленнее и по частям; когда слова пойдут без запинок — прибавляй темп.']
  };
  const SR_WHY = {
    'not-allowed': 'Браузер не дал доступ к распознаванию речи.', 'service-not-allowed': 'Браузер не дал доступ к распознаванию речи.',
    network: 'Для распознавания речи нужен интернет.', 'audio-capture': 'Микрофон занят — распознавание не сработало.',
    'language-not-supported': 'Русский язык для распознавания недоступен.', start: 'Распознавание не запустилось.'
  };
  // o: { key — под каким ключом хранить запись, target — текст скороговорки для проверки речи (без него проверки нет), fast — порог «быстро»,
  //      onDone(res) — res = { kind: 'sun'|'flower'|'sprout', … } или null }
  function bindStudio(S, o) {
    S.recorded = false; S.played = false; S.micBad = false; S.lastRes = null; S.sr = null;
    if (S.recUrl) { try { URL.revokeObjectURL(S.recUrl); } catch (e) {} S.recUrl = null; }
    if (S.prevUrl) { try { URL.revokeObjectURL(S.prevUrl); } catch (e) {} S.prevUrl = null; }
    S.curRec = null; S.prevRec = null;
    const tok = S.studioTok = (S.studioTok || 0) + 1;
    const useSr = !!(o.target && SR_CTOR());

    const upd = () => {
      $('tg-m1').textContent = S.recorded ? '✓' : '';
      $('tg-m2').textContent = S.played ? '✓' : '';
      $('tg-done').disabled = !(S.played || S.micBad);  // нет микрофона — можно завершить без записи
    };
    const rmsg = t => { $('tg-recmsg').textContent = t || ''; };
    const hideRes = () => { const b = $('tg-res'); if (b) { b.hidden = true; b.innerHTML = ''; } };

    /* ── результат проверки речи ── */
    const showRes = (kind, det, note) => {
      const b = $('tg-res'); if (!b) return;
      const [icon, title, tip] = RES_TXT[kind];
      const miss = det && det.miss.length
        ? `<div class="tg-muted">Не получилось: ${det.miss.slice(0, 8).map(w => `<span class="tg-miss">${esc(w)}</span>`).join(' ')}${det.miss.length > 8 ? ' …' : ''}</div>` : '';
      b.innerHTML = `<div class="tg-res-icon">${icon}</div>
        <div class="tg-res-title">${title}</div>
        <div class="tg-muted">${tip}</div>
        ${det ? `<div class="tg-muted tg-resd">Точность слов: ${Math.round(det.acc * 100)}% · темп: ${det.rate.toFixed(1)} слогов/с (быстро — от ${o.fast || SPEECH_FAST})</div>` : `<div class="tg-muted tg-resd">${note || 'По твоей оценке'}</div>`}
        ${miss}
        ${det && det.heard ? `<div class="tg-muted tg-heard">Услышала: ${esc(det.heard)}</div>` : ''}`;
      b.hidden = false;
    };
    /* если распознавание недоступно или ничего не услышало — оценка кнопками */
    const manualBox = why => {
      const b = $('tg-res'); if (!b) return;
      b.innerHTML = `<div class="tg-muted">${why} Оцени сама:</div>
        <div class="tg-rate">
          <button class="btn-sm" data-k="sprout">🌱 Медленно или спотыкалась</button>
          <button class="btn-sm" data-k="flower">🌸 Чисто, но не быстро</button>
          <button class="btn-sm" data-k="sun">🌞 Быстро и чисто</button>
        </div>`;
      b.hidden = false;
      b.querySelectorAll('button').forEach(x => {
        x.onclick = () => { S.lastRes = { kind: x.dataset.k, manual: true }; showRes(x.dataset.k, null); };
      });
    };
    const evaluate = () => {
      const sr = S.sr;
      if (S.dead || S.studioTok !== tok || !sr || sr.done) return;
      sr.done = true; clearTimeout(sr.wait);
      rmsg('Записано. Нажми ▶ ниже и послушай себя.');
      const heard = (sr.base + ' ' + sr.text).trim();
      if (!heard) return manualBox(sr.fatal ? (SR_WHY[sr.err] || 'Распознавание не сработало.') : 'Не расслышала ни одного слова.');
      const j = judge(o.target, heard, sr.t2 - sr.t1, S.recSec || 0, o.fast);
      S.lastRes = { kind: j.kind, acc: j.acc, rate: j.rate };
      showRes(j.kind, j);
    };
    const finishSr = () => {
      const sr = S.sr; if (!sr) return;
      sr.stopping = true;
      if (sr.ended) return evaluate();
      sr.onEnd = evaluate;
      sr.wait = setTimeout(() => { try { sr.inst.abort(); } catch (e) {} evaluate(); }, 3000);   // не ждать дольше 3 с
      try { sr.inst.stop(); } catch (e) { evaluate(); }
    };

    /* «прошлая попытка»: запись, сохранённая раньше (или предыдущая в этой же карточке) */
    const showPrev = () => {
      if (S.dead || !S.prevRec || !$('tg-prevaud')) return;
      if (S.prevUrl) { try { URL.revokeObjectURL(S.prevUrl); } catch (e) {} }
      S.prevUrl = URL.createObjectURL(S.prevRec.blob);
      const a = $('tg-prevaud'); a.src = S.prevUrl; a.classList.add('show');
      $('tg-prevlbl').textContent = 'Прошлая попытка · ' + fmtDate(S.prevRec.ts) + ' — послушай и сравни';
      $('tg-prev').hidden = false;
    };
    if (o.key) recStore.get(o.key).then(r => {
      if (r && r.blob && !S.dead && S.studioTok === tok) { S.prevRec = r; showPrev(); }
    });

    const recBtn = $('tg-rec'), recStopBtn = $('tg-recstop');
    recBtn.onclick = async () => {
      if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder)) {
        S.micBad = true; rmsg('Запись недоступна в этом браузере — можно продолжить без неё.'); return upd();
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (S.dead) { stream.getTracks().forEach(t => t.stop()); return; }
        S.stream = stream;
        const chunks = [], rec = new MediaRecorder(stream);
        S.rec = rec;
        rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
        rec.onstop = () => {
          clearInterval(S.recTimer);
          stream.getTracks().forEach(t => t.stop()); S.stream = null; S.rec = null;
          if (S.dead || S.studioTok !== tok) return;
          S.recSec = (Date.now() - S.recT0) / 1000;
          recBtn.disabled = false; recStopBtn.disabled = true; $('tg-rt').textContent = '';
          if (S.recUrl) { try { URL.revokeObjectURL(S.recUrl); } catch (e) {} }
          const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
          S.recUrl = URL.createObjectURL(blob);
          const a = $('tg-aud'); a.src = S.recUrl; a.classList.add('show');
          if (S.curRec) { S.prevRec = S.curRec; showPrev(); }      // прошлая запись из этой же карточки становится «прошлой попыткой»
          S.curRec = { blob, ts: Date.now() };
          if (o.key) recStore.set(o.key, S.curRec);
          S.recorded = true; S.played = false;
          if (useSr) { rmsg('Записано. Проверяю речь…'); finishSr(); }
          else { rmsg('Записано. Нажми ▶ ниже и послушай себя.'); if (o.target) manualBox('Распознавание речи в этом браузере недоступно.'); }
          upd();
        };
        rec.start();
        S.recT0 = Date.now();
        S.lastRes = null; hideRes();
        if (useSr) startSr(S);
        recBtn.disabled = true; recStopBtn.disabled = false;
        $('tg-rt').textContent = '0:00';
        S.recTimer = setInterval(() => { $('tg-rt').textContent = fmt((Date.now() - S.recT0) / 1000); }, 250);
        rmsg('Идёт запись… читай один раз, чётко.');
      } catch (e) {
        S.micBad = true;
        rmsg('Нет доступа к микрофону. Разрешите его в настройках браузера — или продолжайте без записи.');
        upd();
      }
    };
    recStopBtn.onclick = () => recStop(S);
    $('tg-aud').onended = () => { S.played = true; upd(); };
    $('tg-done').onclick = () => {
      if ($('tg-done').disabled) return;
      o.onDone(S.lastRes);
      S.lastRes = null;
      if (!S.micBad) { S.played = false; rmsg('Засчитано ✓ Можно записать ещё раз и сравнить с прошлой попыткой.'); upd(); }
    };
    upd();
  }
  // при смене вида внутри карточки — остановить запись
  function resetMedia(S) { recAbort(S); }

  /* ── выбор скороговорки (уровни 1 и 2): поле 5×5 из скороговорок СВОЕГО раздела ──
     Клетка открывает одну случайную скороговорку раздела; на клетке — значок последней оценки (🌱🌸🌞) или ✓.
     Кнопка «★ Мои» переключает на личную подборку (отмеченные ★ из любых разделов) и обратно. */
  const cellHTML = (attrs, num, mark, cls) => `<button class="btn-sm tg-cell${cls}" ${attrs}><span class="tg-cn">${num}</span><span class="tg-cm">${mark}</span></button>`;
  function renderPicker(S, title, onPick) {
    resetMedia(S);
    const own = S.level - 1, favs = favNums();
    const g = S.favMode ? 4 : own, deal = dealOf(g);
    const done = deal.filter(n => triesOf(n) > 0).length;
    const asList = g === 4 && tgFavList && deal.length;
    let body;
    if (!deal.length) {
      body = `<div class="tg-muted tg-empty">${g === 4 ? 'Пока пусто. Открой любую скороговорку и поставь галочку «★ В избранное».' : 'В этом разделе пока нет скороговорок.'}</div>`;
    } else if (asList) {
      body = `<div id="tg-grid" class="tg-grid">${favs.map(n => `<button class="btn-sm tg-card" data-n="${n}"><span class="tg-num">№${n}</span>${esc(lines(frag(n)))}</button>`).join('')}</div>`;
    } else {
      body = `<div class="tg-muted tg-hint">${g === 4 ? 'Твоя подборка: отмеченные ★ скороговорки.' : 'Нажми на клетку — откроется случайная скороговорка.'} 🌱🌸🌞 или ✓ — уже читала.</div>
        <div class="tg-field">${deal.map((n, i) => cellHTML(`data-n="${n}"`, i + 1, markOf(n).trim(), triesOf(n) ? ' done' : '')).join('')}</div>`;
    }
    S.root.innerHTML = `
      <div class="task-q tg-title">${title}</div>
      <div class="tg-row">
        <button id="tg-rnd" class="btn-sm">🎲 Случайная</button>
        <button id="tg-favmode" class="btn-sm tg-toggle${g === 4 ? ' on' : ''}">★ Мои · ${favs.length}</button>
        ${g === 4 && deal.length ? `<button id="tg-view" class="btn-sm">${tgFavList ? 'Полем' : 'Списком'}</button>` : ''}
        <span class="tg-muted">Читала: ${done} из ${deal.length}</span>
      </div>
      ${body}`;
    $('tg-rnd').onclick = () => { if (deal.length) onPick(deal[rnd(deal.length)], g); };
    $('tg-favmode').onclick = () => { S.favMode = !S.favMode; renderPicker(S, title, onPick); };
    const view = $('tg-view');
    if (view) view.onclick = () => { tgFavList = !tgFavList; savePref(); renderPicker(S, title, onPick); };
    const grid = $('tg-grid');
    S.root.querySelectorAll('.tg-cell, .tg-card').forEach(b => {
      b.onclick = () => { if (grid) S.gridScroll = grid.scrollTop; onPick(+b.dataset.n, g); };
    });
    if (grid) grid.scrollTop = S.gridScroll || 0;          // в режиме списка — вернуться к тому же месту
  }

  /* ── общие элементы карточки скороговорки: заголовок, «★ В избранное», «🎲 Другая», счётчик ── */
  const headHTML = n => `
      <div class="tg-head">
        <span class="tg-muted">№${n}</span>
        <button id="tg-back" class="btn-sm">← К выбору</button>
      </div>
      <div class="tg-tools">
        <label class="tg-fav"><input id="tg-fav" type="checkbox"> ★ В избранное</label>
        <button id="tg-rand" class="btn-sm">🎲 Другая</button>
      </div>
      <div id="tg-stat" class="tg-muted tg-stat"></div>`;
  const showStat = n => showStatK(idOf(n));
  function showStatK(key) {
    const el = $('tg-stat'); if (!el) return;
    const st = TG_ST[key] || {}, t = st.n | 0;
    const marks = ['sun', 'flower', 'sprout'].filter(k => st[k]).map(k => `${EMO[k]} ${st[k]}`).join(' · ');
    el.textContent = (t ? `Прочитано: ${t} ${plural(t, 'раз', 'раза', 'раз')}` : 'Пока не пробовала') + (marks ? ' · ' + marks : '') + (st.bpm ? ` · рекорд темпа: ${st.bpm} уд/мин` : '');
  }
  function bindTools(S, n, reopen) {
    const id = idOf(n), chk = $('tg-fav');
    chk.checked = TG_FAV.has(id);
    chk.onchange = () => { if (chk.checked) TG_FAV.add(id); else TG_FAV.delete(id); store.save('tg_fav_v1', [...TG_FAV]); };
    $('tg-rand').onclick = () => {
      let p = poolFor(S).filter(x => x !== n);
      if (!p.length) p = (groups()[(S.level || 1) - 1] || []).filter(x => x !== n);
      if (p.length) reopen(p[rnd(p.length)]);
    };
    showStat(n);
  }

  /* ── УРОВЕНЬ 1: выбранную скороговорку читаем вслух, записываем себя, слушаем (и сравниваем с прошлой попыткой) ── */
  function renderL1(S) { renderPicker(S, 'Выбери скороговорку для тренировки', (n, g) => openFrag(S, n, g)); }
  function openFrag(S, n, g) {
    if (g !== undefined) S.grp = g;
    S.n = n; resetMedia(S);
    S.root.innerHTML = `${headHTML(n)}
      <div class="tg-text">${esc(lines(frag(n)))}</div>
      ${studioHTML()}`;
    $('tg-back').onclick = () => renderL1(S);
    bindTools(S, n, n2 => openFrag(S, n2));
    bindStudio(S, { key: idOf(n), target: frag(n), onDone: res => { addTry(n, 0, res && res.kind); showStat(n); finish(S); } });
  }

  /* ── УРОВЕНЬ 2: метроном на выбранной скороговорке ──
     темп и громкость регулируются, можно запускать снова; «Разгон» сам повышает темп; слова подсвечиваются в такт щелчкам */
  function renderL2(S) { renderPicker(S, 'Выбери скороговорку для метронома', (n, g) => openMetro(S, n, g)); }

  /* текст для метронома: каждое слово — в <span class="tg-w">, чтобы подсвечивать (тире и пустоты не считаются словами) */
  function wordsHTML(t) {
    return esc(lines(t)).split('\n').map(line => line.split(/(\s+)/).map(tok =>
      (!tok || /^\s+$/.test(tok) || /^[—–-]+$/.test(tok)) ? tok : `<span class="tg-w">${tok}</span>`).join('')).join('\n');
  }
  const hlClear = S => { if (S.wOn) { S.wOn.classList.remove('on'); S.wOn = null; } };
  const hlStep = (S, k) => {
    if (!S.hl || !S.wEls || !S.wEls.length) return;
    hlClear(S);
    S.wOn = S.wEls[k % S.wEls.length]; S.wOn.classList.add('on');
  };
  const metroBpmUI = S => {
    if (S.dead || !$('tg-bpm')) return;
    $('tg-bpm').value = S.bpm; $('tg-bpmv').textContent = S.bpm + ' уд/мин';
  };

  function openMetro(S, n, g) {
    if (g !== undefined) S.grp = g;
    S.n = n; S.running = false; S.accel = tgAccel; S.hl = tgHl;
    S.root.innerHTML = `${headHTML(n)}
      <div id="tg-txt" class="tg-text">${wordsHTML(frag(n))}</div>
      <div class="tg-dotwrap"><div id="tg-dot" class="tg-dot"></div></div>
      <div id="tg-time" class="tg-time">${fmt(METRO_SEC)}</div>
      <div class="tg-barwrap"><div id="tg-bar" class="tg-bar"></div></div>
      <div class="tg-ctl">
        <span class="tg-muted tg-lbl">темп</span>
        <button id="tg-bpm-minus" class="btn-sm tg-step-btn">−</button>
        <input id="tg-bpm" class="tg-range" type="range" min="${BPM_MIN}" max="${BPM_MAX}" step="5" value="${tgBpm}">
        <button id="tg-bpm-plus" class="btn-sm tg-step-btn">+</button>
        <span id="tg-bpmv" class="tg-muted tg-val">${tgBpm} уд/мин</span>
      </div>
      <div class="tg-ctl">
        <span class="tg-muted tg-lbl">громкость</span>
        <button id="tg-vol-minus" class="btn-sm tg-step-btn">−</button>
        <input id="tg-vol" class="tg-range" type="range" min="0" max="100" step="5" value="${tgVol}">
        <button id="tg-vol-plus" class="btn-sm tg-step-btn">+</button>
        <span id="tg-volv" class="tg-muted tg-val">${tgVol}%</span>
      </div>
      <div class="tg-chk"><label><input id="tg-accel" type="checkbox"${S.accel ? ' checked' : ''}> Разгон: +${ACCEL_STEP} уд/мин каждые ${ACCEL_SEC} с</label></div>
      <div class="tg-chk"><label><input id="tg-hl" type="checkbox"${S.hl ? ' checked' : ''}> Подсвечивать слова в такт</label></div>
      <div class="tg-center"><button id="tg-start" class="btn-sm btn-main">Старт</button></div>`;
    S.wEls = [...$('tg-txt').querySelectorAll('.tg-w')]; S.wOn = null;
    // S.bpm — текущий темп; S.bpm0 и S.aT0 — от какого темпа и с какого момента считается разгон
    S.bpm = S.bpm0 = tgBpm; S.aT0 = 0;
    // темп и громкость можно менять и до старта, и во время работы (следующий щелчок уже с новыми значениями);
    // значения запоминаются между запусками. Ручная смена темпа во время разгона начинает разгон заново от нового темпа.
    const setBpm = v => {
      S.bpm = tgBpm = Math.min(BPM_MAX, Math.max(BPM_MIN, Math.round(v / 5) * 5));
      S.bpm0 = S.bpm; S.aT0 = performance.now();
      metroBpmUI(S);
    };
    const setVol = v => {
      tgVol = Math.min(100, Math.max(0, Math.round(v / 5) * 5));
      $('tg-vol').value = tgVol; $('tg-volv').textContent = tgVol + '%';
    };
    $('tg-back').onclick = () => { stopMetro(S, false); renderL2(S); };
    bindTools(S, n, n2 => { stopMetro(S, false); openMetro(S, n2); });
    $('tg-bpm').oninput = () => setBpm(+$('tg-bpm').value);
    $('tg-bpm-minus').onclick = () => setBpm(S.bpm - 5);
    $('tg-bpm-plus').onclick = () => setBpm(S.bpm + 5);
    $('tg-vol').oninput = () => setVol(+$('tg-vol').value);
    $('tg-vol').onchange = () => { if (!S.running) click(true); };   // пробный щелчок, чтобы оценить громкость
    $('tg-vol-minus').onclick = () => { setVol(tgVol - 5); if (!S.running) click(true); };
    $('tg-vol-plus').onclick = () => { setVol(tgVol + 5); if (!S.running) click(true); };
    $('tg-accel').onchange = () => {
      S.accel = tgAccel = $('tg-accel').checked; savePref();
      S.bpm0 = S.bpm; S.aT0 = performance.now();                      // с этого момента разгон считается заново
    };
    $('tg-hl').onchange = () => { S.hl = tgHl = $('tg-hl').checked; savePref(); if (!S.hl) hlClear(S); };
    $('tg-start').onclick = () => {
      if (S.running) return stopMetro(S, true);            // «Стоп» — сброс
      startMetro(S);                                       // «Старт» и «Ещё раз»
    };
  }
  function click(accent) {
    if (tgVol <= 0) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      window.__tgAC = window.__tgAC || new AC();
      const ac = window.__tgAC, o = ac.createOscillator(), g = ac.createGain();
      if (ac.state === 'suspended' && ac.resume) ac.resume();
      o.frequency.value = accent ? 880 : 640; g.gain.value = 0.3 * tgVol / 100;
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + 0.04);
    } catch (e) {}
  }
  function resetMetroView(S) {
    if (S.dead) return;
    $('tg-time').textContent = fmt(METRO_SEC); $('tg-bar').style.width = '0'; $('tg-dot').classList.remove('on');
    const m = $('tg-done-msg'); if (m) m.remove();
  }
  function stopMetro(S, reset) {
    clearTimeout(S.metro); clearInterval(S.clock); S.running = false;
    hlClear(S);
    if (reset && !S.dead) {
      S.bpm = S.bpm0 = tgBpm; metroBpmUI(S);               // после разгона вернуть выбранный темп
      $('tg-start').textContent = 'Старт'; resetMetroView(S);
    }
  }
  function startMetro(S) {
    try { const AC = window.AudioContext || window.webkitAudioContext; window.__tgAC = window.__tgAC || new AC(); if (window.__tgAC.resume) window.__tgAC.resume(); } catch (e) {}
    stopMetro(S, false);                                       // на случай повторного запуска: старые таймеры снять
    resetMetroView(S);
    S.bpm = S.bpm0 = tgBpm; metroBpmUI(S);
    S.running = true;
    $('tg-start').textContent = 'Стоп';
    const t0 = performance.now() + 800;                        // 0,8 с на подготовку
    const tEnd = t0 + METRO_SEC * 1000;                        // конец по часам — не зависит от темпа
    S.aT0 = t0;
    let k = 0, next = t0;
    const tick = () => {
      if (!S.running || !alive(S)) return;
      if (performance.now() >= tEnd) {
        const fin = S.bpm, old = (TG_ST[idOf(S.n)] || {}).bpm | 0;
        stopMetro(S, false);
        $('tg-time').textContent = '0:00'; $('tg-bar').style.width = '100%'; $('tg-dot').classList.remove('on');
        $('tg-start').textContent = 'Ещё раз';                 // кнопка остаётся: метроном можно запустить снова
        addTry(S.n, fin); showStat(S.n);                       // счётчик и рекорд темпа
        S.bpm = S.bpm0 = tgBpm; metroBpmUI(S);
        if (!$('tg-done-msg')) $('tg-time').insertAdjacentHTML('afterend',
          `<div id="tg-done-msg" class="tg-donemsg">Готово ✔ Темп в конце: ${fin} уд/мин${old && fin > old ? ' · новый рекорд 🏆' : ''}</div>`);
        return finish(S);                                      // засчитывается один раз (повторы не копят очки)
      }
      click(k % 4 === 0);
      hlStep(S, k);                                            // подсветка слова на каждый щелчок
      $('tg-dot').classList.add('on'); setTimeout(() => { if (!S.dead && $('tg-dot')) $('tg-dot').classList.remove('on'); }, 90);
      k++;
      next += 60000 / S.bpm;                                   // интервал до следующего щелчка — по текущему темпу
      S.metro = setTimeout(tick, Math.max(0, next - performance.now()));
    };
    S.clock = setInterval(() => {
      if (!alive(S)) return;
      const now = performance.now(), el = Math.max(0, (now - t0) / 1000);
      $('tg-time').textContent = fmt(Math.max(0, METRO_SEC - el));
      $('tg-bar').style.width = Math.min(100, el / METRO_SEC * 100) + '%';   // единственный «живой» размер — остаётся в style
      if (S.running && S.accel && now >= S.aT0) {              // разгон: +ACCEL_STEP каждые ACCEL_SEC секунд
        const nb = Math.min(BPM_MAX, S.bpm0 + Math.floor((now - S.aT0) / 1000 / ACCEL_SEC) * ACCEL_STEP);
        if (nb !== S.bpm) { S.bpm = nb; metroBpmUI(S); }
      }
    }, 200);
    S.metro = setTimeout(tick, 800);
  }

  /* ── УРОВЕНЬ 3: снежный ком (механика как в Snowball.js, вместо слов — части скороговорки) ── */
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const snowAlive = S => alive(S) && !STATE.answered;
  const snowCps = n => {                       // номера частей, после которых идёт проверка; последняя — обязательно
    const every = Math.max(1, Math.round(n / SNOW_CHECKS)), cps = [];
    for (let k = every; k <= n; k += every) cps.push(k);
    if (cps[cps.length - 1] !== n) cps.push(n);
    return cps;
  };
  /* плашка части: kind = ok | no | idle | tap (+ cur — обведённая нужная часть) — цвета в CSS (.tg-chip) */
  const snChip = (txt, kind) => `<span class="tg-chip ${kind}">${txt}</span>`;

  const snowTexts = () => (groups()[2] || []).map(n => frag(n));   // «снежный ком» берёт только скороговорки своего раздела (3)
  function snowPick(S, len) {
    let i = rnd(len);
    if (len > 1 && i === S.lastSnow) i = (i + 1 + rnd(len - 1)) % len;   // не повторять подряд
    S.lastSnow = i;
    return i;
  }

  function renderL3(S) {
    const SN = snowTexts(), total = SN.length;

    /* старт: инструкция */
    const intro = () => {
      const idx = snowPick(S, total);
      S.words = beatsOf(SN[idx]); S.N = S.words.length; S.idx = idx;
      S.cps = snowCps(S.N); S.cpi = 0; S.shown = 0; S.held = 0; S.taps = [];
      const inChain = new Set(S.words);                       // «лишние» части берём из других скороговорок
      S.spare = mix([...new Set(SN.flatMap((t, i) => i === idx ? [] : beatsOf(t)))].filter(w => !inChain.has(w)));
      S.root.innerHTML = `
        <div class="task-q">Снежный ком: скороговорка</div>
        <div class="task-vis tg-intro">
          Части скороговорки будут появляться <b>по одной</b> и исчезать. Запоминай их по порядку.<br>
          Проверки после частей: <b>${S.cps.join(', ')}</b>.<br>
          На проверке нажимай <b>все части с самого начала</b> в том же порядке.<br>
          <b>Одна ошибка — и цепочка заканчивается.</b><br>
          Скороговорка ${idx + 1} из ${total}, всего частей: <b>${S.N}</b>.
        </div>
        <div class="tg-actions">
          <button class="next-btn" id="tg-begin">Начать</button>
          <button id="tg-other" class="btn-sm">Другая скороговорка</button>
        </div>`;
      $('tg-begin').onclick = run;
      $('tg-other').onclick = intro;
    };

    /* показ частей до ближайшей проверки */
    const run = () => {
      const target = S.cps[S.cpi];
      const screen = (t, i) => `
        <div class="task-q">Запоминай</div>
        <div class="tg-sn-box">${esc(t)}</div>
        <div class="tg-cap top">часть ${i + 1} из ${S.N} · проверка после части №${target}</div>`;
      const step = () => {
        if (!snowAlive(S)) return;
        if (S.shown >= target) return ask(target);
        const i = S.shown, w = S.words[i];
        const ms = SNOW_MS_BASE + SNOW_MS_WORD * w.split(/\s+/).length;
        S.root.innerHTML = screen(w, i);
        S.snowT = setTimeout(() => {
          if (!snowAlive(S)) return;
          S.root.innerHTML = screen('', i);                   // пустая пауза
          S.shown++;
          S.snowT = setTimeout(step, SNOW_GAP);
        }, ms);
      };
      step();
    };

    /* проверка: нажимать части по порядку, первая ошибка заканчивает цепочку */
    const ask = k => {
      const nDis = Math.min(5, 2 + Math.ceil(k / 8));
      S.taps = [];
      const pool = mix([...S.words.slice(0, k), ...mix(S.spare).slice(0, nDis)]);
      S.root.innerHTML = `
        <div class="task-q">Повтори скороговорку: нажимай части в том порядке, как они появлялись</div>
        <div class="tg-cap">Частей: <b id="sb-cnt">0</b> из ${k} · одна ошибка заканчивает цепочку</div>
        <div id="sb-pool" class="tg-pool"></div>
        <div class="tg-cap sm">Уже нажато:</div>
        <div id="sb-strip" class="task-vis tg-strip"></div>`;
      const poolEl = $('sb-pool');
      pool.forEach(w => {
        const b = document.createElement('button');
        b.className = 'opt tg-opt'; b.textContent = w;
        b.onclick = () => tap(k, b, w);
        poolEl.appendChild(b);
      });
      refresh();
    };
    const refresh = () => {
      const strip = $('sb-strip'); if (!strip) return;
      strip.innerHTML = S.taps.length
        ? S.taps.map((w, i) => snChip(`${i + 1}. ${esc(w)}`, 'tap')).join('')
        : '<span class="tg-empty">пока пусто</span>';
      $('sb-cnt').textContent = S.taps.length;
    };
    const tap = (k, b, w) => {
      if (!snowAlive(S) || b.disabled) return;
      const pos = S.taps.length;
      S.taps.push(w);
      if (w !== S.words[pos]) return end(false, k, pos);      // первая ошибка — конец
      b.disabled = true;
      refresh();
      if (S.taps.length === k) passed(k);
    };

    /* проверка пройдена: либо конец, либо показ следующих частей */
    const passed = k => {
      S.held = k;
      if (k === S.N) return end(true, k, -1);
      S.cpi++;
      S.root.innerHTML = `
        <div class="task-q">✓ Верно! Цепочка из ${k} частей</div>
        <div class="task-vis">Продолжаем. Следующая проверка — после части №${S.cps[S.cpi]}.</div>`;
      S.snowT = setTimeout(() => { if (snowAlive(S)) run(); }, 1300);
    };

    /* итог: вся скороговорка показывается строфами */
    const end = (ok, k, bad) => {
      STATE.answered = true; STATE.scTot++; if (ok) STATE.scOk++;
      const held = ok ? S.N : Math.max(S.held, bad);
      if (ok) {
        S.root.innerHTML = `
          <div class="task-q">Вся скороговорка — ${S.N} частей без ошибок!</div>
          <div class="task-vis tg-full lg"><div class="tg-poem">${esc(lines(SN[S.idx]))}</div></div>`;
      } else {
        const right = S.words.slice(0, k).map((w, i) => snChip(`${i + 1}. ${esc(w)}`, i === bad ? 'ok cur' : i < bad ? 'ok' : 'idle')).join('');
        S.root.innerHTML = `
          <div class="task-q">Удержано частей подряд: ${held} из ${S.N}</div>
          <div class="tg-cap">На месте №${bad + 1} ты нажала:</div>
          <div class="tg-wrap">${snChip(esc(S.taps[bad]), 'no')}</div>
          <div class="tg-cap">а нужно было:</div>
          <div class="tg-wrap">${snChip(esc(S.words[bad]), 'ok')}</div>
          <div class="tg-cap">Правильная цепочка (${k} частей), нужная часть обведена:</div>
          <div class="task-vis tg-wrap">${right}</div>
          <div class="tg-cap">Вся скороговорка целиком:</div>
          <div class="task-vis tg-full"><div class="tg-poem">${esc(lines(SN[S.idx]))}</div></div>`;
      }
      if (STATE.curTask) STATE.curTask.explain = ok
        ? `Скороговорка из ${S.N} частей воспроизведена без ошибок.`
        : `Удержано частей подряд: ${held} из ${S.N}. Ошибка на месте №${bad + 1}.`;
      showFb(ok, ok ? '' : `часть №${bad + 1}: «${S.words[bad]}»`);
      updScore();
      $('nxt-btn').style.display = 'block';
    };

    intro();
  }

  /* ── УРОВЕНЬ 4: сеты по SET_SIZE скороговорок подряд из списка: прочитать сет вслух, записать себя, прослушать ──
     Поле номеров сетов; сет = 5 скороговорок подряд (список идёт по звукам, так что в сете близкие звуки).
     «🎲 Случайный сет» — 5 случайных скороговорок из всех (без статистики). Речь проверяется по всему сету сразу. */
  const SET_SIZE = 5;
  const hashStr = t => { let h = 5381; for (let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const lvl4Nums = () => (groups()[3] || []).slice();       // уровень 4 берёт только скороговорки своего раздела (4)
  const makeSets = () => { const a = lvl4Nums(), r = []; for (let i = 0; i < a.length; i += SET_SIZE) r.push(a.slice(i, i + SET_SIZE)); return r; };
  const setKey = set => 'set_' + hashStr(set.map(idOf).join('|'));    // привязан к составу сета, а не к номеру

  function renderL4(S) {
    resetMedia(S);
    const sets = makeSets(), keys = sets.map(setKey);
    const done = keys.filter(k => triesOfK(k) > 0).length;
    S.root.innerHTML = `
      <div class="task-q tg-title">Выбери сет из ${SET_SIZE} скороговорок</div>
      <div class="tg-row">
        <button id="tg-rnd" class="btn-sm">🎲 Случайный сет</button>
        <span class="tg-muted">Прочитано сетов: ${done} из ${sets.length}</span>
      </div>
      <div class="tg-muted tg-hint">Сет — ${SET_SIZE} скороговорок подряд из своего раздела. Нажми на номер сета. 🌱🌸🌞 или ✓ — уже читала.</div>
      <div class="tg-field">${sets.map((st, i) => cellHTML(`data-i="${i}" title="№${st.join(', ')}"`, i + 1, markOfK(keys[i]).trim(), triesOfK(keys[i]) ? ' done' : '')).join('')}</div>`;
    S.root.querySelectorAll('.tg-cell').forEach(b => { b.onclick = () => openSet(S, sets[+b.dataset.i], +b.dataset.i); });
    $('tg-rnd').onclick = () => { const a = lvl4Nums(); if (a.length) openSet(S, mix(a).slice(0, SET_SIZE).sort((x, y) => x - y), -1); };
  }
  function openSet(S, set, idx) {
    resetMedia(S);
    const sets = makeSets(), key = idx >= 0 ? setKey(set) : null;
    const next = idx >= 0 && idx + 1 < sets.length;
    S.root.innerHTML = `
      <div class="tg-head">
        <span class="tg-muted">${idx >= 0 ? `Сет ${idx + 1} из ${sets.length}` : 'Случайный сет'} · №${set.join(', ')}</span>
        <button id="tg-back" class="btn-sm">← К сетам</button>
      </div>
      <div class="tg-tools">
        ${next ? '<button id="tg-nextset" class="btn-sm">Следующий сет →</button>' : '<span></span>'}
        <button id="tg-rndset" class="btn-sm">🎲 Случайный сет</button>
      </div>
      ${key ? '<div id="tg-stat" class="tg-muted tg-stat"></div>' : ''}
      <div id="tg-scroll" class="tg-scroll">
        ${set.map(n => `<div class="tg-frag"><span class="tg-fnum">${n}</span>${esc(lines(frag(n)))}</div>`).join('')}
      </div>
      ${studioHTML()}`;
    $('tg-back').onclick = () => renderL4(S);
    if (next) $('tg-nextset').onclick = () => openSet(S, sets[idx + 1], idx + 1);
    $('tg-rndset').onclick = () => { const a = lvl4Nums(); if (a.length) openSet(S, mix(a).slice(0, SET_SIZE).sort((x, y) => x - y), -1); };
    if (key) showStatK(key);
    bindStudio(S, {
      key, target: set.map(n => frag(n)).join('\n'), fast: SPEECH_FAST_SET,
      onDone: res => { if (key) { addTryK(key, 0, res && res.kind); showStatK(key); } finish(S); }
    });
  }

  /* ── вход ── */
  window.renderTongue = function () {
    const lvl = Math.min(Math.max(getLvl().id, 1), 4);
    const S = STATE.scratch = { level: lvl };
    $('task-area').innerHTML = '<div id="tg-root" class="tg-root"></div>';
    S.root = $('tg-root');
    S.root.dataset.lvl = lvl;                               // цвет уровня для CSS (.tg-root[data-lvl])
    watch(S);
    try {
      ({ 1: renderL1, 2: renderL2, 3: renderL3, 4: renderL4 })[lvl](S);
    } catch (e) {
      console.error('Скороговорки:', e);
      S.root.innerHTML = `<div class="task-q tg-err">Не удалось открыть карточку</div>
        <div class="task-vis tg-errmsg">${esc((e && e.message) || e)}</div>`;
    }
  };

  CATS.tongue = {
    name: 'Скороговорки', desc: 'Карточки, метроном, снежный ком, длинный текст',
    icon: '🗣️', bg: '#e1f5ee', fg: '#085041',      // bg/fg перекрываются style.css (.card-icon !important) — оставлены для совместимости с реестром
    gen() { return { type: 'tongue' }; }
  };
})();: клетка открывает одну случайную
          скороговорку группы. На карточке: «★ В избранное», «🎲 Другая» (случайная из той же группы), счётчик прочтений.
   1 ур.: поле групп → выбранную скороговорку прочитать вслух, записать себя, прослушать запись; рядом — прошлая попытка для сравнения
   2 ур.: поле групп → метроном на 60 секунд с выбранной; темп и громкость регулируются, можно запускать снова;
          «Разгон» (+10 уд/мин каждые 15 с), подсветка слов в такт; запоминается рекорд темпа
   3 ур.: «Снежный ком» (как в категории Snowball): части длинной скороговорки из TG_SNOW появляются по одной и исчезают;
          на контрольных остановках надо нажать ВСЕ части с самого начала по порядку; одна ошибка — конец цепочки
   4 ур.: сеты по 5 скороговорок подряд из списка (+ «случайный сет»): прочитать сет вслух, записать себя, прослушать; речь проверяется по всему сету
   Озвучки нет — только запись своего голоса и её прослушивание.
   Проверка речи (уровень 1): распознавание голоса браузером (Web Speech API) сверяет слова и темп → 🌱 росток / 🌸 цветочек / 🌞 солнышко
   (пороги — SPEECH_ACC_OK и SPEECH_FAST). Если распознавания нет (Firefox, нет интернета, нет доступа) — те же три значка кнопками, оценка сама.

   ОФОРМЛЕНИЕ
     Весь внешний вид — в style.css, раздел «Скороговорки» (классы tg-*). В этом файле нет цветов и размеров,
     только имена классов; кнопки и плашки берутся из общих .btn-sm / .btn-main / .next-btn / .opt.
     Весь вид категории — раздел «Скороговорки» в style.css: цвета, шрифты и размеры задаются переменными --tg-* в начале раздела
     (менять там, в одном месте); в этом файле стилей нет, кроме ширины полосы прогресса метронома.
     Единственный «живой» размер, который ставит скрипт, — ширина полоски метронома (style.width).

   КАК ПОДКЛЮЧИТЬ
     index.html : <script src="js/categories/tongue.js"></script>
     engine.js  : в noAutoTimer добавить 'tongue'; в loadTask добавить
                  else if (tp === 'tongue') renderTongue();
     registry.js: в раздел «Речь и словесное внимание» добавить 'tongue' в cats
   КАК МЕНЯТЬ ТЕКСТЫ
     Все тексты записаны строфами: каждая строка стиха — на своей строке, пустая строка — граница строфы.
     Везде на экране тексты показываются именно так (white-space: pre-line).
     TG_LONG   — длинная скороговорка, нумерованные фрагменты. НОМЕР = ПОЗИЦИЯ В СПИСКЕ (с 1): номера на карточках считаются
                 автоматически по порядку, комментарий // N после каждого текста — для удобства поиска.
                 Удалил или добавил текст — просто пересчитай комментарии; на работу кода это не влияет.
                 (null на месте пропущенного номера тоже допускается — такая позиция на экране пропускается.)
     TG_SNOW   — тексты для «снежного кома». «|» делит текст на части-словосочетания (ком растёт ровно по ним);
                 переводы строк и пустые строки на деление не влияют, только на вид текста. */
(function () {
  /* Номер фрагмента = позиция в списке (с 1). null — пустое место (номера нет). */
  const TG_LONG = [
`Зачерпнула цапля чашкой
чай целебный из ромашки.
Целый чан у цапли чая.
Цапля — врач, больных встречает.`,  // 1
`Чукча с цыганом
чипсы считали.`,  // 2
`Череповчане те же англичане,
только не чают про тех англичане.`,  // 3
`Цыплёнок с курицей
пьёт чай на улице.`,  // 4
`Сачок зацепился за сучок.`,  // 5
`Як якчонка поучает
и нотации читает:
«Делай так, как як вещает» —
строго-настрого стращает —
«Станет явью мечта ячея —
стать бы яком настоящим».`,  // 6
`В ночи не кирпичи
лопочут на печи,
лопочут на печи
в опаре калачи.`,  // 7
`Чёрной ночью чёрный кот
прыгнул в чёрный дымоход.`,  // 8
`Четыре черненьких чумазеньких чертёнка
чертили чёрными чернилами чертёж.`,  // 9
`Наша дочь речистая.
У неё речь чистая.`,  // 10
`Течёт речка.
Печёт печка.`,  // 11
`Были галчата в гостях у волчат.
Были волчата в гостях у галчат.
Нынче волчата галдят как галчата,
и как волчата, галчата молчат.`,  // 12
`Добыл бобов бобыль,
забыл бобыль костыль,
а баба бобыля
добыла киселя.`,  // 13
`Белый снег, белый мел.
Белый сахар тоже бел.
А вот белка не бела.
Белой даже не была.`,  // 14
`Дубовый столб стоит столбом.
В него баран уперся лбом.
Хотя не жаль барану лба,
но лбом не сбить ему столба.`,  // 15
`Бык тупогуб,
тупогубенький бычок.
У быка бела губа была тупа.`,  // 16
`Бублик сахарный
в блюдце плюхнулся.`,  // 17
`Все бобры для своих бобрят добры.`,  // 18
`Банкир бросал банкноты из блокнота.
Банкрот, бурча, бранил банкира мота.`,  // 19
`Брит Клим брат,
брит Игнат брат,
а брат Панкрат бородат.`,  // 20
`У боярина-бобра
нет богатства, нет добра.
Два бобрёнка у бобра —
лучше всякого добра.`,  // 21
`А в лесу у лисы на носу оса,
а в песках на спине у осла — полоса.
От укуса осы у лисы — две слезы,
от седла — полоса на спине у осла.`,  // 22
`Съел Валерик вареник,
а Валюшка — ватрушку.`,  // 23
`Стоит воз овса,
а возле воза — овца.`,  // 24
`Варвара варенье доваривала,
доваривала, да приговаривала:
«Варись, ты моё вареньице,
всем внукам на угощеньице».`,  // 25
`Расчувствовавшаяся Варвара
расчувствовала черствого барана.`,  // 26
`Громкоголосые гавайцы
громко готовили гарнир.`,  // 27
`Бабе-Яге магия не помогает.`,  // 28
`Гво́здики в заборе,
а гвозди́ки в вазоне.`,  // 29
`На неё глазели глаза газели.`,  // 30
`Змей Горыныч, взгромоздясь,
сел на гору весь дымясь.`,  // 31
`Грозди рябины на солнце горят.
Рябит от рябины в глазах у ребят.`,  // 32
`Собирала Маргарита
маргаритки на горе,
потеряла Маргарита
маргаритки во дворе.`,  // 33
`Сапог не в пору Прасковье до поры.
До города — в гору, от города — с горы.
С горы — не в гору,
в гору — не с горы.
Мы новые Прасковье купили сапоги.`,  // 34
`Из кузова в кузов шла перегрузка арбузов.
В грозу в грязи от груза арбузов
развалился кузов.`,  // 35
`Тащил Авдей мешок гвоздей.
Тащил Гордей мешок груздей.
Авдей Гордею дал гвоздей,
Гордей Авдею дал груздей.`,  // 36
`Пал град на пять гряд.`,  // 37
`Грач сгоряча осерчал на грача.`,  // 38
`Дятел лечит древний дуб.
Добрый дятел дубу люб.`,  // 39
`А мне не до недомогания.`,  // 40
`Догу Гогу не догнать.
Долго Гогу догу гнать.`,  // 41
`Дед Данил дедил дыню.
Дольку Диме, дольку Дине.`,  // 42
`Не видно — ликвидны ли акции
или неликвидны.`,  // 43
`Без дна ли бездна?`,  // 44
`Дорогие диадемы
дарят дамам в дни рожденья.`,  // 45
`Несдержанность сдержим
внутренним стержнем.`,  // 46
`Ужа ужалила ужица.
Ужу с ужицей не ужиться.
Уж от ужаса стал уже.
Ужа ужица съест на ужин.`,  // 47
`Жук жужжит над абажуром.`,  // 48
`Жужжит над жимолостью жук.
Тяжёлый на жуке кожух.
Я жук, давно я тут живу.
Жужжу, кружу, с ежом дружу.`,  // 49
`У ежа в гостях ужата,
у ужа в гостях ежата.
Учит бегать ёж ежат.
Учит ползать уж ежат.`,  // 50
`Цветные одежды дарили надежду,
цвели на Надежде цветные одежды.`,  // 51
`Все клёны стали рыжие,
и ни один не дразнится:
раз всё равно все рыжие,
кому какая разница.`,  // 52
`Женя с Жанной подружилась.
Дружба с Жанной не сложилась.
Чтобы жить с друзьями дружно,
обижать друзей не нужно.`,  // 53
`Дирижёр пейзажем поражён.`,  // 54
`У Зины-Зинули болит задний зуб.
Поэтому Зина не может есть суп.`,  // 55
`Встретиться змей и змея захотели.
Встретиться змей и змея не сумели.
Змей — в облаках, а змея — на земле.
Надо бы змею спуститься к змее.`,  // 56
`Зелёная берёза стоит в лесу,
Зоя под берёзой поймала стрекозу.`,  // 57
`Зимним утром от мороза
на заре звенят берёзы.`,  // 58
`Верзила-динозавр дерзил зря.`,  // 59
`Зарядка требуется
для тренировки и разрядки.`,  // 60
`Лизкина киска лизнула Лизку.`,  // 61
`Зимой поле белое,
промёрзло-заледенелое.`,  // 62
`Майе на ярмарке в мае
купили маленькую майку с каймой.`,  // 63
`Села мышка в уголок,
съела бублика кусок.`,  // 64
`Зиновий, познакомь-ка
знакомого с незнакомкой.`,  // 65
`Из соседнего колодца
целый день водица льётся.`,  // 66
`Палку толкал лапкой Полкан,
потом Полкан из Байкала лакал.`,  // 67
`Свёкла у Фёклы мокла и сохла.
Сохла и мокла, пока не поблёкла.`,  // 68
`Рите — открытка с Кипра,
а Виктору — открытка с Крита.
От Риты — открытка с Крита,
от Виктора — открытка с Кипра.`,  // 69
`Сорок сорок в короткий срок
съели сырок.`,  // 70
`Утром, присев на зелёном пригорке,
учат сороки скороговорки.`,  // 71
`Оксана таксе по таксофону
такси заказала.
Сев в такси, спросила такса:
«А у вас какая такса?»
Ей таксист ответил так:
«Возим такс мы просто так-с».`,  // 72
`Если с таксой драться,
такса станет кусаться.
Если к таксе с лаской,
станет такса сказкой.`,  // 73
`Микромир комара Макара
микроскопический,
а макромир комара Макара
макроскопический.`,  // 74
`Кровельщик Кирилл
криво крышу крыл.
Перекрыть крышу
пригласили Гришу.`,  // 75
`Крошка-картошка
нравится кошке,
лежит на окошке —
стынет немножко.`,  // 76
`Мы ели, ели ершей у ели.
Их еле-еле у ели доели.`,  // 77
`На мели мы налима лениво ловили.
Меняли налима вы мне на линя.
О любви не меня ли вы мило молили,
и в туманы лимана манили меня?`,  // 78
`Марина грибы мариновала.
Марина малину перебирала.
Марина малину ела,
малину ела и млела.
Корзинку малины умяла.
Марине корзины мало.
Звала по малину Марина Галину.
Галина Марину звала по калину.`,  // 79
`Мыла Мила мишку мылом.
Мила мыло уронила.
Уронила Мила мыло,
мишку Мила не домыла.`,  // 80
`Вымыли мышки миску для мишки.`,  // 81
`Лилипут на плоту
ловил плотву.`,  // 82
`Переплелась и перезапуталась
петля полёта птеродактиля.`,  // 83
`Про пёстрых птиц поёт петух,
про перья пышные, про пух.`,  // 84
`Проверяли, проверяли,
да недопроверили.
Перепроверять пробовали,
да недоперепроверили.`,  // 85
`Речистый парень не плечист,
плечистый парень не речист.`,  // 86
`Изобретательный изобретатель
изобрёл хитрое приспособление.`,  // 87
`Природа рада
приросту растительности.`,  // 88
`У пруда в траве во мраке
шуршат раки в шумной драке.`,  // 89
`Стаффордширский терьер ретив,
а черношерстный ризеншнауцер резв.`,  // 90
`К Габсбургам из Страсбурга.`,  // 91
`Рекламный ролик
разрекламировал картриджи.`,  // 92
`Антиквары отдают приоритет раритету.`,  // 93
`Аудитория рьяно аплодировала оратору.`,  // 94
`Баркас приехал в порт Мадрас.
Матрос принёс на борт матрас.
В порту Мадрас матрас матроса
порвали в драке альбатросы.`,  // 95
`В Кабардино-Балкарии
валокордин из Болгарии.`,  // 96
`Ворон Карлсону оторвал карман.
Карлсон завёл моторчик и пропал.`,  // 97
`Король «орёл» пароль завёл.`,  // 98
`На корме, кроме Ромы,
Егор и Артём.
На корме, кроме Марка,
Римма с Томаркой.`,  // 99
`Слоны умны, слоны смирны,
слоны спокойны и сильны.`,  // 100
`Скворец скроил сороконожке
из кожи красные сапожки.
Сошьёт скворец исправно в срок
все сорок скроенных сапог.`,  // 101
`Продавец продаёт сухие продукты:
сухарики, сушки и сухофрукты.
Сухие баранки и крекеры есть.
Но всухомятку не нужно их есть.`,  // 102
`Настины сласти —
сластёнино счастье.`,  // 103
`Две мартышки бежали вприпрыжку,
неся под мышкой Мишкины книжки.`,  // 104
`Саша — само совершенство,
да ещё и самосовершенствуется!`,  // 105
  ];

  /* Длинные скороговорки для уровня 3 («снежный ком»).
     «|» делит скороговорку на части-словосочетания — ком растёт ровно по этим долям.
     Строки и пустые строки (строфы) — только для вида, на части они не влияют. */
  const TG_SNOW = [
`Из-под Костромы, | из-под Костромищи |
везёт Сенька | Саньку с Сонькой | на санках. |
Везёт да | скороговорками | так и сыплет: |
мол, тетерев | сидел | на дереве, |
от дерева — | тень тетерева; |
мол, у гусыни | усов не ищи, | не сыщешь; |
мол, каков Савва, | такова и слава. |

Скороговорил, | скороговорил, да так |
всех скороговорок |
и не перевыскороговорил.`,  // 1
`Два дровосека, | два дровокола, | два дроворуба |
говорили | про Ларьку, | про Варьку, | про Ларькину жену, |
спорили, | что у осы | не усы, | не усищи, | а усики, |
что сшит колпак | не по-колпаковски, |
что вылит колокол | не по-колоколовски.`,  // 2
`От топота копыт |
пыль по полю летит — |
едет баба | из города, |
везёт вестей | с три короба: |
мол, съел молодец | тридцать три пирога | с пирогом, |
да все с творогом; |
мол, пришёл Прокоп | кипятить | свой укроп; |
мол, супруги Пото | играли в лото. |

А от топота копыт |
да пыль по полю летит. |
Тому, кто приносит | дурные вести, |
в день бы плетей | по двести.`,  // 3
`Маланья-болтунья | болтала, |
что тридцать три корабля |
лавировали-лавировали, |
да так и не вылавировали. |
Болтала-болтала, |
но всего так и | не выболтала.`,  // 4
`В четверг | четвёртого числа |
в четыре | с четвертью часа |
шли три попа, | три Прокопия попа, | три Прокопьевича — |
шли, шли, | вдруг пред ними река — |
широка, как Ока, | да не Ока. |

А на том берегу |
стоит поп на копне, |
колпак на попе, |
копна под попом, |
поп под колпаком. |

Увидали попы, |
рты раскрыли попы, |
закричали попы, |
побежали попы.`,  // 5
`От топота копыт |
пыль по полю летит. |
То курьера курьер | обгоняет в карьер. |

Только бык-тупогуб | никуда не спешил, |
у дороги лежал, | головой лишь мотал, |
бык-тупогуб, | тупогубенький бычок, |
у быка бела губа | была тупа.`,  // 6
`Тень-тень-потетень, |
выше города | плетень. |
Слушайте, | кому не лень, |
сказку-небылицу | про красную девицу, |
Маланью-болтунью, | что молоко болтала, |
выбалтывала, да не выболтала, |
а дала Ромаше | сыворотку из-под простокваши. |

Но Ромаша | своё на уме: |
ел не ел, | а за столом просидел, |
по усам текло, | да в рот не попало! |

Вот вам сказка, |
а нам | бубликов связка.`,  // 7
`Ромаше дала | сыворотку |
из-под | простокваши, |
просто сыворотку из-под | простокваши, |
а он всем говорил, | что, мол, |
я удалец-молодец, | съел холодец, |
да ещё | тридцать три пирога с пирогом, |
да все | с творогом, |
да один пирог с грибами, |
да один с потрохами… |
Болтал-болтал, молол-молол, |
язык болтает, | а голова | не знает.`,  // 8
`Языком | не расскажешь, |
так и пальцем | не растычешь, |
нечего руками | рассуждать, |
коли бог | ума не дал, |
речь умом | не красна, |
а если язык | шепеляв, |
то и проговори | скороговорочку | за скороговорочкой. |

Нужно |
все скороговорки перескороговорить, |
перевыскороговорить, | и тогда |
так заговоришь — | словно речка | зажурчишь.`,  // 9
`Наш Филат | не бывает виноват, |
у нашего Филата | всегда Маланья | виновата, |
у самого | лоб что лопата, |
да ума | небогато. |

Пойдёт — | не дойдёт, |
сядет | да вздремнёт, |
а вздремнуть | не вздремнёт, |
так хоть всхрапнёт | да присвистнет, |
присвистнет | да проснётся, |
проснётся | да внове свернётся: |
мол, я не я, |
да и лошадь | не моя. |

Так и живёт: |
себе не гож, |
да и людям | не пригож.`,  // 10
`Жили-были три японца: |
Як, |
Як Цидрак, |
Як Цидрак Цидрак Цикадрони. |

Жили-были три японки: |
Цыпа, |
Цыпа Дрыпа, |
Цыпа Дрыпа Лимпомпони. |

Все они переженились: |
Як на Цыпе, |
Як Цидрак на Цыпе Дрыпе, |
Як Цидрак Цидрак Цикадрони |
на Цыпе Дрыпе | Лимпомпони. |

И родились | у них дети: |
у Яка с Цыпой — Шах, |
у Як Цидрака | с Цыпой Дрыпой — | Шах Шарах, |
у Як Цидрак Цидрак Цикадрони | с Цыпой Дрыпой Лимпомпони — | Шах Шарах Шарах Шарони.`,  // 11
`Граф Пото | играл в лото, |
а графиня Пото | не знала про то, |
что граф Пото играл | в лото. |
А граф Пото | знал про то, |
что графиня Пото | не знала про то, |
что граф Пото | играет в лото. |

Но так пошло, | что графиня Пото |
узнала про то, | что граф Пото | играет в лото. |
Но граф Пото | не узнал про то, |
что графиня Пото | узнала про то, |
что граф Пото | играет в лото. |

Так и получилось, |
что граф Пото | не знает про то, |
что графиня Пото | знает про то, |
что граф Пото | играет в лото.`,  // 12
  ];

  const SNOW_CHECKS = 18;    // примерно сколько контрольных остановок за одну скороговорку (шаг проверки считается от длины)
  const SNOW_MS_BASE = 1000, SNOW_MS_WORD = 450;   // сколько мс показывается часть: база + за каждое слово в ней
  const SNOW_GAP = 250;     // пауза между частями, мс
  const METRO_SEC = 60;     // длительность метронома (уровень 2)
  const ACCEL_SEC = 15, ACCEL_STEP = 10;   // «Разгон» метронома: каждые ACCEL_SEC секунд темп растёт на ACCEL_STEP уд/мин
  const BPM_MIN = 40, BPM_MAX = 200, BPM_DEF = 100;   // диапазон темпа, ударов в минуту
  let tgBpm = BPM_DEF, tgVol = 60;                    // текущие темп и громкость (%) — помнятся между запусками метронома

  /* ── вспомогательное ── */
  const $ = id => document.getElementById(id);
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const frag = n => (typeof TG_LONG[n - 1] === 'string' ? TG_LONG[n - 1] : '');            // фрагмент №n (пустой, если в списке дыра)
  /* текст для показа как стихотворение: убирает «|», чистит пробелы в каждой строке, сохраняет переводы строк
     и пустые строки, делает каждую строку с большой буквы (перед первой буквой могут стоять «—», кавычки и т. п.).
     Выравнивание влево и строфы держит CSS (.tg-text, .tg-full, .tg-card, .tg-frag: text-align: left, white-space: pre-line) */
  const capLine = l => l.replace(/^([^\p{L}\p{N}]*)(\p{L})/u, (m, pre, c) => pre + c.toUpperCase());
  const lines = t => String(t == null ? '' : t)
    .replace(/\|/g, ' ')
    .split('\n').map(l => capLine(l.replace(/[ \t]+/g, ' ').trim())).join('\n')
    .replace(/\n{3,}/g, '\n\n').trim();
  const beatsOf = t => (t = String(t == null ? '' : t)).includes('|')
    ? t.split('|').map(x => x.replace(/\s+/g, ' ').trim()).filter(Boolean)
    : t.split(/\s+/).filter(w => w && !/^[—–-]+$/.test(w));
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const rnd = n => Math.floor(Math.random() * n);

  const plural = (n, a, b, c) => (n % 10 === 1 && n % 100 !== 11) ? a : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) ? b : c;
  const fmtDate = ts => { try { return new Date(ts).toLocaleString('ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } };

  /* ── что помнится между запусками (localStorage; если он недоступен — всё работает, просто без сохранения) ──
       tg_fav_v1   — избранное (id скороговорок)
       tg_stats_v1 — статистика: id → { n: сколько раз прочитано, bpm: рекорд темпа метронома, ts: когда последний раз }
       tg_pref_v1  — настройки: разгон, подсветка слов, последняя открытая группа
     id скороговорки считается от её текста, поэтому при удалении/добавлении других скороговорок статистика и избранное не «съезжают».
     (Если поправить сам текст скороговорки — у неё начнётся новая статистика.) */
  const store = {
    load(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const TG_FAV = new Set([].concat(store.load('tg_fav_v1', [])));
  const TG_ST = Object.assign({}, store.load('tg_stats_v1', {}));
  const TG_PREF = Object.assign({}, store.load('tg_pref_v1', {}));
  let tgAccel = !!TG_PREF.accel, tgHl = TG_PREF.hl !== false, tgGrp = TG_PREF.grp | 0, tgFavList = !!TG_PREF.favList;
  const savePref = () => store.save('tg_pref_v1', { accel: tgAccel, hl: tgHl, grp: tgGrp, favList: tgFavList });

  const idCache = [];
  const idOf = n => idCache[n] || (idCache[n] = (() => {
    const t = lines(frag(n)); let h = 5381;
    for (let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  })());
  /* статистика хранится по ключу: id скороговорки или ключ сета (уровень 4) */
  const triesOfK = k => (TG_ST[k] || {}).n | 0;
  const markOfK = k => { const st = TG_ST[k] || {}; return st.last && EMO[st.last] ? ' ' + EMO[st.last] : (st.n ? ' ✓' : ''); };   // 🌞/🌸/🌱 по последней оценке, иначе ✓
  const triesOf = n => triesOfK(idOf(n));
  const markOf = n => markOfK(idOf(n));
  const addTry = (n, bpm, kind) => addTryK(idOf(n), bpm, kind);
  function addTryK(key, bpm, kind) {       // kind: 'sun' | 'flower' | 'sprout' (оценка речи) — необязательно
    const st = TG_ST[key] || (TG_ST[key] = { n: 0, bpm: 0 });
    st.n = (st.n | 0) + 1; st.ts = Date.now();
    if (bpm && bpm > (st.bpm | 0)) st.bpm = bpm;
    if (kind) { st[kind] = (st[kind] | 0) + 1; st.last = kind; }
    store.save('tg_stats_v1', TG_ST);
  }

  /* ── 4 группы по длине (по числу букв, поровну) + 5-я личная — «★ Мои» ── */
  const GRP_NAMES = ['Короткие', 'Средние', 'Длинные', 'Очень длинные', '★ Мои'];
  let GRP = null;
  function groups() {
    if (GRP) return GRP;
    const all = [];
    for (let n = 1; n <= TG_LONG.length; n++) {
      const t = frag(n);
      if (t) all.push({ n, len: (t.match(/\p{L}/gu) || []).length });
    }
    all.sort((a, b) => a.len - b.len || a.n - b.n);
    const out = [[], [], [], []];
    all.forEach((x, i) => out[Math.min(3, Math.floor(i * 4 / all.length))].push(x.n));
    out.forEach(g => g.sort((a, b) => a - b));
    return (GRP = out);
  }
  const groupOf = n => groups().findIndex(g => g.includes(n));
  const favNums = () => { const r = []; for (let n = 1; n <= TG_LONG.length; n++) if (frag(n) && TG_FAV.has(idOf(n))) r.push(n); return r; };

  /* «поле»: клетка №k хранит одну скороговорку группы; раскладка случайная и не меняется, пока открыта страница */
  const tgDeal = {};
  function dealOf(g) {
    const members = g === 4 ? favNums() : groups()[g];
    const old = (tgDeal[g] || []).filter(n => members.includes(n));
    return (tgDeal[g] = old.concat(mix(members.filter(n => !old.includes(n)))));
  }
  const poolFor = S => S.grp >= 0 && S.grp <= 3 ? groups()[S.grp] : S.grp === 4 ? favNums() : groups().flat();

  /* ── жизненный цикл карточки: всё останавливается, если окно закрыли или карточку сменили ── */
  const alive = S => !S.dead && STATE.scratch === S && $('overlay') && $('overlay').classList.contains('open') && S.root && S.root.isConnected;
  function cleanup(S) {
    if (S.dead) return;
    S.dead = true;
    clearInterval(S.watch); clearTimeout(S.metro); clearInterval(S.clock); clearTimeout(S.snowT);
    recAbort(S);
    if (S.recUrl) { try { URL.revokeObjectURL(S.recUrl); } catch (e) {} S.recUrl = null; }
    if (S.prevUrl) { try { URL.revokeObjectURL(S.prevUrl); } catch (e) {} S.prevUrl = null; }
  }
  function watch(S) { S.watch = setInterval(() => { if (!alive(S)) cleanup(S); }, 200); }

  function finish(S) {
    if (STATE.answered || STATE.scratch !== S) return;
    STATE.answered = true; STATE.scOk++; STATE.scTot++;
    updScore(); showFb(true, '');
    $('fb').textContent = '✓ Выполнено!';
    $('nxt-btn').style.display = 'block';
  }

  /* ── запись голоса ── */
  function recStop(S) { try { if (S.rec && S.rec.state !== 'inactive') S.rec.stop(); } catch (e) {} }
  function recAbort(S) {
    clearInterval(S.recTimer);
    if (S.sr) { S.sr.stopping = true; clearTimeout(S.sr.wait); try { if (S.sr.inst) S.sr.inst.abort(); } catch (e) {} S.sr = null; }
    if (S.rec) { S.rec.onstop = null; try { if (S.rec.state !== 'inactive') S.rec.stop(); } catch (e) {} S.rec = null; }
    if (S.stream) { S.stream.getTracks().forEach(t => t.stop()); S.stream = null; }
  }

  /* ── проверка речи (Web Speech API: Chrome, Edge, Safari; в Firefox её нет — тогда оценка кнопками) ──
     Слова из распознавания сверяются со словами скороговорки (с допуском на опечатки распознавания).
       🌱 росток  — слов верно меньше SPEECH_ACC_OK (спотыкалась / плохо / ошибки)
       🌸 цветочек — слова верные, но темп ниже SPEECH_FAST
       🌞 солнышко — слова верные и темп не ниже SPEECH_FAST
     Темп — слогов в секунду (гласных в тексте / время речи). Время речи считается по появлению слов в распознавании,
     поэтому оно приблизительное: пороги ниже подбираются на практике. */
  const SPEECH_ACC_OK = 0.8;        // доля верно услышанных слов, с которой считаем «чисто»
  const SPEECH_FAST = 5.5;          // слогов в секунду: от этого темпа — «быстро»
  const SPEECH_FAST_SET = 4.5;      // то же для сета из нескольких скороговорок (между ними паузы, поэтому порог ниже)
  const EMO = { sun: '🌞', flower: '🌸', sprout: '🌱' };
  const SR_FATAL = ['not-allowed', 'service-not-allowed', 'audio-capture', 'network', 'language-not-supported'];
  const SR_CTOR = () => window.SpeechRecognition || window.webkitSpeechRecognition;

  const normW = w => w.toLowerCase().replace(/ё/g, 'е').replace(/[^\p{L}\p{N}]/gu, '');
  const rawWords = t => String(t).replace(/\|/g, ' ').split(/[\s\-–—]+/).filter(w => normW(w));
  function lev(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  const sameW = (a, b) => {
    if (a === b) return true;
    const m = Math.max(a.length, b.length), lim = m >= 8 ? 2 : m >= 4 ? 1 : 0;   // короткие слова — только точное совпадение
    return lim > 0 && Math.abs(a.length - b.length) <= lim && lev(a, b) <= lim;
  };
  /* какие слова скороговорки нашлись в услышанном (по порядку, наибольшая общая подпоследовательность) */
  function alignWords(tw, hw) {
    const n = tw.length, m = hw.length, d = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++)
      d[i][j] = sameW(tw[i - 1], hw[j - 1]) ? d[i - 1][j - 1] + 1 : Math.max(d[i - 1][j], d[i][j - 1]);
    const hit = new Array(n).fill(false);
    let i = n, j = m;
    while (i > 0 && j > 0) {
      if (sameW(tw[i - 1], hw[j - 1]) && d[i][j] === d[i - 1][j - 1] + 1) { hit[i - 1] = true; i--; j--; }
      else if (d[i - 1][j] >= d[i][j - 1]) i--; else j--;
    }
    return hit;
  }
  /* итог: { kind, acc, rate, miss[], heard } */
  function judge(target, heard, measuredMs, totalSec, fast) {
    const raw = rawWords(target), tw = raw.map(normW), hw = rawWords(heard).map(normW);
    const hit = alignWords(tw, hw), ok = hit.filter(Boolean).length;
    const acc = ok / Math.max(tw.length, hw.length, 1);
    const syl = (String(target).match(/[аеёиоуыэюя]/gi) || []).length;
    // время речи: от первого до последнего слова в распознавании (+ поправка на первое слово); если слов мало — по длине записи
    let dur = measuredMs / 1000;
    dur = (dur >= 0.7 && hw.length >= 2) ? dur * hw.length / (hw.length - 1) : Math.max(0.8, totalSec - 1.0);
    const rate = syl / dur;
    const kind = acc < SPEECH_ACC_OK ? 'sprout' : rate >= (fast || SPEECH_FAST) ? 'sun' : 'flower';
    return { kind, acc, rate, heard, miss: raw.filter((w, i) => !hit[i]) };
  }
  /* запуск распознавания на время записи; Chrome сам выключает его при паузе — тогда перезапускаем, накапливая текст */
  function startSr(S) {
    const sr = { base: '', text: '', t1: 0, t2: 0, ended: false, stopping: false, fatal: false, err: '', inst: null, onEnd: null, wait: 0, done: false };
    S.sr = sr;
    try {
      const r = new (SR_CTOR())(); sr.inst = r;
      r.lang = 'ru-RU'; r.continuous = true; r.interimResults = true; r.maxAlternatives = 1;
      r.onresult = e => {
        const txt = Array.from(e.results).map(x => x[0].transcript).join(' ').trim();
        if (txt && txt !== sr.text) { const now = performance.now(); if (!sr.t1) sr.t1 = now; sr.t2 = now; }
        sr.text = txt;
      };
      r.onerror = e => { if (SR_FATAL.includes(e.error)) { sr.fatal = true; sr.err = e.error; } };
      r.onend = () => {
        if (!sr.stopping && !sr.fatal && S.sr === sr && !S.dead) {
          sr.base = (sr.base + ' ' + sr.text).trim(); sr.text = '';
          try { r.start(); return; } catch (e) {}
        }
        sr.ended = true; if (sr.onEnd) sr.onEnd();
      };
      r.start();
    } catch (e) { sr.fatal = true; sr.err = 'start'; sr.ended = true; }
  }

  /* ── хранилище записей (для «сравни с прошлой попыткой»): IndexedDB, а если его нет — память страницы ── */
  const recStore = (() => {
    const mem = new Map(); let dbp = null;
    const open = () => dbp || (dbp = new Promise(res => {
      try {
        const r = indexedDB.open('tongue_rec', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('r');
        r.onsuccess = () => res(r.result);
        r.onerror = r.onblocked = () => res(null);
      } catch (e) { res(null); }
    }));
    return {
      async get(k) {
        const db = await open();
        if (!db) return mem.get(k) || null;
        return new Promise(res => {
          try {
            const q = db.transaction('r', 'readonly').objectStore('r').get(k);
            q.onsuccess = () => res(q.result || mem.get(k) || null);
            q.onerror = () => res(mem.get(k) || null);
          } catch (e) { res(mem.get(k) || null); }
        });
      },
      async set(k, v) {
        mem.set(k, v);
        const db = await open();
        if (!db) return;
        try { db.transaction('r', 'readwrite').objectStore('r').put(v, k); } catch (e) {}
      }
    };
  })();

  /* ── блок «надиктуй — прослушай себя» (уровни 1 и 4) ── */
  function studioHTML() {
    const mk = (n, t) => `<div class="tg-step"><span id="tg-m${n}" class="tg-mark"></span>${n}. ${t}</div>`;
    return `<div id="tg-studio">
      ${mk(1, 'Прочитай вслух и запиши себя')}
      <div class="tg-row">
        <button id="tg-rec" class="btn-sm">● Запись</button>
        <button id="tg-recstop" class="btn-sm" disabled>■ Стоп</button>
        <span id="tg-rt" class="tg-muted"></span>
      </div>
      <div id="tg-recmsg" class="tg-muted tg-recmsg"></div>
      <div id="tg-res" class="tg-res" hidden></div>
      ${mk(2, 'Прослушай себя')}
      <audio id="tg-aud" class="tg-aud" controls></audio>
      <div id="tg-prev" class="tg-prev" hidden>
        <div id="tg-prevlbl" class="tg-muted"></div>
        <audio id="tg-prevaud" class="tg-aud" controls></audio>
      </div>
      <div class="tg-center"><button id="tg-done" class="btn-sm btn-main" disabled>Готово</button></div>
    </div>`;
  }
  const RES_TXT = {
    sun: ['🌞', 'Солнышко! Быстро и чисто', 'Так и держи — можно брать следующую.'],
    flower: ['🌸', 'Цветочек: слова верные, но пока не быстро', 'Прочитай то же самое чуть быстрее, не теряя чёткости.'],
    sprout: ['🌱', 'Росток — так держать!', 'Читай медленнее и по частям; когда слова пойдут без запинок — прибавляй темп.']
  };
  const SR_WHY = {
    'not-allowed': 'Браузер не дал доступ к распознаванию речи.', 'service-not-allowed': 'Браузер не дал доступ к распознаванию речи.',
    network: 'Для распознавания речи нужен интернет.', 'audio-capture': 'Микрофон занят — распознавание не сработало.',
    'language-not-supported': 'Русский язык для распознавания недоступен.', start: 'Распознавание не запустилось.'
  };
  // o: { key — под каким ключом хранить запись, target — текст скороговорки для проверки речи (без него проверки нет), fast — порог «быстро»,
  //      onDone(res) — res = { kind: 'sun'|'flower'|'sprout', … } или null }
  function bindStudio(S, o) {
    S.recorded = false; S.played = false; S.micBad = false; S.lastRes = null; S.sr = null;
    if (S.recUrl) { try { URL.revokeObjectURL(S.recUrl); } catch (e) {} S.recUrl = null; }
    if (S.prevUrl) { try { URL.revokeObjectURL(S.prevUrl); } catch (e) {} S.prevUrl = null; }
    S.curRec = null; S.prevRec = null;
    const tok = S.studioTok = (S.studioTok || 0) + 1;
    const useSr = !!(o.target && SR_CTOR());

    const upd = () => {
      $('tg-m1').textContent = S.recorded ? '✓' : '';
      $('tg-m2').textContent = S.played ? '✓' : '';
      $('tg-done').disabled = !(S.played || S.micBad);  // нет микрофона — можно завершить без записи
    };
    const rmsg = t => { $('tg-recmsg').textContent = t || ''; };
    const hideRes = () => { const b = $('tg-res'); if (b) { b.hidden = true; b.innerHTML = ''; } };

    /* ── результат проверки речи ── */
    const showRes = (kind, det, note) => {
      const b = $('tg-res'); if (!b) return;
      const [icon, title, tip] = RES_TXT[kind];
      const miss = det && det.miss.length
        ? `<div class="tg-muted">Не получилось: ${det.miss.slice(0, 8).map(w => `<span class="tg-miss">${esc(w)}</span>`).join(' ')}${det.miss.length > 8 ? ' …' : ''}</div>` : '';
      b.innerHTML = `<div class="tg-res-icon">${icon}</div>
        <div class="tg-res-title">${title}</div>
        <div class="tg-muted">${tip}</div>
        ${det ? `<div class="tg-muted tg-resd">Точность слов: ${Math.round(det.acc * 100)}% · темп: ${det.rate.toFixed(1)} слогов/с (быстро — от ${o.fast || SPEECH_FAST})</div>` : `<div class="tg-muted tg-resd">${note || 'По твоей оценке'}</div>`}
        ${miss}
        ${det && det.heard ? `<div class="tg-muted tg-heard">Услышала: ${esc(det.heard)}</div>` : ''}`;
      b.hidden = false;
    };
    /* если распознавание недоступно или ничего не услышало — оценка кнопками */
    const manualBox = why => {
      const b = $('tg-res'); if (!b) return;
      b.innerHTML = `<div class="tg-muted">${why} Оцени сама:</div>
        <div class="tg-rate">
          <button class="btn-sm" data-k="sprout">🌱 Медленно или спотыкалась</button>
          <button class="btn-sm" data-k="flower">🌸 Чисто, но не быстро</button>
          <button class="btn-sm" data-k="sun">🌞 Быстро и чисто</button>
        </div>`;
      b.hidden = false;
      b.querySelectorAll('button').forEach(x => {
        x.onclick = () => { S.lastRes = { kind: x.dataset.k, manual: true }; showRes(x.dataset.k, null); };
      });
    };
    const evaluate = () => {
      const sr = S.sr;
      if (S.dead || S.studioTok !== tok || !sr || sr.done) return;
      sr.done = true; clearTimeout(sr.wait);
      rmsg('Записано. Нажми ▶ ниже и послушай себя.');
      const heard = (sr.base + ' ' + sr.text).trim();
      if (!heard) return manualBox(sr.fatal ? (SR_WHY[sr.err] || 'Распознавание не сработало.') : 'Не расслышала ни одного слова.');
      const j = judge(o.target, heard, sr.t2 - sr.t1, S.recSec || 0, o.fast);
      S.lastRes = { kind: j.kind, acc: j.acc, rate: j.rate };
      showRes(j.kind, j);
    };
    const finishSr = () => {
      const sr = S.sr; if (!sr) return;
      sr.stopping = true;
      if (sr.ended) return evaluate();
      sr.onEnd = evaluate;
      sr.wait = setTimeout(() => { try { sr.inst.abort(); } catch (e) {} evaluate(); }, 3000);   // не ждать дольше 3 с
      try { sr.inst.stop(); } catch (e) { evaluate(); }
    };

    /* «прошлая попытка»: запись, сохранённая раньше (или предыдущая в этой же карточке) */
    const showPrev = () => {
      if (S.dead || !S.prevRec || !$('tg-prevaud')) return;
      if (S.prevUrl) { try { URL.revokeObjectURL(S.prevUrl); } catch (e) {} }
      S.prevUrl = URL.createObjectURL(S.prevRec.blob);
      const a = $('tg-prevaud'); a.src = S.prevUrl; a.classList.add('show');
      $('tg-prevlbl').textContent = 'Прошлая попытка · ' + fmtDate(S.prevRec.ts) + ' — послушай и сравни';
      $('tg-prev').hidden = false;
    };
    if (o.key) recStore.get(o.key).then(r => {
      if (r && r.blob && !S.dead && S.studioTok === tok) { S.prevRec = r; showPrev(); }
    });

    const recBtn = $('tg-rec'), recStopBtn = $('tg-recstop');
    recBtn.onclick = async () => {
      if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder)) {
        S.micBad = true; rmsg('Запись недоступна в этом браузере — можно продолжить без неё.'); return upd();
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (S.dead) { stream.getTracks().forEach(t => t.stop()); return; }
        S.stream = stream;
        const chunks = [], rec = new MediaRecorder(stream);
        S.rec = rec;
        rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
        rec.onstop = () => {
          clearInterval(S.recTimer);
          stream.getTracks().forEach(t => t.stop()); S.stream = null; S.rec = null;
          if (S.dead || S.studioTok !== tok) return;
          S.recSec = (Date.now() - S.recT0) / 1000;
          recBtn.disabled = false; recStopBtn.disabled = true; $('tg-rt').textContent = '';
          if (S.recUrl) { try { URL.revokeObjectURL(S.recUrl); } catch (e) {} }
          const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
          S.recUrl = URL.createObjectURL(blob);
          const a = $('tg-aud'); a.src = S.recUrl; a.classList.add('show');
          if (S.curRec) { S.prevRec = S.curRec; showPrev(); }      // прошлая запись из этой же карточки становится «прошлой попыткой»
          S.curRec = { blob, ts: Date.now() };
          if (o.key) recStore.set(o.key, S.curRec);
          S.recorded = true; S.played = false;
          if (useSr) { rmsg('Записано. Проверяю речь…'); finishSr(); }
          else { rmsg('Записано. Нажми ▶ ниже и послушай себя.'); if (o.target) manualBox('Распознавание речи в этом браузере недоступно.'); }
          upd();
        };
        rec.start();
        S.recT0 = Date.now();
        S.lastRes = null; hideRes();
        if (useSr) startSr(S);
        recBtn.disabled = true; recStopBtn.disabled = false;
        $('tg-rt').textContent = '0:00';
        S.recTimer = setInterval(() => { $('tg-rt').textContent = fmt((Date.now() - S.recT0) / 1000); }, 250);
        rmsg('Идёт запись… читай один раз, чётко.');
      } catch (e) {
        S.micBad = true;
        rmsg('Нет доступа к микрофону. Разрешите его в настройках браузера — или продолжайте без записи.');
        upd();
      }
    };
    recStopBtn.onclick = () => recStop(S);
    $('tg-aud').onended = () => { S.played = true; upd(); };
    $('tg-done').onclick = () => {
      if ($('tg-done').disabled) return;
      o.onDone(S.lastRes);
      S.lastRes = null;
      if (!S.micBad) { S.played = false; rmsg('Засчитано ✓ Можно записать ещё раз и сравнить с прошлой попыткой.'); upd(); }
    };
    upd();
  }
  // при смене вида внутри карточки — остановить запись
  function resetMedia(S) { recAbort(S); }

  /* ── выбор скороговорки: 4 группы по длине + «★ Мои» (уровни 1 и 2) ──
     В каждой группе — поле номеров по числу скороговорок; клетка открывает одну случайную скороговорку группы.
     ✓ на клетке — эту скороговорку уже читала. */
  function renderPicker(S, title, onPick) {
    resetMedia(S);
    const gs = groups(), favs = favNums();
    const sizes = [gs[0].length, gs[1].length, gs[2].length, gs[3].length, favs.length];
    if (tgGrp < 0 || tgGrp > 4) tgGrp = 0;
    const g = tgGrp, deal = dealOf(g);
    const done = deal.filter(n => triesOf(n) > 0).length;
    const asList = g === 4 && tgFavList && deal.length;
    const tabs = GRP_NAMES.map((nm, i) => `<button class="btn-sm tg-tab${i === g ? ' on' : ''}" data-g="${i}">${nm} · ${sizes[i]}</button>`).join('');
    let body;
    if (!deal.length) {
      body = `<div class="tg-muted tg-empty">${g === 4 ? 'Пока пусто. Открой любую скороговорку и поставь галочку «★ В избранное».' : 'В этой группе пока нет скороговорок.'}</div>`;
    } else if (asList) {
      body = `<div id="tg-grid" class="tg-grid">${favs.map(n => `<button class="btn-sm tg-card" data-n="${n}"><span class="tg-num">№${n}</span>${esc(lines(frag(n)))}</button>`).join('')}</div>`;
    } else {
      body = `<div class="tg-muted tg-hint">Нажми на клетку — откроется случайная скороговорка из группы. 🌱🌸🌞 или ✓ — уже читала.</div>
        <div class="tg-field">${deal.map((n, i) => `<button class="btn-sm tg-cell${triesOf(n) ? ' done' : ''}" data-n="${n}">${i + 1}${markOf(n)}</button>`).join('')}</div>`;
    }
    S.root.innerHTML = `
      <div class="task-q tg-title">${title}</div>
      <div class="tg-tabs">${tabs}</div>
      <div class="tg-row">
        <button id="tg-rnd" class="btn-sm">🎲 Случайная</button>
        ${g === 4 && deal.length ? `<button id="tg-view" class="btn-sm">${tgFavList ? 'Полем' : 'Списком'}</button>` : ''}
        <span class="tg-muted">Читала: ${done} из ${deal.length}</span>
      </div>
      ${body}`;
    S.root.querySelectorAll('.tg-tab').forEach(b => {
      b.onclick = () => { tgGrp = +b.dataset.g; savePref(); renderPicker(S, title, onPick); };
    });
    $('tg-rnd').onclick = () => { const all = gs.flat(); if (all.length) onPick(all[rnd(all.length)], -1); };
    const view = $('tg-view');
    if (view) view.onclick = () => { tgFavList = !tgFavList; savePref(); renderPicker(S, title, onPick); };
    const grid = $('tg-grid');
    S.root.querySelectorAll('.tg-cell, .tg-card').forEach(b => {
      b.onclick = () => { if (grid) S.gridScroll = grid.scrollTop; onPick(+b.dataset.n, g); };
    });
    if (grid) grid.scrollTop = S.gridScroll || 0;          // в режиме списка — вернуться к тому же месту
  }

  /* ── общие элементы карточки скороговорки: заголовок, «★ В избранное», «🎲 Другая», счётчик ── */
  const headHTML = n => `
      <div class="tg-head">
        <span class="tg-muted">№${n} · ${GRP_NAMES[groupOf(n)] || ''}</span>
        <button id="tg-back" class="btn-sm">← К выбору</button>
      </div>
      <div class="tg-tools">
        <label class="tg-fav"><input id="tg-fav" type="checkbox"> ★ В избранное</label>
        <button id="tg-rand" class="btn-sm">🎲 Другая</button>
      </div>
      <div id="tg-stat" class="tg-muted tg-stat"></div>`;
  const showStat = n => showStatK(idOf(n));
  function showStatK(key) {
    const el = $('tg-stat'); if (!el) return;
    const st = TG_ST[key] || {}, t = st.n | 0;
    const marks = ['sun', 'flower', 'sprout'].filter(k => st[k]).map(k => `${EMO[k]} ${st[k]}`).join(' · ');
    el.textContent = (t ? `Прочитано: ${t} ${plural(t, 'раз', 'раза', 'раз')}` : 'Пока не пробовала') + (marks ? ' · ' + marks : '') + (st.bpm ? ` · рекорд темпа: ${st.bpm} уд/мин` : '');
  }
  function bindTools(S, n, reopen) {
    const id = idOf(n), chk = $('tg-fav');
    chk.checked = TG_FAV.has(id);
    chk.onchange = () => { if (chk.checked) TG_FAV.add(id); else TG_FAV.delete(id); store.save('tg_fav_v1', [...TG_FAV]); };
    $('tg-rand').onclick = () => {
      let p = poolFor(S).filter(x => x !== n);
      if (!p.length) p = groups().flat().filter(x => x !== n);
      if (p.length) reopen(p[rnd(p.length)]);
    };
    showStat(n);
  }

  /* ── УРОВЕНЬ 1: выбранную скороговорку читаем вслух, записываем себя, слушаем (и сравниваем с прошлой попыткой) ── */
  function renderL1(S) { renderPicker(S, 'Выбери скороговорку для тренировки', (n, g) => openFrag(S, n, g)); }
  function openFrag(S, n, g) {
    if (g !== undefined) S.grp = g;
    S.n = n; resetMedia(S);
    S.root.innerHTML = `${headHTML(n)}
      <div class="tg-text">${esc(lines(frag(n)))}</div>
      ${studioHTML()}`;
    $('tg-back').onclick = () => renderL1(S);
    bindTools(S, n, n2 => openFrag(S, n2));
    bindStudio(S, { key: idOf(n), target: frag(n), onDone: res => { addTry(n, 0, res && res.kind); showStat(n); finish(S); } });
  }

  /* ── УРОВЕНЬ 2: метроном на выбранной скороговорке ──
     темп и громкость регулируются, можно запускать снова; «Разгон» сам повышает темп; слова подсвечиваются в такт щелчкам */
  function renderL2(S) { renderPicker(S, 'Выбери скороговорку для метронома', (n, g) => openMetro(S, n, g)); }

  /* текст для метронома: каждое слово — в <span class="tg-w">, чтобы подсвечивать (тире и пустоты не считаются словами) */
  function wordsHTML(t) {
    return esc(lines(t)).split('\n').map(line => line.split(/(\s+)/).map(tok =>
      (!tok || /^\s+$/.test(tok) || /^[—–-]+$/.test(tok)) ? tok : `<span class="tg-w">${tok}</span>`).join('')).join('\n');
  }
  const hlClear = S => { if (S.wOn) { S.wOn.classList.remove('on'); S.wOn = null; } };
  const hlStep = (S, k) => {
    if (!S.hl || !S.wEls || !S.wEls.length) return;
    hlClear(S);
    S.wOn = S.wEls[k % S.wEls.length]; S.wOn.classList.add('on');
  };
  const metroBpmUI = S => {
    if (S.dead || !$('tg-bpm')) return;
    $('tg-bpm').value = S.bpm; $('tg-bpmv').textContent = S.bpm + ' уд/мин';
  };

  function openMetro(S, n, g) {
    if (g !== undefined) S.grp = g;
    S.n = n; S.running = false; S.accel = tgAccel; S.hl = tgHl;
    S.root.innerHTML = `${headHTML(n)}
      <div id="tg-txt" class="tg-text">${wordsHTML(frag(n))}</div>
      <div class="tg-dotwrap"><div id="tg-dot" class="tg-dot"></div></div>
      <div id="tg-time" class="tg-time">${fmt(METRO_SEC)}</div>
      <div class="tg-barwrap"><div id="tg-bar" class="tg-bar"></div></div>
      <div class="tg-ctl">
        <span class="tg-muted tg-lbl">темп</span>
        <button id="tg-bpm-minus" class="btn-sm tg-step-btn">−</button>
        <input id="tg-bpm" class="tg-range" type="range" min="${BPM_MIN}" max="${BPM_MAX}" step="5" value="${tgBpm}">
        <button id="tg-bpm-plus" class="btn-sm tg-step-btn">+</button>
        <span id="tg-bpmv" class="tg-muted tg-val">${tgBpm} уд/мин</span>
      </div>
      <div class="tg-ctl">
        <span class="tg-muted tg-lbl">громкость</span>
        <button id="tg-vol-minus" class="btn-sm tg-step-btn">−</button>
        <input id="tg-vol" class="tg-range" type="range" min="0" max="100" step="5" value="${tgVol}">
        <button id="tg-vol-plus" class="btn-sm tg-step-btn">+</button>
        <span id="tg-volv" class="tg-muted tg-val">${tgVol}%</span>
      </div>
      <div class="tg-chk"><label><input id="tg-accel" type="checkbox"${S.accel ? ' checked' : ''}> Разгон: +${ACCEL_STEP} уд/мин каждые ${ACCEL_SEC} с</label></div>
      <div class="tg-chk"><label><input id="tg-hl" type="checkbox"${S.hl ? ' checked' : ''}> Подсвечивать слова в такт</label></div>
      <div class="tg-center"><button id="tg-start" class="btn-sm btn-main">Старт</button></div>`;
    S.wEls = [...$('tg-txt').querySelectorAll('.tg-w')]; S.wOn = null;
    // S.bpm — текущий темп; S.bpm0 и S.aT0 — от какого темпа и с какого момента считается разгон
    S.bpm = S.bpm0 = tgBpm; S.aT0 = 0;
    // темп и громкость можно менять и до старта, и во время работы (следующий щелчок уже с новыми значениями);
    // значения запоминаются между запусками. Ручная смена темпа во время разгона начинает разгон заново от нового темпа.
    const setBpm = v => {
      S.bpm = tgBpm = Math.min(BPM_MAX, Math.max(BPM_MIN, Math.round(v / 5) * 5));
      S.bpm0 = S.bpm; S.aT0 = performance.now();
      metroBpmUI(S);
    };
    const setVol = v => {
      tgVol = Math.min(100, Math.max(0, Math.round(v / 5) * 5));
      $('tg-vol').value = tgVol; $('tg-volv').textContent = tgVol + '%';
    };
    $('tg-back').onclick = () => { stopMetro(S, false); renderL2(S); };
    bindTools(S, n, n2 => { stopMetro(S, false); openMetro(S, n2); });
    $('tg-bpm').oninput = () => setBpm(+$('tg-bpm').value);
    $('tg-bpm-minus').onclick = () => setBpm(S.bpm - 5);
    $('tg-bpm-plus').onclick = () => setBpm(S.bpm + 5);
    $('tg-vol').oninput = () => setVol(+$('tg-vol').value);
    $('tg-vol').onchange = () => { if (!S.running) click(true); };   // пробный щелчок, чтобы оценить громкость
    $('tg-vol-minus').onclick = () => { setVol(tgVol - 5); if (!S.running) click(true); };
    $('tg-vol-plus').onclick = () => { setVol(tgVol + 5); if (!S.running) click(true); };
    $('tg-accel').onchange = () => {
      S.accel = tgAccel = $('tg-accel').checked; savePref();
      S.bpm0 = S.bpm; S.aT0 = performance.now();                      // с этого момента разгон считается заново
    };
    $('tg-hl').onchange = () => { S.hl = tgHl = $('tg-hl').checked; savePref(); if (!S.hl) hlClear(S); };
    $('tg-start').onclick = () => {
      if (S.running) return stopMetro(S, true);            // «Стоп» — сброс
      startMetro(S);                                       // «Старт» и «Ещё раз»
    };
  }
  function click(accent) {
    if (tgVol <= 0) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      window.__tgAC = window.__tgAC || new AC();
      const ac = window.__tgAC, o = ac.createOscillator(), g = ac.createGain();
      if (ac.state === 'suspended' && ac.resume) ac.resume();
      o.frequency.value = accent ? 880 : 640; g.gain.value = 0.3 * tgVol / 100;
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + 0.04);
    } catch (e) {}
  }
  function resetMetroView(S) {
    if (S.dead) return;
    $('tg-time').textContent = fmt(METRO_SEC); $('tg-bar').style.width = '0'; $('tg-dot').classList.remove('on');
    const m = $('tg-done-msg'); if (m) m.remove();
  }
  function stopMetro(S, reset) {
    clearTimeout(S.metro); clearInterval(S.clock); S.running = false;
    hlClear(S);
    if (reset && !S.dead) {
      S.bpm = S.bpm0 = tgBpm; metroBpmUI(S);               // после разгона вернуть выбранный темп
      $('tg-start').textContent = 'Старт'; resetMetroView(S);
    }
  }
  function startMetro(S) {
    try { const AC = window.AudioContext || window.webkitAudioContext; window.__tgAC = window.__tgAC || new AC(); if (window.__tgAC.resume) window.__tgAC.resume(); } catch (e) {}
    stopMetro(S, false);                                       // на случай повторного запуска: старые таймеры снять
    resetMetroView(S);
    S.bpm = S.bpm0 = tgBpm; metroBpmUI(S);
    S.running = true;
    $('tg-start').textContent = 'Стоп';
    const t0 = performance.now() + 800;                        // 0,8 с на подготовку
    const tEnd = t0 + METRO_SEC * 1000;                        // конец по часам — не зависит от темпа
    S.aT0 = t0;
    let k = 0, next = t0;
    const tick = () => {
      if (!S.running || !alive(S)) return;
      if (performance.now() >= tEnd) {
        const fin = S.bpm, old = (TG_ST[idOf(S.n)] || {}).bpm | 0;
        stopMetro(S, false);
        $('tg-time').textContent = '0:00'; $('tg-bar').style.width = '100%'; $('tg-dot').classList.remove('on');
        $('tg-start').textContent = 'Ещё раз';                 // кнопка остаётся: метроном можно запустить снова
        addTry(S.n, fin); showStat(S.n);                       // счётчик и рекорд темпа
        S.bpm = S.bpm0 = tgBpm; metroBpmUI(S);
        if (!$('tg-done-msg')) $('tg-time').insertAdjacentHTML('afterend',
          `<div id="tg-done-msg" class="tg-donemsg">Готово ✔ Темп в конце: ${fin} уд/мин${old && fin > old ? ' · новый рекорд 🏆' : ''}</div>`);
        return finish(S);                                      // засчитывается один раз (повторы не копят очки)
      }
      click(k % 4 === 0);
      hlStep(S, k);                                            // подсветка слова на каждый щелчок
      $('tg-dot').classList.add('on'); setTimeout(() => { if (!S.dead && $('tg-dot')) $('tg-dot').classList.remove('on'); }, 90);
      k++;
      next += 60000 / S.bpm;                                   // интервал до следующего щелчка — по текущему темпу
      S.metro = setTimeout(tick, Math.max(0, next - performance.now()));
    };
    S.clock = setInterval(() => {
      if (!alive(S)) return;
      const now = performance.now(), el = Math.max(0, (now - t0) / 1000);
      $('tg-time').textContent = fmt(Math.max(0, METRO_SEC - el));
      $('tg-bar').style.width = Math.min(100, el / METRO_SEC * 100) + '%';   // единственный «живой» размер — остаётся в style
      if (S.running && S.accel && now >= S.aT0) {              // разгон: +ACCEL_STEP каждые ACCEL_SEC секунд
        const nb = Math.min(BPM_MAX, S.bpm0 + Math.floor((now - S.aT0) / 1000 / ACCEL_SEC) * ACCEL_STEP);
        if (nb !== S.bpm) { S.bpm = nb; metroBpmUI(S); }
      }
    }, 200);
    S.metro = setTimeout(tick, 800);
  }

  /* ── УРОВЕНЬ 3: снежный ком (механика как в Snowball.js, вместо слов — части скороговорки) ── */
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const snowAlive = S => alive(S) && !STATE.answered;
  const snowCps = n => {                       // номера частей, после которых идёт проверка; последняя — обязательно
    const every = Math.max(1, Math.round(n / SNOW_CHECKS)), cps = [];
    for (let k = every; k <= n; k += every) cps.push(k);
    if (cps[cps.length - 1] !== n) cps.push(n);
    return cps;
  };
  /* плашка части: kind = ok | no | idle | tap (+ cur — обведённая нужная часть) — цвета в CSS (.tg-chip) */
  const snChip = (txt, kind) => `<span class="tg-chip ${kind}">${txt}</span>`;

  function snowPick(S) {
    let i = rnd(TG_SNOW.length);
    if (TG_SNOW.length > 1 && i === S.lastSnow) i = (i + 1 + rnd(TG_SNOW.length - 1)) % TG_SNOW.length;   // не повторять подряд
    S.lastSnow = i;
    return i;
  }

  function renderL3(S) {
    const total = TG_SNOW.length;

    /* старт: инструкция */
    const intro = () => {
      const idx = snowPick(S);
      S.words = beatsOf(TG_SNOW[idx]); S.N = S.words.length; S.idx = idx;
      S.cps = snowCps(S.N); S.cpi = 0; S.shown = 0; S.held = 0; S.taps = [];
      const inChain = new Set(S.words);                       // «лишние» части берём из других скороговорок
      S.spare = mix([...new Set(TG_SNOW.flatMap((t, i) => i === idx ? [] : beatsOf(t)))].filter(w => !inChain.has(w)));
      S.root.innerHTML = `
        <div class="task-q">Снежный ком: скороговорка</div>
        <div class="task-vis tg-intro">
          Части скороговорки будут появляться <b>по одной</b> и исчезать. Запоминай их по порядку.<br>
          Проверки после частей: <b>${S.cps.join(', ')}</b>.<br>
          На проверке нажимай <b>все части с самого начала</b> в том же порядке.<br>
          <b>Одна ошибка — и цепочка заканчивается.</b><br>
          Скороговорка ${idx + 1} из ${total}, всего частей: <b>${S.N}</b>.
        </div>
        <div class="tg-actions">
          <button class="next-btn" id="tg-begin">Начать</button>
          <button id="tg-other" class="btn-sm">Другая скороговорка</button>
        </div>`;
      $('tg-begin').onclick = run;
      $('tg-other').onclick = intro;
    };

    /* показ частей до ближайшей проверки */
    const run = () => {
      const target = S.cps[S.cpi];
      const screen = (t, i) => `
        <div class="task-q">Запоминай</div>
        <div class="tg-sn-box">${esc(t)}</div>
        <div class="tg-cap top">часть ${i + 1} из ${S.N} · проверка после части №${target}</div>`;
      const step = () => {
        if (!snowAlive(S)) return;
        if (S.shown >= target) return ask(target);
        const i = S.shown, w = S.words[i];
        const ms = SNOW_MS_BASE + SNOW_MS_WORD * w.split(/\s+/).length;
        S.root.innerHTML = screen(w, i);
        S.snowT = setTimeout(() => {
          if (!snowAlive(S)) return;
          S.root.innerHTML = screen('', i);                   // пустая пауза
          S.shown++;
          S.snowT = setTimeout(step, SNOW_GAP);
        }, ms);
      };
      step();
    };

    /* проверка: нажимать части по порядку, первая ошибка заканчивает цепочку */
    const ask = k => {
      const nDis = Math.min(5, 2 + Math.ceil(k / 8));
      S.taps = [];
      const pool = mix([...S.words.slice(0, k), ...mix(S.spare).slice(0, nDis)]);
      S.root.innerHTML = `
        <div class="task-q">Повтори скороговорку: нажимай части в том порядке, как они появлялись</div>
        <div class="tg-cap">Частей: <b id="sb-cnt">0</b> из ${k} · одна ошибка заканчивает цепочку</div>
        <div id="sb-pool" class="tg-pool"></div>
        <div class="tg-cap sm">Уже нажато:</div>
        <div id="sb-strip" class="task-vis tg-strip"></div>`;
      const poolEl = $('sb-pool');
      pool.forEach(w => {
        const b = document.createElement('button');
        b.className = 'opt tg-opt'; b.textContent = w;
        b.onclick = () => tap(k, b, w);
        poolEl.appendChild(b);
      });
      refresh();
    };
    const refresh = () => {
      const strip = $('sb-strip'); if (!strip) return;
      strip.innerHTML = S.taps.length
        ? S.taps.map((w, i) => snChip(`${i + 1}. ${esc(w)}`, 'tap')).join('')
        : '<span class="tg-empty">пока пусто</span>';
      $('sb-cnt').textContent = S.taps.length;
    };
    const tap = (k, b, w) => {
      if (!snowAlive(S) || b.disabled) return;
      const pos = S.taps.length;
      S.taps.push(w);
      if (w !== S.words[pos]) return end(false, k, pos);      // первая ошибка — конец
      b.disabled = true;
      refresh();
      if (S.taps.length === k) passed(k);
    };

    /* проверка пройдена: либо конец, либо показ следующих частей */
    const passed = k => {
      S.held = k;
      if (k === S.N) return end(true, k, -1);
      S.cpi++;
      S.root.innerHTML = `
        <div class="task-q">✓ Верно! Цепочка из ${k} частей</div>
        <div class="task-vis">Продолжаем. Следующая проверка — после части №${S.cps[S.cpi]}.</div>`;
      S.snowT = setTimeout(() => { if (snowAlive(S)) run(); }, 1300);
    };

    /* итог: вся скороговорка показывается строфами */
    const end = (ok, k, bad) => {
      STATE.answered = true; STATE.scTot++; if (ok) STATE.scOk++;
      const held = ok ? S.N : Math.max(S.held, bad);
      if (ok) {
        S.root.innerHTML = `
          <div class="task-q">Вся скороговорка — ${S.N} частей без ошибок!</div>
          <div class="task-vis tg-full lg"><div class="tg-poem">${esc(lines(TG_SNOW[S.idx]))}</div></div>`;
      } else {
        const right = S.words.slice(0, k).map((w, i) => snChip(`${i + 1}. ${esc(w)}`, i === bad ? 'ok cur' : i < bad ? 'ok' : 'idle')).join('');
        S.root.innerHTML = `
          <div class="task-q">Удержано частей подряд: ${held} из ${S.N}</div>
          <div class="tg-cap">На месте №${bad + 1} ты нажала:</div>
          <div class="tg-wrap">${snChip(esc(S.taps[bad]), 'no')}</div>
          <div class="tg-cap">а нужно было:</div>
          <div class="tg-wrap">${snChip(esc(S.words[bad]), 'ok')}</div>
          <div class="tg-cap">Правильная цепочка (${k} частей), нужная часть обведена:</div>
          <div class="task-vis tg-wrap">${right}</div>
          <div class="tg-cap">Вся скороговорка целиком:</div>
          <div class="task-vis tg-full"><div class="tg-poem">${esc(lines(TG_SNOW[S.idx]))}</div></div>`;
      }
      if (STATE.curTask) STATE.curTask.explain = ok
        ? `Скороговорка из ${S.N} частей воспроизведена без ошибок.`
        : `Удержано частей подряд: ${held} из ${S.N}. Ошибка на месте №${bad + 1}.`;
      showFb(ok, ok ? '' : `часть №${bad + 1}: «${S.words[bad]}»`);
      updScore();
      $('nxt-btn').style.display = 'block';
    };

    intro();
  }

  /* ── УРОВЕНЬ 4: сеты по SET_SIZE скороговорок подряд из списка: прочитать сет вслух, записать себя, прослушать ──
     Поле номеров сетов; сет = 5 скороговорок подряд (список идёт по звукам, так что в сете близкие звуки).
     «🎲 Случайный сет» — 5 случайных скороговорок из всех (без статистики). Речь проверяется по всему сету сразу. */
  const SET_SIZE = 5;
  const hashStr = t => { let h = 5381; for (let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const allNums = () => { const r = []; for (let n = 1; n <= TG_LONG.length; n++) if (frag(n)) r.push(n); return r; };
  const makeSets = () => { const a = allNums(), r = []; for (let i = 0; i < a.length; i += SET_SIZE) r.push(a.slice(i, i + SET_SIZE)); return r; };
  const setKey = set => 'set_' + hashStr(set.map(idOf).join('|'));    // привязан к составу сета, а не к номеру

  function renderL4(S) {
    resetMedia(S);
    const sets = makeSets(), keys = sets.map(setKey);
    const done = keys.filter(k => triesOfK(k) > 0).length;
    S.root.innerHTML = `
      <div class="task-q tg-title">Выбери сет из ${SET_SIZE} скороговорок</div>
      <div class="tg-row">
        <button id="tg-rnd" class="btn-sm">🎲 Случайный сет</button>
        <span class="tg-muted">Прочитано сетов: ${done} из ${sets.length}</span>
      </div>
      <div class="tg-muted tg-hint">Сет — ${SET_SIZE} скороговорок подряд из списка. Нажми на номер сета. 🌱🌸🌞 или ✓ — уже читала.</div>
      <div class="tg-field">${sets.map((st, i) => `<button class="btn-sm tg-cell${triesOfK(keys[i]) ? ' done' : ''}" data-i="${i}" title="№${st[0]}–${st[st.length - 1]}">${i + 1}${markOfK(keys[i])}</button>`).join('')}</div>`;
    S.root.querySelectorAll('.tg-cell').forEach(b => { b.onclick = () => openSet(S, sets[+b.dataset.i], +b.dataset.i); });
    $('tg-rnd').onclick = () => { const a = allNums(); if (a.length) openSet(S, mix(a).slice(0, SET_SIZE).sort((x, y) => x - y), -1); };
  }
  function openSet(S, set, idx) {
    resetMedia(S);
    const sets = makeSets(), key = idx >= 0 ? setKey(set) : null;
    const next = idx >= 0 && idx + 1 < sets.length;
    S.root.innerHTML = `
      <div class="tg-head">
        <span class="tg-muted">${idx >= 0 ? `Сет ${idx + 1} из ${sets.length}` : 'Случайный сет'} · №${set.join(', ')}</span>
        <button id="tg-back" class="btn-sm">← К сетам</button>
      </div>
      <div class="tg-tools">
        ${next ? '<button id="tg-nextset" class="btn-sm">Следующий сет →</button>' : '<span></span>'}
        <button id="tg-rndset" class="btn-sm">🎲 Случайный сет</button>
      </div>
      ${key ? '<div id="tg-stat" class="tg-muted tg-stat"></div>' : ''}
      <div id="tg-scroll" class="tg-scroll">
        ${set.map(n => `<div class="tg-frag"><span class="tg-fnum">${n}</span>${esc(lines(frag(n)))}</div>`).join('')}
      </div>
      ${studioHTML()}`;
    $('tg-back').onclick = () => renderL4(S);
    if (next) $('tg-nextset').onclick = () => openSet(S, sets[idx + 1], idx + 1);
    $('tg-rndset').onclick = () => { const a = allNums(); if (a.length) openSet(S, mix(a).slice(0, SET_SIZE).sort((x, y) => x - y), -1); };
    if (key) showStatK(key);
    bindStudio(S, {
      key, target: set.map(n => frag(n)).join('\n'), fast: SPEECH_FAST_SET,
      onDone: res => { if (key) { addTryK(key, 0, res && res.kind); showStatK(key); } finish(S); }
    });
  }

  /* ── вход ── */
  window.renderTongue = function () {
    const lvl = Math.min(Math.max(getLvl().id, 1), 4);
    const S = STATE.scratch = { level: lvl };
    $('task-area').innerHTML = '<div id="tg-root" class="tg-root"></div>';
    S.root = $('tg-root');
    watch(S);
    try {
      ({ 1: renderL1, 2: renderL2, 3: renderL3, 4: renderL4 })[lvl](S);
    } catch (e) {
      console.error('Скороговорки:', e);
      S.root.innerHTML = `<div class="task-q tg-err">Не удалось открыть карточку</div>
        <div class="task-vis tg-errmsg">${esc((e && e.message) || e)}</div>`;
    }
  };

  CATS.tongue = {
    name: 'Скороговорки', desc: 'Карточки, метроном, снежный ком, длинный текст',
    icon: '🗣️', bg: '#e1f5ee', fg: '#085041',      // bg/fg перекрываются style.css (.card-icon !important) — оставлены для совместимости с реестром
    gen() { return { type: 'tongue' }; }
  };
})();

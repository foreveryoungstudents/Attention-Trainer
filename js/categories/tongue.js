/* ═══════════════════════════════════════
   СКОРОВОРКИ  (раздел «Речь и словесное внимание»)
   РАЗДЕЛЫ ПО ДЛИНЕ: 100 скороговорок поровну делятся на 4 раздела по 25 (по числу букв: короткие → длинные). Каждый уровень берёт
          скороговорки ТОЛЬКО из своего раздела (ур. 1 — раздел 1, … ур. 4 — раздел 4). Поле выбора — 5×5 клеток; клетка открывает
          одну случайную скороговорку раздела. Личная подборка «★ Мои» (из любых разделов) включается кнопкой. На карточке: «★ В избранное»,
          «🎲 Другая» (случайная из того же раздела), счётчик прочтений.
   1 ур.: поле 5×5 из скороговорок раздела 1 → выбранную прочитать вслух, записать себя, прослушать запись; рядом — прошлая попытка для сравнения
   2 ур.: поле 5×5 из скороговорок раздела 2 → метроном на 60 секунд с выбранной; темп регулируется, можно запускать снова;
          «Разгон» (+10 уд/мин каждые 15 с); запоминается рекорд темпа
   3 ур.: «Снежный ком» на сетах разделов 3 и 4 (по 5 скороговорок, не больше 4 строк на сессию; SNOW_GROUPS, SNOW_MAX_LINES): Снежный ком → Старт → «Запоминай по строчкам» (показана
          1-я строчка) → «Метель слов»: из слов нужно собрать эту строчку по порядку → показаны строчки 1–2 → метель → строчки 1–3 … до конца
          скороговорки; SNOW_LIVES ошибок (3) — третья заканчивает попытку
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
     TG_SNOW   — СЕЙЧАС НЕ ИСПОЛЬЗУЕТСЯ: «снежный ком» берёт сеты разделов SNOW_GROUPS (snowTexts); список оставлен, чтобы тексты не пропали.
                 */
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

  const SNOW_LIVES = 3;     // сколько ошибок допускается в «снежном коме»: последняя заканчивает попытку
  const SNOW_GROUPS = [2, 3];   // из каких разделов берутся сеты «снежного кома»: индексы 0…3 (2 = раздел 3, 3 = раздел 4)
  const SNOW_MAX_LINES = 4;     // строк на одну сессию снежного кома; потом — следующее задание. Скороговорка длиннее — берутся её первые строки
  const METRO_SEC = 60;     // длительность метронома (уровень 2)
  const ACCEL_SEC = 15, ACCEL_STEP = 10;   // «Разгон» метронома: каждые ACCEL_SEC секунд темп растёт на ACCEL_STEP уд/мин
  const BPM_MIN = 40, BPM_MAX = 200, BPM_DEF = 100;   // диапазон темпа, ударов в минуту
  const CLICK_GAIN = 0.18;                            // громкость щелчка метронома
  let tgBpm = BPM_DEF;                                // текущий темп — помнится между запусками метронома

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
       tg_pref_v1  — настройки: разгон, последняя открытая группа
     id скороговорки считается от её текста, поэтому при удалении/добавлении других скороговорок статистика и избранное не «съезжают».
     (Если поправить сам текст скороговорки — у неё начнётся новая статистика.) */
  const store = {
    load(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const TG_FAV = new Set([].concat(store.load('tg_fav_v1', [])));
  const TG_ST = Object.assign({}, store.load('tg_stats_v1', {}));
  const TG_PREF = Object.assign({}, store.load('tg_pref_v1', {}));
  let tgAccel = !!TG_PREF.accel, tgFavList = !!TG_PREF.favList;
  const savePref = () => store.save('tg_pref_v1', { accel: tgAccel, favList: tgFavList });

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
    clearInterval(S.watch); clearTimeout(S.metro); clearInterval(S.clock); clearTimeout(S.snowT); if (S.sphStop) S.sphStop();
    if (snowFull) { snowFull = false; try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {} }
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
    const nx = $('tg-next');                                // свой ряд навигации: включить «Далее →»
    if (nx) { nx.disabled = false; nx.textContent = ($('nxt-btn').textContent || '').trim() || 'Далее →'; }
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
  /* блок записи. Порядок на карточке сверху вниз: 1) скороговорка, 2) кнопки записи и прослушивания,
     3) обратная связь (сообщение, результат проверки, счётчик), 4) ряд навигации (navHTML) */
  function studioHTML() {
    return `<div id="tg-studio">
      <div class="tg-row tg-ctrl">
        <button id="tg-rec" class="btn-sm">● Запись</button>
        <button id="tg-recstop" class="btn-sm" disabled>■ Стоп</button>
        <button id="tg-play" class="btn-sm" disabled>▶ Послушать</button>
        <button id="tg-playprev" class="btn-sm" hidden>▶ Прошлая попытка</button>
        <span id="tg-rt" class="tg-muted"></span>
      </div>
      <audio id="tg-aud"></audio><audio id="tg-prevaud"></audio>
      <div class="tg-fbk">
        <div id="tg-recmsg" class="tg-recmsg"></div>
        <div id="tg-res" class="tg-res" hidden></div>
        <div id="tg-stat" class="tg-muted tg-stat"></div>
      </div>
    </div>`;
  }
  /* ряд навигации (низ карточки): по центру — «← К выбору», «★ В мой сет», «🎲 Другая»; справа — «Готово» и «Далее →».
     «Далее →» включается, когда задание засчитано (см. finish) и повторяет кнопку движка #nxt-btn (её в этом разделе скрывает CSS). */
  const navHTML = o => `
      <div class="tg-nav">
        <div class="tg-nav-mid">
          <button id="tg-back" class="btn-sm">${o.back || '← К выбору'}</button>
          ${o.fav ? '<label class="tg-fav">★ В мой сет <input id="tg-fav" type="checkbox"></label>' : ''}
          ${o.extra || ''}
          <button id="tg-rand" class="btn-sm">${o.rand || '🎲 Другая'}</button>
        </div>
        <div class="tg-nav-end">
          ${o.done ? '<button id="tg-done" class="btn-sm btn-main">Готово</button>' : ''}
          <button id="tg-next" class="btn-sm btn-main" disabled>Далее →</button>
        </div>
      </div>`;
  function bindNav() {
    const b = $('tg-next');
    if (b) b.onclick = () => { const nb = $('nxt-btn'); if (nb) nb.click(); };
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
    S.recorded = false; S.played = false; S.micBad = false; S.lastRes = null; S.sr = null; S.checking = false; S.counted = false;
    if (S.recUrl) { try { URL.revokeObjectURL(S.recUrl); } catch (e) {} S.recUrl = null; }
    if (S.prevUrl) { try { URL.revokeObjectURL(S.prevUrl); } catch (e) {} S.prevUrl = null; }
    S.curRec = null; S.prevRec = null;
    const tok = S.studioTok = (S.studioTok || 0) + 1;
    const useSr = !!(o.target && SR_CTOR());

    const upd = () => {
      $('tg-play').disabled = !S.curRec;                 // «Послушать» — когда есть запись; «Готово» активна ВСЕГДА
    };
    const rmsg = (t, ok) => { const m = $('tg-recmsg'); m.textContent = t || ''; m.classList.toggle('ok', !!ok); };
    const hideRes = () => { const b = $('tg-res'); if (b) { b.hidden = true; b.innerHTML = ''; } };

    /* прослушивание: «▶ Послушать» — своя запись, «▶ Прошлая попытка» — для сравнения; одновременно играет одна */
    const aCur = $('tg-aud'), aPrev = $('tg-prevaud'), bPlay = $('tg-play'), bPrev = $('tg-playprev');
    const L_PLAY = '▶ Послушать', L_PREV = '▶ Прошлая попытка', L_PAUSE = '⏸ Пауза';
    const stopAll = () => {
      for (const a of [aCur, aPrev]) { try { a.pause(); } catch (e) {} }
      bPlay.textContent = L_PLAY; bPrev.textContent = L_PREV;
    };
    const toggle = (a, b, idle) => {
      if (!a.paused && !a.ended) { try { a.pause(); } catch (e) {} b.textContent = idle; return; }
      stopAll(); b.textContent = L_PAUSE;
      try { const p = a.play(); if (p && p.catch) p.catch(() => { b.textContent = idle; }); } catch (e) { b.textContent = idle; }
    };
    bPlay.onclick = () => toggle(aCur, bPlay, L_PLAY);
    bPrev.onclick = () => toggle(aPrev, bPrev, L_PREV);
    aCur.onended = () => { S.played = true; bPlay.textContent = L_PLAY; };
    aPrev.onended = () => { bPrev.textContent = L_PREV; };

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
      S.checking = false; upd();
      rmsg('Записано. Послушай себя («▶ Послушать») и нажми «Готово».');
      const heard = (sr.base + ' ' + sr.text).trim();
      if (!heard) return manualBox(sr.fatal ? (SR_WHY[sr.err] || 'Распознавание не сработало.') : 'Не расслышала ни одного слова.');
      const j = judge(o.target, heard, sr.t2 - sr.t1, S.recSec || 0, o.fast);
      S.lastRes = { kind: j.kind, acc: j.acc, rate: j.rate };
      showRes(j.kind, j);
    };
    const finishSr = () => {
      const sr = S.sr; if (!sr) return;
      S.checking = true;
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
      aPrev.src = S.prevUrl;
      bPrev.title = 'Прошлая попытка · ' + fmtDate(S.prevRec.ts);
      bPrev.hidden = false;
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
          aCur.src = S.recUrl;
          if (S.curRec) { S.prevRec = S.curRec; showPrev(); }      // прошлая запись из этой же карточки становится «прошлой попыткой»
          S.curRec = { blob, ts: Date.now() };
          if (o.key) recStore.set(o.key, S.curRec);
          S.recorded = true; S.played = false; S.counted = false;
          if (useSr) { rmsg('Записано. Проверяю речь…'); finishSr(); }
          else { rmsg('Записано. Послушай себя («▶ Послушать») и нажми «Готово».'); if (o.target) manualBox('Распознавание речи в этом браузере недоступно.'); }
          upd();
        };
        rec.start();
        S.recT0 = Date.now();
        S.lastRes = null; S.counted = false; hideRes(); stopAll();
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
    $('tg-done').onclick = () => {
      if (S.rec || S.checking) {                         // нажала, пока идёт запись или проверка речи: остановить и идти дальше
        recAbort(S); S.checking = false;
        recBtn.disabled = false; recStopBtn.disabled = true; $('tg-rt').textContent = '';
      }
      if (S.counted) { rmsg('✓ Уже засчитано. Нажми «Далее →» — или запиши ещё раз.', true); return; }   // повторное нажатие не копит счётчик
      o.onDone(S.lastRes);
      S.lastRes = null; S.counted = true;
      rmsg(S.micBad ? '✓ Засчитано! Нажми «Далее →».' : '✓ Засчитано! Нажми «Далее →» — или запиши ещё раз и сравни с прошлой попыткой.', true);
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
      body = `<div class="tg-muted tg-empty">${g === 4 ? 'Пока пусто. Открой любую скороговорку и поставь галочку «★ В мой сет».' : 'В этом разделе пока нет скороговорок.'}</div>`;
    } else if (asList) {
      body = `<div id="tg-grid" class="tg-grid">${favs.map(n => `<button class="btn-sm tg-card" data-n="${n}"><span class="tg-num">№${n}</span>${esc(lines(frag(n)))}</button>`).join('')}</div>`;
    } else {
      body = `<div class="tg-muted tg-hint">${g === 4 ? 'Твой сет: скороговорки, отмеченные ★.' : 'Нажми на клетку — откроется случайная скороговорка.'} 🌱🌸🌞 или ✓ — уже читала.</div>
        <div class="tg-field">${deal.map((n, i) => cellHTML(`data-n="${n}"`, i + 1, markOf(n).trim(), triesOf(n) ? ' done' : '')).join('')}</div>`;
    }
    S.root.innerHTML = `
      <div class="task-q tg-title">${title}</div>
      <div class="tg-row">
        <button id="tg-rnd" class="btn-sm">🎲 Случайная</button>
        <button id="tg-favmode" class="btn-sm tg-toggle${g === 4 ? ' on' : ''}">★ Мой сет · ${favs.length}</button>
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
    S.root.innerHTML = `<div class="tg-no tg-muted">№${n}</div>
      <div class="tg-text">${esc(lines(frag(n)))}</div>
      ${studioHTML()}
      ${navHTML({ fav: true, done: true })}`;
    $('tg-back').onclick = () => renderL1(S);
    bindNav();
    bindTools(S, n, n2 => openFrag(S, n2));
    bindStudio(S, { key: idOf(n), target: frag(n), onDone: res => { addTry(n, 0, res && res.kind); showStat(n); finish(S); } });
  }

  /* ── УРОВЕНЬ 2: метроном на выбранной скороговорке ──
     темп регулируется, можно запускать снова; «Разгон» сам повышает темп */
  function renderL2(S) { renderPicker(S, 'Выбери скороговорку для метронома', (n, g) => openMetro(S, n, g)); }

  const metroBpmUI = S => {
    if (S.dead || !$('tg-bpm')) return;
    $('tg-bpm').value = S.bpm; $('tg-bpmv').textContent = S.bpm + ' уд/мин';
  };

  function openMetro(S, n, g) {
    if (g !== undefined) S.grp = g;
    S.n = n; S.running = false; S.accel = tgAccel;
    S.root.innerHTML = `<div class="tg-no tg-muted">№${n}</div>
      <div id="tg-txt" class="tg-text">${esc(lines(frag(n)))}</div>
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
      <div class="tg-chk"><label><input id="tg-accel" type="checkbox"${S.accel ? ' checked' : ''}> Разгон: +${ACCEL_STEP} уд/мин каждые ${ACCEL_SEC} с</label></div>
      <div class="tg-center"><button id="tg-start" class="btn-sm btn-main">Старт</button></div>
      <div id="tg-stat" class="tg-muted tg-stat"></div>
      ${navHTML({ fav: true })}`;
    bindNav();
    // S.bpm — текущий темп; S.bpm0 и S.aT0 — от какого темпа и с какого момента считается разгон
    S.bpm = S.bpm0 = tgBpm; S.aT0 = 0;
    // темп можно менять и до старта, и во время работы (следующий щелчок уже с новым значением);
    // значение запоминается между запусками. Ручная смена темпа во время разгона начинает разгон заново от нового темпа.
    const setBpm = v => {
      S.bpm = tgBpm = Math.min(BPM_MAX, Math.max(BPM_MIN, Math.round(v / 5) * 5));
      S.bpm0 = S.bpm; S.aT0 = performance.now();
      metroBpmUI(S);
    };
    $('tg-back').onclick = () => { stopMetro(S, false); renderL2(S); };
    bindTools(S, n, n2 => { stopMetro(S, false); openMetro(S, n2); });
    $('tg-bpm').oninput = () => setBpm(+$('tg-bpm').value);
    $('tg-bpm-minus').onclick = () => setBpm(S.bpm - 5);
    $('tg-bpm-plus').onclick = () => setBpm(S.bpm + 5);
    $('tg-accel').onchange = () => {
      S.accel = tgAccel = $('tg-accel').checked; savePref();
      S.bpm0 = S.bpm; S.aT0 = performance.now();                      // с этого момента разгон считается заново
    };
    $('tg-start').onclick = () => {
      if (S.running) return stopMetro(S, true);            // «Стоп» — сброс
      startMetro(S);                                       // «Старт» и «Ещё раз»
    };
  }
  function click(accent) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      window.__tgAC = window.__tgAC || new AC();
      const ac = window.__tgAC, o = ac.createOscillator(), g = ac.createGain();
      if (ac.state === 'suspended' && ac.resume) ac.resume();
      o.frequency.value = accent ? 880 : 640; g.gain.value = CLICK_GAIN;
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

  /* ── УРОВЕНЬ 3: снежный ком ──
     Снежный ком → Старт → «Запоминай по строчкам» (1-я строчка) → «Метель слов»: собрать строчку из слов по порядку →
     строчки 1–2 → метель → строчки 1–3 … до конца скороговорки. Третья ошибка (SNOW_LIVES) — конец. */
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const snowAlive = S => alive(S) && !STATE.answered;
  /* плашка слова: kind = ok | no | idle | tap (+ cur — обведённое нужное слово) — цвета в CSS (.tg-chip) */
  const snChip = (txt, kind) => `<span class="tg-chip ${kind}">${txt}</span>`;
  const snWords = row => row.split(/\s+/).filter(w => w && !/^[—–-]+$/.test(w));

  /* «снежный ком» берёт сеты (по SET_SIZE скороговорок подряд) разделов SNOW_GROUPS; в ком идёт столько скороговорок сета,
     сколько помещается в SNOW_MAX_LINES строк (скороговорка не режется; если одна длиннее лимита — берутся её первые строки) */
  const snowTexts = () => {
    const out = [];
    SNOW_GROUPS.forEach(g => {
      const a = groups()[g] || [];
      for (let i = 0; i < a.length; i += SET_SIZE) {
        const parts = []; let cnt = 0;
        a.slice(i, i + SET_SIZE).forEach(n => {
          const ls = lines(frag(n)).split('\n').filter(l => l.trim());
          if (cnt + ls.length <= SNOW_MAX_LINES) { parts.push(lines(frag(n))); cnt += ls.length; }
          else if (!parts.length) { parts.push(ls.slice(0, SNOW_MAX_LINES).join('\n')); cnt = SNOW_MAX_LINES; }
        });
        if (parts.length) out.push(parts.join('\n\n'));
      }
    });
    return out;
  };
  function snowPick(S, len) {
    let i = rnd(len);
    if (len > 1 && i === S.lastSnow) i = (i + 1 + rnd(len - 1)) % len;   // не повторять подряд
    S.lastSnow = i;
    return i;
  }

  /* вид слов в метели: ball — снежный ком (шар), wall — льдинки (стена); вид и настройки управления запоминаются */
  const SNOW_VIEWS = [['ball', 'Снежный ком'], ['wall', 'Льдинки']];
  let snowView = (() => { try { return localStorage.getItem('tg_snow_view'); } catch (e) { return null; } })();
  if (!SNOW_VIEWS.some(v => v[0] === snowView)) snowView = 'ball';

  /* управление: всё, что уменьшает физическую усталость */
  const SNOW_CFG0 = { sens: 1, auto: 1, inertia: 0.6, size: 1, dim: 0.3, flakes: 1, hoverPause: true, hoverRot: false };
  const CFG_SPEC = [   // ключ, название, min, max, шаг
    ['sens', 'Чувствительность вращения', 0.5, 3, 0.1],
    ['auto', 'Автовращение (0 — шар стоит)', 0, 3, 0.1],
    ['inertia', 'Инерция: дольше катится после взмаха', 0, 1, 0.05],
    ['size', 'Размер слов', 0.8, 1.8, 0.05],
    ['dim', 'Затемнение дальних слов', 0, 1, 0.05],
    ['flakes', 'Снегопад (0 — без снега)', 0, 1, 0.1]];
  const CFG_FLAGS = [
    ['hoverPause', 'Шар замирает, пока курсор над словом'],
    ['hoverRot', 'Вращать наведением: курсор к краю — шар едет, кнопку держать не нужно']];
  const snowCfg = Object.assign({}, SNOW_CFG0, (() => { try { return JSON.parse(localStorage.getItem('tg_snow_cfg') || '{}'); } catch (e) { return {}; } })());

  /* рабочая область на весь экран (состояние живёт между раундами) */
  let snowFull = false, snowFullSync = null;
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && snowFull) { snowFull = false; if (snowFullSync) snowFullSync(); }
  });

  /* льдинки: кирпичная кладка из слов — ряды со сдвигом, кирпичи падают и выстраиваются стеной снизу вверх */
  function buildWall(S, host, btns) {
    if (S.sphStop) S.sphStop();
    S.moved = 0;
    let first = true, on = true, raf = 0, widths = [];
    const measure = () => {
      host.style.setProperty('--tg-ws', snowCfg.size);
      host.innerHTML = '';
      const meas = document.createElement('div'); meas.className = 'tg-wmeasure'; host.appendChild(meas);
      btns.forEach(b => { b.style.flexGrow = ''; meas.appendChild(b); });
      widths = btns.map(b => b.offsetWidth);
    };
    const layout = () => {
      const gap = 6, indent = 22, W = host.clientWidth - 20 - indent;
      let rows = [], cur = [], w = 0;
      btns.forEach((b, i) => {
        if (cur.length && w + gap + widths[i] > W) { rows.push(cur); cur = []; w = 0; }
        cur.push(i); w += (cur.length > 1 ? gap : 0) + widths[i];
      });
      if (cur.length) rows.push(cur);
      rows.reverse();                                            // неполный ряд — наверху, как недостроенная стена
      host.innerHTML = '';
      rows.forEach((row, ri) => {
        const d = document.createElement('div'); d.className = 'tg-wrow';
        d.style[ri % 2 ? 'marginLeft' : 'marginRight'] = indent + 'px';
        if (ri === 0) d.style.marginTop = 'auto';
        const stretch = row.reduce((a, i) => a + widths[i] + gap, 0) > W * 0.6;   // короткий верхний ряд не растягиваем
        row.forEach((i, j) => {
          const b = btns[i];
          b.style.flexGrow = stretch ? '1' : '0';
          if (first) { b.classList.add('in'); b.style.animationDelay = ((rows.length - 1 - ri) * 90 + j * 25) + 'ms'; }
          d.appendChild(b);
        });
        host.appendChild(d);
      });
      if (first) { first = false; setTimeout(() => btns.forEach(b => { b.classList.remove('in'); b.style.animationDelay = ''; }), rows.length * 90 + 1000); }
    };
    measure(); layout();
    S.relayout = re => { if (!on || !host.isConnected) return; if (re) measure(); layout(); };
    const onResize = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => S.relayout && S.relayout()); };
    addEventListener('resize', onResize);
    S.sphStop = () => { on = false; cancelAnimationFrame(raf); removeEventListener('resize', onResize); S.sphStop = null; S.relayout = null; };
  }

  /* снежный ком: шар из слов. Тянешь — крутится за курсором; отпустил — катится по инерции.
     Снег падает позади слов и завихряется от движения мыши */
  function startSphere(S, stage, btns) {
    if (S.sphStop) S.sphStop();
    const cfg = snowCfg, N = btns.length, f = 3, sc = Math.max(0.8, 1 - N / 400);
    const pos = [], ws = [];
    let vx = 0, vy = 0, ax = 0, ay = 0, drag = false, touched = false, hov = false, lx = 0, ly = 0, raf = 0, on = true, T = 0;
    let mx = 0, my = 0, act = false, mvx = 0, mvy = 0, pvx = 0, pvy = 0;
    S.moved = 0;
    btns.forEach((b, i) => {
      const phi = Math.acos(1 - 2 * (i + .5) / N), th = Math.PI * (1 + Math.sqrt(5)) * i;
      pos.push([Math.sin(phi) * Math.cos(th), Math.cos(phi), Math.sin(phi) * Math.sin(th)]);
      const w = document.createElement('div'); w.className = 'tg-sw'; w.appendChild(b); stage.appendChild(w); ws.push(w);
    });
    /* снежинки */
    const cv = document.createElement('canvas'); cv.className = 'tg-snowfall'; stage.insertBefore(cv, stage.firstChild);
    const cx = cv.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fcol = getComputedStyle(stage).getPropertyValue('--tg-muted').trim() || '#888';
    const flakes = Array.from({ length: 140 }, () => ({ x: Math.random(), y: Math.random(), vx: 0, vy: 0, r: 1 + Math.random() * 2.6 }));
    const snowfall = (W, H, R) => {
      const d = devicePixelRatio || 1, sig = Math.min(W, H) * 0.45, inv = 1 / (2 * sig * sig);
      if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
      cx.setTransform(d, 0, 0, d, 0, 0); cx.clearRect(0, 0, W, H);
      if (still) return;
      cx.fillStyle = fcol;
      const spd = Math.hypot(pvx, pvy), n = Math.round(flakes.length * cfg.flakes);
      for (let i = 0; i < n; i++) {
        const q = flakes[i];
        if (q.px === undefined) { q.px = q.x * W; q.py = q.y * H; }
        const fall = 0.35 + q.r * 0.25;
        const wx = Math.sin(T * 0.011 + q.py * 0.011) * 0.35 + vx * R * 0.5, wy = fall + Math.cos(T * 0.013 + q.px * 0.009) * 0.18;
        q.vx += (wx - q.vx) * 0.05; q.vy += (wy - q.vy) * 0.05;
        if (act && spd > 0.15) {
          const dx = q.px - mx, dy = q.py - my, g = Math.exp(-(dx * dx + dy * dy) * inv);
          if (g > 0.02) { const dist = Math.hypot(dx, dy) || 1; q.vx += pvx * g * 0.4 - dy / dist * spd * g * 0.35; q.vy += pvy * g * 0.4 + dx / dist * spd * g * 0.35; }
        }
        q.vx = Math.max(-9, Math.min(9, q.vx)); q.vy = Math.max(-9, Math.min(9, q.vy));
        q.px += q.vx; q.py += q.vy;
        if (q.py > H + 6) { q.py = -6; q.px = Math.random() * W; q.vy = fall; }
        else if (q.py < -40) q.py = H + 4;
        if (q.px < -10) q.px += W + 20; else if (q.px > W + 10) q.px -= W + 20;
        cx.globalAlpha = 0.25 + q.r / 6;
        cx.beginPath(); cx.arc(q.px, q.py, q.r, 0, 6.2832); cx.fill();
      }
    };
    /* управление */
    const K = () => 3.4 * cfg.sens / (Math.min(stage.clientWidth, stage.clientHeight) * 0.38);
    const down = e => { drag = touched = true; S.moved = 0; lx = e.clientX; ly = e.clientY; ax = ay = 0; stage.classList.add('drag'); };
    const move = e => {
      const r = stage.getBoundingClientRect(), X = e.clientX - r.left, Y = e.clientY - r.top;
      const inside = X >= 0 && Y >= 0 && X <= r.width && Y <= r.height;
      if (inside && act) { mvx += X - mx; mvy += Y - my; }
      act = inside; mx = X; my = Y;
      hov = inside && !!(e.target && e.target.closest && e.target.closest('.tg-opt'));
      if (!drag) return;
      const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY;
      S.moved += Math.abs(dx) + Math.abs(dy); const k = K(); ax += dx * k; ay -= dy * k;
    };
    const up = () => { drag = false; stage.classList.remove('drag'); };
    const leave = () => { act = false; hov = false; };
    const wheel = e => { e.preventDefault(); touched = true; const k = K() * 0.6; vx += e.deltaX * k; vy -= e.deltaY * k; };
    stage.addEventListener('pointerdown', down); stage.addEventListener('pointerleave', leave); stage.addEventListener('wheel', wheel, { passive: false });
    addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    const stop = () => {
      on = false; cancelAnimationFrame(raf); S.sphStop = null;
      removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
    };
    S.sphStop = stop;
    const frame = () => {
      if (!on) return;
      if (!alive(S) || !stage.isConnected) return stop();
      T++;
      const W = stage.clientWidth, H = stage.clientHeight, R = Math.min(W, H) * 0.38;
      const pause = cfg.hoverPause && hov && !drag;                    // над словом шар замирает — его легко нажать
      let rx, ry;
      if (drag) { vx = vx * 0.4 + ax * 0.6; vy = vy * 0.4 + ay * 0.6; rx = ax; ry = ay; ax = ay = 0; }
      else {
        if (!touched) vx = pause ? 0 : 0.003 * cfg.auto;
        else {
          const fr = pause ? 0.8 : 0.92 + 0.075 * cfg.inertia, tgt = pause ? 0 : 0.0012 * cfg.auto;
          vx = tgt + (vx - tgt) * fr; vy *= fr; if (Math.abs(vy) < 1e-4) vy = 0;
        }
        if (cfg.hoverRot && act) {                                      // курсор у края — слова с этой стороны едут к центру
          const ox = (mx - W / 2) / R, oy = (my - H / 2) / R, dz = 0.55;
          const ex = Math.sign(ox) * Math.max(0, Math.abs(ox) - dz), ey = Math.sign(oy) * Math.max(0, Math.abs(oy) - dz);
          if (ex || ey) { touched = true; vx += (-ex * 0.014 * cfg.sens - vx) * 0.12; vy += (ey * 0.014 * cfg.sens - vy) * 0.12; }
        }
        rx = vx; ry = vy;
      }
      const ca = Math.cos(rx), sa = Math.sin(rx), cb = Math.cos(ry), sb = Math.sin(ry);
      pvx = pvx * 0.5 + mvx * 0.5; pvy = pvy * 0.5 + mvy * 0.5; mvx = mvy = 0;
      for (let i = 0; i < N; i++) {
        const p = pos[i], x = p[0] * ca + p[2] * sa, z = -p[0] * sa + p[2] * ca, y = p[1];
        p[0] = x; p[1] = y * cb - z * sb; p[2] = y * sb + z * cb;
        const s = f / (f - p[2]), d = (p[2] + 1) / 2, e = ws[i];
        e.style.transform = `translate(${W / 2 + p[0] * R * s}px,${H / 2 + p[1] * R * s}px) translate(-50%,-50%) scale(${((1 + (s - 1) * 0.5) * sc * cfg.size).toFixed(3)})`;
        e.style.opacity = ((1 - cfg.dim) + cfg.dim * d).toFixed(2);
        e.style.zIndex = Math.round(d * 100);
      }
      snowfall(W, H, R);
      raf = requestAnimationFrame(frame);
    };
    frame();
  }

  function renderL3(S) {
    const SN = snowTexts(), total = SN.length;

    /* старт: только название и кнопка */
    const intro = () => {
      S.root.innerHTML = `
        <div class="task-q tg-title">Снежный ком</div>
        <div class="tg-actions"><button class="next-btn" id="tg-begin">Старт</button></div>`;
      $('tg-begin').onclick = begin;
    };

    const begin = () => {
      const idx = snowPick(S, total);
      S.idx = idx;
      S.rows = lines(SN[idx]).split('\n').map(l => l.trim());            // '' — граница строфы
      S.ends = []; S.rows.forEach((r, i) => { if (r) S.ends.push(i); });   // номера строк, в которых есть слова
      S.L = S.ends.length; S.r = 1; S.held = 0; S.errs = 0; S.bad = null;
      show();
    };

    /* строчки 1…r для запоминания */
    const textTo = r => S.rows.slice(0, S.ends[r - 1] + 1).join('\n');
    const show = () => {
      const r = S.r;
      S.root.innerHTML = `
        <div class="task-q">Запоминай по строчкам</div>
        <div class="tg-cap top">${r === 1 ? 'Строчка 1' : `Строчки 1–${r}`} из ${S.L}</div>
        <div class="task-vis tg-full lg"><div class="tg-poem">${esc(textTo(r))}</div></div>
        <div class="tg-actions"><button class="next-btn" id="tg-go">Метель слов</button></div>`;
      $('tg-go').onclick = blizzard;
    };

    /* метель слов: из них нужно собрать строчки 1…r по порядку; третья ошибка заканчивает попытку */
    const blizzard = () => {
      if (!snowAlive(S)) return;
      try { Object.assign(snowCfg, JSON.parse(localStorage.getItem('tg_snow_cfg') || '{}')); const v = localStorage.getItem('tg_snow_view'); if (SNOW_VIEWS.some(x => x[0] === v)) snowView = v; } catch (e) {}   // настройки общие с «Снежным комом» слов
      const r = S.r;
      S.words = textTo(r).split('\n').flatMap(snWords);
      S.taps = [];
      const k = S.words.length;
      const chain = new Set(S.words.map(normW));
      const spare = mix([...new Set(SN.flatMap((t, i) => i === S.idx ? [] : snWords(lines(t).replace(/\n/g, ' '))))]
        .filter(w => !chain.has(normW(w))));
      const nDis = Math.min(8, 3 + Math.ceil(k / 10));
      const pool = mix([...S.words, ...spare.slice(0, nDis)]);
      S.root.innerHTML = `
        <div class="task-q">Метель слов: собери ${r === 1 ? 'строчку' : `строчки 1–${r}`} по порядку</div>
        <div id="sb-work" class="tg-work">
          <div id="sb-ctrls" class="tg-ctrls">
            <div class="tg-cap">Слов: <b id="sb-cnt">0</b> из ${k} · ошибок: <b id="sb-err">${S.errs}</b> из ${SNOW_LIVES}</div>
            <div class="tg-row tg-views">
              ${SNOW_VIEWS.map(([key, name]) => `<button class="btn-sm tg-toggle${key === snowView ? ' on' : ''}" data-v="${key}">${name}</button>`).join('')}
              <button class="btn-sm" id="sb-full"></button>
              <details class="tg-cfg"><summary class="btn-sm">⚙ Управление</summary><div class="tg-cfgbody">
                ${CFG_SPEC.map(([key, name, min, max, step]) => `<label class="tg-cfgrow"><span>${name}</span><output data-o="${key}"></output><input type="range" data-k="${key}" min="${min}" max="${max}" step="${step}" value="${snowCfg[key]}"></label>`).join('')}
                ${CFG_FLAGS.map(([key, name]) => `<label class="tg-cfgflag"><input type="checkbox" data-f="${key}"${snowCfg[key] ? ' checked' : ''}> ${name}</label>`).join('')}
                <button class="btn-sm" id="sb-cfg0">Сбросить</button>
              </div></details>
            </div>
          </div>
          <div class="tg-sgrid">
            <div id="sb-build" class="tg-build"><div id="sb-poem" class="tg-poem"></div></div>
            <div id="sb-pool" class="tg-sphere"></div>
          </div>
        </div>`;
      const work = $('sb-work'), poolEl = $('sb-pool'), build = $('sb-build'), ctrls = $('sb-ctrls'), bFull = $('sb-full');
      S.rowN = S.rows.slice(0, S.ends[r - 1] + 1).map(x => x ? snWords(x).length : -1);   // слов в каждой строке (−1 — граница строфы)
      S.btns = pool.map(w => {
        const b = document.createElement('button');
        b.className = 'opt tg-opt tg-snow'; b.textContent = w;
        b.onclick = () => tap(b, w);
        return b;
      });
      /* размер области: обычный — растёт вместе с числом слов; полноэкранный — всё свободное место */
      const sizeStage = () => {
        const wide = matchMedia('(min-width: 760px)').matches;
        const ph = snowFull
          ? Math.max(240, innerHeight - ctrls.offsetHeight - (wide ? 0 : build.offsetHeight) - 56)
          : Math.round(Math.max(240, Math.min(innerHeight - (wide ? 230 : 420), 240 + pool.length * 6)));
        poolEl.style.height = ph + 'px'; build.style.height = wide ? ph + 'px' : '';
      };
      const applyFull = () => {
        work.classList.toggle('full', snowFull);
        bFull.textContent = snowFull ? '⤡ Свернуть' : '⛶ На весь экран';
        sizeStage(); if (S.relayout) S.relayout();
      };
      snowFullSync = applyFull;
      bFull.onclick = () => {
        snowFull = !snowFull;
        try {
          const de = document.documentElement;
          if (snowFull) { if (de.requestFullscreen) de.requestFullscreen().catch(() => {}); }
          else if (document.fullscreenElement) document.exitFullscreen();
        } catch (e) {}
        applyFull();
      };
      const onRes = () => { if (!work.isConnected) return removeEventListener('resize', onRes); sizeStage(); };
      addEventListener('resize', onRes);
      /* управление */
      const saveCfg = () => { try { localStorage.setItem('tg_snow_cfg', JSON.stringify(snowCfg)); } catch (e) {} };
      const showO = key => { const o = work.querySelector(`[data-o="${key}"]`); if (o) o.textContent = Math.round(snowCfg[key] * 100) / 100; };
      work.querySelectorAll('[data-k]').forEach(inp => {
        showO(inp.dataset.k);
        inp.oninput = () => { snowCfg[inp.dataset.k] = +inp.value; showO(inp.dataset.k); saveCfg(); if (inp.dataset.k === 'size' && S.relayout) S.relayout(true); };
      });
      work.querySelectorAll('[data-f]').forEach(c => c.onchange = () => { snowCfg[c.dataset.f] = c.checked; saveCfg(); });
      $('sb-cfg0').onclick = () => {
        Object.assign(snowCfg, SNOW_CFG0); saveCfg();
        work.querySelectorAll('[data-k]').forEach(i => { i.value = snowCfg[i.dataset.k]; showO(i.dataset.k); });
        work.querySelectorAll('[data-f]').forEach(c => { c.checked = !!snowCfg[c.dataset.f]; });
        if (S.relayout) S.relayout(true);
      };
      const mount = () => {                                   // смена вида не сбрасывает прогресс: кнопки те же, меняется только раскладка
        if (S.sphStop) S.sphStop();
        poolEl.innerHTML = ''; poolEl.className = snowView === 'wall' ? 'tg-wall' : 'tg-sphere';
        if (snowView === 'wall') buildWall(S, poolEl, S.btns); else startSphere(S, poolEl, S.btns);
      };
      work.querySelectorAll('[data-v]').forEach(t => t.onclick = () => {
        snowView = t.dataset.v; try { localStorage.setItem('tg_snow_view', snowView); } catch (e) {}
        work.querySelectorAll('[data-v]').forEach(x => x.classList.toggle('on', x === t));
        mount();
      });
      applyFull();
      mount();
      refresh();
    };
    /* блок слева (на телефоне — над метелью): скороговорка строится построчно, ещё не набранные слова — точки */
    const refresh = () => {
      const poem = $('sb-poem'); if (!poem) return;
      let i = 0, html = '';
      S.rowN.forEach(n => {
        if (n < 0) return void (html += '\n');
        const got = S.taps.slice(i, i + n); i += n;
        const mine = got.map(esc).join(' '), rest = n - got.length;
        html += (mine || '') + (mine && rest ? ' ' : '') + (rest ? `<span class="tg-dots">${'• '.repeat(rest).trim()}</span>` : '') + '\n';
      });
      poem.innerHTML = html.trim();
      const bd = $('sb-build'); if (bd) bd.scrollTop = bd.scrollHeight;
      $('sb-cnt').textContent = S.taps.length;
    };
    const tap = (b, w) => {
      if (!snowAlive(S) || b.disabled || S.moved > 5) return;   // после перетаскивания шара клик не засчитывается
      const pos = S.taps.length;
      if (w !== S.words[pos]) {                              // ошибка засчитывается; третья заканчивает попытку (в зачёт идёт только сборка с ошибками < 3)
        S.errs++; S.bad = { pos, word: w };
        if (S.errs >= SNOW_LIVES) return end(false, pos);
        b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong');   // слово мигает красным и остаётся активным
        clearTimeout(b._wt); b._wt = setTimeout(() => b.classList.remove('wrong'), 700);
        $('sb-err').textContent = S.errs;
        return;
      }
      S.taps.push(w);
      b.disabled = true;
      refresh();
      if (S.taps.length === S.words.length) passed();
    };

    /* строчки собраны: конец или следующая строчка добавляется к показанным */
    const passed = () => {
      S.held = S.r;
      if (S.r === S.L) return end(true, -1);
      S.r++;
      show();
    };

    /* итог: вся скороговорка показывается строфами */
    const end = (ok, bad) => {
      STATE.answered = true; STATE.scTot++; if (ok) STATE.scOk++;
      const poem = esc(lines(SN[S.idx]));
      if (ok) {
        S.root.innerHTML = `
          <div class="task-q">Собрано: ${S.L} ${plural(S.L, 'строчка', 'строчки', 'строчек')} ${S.errs ? `· ошибок: ${S.errs}` : 'без ошибок'}!</div>
          <div class="task-vis tg-full lg"><div class="tg-poem">${poem}</div></div>`;
      } else {
        const right = S.words.map((w, i) => snChip(`${i + 1}. ${esc(w)}`, i === bad ? 'ok cur' : i < bad ? 'ok' : 'idle')).join('');
        S.root.innerHTML = `
          <div class="task-q">Ошибок: ${SNOW_LIVES}. Собрано строчек: ${S.held} из ${S.L}</div>
          <div class="tg-cap">На последней ошибке, на месте №${bad + 1}, ты нажала:</div>
          <div class="tg-wrap">${snChip(esc(S.bad.word), 'no')}</div>
          <div class="tg-cap">а нужно было:</div>
          <div class="tg-wrap">${snChip(esc(S.words[bad]), 'ok')}</div>
          <div class="tg-cap">Правильный порядок слов, нужное слово обведено:</div>
          <div class="task-vis tg-wrap">${right}</div>
          <div class="tg-cap">Вся скороговорка целиком:</div>
          <div class="task-vis tg-full"><div class="tg-poem">${poem}</div></div>`;
      }
      if (STATE.curTask) STATE.curTask.explain = ok
        ? `Собрано строчек: ${S.L}, ошибок: ${S.errs}.`
        : `Собрано строчек: ${S.held} из ${S.L}. Третья ошибка на слове №${bad + 1} при сборке ${S.r === 1 ? 'первой строчки' : `строчек 1–${S.r}`}.`;
      showFb(ok, ok ? '' : `слово №${bad + 1}: «${S.words[bad]}»`);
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
      <div class="tg-no tg-muted">${idx >= 0 ? `Сет ${idx + 1} из ${sets.length}` : 'Случайный сет'} · №${set.join(', ')}</div>
      <div id="tg-scroll" class="tg-scroll">
        ${set.map(n => `<div class="tg-frag"><span class="tg-fnum">${n}</span><span class="tg-ft">${esc(lines(frag(n)))}</span></div>`).join('')}
      </div>
      ${studioHTML()}
      ${navHTML({ back: '← К сетам', done: true, rand: '🎲 Случайный сет', extra: next ? '<button id="tg-nextset" class="btn-sm">Следующий сет →</button>' : '' })}`;
    $('tg-back').onclick = () => renderL4(S);
    bindNav();
    if (next) $('tg-nextset').onclick = () => openSet(S, sets[idx + 1], idx + 1);
    $('tg-rand').onclick = () => { const a = lvl4Nums(); if (a.length) openSet(S, mix(a).slice(0, SET_SIZE).sort((x, y) => x - y), -1); };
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
})();

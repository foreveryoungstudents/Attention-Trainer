/* ═══════════════════════════════════════════════════════════
   РАСШИФРУЙ СЛОВА — одна категория, 4 уровня
   Ключ: таблица 4×5. Строка = цвет, столбец = фигура, в клетке — буква.
   Каждое слово записано рядом фигур разного цвета; букву по фигуре находят в таблице.
   Ответ набирают, нажимая на клетки таблицы (или буквами с клавиатуры).
   1 — 4 слова по 3–5 букв, тема подписана
   2 — 5 слов по 4–7 букв, тема подписана
   3 — 6 слов по 3–8 букв, тема подписана, среди слов может быть лишнее (а может и не быть)
   4 — 7 слов по 3–9 букв из РАЗНЫХ категорий (по одному слову из категории), тема НЕ подписана, лишнего слова нет, буквы в словах не перемешаны;
       категории и слова, выпавшие в двух предыдущих заданиях 4 уровня, не повторяются; строки и столбцы таблицы перемешаны
   Задание засчитывается, если верны все слова и лишнее слово (или его отсутствие) определено верно.
   scramble — фигуры в каждом слове стоят вперемешку: расшифруй буквы и собери слово (ответ набирается отдельной строкой под фигурами); уровни 3–4.
   4+ — до 2 слов из ключа записаны в таблице подряд (в одном ряду или столбце, вперёд или назад): их фигуры одного цвета идут по порядку — закономерность можно заметить и пройти по строке.
   Таблица каждый раз новая: буквы текущих слов + случайные «лишние» буквы.
   Свои слова — в DC_THEMES (слова заглавными, Ё и Ъ допустимы; не больше 20 разных букв суммарно на задание; алфавит для «лишних» букв — полный, 33 буквы).
═══════════════════════════════════════════════════════════ */

const DC_SHAPES = ['tri', 'dia', 'cir', 'inv', 'sq'];
const DC_COLORS = ['red', 'green', 'yellow', 'blue'];
const DC_FILL   = { red: '#d93a2f', green: '#2f9e55', yellow: '#f2d92b', blue: '#2b5fc2', none: 'none' };
const DC_COLOR_NAME = { red: 'красный', green: 'зелёный', yellow: 'жёлтый', blue: 'синий' };
const DC_SHAPE_NAME = { tri: 'треугольник', dia: 'ромб', cir: 'круг', inv: 'перевёрнутый треугольник', sq: 'квадрат' };
const DC_CELLS = DC_SHAPES.length * DC_COLORS.length;
const DC_ALPHABET = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ'.split('');   // полный алфавит, 33 буквы: Ё, Й, Ъ, Щ, Ь не выбрасывать

const DC_LEVELS = {
  1: { n: 4, min: 3, max: 5, odd: 0,   theme: true,  shuffleAxes: false },
  2: { n: 5, min: 4, max: 7, odd: 0,   theme: true,  shuffleAxes: false },
  3: { n: 6, min: 3, max: 8, odd: 0.6, theme: true,  shuffleAxes: false, scramble: true },
  4: { n: 7, min: 3, max: 9, odd: 0,   theme: false, shuffleAxes: true, lines: 2, mixed: true },   // lines — сколько слов «спрятано» в таблице подряд (в ряду или столбце, в любую сторону)
};

const DC_THEMES = [
  { name: 'Продукты питания', group: 'food', words: ['МОЛОКО','ХЛЕБ','МАСЛО','СОЛЬ','СЫР','МУКА','КОЛБАСА','МАКАРОНЫ','КЕФИР','БУЛКА','СОСИСКИ','РИС','САХАР','ЯЙЦО','ТВОРОГ','КАША','ВАРЕНЬЕ','ЙОГУРТ','СМЕТАНА','ПЕЧЕНЬЕ','МЁД'] },
  { name: 'Овощи и фрукты', group: 'food', words: ['ЯБЛОКО','ГРУША','БАНАН','ЛИМОН','АПЕЛЬСИН','МОРКОВЬ','КАПУСТА','ЛУК','ТОМАТ','ОГУРЕЦ','КАРТОФЕЛЬ','СВЕКЛА','ПЕРЕЦ','СЛИВА','ВИШНЯ','АРБУЗ','ДЫНЯ','ЧЕСНОК','ПЕРСИК','АНАНАС'] },
  { name: 'Животные', group: 'animals', words: ['КОТ','СОБАКА','ЛОШАДЬ','КОРОВА','КОЗА','ОВЦА','ЗАЯЦ','ЛИСА','ВОЛК','МЕДВЕДЬ','СЛОН','ЖИРАФ','ТИГР','ЛЕВ','БЕЛКА','ОЛЕНЬ','ОБЕЗЬЯНА','КРОКОДИЛ','ВЕРБЛЮД','ЗЕБРА','ЁЖ','ПЁС','ТЕЛЁНОК','КОТЁНОК','ПОРОСЁНОК','ЖЕРЕБЁНОК'] },
  { name: 'Профессии', group: 'work', words: ['ВРАЧ','ПОВАР','УЧИТЕЛЬ','ПИЛОТ','ШОФЁР','ПЕКАРЬ','ХУДОЖНИК','СТРОИТЕЛЬ','ПРОДАВЕЦ','ЮРИСТ','ЛЁТЧИК','БАРМЕН','ПОЧТАЛЬОН','МЕНЕДЖЕР','ОФИЦИАНТ','ПОЖАРНЫЙ','ПАРИКМАХЕР','ИНЖЕНЕР','ПЕВЕЦ','ПЛОТНИК'] },
  { name: 'Транспорт', group: 'trip', words: ['АВТОБУС','ТРАМВАЙ','ПОЕЗД','САМОЛЁТ','КОРАБЛЬ','ТАКСИ','МЕТРО','ВЕЛОСИПЕД','МОТОЦИКЛ','ТРОЛЛЕЙБУС','ЛОДКА','ЯХТА','ГРУЗОВИК','ПАРОХОД','ВЕРТОЛЁТ','СКУТЕР','ПАРОМ'] },
  { name: 'Путешествие и отель', group: 'trip', words: ['ОТЕЛЬ','ПЛЯЖ','ПАСПОРТ','БИЛЕТ','ЧЕМОДАН','ВИЗА','ТУРИСТ','ЭКСКУРСИЯ','МАРШРУТ','ГОСТИНИЦА','НОМЕР','БРОНЬ','ТРАНСФЕР','ПАЛАТКА','КУРОРТ','СУВЕНИР','БАГАЖ','РЕСЕПШН'] },
  { name: 'Одежда', group: 'wear', words: ['ШАПКА','ШАРФ','КУРТКА','ПЛАТЬЕ','ЮБКА','БРЮКИ','ПЛАЩ','ПЕРЧАТКИ','НОСКИ','ШОРТЫ','ПАЛЬТО','ДЖИНСЫ','КОФТА','ТУФЛИ','САПОГИ','ВАРЕЖКИ','РУБАШКА','ФУТБОЛКА','ПИДЖАК','ЖИЛЕТ','ШЁЛК'] },
  { name: 'Школа', group: 'school', words: ['ПАРТА','КЛАСС','УРОК','ТЕТРАДЬ','РУЧКА','ПЕНАЛ','ДОСКА','МЕЛ','ЛИНЕЙКА','УЧЕБНИК','ПОРТФЕЛЬ','ЛАСТИК','ДНЕВНИК','ПЕРЕМЕНА','ЗВОНОК','КАРАНДАШ','ОЦЕНКА','ЗАДАЧА'] },
  { name: 'Мебель', group: 'home', words: ['СТОЛ','СТУЛ','ДИВАН','ШКАФ','КРОВАТЬ','КРЕСЛО','ПОЛКА','ТУМБА','КОМОД','ТАБУРЕТ','ДИВАНЧИК','КОМНАТА','ЛАМПА','ТУМБОЧКА','БУФЕТ'] },
  { name: 'Цветы', group: 'nature', words: ['РОМАШКА','РОЗА','ТЮЛЬПАН','ЛАНДЫШ','ВАСИЛЕК','МАК','ОРХИДЕЯ','НАРЦИСС','ПИОН','ГВОЗДИКА','ЛИЛИЯ','ФИАЛКА','ПОДСОЛНУХ','ЖАСМИН','СИРЕНЬ'] },
  { name: 'Спорт', group: 'sport', words: ['ФУТБОЛ','ХОККЕЙ','ТЕННИС','БОКС','ПЛАВАНИЕ','ЛЫЖИ','КОНЬКИ','ГОЛЬФ','РЕГБИ','БЕГ','ВОЛЕЙБОЛ','БАСКЕТБОЛ','ГАНТЕЛИ','МЯЧ','ШАЙБА','ТРЕНЕР','СТАДИОН','МЕДАЛЬ','ФИНИШ','КУБОК','ШТАНГА','ТУРНИР','ПОДЪЕМ'] },
  { name: 'Музыка', group: 'art', words: ['ГИТАРА','СКРИПКА','ПИАНИНО','БАРАБАН','ФЛЕЙТА','ТРУБА','НОТА','ПЕСНЯ','ОРКЕСТР','АККОРД','МЕЛОДИЯ','ХОР','ТЕМП','РИТМ','ГАРМОНЬ','БАЯН','САКСОФОН','КОНЦЕРТ','ТЕНОР','ВОКАЛ'] },
  { name: 'Части тела', group: 'body', words: ['РУКА','НОГА','ГОЛОВА','ГЛАЗ','УХО','НОС','РОТ','ЗУБ','ШЕЯ','СПИНА','ЖИВОТ','ПАЛЕЦ','КОЛЕНО','ЛОКОТЬ','ПЛЕЧО','ЛАДОНЬ','ЩЕКА','БРОВЬ','ЯЗЫК','СЕРДЦЕ'] },
  { name: 'Техника', group: 'tech', words: ['ТЕЛЕФОН','КОМПЬЮТЕР','МЫШЬ','ПРИНТЕР','МОНИТОР','РОУТЕР','НОУТБУК','ПЛАНШЕТ','КАМЕРА','НАУШНИКИ','КОЛОНКА','ПУЛЬТ','ЗАРЯДКА','БАТАРЕЯ','ЭКРАН','СКАНЕР','ЛАЗЕР','ДРОН','РАДИО','ОБЪЕКТИВ'] },
  { name: 'Город', group: 'city', words: ['УЛИЦА','ПЛОЩАДЬ','МОСТ','ПАРК','РЫНОК','БАНК','АПТЕКА','КИНО','ТЕАТР','МУЗЕЙ','ДВОРЕЦ','БУЛЬВАР','ПЕРЕУЛОК','СКВЕР','ФОНТАН','БАШНЯ','РАЙОН','АВЕНЮ','ВОКЗАЛ','ПОДЪЕЗД','ОБЪЕЗД','СЪЕЗД','ВЪЕЗД'] },
  { name: 'Погода', group: 'nature', words: ['ДОЖДЬ','СНЕГ','ВЕТЕР','ГРОЗА','ТУМАН','ГРАД','РАДУГА','МОРОЗ','ЖАРА','ОБЛАКО','ТУЧА','МЕТЕЛЬ','ЛИВЕНЬ','ШТОРМ','ЗАСУХА','ИЗМОРОСЬ','РОСА','ТАЙФУН','ПРОГНОЗ','ЛЁД','ГОЛОЛЁД'] },
  { name: 'Инструменты', group: 'tools', words: ['МОЛОТОК','ПИЛА','ТОПОР','ДРЕЛЬ','ОТВЕРТКА','КЛЕЩИ','ЛОПАТА','ГРАБЛИ','РУБАНОК','ЛОБЗИК','КЛЮЧ','ГВОЗДЬ','ВИНТ','БОЛТ','ГАЙКА','СТАМЕСКА','НАПИЛЬНИК','РУЛЕТКА','УРОВЕНЬ','ТИСКИ','ПОДЪЕМНИК'] },
  { name: 'Кухонная утварь', group: 'home', words: ['ЧАЙНИК','КАСТРЮЛЯ','СКОВОРОДА','ТАРЕЛКА','ЧАШКА','ЛОЖКА','ВИЛКА','НОЖ','ПЛИТА','ДУХОВКА','МИКСЕР','ТОСТЕР','ГРАФИН','БЛЮДО','СТАКАН','ПОДНОС','ТЁРКА','ВЕНЧИК','СОЛОНКА','КУВШИН'] },
  { name: 'Здоровье', group: 'health', words: ['ТАБЛЕТКА','ВИТАМИН','БИНТ','ГРИПП','КАШЕЛЬ','НАСМОРК','УКОЛ','ПУЛЬС','АНАЛИЗ','РЕЦЕПТ','БОЛЬНИЦА','ПОЛИКЛИНИКА','ТЕРМОМЕТР','ЛЕКАРСТВО','СИРОП','ЙОД','ПЛАСТЫРЬ','ДИЕТА','ЗДОРОВЬЕ','ВАКЦИНА','ИНЪЕКЦИЯ'] },
  { name: 'Космос', group: 'science', words: ['ЗВЕЗДА','ПЛАНЕТА','ЛУНА','СОЛНЦЕ','КОМЕТА','РАКЕТА','ОРБИТА','ГАЛАКТИКА','МАРС','ЮПИТЕР','ВЕНЕРА','САТУРН','МЕТЕОР','СПУТНИК','КОСМОС','ТЕЛЕСКОП','АСТРОНОМ','КОСМОНАВТ','ЗЕМЛЯ','ЗОНД','ЛЮК','МИР','ЗЕНИТ','ВЕГА'] },
  { name: 'Море', group: 'sea', words: ['ВОЛНА','ПРИБОЙ','РАКУШКА','МАЯК','ЯКОРЬ','ПАРУС','ШТУРМАН','КАПИТАН','ПИРАТ','ОСТРОВ','БУХТА','ЗАЛИВ','ПОРТ','ПРИЧАЛ','ТРЮМ','ПАЛУБА','КАЮТА','АКВАЛАНГ','ЛАГУНА','РИФ'] },
  { name: 'Морские обитатели', group: 'animals', words: ['АКУЛА','КИТ','ДЕЛЬФИН','МЕДУЗА','КРАБ','КРЕВЕТКА','ОСЬМИНОГ','КАЛЬМАР','СКАТ','МОРЖ','ТЮЛЕНЬ','УСТРИЦА','СЕЛЬДЬ','ТРЕСКА','ТУНЕЦ','ЛОСОСЬ','СОМ','КАРП','ЩУКА'] },
  { name: 'Птицы', group: 'animals', words: ['ВОРОБЕЙ','ГОЛУБЬ','СОВА','ОРЕЛ','СОКОЛ','ВОРОНА','СОРОКА','ЛАСТОЧКА','СИНИЦА','СНЕГИРЬ','ГУСЬ','УТКА','ЛЕБЕДЬ','ЖУРАВЛЬ','АИСТ','ПОПУГАЙ','ПИНГВИН','СТРАУС','ПЕТУХ','КУРИЦА'] },
  { name: 'Насекомые', group: 'animals', words: ['МУХА','КОМАР','ПЧЁЛА','ОСА','ЖУК','БАБОЧКА','МУРАВЕЙ','СТРЕКОЗА','КУЗНЕЧИК','ТАРАКАН','ШМЕЛЬ','СВЕРЧОК','ГУСЕНИЦА','КЛОП','БЛОХА','ПАУК','МОТЫЛЕК','ЦИКАДА','СЛЕПЕНЬ'] },
  { name: 'Деревья', group: 'nature', words: ['БЕРЕЗА','ДУБ','СОСНА','ЕЛЬ','КЛЕН','ЛИПА','ТОПОЛЬ','ИВА','РЯБИНА','ОСИНА','ОЛЬХА','КАШТАН','ЯСЕНЬ','ЛИСТВЕННИЦА','КЕДР','ПАЛЬМА','БУК','ВЯЗ','ЛЕЩИНА','ЯБЛОНЯ','ЖЁЛУДЬ'] },
  { name: 'Ягоды и грибы', group: 'food', words: ['МАЛИНА','ЧЕРНИКА','СМОРОДИНА','КРЫЖОВНИК','ЗЕМЛЯНИКА','ЖУРАВЛИНА','БРУСНИКА','ОБЛЕПИХА','ЕЖЕВИКА','ВИНОГРАД','ГРИБ','ЛИСИЧКА','ОПЕНОК','ПОДБЕРЕЗОВИК','МАСЛЕНОК','МУХОМОР','ШАМПИНЬОН','РЫЖИК','ВОЛНУШКА','КЛУБНИКА','ИРГА','ТЕРН','ЧАГА','ГРУЗДЬ','ЯГОДА','МОХ'] },
  { name: 'Водоёмы', group: 'nature', words: ['РЕКА','ОЗЕРО','ПРУД','МОРЕ','ОКЕАН','ВОДОПАД','РУЧЕЙ','БОЛОТО','КАНАЛ','РОДНИК','ЛИМАН','ЗАПРУДА','ВОДОЕМ','ИСТОЧНИК','ПРОЛИВ','ДЕЛЬТА','ГЕЙЗЕР','ПЛОТИНА','ТЕЧЕНИЕ','ПЕРЕКАТ','ОМУТ'] },
  { name: 'Ландшафт', group: 'nature', words: ['ГОРА','ХОЛМ','ДОЛИНА','УЩЕЛЬЕ','ПЕЩЕРА','СКАЛА','ВУЛКАН','ПУСТЫНЯ','СТЕПЬ','ЛЕС','ПОЛЕ','ЛУГ','ТАЙГА','ТУНДРА','ОАЗИС','ОВРАГ','ПЛАТО','ВЕРШИНА','ЛЕДНИК','САВАННА'] },
  { name: 'Страны', group: 'geo', words: ['РОССИЯ','КИТАЙ','ИНДИЯ','ЯПОНИЯ','ФРАНЦИЯ','ИТАЛИЯ','ИСПАНИЯ','ГЕРМАНИЯ','КАНАДА','БРАЗИЛИЯ','ЕГИПЕТ','ТУРЦИЯ','ГРЕЦИЯ','КУБА','ПОЛЬША','НОРВЕГИЯ','ШВЕЦИЯ','МЕКСИКА','ЧИЛИ','ПЕРУ'] },
  { name: 'Столицы', group: 'geo', words: ['МОСКВА','ПАРИЖ','ЛОНДОН','БЕРЛИН','РИМ','МАДРИД','ТОКИО','ПЕКИН','ВАШИНГТОН','ОТТАВА','КАИР','МИНСК','КИЕВ','ВАРШАВА','ПРАГА','ВЕНА','АФИНЫ','АНКАРА','ДЕЛИ','ЛИМА'] },
  { name: 'Города России', group: 'geo', words: ['КАЗАНЬ','САМАРА','ОМСК','ТОМСК','ПЕРМЬ','УФА','ТУЛА','ТВЕРЬ','ПСКОВ','САРАТОВ','ВОРОНЕЖ','КРАСНОДАР','СОЧИ','ЯРОСЛАВЛЬ','ВОЛГОГРАД','ХАБАРОВСК','ИРКУТСК','МУРМАНСК','КУРСК'] },
  { name: 'Цвета', group: 'abstract', words: ['КРАСНЫЙ','СИНИЙ','ЗЕЛЁНЫЙ','ЖЁЛТЫЙ','БЕЛЫЙ','ЧЁРНЫЙ','СЕРЫЙ','РОЗОВЫЙ','ФИОЛЕТОВЫЙ','ОРАНЖЕВЫЙ','ГОЛУБОЙ','БЕЖЕВЫЙ','БИРЮЗОВЫЙ','ЛИЛОВЫЙ','АЛЫЙ','ЗОЛОТОЙ','САЛАТОВЫЙ','СИРЕНЕВЫЙ','РЫЖИЙ','СЕДОЙ','ОХРА','ВИШНЕВЫЙ','ЛАЗУРНЫЙ','ПЁСТРЫЙ'] },
  { name: 'Геометрия', group: 'science', words: ['КРУГ','КВАДРАТ','ТРЕУГОЛЬНИК','ОВАЛ','РОМБ','ЛИНИЯ','УГОЛ','ТОЧКА','ПРЯМАЯ','ДУГА','КУБ','ШАР','КОНУС','ПИРАМИДА','ЦИЛИНДР','РАДИУС','ДИАМЕТР','ПЕРИМЕТР','ОТРЕЗОК','ЛУЧ'] },
  { name: 'Математика', group: 'science', words: ['СЛОЖЕНИЕ','ВЫЧИТАНИЕ','УМНОЖЕНИЕ','ДЕЛЕНИЕ','СУММА','РАЗНОСТЬ','ДРОБЬ','ЧИСЛО','НОЛЬ','СОТНЯ','ТЫСЯЧА','МИЛЛИОН','ПРИМЕР','УРАВНЕНИЕ','ФОРМУЛА','ГРАФИК','ПРОЦЕНТ','КОРЕНЬ','СТЕПЕНЬ','ЦИФРА','ОБЪЕМ'] },
  { name: 'Время', group: 'abstract', words: ['ПОНЕДЕЛЬНИК','ВТОРНИК','СРЕДА','ЧЕТВЕРГ','ПЯТНИЦА','СУББОТА','ВОСКРЕСЕНЬЕ','НЕДЕЛЯ','МЕСЯЦ','ГОД','ВЕК','МИНУТА','СЕКУНДА','ЧАС','УТРО','ВЕЧЕР','ПОЛДЕНЬ','ПОЛНОЧЬ','ВЧЕРА','ЗАВТРА','СЕГОДНЯ','ЭПОХА'] },
  { name: 'Месяцы и сезоны', group: 'abstract', words: ['ЯНВАРЬ','ФЕВРАЛЬ','МАРТ','АПРЕЛЬ','МАЙ','ИЮНЬ','ИЮЛЬ','АВГУСТ','СЕНТЯБРЬ','ОКТЯБРЬ','НОЯБРЬ','ДЕКАБРЬ','ЗИМА','ВЕСНА','ЛЕТО','ОСЕНЬ','КАНИКУЛЫ','ПРАЗДНИК','ОТПУСК'] },
  { name: 'Семья', group: 'people', words: ['МАМА','ПАПА','БАБУШКА','ДЕДУШКА','СЕСТРА','БРАТ','ДОЧЬ','СЫН','ТЕТЯ','ДЯДЯ','ВНУК','ВНУЧКА','ПЛЕМЯННИК','КУЗЕН','СЕМЬЯ','РОДИТЕЛИ','РЕБЁНОК','МАЛЫШ','ЖЕНА','МУЖ'] },
  { name: 'Эмоции', group: 'people', words: ['РАДОСТЬ','ГРУСТЬ','ГНЕВ','СТРАХ','УДИВЛЕНИЕ','ЛЮБОВЬ','ОБИДА','ЗАВИСТЬ','ГОРДОСТЬ','ТРЕВОГА','СЧАСТЬЕ','ТОСКА','СМЕХ','СЛЕЗЫ','ВОСТОРГ','СТЫД','НАДЕЖДА','ВЕРА','ДОБРОТА','СКУКА'] },
  { name: 'Черты характера', group: 'people', words: ['ДОБРЫЙ','СМЕЛЫЙ','ЧЕСТНЫЙ','ЛЕНИВЫЙ','ЖАДНЫЙ','ВЕЖЛИВЫЙ','ТЕРПЕНИЕ','ХРАБРОСТЬ','ЩЕДРОСТЬ','УПРЯМСТВО','СКРОМНЫЙ','ВЕСЕЛЫЙ','УМНЫЙ','ЛОВКИЙ','ТРУСЛИВЫЙ','ЗЛОЙ','ХИТРЫЙ','МУДРЫЙ','ТИХИЙ','ЗАБОТЛИВЫЙ','ЛЕНЬ','ЧЕСТЬ','ГОРДЫЙ','СМЕЛОСТЬ','ЛОЖЬ','ЗЛОБА'] },
  { name: 'Настольные игры', group: 'play', words: ['ШАХМАТЫ','ШАШКИ','ЛОТО','ДОМИНО','ПАЗЛ','КУБИК','ПРЯТКИ','ДОГОНЯЛКИ','КАРТЫ','ДУРАК','ПОКЕР','НАРДЫ','КРОССВОРД','ЛАБИРИНТ','РЕБУС','ВИКТОРИНА','СКРАБЛ','БИЛЬЯРД','КАЧЕЛИ','ВОЛЧОК'] },
  { name: 'Игрушки', group: 'play', words: ['КУКЛА','МИШКА','МАШИНКА','ЮЛА','ПИРАМИДКА','КУБИКИ','РОБОТ','САМОКАТ','ПОГРЕМУШКА','ЗАЙКА','СОЛДАТИК','ЗМЕЙ','ПЛЮШЕВЫЙ','ЛОШАДКА','ВЕРТУШКА','КАЧАЛКА','МАТРЕШКА','КОНСТРУКТОР'] },
  { name: 'Книги и чтение', group: 'art', words: ['РОМАН','СКАЗКА','РАССКАЗ','ПОВЕСТЬ','СТИХ','ПОЭМА','БАСНЯ','ЗАГАДКА','ПОСЛОВИЦА','ГЕРОЙ','АВТОР','ПИСАТЕЛЬ','ПОЭТ','ЧИТАТЕЛЬ','БИБЛИОТЕКА','ОБЛОЖКА','СТРАНИЦА','ГЛАВА','ЗАКЛАДКА','СЮЖЕТ'] },
  { name: 'Театр и кино', group: 'art', words: ['АКТЕР','РЕЖИССЕР','СЦЕНА','ЗАНАВЕС','РОЛЬ','ФИЛЬМ','СЕАНС','АНТРАКТ','ГРИМ','КОСТЮМ','ДЕКОРАЦИЯ','СПЕКТАКЛЬ','ПРЕМЬЕРА','ЗРИТЕЛЬ','АПЛОДИСМЕНТЫ','КУЛИСЫ','СУФЛЕР','ТРЕЙЛЕР','МУЛЬТФИЛЬМ'] },
  { name: 'Живопись', group: 'art', words: ['КАРТИНА','КРАСКИ','КИСТЬ','МОЛЬБЕРТ','ХОЛСТ','ПОРТРЕТ','ПЕЙЗАЖ','НАТЮРМОРТ','СКУЛЬПТУРА','ГАЛЕРЕЯ','ВЫСТАВКА','АКВАРЕЛЬ','ПАЛИТРА','РИСУНОК','ЭСКИЗ','МОЗАИКА','ВИТРАЖ','ФРЕСКА','ОРНАМЕНТ','ГРАВЮРА','ПЛАКАТ','ТУШЬ','ФОН','МАЗОК','ТОН'] },
  { name: 'Праздники', group: 'play', words: ['ЁЛКА','ПОДАРОК','ОТКРЫТКА','СВЕЧИ','ТОРТ','ШАРЫ','КОНФЕТТИ','САЛЮТ','ХЛОПУШКА','ГИРЛЯНДА','ФЕЙЕРВЕРК','МАСЛЕНИЦА','ПАСХА','РОЖДЕСТВО','ЮБИЛЕЙ','СВАДЬБА','ЗАСТОЛЬЕ','ТОСТ','ГОСТИ','МАСКАРАД','КАРНАВАЛ'] },
  { name: 'Рабочие профессии', group: 'work', words: ['ПРОГРАММИСТ','БУХГАЛТЕР','ДИЗАЙНЕР','ФОТОГРАФ','ЖУРНАЛИСТ','ПЕРЕВОДЧИК','ВОДИТЕЛЬ','СЛЕСАРЬ','ЭЛЕКТРИК','СВАРЩИК','МАЛЯР','ЭКОНОМИСТ','АРХИТЕКТОР','СПАСАТЕЛЬ','ВОЕННЫЙ','ПОЛИЦЕЙСКИЙ','ФЕРМЕР','ГРУЗЧИК','КУРЬЕР','ГИД','СУДЬЯ','ТОКАРЬ','КАССИР','СТОРОЖ','КУЗНЕЦ','ГОНЧАР','ТКАЧ','МОРЯК','ШАХТЕР','ЛЕКТОР','СЕКРЕТАРЬ'] },
  { name: 'Офис', group: 'work', words: ['ПАПКА','ДОКУМЕНТ','СТЕПЛЕР','СКРЕПКА','КАЛЬКУЛЯТОР','БЛОКНОТ','МАРКЕР','ШТАМП','ПЕЧАТЬ','ДОГОВОР','ОТЧЁТ','СОВЕЩАНИЕ','КОЛЛЕГА','НАЧАЛЬНИК','ЗАРПЛАТА','БУМАГА','КОНВЕРТ','АРХИВ','ПЛАН','ОБЪЕКТ'] },
  { name: 'Деньги', group: 'work', words: ['РУБЛЬ','КОПЕЙКА','МОНЕТА','КУПЮРА','КОШЕЛЁК','КАРТА','ВКЛАД','КРЕДИТ','НАЛИЧНЫЕ','СЧЁТ','ДОЛГ','СКИДКА','ЧЕК','ЦЕНА','ТОВАР','ПОКУПКА','КАССА','БАНКОМАТ','КОПИЛКА','БОГАТСТВО'] },
  { name: 'Магазин', group: 'work', words: ['ВИТРИНА','ПРИЛАВОК','ТЕЛЕЖКА','КОРЗИНА','ПАКЕТ','ЭТИКЕТКА','ПОКУПАТЕЛЬ','РАСПРОДАЖА','АКЦИЯ','ГАСТРОНОМ','УНИВЕРМАГ','МАГАЗИН','БУТИК','ЛАВКА','ПАВИЛЬОН','АССОРТИМЕНТ','КАТАЛОГ','КУПОН','УПАКОВКА'] },
  { name: 'Ванная и гигиена', group: 'home', words: ['МЫЛО','ШАМПУНЬ','ПОЛОТЕНЦЕ','ЗУБНАЯ','ЩЁТКА','ПАСТА','ГРЕБЕНЬ','ЗЕРКАЛО','РАКОВИНА','ВАННА','ДУШ','МОЧАЛКА','ГУБКА','ПЕНА','БРИТВА','ПУДРА','ДУХИ','КРЕМ','ЛАК','ТУАЛЕТ'] },
  { name: 'Дом и комнаты', group: 'home', words: ['КУХНЯ','СПАЛЬНЯ','ГОСТИНАЯ','ПРИХОЖАЯ','БАЛКОН','ПОДВАЛ','ЧЕРДАК','КОРИДОР','ПОТОЛОК','ОКНО','ДВЕРЬ','СТЕНА','ПОЛ','КРЫША','ЛЕСТНИЦА','ЛИФТ','ПОРОГ','ЗАБОР','ГАРАЖ','ВЕРАНДА','КАМИН','ШТОРЫ','КОВЕР'] },
  { name: 'Электроприборы', group: 'home', words: ['ПЫЛЕСОС','УТЮГ','СТИРАЛКА','ФЕН','ЛАМПОЧКА','РОЗЕТКА','ТЕЛЕВИЗОР','МИКРОВОЛНОВКА','ВЕНТИЛЯТОР','ОБОГРЕВАТЕЛЬ','КОНДИЦИОНЕР','БЛЕНДЕР','МУЛЬТИВАРКА','ЭЛЕКТРОПЛИТА','ПОСУДОМОЙКА','ГРИЛЬ','МЯСОРУБКА','ЭПИЛЯТОР','ДОМОФОН','ФОНАРИК','РАДИАТОР','ГЕНЕРАТОР','ТАЙМЕР','ПЛЕЕР','ПЕЧЬ','ТЭН'] },
  { name: 'Комнатные растения', group: 'nature', words: ['ФИКУС','ГЕРАНЬ','КАКТУС','АЛОЭ','МОНСТЕРА','ПАПОРОТНИК','БЕГОНИЯ','КОЛЕУС','ДРАЦЕНА','БАЛЬЗАМИН','ЦИКЛАМЕН','ГОРШОК','ЛЕЙКА','ПОЛИВ','ПОДОКОННИК','РАССАДА','ПЕРЕСАДКА','УДОБРЕНИЕ','СУККУЛЕНТ','ЛИАНА'] },
  { name: 'Огород и сад', group: 'nature', words: ['ГРЯДКА','ТЕПЛИЦА','УРОЖАЙ','СЕМЕНА','СОРНЯК','КОМПОСТ','САДОВОД','ТЯПКА','ШЛАНГ','ДАЧА','УЧАСТОК','КУСТ','ЦВЕТНИК','КЛУМБА','БЕСЕДКА','ПУГАЛО','ТАЧКА','ВЕДРО','СЕКАТОР'] },
  { name: 'Ферма', group: 'nature', words: ['ТРАКТОР','КОМБАЙН','ЗЕРНО','ПШЕНИЦА','ОВЕС','РОЖЬ','КУКУРУЗА','ХЛЕВ','КОНЮШНЯ','САРАЙ','ПАСТБИЩЕ','СЕНО','СОЛОМА','ЗАГОН','ПАСТУХ','ЯЧМЕНЬ','ГОРОХ','МЕЛЬНИЦА','АМБАР','СЕВ','ЖАТВА'] },
  { name: 'Явления природы', group: 'nature', words: ['ЗЕМЛЕТРЯСЕНИЕ','НАВОДНЕНИЕ','ЦУНАМИ','ПОЖАР','ЛАВИНА','УРАГАН','ТОРНАДО','ЗАТМЕНИЕ','ПРИЛИВ','ОТЛИВ','ЭХО','МОЛНИЯ','ГРОМ','СИЯНИЕ','КЛИМАТ','ЭКОЛОГИЯ','ОЗОН','ПЛАСТИК','МУСОР','ОТХОДЫ','ПЕРЕРАБОТКА','ЗАПОВЕДНИК'] },
  { name: 'Физика и химия', group: 'science', words: ['АТОМ','МОЛЕКУЛА','ЭЛЕКТРОН','ПРОТОН','ЭНЕРГИЯ','СИЛА','МАССА','СКОРОСТЬ','МАГНИТ','ТОК','ВОЛЬТ','ВАТТ','ОПЫТ','РЕАКЦИЯ','КИСЛОТА','ЩЕЛОЧЬ','МЕТАЛЛ','ГАЗ','ЖИДКОСТЬ','ПРИЗМА','ЛИНЗА','КРИСТАЛЛ','ВЕЩЕСТВО','ОКСИД'] },
  { name: 'Язык и грамматика', group: 'school', words: ['БУКВА','ЗВУК','СЛОГ','СЛОВО','ФРАЗА','ТЕКСТ','АБЗАЦ','ЗАПЯТАЯ','ВОПРОС','ГЛАГОЛ','МЕСТОИМЕНИЕ','ПАДЕЖ','РОД','ГЛАСНЫЕ','СОГЛАСНЫЕ','АЛФАВИТ','ДИКТАНТ','СОЧИНЕНИЕ','ПРАВИЛО','ОШИБКА','СЛОВАРЬ','ПРЕДЛОГ','СОЮЗ','ПРИСТАВКА','СУФФИКС','ОКОНЧАНИЕ'] },
  { name: 'История', group: 'people', words: ['РЫЦАРЬ','КОРОЛЬ','КОРОЛЕВА','ЦАРЬ','ЗАМОК','КРЕПОСТЬ','МЕЧ','ЩИТ','ДОСПЕХИ','ТРОН','КОРОНА','ДРАКОН','ВОИН','ПОХОД','БИТВА','САМУРАЙ','ГЛАДИАТОР','ВИКИНГ','ЛЕТОПИСЬ','АРХЕОЛОГ','РАСКОПКИ','МУМИЯ','ФАРАОН','МАМОНТ','ДИНОЗАВР','АДЪЮТАНТ'] },
  { name: 'Сказки', group: 'play', words: ['КОЛОБОК','РЕПКА','ТЕРЕМОК','ЗОЛУШКА','БУРАТИНО','ПИНОККИО','РУСАЛКА','ВОЛШЕБНИК','ВОЛШЕБНИЦА','БАБА','ЯГА','КОЩЕЙ','ВАСИЛИСА','ИВАНУШКА','ДЮЙМОВОЧКА','МОРОЗКО','ГНОМ','ЭЛЬФ','ФЕЯ','ВЕДЬМА','ТРОЛЛЬ','ПРИНЦ','ПРИНЦЕССА','КЕНТАВР','СКАЗОЧНИК'] },
  { name: 'Автомобиль и дорога', group: 'trip', words: ['РУЛЬ','ФАРА','КОЛЕСО','ДВИГАТЕЛЬ','БАГАЖНИК','КАПОТ','ТОРМОЗ','БЕНЗИН','СИГНАЛ','ПЕДАЛЬ','САЛОН','КУЗОВ','ШИНА','ДВОРНИК','АККУМУЛЯТОР','ПАРКОВКА','СВЕТОФОР','ПЕРЕКРЕСТОК','ЗАПРАВКА','ШОССЕ','ДОРОГА','ПЕШЕХОД','ТРОТУАР','ЗНАК','ОТЪЕЗД'] },
];

CATS.decode = {
  name: 'Расшифруй слова', desc: 'фигуры и цвета → буквы; найди лишнее слово',
  icon: '🔑', bg: '#ede4f6', fg: '#4a2a6b',
  gen() { return makeDecodeTask(getLvl().id); }
};

const dcUniq = (a) => [...new Set(a)];

const DC_RECENT_KEY = 'dc_recent_mixed', DC_RECENT_KEEP = 2;   // сколько последних заданий 4 уровня помнить
function dcRecentLoad() {
  try { const a = JSON.parse(localStorage.getItem(DC_RECENT_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; }
}
function dcRecentSave(themes, words) {
  try { const a = dcRecentLoad(); a.push({ themes, words }); localStorage.setItem(DC_RECENT_KEY, JSON.stringify(a.slice(-DC_RECENT_KEEP))); } catch (e) {}
}

/* 4 уровень: каждое слово из своей категории; категории и слова из недавних заданий не берём */
function dcPickMixed(level) {
  const L = DC_LEVELS[level];
  const recent = dcRecentLoad();
  const usedThemes = new Set(recent.flatMap(x => x.themes || []));
  const usedWords = new Set(recent.flatMap(x => x.words || []));
  for (let attempt = 0; attempt < 300; attempt++) {
    const relax = attempt >= 200;   // крайний случай: если не набралось, разрешаем повторы
    const themes = shu(DC_THEMES.filter(t => relax || !usedThemes.has(t.name)));
    const chosen = [], cats = [], letters = new Set();
    for (const th of themes) {
      if (chosen.length === L.n) break;
      const opts = th.words.filter(w => w.length >= L.min && w.length <= L.max && !chosen.includes(w)
        && (relax || !usedWords.has(w)) && dcUniq([...letters, ...w]).length <= DC_CELLS);
      if (!opts.length) continue;
      const w = pick(opts);
      chosen.push(w); cats.push(th.name); [...w].forEach(x => letters.add(x));
    }
    if (chosen.length === L.n) {
      dcRecentSave(cats, chosen);
      return { th: { name: 'Разные категории', group: 'mixed' }, chosen, odd: null, cats };
    }
  }
  return { th: { name: 'Разные категории', group: 'mixed' },
    chosen: ['КОТ', 'РОЗА', 'МЯЧ', 'НОТА', 'ЛЕС', 'СЫР', 'ЧАЙ'],
    cats: ['Животные', 'Цветы', 'Спорт', 'Музыка', 'Ландшафт', 'Продукты питания', 'Погода'], odd: null };
}

function dcPickWords(level) {
  const L = DC_LEVELS[level];
  if (L.mixed) return dcPickMixed(level);
  for (let attempt = 0; attempt < 60; attempt++) {
    const relax = attempt >= 40;
    const th = pick(DC_THEMES);
    const wantOdd = Math.random() < L.odd;
    const needMain = Math.max(3, L.n - (wantOdd ? 1 : 0) - (relax ? 1 : 0));
    const pool = shu(th.words.filter(w => w.length >= L.min && w.length <= L.max));
    const chosen = []; const letters = new Set();
    for (const w of pool) {
      if (dcUniq([...letters, ...w]).length > DC_CELLS) continue;
      chosen.push(w); [...w].forEach(x => letters.add(x));
      if (chosen.length === needMain) break;
    }
    if (chosen.length < needMain) continue;
    let odd = null;
    if (wantOdd) {
      const others = shu(DC_THEMES.filter(t => t.group !== th.group).flatMap(t => t.words))
        .filter(w => w.length >= L.min && w.length <= L.max);
      odd = others.find(w => dcUniq([...letters, ...w]).length <= DC_CELLS);
      if (!odd) continue;
    }
    return { th, chosen, odd };
  }
  const th = DC_THEMES[0];
  return { th, chosen: ['МОЛОКО', 'ХЛЕБ', 'МАСЛО', 'СОЛЬ'], odd: null };
}

/* кладёт слово в таблицу подряд (строка/столбец, вперёд/назад); буквы в таблице не повторяются */
function dcLine(grid, where, word) {
  const R = grid.length, C = grid[0].length;
  if (dcUniq([...word]).length !== word.length) return false;
  for (let k = 0; k < 60; k++) {
    const vert = r(2) === 1, span = vert ? R : C;
    if (word.length > span) continue;
    const rev = r(2) === 1, a = r(vert ? C : R), b = r(span - word.length + 1);
    const pos = [...word].map((_, i) => { const j = b + (rev ? word.length - 1 - i : i); return vert ? [j, a] : [a, j]; });
    const ok = pos.every(([y, x], i) => (!grid[y][x] || grid[y][x] === word[i]) && (!where[word[i]] || where[word[i]] === y + ',' + x));
    if (!ok) continue;
    pos.forEach(([y, x], i) => { grid[y][x] = word[i]; where[word[i]] = y + ',' + x; });
    return true;
  }
  return false;
}

/* порядок показа фигур: перестановка индексов букв, не совпадающая с исходным словом */
function dcScramble(w) {
  const idx = [...w].map((_, i) => i);
  if (dcUniq([...w]).length < 2) return idx;
  let p = idx;
  for (let k = 0; k < 30; k++) {
    p = shu(idx);
    if (p.map(i => w[i]).join('') !== w) return p;
  }
  return p;
}

function makeDecodeTask(level) {
  const L = DC_LEVELS[level];
  const picked = dcPickWords(level);
  const { th, chosen, odd } = picked;
  const words = chosen.slice();
  let oddIdx = -1;
  if (odd) { oddIdx = r(words.length + 1); words.splice(oddIdx, 0, odd); }

  const colors = L.shuffleAxes ? shu(DC_COLORS) : DC_COLORS.slice();
  const shapes = L.shuffleAxes ? shu(DC_SHAPES) : DC_SHAPES.slice();

  const need = dcUniq(words.join('').split(''));
  const fill = shu(DC_ALPHABET.filter(c => !need.includes(c))).slice(0, DC_CELLS - need.length);
  const letters = shu([...need, ...fill]);

  const grid = colors.map(() => shapes.map(() => '')), where = {}, lined = [];
  if (L.lines) {
    for (const w of shu(words.filter(w => w.length >= 4 && w.length <= shapes.length))) {
      if (lined.length >= L.lines) break;
      if (dcLine(grid, where, w)) lined.push(w);
    }
  }
  const rest = shu(letters.filter(ch => !where[ch]));
  const cells = grid.map(row => row.map(ch => ch || rest.pop()));
  const map = {};
  cells.forEach((row, ci) => row.forEach((ch, si) => { map[ch] = { c: colors[ci], s: shapes[si] }; }));

  return {
    type: 'decode', level,
    themeName: th.name, showTheme: L.theme, oddOn: L.odd > 0,
    words, odd: oddIdx, scramble: !!L.scramble,
    order: words.map(w => L.scramble ? dcScramble(w) : [...w].map((_, i) => i)),
    colors, shapes, cells, map, lined, cats: picked.cats || null,
    typed: words.map(() => ''), active: 0, sel: -1, checked: false,
  };
}

function dcShapeSvg(c, s, extra) {
  const body = {
    tri: '<polygon points="12,3 22,21 2,21"/>',
    dia: '<polygon points="12,2 22,12 12,22 2,12"/>',
    cir: '<circle cx="12" cy="12" r="9.5"/>',
    inv: '<polygon points="2,3 22,3 12,21"/>',
    sq:  '<rect x="3" y="3" width="18" height="18"/>',
  }[s];
  return `<svg class="dc-sym${extra ? ' ' + extra : ''}" viewBox="0 0 24 24" fill="${DC_FILL[c]}" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" role="img" aria-label="${DC_COLOR_NAME[c] || 'контур'} ${DC_SHAPE_NAME[s]}">${body}</svg>`;
}
function dcBlobSvg(c) {
  return `<svg class="dc-sym dc-blob" viewBox="0 0 24 24" fill="${DC_FILL[c]}" stroke="currentColor" stroke-width="1.2" role="img" aria-label="${DC_COLOR_NAME[c]}"><path d="M4.5 9c1-3.7 6-5.5 9.5-4s6.5 1 6.5 5.2-3 4.3-3.6 7.3-5.2 4.8-8.4 2.6S3.2 14 4.5 9z"/></svg>`;
}

/* рабочая область на весь экран */
let dcFull = false;
(() => {
  const st = document.createElement('style');
  st.textContent = '.dc-work.full{position:fixed;inset:0;z-index:1000;overflow:auto;padding:16px;background:var(--bg,#fff);box-sizing:border-box}';
  document.head.appendChild(st);
})();
function dcRerender() { const t = STATE.curTask; if (t && t.type === 'decode' && document.getElementById('dc-work')) renderDecode(); }
function dcExitFull() {
  if (!dcFull) return;
  dcFull = false;
  try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
}
document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement && dcFull) { dcFull = false; dcRerender(); }
});
addEventListener('resize', () => { if (dcFull) dcRerender(); });

function renderDecode() {
  const t = STATE.curTask, area = document.getElementById('task-area');
  const done = t.checked;
  const allFull = t.words.every((w, i) => t.typed[i].length === w.length);

  const head = `<tr><th></th>${t.shapes.map(s => `<th>${dcShapeSvg('none', s)}</th>`).join('')}</tr>`;
  const body = t.colors.map((c, ci) =>
    `<tr><th>${dcBlobSvg(c)}</th>${t.cells[ci].map(ch => `<td><button type="button" class="dc-cell" data-ch="${ch}"${done ? ' disabled' : ''}>${ch}</button></td>`).join('')}</tr>`
  ).join('');

  const rows = t.words.map((w, i) => {
    const typed = t.typed[i];
    const scr = t.scramble;
    const cols = t.order[i].map((k, p) => {
      const ch = w[k];
      return `<span class="dc-col" style="display:flex;flex-direction:column;align-items:center">${dcShapeSvg(t.map[ch].c, t.map[ch].s)}${scr ? '' : `<span class="dc-slot">${typed[p] || ''}</span>`}</span>`;
    }).join('');
    const ans = scr ? `<span style="display:flex;gap:3px;margin-top:6px">${[...w].map((_, k) => `<span class="dc-slot">${typed[k] || ''}</span>`).join('')}</span>` : '';
    let cls = 'dc-row';
    if (done) cls += typed === w ? ' ok' : ' no';
    else if (i === t.active) cls += ' act';
    if (done && i === t.odd) cls += ' is-odd';
    const oddBtn = t.oddOn
      ? `<button type="button" class="dc-odd${t.sel === i ? ' on' : ''}" data-odd="${i}"${done ? ' disabled' : ''} title="Это слово лишнее">лишнее</button>` : '';
    const fix = done && typed !== w ? `<span class="dc-fix">${w}</span>` : '';
    const style = `background:transparent;${i === t.active && !done ? 'border-width:1px; outline-width:1px; box-shadow:0 0 0 1px var(--amber-bd) inset !important;' : ''}`;
    return `<div class="${cls}" data-row="${i}" style="${style}"><span class="dc-num">${i + 1}.</span><span style="display:flex;flex-direction:column"><span class="dc-syms" style="display:flex;gap:10px;align-items:flex-start">${cols}</span>${ans}</span>${oddBtn}${fix}</div>`;
  }).join('');

  const q = t.scramble
    ? 'Расшифруй буквы по таблице и составь из них слово, затем набирай в правильном порядке.' + (t.oddOn ? ' Лишнее слово отметь, если оно есть.' : '')
    : (t.oddOn ? 'Расшифруй слова. Найди и отметь лишнее слово, если оно есть.' : 'Расшифруй слова по таблице.');
  const theme = t.showTheme ? `<div class="dc-theme">Тема: ${t.themeName}</div>` : '';

  const fullVars = dcFull ? ` style="--dc-cell:${Math.max(40, Math.min(72, Math.floor((innerHeight - 150) / 5) - 6))}px;--dc-slot:34px;--dc-sym:28px"` : '';
  area.innerHTML = `<div id="dc-work" class="dc-work${dcFull ? ' full' : ''}">
    <div class="task-q">${q}</div>
    ${theme}
    <div class="dc-theme"><button type="button" class="btn-sm" id="dc-full">${dcFull ? '⤡ Свернуть' : '⛶ На весь экран'}</button></div>
    <div class="dc"${fullVars}>
      <div class="dc-keywrap"><table class="dc-key" aria-label="Ключ">${head}${body}</table></div>
      <div class="dc-words">${rows}</div>
    </div>
    ${done ? '' : `<div class="dc-actions">
      <button type="button" class="btn-sm" id="dc-back">⌫ Стереть</button>
      <button type="button" class="next-btn" id="dc-check"${allFull ? '' : ' disabled'}>Проверить</button>
    </div>`}
  </div>`;

  document.getElementById('dc-full').onclick = () => {
    dcFull = !dcFull;
    try {
      const de = document.documentElement;
      if (dcFull) { if (de.requestFullscreen) de.requestFullscreen().catch(() => {}); }
      else if (document.fullscreenElement) document.exitFullscreen();
    } catch (e) {}
    renderDecode();
  };

  area.querySelectorAll('.dc-cell').forEach(b => b.onclick = () => dcType(b.dataset.ch));
  area.querySelectorAll('.dc-row').forEach(el => el.onclick = () => { if (!t.checked) { t.active = +el.dataset.row; renderDecode(); } });
  area.querySelectorAll('.dc-odd').forEach(b => b.onclick = e => {
    e.stopPropagation();
    if (t.checked) return;
    t.sel = t.sel === +b.dataset.odd ? -1 : +b.dataset.odd;
    renderDecode();
  });
  const bk = document.getElementById('dc-back'); if (bk) bk.onclick = dcBack;
  const ck = document.getElementById('dc-check'); if (ck) ck.onclick = dcCheck;
}

function dcNextOpen(t, from) {
  for (let k = 1; k <= t.words.length; k++) {
    const j = (from + k) % t.words.length;
    if (t.typed[j].length < t.words[j].length) return j;
  }
  return -1;
}
function dcType(ch) {
  const t = STATE.curTask;
  if (!t || t.type !== 'decode' || t.checked || STATE.answered) return;
  if (t.typed[t.active].length >= t.words[t.active].length) {
    const j = dcNextOpen(t, t.active);
    if (j < 0) return;
    t.active = j;
  }
  t.typed[t.active] += ch;
  if (t.typed[t.active].length >= t.words[t.active].length) {
    const j = dcNextOpen(t, t.active);
    if (j >= 0) t.active = j;
  }
  renderDecode();
}
function dcBack() {
  const t = STATE.curTask;
  if (!t || t.type !== 'decode' || t.checked || STATE.answered) return;
  if (!t.typed[t.active]) {
    for (let k = 1; k < t.words.length; k++) {
      const j = (t.active - k + t.words.length) % t.words.length;
      if (t.typed[j]) { t.active = j; break; }
    }
  }
  t.typed[t.active] = t.typed[t.active].slice(0, -1);
  renderDecode();
}

function dcCheck() {
  const t = STATE.curTask;
  if (!t || t.type !== 'decode' || t.checked || STATE.answered) return;
  if (!t.words.every((w, i) => t.typed[i].length === w.length)) return;
  t.checked = true; STATE.answered = true;
  dcExitFull();
  const wrong = t.words.map((w, i) => t.typed[i] === w ? -1 : i).filter(i => i >= 0);
  const oddOk = !t.oddOn || t.sel === t.odd;
  const ok = wrong.length === 0 && oddOk;
  STATE.scTot++; if (ok) STATE.scOk++;

  const parts = wrong.map(i => `№${i + 1} — ${t.words[i]}`);
  if (!oddOk) parts.push(t.odd >= 0 ? `лишнее слово: №${t.odd + 1} ${t.words[t.odd]}` : 'лишнего слова нет');
  STATE.curTask.explain = (t.cats ? `Категории: ${t.words.map((w, i) => w + ' — ' + t.cats[i]).join('; ')}.` : `Тема набора: ${t.themeName}.`) + (t.oddOn ? (t.odd >= 0 ? ` Лишнее слово — ${t.words[t.odd]}.` : ' Лишнего слова не было.') : '') +
    (t.lined.length ? ` В таблице подряд (в одном ряду или столбце) стояли: ${t.lined.join(', ')}.` : '');
  renderDecode();
  showFb(ok, parts.join('; '));
  updScore();
  document.getElementById('nxt-btn').style.display = 'block';
}

document.addEventListener('keydown', e => {
  const t = STATE.curTask;
  if (!t || t.type !== 'decode' || t.checked || STATE.answered) return;
  const ov = document.getElementById('overlay');
  if (!ov || !ov.classList.contains('open')) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'Backspace') { e.preventDefault(); dcBack(); return; }
  if (e.key === 'Enter') { dcCheck(); return; }
  const ch = (e.key || '').toUpperCase();
  if (ch.length === 1 && t.map[ch]) { e.preventDefault(); dcType(ch); }
});

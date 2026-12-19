const RAW_DATA = [
  ["family", "1. Семья и отношения", [
    ["Blood is thicker than water", "Кровь не водица (родственные узы сильнее всего)", "Семейные связи важнее любых других отношений.", [
      ["relatives help each other in hard times", "родные помогают друг другу в трудные времена"],
      ["brothers forgive each other after an argument", "братья прощают друг друга после ссоры"],
      ["family members always stand together", "члены семьи всегда держатся вместе"],
      ["she spent the holidays with her parents", "она провела праздники с родителями"],
      ["a cousin comes to help without hesitation", "двоюродный брат приходит на помощь без колебаний"]
    ]],
    ["Like father, like son", "Яблоко от яблони недалеко падает (весь в отца)", "Сын похож на отца характером или привычками.", [
      ["both of them love repairing old cars", "оба обожают чинить старые машины"],
      ["he has the same humor as his dad", "у него такое же чувство юмора, как у папы"],
      ["Tom chose the same job as his father", "Том выбрал ту же профессию, что и отец"],
      ["they both wake up at six in the morning", "они оба просыпаются в шесть утра"],
      ["he never gives up on a hard task", "он никогда не сдается перед сложной задачей"]
    ]],
    ["See eye to eye", "Сходиться во взглядах, понимать друг друга", "Быть полностью согласным по какому-то вопросу.", [
      ["parents agree on planning a family trip", "родители едины во мнении о семейной поездке"],
      ["sisters share the same taste in books", "сестры разделяют одни вкусы в книгах"],
      ["two people reach agreement after a calm talk", "два человека приходят к согласию после разговора"],
      ["the whole family supports adopting a pet", "вся семья поддерживает идею завести питомца"],
      ["generations find common ground on values", "поколения находят общий язык в главных ценностях"]
    ]],
    ["Get along like a house on fire", "Быстро подружиться, отлично ладить", "Сразу найти общий язык и стать друзьями.", [
      ["new neighbors start chatting on day one", "новые соседи разговорились с первого дня"],
      ["relatives meet at a wedding and laugh", "родственники встретились на свадьбе и весело общаются"],
      ["siblings share hobbies on weekends", "братья и сестры разделяют хобби на выходных"],
      ["the student connects with the host family", "студент сразу подружился с принимающей семьей"],
      ["two cousins love the same board games", "двоюродные братья любят одни настольные игры"]
    ]],
    ["The apple of someone's eye", "Зеница ока, главный любимчик", "Человек, которого очень сильно любят и кем гордятся.", [
      ["a grandfather shows photos of his granddaughter", "дедушка с гордостью показывает фото внучки"],
      ["parents celebrate every achievement of their child", "родители радуются каждому успеху ребенка"],
      ["the youngest sister gets warm care from all", "младшая сестра окружена заботой близких"],
      ["an aunt brings special gifts for her niece", "тетя привозит особенные подарки для племянницы"],
      ["grandparents spoil their grandkids on holidays", "бабушка с дедушкой балуют внуков по праздникам"]
    ]]
  ]],
  ["friends", "2. Дружба и досуг", [
    ["Hit it off", "Сразу понравиться друг другу, сдружиться", "Мгновенно почувствовать симпатию при встрече.", [
      ["two people meet at a concert and talk", "двое познакомились на концерте и разговорились"],
      ["new classmates like the same films", "новые одноклассники любят одни и те же фильмы"],
      ["teammates find common topics at practice", "игроки команды нашли общие темы на тренировке"],
      ["two travelers start a chat on a train", "два путешественника завели беседу в поезде"],
      ["members of a book club become close friends", "участники книжного клуба стали друзьями"]
    ]],
    ["Through thick and thin", "И в горе, и в радости (в любых обстоятельствах)", "Поддерживать друга несмотря ни на какие трудности.", [
      ["best friends help during hard times", "лучшие друзья выручают в трудные минуты"],
      ["childhood friends keep in touch for years", "друзья детства поддерживают связь годами"],
      ["a loyal friend stays when plans fail", "верный друг остается рядом, когда планы рушатся"],
      ["teammates support each other after losses", "игроки поддерживают друг друга после поражений"],
      ["friends overcome obstacles together", "друзья вместе преодолевают любые преграды"]
    ]],
    ["Paint the town red", "Отлично повеселиться, устроить праздник", "Ярко и весело провести свободное время.", [
      ["friends finish a project and go to a cafe", "друзья закончили проект и пошли в кафе"],
      ["the class celebrates the end of the term", "класс празднует окончание учебной четверти"],
      ["everyone gathers for a birthday party", "все собираются на веселый день рождения"],
      ["old friends meet on Friday evening", "старые друзья встретились в пятницу вечером"],
      ["tourists walk under festive city lights", "туристы гуляют по праздничному вечернему городу"]
    ]],
    ["Break the ice", "Разрядить обстановку, сделать первый шаг", "Снять неловкость в незнакомой компании.", [
      ["the host starts a fun game at the party", "ведущий запускает веселую игру на вечеринке"],
      ["someone asks a good question in a new group", "кто-то задает интересный вопрос в новой компании"],
      ["a warm smile makes strangers feel comfortable", "теплая улыбка помогает незнакомцам освоиться"],
      ["sharing snacks helps guests start talking", "угощения помогают гостям завязать разговор"],
      ["the leader begins the club with a light quiz", "ведущий начинает встречу клуба с легкой викторины"]
    ]],
        ["Birds of a feather", "Одного поля ягоды (люди со схожими интересами)", "Люди с одинаковыми взглядами и увлечениями, которые тянутся друг к другу.", [
      ["friends meet at the park after classes", "друзья встречаются в парке после уроков"],
      ["teenagers play board games at home", "ребята играют в настольные игры дома"],
      ["classmates grab coffee and discuss movies", "одноклассники берут кофе и обсуждают фильмы"],
      ["the group goes skateboarding at the square", "компания катается на скейтах на площади"],
      ["buddies spend Saturday listening to music", "приятели проводят субботу за прослушиванием музыки"]
    ]]
  ]],
  ["studies", "3. Школа и учеба", [
    ["Hit the books", "Усердно учиться, засесть за учебники", "Серьезно приняться за учебу и задания.", [
      ["students prepare for a class presentation", "ученики готовятся к важной презентации"],
      ["she spends the evening reviewing grammar", "она повторяет правила грамматики вечером"],
      ["he turns off his phone to do homework", "он выключает телефон ради домашней работы"],
      ["we go to the library to read articles", "мы идем в библиотеку читать статьи"],
      ["they study on weekends for the Olympiad", "они занимаются на выходных ради олимпиады"]
    ]],
    ["Piece of cake", "Проще простого, пустяковое дело", "Задание, которое выполняется очень легко.", [
      ["she solves the math puzzle in two minutes", "она решает задачу за две минуты"],
      ["the English vocabulary quiz is very easy", "тест по английской лексике совсем легкий"],
      ["he learned the poem without any trouble", "он выучил стихотворение без труда"],
      ["making a simple slide takes ten minutes", "создание простого слайда занимает десять минут"],
      ["with practice, speaking English is effortless", "с практикой говорить по-английски легко"]
    ]],
    ["Learn by heart", "Выучить наизусть", "Запомнить текст или правило дословно.", [
      ["actors memorize lines before the play", "актеры запоминают реплики перед спектаклем"],
      ["students remember irregular verbs", "ученики запоминают неправильные глаголы"],
      ["she knows all the lyrics to her favorite song", "она знает все слова любимой песни"],
      ["he recites the speech without any notes", "он произносит речь без единой подсказки"],
      ["memorizing idioms helps in communication", "запоминание идиом помогает в живом общении"]
    ]],
       ["Rack one's brains", "Ломать голову, напряженно думать", "Усиленно размышлять, пытаясь вспомнить что-то или найти решение.", [
      ["the team gathers to choose a project topic", "команда выбирает тему для проекта"],
      ["students write creative ideas on the board", "ученики записывают идеи на доске"],
      ["we discuss how to design the website", "мы обсуждаем дизайн нового сайта"],
      ["the club plans events for science week", "клуб планирует мероприятия недели науки"],
      ["working together brings an original solution", "совместная работа дает оригинальное решение"]
    ]],
    ["Pass with flying colors", "Блестяще справиться, пройти с отличием", "Успешно завершить сложное испытание или защиту.", [
      ["he defended his project confidently", "он уверенно защитил свой проект"],
      ["she finished the language test with top marks", "она прошла языковой тест на высший балл"],
      ["the team won first place at the contest", "команда заняла первое место на конкурсе"],
      ["after preparation, the talk went smoothly", "после подготовки выступление прошло гладко"],
      ["he answered every question from the jury", "он ответил на каждый вопрос жюри"]
    ]]
  ]],
  ["tech", "4. Технологии и интернет", [
    ["On the same wavelength", "На одной волне", "Думать одинаково и легко понимать друг друга.", [
      ["two programmers agree on the app design", "два программиста договорились о дизайне"],
      ["the designer and developer understand each other", "дизайнер и разработчик понимают друг друга"],
      ["online teammates collaborate smoothly", "участники онлайн-команды слаженно работают"],
      ["they share the same vision for the product", "они разделяют общее видение продукта"],
      ["working together is easy when ideas match", "работать вместе легко, когда идеи совпадают"]
    ]],
    ["Cutting-edge", "Передовой, ультрасовременный", "Самый современный, использующий новейшие технологии.", [
      ["the lab uses modern equipment for tests", "лаборатория использует новейшее оборудование"],
      ["new phones feature advanced camera sensors", "новые смартфоны оснащены передовыми камерами"],
      ["the site uses clean modern web standards", "сайт использует современные веб-стандарты"],
      ["scientists create tools for clean energy", "ученые создают решения для чистой энергетики"],
      ["digital classrooms make learning engaging", "цифровые классы делают обучение увлекательным"]
    ]],
    ["Pull the plug", "Прекратить проект, отключить от сети", "Остановить работу над проектом или выключить прибор.", [
      ["developers stopped supporting the old app", "разработчики закрыли поддержку старого приложения"],
      ["he unplugged his PC before the storm", "он отключил компьютер от сети перед грозой"],
      ["the company canceled the costly experiment", "компания свернула дорогой эксперимент"],
      ["we turned off gadgets for the weekend", "мы выключили гаджеты на выходные"],
      ["the old server was shut down after ten years", "старый сервер отключили спустя десять лет"]
    ]],
       ["Reinvent the wheel", "Изобретать велосипед", "Тратить время на создание того, что уже давно придумано и работает.", [
      ["she searches for English idioms online", "она ищет английские идиомы в интернете"],
      ["he reads science blogs in his free time", "он читает научные блоги в свободное время"],
      ["students look up facts for their report", "ученики ищут факты для своего доклада"],
      ["we compare travel routes on websites", "мы сравниваем маршруты на разных сайтах"],
      ["browsing platforms helps learn new skills", "образовательные платформы помогают учить новое"]
    ]],
    ["Rocket science", "Высшая математика, нечто сверхсложное", "Что-то очень трудное для понимания.", [
      ["setting up a basic site takes a few steps", "настройка базового сайта занимает пару шагов"],
      ["anyone can learn this app in five minutes", "любой освоит это приложение за пять минут"],
      ["understanding the quiz rules is simple", "понять правила викторины совсем просто"],
      ["organizing files requires basic skills", "раскладывание файлов требует базовых навыков"],
      ["with examples, grammar becomes easier", "с примерами грамматика становится намного проще"]
    ]]
  ]],
  ["nature", "5. Природа и экология", [
    ["A drop in the ocean", "Капля в море", "Ничтожно малое количество по сравнению с нужным.", [
      ["picking up one bottle is small, yet matters", "поднять одну бутылку — мелочь, но это важно"],
      ["one donation is tiny compared to the fund", "один взнос мал по сравнению со всем фондом"],
      ["planting five trees is just the beginning", "посадка пяти деревьев — лишь начало дела"],
      ["saving a cup of water builds a good habit", "экономия стакана воды формирует привычку"],
      ["small steps together create big change", "маленькие шаги вместе создают большие перемены"]
    ]],
    ["Under the weather", "Плохо себя чувствовать, недомогать", "Испытывать легкое недомогание или усталость.", [
      ["she stayed home with tea on a rainy day", "она осталась дома с чаем в дождливый день"],
      ["sudden weather changes make people tired", "резкие перемены погоды вызывают усталость"],
      ["he skipped practice to get some rest", "он пропустил тренировку, чтобы отдохнуть"],
      ["getting enough sleep helps when tired", "полноценный сон помогает при упадке сил"],
      ["she postponed the walk until feeling better", "она отложила прогулку до улучшения самочувствия"]
    ]],
    ["Beat around the bush", "Ходить вокруг да около", "Избегать прямого ответа, говорить намеками.", [
      ["tell me directly what happened on the trip", "скажи прямо, что произошло в поездке"],
      ["he hesitated before admitting his mistake", "он мялся, прежде чем признать ошибку"],
      ["clear talk saves everyone's time", "прямой разговор экономит общее время"],
      ["she finally got to the point of the story", "она наконец-то перешла к сути рассказа"],
      ["honest answers are better than excuses", "честные ответы лучше долгих отговорок"]
    ]],
    ["A breath of fresh air", "Глоток свежего воздуха (нечто освежающее)", "Что-то новое, приятное, вносящее разнообразие.", [
      ["walking in the forest clears your mind", "прогулка в лесу освежает мысли"],
      ["the new design makes the site look lively", "новый дизайн делает сайт живым"],
      ["a weekend by Lake Baikal restores energy", "выходные на Байкале восстанавливают силы"],
      ["her creative idea inspired the whole class", "ее творческая идея вдохновила весь класс"],
      ["changing routine brings bright emotions", "смена обстановки приносит яркие эмоции"]
    ]],
       ["The tip of the iceberg", "Лишь верхушка айсберга", "Малая видимая часть гораздо более крупной проблемы или явления.", [
      ["students organize paper recycling at school", "ученики собирают макулатуру в школе"],
      ["reusable bottles reduce plastic waste", "многоразовые бутылки сокращают пластик"],
      ["families switch to energy-saving lamps", "семьи переходят на экономные лампы"],
      ["riding bicycles keeps city air cleaner", "поездки на велосипеде сохраняют воздух чище"],
      ["volunteers plant trees every spring", "волонтеры сажают деревья каждую весну"]
    ]]
  ]],
  ["travel", "6. Путешествия и транспорт", [
    ["Hit the road", "Отправляться в путь, трогаться в дорогу", "Начать поездку или путешествие.", [
      ["we packed backpacks early in the morning", "мы собрали рюкзаки ранним утром"],
      ["the family got into the car for a trip", "семья села в машину для путешествия"],
      ["travelers check tickets before leaving", "путешественники проверяют билеты перед выходом"],
      ["starting at sunrise avoids traffic jams", "выезд на рассвете помогает избежать пробок"],
      ["they waved goodbye and drove to the mountains", "они помахали на прощание и поехали в горы"]
    ]],
        ["Have itchy feet", "Иметь страсть к путешествиям, не сидеть на месте", "Испытывать сильное желание отправиться в поездку и увидеть новые места.", [
      ["she took one small backpack for the weekend", "она взяла один рюкзак на выходные"],
      ["no heavy bags makes catching trains fast", "без тяжелых сумок проще успевать на поезда"],
      ["hikers pack only essential gear", "туристы берут только нужное снаряжение"],
      ["you save airport time with hand luggage", "вы экономите время в аэропорту с ручной кладью"],
      ["walking is pleasant without heavy suitcases", "гулять по городу приятно без чемоданов"]
    ]],
    ["Off the beaten track", "Вдали от проторенных дорог, в нетуристическом месте", "В тихом, малоизвестном месте.", [
      ["they found a quiet village near the lake", "они нашли тихую деревню у озера"],
      ["hidden trails offer amazing views", "скрытые тропы открывают потрясающие виды"],
      ["local cafes serve homemade food", "местные кафе подают домашнюю еду"],
      ["explorers visit peaceful nature reserves", "исследователи любят тихие заповедники"],
      ["avoiding crowded resorts is relaxing", "отдых вдали от курортов позволяет расслабиться"]
    ]],
    ["In the same boat", "В одной лодке (в одинаковом положении)", "Находиться в одинаковой ситуации с другими.", [
      ["passengers waited for the delayed flight", "пассажиры вместе ждали задержанный рейс"],
      ["tourists without umbrellas got caught in rain", "туристы без зонтов попали под дождь"],
      ["newcomers help each other in a new city", "приезжие помогают друг другу в новом городе"],
      ["everyone on the bus took the detour", "всем в автобусе пришлось ехать в объезд"],
      ["shared challenges bring travelers closer", "общие трудности сближают путешественников"]
    ]],
    ["Call it a day", "Завершить дела на сегодня, сделать привал", "Закончить путь или работу на сегодня и отдохнуть.", [
      ["after twenty kilometers, hikers set up camp", "пройдя двадцать километров, туристы разбили лагерь"],
      ["they visited five museums and went to rest", "они посетили пять музеев и пошли отдыхать"],
      ["the driver parked the car for the night", "водитель припарковал машину на ночь"],
      ["we finished exploring the town at sunset", "мы закончили прогулку по городу на закате"],
      ["good rest prepares you for tomorrow", "хороший отдых готовит к завтрашнему дню"]
    ]]
  ]],
  ["money", "7. Деньги и бюджет", [
    ["Cost an arm and a leg", "Стоить баснословных денег, влетать в копеечку", "Быть чрезвычайно дорогим.", [
      ["last-minute plane tickets are very expensive", "авиабилеты в последний момент стоят очень дорого"],
      ["rare vintage guitars have a huge price tag", "редкие гитары имеют огромный ценник"],
      ["renting a flat in the center is pricey", "аренда квартиры в центре стоит дорого"],
      ["fixing a flagship screen takes big savings", "ремонт экрана флагмана требует больших трат"],
      ["designer winter coats are often overpriced", "дизайнерские пальто часто стоят слишком дорого"]
    ]],
    ["Save for a rainy day", "Откладывать на черный день (про запас)", "Копить деньги на непредвиденные расходы.", [
      ["he puts aside pocket money every month", "он откладывает карманные деньги каждый месяц"],
      ["an emergency fund gives peace of mind", "финансовая подушка дает спокойствие"],
      ["she saved birthday money for a laptop", "она отложила подаренные деньги на ноутбук"],
      ["planning a budget teaches responsibility", "планирование бюджета учит ответственности"],
      ["unexpected repairs are easy with savings", "с накоплениями легко оплатить внезапный ремонт"]
    ]],
    ["Make ends meet", "Сводить концы с концами", "Распределять бюджет так, чтобы хватало на необходимое.", [
      ["students learn to plan grocery shopping", "студенты учатся планировать покупки продуктов"],
      ["cooking at home saves money every week", "готовка дома помогает экономить каждую неделю"],
      ["tracking expenses prevents overspending", "учет расходов защищает от лишних трат"],
      ["comparing prices keeps the budget balanced", "сравнение цен помогает держать баланс бюджета"],
      ["a summer job helps cover personal wishes", "летняя подработка помогает оплачивать желания"]
    ]],
    ["Tighten one's belt", "Затянуть пояса (сократить расходы)", "Тратить меньше денег ради экономии.", [
      ["they skipped cafes while saving for a trip", "они отказались от кафе, пока копили на поездку"],
      ["canceling unused subscriptions saves money", "отмена ненужных подписок экономит деньги"],
      ["buying clothes on sales is a smart habit", "покупка одежды на распродажах — разумная привычка"],
      ["he decided to save up for a new bicycle", "он решил подкопить на новый велосипед"],
      ["focusing on priorities helps reach goals", "фокус на приоритетах помогает достигать целей"]
    ]],
    ["Worth every penny", "Стоит каждой копейки", "Вещь или опыт, полностью оправдывающие цену.", [
      ["comfortable hiking boots lasted five years", "удобные треккинговые ботинки прослужили пять лет"],
      ["the language course gave amazing results", "языковой курс дал потрясающие результаты"],
      ["the mountain trip left great memories", "поездка в горы оставила отличные воспоминания"],
      ["a reliable laptop makes studying effortless", "надежный ноутбук делает учебу легкой"],
      ["good headphones help focus anywhere", "хорошие наушники помогают сосредоточиться"]
    ]]
  ]]
];

const IDIOMS_DATA = {};
const SUBJECTS = [
  ["My friend Alex", "Мой друг Алекс"],
  ["Sarah", "Сара"],
  ["Our group", "Наша группа"],
  ["My brother", "Мой брат"],
  ["Everyone", "Каждый"]
];
const TEMPLATES = [
  [(s, c) => `${s} noticed that ${c} — `, (s, c) => `${s} заметил(а), что ${c} — `],
  [(s, c) => `Yesterday ${s.toLowerCase()} said: "${c}", meaning `, (s, c) => `Вчера ${s.toLowerCase()} сказал(а): «${c}», то есть `],
  [(s, c) => `Whenever ${c}, people say: `, (s, c) => `Всякий раз, когда ${c}, говорят: `],
  [(s, c) => `It is clear when ${c}: `, (s, c) => `Очевидно, когда ${c}: `],
  [(s, c) => `${s} shared a story where ${c} — `, (s, c) => `${s} рассказал(а) историю, где ${c} — `],
  [(s, c) => `In daily life, ${c} — truly, `, (s, c) => `В жизни ${c} — поистине, `],
  [(s, c) => `Look at how ${c} — `, (s, c) => `Посмотри, как ${c} — `],
  [(s, c) => `Even ${s.toLowerCase()} agreed that ${c}: `, (s, c) => `Даже ${s.toLowerCase()} согласился(ась), что ${c}: `],
  [(s, c) => `During our talk, ${s.toLowerCase()} noted that ${c} — `, (s, c) => `В разговоре ${s.toLowerCase()} отметил(а), что ${c} — `],
  [(s, c) => `A great example is when ${c}: `, (s, c) => `Отличный пример — когда ${c}: `]
];

RAW_DATA.forEach(([id, title, idioms]) => {
  IDIOMS_DATA[id] = {
    title,
    idioms: idioms.map(([phrase, translation, definition, contexts]) => {
      const examples = [];
      for (let t = 0; t < TEMPLATES.length; t++) {
        for (let c = 0; c < contexts.length; c++) {
          const s = SUBJECTS[(t + c) % SUBJECTS.length];
          examples.push({
            en: TEMPLATES[t][0](s[0], contexts[c][0]) + `"${phrase}".`,
            ru: TEMPLATES[t][1](s[1], contexts[c][1]) + `«${translation.split(" (")[0]}».`
          });
        }
      }
      return { phrase, translation, definition, examples };
    })
  };
});

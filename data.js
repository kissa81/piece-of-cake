const IDIOMS_DATA = {
    family: {
        title: "1. Семья и отношения",
        idioms: [
            {
                phrase: "Blood is thicker than water",
                translation: "Кровь не водица (родственные узы сильнее всего)",
                definition: "Семейные отношения и обязанности перед близкими важнее любых других связей.",
                examples: [
                    { en: "I always support my brother because blood is thicker than water.", ru: "Я всегда поддерживаю брата, потому что родственные узы сильнее всего." },
                    { en: "Even after a big argument, they forgave each other — blood is thicker than water.", ru: "Даже после крупной ссоры они простили друг друга — кровь не водица." },
                    { en: "She chose to spend holidays with her parents, proving that blood is thicker than water.", ru: "Она решила провести праздники с родителями, доказав, что семья важнее всего." },
                    { en: "Friends may come and go, but blood is thicker than water.", ru: "Друзья приходят и уходят, но родные остаются навсегда." },
                    { en: "He lent money to his cousin without hesitation; after all, blood is thicker than water.", ru: "Он без колебаний одолжил деньги двоюродному брату; в конце концов, кровь не водица." },
                    { en: "When you are in trouble, you realize that blood is thicker than water.", ru: "Когда попадаешь в беду, понимаешь, что родные ближе всех." },
                    { en: "My aunt moved closer to help with the baby because blood is thicker than water.", ru: "Моя тетя переехала поближе, чтобы помочь с ребенком, ведь семья на первом месте." },
                    { en: "They defended their sister in front of everyone — blood is thicker than water.", ru: "Они защитили сестру перед всеми — родственная связь сильнее всего." },
                    { en: "Despite living in different countries, they stay close; blood is thicker than water.", ru: "Несмотря на жизнь в разных странах, они остаются близки; кровь не водица." },
                    { en: "He canceled his trip to visit his sick grandfather, showing blood is thicker than water.", ru: "Он отменил поездку, чтобы навестить больного дедушку, показав, что семья главнее." },
                    { en: "In our family, we always stick together because blood is thicker than water.", ru: "В нашей семье мы всегда держимся вместе, ведь кровь не водица." },
                    { en: "She gave up her weekend plans to help her mom move; blood is thicker than water.", ru: "Она отказалась от планов на выходные, чтобы помочь маме с переездом; семья важнее." },
                    { en: "No matter how busy he is, he calls his parents every Sunday — blood is thicker than water.", ru: "Как бы он ни был занят, он звонит родителям каждое воскресенье — родные прежде всего." },
                    { en: "They settled the dispute peacefully because blood is thicker than water.", ru: "Они мирно уладили спор, потому что родственные узы сильнее обид." },
                    { en: "My cousin took my side during the debate; truly, blood is thicker than water.", ru: "Мой кузен встал на мою сторону во время спора; поистине, кровь не водица." },
                    { en: "Even though they rarely meet, they trust each other completely — blood is thicker than water.", ru: "Хотя они редко видятся, они полностью доверяют друг другу — родство сильнее всего." },
                    { en: "He left the party early to pick up his sister from the airport; blood is thicker than water.", ru: "Он ушел с вечеринки пораньше, чтобы встретить сестру в аэропорту; семья важнее." },
                    { en: "Our grandmother always reminds us that blood is thicker than water.", ru: "Наша бабушка всегда напоминает нам, что родственные связи превыше всего." },
                    { en: "She shared her prize with her twin brother because blood is thicker than water.", ru: "Она разделила приз с братом-близнецом, потому что кровь не водица." },
                    { en: "When the business faced difficulties, his uncle stepped in to help — blood is thicker than water.", ru: "Когда у бизнеса возникли трудности, дядя пришел на помощь — родня не бросит." },
                    { en: "You shouldn't betray your family for strangers; blood is thicker than water.", ru: "Не стоит предавать семью ради чужих людей; кровь не водица." },
                    { en: "He stood by his father throughout the crisis, proving blood is thicker than water.", ru: "Он поддерживал отца на протяжении всего кризиса, доказывая, что семья важнее всего." },
                    { en: "They postponed the meeting for a family wedding because blood is thicker than water.", ru: "Они перенесли встречу ради семейной свадьбы, ведь родственные узы на первом месте." },
                    { en: "My sister always knows how to cheer me up — blood is thicker than water.", ru: "Моя сестра всегда знает, как меня подбодрить — родная душа." },
                    { en: "Although they have different views, they respect each other; blood is thicker than water.", ru: "Хотя у них разные взгляды, они уважают друг друга; семья остается семьей." },
                    { en: "He donated blood to save his nephew, showing that blood is thicker than water.", ru: "Он сдал кровь, чтобы спасти племянника, доказав, что родство превыше всего." },
                    { en: "In hard times, you can always count on relatives — blood is thicker than water.", ru: "В трудные времена всегда можно рассчитывать на родных — кровь не водица." },
                    { en: "She defended her brother's reputation fiercely because blood is thicker than water.", ru: "Она яростно защищала репутацию брата, потому что семья на первом месте." },
                    { en: "They united to solve the problem together; after all, blood is thicker than water.", ru: "Они объединились, чтобы вместе решить проблему; в конце концов, они одна семья." },
                    { en: "He chose to work in the family company rather than abroad — blood is thicker than water.", ru: "Он предпочел работать в семейной компании, а не за границей — родные ближе." },
                    { en: "Even when we disagree, I know my parents love me; blood is thicker than water.", ru: "Даже когда мы не согласны, я знаю, что родители любят меня; кровь не водица." },
                    { en: "She traveled across the country for her sister's graduation — blood is thicker than water.", ru: "Она проехала через всю страну ради выпускного сестры — родственные узы важнее всего." },
                    { en: "My brother always covers for me when I'm late; blood is thicker than water.", ru: "Брат всегда прикрывает меня, когда я опаздываю; кровь не водица." },
                    { en: "They forgave him quickly because he is family and blood is thicker than water.", ru: "Они быстро простили его, потому что он член семьи, а родство сильнее всего." },
                    { en: "He refused to speak badly about his cousin — blood is thicker than water.", ru: "Он отказался говорить плохо о своем двоюродном брате — родных не предают." },
                    { en: "Whenever I need honest advice, I ask my mom; blood is thicker than water.", ru: "Когда мне нужен честный совет, я спрашиваю маму; ближе родных никого нет." },
                    { en: "The brothers reconciled after years of silence, proving blood is thicker than water.", ru: "Братья помирились после долгих лет молчания, доказав, что кровь не водица." },
                    { en: "She gave her last piece of cake to her little brother — blood is thicker than water.", ru: "Она отдала последний кусок торта младшему брату — родная кровь." },
                    { en: "We celebrate every birthday together because blood is thicker than water.", ru: "Мы празднуем каждый день рождения вместе, потому что семья — это главное." },
                    { en: "He took responsibility for his younger sister's safety — blood is thicker than water.", ru: "Он взял на себя ответственность за безопасность младшей сестры — родство обязывает." },
                    { en: "Despite the distance, their bond remains unbreakable; blood is thicker than water.", ru: "Несмотря на расстояние, их связь остается нерушимой; кровь не водица." },
                    { en: "She supported her husband's dream when no one else did — blood is thicker than water.", ru: "Она поддержала мечту мужа, когда никто другой не верил — семья всегда рядом." },
                    { en: "My uncle taught me how to drive for free; blood is thicker than water.", ru: "Дядя научил меня водить машину бесплатно; родные всегда помогут." },
                    { en: "They kept the secret within the family because blood is thicker than water.", ru: "Они сохранили тайну внутри семьи, потому что родственные узы сильнее всего." },
                    { en: "He always puts his children's needs first — blood is thicker than water.", ru: "Он всегда ставит потребности детей на первое место — семья превыше всего." },
                    { en: "After the storm, the whole family came to repair the roof; blood is thicker than water.", ru: "После урагана вся семья приехала чинить крышу; кровь не водица." },
                    { en: "She felt safe knowing her older brother was nearby — blood is thicker than water.", ru: "Она чувствовала себя в безопасности, зная, что старший брат рядом — родная защита." },
                    { en: "Even in tough competition, the sisters cheered for each other; blood is thicker than water.", ru: "Даже в жесткой конкуренции сестры болели друг за друга; родство сильнее соперничества." },
                    { en: "He returned to his hometown to take care of his parents — blood is thicker than water.", ru: "Он вернулся в родной город, чтобы заботиться о родителях — кровь не водица." },
                                        { en: "parents celebrate every small achievement of their child", enCap: "Parents celebrate every small achievement of their child", ru: "родители радуются каждому маленькому успеху ребенка", ruCap: "Родители радуются каждому маленькому успеху ребенка" },
                    { en: "the youngest sister receives warm care from everyone", enCap: "The youngest sister receives warm care from everyone", ru: "младшая сестра окружена теплой заботой всех близких", ruCap: "Младшая сестра окружена теплой заботой всех близких" },
                    { en: "an aunt always brings special gifts for her niece", enCap: "An aunt always brings special gifts for her niece", ru: "тетя всегда привозит особенные подарки для племянницы", ruCap: "Тетя всегда привозит особенные подарки для племянницы" },
                    { en: "grandparents spoil their grandchildren on holidays", enCap: "Grandparents spoil their grandchildren on holidays", ru: "бабушка с дедушкой балуют внуков по праздникам", ruCap: "Бабушка с дедушкой балуют внуков по праздникам" }
                ])
            }
        ]
    },
    friends: {
        title: "2. Дружба и досуг",
        idioms: [
            {
                phrase: "Hit it off",
                translation: "Сразу понравиться друг другу, сдружиться",
                definition: "Мгновенно почувствовать симпатию и легко начать общаться при первой встрече.",
                examples: build50Examples("we hit it off right away", "мы сразу сдружились", [
                    { en: "two people meet at a concert and talk for hours", enCap: "Two people meet at a concert and talk for hours", ru: "двое познакомились на концерте и проговорили часами", ruCap: "Двое познакомились на концерте и проговорили часами" },
                    { en: "new classmates discover they like the same films", enCap: "New classmates discover they like the same films", ru: "новые одноклассники узнали, что любят одни фильмы", ruCap: "Новые одноклассники узнали, что любят одни фильмы" },
                    { en: "teammates quickly find common topics at practice", enCap: "Teammates quickly find common topics at practice", ru: "товарищи по команде быстро нашли общие темы на тренировке", ruCap: "Товарищи по команде быстро нашли общие темы на тренировке" },
                    { en: "two travelers start a friendly chat on a train", enCap: "Two travelers start a friendly chat on a train", ru: "два путешественника завели дружескую беседу в поезде", ruCap: "Два путешественника завели дружескую беседу в поезде" },
                    { en: "members of a book club become close friends", enCap: "Members of a book club become close friends", ru: "участники книжного клуба стали близкими друзьями", ruCap: "Участники книжного клуба стали близкими друзьями" }
                ])
            },
            {
                phrase: "Through thick and thin",
                translation: "И в горе, и в радости (в любых обстоятельствах)",
                definition: "Поддерживать друга несмотря ни на какие трудности и перемены.",
                examples: build50Examples("true friends stay together through thick and thin", "настоящие друзья вместе в любых обстоятельствах", [
                    { en: "best friends help each other during hard times", enCap: "Best friends help each other during hard times", ru: "лучшие друзья выручают друг друга в трудные минуты", ruCap: "Лучшие друзья выручают друг друга в трудные минуты" },
                    { en: "childhood friends keep in touch for decades", enCap: "Childhood friends keep in touch for decades", ru: "друзья детства поддерживают связь десятилетиями", ruCap: "Друзья детства поддерживают связь десятилетиями" },
                    { en: "a loyal friend stands by you when plans fail", enCap: "A loyal friend stands by you when plans fail", ru: "верный друг остается рядом, когда планы рушатся", ruCap: "Верный друг остается рядом, когда планы рушатся" },
                    { en: "teammates support each other after both wins and losses", enCap: "Teammates support each other after both wins and losses", ru: "игроки поддерживают друг друга и после побед, и после поражений", ruCap: "Игроки поддерживают друг друга и после побед, и после поражений" },
                    { en: "friends celebrate successes and overcome obstacles together", enCap: "Friends celebrate successes and overcome obstacles together", ru: "друзья вместе празднуют успехи и преодолевают преграды", ruCap: "Друзья вместе празднуют успехи и преодолевают преграды" }
                ])
            },
            {
                phrase: "Paint the town red",
                translation: "Отлично повеселиться, устроить праздник",
                definition: "Ярко и весело провести свободное время, сходить на вечеринку или праздник.",
                examples: build50Examples("we decided to paint the town red", "мы решили отлично повеселиться", [
                    { en: "friends finish a big project and go to a cafe", enCap: "Friends finish a big project and go to a cafe", ru: "друзья закончили большой проект и пошли в кафе", ruCap: "Друзья закончили большой проект и пошли в кафе" },
                    { en: "the class celebrates the end of the school year", enCap: "The class celebrates the end of the school year", ru: "класс празднует окончание учебного года", ruCap: "Класс празднует окончание учебного года" },
                    { en: "everyone gathers for a lively birthday party", enCap: "Everyone gathers for a lively birthday party", ru: "все собираются на веселую вечеринку ко дню рождения", ruCap: "Все собираются на веселую вечеринку ко дню рождения" },
                    { en: "old friends meet after a long break on Friday evening", enCap: "Old friends meet after a long break on Friday evening", ru: "старые друзья встретились после долгой разлуки в пятницу вечером", ruCap: "Старые друзья встретились после долгой разлуки в пятницу вечером" },
                    { en: "tourists explore the festive city lights at night", enCap: "Tourists explore the festive city lights at night", ru: "туристы гуляют по праздничному вечернему городу", ruCap: "Туристы гуляют по праздничному вечернему городу" }
                ])
            },
            {
                phrase: "Break the ice",
                translation: "Разрядить обстановку, сделать первый шаг в общении",
                definition: "Снять неловкость в незнакомой компании и начать непринужденный разговор.",
                examples: build50Examples("a good joke helps break the ice", "хорошая шутка помогает разрядить обстановку", [
                    { en: "the host organizes a fun game at the start of the party", enCap: "The host organizes a fun game at the start of the party", ru: "ведущий проводит веселую игру в начале вечеринки", ruCap: "Ведущий проводит веселую игру в начале вечеринки" },
                    { en: "someone asks an interesting question in a new group", enCap: "Someone asks an interesting question in a new group", ru: "кто-то задает интересный вопрос в новой компании", ruCap: "Кто-то задает интересный вопрос в новой компании" },
                    { en: "a warm smile makes strangers feel comfortable", enCap: "A warm smile makes strangers feel comfortable", ru: "теплая улыбка помогает незнакомцам почувствовать себя уютно", ruCap: "Теплая улыбка помогает незнакомцам почувствовать себя уютно" },
                    { en: "sharing snacks helps guests start talking", enCap: "Sharing snacks helps guests start talking", ru: "угощения помогают гостям завязать разговор", ruCap: "Угощения помогают гостям завязать разговор" },
                    { en: "the teacher begins the club meeting with a light quiz", enCap: "The teacher begins the club meeting with a light quiz", ru: "руководитель начинает встречу клуба с легкой викторины", ruCap: "Руководитель начинает встречу клуба с легкой викторины" }
                ])
            },
            {
                phrase: "Hang out",
                translation: "Проводить время вместе, тусоваться",
                definition: "Непринужденно отдыхать и общаться с друзьями в свободное время.",
                examples: build50Examples("we love to hang out on weekends", "мы любим проводить время вместе по выходным", [
                    { en: "friends meet at the park after classes", enCap: "Friends meet at the park after classes", ru: "друзья встречаются в парке после уроков", ruCap: "Друзья встречаются в парке после уроков" },
                    { en: "teenagers play board games at someone's house", enCap: "Teenagers play board games at someone's house", ru: "ребята играют в настольные игры у кого-нибудь дома", ruCap: "Ребята играют в настольные игры у кого-нибудь дома" },
                    { en: "classmates grab coffee and chat about movies", enCap: "Classmates grab coffee and chat about movies", ru: "одноклассники берут кофе и болтают о фильмах", ruCap: "Одноклассники берут кофе и болтают о фильмах" },
                    { en: "the group goes skateboarding at the local square", enCap: "The group goes skateboarding at the local square", ru: "компания катается на скейтах на местной площади", ruCap: "Компания катается на скейтах на местной площади" },
                    { en: "old buddies spend Saturday afternoon listening to music", enCap: "Old buddies spend Saturday afternoon listening to music", ru: "старые приятели проводят субботний день за прослушиванием музыки", ruCap: "Старые приятели проводят субботний день за прослушиванием музыки" }
                ])
            }
        ]
    },
    tech: {
        title: "4. Технологии и интернет",
        idioms: [
            {
                phrase: "On the same wavelength",
                translation: "На одной волне",
                definition: "Думать одинаково и легко понимать друг друга.",
                examples: build50Examples("we are on the same wavelength", "мы на одной волне", [
                    { en: "two programmers agree on the app design", enCap: "Two programmers agree on the app design", ru: "два программиста договорились о дизайне", ruCap: "Два программиста договорились о дизайне" },
                    { en: "the designer and developer understand each other", enCap: "The designer and developer understand each other", ru: "дизайнер и разработчик понимают друг друга", ruCap: "Дизайнер и разработчик понимают друг друга" },
                    { en: "online teammates collaborate smoothly", enCap: "Online teammates collaborate smoothly", ru: "участники онлайн-команды слаженно работают", ruCap: "Участники онлайн-команды слаженно работают" },
                    { en: "they share the same vision for the product", enCap: "They share the same vision for the product", ru: "они разделяют общее видение продукта", ruCap: "Они разделяют общее видение продукта" },
                    { en: "working together is easy when ideas match", enCap: "Working together is easy when ideas match", ru: "работать вместе легко, когда идеи совпадают", ruCap: "Работать вместе легко, когда идеи совпадают" }
                ])
            },
            {
                phrase: "Cutting-edge",
                translation: "Передовой, ультрасовременный",
                definition: "Самый современный, использующий новейшие технологии.",
                examples: build50Examples("this is cutting-edge technology", "это передовая технология", [
                    { en: "the laboratory uses modern equipment", enCap: "The laboratory uses modern equipment", ru: "лаборатория использует современное оборудование", ruCap: "Лаборатория использует современное оборудование" },
                    { en: "new smartphones feature advanced sensors", enCap: "New smartphones feature advanced sensors", ru: "новые смартфоны оснащены передовыми сенсорами", ruCap: "Новые смартфоны оснащены передовыми сенсорами" },
                    { en: "the website uses modern web standards", enCap: "The website uses modern web standards", ru: "сайт использует современные веб-стандарты", ruCap: "Сайт использует современные веб-стандарты" },
                    { en: "scientists develop tools for clean energy", enCap: "Scientists develop tools for clean energy", ru: "ученые создают решения для чистой энергетики", ruCap: "Ученые создают решения для чистой энергетики" },
                    { en: "digital classrooms make learning engaging", enCap: "Digital classrooms make learning engaging", ru: "цифровые классы делают обучение увлекательным", ruCap: "Цифровые классы делают обучение увлекательным" }
                ])
            },
            {
                phrase: "Pull the plug",
                translation: "Прекратить проект, отключить от сети",
                definition: "Остановить работу над проектом или выключить устройство.",
                examples: build50Examples("they decided to pull the plug", "они решили остановить проект", [
                    { en: "developers stopped supporting the old app", enCap: "Developers stopped supporting the old app", ru: "разработчики прекратили поддержку старого приложения", ruCap: "Разработчики прекратили поддержку старого приложения" },
                    { en: "he unplugged his computer before the storm", enCap: "He unplugged his computer before the storm", ru: "он отключил компьютер перед грозой", ruCap: "Он отключил компьютер перед грозой" },
                    { en: "the company canceled the experiment", enCap: "The company canceled the experiment", ru: "компания свернула эксперимент", ruCap: "Компания свернула эксперимент" },
                    { en: "we turned off gadgets for the weekend", enCap: "We turned off gadgets for the weekend", ru: "мы выключили гаджеты на выходные", ruCap: "Мы выключили гаджеты на выходные" },
                    { en: "the old server was finally shut down", enCap: "The old server was finally shut down", ru: "старый сервер наконец отключили", ruCap: "Старый сервер наконец отключили" }
                ])
            },
            {
                phrase: "Surf the net",
                translation: "Искать информацию в интернете, сидеть в сети",
                definition: "Просматривать веб-страницы и искать материалы онлайн.",
                examples: build50Examples("people surf the net every day", "люди сидят в интернете каждый день", [
                    { en: "she searches for English idioms online", enCap: "She searches for English idioms online", ru: "она ищет английские идиомы в сети", ruCap: "Она ищет английские идиомы в сети" },
                    { en: "he reads science blogs in his free time", enCap: "He reads science blogs in his free time", ru: "он читает научные блоги в свободное время", ruCap: "Он читает научные блоги в свободное время" },
                    { en: "students look up facts for their report", enCap: "Students look up facts for their report", ru: "ученики ищут факты для доклада", ruCap: "Ученики ищут факты для доклада" },
                    { en: "we compare travel routes on websites", enCap: "We compare travel routes on websites", ru: "мы сравниваем маршруты на сайтах", ruCap: "Мы сравниваем маршруты на сайтах" },
                    { en: "browsing platforms helps learn new skills", enCap: "Browsing platforms helps learn new skills", ru: "просмотр платформ помогает осваивать навыки", ruCap: "Просмотр платформ помогает осваивать навыки" }
                ])
            },
            {
                phrase: "Rocket science",
                translation: "Высшая математика, нечто сверхсложное",
                definition: "Что-то очень трудное для понимания.",
                examples: build50Examples("coding a simple page is not rocket science", "создать страницу — не высшая математика", [
                    { en: "setting up a website takes a few steps", enCap: "Setting up a website takes a few steps", ru: "настройка сайта занимает пару шагов", ruCap: "Настройка сайта занимает пару шагов" },
                    { en: "anyone can learn this app in five minutes", enCap: "Anyone can learn this app in five minutes", ru: "любой освоит это приложение за пять минут", ruCap: "Любой освоит это приложение за пять минут" },
                    { en: "understanding the quiz rules is simple", enCap: "Understanding the quiz rules is simple", ru: "понять правила викторины совсем просто", ruCap: "Понять правила викторины совсем просто" },
                    { en: "organizing files requires basic skills", enCap: "Organizing files requires basic skills", ru: "раскладывание файлов требует базовых навыков", ruCap: "Раскладывание файлов требует базовых навыков" },
                    { en: "with examples, grammar becomes much easier", enCap: "With examples, grammar becomes much easier", ru: "с примерами грамматика становится намного проще", ruCap: "С примерами грамматика становится намного проще" }
                ])
            }
        ]
    },
    nature: {
        title: "5. Природа и экология",
        idioms: [
            {
                phrase: "A drop in the ocean",
                translation: "Капля в море",
                definition: "Ничтожно малое количество по сравнению с тем, что требуется.",
                examples: build50Examples("one action seems like a drop in the ocean", "одно действие кажется каплей в море", [
                    { en: "picking up one bottle is small, yet every effort matters", enCap: "Picking up one bottle is small, yet every effort matters", ru: "поднять одну бутылку — мелочь, но важен каждый вклад", ruCap: "Поднять одну бутылку — мелочь, но важен каждый вклад" },
                    { en: "a single donation is tiny compared to the fund", enCap: "A single donation is tiny compared to the fund", ru: "одно пожертвование мало по сравнению с фондом", ruCap: "Одно пожертвование мало по сравнению с фондом" },
                    { en: "planting five trees is just the start of recovery", enCap: "Planting five trees is just the start of recovery", ru: "посадка пяти деревьев — лишь начало восстановления", ruCap: "Посадка пяти деревьев — лишь начало восстановления" },
                    { en: "saving one cup of water builds a good habit", enCap: "Saving one cup of water builds a good habit", ru: "экономия стакана воды формирует полезную привычку", ruCap: "Экономия стакана воды формирует полезную привычку" },
                    { en: "small steps together create a big positive change", enCap: "Small steps together create a big positive change", ru: "маленькие шаги вместе создают большие перемены", ruCap: "Маленькие шаги вместе создают большие перемены" }
                ])
            },
            {
                phrase: "Under the weather",
                translation: "Плохо себя чувствовать, недомогать",
                definition: "Испытывать легкое недомогание или усталость.",
                examples: build50Examples("he felt a bit under the weather", "он почувствовал легкое недомогание", [
                    { en: "she stayed home with warm tea on a rainy day", enCap: "She stayed home with warm tea on a rainy day", ru: "она осталась дома с теплым чаем в дождь", ruCap: "Она осталась дома с теплым чаем в дождь" },
                    { en: "sudden changes in weather make people tired", enCap: "Sudden changes in weather make people tired", ru: "резкие перемены погоды вызывают усталость", ruCap: "Резкие перемены погоды вызывают усталость" },
                    { en: "he skipped football practice to get some rest", enCap: "He skipped football practice to get some rest", ru: "он пропустил тренировку, чтобы отдохнуть", ruCap: "Он пропустил тренировку, чтобы отдохнуть" },
                    { en: "getting enough sleep helps when you feel tired", enCap: "Getting enough sleep helps when you feel tired", ru: "полноценный сон помогает при упадке сил", ruCap: "Полноценный сон помогает при упадке сил" },
                    { en: "she postponed the walk until she felt better", enCap: "She postponed the walk until she felt better", ru: "она отложила прогулку, пока не почувствовала себя лучше", ruCap: "Она отложила прогулку, пока не почувствовала себя лучше" }
                ])
            },
            {
                phrase: "Beat around the bush",
                translation: "Ходить вокруг да около",
                definition: "Избегать прямого ответа, говорить намеками.",
                examples: build50Examples("stop beating around the bush", "хватит ходить вокруг да около", [
                    { en: "tell me directly what happened on the trip", enCap: "Tell me directly what happened on the trip", ru: "скажи прямо, что случилось в поездке", ruCap: "Скажи прямо, что случилось в поездке" },
                    { en: "he hesitated before admitting he forgot the map", enCap: "He hesitated before admitting he forgot the map", ru: "он мялся, прежде чем признаться, что забыл карту", ruCap: "Он мялся, прежде чем признаться, что забыл карту" },
                    { en: "clear communication saves everyone's time", enCap: "Clear communication saves everyone's time", ru: "прямой разговор экономит общее время", ruCap: "Прямой разговор экономит общее время" },
                    { en: "she finally got to the main point of the story", enCap: "She finally got to the main point of the story", ru: "она наконец-то перешла к сути рассказа", ruCap: "Она наконец-то перешла к сути рассказа" },
                    { en: "honest answers are better than long excuses", enCap: "Honest answers are better than long excuses", ru: "честные ответы лучше долгих отговорок", ruCap: "Честные ответы лучше долгих отговорок" }
                ])
            },
            {
                phrase: "A breath of fresh air",
                translation: "Глоток свежего воздуха (нечто освежающее)",
                definition: "Что-то новое, приятное, вносящее разнообразие.",
                examples: build50Examples("this idea is a breath of fresh air", "эта идея — как глоток свежего воздуха", [
                    { en: "walking in the pine forest clears your mind", enCap: "Walking in the pine forest clears your mind", ru: "прогулка по сосновому лесу освежает мысли", ruCap: "Прогулка по сосновому лесу освежает мысли" },
                    { en: "the new design makes the website look lively", enCap: "The new design makes the website look lively", ru: "новый дизайн делает сайт живым", ruCap: "Новый дизайн делает сайт живым" },
                    { en: "spending a weekend by Lake Baikal restores energy", enCap: "Spending a weekend by Lake Baikal restores energy", ru: "выходные на Байкале восстанавливают силы", ruCap: "Выходные на Байкале восстанавливают силы" },
                    { en: "her creative approach inspired the whole class", enCap: "Her creative approach inspired the whole class", ru: "ее творческий подход вдохновил класс", ruCap: "Ее творческий подход вдохновил класс" },
                    { en: "changing your routine brings bright emotions", enCap: "Changing your routine brings bright emotions", ru: "смена обстановки приносит яркие эмоции", ruCap: "Смена обстановки приносит яркие эмоции" }
                ])
            },
            {
                phrase: "Go green",
                translation: "Заботиться об экологии, жить экологично",
                definition: "Переходить на экологичные привычки и беречь природу.",
                examples: build50Examples("more people choose to go green", "все больше людей выбирают экологичный образ жизни", [
                    { en: "students organize paper recycling at school", enCap: "Students organize paper recycling at school", ru: "ученики организуют сбор макулатуры в школе", ruCap: "Ученики организуют сбор макулатуры в школе" },
                    { en: "using reusable bottles reduces plastic waste", enCap: "Using reusable bottles reduces plastic waste", ru: "многоразовые бутылки сокращают пластиковый мусор", ruCap: "Многоразовые бутылки сокращают пластиковый мусор" },
                    { en: "families switch to energy-saving lamps", enCap: "Families switch to energy-saving lamps", ru: "семьи переходят на энергосберегающие лампы", ruCap: "Семьи переходят на энергосберегающие лампы" },
                    { en: "riding bicycles keeps city air much cleaner", enCap: "Riding bicycles keeps city air much cleaner", ru: "поездки на велосипеде сохраняют воздух чище", ruCap: "Поездки на велосипеде сохраняют воздух чище" },
                    { en: "volunteers plant trees in parks every spring", enCap: "Volunteers plant trees in parks every spring", ru: "волонтеры сажают деревья в парках каждую весну", ruCap: "Волонтеры сажают деревья в парках каждую весну" }
                ])
            }
        ]
    },

    travel: {
        title: "6. Путешествия и транспорт",
        idioms: [
            {
                phrase: "Hit the road",
                translation: "Отправляться в путь, трогаться в дорогу",
                definition: "Начать поездку или путешествие.",
                examples: build50Examples("it is time to hit the road", "пора отправляться в путь", [
                    { en: "we packed our backpacks early in the morning", enCap: "We packed our backpacks early in the morning", ru: "мы собрали рюкзаки ранним утром", ruCap: "Мы собрали рюкзаки ранним утром" },
                    { en: "the family got into the car for a road trip", enCap: "The family got into the car for a road trip", ru: "семья села в машину для автопутешествия", ruCap: "Семья села в машину для автопутешествия" },
                    { en: "travelers check their tickets before leaving", enCap: "Travelers check their tickets before leaving", ru: "путешественники проверяют билеты перед выходом", ruCap: "Путешественники проверяют билеты перед выходом" },
                    { en: "starting at sunrise helps avoid traffic jams", enCap: "Starting at sunrise helps avoid traffic jams", ru: "выезд на рассвете помогает избежать пробок", ruCap: "Выезд на рассвете помогает избежать пробок" },
                    { en: "they waved goodbye and drove toward the mountains", enCap: "They waved goodbye and drove toward the mountains", ru: "они помахали на прощание и поехали к горам", ruCap: "Они помахали на прощание и поехали к горам" }
                ])
            },
            {
                phrase: "Travel light",
                translation: "Путешествовать налегке",
                definition: "Брать в поездку минимум вещей и багажа.",
                examples: build50Examples("it is always easier to travel light", "путешествовать налегке всегда проще", [
                    { en: "she took only one small backpack for the weekend", enCap: "She took only one small backpack for the weekend", ru: "она взяла один маленький рюкзак на выходные", ruCap: "Она взяла один маленький рюкзак на выходные" },
                    { en: "having no heavy bags makes catching trains fast", enCap: "Having no heavy bags makes catching trains fast", ru: "без тяжелых сумок проще пересаживаться на поезда", ruCap: "Без тяжелых сумок проще пересаживаться на поезда" },
                    { en: "experienced hikers pack only essential gear", enCap: "Experienced hikers pack only essential gear", ru: "опытные туристы берут только нужное снаряжение", ruCap: "Опытные туристы берут только нужное снаряжение" },
                    { en: "you save time at the airport with hand luggage", enCap: "You save time at the airport with hand luggage", ru: "вы экономите время в аэропорту с ручной кладью", ruCap: "Вы экономите время в аэропорту с ручной кладью" },
                    { en: "walking around a new city is pleasant without suitcases", enCap: "Walking around a new city is pleasant without suitcases", ru: "гулять по городу приятно без чемоданов", ruCap: "Гулять по городу приятно без чемоданов" }
                ])
            },
            {
                phrase: "Off the beaten track",
                translation: "Вдали от проторенных дорог, в нетуристическом месте",
                definition: "В тихом, малоизвестном месте, куда редко добираются туристы.",
                examples: build50Examples("we found a place off the beaten track", "мы нашли место вдали от туристических троп", [
                    { en: "they discovered a quiet village near the lake", enCap: "They discovered a quiet village near the lake", ru: "они открыли тихую деревню у озера", ruCap: "Они открыли тихую деревню у озера" },
                    { en: "hidden hiking trails offer amazing views", enCap: "Hidden hiking trails offer amazing views", ru: "скрытые тропы открывают потрясающие виды", ruCap: "Скрытые тропы открывают потрясающие виды" },
                    { en: "local cafes serve authentic homemade food", enCap: "Local cafes serve authentic homemade food", ru: "местные кафе подают настоящую домашнюю еду", ruCap: "Местные кафе подают настоящую домашнюю еду" },
                    { en: "explorers love visiting peaceful nature reserves", enCap: "Explorers love visiting peaceful nature reserves", ru: "исследователи любят тихие заповедники", ruCap: "Исследователи любят тихие заповедники" },
                    { en: "avoiding crowded resorts makes vacation relaxing", enCap: "Avoiding crowded resorts makes vacation relaxing", ru: "отдых вдали от курортов позволяет расслабиться", ruCap: "Отдых вдали от курортов позволяет расслабиться" }
                ])
            },
            {
                phrase: "In the same boat",
                translation: "В одной лодке (в одинаковом положении)",
                definition: "Находиться в одинаково сложной ситуации вместе с другими.",
                examples: build50Examples("we are all in the same boat", "мы все в одной лодке", [
                    { en: "all passengers waited for the delayed flight", enCap: "All passengers waited for the delayed flight", ru: "все пассажиры ждали задержанный рейс", ruCap: "Все пассажиры ждали задержанный рейс" },
                    { en: "tourists without umbrellas got caught in the rain", enCap: "Tourists without umbrellas got caught in the rain", ru: "туристы без зонтов попали под дождь", ruCap: "Туристы без зонтов попали под дождь" },
                    { en: "newcomers help each other navigate a new city", enCap: "Newcomers help each other navigate a new city", ru: "приезжие помогают друг другу сориентироваться в городе", ruCap: "Приезжие помогают друг другу сориентироваться в городе" },
                    { en: "everyone on the bus took the detour route", enCap: "Everyone on the bus took the detour route", ru: "всем в автобусе пришлось ехать в объезд", ruCap: "Всем в автобусе пришлось ехать в объезд" },
                    { en: "sharing challenges brings travelers closer", enCap: "Sharing challenges brings travelers closer", ru: "общие трудности сближают путешественников", ruCap: "Общие трудности сближают путешественников" }
                ])
            },
            {
                phrase: "Call it a day",
                translation: "Завершить дела на сегодня, сделать привал",
                definition: "Решить закончить путь или работу на сегодня и отдохнуть.",
                examples: build50Examples("let's call it a day", "давайте на сегодня закончим", [
                    { en: "after walking twenty kilometers, hikers set up camp", enCap: "After walking twenty kilometers, hikers set up camp", ru: "пройдя двадцать километров, туристы разбили лагерь", ruCap: "Пройдя двадцать километров, туристы разбили лагерь" },
                    { en: "they visited five museums and went to rest", enCap: "They visited five museums and went to rest", ru: "они посетили пять музеев и пошли отдыхать", ruCap: "Они посетили пять музеев и пошли отдыхать" },
                    { en: "the driver parked the car for the night", enCap: "The driver parked the car for the night", ru: "водитель припарковал машину на ночь", ruCap: "Водитель припарковал машину на ночь" },
                    { en: "we finished exploring the old town at sunset", enCap: "We finished exploring the old town at sunset", ru: "мы закончили прогулку по городу на закате", ruCap: "Мы закончили прогулку по городу на закате" },
                    { en: "getting proper rest prepares you for tomorrow", enCap: "Getting proper rest prepares you for tomorrow", ru: "хороший отдых готовит к завтрашнему дню", ruCap: "Хороший отдых готовит к завтрашнему дню" }
                ])
            }
        ]
    },

    money: {
        title: "7. Деньги и бюджет",
        idioms: [
            {
                phrase: "Cost an arm and a leg",
                translation: "Стоить баснословных денег, влетать в копеечку",
                definition: "Быть чрезвычайно дорогим.",
                examples: build50Examples("it costs an arm and a leg", "это стоит баснословных денег", [
                    { en: "buying plane tickets at the last minute is very expensive", enCap: "Buying plane tickets at the last minute is very expensive", ru: "покупка авиабилетов в последнюю минуту обходится очень дорого", ruCap: "Покупка авиабилетов в последнюю минуту обходится очень дорого" },
                    { en: "rare vintage guitars have a huge price tag", enCap: "Rare vintage guitars have a huge price tag", ru: "редкие винтажные гитары имеют огромный ценник", ruCap: "Редкие винтажные гитары имеют огромный ценник" },
                    { en: "renting an apartment in the city center is pricey", enCap: "Renting an apartment in the city center is pricey", ru: "аренда квартиры в центре города стоит очень дорого", ruCap: "Аренда квартиры в центре города стоит очень дорого" },
                    { en: "repairing a flagship phone screen requires big savings", enCap: "Repairing a flagship phone screen requires big savings", ru: "ремонт экрана флагманского телефона требует больших трат", ruCap: "Ремонт экрана флагманского телефона требует больших трат" },
                    { en: "designer winter coats are often overpriced", enCap: "Designer winter coats are often overpriced", ru: "дизайнерские зимние пальто часто стоят слишком дорого", ruCap: "Дизайнерские зимние пальто часто стоят слишком дорого" }
                ])
            },
            {
                phrase: "Save for a rainy day",
                translation: "Откладывать на черный день (на всякий случай)",
                definition: "Копить деньги на будущее, чтобы иметь запас на непредвиденные расходы.",
                examples: build50Examples("it is smart to save for a rainy day", "разумно откладывать деньги про запас", [
                    { en: "he puts aside part of his pocket money every month", enCap: "He puts aside part of his pocket money every month", ru: "он откладывает часть карманных денег каждый месяц", ruCap: "Он откладывает часть карманных денег каждый месяц" },
                    { en: "having an emergency fund gives peace of mind", enCap: "Having an emergency fund gives peace of mind", ru: "наличие финансовой подушки дает спокойствие", ruCap: "Наличие финансовой подушки дает спокойствие" },
                    { en: "she saved her birthday money for a new laptop", enCap: "She saved her birthday money for a new laptop", ru: "она сохранила подаренные деньги на новый ноутбук", ruCap: "Она сохранила подаренные деньги на новый ноутбук" },
                    { en: "planning a personal budget teaches financial responsibility", enCap: "Planning a personal budget teaches financial responsibility", ru: "планирование бюджета учит финансовой грамотности", ruCap: "Планирование бюджета учит финансовой грамотности" },
                    { en: "unexpected repairs are easy to handle with savings", enCap: "Unexpected repairs are easy to handle with savings", ru: "с накоплениями легко справиться с неожиданным ремонтом", ruCap: "С накоплениями легко справиться с неожиданным ремонтом" }
                ])
            },
            {
                phrase: "Make ends meet",
                translation: "Сводить концы с концами",
                definition: "Уметь распределять скромный бюджет так, чтобы хватало на самое необходимое.",
                examples: build50Examples("they manage to make ends meet", "им удается сводить концы с концами", [
                    { en: "students living alone learn to plan grocery shopping", enCap: "Students living alone learn to plan grocery shopping", ru: "студенты, живущие отдельно, учатся планировать покупки", ruCap: "Студенты, живущие отдельно, учатся планировать покупки" },
                    { en: "cooking at home helps save money every week", enCap: "Cooking at home helps save money every week", ru: "приготовление еды дома помогает экономить каждую неделю", ruCap: "Приготовление еды дома помогает экономить каждую неделю" },
                    { en: "tracking daily expenses prevents unnecessary spending", enCap: "Tracking daily expenses prevents unnecessary spending", ru: "учет ежедневных расходов защищает от лишних трат", ruCap: "Учет ежедневных расходов защищает от лишних трат" },
                    { en: "comparing prices before buying keeps the budget balanced", enCap: "Comparing prices before buying keeps the budget balanced", ru: "сравнение цен помогает держать баланс бюджета", ruCap: "Сравнение цен помогает держать баланс бюджета" },
                    { en: "a part-time summer job helps cover personal wishes", enCap: "A part-time summer job helps cover personal wishes", ru: "летняя подработка помогает оплачивать личные желания", ruCap: "Летняя подработка помогает оплачивать личные желания" }
                ])
            },
            {
                phrase: "Tighten one's belt",
                translation: "Затянуть пояса (сократить расходы)",
                definition: "Начать тратить меньше денег и отказаться от лишних покупок ради экономии.",
                examples: build50Examples("we need to tighten our belt", "нам нужно сократить расходы", [
                    { en: "they skipped expensive cafes while saving for a trip", enCap: "They skipped expensive cafes while saving for a trip", ru: "они отказались от дорогих кафе, пока копили на поездку", ruCap: "Они отказались от дорогих кафе, пока копили на поездку" },
                    { en: "canceling unused subscriptions saves a lot over a year", enCap: "Canceling unused subscriptions saves a lot over a year", ru: "отмена ненужных подписок экономит приличную сумму за год", ruCap: "Отмена ненужных подписок экономит приличную сумму за год" },
                    { en: "buying clothes during seasonal sales is a smart habit", enCap: "Buying clothes during seasonal sales is a smart habit", ru: "покупка одежды на распродажах — разумная привычка", ruCap: "Покупка одежды на распродажах — разумная привычка" },
                    { en: "he decided to save up for a new bicycle", enCap: "He decided to save up for a new bicycle", ru: "он решил подкопить на новый велосипед", ruCap: "Он решил подкопить на новый велосипед" },
                    { en: "focusing on priorities helps reach financial goals", enCap: "Focusing on priorities helps reach financial goals", ru: "фокус на приоритетах помогает достигать финансовых целей", ruCap: "Фокус на приоритетах помогает достигать финансовых целей" }
                ])
            },
            {
                phrase: "Worth every penny",
                translation: "Стоит каждой копейки",
                definition: "Вещь или опыт, которые полностью оправдывают свою цену высоким качеством.",
                examples: build50Examples("it was worth every penny", "это стоило каждой копейки", [
                    { en: "the comfortable hiking boots lasted for five years", enCap: "The comfortable hiking boots lasted for five years", ru: "удобные треккинговые ботинки прослужили пять лет", ruCap: "Удобные треккинговые ботинки прослужили пять лет" },
                    { en: "an intensive language course gave amazing results", enCap: "An intensive language course gave amazing results", ru: "интенсивный языковой курс дал потрясающие результаты", ruCap: "Интенсивный языковой курс дал потрясающие результаты" },
                    { en: "the trip to the mountains left unforgettable memories", enCap: "The trip to the mountains left unforgettable memories", ru: "поездка в горы оставила незабываемые воспоминания", ruCap: "Поездка в горы оставила незабываемые воспоминания" },
                    { en: "a reliable laptop makes studying and coding effortless", enCap: "A reliable laptop makes studying and coding effortless", ru: "надежный ноутбук делает учебу и программирование легкими", ruCap: "Надежный ноутбук делает учебу и программирование легкими" },
                    { en: "good noise-canceling headphones help focus anywhere", enCap: "Good noise-canceling headphones help focus anywhere", ru: "хорошие наушники с шумоподавлением помогают сосредоточиться", ruCap: "Хорошие наушники с шумоподавлением помогают сосредоточиться" }
                ])
            }
        ]
    }
};


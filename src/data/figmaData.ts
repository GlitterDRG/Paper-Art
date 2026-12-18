export interface MapCity {
  id: string;
  year: string;
  city: string;
  shortNote: string;
  // Percentage positions relative to the 922x424 Eurasia map frame
  dotX: number;
  dotY: number;
  badge: string;
  title: string;
  subtitle: string;
  details: string[];
  description: string;
  plateSrc: string;
}

export const MAP_CITIES: MapCity[] = [
  {
    id: 'luoyang',
    year: '105 г.',
    city: 'Лоян',
    shortNote: 'Цай Лунь (Китай)',
    dotX: 80.5,
    dotY: 57.3,
    badge: 'МАТЕРИАЛЫ ЭКСПОЗИЦИИ',
    title: 'Бумага эпохи Хань',
    subtitle: '105 г.  •  Лоян, Китай',
    details: ['Растительное волокно. Цай Лунь и ранняя традиция изготовления бумаги.'],
    description:
      'На листе из растительных волокон можно различить следы сетки, на которой оседала бумажная масса.',
    plateSrc: './assets/historical/collection/fangmatan-han-paper.webp',
  },
  {
    id: 'samarkand',
    year: '751 г.',
    city: 'Самарканд',
    shortNote: 'Шёлковый путь',
    dotX: 53.1,
    dotY: 52.8,
    badge: 'АРХИВНЫЙ ЭКСПОНАТ № 042',
    title: 'Самаркандская шёлковая бумага, VIII в.',
    subtitle: '751 г.  •  Самарканд, Согдиана',
    details: [
      'Дата: Конец VIII века (около 751–780 гг.)',
      'Состав: Волокна тутового дерева, тряпичная масса',
      'Коллекция: Отдел восточных рукописей',
    ],
    description:
      'При рассматривании на просвет заметно, как волокна распределяются в толще листа.',
    plateSrc: './assets/historical/collection/diamond-sutra-868.webp',
  },
  {
    id: 'baghdad',
    year: '793 г.',
    city: 'Багдад',
    shortNote: 'Аббасидский халифат',
    dotX: 40.5,
    dotY: 63.2,
    badge: 'МАТЕРИАЛЫ ЭКСПОЗИЦИИ',
    title: 'Бумага Аббасидов',
    subtitle: '793 г.  •  Багдад',
    details: ['В аббасидскую эпоху бумага широко вошла в книжное дело и делопроизводство.'],
    description:
      'Бумажный лист удобно складывать в тетради. Из таких тетрадей сшивали рукописные книги.',
    plateSrc: './assets/historical/collection/lantingxu-paper.webp',
  },
  {
    id: 'xativa',
    year: '1150 г.',
    city: 'Хатива',
    shortNote: 'Приход в Европу',
    dotX: 13.6,
    dotY: 55.4,
    badge: 'МАТЕРИАЛЫ ЭКСПОЗИЦИИ',
    title: 'Бумага из Хативы',
    subtitle: 'XII в.  •  Хатива, Испания',
    details: ['Один из ранних центров бумажного производства в средневековой Европе.'],
    description:
      'Для изготовления тряпичной бумаги волокна размягчали в воде, а затем превращали в однородную массу.',
    plateSrc: './assets/historical/encyclopedie-1767/papeterie-pl-01.webp',
  },
  {
    id: 'fabriano',
    year: '1276 г.',
    city: 'Фабриано',
    shortNote: 'Водяные знаки',
    dotX: 21.6,
    dotY: 44.6,
    badge: 'МАТЕРИАЛЫ ЭКСПОЗИЦИИ',
    title: 'Бумага с водяным знаком',
    subtitle: '1276 г.  •  Фабриано, Италия',
    details: ['Водяные знаки помогают определить происхождение и время изготовления листа.'],
    description:
      'Водяной знак легче увидеть на просвет: в месте проволочного рисунка бумажный слой тоньше.',
    plateSrc: './assets/historical/encyclopedie-1767/papeterie-pl-10.webp',
  },
  {
    id: 'mainz',
    year: '1450 г.',
    city: 'Майнц',
    shortNote: 'Книгопечатание',
    dotX: 24.8,
    dotY: 36.1,
    badge: 'МАТЕРИАЛЫ ЭКСПОЗИЦИИ',
    title: 'Бумага для книгопечатания',
    subtitle: '1450 г.  •  Майнц, Германия',
    details: [
      'Во второй половине XV века распространение печатной книги увеличило спрос на бумагу.',
    ],
    description:
      'Для печати тиража нужны были листы близкой толщины, чтобы краска ложилась равномерно.',
    plateSrc: './assets/historical/encyclopedie-1767/papeterie-pl-12.webp',
  },
  {
    id: 'moscow',
    year: 'XVI в.',
    city: 'Москва',
    shortNote: 'Первые бумажные мельницы',
    dotX: 36.7,
    dotY: 29.2,
    badge: 'МАТЕРИАЛЫ ЭКСПОЗИЦИИ',
    title: 'Бумага для московских изданий',
    subtitle: 'XVI в.  •  Москва, Россия',
    details: ['Бумага использовалась в рукописях, делопроизводстве и ранней печатной книге.'],
    description:
      'Водяные знаки на сохранившихся листах помогают исследователям выяснить происхождение бумаги.',
    plateSrc: './assets/historical/encyclopedie-1767/papeterie-pl-01.webp',
  },
  {
    id: 'spb',
    year: '1716 г.',
    city: 'Санкт-Петербург',
    shortNote: 'Мануфактуры Петра I',
    dotX: 32.0,
    dotY: 20.8,
    badge: 'МАТЕРИАЛЫ ЭКСПОЗИЦИИ',
    title: 'Бумага петровских мануфактур',
    subtitle: '1716 г.  •  Санкт-Петербург, Россия',
    details: ['В петровскую эпоху развивалось местное бумажное производство.'],
    description:
      'На мануфактуре изготовление листа включало подготовку волокна, отлив, прессование и сушку.',
    plateSrc: './assets/historical/encyclopedie-1767/papeterie-pl-10.webp',
  },
  {
    id: 'polotnyany',
    year: 'XVIII в.',
    city: 'Полотняный Завод',
    shortNote: 'Калужская область',
    dotX: 35.0,
    dotY: 34.9,
    badge: 'МАТЕРИАЛЫ ЭКСПОЗИЦИИ',
    title: 'Бумага Полотняного Завода',
    subtitle: 'XVIII в.  •  Калужская область, Россия',
    details: ['Бумажное производство стало частью промышленной истории Калужского края.'],
    description:
      'Подготовленную бумажную массу отливали в листы, отжимали под прессом и развешивали для сушки.',
    plateSrc: './assets/historical/encyclopedie-1767/papeterie-pl-12.webp',
  },
];

export interface RawMaterial {
  id: 'bamboo' | 'hemp' | 'mulberry';
  roman: string;
  shortTag: string;
  name: string;
  latin: string;
  summary: string;
  colorHex: string;
  colorLabel: string;
  fullTitle: string;
  fiberSpec: string;
  description: string;
  historyUse: string;
  inkBehavior: string;
  plateCredit: string;
  plateSrc: string;
  bleedRadius: number;
}

export const RAW_MATERIALS: RawMaterial[] = [
  {
    id: 'bamboo',
    roman: 'I · СЫРЬЁ',
    shortTag: 'Бам.',
    name: 'Бамбук',
    latin: 'Bambusa bambos',
    summary: 'Тонкие упругие волокна · ровный лист для печати и письма',
    colorHex: '#F3EBD8',
    colorLabel: '#f3ebd8 · чжучжи',
    fullTitle: 'Бамбуковая бумага (чжучжи · 竹纸)',
    fiberSpec: 'Волокно: средней длины, ровное',
    description:
      'Молодые побеги бамбука вымачивали в горных прудах и вываривали с известью. Лист выходит гладким, упругим и чётко держит контур туши.',
    historyUse:
      'Ксилографическая печать книг эпохи Сун и Мин, каллиграфия тонкой кистью, письма литераторов.',
    inkBehavior:
      'Линия кисти ложится собранно с деликатным ореолом; на просвет видны ровные полосы бамбуковой сетки.',
    plateCredit: 'Ботаническая таблица: F. M. Blanco, «Flora de Filipinas» (1877–1883). Public Domain.',
    plateSrc: './assets/historical/botanical/bamboo-blanco.webp',
    bleedRadius: 2.2,
  },
  {
    id: 'hemp',
    roman: 'II · СЫРЬЁ',
    shortTag: 'Кон.',
    name: 'Конопля',
    latin: 'Cannabis sativa',
    summary: 'Прочные длинные волокна · древнейшие свитки и указы',
    colorHex: '#EBE0C8',
    colorLabel: '#ebe0c8 · мачжи',
    fullTitle: 'Конопляная бумага (мачжи · 麻纸)',
    fiberSpec: 'Волокно: длинное, грубое, прочное',
    description:
      'Древнейшее сырьё китайского бумагоделания (начиная с II в. до н. э.). Длинные лубяные волокна дают плотный, износостойкий лист с выразительной фактурой.',
    historyUse:
      'Древние рукописные свитки, карты (Фанматань), государственные указы и долговечные архивы.',
    inkBehavior:
      'Тушь впитывается сдержанно, оставляя лёгкую сухость по грубым волокнам; на просвет заметны длинные нити.',
    plateCredit:
      'Ботаническая таблица: F. E. Köhler, «Köhler’s Medizinal-Pflanzen» (1887). Public Domain.',
    plateSrc: './assets/historical/botanical/hemp-koehler.webp',
    bleedRadius: 1.0,
  },
  {
    id: 'mulberry',
    roman: 'III · СЫРЬЁ',
    shortTag: 'Луб',
    name: 'Луб бруссонетии',
    latin: 'Broussonetia papyrifera',
    summary: 'Шелковистая кора · живопись тушью и реставрация',
    colorHex: '#F8F3E8',
    colorLabel: '#f8f3e8 · чупичжи',
    fullTitle: 'Коровая бумага (чупичжи · 楮皮纸)',
    fiberSpec: 'Волокно: длинное, шелковистое',
    description:
      'Внутренний луб бумажной шелковицы образует тончайшие, но очень длинные волокна: лист получается одновременно мягким, светлым и удивительно прочным на разрыв.',
    historyUse:
      'Живопись тушью (гунби и се-и), реставрация старинных рукописей, художественные свитки.',
    inkBehavior:
      'Тушь мягко и глубоко расходится поэтичным ореолом; на просвет лист светится тонкой паутинкой волокон.',
    plateCredit: 'Ботаническая таблица: F. M. Blanco, «Flora de Filipinas» (1877–1883). Public Domain.',
    plateSrc: './assets/historical/botanical/mulberry-blanco.webp',
    bleedRadius: 5.0,
  },
];

export interface TechSubStep {
  num: number;
  xPct: number;
  yPct: number;
  stageBadge: string;
  woodcutCaption: string;
  title: string;
  body: string;
  note: string;
  woodcutSrc: string;
}

export interface TechStep {
  stepNum: number;
  heading: string;
  subtitle: string;
  footerLabel: string;
  sourceLine: string;
  watercolorSrc: string;
  isFireHold?: boolean;
  fireCard?: {
    woodcutCaption: string;
    badge: string;
    title: string;
    body: string;
    note: string;
    woodcutSrc: string;
  };
  subSteps: TechSubStep[];
}

export const TECH_STEPS: TechStep[] = [
  {
    stepNum: 1,
    heading: 'Как рождается бумага?',
    subtitle: 'Как мастера отбирали, очищали и нарезали бамбук для изготовления бумаги.',
    footerLabel: 'Шаг 1: Заготовка сырья',
    sourceLine:
      'Art de faire le papier à la Chine (1775, л. 1 «斬竹») · «Тяньгун кайу» (Сун Инсин, 1637, «斬竹漂塘») · Общественное достояние',
    watercolorSrc: './assets/figma/tech-1.png',
    subSteps: [
      {
        num: 1,
        xPct: 24,
        yPct: 35,
        stageBadge: 'ЭТАП 1.1 ИЗ 3',
        woodcutCaption: '«斬竹漂塘» · Связки бамбука',
        title: 'Отбор и подготовка связок',
        body: 'Мастер проверяет и подравнивает плотные связки молодого бамбука. Сырьё должно быть однородным по возрасту, чтобы будущая бумага не имела тёмных вкраплений.',
        note: 'В гравюре «Тяньгун кайу» справа показаны перевязанные снопы свежего бамбука.',
        woodcutSrc: './assets/historical/tiangong-kaiwu/step-1-cutting.webp',
      },
      {
        num: 2,
        xPct: 50,
        yPct: 74,
        stageBadge: 'ЭТАП 1.2 ИЗ 3',
        woodcutCaption: '«斬竹漂塘» · Вымачивание бамбука',
        title: 'Очистка и перевязка пучков',
        body: 'Стебли очищают от мелких сучьев и вновь перевязывают перед замачиванием. Вода постепенно размягчает растительные волокна.',
        note: 'На гравюре очищенные стебли погружены в пруд для длительного вымачивания.',
        woodcutSrc: './assets/historical/tiangong-kaiwu/step-1-cutting.webp',
      },
      {
        num: 3,
        xPct: 76,
        yPct: 40,
        stageBadge: 'ЭТАП 1.3 ИЗ 3',
        woodcutCaption: '«斬竹漂塘» · Резка стеблей',
        title: 'Рубка стеблей на отрезки',
        body: 'На деревянной колоде мастер ножом разрубает стебли на короткие куски. Измельчённое сырьё затем отправляют на варку.',
        note: 'В «Тяньгун кайу» также показана ручная заготовка и резка бамбука.',
        woodcutSrc: './assets/historical/tiangong-kaiwu/step-1-cutting.webp',
      },
    ],
  },
  {
    stepNum: 2,
    heading: 'Варка волокон',
    subtitle: 'Размягчённое бамбуковое сырьё прогревали в большом деревянном чане над печью.',
    footerLabel: 'Шаг 2: Варка волокон',
    sourceLine:
      'Art de faire le papier à la Chine (1775, л. 11 «蒸竹子») · «Тяньгун кайу» (Сун Инсин, 1637, «煮楻足火») · Общественное достояние',
    watercolorSrc: './assets/figma/tech-2.png',
    isFireHold: true,
    fireCard: {
      woodcutCaption: '«煮楻足火» · Печь под деревянным чаном',
      badge: 'МАТЕРИАЛЫ ЭКСПОЗИЦИИ',
      title: 'Печь и деревянный чан',
      body: 'В большом чане прогревали бамбуковое сырьё. Печь под чаном топили дровами, чтобы волокна становились мягче.',
      note: 'На гравюре Сун Инсина хорошо видна топка: мастер подаёт дрова прямо под чан.',
      woodcutSrc: './assets/historical/tiangong-kaiwu/step-2-boiling.webp',
    },
    subSteps: [],
  },
  {
    stepNum: 3,
    heading: 'Толчение массы в ступе',
    subtitle:
      'Размягчённые после варки волокна перетирают в каменной ступе ножным пестом, пока они не превратятся в однородную белую бумажную пульпу.',
    footerLabel: 'Шаг 3: Толчение массы в ступе',
    sourceLine:
      'Art de faire le papier à la Chine (1775, л. 9 «碓碎竹子») · «Тяньгун кайу» (Сун Инсин, 1637, «入臼受舂») · Общественное достояние',
    watercolorSrc: './assets/figma/tech-3.png',
    subSteps: [
      {
        num: 1,
        xPct: 25,
        yPct: 48,
        stageBadge: 'ЭТАП 3.1 ИЗ 3',
        woodcutCaption: '«煮楻足火» · Вываренное сырьё',
        title: 'Доставка размягчённых волокон',
        body: 'После варки и промывки мягкие бамбуковые волокна приносят в плетёных корзинах под крытый навес к каменным ступам.',
        note: 'Связь с гравюрой «Тяньгун кайу» (1637): вываренное в чане волокно переходит к этапу измельчения.',
        woodcutSrc: './assets/historical/tiangong-kaiwu/step-2-boiling.webp',
      },
      {
        num: 2,
        xPct: 52,
        yPct: 30,
        stageBadge: 'ЭТАП 3.2 ИЗ 3',
        woodcutCaption: '«天工開物·殺青卷» · 入臼受舂',
        title: 'Толчение ножным пестом',
        body: 'Мастера поочерёдно нажимают ногой на деревянный рычаг — тяжёлый пест ритмично опускается в каменную ступу и разбивает пучки волокон.',
        note: 'В «Тяньгун кайу» (1637) этот этап описан строкой: «入臼受舂，至形同泥麵» — толочь в ступе до мягкости теста.',
        woodcutSrc: './assets/historical/tiangong-kaiwu/step-3-scooping.webp',
      },
      {
        num: 3,
        xPct: 74,
        yPct: 68,
        stageBadge: 'ЭТАП 3.3 ИЗ 3',
        woodcutCaption: '«蕩料入簾» · Готовая пульпа',
        title: 'Перемешивание и проверка пульпы',
        body: 'Опытный мастер ворошит массу бамбуковой палочкой и проверяет тонкость помола. Однородная белая пульпа готова к черпанию.',
        note: 'Далее в «Тяньгун кайу» (1637) пульпу разводят чистой водой в кирпичном чане для черпания («蕩料入簾»).',
        woodcutSrc: './assets/historical/tiangong-kaiwu/step-3-scooping.webp',
      },
    ],
  },
  {
    stepNum: 4,
    heading: 'Черпание бумажной пульпы',
    subtitle:
      'Из чана с водной взвесью волокон мастер зачерпывает массу тонкой бамбуковой сеткой — так рождается влажный лист бумаги.',
    footerLabel: 'Шаг 4: Черпание бумажной пульпы',
    sourceLine:
      'Art de faire le papier à la Chine (1775, л. 25 «撩紙») · «Тяньгун кайу» (Сун Инсин, 1637, «蕩料入簾») · Общественное достояние',
    watercolorSrc: './assets/figma/tech-4.png',
    subSteps: [
      {
        num: 1,
        xPct: 28,
        yPct: 58,
        stageBadge: 'ЭТАП 4.1 ИЗ 3',
        woodcutCaption: '«蕩料入簾» · Погружение сетки',
        title: 'Погружение сетки в чан',
        body: 'Мастер погружает тонкую бамбуковую сетку в чан с разведённой пульпой и плавно покачивает её, чтобы волокна легли ровным слоем.',
        note: 'На гравюре «Тяньгун кайу» (1637) виден кирпичный чан с погружённой в воду бамбуковой рамой.',
        woodcutSrc: './assets/historical/tiangong-kaiwu/step-3-scooping.webp',
      },
      {
        num: 2,
        xPct: 53,
        yPct: 32,
        stageBadge: 'ЭТАП 4.2 ИЗ 3',
        woodcutCaption: '«蕩料入簾» · Подъём и слив воды',
        title: 'Подъём и слив воды',
        body: 'При подъёме сетки лишняя вода стекает обратно в чан, а на бамбуковых нитях остаётся тончайший влажный лист будущей бумаги.',
        note: 'В трактате Сун Инсина отмечено: лёгкое движение даёт тонкий лист, глубокое — плотный.',
        woodcutSrc: './assets/historical/tiangong-kaiwu/step-3-scooping.webp',
      },
      {
        num: 3,
        xPct: 76,
        yPct: 60,
        stageBadge: 'ЭТАП 4.3 ИЗ 3',
        woodcutCaption: '«蕩料入簾» · Стопа влажных листов',
        title: 'Перенос влажных листов',
        body: 'Сформированные влажные листы аккуратно складывают стопкой на доску и относят к прессу для удаления оставшейся влаги.',
        note: 'Слева на гравюре 1637 года показана ровно сложенная стопа свежеотлитой бумаги на деревянной доске.',
        woodcutSrc: './assets/historical/tiangong-kaiwu/step-3-scooping.webp',
      },
    ],
  },
  {
    stepNum: 5,
    heading: 'Отжим влаги под прессом',
    subtitle:
      'Сложенные в плотную стопу влажные листы сжимают под деревянным рычажным прессом, чтобы удалить воду и скрепить волокна.',
    footerLabel: 'Шаг 5: Отжим влаги под прессом',
    sourceLine:
      'Art de faire le papier à la Chine (1775, л. 27 «縛整刀紙») · «Тяньгун кайу» (Сун Инсин, 1637, «覆簾壓紙») · Общественное достояние',
    watercolorSrc: './assets/figma/tech-5.png',
    subSteps: [
      {
        num: 1,
        xPct: 26,
        yPct: 44,
        stageBadge: 'ЭТАП 5.1 ИЗ 3',
        woodcutCaption: '«覆簾壓紙» · Рычажный пресс',
        title: 'Отжим под рычагом',
        body: 'Стопу влажных листов помещают под массивный деревянный рычаг пресса: постепенное давление выжимает воду, уплотняя волокна.',
        note: 'На гравюре «Тяньгун кайу» (1637) показан деревянный рычаг с подвешенными камнями над стопой бумаги.',
        woodcutSrc: './assets/historical/tiangong-kaiwu/step-4-pressing.webp',
      },
      {
        num: 2,
        xPct: 54,
        yPct: 70,
        stageBadge: 'ЭТАП 5.2 ИЗ 3',
        woodcutCaption: '«覆簾壓紙» · Уплотнённая стопа',
        title: 'Разбор и выравнивание',
        body: 'После отжима листы обретают прочность и больше не рвутся — мастера бережно разделяют стопу и выравнивают края на длинном столе.',
        note: 'Отжатый бумажный блок сохраняет ровные грани, позволяя аккуратно отсчитывать стопы по сто листов.',
        woodcutSrc: './assets/historical/tiangong-kaiwu/step-4-pressing.webp',
      },
      {
        num: 3,
        xPct: 75,
        yPct: 38,
        stageBadge: 'ЭТАП 5.3 ИЗ 3',
        woodcutCaption: '«覆簾壓紙» · Прессовальная мастерская',
        title: 'Перенос на сушку',
        body: 'Отжатые и выровненные стопы уносят из прессовальной мастерской к тёплым печам и сушильным щитам для окончательного высыхания.',
        note: 'Завершающий переход от прессования к сушке на тёплой стене («透火焙乾»).',
        woodcutSrc: './assets/historical/tiangong-kaiwu/step-4-pressing.webp',
      },
    ],
  },
  {
    stepNum: 6,
    heading: 'Сушка готовых листов',
    subtitle:
      'Влажные листы разглаживают щёткой на тёплой стене или деревянных щитах, пока они не высохнут и не превратятся в готовую бумагу.',
    footerLabel: 'Шаг 6: Сушка готовых листов',
    sourceLine:
      'Art de faire le papier à la Chine (1775, л. 17 «晾乾紙») · «Тяньгун кайу» (Сун Инсин, 1637, «透火焙乾») · Общественное достояние',
    watercolorSrc: './assets/figma/tech-6.png',
    subSteps: [
      {
        num: 1,
        xPct: 25,
        yPct: 56,
        stageBadge: 'ЭТАП 6.1 ИЗ 3',
        woodcutCaption: '«透火焙乾» · Стопа перед сушкой',
        title: 'Отделение листа',
        body: 'Мастера аккуратно отделяют по одному влажному листу от отжатой стопы и расправляют его на деревянном столе перед сушкой.',
        note: 'На гравюре «Тяньгун кайу» (1637) показана стопа влажных листов, приготовленная у тёплой стены.',
        woodcutSrc: './assets/historical/tiangong-kaiwu/step-5-drying.webp',
      },
      {
        num: 2,
        xPct: 51,
        yPct: 32,
        stageBadge: 'ЭТАП 6.2 ИЗ 3',
        woodcutCaption: '«透火焙乾» · Разглаживание щёткой',
        title: 'Разглаживание на щите',
        body: 'Лист прикладывают к тёплой поверхности и разглаживают мягкой щёткой — бумага высыхает ровно, без складок и морщин.',
        note: 'Классический приём в трактате Сун Инсина: прогладить лист щёткой по прогретой кирпичной стене.',
        woodcutSrc: './assets/historical/tiangong-kaiwu/step-5-drying.webp',
      },
      {
        num: 3,
        xPct: 76,
        yPct: 58,
        stageBadge: 'ЭТАП 6.3 ИЗ 3',
        woodcutCaption: '«透火焙乾» · Готовая бумага',
        title: 'Готовый лист бумаги',
        body: 'Высохший лист легко отделяется от стены: он становится лёгким, гладким и прочным — так завершается рождение ручной бумаги.',
        note: 'В основании сушильной стены горит ровный огонь, а снятые сухие листы складывают в готовые пачки.',
        woodcutSrc: './assets/historical/tiangong-kaiwu/step-5-drying.webp',
      },
    ],
  },
];

export interface ExhibitDetail {
  num: number;
  xPct: number;
  yPct: number;
  badge: string;
  title: string;
  body: string;
}

export interface ExhibitItem {
  id: string;
  code: string;
  title: string;
  dateLine: string;
  standSubtitle: string;
  fastener: 'pin' | 'clip';
  plateSrc: string;
  lightNote: string;
  details: [ExhibitDetail, ExhibitDetail];
}

export const EXHIBITS: ExhibitItem[] = [
  {
    id: 'fangmatan',
    code: 'EXP-01',
    title: 'Карта из Фанматань',
    dateLine: 'Начало II в. до н. э.',
    standSubtitle: 'Западная Хань · начало II в. до н. э.',
    fastener: 'pin',
    plateSrc: './assets/historical/collection/fangmatan-han-paper.webp',
    lightNote:
      'На просвет: грубая сеть длинных переплетённых лубяных волокон конопли · Наведите курсор на лист',
    details: [
      {
        num: 1,
        xPct: 38,
        yPct: 44,
        badge: 'EXP-01 · ДЕТАЛЬ 1',
        title: 'Линии гор, рек и дорог тушью',
        body: 'Тонкие чёрные штрихи обозначают горные хребты, русла и пути сообщения. Это древнейшая сохранившаяся географическая карта на бумаге, созданная за два века до хроники Цай Луня.',
      },
      {
        num: 2,
        xPct: 70,
        yPct: 62,
        badge: 'EXP-01 · ДЕТАЛЬ 2',
        title: 'Грубые волокна конопли по краю',
        body: 'По оборванной кромке фрагмента различимы длинные неразмолотые пучки конопляного луба — признак ранней технологии ручного отлива.',
      },
    ],
  },
  {
    id: 'diamond-sutra',
    code: 'EXP-02',
    title: 'Алмазная сутра',
    dateLine: '868 г. (династия Тан)',
    standSubtitle: 'Династия Тан · 868 г. · Дуньхуан',
    fastener: 'clip',
    plateSrc: './assets/historical/collection/diamond-sutra-868.webp',
    lightNote:
      'На просвет: частые горизонтальные следы бамбуковой сетки (ляньвэнь) и вертикальные понтюзо · Наведите курсор',
    details: [
      {
        num: 1,
        xPct: 42,
        yPct: 48,
        badge: 'EXP-02 · ДЕТАЛЬ 1',
        title: 'Тонкая ксилография фронтисписа',
        body: 'Гравюра на дереве 868 года изображает Будду Шакьямуни в окружении учеников и духов-хранителей. Упругая танская бумага идеально принимала мельчайший штрих резца.',
      },
      {
        num: 2,
        xPct: 76,
        yPct: 52,
        badge: 'EXP-02 · ДЕТАЛЬ 2',
        title: 'Склейка семи листов в свиток',
        body: 'Вдоль правого края заметна вертикальная склейка: пятиметровый свиток собран из семи листов, пропитанных жёлтым настоем коры бархата для защиты от насекомых.',
      },
    ],
  },
  {
    id: 'lantingxu',
    code: 'EXP-03',
    title: 'Предисловие к павильону орхидей',
    dateLine: 'VII в. (копия Фэн Чэнсу)',
    standSubtitle: 'VII в. · копия Фэн Чэнсу · Музей Гугун',
    fastener: 'pin',
    plateSrc: './assets/historical/collection/lantingxu-paper.webp',
    lightNote:
      'На просвет: мягкое облачное распределение тонких коровых волокон · Наведите курсор на лист',
    details: [
      {
        num: 1,
        xPct: 45,
        yPct: 42,
        badge: 'EXP-03 · ДЕТАЛЬ 1',
        title: 'Оттенки туши: от сухой кисти до расплыва',
        body: 'Поверхность листа чутко откликается на нажим кисти: насыщенные штрихи соседствуют с воздушными «летящими белыми» (фэйбай), раскрывая ритм почерка синшу.',
      },
      {
        num: 2,
        xPct: 24,
        yPct: 68,
        badge: 'EXP-03 · ДЕТАЛЬ 2',
        title: 'Печати императорских собраний',
        body: 'Оттиски печатей между столбцами фиксируют многовековую историю бытования свитка — от придворных хранилищ до знаменитых коллекционеров.',
      },
    ],
  },
  {
    id: 'tiangong',
    code: 'EXP-04',
    title: '«Тяньгун кайу» — Черпание сеткой',
    dateLine: '1637 г. (династия Мин)',
    standSubtitle: 'Династия Мин · 1637 г. · Сун Инсин',
    fastener: 'clip',
    plateSrc: './assets/historical/tiangong-kaiwu/step-3-scooping.webp',
    lightNote:
      'На просвет: ровные линии бамбуковой сетки «лянь» и тёплая полупрозрачность листа · Наведите курсор',
    details: [
      {
        num: 1,
        xPct: 58,
        yPct: 52,
        badge: 'EXP-04 · ДЕТАЛЬ 1',
        title: 'Кирпичный чан и сетка «лянь»',
        body: 'Мастер опускает гибкую циновку из тончайших бамбуковых нитей в чан с водной суспензией. «Лёгкое погружение даёт тонкий лист, глубокое — плотный».',
      },
      {
        num: 2,
        xPct: 30,
        yPct: 66,
        badge: 'EXP-04 · ДЕТАЛЬ 2',
        title: 'Стопа свежеотлитых влажных листов',
        body: 'На деревянном столе слева аккуратно уложены только что снятые с сетки влажные листы — далее их перенесут под тяжёлый рычажный пресс.',
      },
    ],
  },
  {
    id: 'benoist',
    code: 'EXP-05',
    title: 'Альбом М. Бенуа',
    dateLine: '1775 г. (эпоха Цяньлун)',
    standSubtitle: 'Эпоха Цяньлун · 1775 г. · BnF, Париж',
    fastener: 'pin',
    plateSrc: './assets/historical/benoist-1775/plate-01.webp',
    lightNote:
      'На просвет: спокойная мелкозернистая структура плотной бумаги ручного отлива XVIII века · Наведите курсор',
    details: [
      {
        num: 1,
        xPct: 48,
        yPct: 56,
        badge: 'EXP-05 · ДЕТАЛЬ 1',
        title: 'Акварель гунби: осмотр бамбука',
        body: 'Тонкий контур тушью и минеральные краски запечатлели первый этап ремесла — выбор молодых побегов бамбука у горного ручья перед их вымачиванием.',
      },
      {
        num: 2,
        xPct: 78,
        yPct: 24,
        badge: 'EXP-05 · ДЕТАЛЬ 2',
        title: 'Двуязычные подписи на полях',
        body: 'В правом верхнем углу помещена китайская надпись «查看竹子» («Осмотр бамбука»), а под рамкой — французский заголовок «On examine les Bambous».',
      },
    ],
  },
  {
    id: 'botanical',
    code: 'EXP-06',
    title: 'Ботанические таблицы сырья',
    dateLine: '1877–1887 гг.',
    standSubtitle: '1877–1887 гг. · Ф. Бланко / Ф. Кёлер',
    fastener: 'clip',
    plateSrc: './assets/historical/botanical/bamboo-blanco.webp',
    lightNote:
      'На просвет: тонкая европейская верже (горизонтальные вержеры и вертикальные понтюзо) · Наведите курсор',
    details: [
      {
        num: 1,
        xPct: 52,
        yPct: 44,
        badge: 'EXP-06 · ДЕТАЛЬ 1',
        title: 'Ботаническая анатомия растения',
        body: 'Литографии XIX века с научной точностью передают листья, узлы стебля и побеги главных растений бумагоделания: бамбука, конопли и бруссонетии.',
      },
      {
        num: 2,
        xPct: 46,
        yPct: 72,
        badge: 'EXP-06 · ДЕТАЛЬ 2',
        title: 'Длина волокна и характер листа',
        body: 'Конопля и луб бруссонетии дают длинные переплетённые волокна для долговечных свитков, тогда как бамбук обеспечивает гладкий лист для печати.',
      },
    ],
  },
];

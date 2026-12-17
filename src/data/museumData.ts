export interface JourneyNode {
  id: string;
  yearShort: string;
  cityRu: string;
  regionRu: string;
  xPct: number;
  yPct: number;
  artifactTitleRu: string;
  artifactDateRu: string;
  originRu: string;
  compositionRu: string;
  collectionRu: string;
  summaryRu: string;
  plateSrc: string;
  attributionRu: string;
}

export type CollectionCategory = 'all' | 'scrolls' | 'calligraphy' | 'engravings' | 'botanical';

export interface CollectionArtifact {
  id: string;
  category: Exclude<CollectionCategory, 'all'>;
  titleRu: string;
  dateRu: string;
  originRu: string;
  inventoryId: string;
  licenseRu: string;
  fiberNoteRu: string;
  storyRu: string;
  plateSrc: string;
  tagsRu: string[];
}

export interface TodayChronicle {
  id: string;
  dateRu: string;
  cityRu: string;
  headlineRu: string;
  sourceRu: string;
  excerptRu: string;
  plateSrc: string;
  plateAltRu: string;
  linkLabelRu: string;
  targetSection: 'journey' | 'workshop' | 'collection';
  targetId?: string;
}

export const JOURNEY_NODES: JourneyNode[] = [
  {
    id: 'china-han',
    yearShort: 'II в. до н. э. — 105 г.',
    cityRu: 'Китай · Фанматань и Лоян',
    regionRu: 'Западная и Восточная Хань',
    xPct: 76,
    yPct: 50,
    artifactTitleRu: 'Карта из Фанматань и реформа Цай Луня',
    artifactDateRu: 'Начало II в. до н. э. / 105 г. н. э.',
    originRu: 'Ганьсу и Лоян, Китай',
    compositionRu: 'Волокна конопли, кора тутового дерева, старые ткани',
    collectionRu: 'Археологическая находка, гробница Фанматань № 5',
    summaryRu:
      'Древнейшие сохранившиеся фрагменты бумаги относятся к II в. до н. э., а в 105 г. н. э. придворный сановник Цай Лунь систематизировал технологию отлива из коры, конопли и ветоши.',
    plateSrc: './assets/historical/collection/fangmatan-han-paper.webp',
    attributionRu:
      'Фрагмент карты на конопляной бумаге из гробницы Фанматань (Ганьсу, II в. до н. э.). Общественное достояние.',
  },
  {
    id: 'dunhuang-868',
    yearShort: '868 г.',
    cityRu: 'Дуньхуан',
    regionRu: 'Великий шёлковый путь',
    xPct: 64,
    yPct: 45,
    artifactTitleRu: 'Алмазная сутра (пещера Могао № 17)',
    artifactDateRu: '11 мая 868 г. (династия Тан)',
    originRu: 'Дуньхуан, провинция Ганьсу',
    compositionRu: 'Тонкая жёлтая бумага из лубяного волокна, ксилография',
    collectionRu: 'British Library (Or.8210/P.2) · IDP',
    summaryRu:
      'Древнейшая точно датированная печатная книга на бумаге: семь склеенных листов образуют свиток длиной более пяти метров, сохранившийся благодаря сухому климату Дуньхуана.',
    plateSrc: './assets/historical/collection/diamond-sutra-868.webp',
    attributionRu:
      '«Алмазная сутра» (868 г., Дуньхуан). British Library (Or.8210/P.2) / IDP. Общественное достояние.',
  },
  {
    id: 'samarkand-751',
    yearShort: 'VIII в.',
    cityRu: 'Самарканд',
    regionRu: 'Центральная Азия',
    xPct: 48,
    yPct: 44,
    artifactTitleRu: 'Самаркандская школа бумагоделания',
    artifactDateRu: 'Середина VIII века (после 751 г.)',
    originRu: 'Самарканд, Согдиана',
    compositionRu: 'Тряпичная масса, волокна конопли и льна, водяные толчеи',
    collectionRu: 'Сравнительный источник: «Тяньгун кайу» (1637)',
    summaryRu:
      'В VIII веке бумага утверждается в Центральной Азии: самаркандские мастера прославились гладкой лощёной бумагой, расходившейся по всему исламскому миру.',
    plateSrc: './assets/historical/tiangong-kaiwu/step-3-scooping.webp',
    attributionRu:
      'Сун Инсин. «Тяньгун кайу» (1637), гравюра: черпание бумажной массы сеткой. Общественное достояние.',
  },
  {
    id: 'baghdad-794',
    yearShort: '794 г.',
    cityRu: 'Багдад',
    regionRu: 'Аббасидский халифат',
    xPct: 33,
    yPct: 53,
    artifactTitleRu: 'Государственные мастерские и культура рукописной книги',
    artifactDateRu: 'Конец VIII — IX век',
    originRu: 'Багдад и Дамаск',
    compositionRu: 'Льняная и конопляная тряпичная масса с крахмальной проклейкой',
    collectionRu: 'Сравнительный источник: «Энциклопедия» (1767), табл. 1',
    summaryRu:
      'В Багдаде бумага быстро вытесняет дорогой пергамен и хрупкий папирус, ускоряя расцвет переводов, научных трактатов и книжных рынков.',
    plateSrc: './assets/historical/encyclopedie-1767/papeterie-pl-01.webp',
    attributionRu:
      'Энциклопедия Д. Дидро и Ж. Д’Аламбера, том IV гравюр (1767), раздел «Papeterie», табл. 1. Общественное достояние.',
  },
  {
    id: 'europe-1276',
    yearShort: 'XII–XIII вв.',
    cityRu: 'Хатива и Фабриано',
    regionRu: 'Испания и Италия',
    xPct: 16,
    yPct: 42,
    artifactTitleRu: 'Водяные мельницы и изобретение филиграней',
    artifactDateRu: '1150 г. (Хатива) · 1276 г. (Фабриано)',
    originRu: 'Западная Европа',
    compositionRu: 'Тряпичное сырьё, металлическая сетка, животный клей',
    collectionRu: '«Энциклопедия» (1767), раздел «Papeterie», табл. 10',
    summaryRu:
      'Итальянские мастера из Фабриано усовершенствовали водяные молоты, ввели желатиновую проклейку и начали ставить водяные знаки (филиграни), позволяющие точно датировать рукописи.',
    plateSrc: './assets/historical/encyclopedie-1767/papeterie-pl-10.webp',
    attributionRu:
      'Энциклопедия Д. Дидро и Ж. Д’Аламбера, том IV гравюр (1767), раздел «Papeterie», табл. 10. Общественное достояние.',
  },
  {
    id: 'rus-moscow',
    yearShort: 'XIV–XVI вв.',
    cityRu: 'Русь и Москва',
    regionRu: 'Привозная бумага, книгопечатание и первые мельницы',
    xPct: 26,
    yPct: 24,
    artifactTitleRu: 'От привозной бумаги к Московскому Печатному двору',
    artifactDateRu: 'XIV в. (бытование) · 1564 г. («Апостол») · 1570-е гг. (мельницы)',
    originRu: 'Москва и Русское государство',
    compositionRu: 'Итальянская и французская бумага с филигранями; первые отечественные опыты',
    collectionRu: 'Сравнительная хронология бытования и производства',
    summaryRu:
      'На Руси важно различать три вехи: массовое использование привозной европейской бумаги с XIV века, начало датированного книгопечатания Ивана Фёдорова в 1564 г. и появление первых бумажных мельниц под Москвой в XVI веке.',
    plateSrc: './assets/historical/encyclopedie-1767/papeterie-pl-12.webp',
    attributionRu:
      'Энциклопедия Д. Дидро и Ж. Д’Аламбера, том IV гравюр (1767), раздел «Papeterie», табл. 12. Общественное достояние.',
  },
  {
    id: 'russia-1716',
    yearShort: 'XVIII в.',
    cityRu: 'Петербург и Полотняный Завод',
    regionRu: 'Российская империя',
    xPct: 22,
    yPct: 18,
    artifactTitleRu: 'Мануфактуры Петра I и расцвет отечественной бумаги',
    artifactDateRu: '1716–1720 гг. (Дудергофская и Калужская мануфактуры)',
    originRu: 'Санкт-Петербург и Калужская губерния',
    compositionRu: 'Льняное тряпьё, голландские роллы, российские гербовые филиграни',
    collectionRu: 'Альбом М. Бенуа (1775) — эпоха глобального интереса к ремеслу',
    summaryRu:
      'В XVIII веке в России складывается крупное мануфактурное производство (Полотняный Завод, Красносельская фабрика), а интерес Европы к китайским истокам ремесла воплощается в акварельном альбоме М. Бенуа (1775).',
    plateSrc: './assets/historical/benoist-1775/plate-01.webp',
    attributionRu:
      'Art de faire le papier à la Chine, по записям М. Бенуа (1775). Общественное достояние.',
  },
];

export const COLLECTION_ARTIFACTS: CollectionArtifact[] = [
  {
    id: 'col-fangmatan',
    category: 'scrolls',
    titleRu: 'Карта на конопляной бумаге (Фанматань)',
    dateRu: 'Начало II в. до н. э. (Западная Хань)',
    originRu: 'Ганьсу, Китай (гробница № 5)',
    inventoryId: 'FM-HAN-001 · Археология',
    licenseRu: 'Общественное достояние · Wikimedia Commons',
    fiberNoteRu: 'Грубые, длинные лубяные волокна конопли с видимым переплетением.',
    storyRu:
      'Найденный в 1986 году фрагмент доказывает, что технология отлива растительного волокна существовала за два столетия до официальной хроники Цай Луня.',
    plateSrc: './assets/historical/collection/fangmatan-han-paper.webp',
    tagsRu: ['Конопля', 'II в. до н. э.', 'Древний свиток'],
  },
  {
    id: 'col-diamond',
    category: 'scrolls',
    titleRu: 'Алмазная сутра из Дуньхуана',
    dateRu: '868 г. (династия Тан)',
    originRu: 'Пещера Могао № 17, Дуньхуан',
    inventoryId: 'British Library Or.8210/P.2 · IDP',
    licenseRu: 'Общественное достояние · IDP / Wikimedia Commons',
    fiberNoteRu: 'Тонкая окрашенная в жёлтый цвет (бархат амурский от насекомых) лубяная бумага.',
    storyRu:
      'Первая точно датированная ксилографическая книга мира демонстрирует, как прочная и гибкая китайская бумага сделала возможным тиражирование текстов и гравюр.',
    plateSrc: './assets/historical/collection/diamond-sutra-868.webp',
    tagsRu: ['Ксилография', '868 г.', 'Дуньхуан'],
  },
  {
    id: 'col-lanting',
    category: 'calligraphy',
    titleRu: 'Предисловие к павильону орхидей (Ланьтинсюй)',
    dateRu: 'Танская копия (VII в.) с оригинала IV в.',
    originRu: 'Китай · традиция художественной бумаги',
    inventoryId: 'CN-LT-003 · Каллиграфия',
    licenseRu: 'Общественное достояние (PD-Art) · Wikimedia Commons',
    fiberNoteRu: 'Гладкая бумага с выверенной впитываемостью туши — прообраз классической бумаги сюань и именной почтовой бумаги Сюэ Тао.',
    storyRu:
      'В культуре китайских литераторов выбор листа был неотделим от почерка и поэзии — от свитков Ван Сичжи до знаменитой розовой бумаги поэтессы Сюэ Тао из Сычуани.',
    plateSrc: './assets/historical/collection/lantingxu-paper.webp',
    tagsRu: ['Каллиграфия', 'Бумага сюань', 'Свиток'],
  },
  {
    id: 'col-tkw',
    category: 'engravings',
    titleRu: '«Тяньгун кайу»: сушка листов на тёплой стене',
    dateRu: '1637 г. (династия Мин)',
    originRu: 'Сун Инсин · печатное издание',
    inventoryId: 'CN-TK-1637 · Ксилография',
    licenseRu: 'Общественное достояние · Wikimedia Commons',
    fiberNoteRu: 'Ксилографическая иллюстрация пятого этапа производства бамбуковой бумаги.',
    storyRu:
      'Энциклопедия ремёсел Сун Инсина впервые подробно зафиксировала все пять ключевых этапов традиционного китайского бумагоделания.',
    plateSrc: './assets/historical/tiangong-kaiwu/step-5-drying.webp',
    tagsRu: ['Тяньгун кайу', '1637 г.', 'Гравюра'],
  },
  {
    id: 'col-benoist',
    category: 'engravings',
    titleRu: 'Альбом «Art de faire le papier à la Chine»',
    dateRu: '1775 г. (эпоха Цяньлун)',
    originRu: 'По записям М. Бенуа · Париж / Пекин',
    inventoryId: 'FR-BN-1775 · Экспортная акварель',
    licenseRu: 'Общественное достояние · Shuge / Wikimedia Commons',
    fiberNoteRu: 'Серия из 27 цветных акварельных листов, подробно передающих работу с бамбуковым волокном.',
    storyRu:
      'Через записки иезуита Мишеля Бенуа европейские мастера XVIII века смогли увидеть китайскую технологию ручного отлива во всех деталях.',
    plateSrc: './assets/historical/benoist-1775/plate-03.webp',
    tagsRu: ['Акварель', '1775 г.', 'Бамбук'],
  },
  {
    id: 'col-encyclopedie',
    category: 'engravings',
    titleRu: '«Энциклопедия»: сушильня бумажной мануфактуры',
    dateRu: '1767 г. (Париж)',
    originRu: 'Д. Дидро и Ж. Д’Аламбер · Том IV гравюр',
    inventoryId: 'FR-ENC-1767 · Papeterie, Pl. 12',
    licenseRu: 'Общественное достояние · Wikimedia Commons',
    fiberNoteRu: 'Медная гравюра показывает развешивание влажных листов на верёвках — прямой образ нашего выставочного стенда.',
    storyRu:
      'Сопоставление французских медных гравюр с китайскими ксилографиями наглядно раскрывает, как древнее ремесло адаптировалось к европейским водяным мануфактурам.',
    plateSrc: './assets/historical/encyclopedie-1767/papeterie-pl-12.webp',
    tagsRu: ['Энциклопедия', '1767 г.', 'Сушильня'],
  },
  {
    id: 'col-mulberry',
    category: 'botanical',
    titleRu: 'Бруссонетия бумажная (Broussonetia papyrifera)',
    dateRu: '1877–1883 гг.',
    originRu: 'Ф. М. Бланко · «Flora de Filipinas»',
    inventoryId: 'BOT-03 · Ботанический атлас',
    licenseRu: 'Общественное достояние · Wikimedia Commons',
    fiberNoteRu: 'Внутренняя кора (луб) даёт длинные, прочные и шелковистые волокна.',
    storyRu:
      'Ботанические хромолитографии XIX века позволяют рассмотреть строение растения, подарившего Восточной Азии самые долговечные сорта художественной бумаги.',
    plateSrc: './assets/historical/botanical/mulberry-blanco.webp',
    tagsRu: ['Ботаника', 'Бруссонетия', 'Сырьё'],
  },
];

export const TODAY_CHRONICLES: TodayChronicle[] = [
  {
    id: 'news-2026-1',
    dateRu: '2026 · МОСКВА И САНКТ-ПЕТЕРБУРГ',
    cityRu: 'Выставочная жизнь',
    headlineRu: 'Ручной отлив и бумажная пластика в музейных пространствах 2026 года',
    sourceRu: 'Культурная хроника · Музейные и выставочные программы 2026 г.',
    excerptRu:
      'Современные художники книги и реставраторы возвращаются к натуральным волокнам коры и хлопка, соединяя древнюю технику черпания сеткой с современной скульптурной формой.',
    plateSrc: './assets/historical/encyclopedie-1767/papeterie-pl-12.webp',
    plateAltRu: 'Историческая гравюра сушильни бумаги (1767)',
    linkLabelRu: 'Перейти в Мастерскую: попробовать черпание →',
    targetSection: 'workshop',
  },
  {
    id: 'news-2026-2',
    dateRu: '2026 · РЕСТАВРАЦИЯ АРХИВОВ',
    cityRu: 'Наука и сохранение',
    headlineRu: 'Восстановление древних рукописей с помощью волокон бруссонетии и бумаги сюань',
    sourceRu: 'Реставрационные мастерские библиотек · обзор практик 2026 г.',
    excerptRu:
      'Длинноволокнистая коровая бумага остаётся незаменимым материалом для укрепления ветхих листов: она обратима, химически нейтральна и сохраняет читаемость текста.',
    plateSrc: './assets/historical/collection/diamond-sutra-868.webp',
    plateAltRu: 'Алмазная сутра (868 г., Дуньхуан)',
    linkLabelRu: 'Смотреть в Коллекции: Алмазная сутра (868 г.) →',
    targetSection: 'collection',
    targetId: 'col-diamond',
  },
  {
    id: 'news-2026-3',
    dateRu: '2026 · ПОЛОТНЯНЫЙ ЗАВОД (КАЛУГА)',
    cityRu: 'Живое наследие',
    headlineRu: 'Возрождение исторических водяных знаков в музее «Бузеон»',
    sourceRu: 'Музей бумаги «Бузеон» · историческая мануфактура XVIII века',
    excerptRu:
      'На месте старинной калужской мануфактуры XVIII века посетители могут проследить путь от тряпичной массы и филиграней до современной книжной культуры.',
    plateSrc: './assets/historical/encyclopedie-1767/papeterie-pl-01.webp',
    plateAltRu: 'Гравюра бумажной мельницы (1767)',
    linkLabelRu: 'Открыть на карте: Полотняный Завод XVIII в. →',
    targetSection: 'journey',
    targetId: 'russia-1716',
  },
];

export type MaterialId = 'bamboo' | 'hemp' | 'mulberry';

export interface HistoricalPlate {
  id: string;
  src: string;
  sourceLabel: string;
  titleRu: string;
  attributionRu: string;
}

export interface MaterialOption {
  id: MaterialId;
  nameRu: string;
  latinName: string;
  shortNoteRu: string;
  fiberDescRu: string;
  plateSrc: string;
  plateAttributionRu: string;
  paperColor: string;
  fiberColor: string;
  fiberLength: 'short' | 'medium' | 'long';
  resultTitleRu: string;
  resultUsesRu: string[];
  resultHistoryRu: string;
}

export interface WorkshopStep {
  number: number;
  shortTitleRu: string;
  titleRu: string;
  descriptionRu: string;
  actionHintRu: string;
  plates: HistoricalPlate[];
}

export const MATERIALS: MaterialOption[] = [
  {
    id: 'bamboo',
    nameRu: 'Бамбук',
    latinName: 'Bambusa bambos',
    shortNoteRu: 'Тонкие упругие волокна для ровной и гладкой бумаги',
    fiberDescRu:
      'Молодые побеги бамбука вымачивали в горных прудах более ста дней, затем вываривали с известью и промывали до мягкой белой массы.',
    plateSrc: './assets/historical/botanical/bamboo-blanco.webp',
    plateAttributionRu:
      'Bambusa bambos. «Flora de Filipinas» Ф. М. Бланко (1877–1883). Общественное достояние.',
    paperColor: '#f3ebd8',
    fiberColor: '#c8b38a',
    fiberLength: 'medium',
    resultTitleRu: 'Бамбуковая бумага (чжучжи · 竹纸)',
    resultUsesRu: [
      'Ксилографическая печать книг и трактатов эпохи Сун и Мин',
      'Каллиграфия тонкой кистью и деловая переписка',
      'Изящные письма и почтовая бумага учёных-литераторов',
    ],
    resultHistoryRu:
      'С эпохи Сун бамбуковая бумага стала основой массового книгопечатания в Южном Китае благодаря доступности сырья и ровной поверхности листа.',
  },
  {
    id: 'hemp',
    nameRu: 'Конопля',
    latinName: 'Cannabis sativa',
    shortNoteRu: 'Прочные лубяные волокна для долговечных свитков',
    fiberDescRu:
      'Древнейшее сырьё китайского бумагоделания: лубяные волокна конопли и старых тканей дают плотный, износостойкий лист с выразительной фактурой.',
    plateSrc: './assets/historical/botanical/hemp-koehler.webp',
    plateAttributionRu:
      'Cannabis sativa. Атлас «Köhler’s Medizinal-Pflanzen» (1887). Общественное достояние.',
    paperColor: '#ebe0c8',
    fiberColor: '#a68b60',
    fiberLength: 'long',
    resultTitleRu: 'Конопляная бумага (мачжи · 麻纸)',
    resultUsesRu: [
      'Древние рукописные свитки и государственные указы',
      'Архивные документы, рассчитанные на столетия хранения',
      'Прочная обёрточная и переплётная бумага',
    ],
    resultHistoryRu:
      'Древнейшие археологические образцы бумаги эпохи Западной Хань (II–I вв. до н. э.) изготовлены именно из волокон конопли.',
  },
  {
    id: 'mulberry',
    nameRu: 'Луб бруссонетии',
    latinName: 'Broussonetia papyrifera',
    shortNoteRu: 'Длинные шелковистые волокна коры бумажной шелковицы',
    fiberDescRu:
      'Внутренний слой коры бумажной шелковицы образует длинные переплетённые волокна: лист выходит одновременно тонким, мягким и очень прочным на разрыв.',
    plateSrc: './assets/historical/botanical/mulberry-blanco.webp',
    plateAttributionRu:
      'Broussonetia papyrifera. «Flora de Filipinas» Ф. М. Бланко (1877–1883). Общественное достояние.',
    paperColor: '#f8f3e8',
    fiberColor: '#d4c4a8',
    fiberLength: 'long',
    resultTitleRu: 'Коровая бумага (чупичжи · 楮皮纸)',
    resultUsesRu: [
      'Живопись тушью и минеральными красками (гунби и се-и)',
      'Реставрация старинных рукописей и музейных гравюр',
      'Высококачественные свитки и художественные издания',
    ],
    resultHistoryRu:
      'Кора бруссонетии прославила китайскую, корейскую (ханджи) и японскую (васи) бумагу своей гибкостью и способностью впитывать тушь.',
  },
];

export const WORKSHOP_STEPS: WorkshopStep[] = [
  {
    number: 1,
    shortTitleRu: 'Выбор сырья',
    titleRu: 'Шаг 1. Выбор и заготовка сырья',
    descriptionRu:
      'Выберите растительное волокно на карточках слева. От природы волокна зависит прочность, оттенок и фактура будущего листа.',
    actionHintRu: 'Выберите бамбук, коноплю или луб бруссонетии, затем перейдите к вымачиванию.',
    plates: [
      {
        id: 'tkw-1',
        src: './assets/historical/tiangong-kaiwu/step-1-cutting.webp',
        sourceLabel: 'Тяньгун кайу (1637)',
        titleRu: 'Заготовка и вымачивание бамбука в пруду',
        attributionRu:
          'Сун Инсин. «Тяньгун кайу» (1637), гравюра: заготовка и вымачивание бамбука. Общественное достояние.',
      },
      {
        id: 'benoist-1',
        src: './assets/historical/benoist-1775/plate-01.webp',
        sourceLabel: 'Альбом М. Бенуа (1775)',
        titleRu: 'Сбор и первичная обработка сырья',
        attributionRu:
          'Art de faire le papier à la Chine, по записям М. Бенуа (1775). Общественное достояние.',
      },
    ],
  },
  {
    number: 2,
    shortTitleRu: 'Вымачивание и варка',
    titleRu: 'Шаг 2. Вымачивание и выварка в известковом растворе',
    descriptionRu:
      'Сырьё долго вымачивают в проточной воде, чтобы снять грубую кору, а затем вываривают в чане с известью и золой — так волокна размягчаются и светлеют.',
    actionHintRu: 'Сравните минскую ксилографию и цинскую акварель, затем переходите к измельчению.',
    plates: [
      {
        id: 'tkw-2',
        src: './assets/historical/tiangong-kaiwu/step-2-boiling.webp',
        sourceLabel: 'Тяньгун кайу (1637)',
        titleRu: 'Выварка волокна в деревянном чане над печью',
        attributionRu:
          'Сун Инсин. «Тяньгун кайу» (1637), гравюра: выварка волокна. Общественное достояние.',
      },
      {
        id: 'benoist-2',
        src: './assets/historical/benoist-1775/plate-02.webp',
        sourceLabel: 'Альбом М. Бенуа (1775)',
        titleRu: 'Промывка и обработка размягчённой массы',
        attributionRu:
          'Art de faire le papier à la Chine, по записям М. Бенуа (1775). Общественное достояние.',
      },
    ],
  },
  {
    number: 3,
    shortTitleRu: 'Измельчение',
    titleRu: 'Шаг 3. Толчение волокна в однородную массу',
    descriptionRu:
      'Вываренные волокна толкут в ступах или на водяных мельницах, пока они не превратятся в нежную молочную пульпу, готовую к черпанию.',
    actionHintRu: 'Обратите внимание на сходство китайской и европейской водяной толчеи в «Энциклопедии».',
    plates: [
      {
        id: 'benoist-3',
        src: './assets/historical/benoist-1775/plate-03.webp',
        sourceLabel: 'Альбом М. Бенуа (1775)',
        titleRu: 'Измельчение и подготовка бумажной массы',
        attributionRu:
          'Art de faire le papier à la Chine, по записям М. Бенуа (1775). Общественное достояние.',
      },
      {
        id: 'enc-1',
        src: './assets/historical/encyclopedie-1767/papeterie-pl-01.webp',
        sourceLabel: 'Энциклопедия (1767)',
        titleRu: 'Европейская бумажная мельница и размол массы',
        attributionRu:
          'Энциклопедия Д. Дидро и Ж. Д’Аламбера, том IV гравюр (1767), раздел «Papeterie», табл. 1. Общественное достояние.',
      },
    ],
  },
  {
    number: 4,
    shortTitleRu: 'Черпание листа',
    titleRu: 'Шаг 4. Черпание бумажной массы бамбуковой сеткой',
    descriptionRu:
      'Главный момент ремесла: мастер погружает тонкую бамбуковую сетку (лянь · 帘) в чан с водой и волокнами и плавно поднимает её. В трактате «Тяньгун кайу» сказано: «лёгкое движение даёт тонкий лист, глубокое — плотный».',
    actionHintRu: 'Зажмите и плавно проведите сеткой по чану слева направо (или нажмите кнопку ниже).',
    plates: [
      {
        id: 'tkw-3',
        src: './assets/historical/tiangong-kaiwu/step-3-scooping.webp',
        sourceLabel: 'Тяньгун кайу (1637)',
        titleRu: 'Черпание бумажной массы бамбуковой сеткой',
        attributionRu:
          'Сун Инсин. «Тяньгун кайу» (1637), гравюра: черпание бумажной массы сеткой. Общественное достояние.',
      },
      {
        id: 'enc-10',
        src: './assets/historical/encyclopedie-1767/papeterie-pl-10.webp',
        sourceLabel: 'Энциклопедия (1767)',
        titleRu: 'Черпание листа у чана в европейской мастерской',
        attributionRu:
          'Энциклопедия Д. Дидро и Ж. Д’Аламбера, том IV гравюр (1767), раздел «Papeterie», табл. 10. Общественное достояние.',
      },
    ],
  },
  {
    number: 5,
    shortTitleRu: 'Прессование',
    titleRu: 'Шаг 5. Перенос влажного листа и прессование',
    descriptionRu:
      'Свежеотлитые листы осторожно складывают стопкой на деревянной доске и придавливают тяжёлым рычажным прессом, чтобы удалить лишнюю воду.',
    actionHintRu: 'Нажмите далее, чтобы высушить ваш лист и рассмотреть его фактуру.',
    plates: [
      {
        id: 'tkw-4',
        src: './assets/historical/tiangong-kaiwu/step-4-pressing.webp',
        sourceLabel: 'Тяньгун кайу (1637)',
        titleRu: 'Снятие влажных листов и прессование стопы',
        attributionRu:
          'Сун Инсин. «Тяньгун кайу» (1637), гравюра: прессование листов. Общественное достояние.',
      },
      {
        id: 'benoist-4',
        src: './assets/historical/benoist-1775/plate-04.webp',
        sourceLabel: 'Альбом М. Бенуа (1775)',
        titleRu: 'Отжим влаги под прессом',
        attributionRu:
          'Art de faire le papier à la Chine, по записям М. Бенуа (1775). Общественное достояние.',
      },
    ],
  },
  {
    number: 6,
    shortTitleRu: 'Сушка и лист',
    titleRu: 'Шаг 6. Сушка и раскрытие фактуры готового листа',
    descriptionRu:
      'Листы бережно разделяют и сушат на тёплой кирпичной стене или развешивают на верёвках под крышей. Ниже — фактура вашего листа и его историческое применение.',
    actionHintRu: 'Изучите готовый образец или попробуйте отлить лист из другого волокна.',
    plates: [
      {
        id: 'tkw-5',
        src: './assets/historical/tiangong-kaiwu/step-5-drying.webp',
        sourceLabel: 'Тяньгун кайу (1637)',
        titleRu: 'Сушка бумажных листов на тёплой кирпичной стене',
        attributionRu:
          'Сун Инсин. «Тяньгун кайу» (1637), гравюра: сушка листов на тёплой стене. Общественное достояние.',
      },
      {
        id: 'enc-12',
        src: './assets/historical/encyclopedie-1767/papeterie-pl-12.webp',
        sourceLabel: 'Энциклопедия (1767)',
        titleRu: 'Сушильня с развешанными листами бумаги',
        attributionRu:
          'Энциклопедия Д. Дидро и Ж. Д’Аламбера, том IV гравюр (1767), раздел «Papeterie», табл. 12. Общественное достояние.',
      },
      {
        id: 'benoist-5',
        src: './assets/historical/benoist-1775/plate-05.webp',
        sourceLabel: 'Альбом М. Бенуа (1775)',
        titleRu: 'Сушка и сортировка готовых листов',
        attributionRu:
          'Art de faire le papier à la Chine, по записям М. Бенуа (1775). Общественное достояние.',
      },
    ],
  },
];

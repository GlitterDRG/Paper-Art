import { paperAudio } from '../audio/paperAudio';

interface ProcessBoardCard {
  stepNumber: number;
  badgeRu: string;
  titleRu: string;
  subtitleRu: string;
  sourceTagRu: string;
  plateSrc: string;
  plateAltRu: string;
}

const PROCESS_CARDS: ProcessBoardCard[] = [
  {
    stepNumber: 1,
    badgeRu: '01 · СБОР И ЗАМАЧИВАНИЕ',
    titleRu: 'Сбор и замачивание сырья',
    subtitleRu: 'Заготовка бамбука, конопли и луба в горном пруду',
    sourceTagRu: 'Тяньгун кайу (1637) · Заготовка сырья →',
    plateSrc: './assets/historical/tiangong-kaiwu/step-1-cutting.webp',
    plateAltRu: 'Гравюра из «Тяньгун кайу» (1637): заготовка и вымачивание бамбука',
  },
  {
    stepNumber: 2,
    badgeRu: '02 · ВАРКА ВОЛОКОН',
    titleRu: 'Варка волокон в чане',
    subtitleRu: 'Выварка с известью и золой для размягчения массы',
    sourceTagRu: 'Тяньгун кайу (1637) · Выварка луба →',
    plateSrc: './assets/historical/tiangong-kaiwu/step-2-boiling.webp',
    plateAltRu: 'Гравюра из «Тяньгун кайу» (1637): выварка волокна',
  },
  {
    stepNumber: 3,
    badgeRu: '03 · ТОЛЧЕНИЕ В СТУПЕ',
    titleRu: 'Толчение массы в ступе',
    subtitleRu: 'Измельчение волокон в однородную бумажную пульпу',
    sourceTagRu: 'Альбом М. Бенуа (1775) · Измельчение →',
    plateSrc: './assets/historical/benoist-1775/plate-02.webp',
    plateAltRu: 'Акварель из альбома М. Бенуа (1775): промывка и измельчение волокна',
  },
  {
    stepNumber: 4,
    badgeRu: '04 · ЧЕРПАНИЕ ПУЛЬПЫ',
    titleRu: 'Черпание бумажной пульпы',
    subtitleRu: 'Формирование влажного листа на бамбуковой сетке',
    sourceTagRu: 'Тяньгун кайу (1637) · Попробовать в Мастерской →',
    plateSrc: './assets/historical/tiangong-kaiwu/step-3-scooping.webp',
    plateAltRu: 'Гравюра из «Тяньгун кайу» (1637): черпание бумажной массы сеткой',
  },
  {
    stepNumber: 5,
    badgeRu: '05 · ПРЕССОВАНИЕ СТОПЫ',
    titleRu: 'Отжим влаги под прессом',
    subtitleRu: 'Прессование стопы влажных листов деревянным рычагом',
    sourceTagRu: 'Тяньгун кайу (1637) · Прессование →',
    plateSrc: './assets/historical/tiangong-kaiwu/step-4-pressing.webp',
    plateAltRu: 'Гравюра из «Тяньгун кайу» (1637): прессование стопы листов',
  },
  {
    stepNumber: 6,
    badgeRu: '06 · СУШКА ЛИСТОВ',
    titleRu: 'Сушка готовых листов',
    subtitleRu: 'Разглаживание на тёплой стене и просушка на верёвках',
    sourceTagRu: 'Тяньгун кайу (1637) · Сушка и готовый лист →',
    plateSrc: './assets/historical/tiangong-kaiwu/step-5-drying.webp',
    plateAltRu: 'Гравюра из «Тяньгун кайу» (1637): сушка листов на тёплой стене',
  },
];

export function mountProcessBoardSection(
  container: HTMLElement,
  onSelectStep: (stepNumber: number) => void
): void {
  container.innerHTML = `
    <section class="exhibition-hall reveal-on-scroll" id="section-process" aria-labelledby="heading-process">
      <div class="paper-sheet exhibition-banner">
        <span class="pin-brass pin-tl" aria-hidden="true"></span>
        <span class="pin-brass pin-tr" aria-hidden="true"></span>
        <h2 id="heading-process">Процесс изготовления бумаги</h2>
        <p class="exhibition-subtitle">Шесть этапов традиционного ремесла · Подлинные гравюры и акварели XVII–XVIII вв.</p>
      </div>

      <div class="process-grid">
        ${PROCESS_CARDS.map(
          (card) => `
            <article class="process-card-wrap">
              <div class="paper-sheet deckle-edge process-card">
                <span class="pin-brass pin-tc" aria-hidden="true"></span>
                <span class="clip-metal" aria-hidden="true"></span>

                <div class="process-badge">${card.badgeRu}</div>

                <div class="process-plate-frame">
                  <img src="${card.plateSrc}" alt="${card.plateAltRu}" loading="lazy" />
                </div>

                <h3>${card.titleRu}</h3>
                <p class="process-subtitle">${card.subtitleRu}</p>

                <button
                  type="button"
                  class="process-link-tag"
                  data-process-step="${card.stepNumber}"
                >
                  <span class="pin-brass pin-mini" aria-hidden="true"></span>
                  ${card.sourceTagRu}
                </button>
              </div>
            </article>
          `
        ).join('')}
      </div>
    </section>
  `;

  container.querySelectorAll<HTMLButtonElement>('[data-process-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const step = Number(btn.dataset.processStep);
      if (step >= 1 && step <= 6) {
        paperAudio.playPaperRustle(0.45);
        onSelectStep(step);
      }
    });
  });
}

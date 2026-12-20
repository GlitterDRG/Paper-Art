import heading from './raw/heading.html?raw';
import './raw/raw.css';

const atlasPath = './assets/historical/botanical/';
const plants = [
  {
    id: 'bamboo',
    name: 'Бамбук',
    latin: 'Bambusa bambos',
    overview: 'Злак с одревесневающими стеблями и узкими листьями. На таблице видны растение целиком и его ветви.',
    part: 'Молодые стебли',
    fiber: 'Молодые стебли вымачивали и варили, затем толкли размягчённые волокна.',
    history: 'Подготовка бамбука для бумаги показана в трактате Сун Инсина «Тяньгун кайу» (1637).',
    credit: 'Ф. М. Бланко, «Flora de Filipinas», атлас I (издание 1877–1883).',
    source: 'https://commons.wikimedia.org/wiki/File:Bambusa_bambos_Blanco1.100b-original.png',
  },
  {
    id: 'hemp',
    name: 'Конопля посевная',
    latin: 'Cannabis sativa',
    overview: 'Травянистое растение с пальчато-сложными листьями. На таблице показаны цветки, плоды и семена.',
    part: 'Луб стебля',
    fiber: 'Из наружного слоя стебля выделяли длинные прочные волокна для бумажной массы.',
    history: 'Конопля была одним из ранних видов сырья для бумажных мастерских Китая.',
    credit: 'В. О. Мюллер, «Köhler’s Medizinal-Pflanzen» (1887).',
    source: 'https://commons.wikimedia.org/wiki/File:Cannabis_sativa_Koehler_drawing.jpg',
  },
  {
    id: 'mulberry',
    name: 'Бруссонетия бумажная',
    latin: 'Broussonetia papyrifera',
    overview: 'Бумажная шелковица — дерево семейства тутовых. На таблице видны цельные и лопастные листья, цветки и красное соплодие.',
    part: 'Внутренний слой коры',
    fiber: 'От наружной коры отделяли луб — слой длинных, гибких волокон.',
    history: 'Луб бруссонетии применяли в бумагоделании Восточной Азии, в том числе для традиционной корейской бумаги.',
    credit: '«Traité des arbres et arbustes» (1801). Скан Нью-Йоркской публичной библиотеки.',
    source: 'https://commons.wikimedia.org/wiki/File:Broussonetia_papyrifera_-_Broussonet_%C3%A0_papier_(NYPL_b14485031-1108798).tiff',
  },
] as const;

export function renderRawView(container: HTMLElement): void {
  container.innerHTML = `
    <section class="raw-board" aria-labelledby="raw-heading">
      ${heading}
      <div class="raw-exhibition">
        <div class="raw-catalogue" role="group" aria-label="Виды растительного сырья">
          ${plants.map((plant, index) => `
            <button type="button" class="raw-pick" aria-pressed="${index === 0}" aria-controls="raw-plate raw-description">
              <img class="raw-pin" src="./assets/raw/6799e5bb5dfaab0e.svg" alt="" />
              <img class="raw-thumb" src="${atlasPath}${plant.id}-plate-thumb.webp" alt="" />
              <span>${plant.name}</span>
            </button>
          `).join('')}
        </div>
        <figure class="raw-plate" id="raw-plate">
          <img />
        </figure>
        <article class="raw-description" id="raw-description" aria-labelledby="raw-plant-name">
          <h2 id="raw-plant-name" aria-live="polite"></h2>
          <p class="raw-latin" lang="la"></p>
          <p class="raw-overview"></p>
          <dl class="raw-material-fact">
            <dt>Что шло в работу</dt>
            <dd></dd>
          </dl>
          <h3>Подготовка волокна</h3>
          <p class="raw-fiber"></p>
          <h3>Историческое применение</h3>
          <p class="raw-history"></p>
          <footer class="raw-credit">
            Ботаническая таблица: <a target="_blank" rel="noopener"></a> Общественное достояние.
          </footer>
        </article>
      </div>
    </section>
  `;

  const picks = [...container.querySelectorAll<HTMLButtonElement>('.raw-pick')];
  const plate = container.querySelector<HTMLImageElement>('.raw-plate img')!;
  const description = container.querySelector<HTMLElement>('.raw-description')!;
  const name = description.querySelector('h2')!;
  const latin = description.querySelector('.raw-latin')!;
  const overview = description.querySelector('.raw-overview')!;
  const part = description.querySelector('dd')!;
  const fiber = description.querySelector('.raw-fiber')!;
  const history = description.querySelector('.raw-history')!;
  const credit = description.querySelector('a')!;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let selected = -1;

  function select(index: number) {
    if (index === selected) return;
    const animate = selected !== -1 && !reduceMotion.matches;
    selected = index;
    const plant = plants[index];
    picks.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    name.textContent = plant.name;
    latin.textContent = plant.latin;
    overview.textContent = plant.overview;
    part.textContent = plant.part;
    fiber.textContent = plant.fiber;
    history.textContent = plant.history;
    plate.alt = `${plant.name} · ${plant.latin}. Ботаническая таблица.`;
    plate.src = `${atlasPath}${plant.id}-plate.webp`;
    credit.href = plant.source;
    credit.textContent = plant.credit;
    if (animate) {
      for (const element of [plate, description]) {
        for (const animation of element.getAnimations()) animation.cancel();
        element.animate([{ opacity: .45 }, { opacity: 1 }], { duration: 380, easing: 'ease-out' });
      }
    }
  }

  picks.forEach((button, index) => button.addEventListener('click', () => select(index)));
  select(0);
}

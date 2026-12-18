import { MAP_CITIES, type MapCity } from '../data/figmaData';

export function renderMapView(container: HTMLElement): void {
  let activeCity: MapCity | null = null;

  container.innerHTML = `
    <div class="figma-screen figma-map-screen">
      <div class="figma-screen-head">
        <div class="figma-title-row">
          <h1 class="figma-h1">Путь бумаги</h1>
          <span class="figma-wave" aria-hidden="true">∿</span>
        </div>
        <p class="figma-subtitle">
          История распространения бумажного производства<br />
          от Древнего Китая до России (105 г. — XVIII в.)
        </p>
      </div>

      <div class="figma-map-body">
        <div class="figma-map-stage">
          <img class="figma-map-img" src="./assets/figma/eurasia-map.png" alt="Карта Евразии — путь бумаги" />
          ${MAP_CITIES.map(
            (c) => `
              <button
                type="button"
                class="figma-map-pin"
                data-city="${c.id}"
                style="left:${c.dotX}%;top:${c.dotY}%;"
                aria-label="${c.year} · ${c.city}"
              >
                <span class="pin-dot"></span>
                <span class="pin-label">
                  <strong>${c.year} • ${c.city}</strong>
                  <span>${c.shortNote}</span>
                </span>
              </button>
            `
          ).join('')}
        </div>

        <aside class="figma-museum-card" id="mapDetailCard" aria-live="polite">
          <div class="figma-museum-card-inner" id="mapCardContent">
            <div class="map-card-empty">
              <div class="card-kicker">МАРШРУТ ЭКСПОЗИЦИИ</div>
              <h3>Выберите точку на карте</h3>
              <p>Нажмите на любой город на карте Евразии или на хронологической шкале ниже, чтобы открыть архивную карточку этапа.</p>
            </div>
          </div>
        </aside>
      </div>

      <div class="figma-map-timeline" role="tablist" aria-label="Хронологическая шкала">
        <div class="timeline-line" aria-hidden="true"></div>
        ${MAP_CITIES.map(
          (c) => `
            <button type="button" class="timeline-node" data-city="${c.id}">
              <span class="timeline-dot"></span>
              <span class="timeline-year">${c.year}</span>
              <span class="timeline-city">${c.city}</span>
            </button>
          `
        ).join('')}
      </div>
    </div>
  `;

  const cardContent = container.querySelector<HTMLElement>('#mapCardContent')!;

  function selectCity(cityId: string | null): void {
    activeCity = cityId ? MAP_CITIES.find((c) => c.id === cityId) || null : null;

    container.querySelectorAll<HTMLButtonElement>('[data-city]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.city === activeCity?.id);
    });

    if (!activeCity) {
      cardContent.innerHTML = `
        <div class="map-card-empty">
          <div class="card-kicker">МАРШРУТ ЭКСПОЗИЦИИ</div>
          <h3>Выберите точку на карте</h3>
          <p>Нажмите на любой город на карте Евразии или на хронологической шкале ниже, чтобы открыть архивную карточку этапа.</p>
        </div>
      `;
      return;
    }

    cardContent.innerHTML = `
      <div class="card-header-bar">
        <span class="card-year-pill">${activeCity.year} · ${activeCity.city}</span>
        <button type="button" class="card-close-btn" id="closeMapCard">Закрыть</button>
      </div>
      <div class="card-kicker">${activeCity.badge}</div>
      <h3 class="card-title">${activeCity.title}</h3>
      <div class="card-plate-wrap">
        <img src="${activeCity.plateSrc}" alt="${activeCity.title}" />
      </div>
      <div class="card-sub">${activeCity.subtitle}</div>
      <ul class="card-meta-list">
        ${activeCity.details.map((d) => `<li>${d}</li>`).join('')}
      </ul>
      <p class="card-desc">${activeCity.description}</p>
    `;

    cardContent.querySelector('#closeMapCard')?.addEventListener('click', () => selectCity(null));
  }

  container.querySelectorAll<HTMLButtonElement>('[data-city]').forEach((btn) => {
    btn.addEventListener('click', () => selectCity(btn.dataset.city || null));
  });
}

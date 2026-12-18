export type RouteId = 'home' | 'map' | 'raw' | 'tech' | 'exhibits' | 'keepsake';

export function renderHomeView(container: HTMLElement, onNavigate: (route: RouteId) => void): void {
  container.innerHTML = `
    <div class="figma-home">
      <section class="figma-hero" id="home-cover">
        <img class="figma-hero-bg" src="./assets/figma/hero-cover.png" alt="Иллюстрация традиционного изготовления бумаги" />
        <div class="figma-hero-scrim" aria-hidden="true"></div>
        <div class="figma-hero-content">
          <h1 class="figma-hero-title">Искусство<br />изготовления бумаги</h1>
          <p class="figma-hero-sub">От древних волокон конопли до шедевров каллиграфии</p>
        </div>
        <button type="button" class="figma-hero-chevron" id="heroScrollBtn" aria-label="Перейти к разделам музея">
          <img src="./assets/figma/chevron-down.svg" alt="" width="42" height="23" />
        </button>
      </section>

      <section class="figma-sections-area" id="home-sections">
        <div class="figma-transition-strip" aria-hidden="true">
          <img class="figma-transition-img" src="./assets/figma/hero-cover.png" alt="" />
          <div class="figma-transition-scrim"></div>
          <div class="figma-transition-fade"></div>
        </div>

        <div class="figma-sections-inner">
          <h2 class="figma-page-h2">Разделы музея</h2>

          <div class="figma-collages-row figma-collages-row-3">
            <button type="button" class="figma-collage-card" data-goto="map" aria-label="Карта">
              <img class="collage-base" src="./assets/figma/collage-map.png" alt="Карта — Путь бумаги" />
              <img class="collage-hover" src="./assets/figma/collage-map-hover.png" alt="" aria-hidden="true" />
            </button>
            <button type="button" class="figma-collage-card" data-goto="raw" aria-label="Сырьё">
              <img class="collage-base" src="./assets/figma/collage-raw.png" alt="Сырьё — растительные волокна" />
              <img class="collage-hover" src="./assets/figma/collage-raw-hover.png" alt="" aria-hidden="true" />
            </button>
            <button type="button" class="figma-collage-card" data-goto="tech" aria-label="Технологии">
              <img class="collage-base" src="./assets/figma/collage-tech.png" alt="Технологии изготовления бумаги" />
              <img class="collage-hover" src="./assets/figma/collage-tech-hover.png" alt="" aria-hidden="true" />
            </button>
          </div>

          <div class="figma-collages-row figma-collages-row-2">
            <button type="button" class="figma-collage-card" data-goto="exhibits" aria-label="Экспонаты">
              <img class="collage-base" src="./assets/figma/collage-exhibits.png" alt="Экспонаты музея" />
              <img class="collage-hover" src="./assets/figma/collage-exhibits-hover.png" alt="" aria-hidden="true" />
            </button>
            <button type="button" class="figma-collage-card" data-goto="keepsake" aria-label="Памятный лист">
              <img class="collage-base" src="./assets/figma/collage-keepsake.png" alt="Памятный лист выставки" />
              <img class="collage-hover" src="./assets/figma/collage-keepsake-hover.png" alt="" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  `;

  container.querySelector('#heroScrollBtn')?.addEventListener('click', () => {
    container.querySelector('#home-sections')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  container.querySelectorAll<HTMLButtonElement>('[data-goto]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.goto as RouteId;
      if (target) onNavigate(target);
    });
  });
}

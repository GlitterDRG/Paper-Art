import './home.css';

export type RouteId = 'home' | 'map' | 'raw' | 'tech' | 'exhibits' | 'keepsake';

export function renderHomeView(container: HTMLElement): void {
  container.innerHTML = `
    <div class="museum-home" aria-label="О проекте">
      <section class="home-cover" aria-labelledby="home-title">
        <img class="home-cover-art" src="./assets/figma/hero-cover.png"
             alt="Иллюстрация традиционного изготовления бумаги" fetchpriority="high" />
        <h1 id="home-title">Искусство<br />изготовления бумаги</h1>
        <p class="home-subtitle">От древних волокон конопли до шедевров каллиграфии</p>
        <a class="home-start" href="#map" data-tour-route="map">Начать путешествие →</a>
      </section>
    </div>
  `;
}

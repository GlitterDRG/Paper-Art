import './home.css';
import mapArt from './collages/map.html?raw';
import rawArt from './collages/raw.html?raw';
import techArt from './collages/tech.html?raw';
import exhibitsArt from './collages/exhibits.html?raw';
import keepsakeArt from './collages/keepsake.html?raw';

export type RouteId = 'home' | 'map' | 'raw' | 'tech' | 'exhibits' | 'keepsake';

const exhibits = [
  ['map', 'Карта', mapArt],
  ['raw', 'Сырьё', rawArt],
  ['tech', 'Технологии', techArt],
  ['exhibits', 'Экспонаты', exhibitsArt],
  ['keepsake', 'Памятный лист', keepsakeArt],
] as const;

export function renderHomeView(container: HTMLElement, onNavigate: (route: RouteId) => void): void {
  container.innerHTML = `
    <div class="museum-home" aria-label="О проекте">
      <section class="home-cover" aria-labelledby="home-title">
        <img class="home-cover-art" src="./assets/figma/hero-cover.png"
             alt="Иллюстрация традиционного изготовления бумаги" fetchpriority="high" />
        <h1 id="home-title">Искусство<br />изготовления бумаги</h1>
        <p class="home-subtitle">От древних волокон конопли до шедевров каллиграфии</p>
        <button type="button" class="home-down" aria-label="Перейти к разделам музея">
          <img src="./assets/figma/chevron-down.svg" width="42" height="23" alt="" />
        </button>
      </section>

      <section class="home-sections" aria-labelledby="home-sections-title">
        <img class="home-paper" src="./assets/figma/paper-bg.png" alt="" />
        <div class="home-transition" aria-hidden="true">
          <img src="./assets/figma/hero-cover.png" alt="" />
        </div>
        <div class="home-directory">
          <h2 id="home-sections-title" tabindex="-1">Разделы музея</h2>
          <div class="home-collages">
            ${exhibits.map(([route, label, artwork]) => `
              <a class="home-collage" href="#${route}" data-goto="${route}" aria-label="${label}">
                ${artwork}
              </a>`).join('')}
          </div>
        </div>
      </section>
    </div>
  `;
  const title = container.querySelector<HTMLElement>('#home-sections-title')!;
  container.querySelector('.home-down')!.addEventListener('click', () => {
    title.focus({ preventScroll: true });
    title.scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      block: 'start',
    });
  });

  container.querySelectorAll<HTMLAnchorElement>('[data-goto]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      onNavigate(link.dataset.goto as RouteId);
    });
  });
}

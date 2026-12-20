import './style.css';
import { renderHomeView, type RouteId } from './views/HomeView';
import { renderMapView } from './views/MapView';
import { renderRawView } from './views/RawView';
import { renderTechView } from './views/TechView';
import { renderExhibitsView } from './views/ExhibitsView';
import { mountTodaySection } from './components/TodaySection';

const NAV_ITEMS: Array<{ id: RouteId; label: string }> = [
  { id: 'home', label: 'О проекте' },
  { id: 'map', label: 'Карта' },
  { id: 'raw', label: 'Сырьё' },
  { id: 'tech', label: 'Технологии' },
  { id: 'exhibits', label: 'Экспонаты' },
  { id: 'keepsake', label: 'Памятный лист' },
];

function getInitialRoute(): RouteId {
  const hash = window.location.hash.replace('#', '') as RouteId;
  if (NAV_ITEMS.some((i) => i.id === hash)) return hash;
  return 'home';
}

function bootFigmaMuseum(): void {
  const app = document.querySelector<HTMLDivElement>('#app');
  if (!app) return;

  app.innerHTML = `
    <div class="figma-shell">
      <div class="figma-paper-bg" style="background-image: url('./assets/figma/paper-bg.png');" aria-hidden="true"></div>

      <header class="figma-header">
        <div class="figma-header-inner">
          <button type="button" class="figma-brand" data-route="home">
            <img class="figma-brand-icon" src="./assets/figma/logo-book.svg" alt="" width="34" height="33" />
            <span class="figma-brand-text">
              <span class="figma-brand-title">МУЗЕЙ КНИГИ И БУМАГИ</span>
              <span class="figma-brand-sub">ПУТЬ БУМАГИ / Интерактивное исследование</span>
            </span>
          </button>

          <nav class="figma-nav" aria-label="Навигация по экспозиции">
            ${NAV_ITEMS.map(
              (item) => `
                <button type="button" class="figma-nav-btn" data-route="${item.id}">
                  ${item.label}
                </button>
              `
            ).join('')}
          </nav>
        </div>
      </header>

      <main class="figma-main" id="figmaMain"></main>
    </div>
  `;

  const main = app.querySelector<HTMLElement>('#figmaMain')!;

  function navigate(route: RouteId, updateHash = true): void {
    if (updateHash && window.location.hash !== `#${route}`) {
      window.history.pushState(null, '', `#${route}`);
    }

    app!.querySelectorAll<HTMLButtonElement>('.figma-nav-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.route === route);
    });

    const fonts = document.querySelector<HTMLLinkElement>('#section-fonts');
    if (route !== 'home' && route !== 'map' && route !== 'raw' && fonts && !fonts.hasAttribute('href')) fonts.href = fonts.dataset.href!;

    app!.querySelector('.figma-shell')!.classList.toggle('is-home', route === 'home');
    app!.querySelector('.figma-shell')!.classList.toggle('is-map', route === 'map');
    app!.querySelector('.figma-shell')!.classList.toggle('is-raw', route === 'raw');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    switch (route) {
      case 'home':
        renderHomeView(main, (target) => navigate(target));
        break;
      case 'map':
        renderMapView(main);
        break;
      case 'raw':
        renderRawView(main);
        break;
      case 'tech':
        renderTechView(main);
        break;
      case 'exhibits':
        renderExhibitsView(main);
        break;
      case 'keepsake':
        main.innerHTML = `<div class="figma-keepsake-host" id="keepsakeHost"></div>`;
        mountTodaySection(main.querySelector('#keepsakeHost')!);
        break;
    }
  }

  app.querySelectorAll<HTMLButtonElement>('[data-route]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const r = btn.dataset.route as RouteId;
      if (r) navigate(r);
    });
  });

  window.addEventListener('keydown', (event) => {
    if (getInitialRoute() === 'map' && !event.altKey && !event.ctrlKey && !event.metaKey && ['ArrowLeft','ArrowRight'].includes(event.key)) {
      event.preventDefault();
      navigate(event.key === 'ArrowLeft' ? 'home' : 'tech');
      return;
    }
    if (event.key === 'ArrowRight' && !event.altKey && !event.ctrlKey && !event.metaKey && getInitialRoute() === 'home') {
      event.preventDefault();
      navigate('map');
    }
  });
  window.addEventListener('hashchange', () => navigate(getInitialRoute(), false));

  navigate(getInitialRoute(), false);
}

bootFigmaMuseum();

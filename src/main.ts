import './style.css';
import { renderHomeView, type RouteId } from './views/HomeView';
import { renderMapView } from './views/MapView';
import { renderRawView } from './views/RawView';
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
  const hash = window.location.hash.slice(1).split('/')[0] as RouteId;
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

  let disposeTech: (() => void) | undefined;
  let routeVersion = 0;
  let exhibitCode = '';

  function navigate(route: RouteId, updateHash = true): void {
    const version = ++routeVersion;
    disposeTech?.();
    disposeTech = undefined;
    if (updateHash && window.location.hash !== `#${route}`) {
      window.history.pushState(null, '', `#${route}`);
    }

    app!.querySelectorAll<HTMLButtonElement>('.figma-nav-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.route === route);
    });

    app!.querySelector('.figma-shell')!.classList.toggle('is-home', route === 'home');
    app!.querySelector('.figma-shell')!.classList.toggle('is-map', route === 'map');
    app!.querySelector('.figma-shell')!.classList.toggle('is-raw', route === 'raw');
    app!.querySelector('.figma-shell')!.classList.toggle('is-tech', route === 'tech');
    app!.querySelector('.figma-shell')!.classList.toggle('is-exhibits', route === 'exhibits');
    app!.querySelector('.figma-shell')!.classList.toggle('is-keepsake', route === 'keepsake');
    if (route !== 'exhibits') app!.querySelector('.figma-shell')!.classList.remove('is-exhibit-stand');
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
        main.replaceChildren();
        void import('./views/TechView').then(({ renderTechView }) => {
          if (version === routeVersion) disposeTech = renderTechView(main);
        }).catch(error => {
          if (version !== routeVersion) return;
          console.error(error);
          const retry = document.createElement('button');
          retry.textContent = 'Повторить загрузку';
          retry.onclick = () => navigate('tech', false);
          main.replaceChildren(retry);
        });
        break;
      case 'exhibits':
        {
          const previous = exhibitCode;
          exhibitCode = window.location.hash.split('/')[1] ?? '';
          renderExhibitsView(main, exhibitCode, previous);
        }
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
    if (getInitialRoute() === 'keepsake' && event.key === 'ArrowLeft' && !event.altKey && !event.ctrlKey && !event.metaKey &&
      !(event.target as HTMLElement).closest('input, textarea, [contenteditable]')) {
      event.preventDefault();
      navigate('exhibits');
      return;
    }
    if (window.location.hash === '#exhibits' && !event.altKey && !event.ctrlKey && !event.metaKey && ['ArrowLeft','ArrowRight'].includes(event.key)) {
      event.preventDefault();
      navigate(event.key === 'ArrowLeft' ? 'tech' : 'keepsake');
      return;
    }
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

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
        <a class="figma-next" hidden><span></span><span class="figma-next-compact" aria-hidden="true"></span></a>
      </header>

      <main class="figma-main" id="figmaMain"></main>
    </div>
  `;

  const main = app.querySelector<HTMLElement>('#figmaMain')!;
  const shell = app.querySelector<HTMLElement>('.figma-shell')!;
  const nextLink = app.querySelector<HTMLAnchorElement>('.figma-next')!;
  const [nextLabel, nextCompactLabel] = nextLink.querySelectorAll('span');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  let disposeTech: (() => void) | undefined;
  let activeRoute: RouteId | undefined;
  let pageSlide: Animation | undefined;
  let routeVersion = 0;
  let exhibitCode = '';

  function show(
    route: RouteId,
    code: string,
    focusHeading: boolean,
    renderTech?: typeof import('./views/TechView').renderTechView,
  ): void {
    const previousRoute = activeRoute;
    activeRoute = route;
    pageSlide?.cancel();
    pageSlide = undefined;
    shell.classList.remove('is-route-sliding');
    disposeTech?.();
    disposeTech = undefined;

    app!.querySelectorAll<HTMLButtonElement>('.figma-nav-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.route === route);
    });
    for (const { id } of NAV_ITEMS) shell.classList.toggle(`is-${id}`, route === id);
    if (route !== 'exhibits') shell.classList.remove('is-exhibit-stand');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    switch (route) {
      case 'home':
        renderHomeView(main);
        break;
      case 'map':
        renderMapView(main);
        break;
      case 'raw':
        renderRawView(main);
        break;
      case 'tech':
        if (renderTech) disposeTech = renderTech(main);
        else {
          const retry = document.createElement('button');
          retry.textContent = 'Повторить загрузку';
          retry.onclick = () => navigate('tech', false);
          main.replaceChildren(retry);
        }
        break;
      case 'exhibits':
        {
          const previous = exhibitCode;
          exhibitCode = code;
          renderExhibitsView(main, exhibitCode, previous);
        }
        break;
      case 'keepsake':
        main.innerHTML = `<div class="figma-keepsake-host" id="keepsakeHost"></div>`;
        mountTodaySection(main.querySelector('#keepsakeHost')!);
        break;
    }

    const index = NAV_ITEMS.findIndex(item => item.id === route);
    const next = NAV_ITEMS[index + 1];
    nextLink.hidden = route === 'home';
    nextLink.dataset.tourRoute = next?.id ?? 'home';
    nextLink.href = `#${nextLink.dataset.tourRoute}`;
    nextLabel.textContent = next ? `${next.label} →` : 'К началу';
    nextCompactLabel.textContent = next ? 'Далее →' : 'К началу';
    nextLink.setAttribute('aria-label', next ? `Далее · ${next.label}` : 'К началу');

    if (focusHeading) {
      const heading = main.querySelector('h1');
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
    }

    if (previousRoute && previousRoute !== route && !reduceMotion.matches) {
      const direction = index > NAV_ITEMS.findIndex(item => item.id === previousRoute) ? 1 : -1;
      const distance = Math.min(window.innerWidth * .18, 180) * direction;
      shell.classList.add('is-route-sliding');
      const slide = main.animate([
        { transform: `translateX(${distance}px)`, opacity: .36 },
        { transform: 'translateX(0)', opacity: 1 },
      ], { duration: 340, easing: 'cubic-bezier(.22,.72,.28,1)' });
      pageSlide = slide;
      slide.addEventListener('finish', () => {
        if (pageSlide !== slide) return;
        shell.classList.remove('is-route-sliding');
        pageSlide = undefined;
      }, { once: true });
    }
  }

  function navigate(route: RouteId, updateHash = true, focusHeading = false): void {
    const version = ++routeVersion;
    if (updateHash && window.location.hash !== `#${route}`) {
      window.history.pushState(null, '', `#${route}`);
    }
    if (route !== 'tech') {
      const code = route === 'exhibits' ? window.location.hash.split('/')[1] ?? '' : '';
      show(route, code, focusHeading);
      return;
    }
    // Keep the current page visible until the lazy-loaded destination can render.
    void import('./views/TechView').then(({ renderTechView }) => {
      if (version === routeVersion) show(route, '', focusHeading, renderTechView);
    }).catch(error => {
      if (version !== routeVersion) return;
      console.error(error);
      show(route, '', focusHeading);
    });
  }

  app.querySelectorAll<HTMLButtonElement>('[data-route]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const r = btn.dataset.route as RouteId;
      if (r) navigate(r);
    });
  });

  app.addEventListener('click', (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[data-tour-route]');
    if (!link || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    navigate(link.dataset.tourRoute as RouteId, true, event.detail === 0);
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

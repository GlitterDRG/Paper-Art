import './style.css';
import { paperAudio } from './audio/paperAudio';
import { mountJourneySection } from './components/JourneySection';
import { mountProcessBoardSection } from './components/ProcessBoardSection';
import { mountWorkshopSection } from './components/WorkshopSection';
import { mountCollectionSection } from './components/CollectionSection';
import { mountTodaySection } from './components/TodaySection';

function bootMuseum(): void {
  const app = document.querySelector<HTMLDivElement>('#app');
  if (!app) return;

  app.innerHTML = `
    <div class="museum-shell-full">
      <header class="museum-topbar-sticky">
        <div class="museum-topbar-inner">
          <a class="museum-brand" href="#top">Музей книги и бумаги</a>
          <nav class="museum-nav" aria-label="Разделы экспозиции">
            <a class="nav-slip is-active" href="#section-journey" data-nav="journey">Карта</a>
            <a class="nav-slip" href="#section-process" data-nav="process">Сырьё и процесс</a>
            <a class="nav-slip" href="#section-workshop" data-nav="workshop">Технологии</a>
            <a class="nav-slip" href="#section-collection" data-nav="collection">Экспонаты</a>
            <a class="nav-slip" href="#section-today" data-nav="today">Памятный лист</a>
            <button type="button" class="audio-toggle" data-audio-toggle>
              Звук: Выкл.
            </button>
          </nav>
        </div>
      </header>

      <div class="museum-page" id="top">
        <section class="paper-sheet deckle-edge hero-manifesto">
          <span class="pin-brass pin-tl" aria-hidden="true"></span>
          <span class="pin-brass pin-tr" aria-hidden="true"></span>
          <span class="pin-brass pin-bl" aria-hidden="true"></span>
          <span class="pin-brass pin-br" aria-hidden="true"></span>
          <span class="hero-kicker">Интерактивный цифровой музей · 2026</span>
          <h1>Искусство изготовления бумаги</h1>
          <p class="hero-lead">
            «Путь бумаги» соединяет древнекитайское ремесло, маршруты распространения листа по Евразии и России, подлинные музейные памятники и памятный лист выставки.
          </p>
          <div class="hero-actions">
            <a class="btn-paper btn-primary" href="#section-journey">Начать маршрут →</a>
            <a class="btn-paper btn-secondary" href="#section-workshop">Сразу к технологиям</a>
          </div>
          <nav class="hero-sections-bar" aria-label="Пять разделов музея">
            <a class="hero-section-pill" href="#section-journey">01 · Карта</a>
            <a class="hero-section-pill" href="#section-process">02 · Сырьё и процесс</a>
            <a class="hero-section-pill" href="#section-workshop">03 · Технологии</a>
            <a class="hero-section-pill" href="#section-collection">04 · Экспонаты</a>
            <a class="hero-section-pill" href="#section-today">05 · Памятный лист</a>
          </nav>
        </section>

        <div data-mount-journey></div>
        <div data-mount-process></div>
        <div data-mount-workshop></div>
        <div data-mount-collection></div>
        <div data-mount-today></div>
      </div>
    </div>
  `;

  mountJourneySection(app.querySelector('[data-mount-journey]')!);
  const workshopApi = mountWorkshopSection(app.querySelector('[data-mount-workshop]')!);
  mountCollectionSection(app.querySelector('[data-mount-collection]')!);

  mountProcessBoardSection(app.querySelector('[data-mount-process]')!, (stepNumber) => {
    workshopApi.gotoStep(stepNumber);
    document.getElementById('section-workshop')?.scrollIntoView({ behavior: 'smooth' });
  });

  mountTodaySection(app.querySelector('[data-mount-today]')!);

  // Audio toggle
  const audioBtn = app.querySelector<HTMLButtonElement>('[data-audio-toggle]');
  audioBtn?.addEventListener('click', () => {
    const on = paperAudio.toggle();
    audioBtn.textContent = on ? 'Звук: Вкл.' : 'Звук: Выкл.';
    audioBtn.classList.toggle('is-on', on);
  });

  // Scroll-reveal animation & active nav highlighting
  const navLinks = app.querySelectorAll<HTMLAnchorElement>('[data-nav]');
  const sections = ['journey', 'process', 'workshop', 'collection', 'today']
    .map((key) => ({ key, el: document.getElementById(`section-${key}`) }))
    .filter((s): s is { key: string; el: HTMLElement } => Boolean(s.el));

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        }
      },
      { threshold: 0.08 }
    );

    app.querySelectorAll('.reveal-on-scroll').forEach((el) => revealObserver.observe(el));

    const navObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id.replace('section-', '');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.dataset.nav === id);
            });
          }
        }
      },
      { rootMargin: '-25% 0px -55% 0px' }
    );

    sections.forEach((s) => navObserver.observe(s.el));
  } else {
    app.querySelectorAll('.reveal-on-scroll').forEach((el) => el.classList.add('is-visible'));
  }
}

bootMuseum();

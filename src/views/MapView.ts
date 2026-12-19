import heading from './map/heading.html?raw';
import overview from './map/overview.html?raw';
import timeline from './map/timeline.html?raw';
import cards from './map/cards.html?raw';
import focusStates from './map/focus.json';
import './map/map.css';

type City = keyof typeof focusStates;
type Layer = 'shade' | 'marker' | 'outline' | 'tick' | 'progress' | 'caption';
const mapLayers: Layer[] = ['marker', 'outline'];
const timeLayers: Layer[] = ['progress', 'tick', 'caption'];

function parseLayer(markup: string): HTMLElement {
  const template = document.createElement('template');
  template.innerHTML = markup;
  return template.content.firstElementChild as HTMLElement;
}

export function renderMapView(container: HTMLElement): void {
  container.innerHTML = `
    <section class="route-board" aria-label="Путь бумаги">
      <div class="route-heading">${heading}</div>
      <div class="route-map" role="group" aria-label="Карта Евразии">${overview}</div>
      <div class="route-time" role="group" aria-label="Хронология">${timeline}</div>
      <div class="route-mobile-time" role="group" aria-label="Хронология"></div>
      <aside class="route-card-stack" aria-label="Карточка экспоната" aria-live="polite">${cards}
        <button type="button" class="route-close" hidden>Закрыть</button>
      </aside>
    </section>
  `;
  const board = container.querySelector<HTMLElement>('.route-board')!;
  const map = board.querySelector<HTMLElement>('.route-map')!;
  const mapFocus = map.querySelector<HTMLElement>('.route-focus')!;
  const timeFocus = board.querySelector<HTMLElement>('.timeline-focus')!;
  const mobileTime = board.querySelector<HTMLElement>('.route-mobile-time')!;
  const close = board.querySelector<HTMLButtonElement>('.route-close')!;
  const layers = new Map<Layer, HTMLElement>();
  const masks = new Map<City, HTMLElement>();
  for (const [key, state] of Object.entries(focusStates)) {
    const mask = parseLayer(state.shade);
    mask.className = 'route-animated';
    mask.style.opacity = '0';
    masks.set(key as City, mask);
    mapFocus.append(mask);
  }
  let selected: City | null = null;
  let opener: HTMLButtonElement | null = null;

  for (const hit of board.querySelectorAll<HTMLButtonElement>('.route-time [data-select]')) {
    const item = document.createElement('button');
    item.type = 'button';
    item.dataset.select = hit.dataset.select;
    item.textContent = hit.getAttribute('aria-label')!.split(' · ')[1];
    mobileTime.append(item);
  }
  const buttons = board.querySelectorAll<HTMLButtonElement>('[data-select]');
  const updateLayer = (name: Layer, markup?: string) => {
    let el = layers.get(name);
    if (!markup) {
      if (el) el.style.opacity = '0';
      return;
    }
    const next = parseLayer(markup);
    if (!el) {
      el = next;
      layers.set(name, el);
      (mapLayers.includes(name) ? mapFocus : timeFocus).append(el);
      el.className = 'route-animated';
      el.animate([{opacity:0},{opacity:1}], {duration:matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 340,easing:'ease-out'});
      return;
    }
    // Keep the same marker, timeline tick and progress line across variants so the
    // browser interpolates from the current position, even when a click interrupts it.
    el.style.cssText = next.style.cssText;
    el.style.opacity = '1';
    if (el.innerHTML !== next.innerHTML) el.replaceChildren(...next.childNodes);
  };
  function select(city: City | null) {
    selected = city;
    for (const [key, mask] of masks) mask.style.opacity = key === city ? '1' : '0';
    const state: Partial<Record<Layer,string>> = city ? focusStates[city] : {};
    for (const name of [...mapLayers,...timeLayers]) updateLayer(name,state[name]);
    board.querySelectorAll<HTMLElement>('[data-card]').forEach(card => {
      const active = card.dataset.card === city;
      card.classList.toggle('visible',active);
      card.inert = !active;
      card.setAttribute('aria-hidden',String(!active));
    });
    for (const btn of buttons) btn.setAttribute('aria-pressed',String(city===btn.dataset.select));
    board.classList.toggle('has-selection',!!city);
    close.hidden = !city;
  }
  for (const button of buttons) button.addEventListener('click', () => {
    const city = button.dataset.select as City;
    if (selected===city) {
      if (map.contains(button)) select(null);
      return;
    }
    opener = button;
    select(city);
  });
  map.addEventListener('click', event => {
    if (!(event.target as Element).closest('[data-select]')) select(null);
  });
  function dismiss() {
    select(null);
    opener?.focus({preventScroll:true});
  }
  close.addEventListener('click',dismiss);
  board.addEventListener('keydown',e=>{if(e.key==='Escape' && selected) dismiss();});
  select(null);
}

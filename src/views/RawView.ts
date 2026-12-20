import heading from './raw/heading.html?raw';
import bamboo from './raw/bamboo.html?raw';
import hemp from './raw/hemp.html?raw';
import mulberry from './raw/mulberry.html?raw';
import bambooRaised from './raw/bamboo-raised.html?raw';
import hempRaised from './raw/hemp-raised.html?raw';
import mulberryRaised from './raw/mulberry-raised.html?raw';
import './raw/raw.css';

const papers = {
  bamboo: { name: 'Бамбук', layout: bamboo, raised: bambooRaised, bleed: 2 },
  hemp: { name: 'Конопля', layout: hemp, raised: hempRaised, bleed: 7 },
  mulberry: { name: 'Луб бруссонетии', layout: mulberry, raised: mulberryRaised, bleed: 4 },
};
type Material = keyof typeof papers;
type Point = { x: number; y: number };

export function renderRawView(container: HTMLElement): void {
  container.innerHTML = `
    <section class="raw-board" aria-label="Сырьё">
      ${heading}
      <div class="raw-material"></div>
      <dialog class="raw-lightbox" aria-label="Осмотр бумаги на просвет">
        <div class="raw-lightbox-inner"></div>
        <button type="button" class="raw-lower">Опустить</button>
      </dialog>
    </section>
  `;

  const board = container.querySelector<HTMLElement>('.raw-board')!;
  const outlet = board.querySelector<HTMLElement>('.raw-material')!;
  const dialog = board.querySelector<HTMLDialogElement>('dialog')!;
  const lower = dialog.querySelector<HTMLButtonElement>('.raw-lower')!;
  const display = dialog.querySelector<HTMLElement>('.raw-lightbox-inner')!;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let material: Material = 'bamboo';
  let liftButton: HTMLButtonElement;
  let animation: Animation | undefined;
  let lowering = false;

  function renderPaper(key: Material, transition = false) {
    const paper = papers[key];
    outlet.innerHTML = paper.layout;
    const sheet = outlet.querySelector<HTMLElement>('.raw-sheet')!;
    const inkstone = outlet.querySelector<HTMLButtonElement>('.raw-inkstone')!;
    liftButton = outlet.querySelector<HTMLButtonElement>('.raw-lift')!;
    const canvas = document.createElement('canvas');
    canvas.width = 1272;
    canvas.height = 456;
    canvas.className = 'raw-writing';
    canvas.setAttribute('aria-label', 'Проба тушью');
    sheet.append(canvas);
    const ctx = canvas.getContext('2d')!;
    let dipped = false;
    let last: Point | null = null;
    let contact: number | null = null;

    function setInk(loaded: boolean) {
      dipped = loaded;
      last = null;
      sheet.classList.toggle('ink-loaded', loaded);
      inkstone.setAttribute('aria-pressed', String(loaded));
    }

    function write(e: PointerEvent) {
      const r = canvas.getBoundingClientRect();
      const point = {
        x: (e.clientX - r.left) * canvas.width / r.width,
        y: (e.clientY - r.top) * canvas.height / r.height,
      };
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = e.pointerType === 'pen' && e.pressure ? 2 + 8 * e.pressure : 5;
      ctx.strokeStyle = '#27231ee8';
      ctx.shadowColor = '#34302679';
      ctx.shadowBlur = paper.bleed;
      ctx.beginPath();
      ctx.moveTo(last?.x ?? point.x - 0.12, last?.y ?? point.y);
      ctx.lineTo(point.x, point.y);
      ctx.stroke();
      last = point;
    }

    inkstone.onclick = () => {
      setInk(true);
      if (!reduceMotion.matches) inkstone.animate(
        [{ filter: 'drop-shadow(0 0 4px #9c6631)' }, { filter: 'none' }],
        { duration: 320, easing: 'ease-out' },
      );
    };
    canvas.onpointerdown = e => {
      if (!dipped || !e.isPrimary || e.button !== 0) return;
      if (e.pointerType !== 'mouse') {
        contact = e.pointerId;
        canvas.setPointerCapture(e.pointerId);
      }
      write(e);
    };
    canvas.onpointermove = e => {
      if (!dipped || !e.isPrimary || (e.pointerType !== 'mouse' && contact !== e.pointerId)) return;
      const points = e.getCoalescedEvents?.();
      for (const sample of points?.length ? points : [e]) write(sample);
    };
    canvas.onpointerleave = () => { if (contact === null) last = null; };
    canvas.onpointerup = canvas.onpointercancel = canvas.onlostpointercapture = e => {
      if (contact === e.pointerId) contact = null;
      last = null;
    };
    outlet.querySelector<HTMLButtonElement>('.raw-clear')!.onclick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      setInk(false);
    };

    const mobile = document.createElement('div');
    mobile.className = 'raw-mobile-picks';
    mobile.setAttribute('role', 'group');
    mobile.setAttribute('aria-label', 'Виды сырья');
    const plates = [...outlet.querySelectorAll<HTMLImageElement>('.raw-botany')];
    for (const [i, id] of (Object.keys(papers) as Material[]).entries()) {
      const pick = document.createElement('button');
      pick.type = 'button';
      pick.dataset.material = id;
      pick.setAttribute('aria-pressed', String(id === key));
      const plate = document.createElement('img');
      plate.src = plates[i].getAttribute('src')!;
      plate.alt = '';
      pick.append(plate, papers[id].name);
      mobile.append(pick);
    }
    outlet.prepend(mobile);

    for (const button of outlet.querySelectorAll<HTMLButtonElement>('[data-material]')) {
      button.onclick = () => {
        const next = button.dataset.material as Material;
        if (next === material) return;
        const fromMobile = mobile.contains(button);
        material = next;
        renderPaper(next, true);
        outlet.querySelector<HTMLButtonElement>(
          (fromMobile ? '.raw-mobile-picks' : '.raw-herbarium') + ' [data-material="' + next + '"]',
        )?.focus({ preventScroll: true });
      };
    }
    if (transition && !reduceMotion.matches) {
      for (const element of outlet.querySelectorAll('.raw-sheet, .raw-description, .raw-mobile-info')) {
        element.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 380, easing: 'ease-out' });
      }
    }

    liftButton.onclick = () => {
      display.innerHTML = paper.raised;
      const liftedPaper = display.querySelector<HTMLElement>('.raised-paper')!;
      liftedPaper.setAttribute('role', 'img');
      liftedPaper.setAttribute('aria-label', paper.name + ' · на просвет');
      const liftedInk = document.createElement('canvas');
      liftedInk.width = canvas.width;
      liftedInk.height = canvas.height;
      liftedInk.className = 'raw-writing';
      liftedInk.getContext('2d')!.drawImage(canvas, 0, 0);
      liftedPaper.append(liftedInk);
      dialog.showModal();
      lower.focus({ preventScroll: true });

      const from = sheet.getBoundingClientRect();
      const to = display.getBoundingClientRect();
      const dx = from.x + from.width / 2 - to.x - to.width / 2;
      const dy = from.y + from.height / 2 - to.y - to.height / 2;
      if (!reduceMotion.matches) animation = display.animate(
        [
          { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + from.width / to.width + ')', opacity: 0.4 },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 240, easing: 'ease-in-out' },
      );
    };
  }

  function lowerPaper() {
    if (!dialog.open || lowering) return;
    animation?.cancel();
    if (reduceMotion.matches) {
      dialog.close();
      return;
    }
    lowering = true;
    animation = display.animate([{opacity:1},{opacity:0}], {duration:160,easing:'ease-in',fill:'forwards'});
    animation.onfinish = () => dialog.close();
  }

  // Keep the controls tappable immediately after a touch drawing gesture.
  // Mouse, keyboard and assistive technology still use the button's native click.
  let touchPress: { element: HTMLButtonElement; x: number; y: number } | null = null;
  board.addEventListener('pointerdown', event => {
    const element = (event.target as Element).closest('button');
    if (event.pointerType === 'touch' && event.isPrimary && element) {
      touchPress = { element, x: event.clientX, y: event.clientY };
    }
  });
  board.addEventListener('pointercancel', () => { touchPress = null; });
  board.addEventListener('pointerup', event => {
    if (event.pointerType !== 'touch' || !event.isPrimary || !touchPress) return;
    const { element, x, y } = touchPress;
    touchPress = null;
    if (Math.hypot(event.clientX - x, event.clientY - y) < 12 && element.contains(event.target as Node)) {
      element.click();
    }
  });
  board.addEventListener('click', event => {
    if (event instanceof PointerEvent && event.pointerType === 'touch' && (event.target as Element).closest('button')) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, { capture: true });

  lower.onclick = lowerPaper;
  dialog.addEventListener('cancel', event => { event.preventDefault(); lowerPaper(); });
  dialog.addEventListener('click', event => { if (event.target === dialog) lowerPaper(); });
  dialog.addEventListener('close', () => {
    animation?.cancel();
    lowering = false;
    display.replaceChildren();
    liftButton.focus({ preventScroll: true });
  });
  renderPaper(material);
}

import layerMarkup from './tech/layers.html?raw';
import designStates from './tech/states.json';
import { mountInkRing } from './tech/inkRing';
import './tech/tech.css';

type Fragment = 'heading' | 'scene' | 'leader' | 'detail' | 'foot' | 'navigation';
type State = Record<Fragment, number> & {
  step: number;
  title: string;
  close?: string;
  audio: boolean;
  next?: string;
  reopen?: boolean;
};

const states: Record<string, State> = designStates;
const baseSteps = ['65:275', '80:8704', '98:361', '103:393', '104:421', '105:453'];
const heating = [
  { frame: '80:8890', duration: 1650, easing: 'ease-out' },
  { frame: '86:618', duration: 1650, easing: 'linear' },
  { frame: '80:9262', duration: 1700, easing: 'ease-out' },
];
const source = document.createElement('template');
source.innerHTML = layerMarkup;
const templates = [...source.content.querySelectorAll<HTMLTemplateElement>('template')];

export function renderTechView(container: HTMLElement): () => void {
  const events = new AbortController();
  const { signal } = events;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  container.innerHTML = `
    <section class="tech-board" aria-label="Технологии">
      <div class="tech-heading"></div>
      <div class="tech-scene">
        <div class="tech-scene-layers"></div>
        <div class="tech-ink-ring" aria-hidden="true">
          <canvas class="tech-ink-guide"></canvas>
          <canvas class="tech-ink-stroke"></canvas>
        </div>
        <button type="button" class="tech-bellows" hidden
          aria-label="Удерживайте, чтобы подложить дрова"
          aria-describedby="tech-fire-tip"><span id="tech-fire-tip">Удерживайте, чтобы подложить дрова</span></button>
      </div>
      <div class="tech-leader-group" aria-hidden="true"></div>
      <aside class="tech-reading" aria-label="Материалы экспозиции" aria-live="polite"></aside>
      <div class="tech-foot"></div>
      <nav class="tech-navigation" aria-label="Шаги технологии"></nav>
      <span class="tech-status" role="status"></span>
      <audio preload="none"></audio>
    </section>
  `;
  const board = container.querySelector<HTMLElement>('.tech-board')!;
  const scene = board.querySelector<HTMLElement>('.tech-scene')!;
  const ring = scene.querySelector<HTMLElement>('.tech-ink-ring')!;
  const paintInk = mountInkRing(ring, reduceMotion);
  const slots = {
    heading: board.querySelector<HTMLElement>('.tech-heading')!,
    scene: board.querySelector<HTMLElement>('.tech-scene-layers')!,
    leader: board.querySelector<HTMLElement>('.tech-leader-group')!,
    detail: board.querySelector<HTMLElement>('.tech-reading')!,
    foot: board.querySelector<HTMLElement>('.tech-foot')!,
    navigation: board.querySelector<HTMLElement>('.tech-navigation')!,
  };
  const bellows = board.querySelector<HTMLButtonElement>('.tech-bellows')!;
  const tip = board.querySelector<HTMLElement>('#tech-fire-tip')!;
  const status = board.querySelector<HTMLElement>('.tech-status')!;
  const audio = board.querySelector<HTMLAudioElement>('audio')!;
  const drawn = new Map<Fragment, number>();
  let current = baseSteps[0];
  let timer = 0;
  let holdTimer = 0;
  let held = false;
  let suppressHoldClick = false;
  let lensImage: HTMLDivElement | null = null;

  function stopSound() {
    audio.pause();
    audio.currentTime = 0;
  }

  function play(step: number) {
    const url = './assets/tech/step-' + step + '.webm';
    if (audio.getAttribute('src') !== url) audio.src = url;
    else audio.currentTime = 0;
    void audio.play().catch(() => {});
  }

  function show(id: string, fade = false, fire?: { duration: number; easing: string }) {
    const state = states[id];
    if (!state) return;
    const prior = states[current];
    current = id;
    window.clearTimeout(timer);
    const previousHeat = new Map(
      [...slots.scene.querySelectorAll<HTMLElement>('.tech-heat')].map(el => {
        const classes = el.className;
        const st = getComputedStyle(el);
        return [classes,{ left:st.left,top:st.top,width:st.width,height:st.height,opacity:st.opacity }];
      }),
    );
    for (const key of Object.keys(slots) as Fragment[]) {
      const fragment = state[key];
      if (drawn.get(key) === fragment) continue;
      slots[key].replaceChildren(templates[fragment].content.cloneNode(true));
      drawn.set(key, fragment);
      if (key === 'scene') {
        lensImage = null;
        const art = slots.scene.querySelector<HTMLElement>('.tech-watercolor')!;
        ring.style.setProperty('--tech-art-top', art.style.top);
        paintInk(Number(art.dataset.inkStage), prior.step !== state.step, fire?.duration);
      }
      if (fade && !reduceMotion.matches && key !== 'navigation') slots[key].animate(
        [{opacity:0},{opacity:1}], {duration:200, easing:prior.step===state.step ? 'ease-out' : 'ease-in-out'},
      );
      if (fire && key==='scene' && !reduceMotion.matches) {
        for (const el of slots.scene.querySelectorAll<HTMLElement>('.tech-heat')) {
          const before = previousHeat.get(el.className);
          if (!before) continue;
          const st = getComputedStyle(el);
          el.animate([before,{left:st.left,top:st.top,width:st.width,height:st.height,opacity:st.opacity}],fire);
        }
      }
    }
    slots.detail.hidden = !state.close;
    bellows.hidden = state.step !== 2 || id === '80:9262';
    bellows.dataset.reopen = String(!!state.reopen);
    tip.textContent = state.reopen ? 'Показать пояснение' : 'Удерживайте, чтобы подложить дрова';
    bellows.setAttribute('aria-label', tip.textContent);

    if (state.next && state.step !== 2) timer = window.setTimeout(() => show(state.next!), 120);
  }

  function endHold(reset: boolean) {
    window.clearTimeout(holdTimer);
    if (!held) return;
    held = false;
    scene.classList.remove('heating');
    if (reset) {
      stopSound();
      show(baseSteps[1],false,{duration:400,easing:'ease-out'});
      status.textContent = '';
    }
  }

  function startFire() {
    if (held || current !== baseSteps[1]) return;
    held = true;
    scene.classList.add('heating');
    play(2);
    status.textContent = 'Нагрев печи';
    show('90:352');
    let start = 0;
    function advance() {
      if (!held || signal.aborted) return;
      const phase = heating[start++];
      if (phase.frame === '80:9262') {
        // Finish the painted ring as the fire grows, then reveal the explanation.
        paintInk(3, false, phase.duration);
        holdTimer = window.setTimeout(() => {
          endHold(false);
          show(phase.frame, true);
          status.textContent = 'Огонь горит';
        }, phase.duration);
        return;
      }
      show(phase.frame, false, phase);
      holdTimer = window.setTimeout(advance, phase.duration);
    }
    advance();
  }

  function change(id: string, focusFrom?: HTMLButtonElement) {
    if (!states[id] || id===current) return;
    const target = states[id];
    const old = states[current];
    endHold(false);
    stopSound();
    if (target.audio) play(target.step);
    show(id, old.step !== target.step || !target.close);
    if (focusFrom?.matches(':focus-visible')) {
      const label = focusFrom.getAttribute('aria-label');
      const buttons = [...board.querySelectorAll<HTMLButtonElement>('button:not([hidden])')];
      (buttons.find(el => label && el.getAttribute('aria-label')===label)
        ?? slots.detail.querySelector<HTMLButtonElement>('.tech-close')
        ?? buttons.find(el=>el.getAttribute('aria-current')==='step'))?.focus({preventScroll:true});
    }
  }

  board.addEventListener('pointerdown', () => { suppressHoldClick = false; }, {signal, capture:true});
  board.addEventListener('click', event => {
    if (suppressHoldClick && event.detail > 0) {
      suppressHoldClick = false;
      return;
    }
    const target = event.target as HTMLElement;
    const button = target.closest<HTMLButtonElement>('button');
    if (button?.dataset.next) {
      change(button.dataset.next,button);
      if (button.classList.contains('tech-hit') && matchMedia('(max-width: 800px)').matches) {
        slots.detail.scrollIntoView({ block:'nearest', behavior:reduceMotion.matches ? 'instant' : 'smooth' });
      }
      return;
    }
    if (button === bellows && states[current].reopen) {
      change('80:9262',bellows);
    } else if (!button && !slots.detail.contains(target) && states[current].close) {
      change(states[current].close!);
    }
  }, {signal});

  bellows.addEventListener('pointerdown', event => {
    if (event.button!==0 || !event.isPrimary || states[current].reopen) return;
    event.preventDefault();
    suppressHoldClick = true;
    bellows.setPointerCapture(event.pointerId);
    startFire();
  }, {signal});
  bellows.addEventListener('keydown', event => {
    if (!['Enter',' '].includes(event.key) || states[current].reopen) return;
    event.preventDefault();
    if (!event.repeat) startFire();
  }, {signal});
  for (const type of ['pointerup','pointercancel','lostpointercapture']) bellows.addEventListener(type,()=>endHold(true),{signal});
  window.addEventListener('keyup',event=>{if (['Enter',' '].includes(event.key)) endHold(true);},{signal});
  window.addEventListener('blur',()=>endHold(true),{signal});
  board.addEventListener('keydown',event=>{
    if(event.key==='Escape' && states[current].close){event.preventDefault();change(states[current].close!);}
  }, {signal});

  function zoom(event: PointerEvent) {
    const art = scene.querySelector<HTMLElement>('.tech-watercolor');
    const photo = art?.querySelector('img');
    const lens = scene.querySelector<HTMLElement>('.tech-loupe');
    if (!art || !photo || !lens || !photo.naturalWidth) return;
    const aperture = art.getBoundingClientRect();
    const x = (event.clientX - aperture.left) / aperture.width;
    const y = (event.clientY - aperture.top) / aperture.height;
    if (Math.hypot(x-0.5,y-0.5)>0.5) {
      if (lensImage) lensImage.hidden = true;
      return;
    }
    if (!lensImage) {
      lensImage = document.createElement('div');
      lensImage.className='tech-loupe-live';
      lensImage.style.backgroundImage='url("'+photo.currentSrc+'")';
      lens.append(lensImage);
    }
    lensImage.hidden=false;
    const picture = photo.getBoundingClientRect();
    const scale = Math.max(picture.width/photo.naturalWidth, picture.height/photo.naturalHeight) * 2.5;
    const w = photo.naturalWidth * scale, h = photo.naturalHeight * scale;
    const position = (p: number,total: number,size: number) => Math.max(size-total,Math.min(0,size/2-p));
    const px = position((event.clientX-picture.left)*2.5+(w-picture.width*2.5)/2,w,lens.clientWidth);
    const py = position((event.clientY-picture.top)*2.5+(h-picture.height*2.5)/2,h,lens.clientHeight);
    lensImage.style.backgroundSize=w+'px '+h+'px';
    lensImage.style.backgroundPosition=px+'px '+py+'px';
  }
  scene.addEventListener('pointermove',zoom,{signal});
  scene.addEventListener('pointerdown',zoom,{signal});
  scene.addEventListener('pointerleave',()=>{if(lensImage)lensImage.hidden=true;},{signal});
  show(current);
  return () => {
    events.abort();
    endHold(false);
    window.clearTimeout(timer);
    stopSound();
  };
}

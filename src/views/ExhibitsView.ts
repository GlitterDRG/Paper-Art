import wallMarkup from './exhibits/wall.html?raw';
import standsMarkup from './exhibits/stands.html?raw';
import './exhibits/exhibits.css';

const source = document.createElement('template');
source.innerHTML = standsMarkup;

function fragment(selector: string): DocumentFragment {
  return source.content.querySelector<HTMLTemplateElement>(selector)!.content.cloneNode(true) as DocumentFragment;
}

const zoom = 2.5;
const duration = 220;
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

export function renderExhibitsView(container: HTMLElement, code = '', returnFrom = ''): void {
  const valid = /^EXP-0[1-6]$/.test(code);
  container.closest('.figma-shell')!.classList.toggle('is-exhibit-stand', valid);
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!valid) {
    container.innerHTML = '<section class="ex-gallery" aria-label="Экспонаты">'+wallMarkup+'</section>';
    if (returnFrom && /^EXP-0[1-6]$/.test(returnFrom)) {
      const gallery = container.firstElementChild as HTMLElement;
      if (!reduceMotion.matches) gallery.animate([{opacity:0},{opacity:1}],{duration,easing:'ease-in-out'});
      gallery.querySelector<HTMLAnchorElement>('[href="#exhibits/'+returnFrom+'"]')?.focus();
    }
    return;
  }

  const stand = document.createElement('section');
  stand.className = 'ex-stand';
  stand.setAttribute('aria-label', 'Экспонат ' + code);
  stand.append(fragment('[data-stand="'+code+'"]'));
  container.replaceChildren(stand);
  const surface = stand.querySelector<HTMLElement>('.ex-surface')!;
  const photo = stand.querySelector<HTMLImageElement>('.ex-plate img')!;
  const glow = stand.querySelector<HTMLElement>('.ex-glow')!;
  const dock = stand.querySelector<HTMLElement>('.ex-lens-dock')!;
  const spots = stand.querySelector<HTMLElement>('.ex-hotspots')!;
  const panel = stand.querySelector<HTMLElement>('.ex-detail-panel')!;
  const back = stand.querySelector<HTMLAnchorElement>('.ex-back')!;
  const lens = document.createElement('div');
  lens.className = 'ex-lens-follow';
  lens.setAttribute('aria-hidden','true');
  stand.append(lens);
  let active = 0;
  let inspecting = false;
  let point = { x: 0.5, y: 0.5 };
  let touchId: number | null = null;

  function setDetail(detail: number, keyboard = false) {
    active = detail;
    spots.replaceChildren(fragment('[data-hotspots="'+code+'-'+active+'"]'));
    if (detail) {
      panel.replaceChildren(fragment('[data-detail="'+code+'-'+active+'"]'));
      if (!reduceMotion.matches) panel.animate([{opacity:0},{opacity:1}], {duration,easing:'ease-in-out'});
    } else {
      panel.replaceChildren();
    }
    if (keyboard) spots.querySelector<HTMLButtonElement>('[data-spot="'+(active || 1)+'"]')?.focus({preventScroll:true});
  }

  function resetInspection() {
    inspecting = false;
    surface.classList.remove('is-lit');
    stand.classList.remove('is-inspecting');
  }

  function inspect(x: number,y: number) {
    const r = surface.getBoundingClientRect();
    if (!r.width || !photo.complete || !photo.naturalWidth || !photo.naturalHeight) return;
    point = { x:clamp(x,0,1),y:clamp(y,0,1) };
    inspecting = true;
    surface.classList.add('is-lit');
    stand.classList.add('is-inspecting');
    glow.style.left = point.x * 100 + '%';
    glow.style.top = point.y * 100 + '%';

    // The stand crops its source with object-fit: cover. Use the drawn bitmap,
    // including its cropped edges, for the lens so both show the same detail.
    const image = photo.getBoundingClientRect();
    const scale = Math.max(image.width/photo.naturalWidth,image.height/photo.naturalHeight);
    const width = photo.naturalWidth * scale, height = photo.naturalHeight * scale;
    const clientX = r.left+point.x*r.width, clientY = r.top+point.y*r.height;
    const imageX = (clientX-image.left+(width-image.width)/2)*zoom;
    const imageY = (clientY-image.top+(height-image.height)/2)*zoom;
    const size = lens.clientWidth;
    lens.style.backgroundImage = 'url("'+photo.currentSrc+'")';
    lens.style.backgroundSize = width*zoom+'px '+height*zoom+'px';
    lens.style.backgroundPosition = clamp(size/2-imageX,size-width*zoom,0)+'px '+clamp(size/2-imageY,size-height*zoom,0)+'px';

    const stage = stand.getBoundingClientRect();
    const viewportRight = Math.min(document.documentElement.clientWidth,stage.right);
    const rightOfPoint = clientX + 18;
    const lensX = rightOfPoint+size+10 <= viewportRight ? rightOfPoint : clientX-size-18;
    const viewportTop = Math.max(4,stage.top);
    const viewportBottom = Math.min(window.innerHeight-5,stage.bottom);
    lens.style.left = clamp(lensX,Math.max(5,stage.left),viewportRight-size-5)-stage.left+'px';
    lens.style.top = clamp(clientY-size*0.7,viewportTop,Math.max(viewportTop,viewportBottom-size))-stage.top+'px';
  }

  function inspectPointer(event: PointerEvent) {
    const r = surface.getBoundingClientRect();
    inspect((event.clientX-r.left)/r.width,(event.clientY-r.top)/r.height);
  }
  surface.addEventListener('pointermove', event => {
    if (event.pointerType==='mouse' || event.pointerType==='pen' || event.pointerId===touchId) inspectPointer(event);
  });
  surface.addEventListener('pointerdown', event => {
    if (event.pointerType==='touch' && !(event.target as Element).closest('[data-spot]')) {
      touchId = event.pointerId;
      surface.setPointerCapture(event.pointerId);
      inspectPointer(event);
    }
  });
  surface.addEventListener('pointerleave', () => { if (touchId===null) resetInspection(); });
  for (const type of ['pointerup','pointercancel','lostpointercapture']) surface.addEventListener(type,event=>{
    if ((event as PointerEvent).pointerId!==touchId) return;
    touchId=null;
    resetInspection();
  });
  surface.addEventListener('keydown', event => {
    const delta: Record<string,[number,number]> = {ArrowLeft:[-.075,0],ArrowRight:[.075,0],ArrowUp:[0,-.075],ArrowDown:[0,.075]};
    if (event.target!==surface || !delta[event.key]) return;
    event.preventDefault();
    inspect(point.x+delta[event.key][0], point.y+delta[event.key][1]);
  });
  surface.addEventListener('blur',resetInspection);
  spots.addEventListener('click', event => {
    const button = (event.target as Element).closest<HTMLButtonElement>('[data-spot]');
    if (!button) return;
    const detail=Number(button.dataset.spot);
    resetInspection();
    setDetail(detail===active ? 0 : detail,event.detail===0);
  });
  // A touch drag on the exhibit can suppress the next native click. Activate
  // a short tap directly and ignore the browser's duplicate synthesized click.
  let tap: { target: HTMLElement; x: number; y: number } | null = null;
  stand.addEventListener('pointerdown', event => {
    const target = (event.target as Element).closest<HTMLElement>('[data-spot], .ex-back');
    if (event.pointerType==='touch' && event.isPrimary && target) tap={target,x:event.clientX,y:event.clientY};
  });
  stand.addEventListener('pointercancel', () => { tap=null; });
  stand.addEventListener('pointerup', event => {
    if (event.pointerType!=='touch' || !event.isPrimary || !tap) return;
    const {target,x,y}=tap;
    tap=null;
    if (target.contains(event.target as Node) && Math.hypot(event.clientX-x,event.clientY-y)<12) target.click();
  });
  stand.addEventListener('click', event => {
    if (event instanceof PointerEvent && event.pointerType==='touch' &&
      (event.target as Element).closest('[data-spot], .ex-back')) {
      event.stopImmediatePropagation();
      event.preventDefault();
    }
  }, {capture:true});
  stand.addEventListener('keydown', event => {
    if (event.key!=='Escape') return;
    if (active) setDetail(0,true);
    else if (inspecting) resetInspection();
    else back.click();
  });
  if (!dock.querySelector('img')) dock.hidden = true;
  setDetail(0);
  if (!reduceMotion.matches) stand.animate([{opacity:0},{opacity:1}],{duration,easing:'ease-in-out'});
}

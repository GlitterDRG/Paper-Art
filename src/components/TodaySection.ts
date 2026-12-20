import { createArtwork, papers, type Paper } from './keepsake/artwork';
import sources from './keepsake/sources.html?raw';
import './keepsake/keepsake.css';

const filename = 'bumaga-segodnya-2026.png';
const sourceLabel = 'Источники, литература и авторы проекта';

export function mountTodaySection(container: HTMLElement): void {
  container.innerHTML = `
    <section class="keepsake-scroll" aria-labelledby="keepsake-heading">
      <div class="keepsake-page">
        <header class="keepsake-header">
          <h1 id="keepsake-heading">Бумага сегодня</h1>
          <p>Оставьте след на бумаге · памятный лист выставки</p>
        </header>
        <section class="keepsake-workbench" aria-label="Памятный лист выставки">
          <div class="keepsake-topline">
            <div class="keepsake-instructions">
              <h2>Оставьте след на бумаге</h2>
              <p>Напишите кистью или добавьте подпись, поставьте музейную печать и сохраните лист</p>
            </div>
            <div class="keepsake-swatches" role="group" aria-label="Выбор сорта бумаги">
              ${Object.entries(papers).map(([key,paper])=>`
                <button type="button" data-paper="${key}" aria-pressed="${key==='bamboo'}">
                  <img src="./assets/keepsake/${key}-dot.svg" alt="" />${paper.label}
                </button>`).join('')}
            </div>
          </div>
          <div class="keepsake-paper">
            <canvas id="keepsakeCanvas" width="1824" height="556" aria-label="Лист для свободного рисования"></canvas>
            <span id="canvasPlaceholder">Проведите кистью по листу…</span>
          </div>
          <div class="keepsake-actions">
            <input id="inscriptionInput" type="text" maxlength="48" autocomplete="off"
              placeholder="Ваша подпись или строка (например, «Казань, 2026»)"
              aria-label="Подпись на памятном листе" />
            <div class="keepsake-button-set">
              <button type="button" id="sealBtn" aria-pressed="false">Поставить печать</button>
              <button type="button" id="clearBtn">Очистить</button>
              <button type="button" id="saveBtn">Сохранить PNG</button>
            </div>
          </div>
          <div class="keepsake-status">
            <span id="paperMetaLabel" role="status"></span>
            <span id="sealStatus" role="status">Печать не поставлена</span>
          </div>
        </section>
      </div>
      <footer class="keepsake-footer">
        <button type="button" class="keepsake-torn-band" id="colophonToggle" aria-controls="colophonDrawer" aria-expanded="false">
          <span class="keepsake-torn-map" aria-hidden="true"><img src="./assets/figma/eurasia-map.png" alt="" /></span>
          <span class="keepsake-torn-fade" aria-hidden="true"></span>
          <img class="keepsake-torn-edge" src="./assets/keepsake/torn-edge.svg" alt="" />
          <span class="keepsake-torn-label">
            <img src="./assets/keepsake/chevron.svg" alt="" />
            <span>${sourceLabel}</span>
          </span>
        </button>
        <div class="keepsake-colophon" id="colophonDrawer" hidden>${sources}</div>
      </footer>
    </section>
    <div class="keepsake-notice" role="status" aria-live="polite" hidden>
      <button type="button"></button>
    </div>
  `;

  const page=container.querySelector<HTMLElement>('.keepsake-scroll')!;
  const find=<T extends HTMLElement>(selector:string)=>container.querySelector<T>(selector)!;
  const paperMeta=find('#paperMetaLabel');
  const status=find('#sealStatus');
  const placeholder=find('#canvasPlaceholder');
  const input=find<HTMLInputElement>('#inscriptionInput');
  const seal=find<HTMLButtonElement>('#sealBtn');
  const save=find<HTMLButtonElement>('#saveBtn');
  const toggle=find<HTMLButtonElement>('#colophonToggle');
  const label=find<HTMLElement>('.keepsake-torn-label span');
  const drawer=find('#colophonDrawer');
  const notice=find('.keepsake-notice');
  const noticeText=find<HTMLButtonElement>('.keepsake-notice button');
  const swatches=[...container.querySelectorAll<HTMLButtonElement>('[data-paper]')];
  const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
  let paper:Paper='bamboo';
  let hasInk=false;
  let stamped=false;
  let notification=0;
  let scrolling=0;
  const refreshHint=()=>{placeholder.hidden=hasInk || !!input.value.trim();};
  const artwork=createArtwork(find<HTMLCanvasElement>('#keepsakeCanvas'),()=>{
    hasInk=true;
    refreshHint();
  });

  function updatePaper() {
    paperMeta.textContent='Сорт: '+papers[paper].description+' ('+papers[paper].tint.toUpperCase()+') · фактура общедоступного архивного листа';
    for (const choice of swatches) choice.setAttribute('aria-pressed',String(choice.dataset.paper===paper));
  }
  updatePaper();
  for (const choice of swatches) choice.onclick=()=>{
    paper=choice.dataset.paper as Paper;
    artwork.setPaper(paper);
    updatePaper();
  };

  function updateSeal() {
    seal.setAttribute('aria-pressed',String(stamped));
    seal.textContent=stamped?'Убрать печать':'Поставить печать';
    status.textContent=stamped?'Печать «感谢参观» поставлена':'Печать не поставлена';
    status.classList.toggle('stamped',stamped);
  }
  input.oninput=()=>{
    artwork.setSignature(input.value.trim());
    refreshHint();
  };
  seal.onclick=()=>{
    stamped=!stamped;
    artwork.setStamp(stamped);
    updateSeal();
  };
  find<HTMLButtonElement>('#clearBtn').onclick=()=>{
    artwork.clear();
    input.value='';
    stamped=false;
    hasInk=false;
    updateSeal();
    refreshHint();
  };

  function announce(message:string) {
    window.clearTimeout(notification);
    noticeText.textContent=message;
    notice.hidden=false;
    if(!reduceMotion.matches) notice.animate([{opacity:0},{opacity:1}],{duration:200,easing:'ease-out'});
    notification=window.setTimeout(()=>{notice.hidden=true;},2000);
  }
  noticeText.onclick=()=>{window.clearTimeout(notification);notice.hidden=true;};
  save.onclick=async()=>{
    save.disabled=true;
    try {
      const png=await artwork.png();
      if (!page.isConnected) return;
      const url=URL.createObjectURL(png);
      const link=document.createElement('a');
      link.href=url;
      link.download=filename;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(()=>URL.revokeObjectURL(url),30000);
      announce('✓  Памятный лист сохранён в PNG ('+filename+')');
    } catch {
      announce('Не удалось сохранить PNG. Попробуйте ещё раз.');
    } finally {
      save.disabled=false;
    }
  };

  function scrollPage(to:number) {
    cancelAnimationFrame(scrolling);
    const mobile=matchMedia('(max-width: 800px)').matches;
    const from=mobile?window.scrollY:page.scrollTop;
    const limit=mobile?document.documentElement.scrollHeight-window.innerHeight:page.scrollHeight-page.clientHeight;
    const target=Math.max(0,Math.min(limit,to));
    const start=performance.now();
    function move(now:number) {
      if(!page.isConnected)return;
      const t=reduceMotion.matches?1:Math.min(1,(now-start)/500);
      const y=from+(target-from)*(t*t*(3-2*t));
      if(mobile)window.scrollTo(0,y);
      else page.scrollTop=y;
      if (t<1) scrolling=requestAnimationFrame(move);
    }
    scrolling=requestAnimationFrame(move);
  }
  toggle.onclick=()=>{
    const opening=drawer.hidden;
    drawer.hidden=!opening;
    toggle.setAttribute('aria-expanded',String(opening));
    label.textContent=opening?'Свернуть источники и сведения об авторах':sourceLabel;
    if(opening) {
      find('#keepsake-sources-heading').focus({preventScroll:true});
      const mobile=matchMedia('(max-width: 800px)').matches;
      const headerHeight=container.closest('.figma-shell')?.querySelector('.figma-header')?.clientHeight ?? 0;
      scrollPage(drawer.getBoundingClientRect().top+(mobile?window.scrollY-headerHeight:page.scrollTop-page.getBoundingClientRect().top));
    } else {
      toggle.focus({preventScroll:true});
      scrollPage(0);
    }
  };

  // Preserve button taps after drawing with touch. The input keeps its native
  // events so tapping it can still open the keyboard and use an IME.
  let tap: {button:HTMLButtonElement;x:number;y:number} | null=null;
  page.addEventListener('pointerdown',e=>{
    const button=(e.target as Element).closest('button');
    if(e.pointerType==='touch' && e.isPrimary && button) tap={button,x:e.clientX,y:e.clientY};
  });
  page.addEventListener('pointercancel',()=>{tap=null;});
  page.addEventListener('pointerup',e=>{
    if(e.pointerType!=='touch'||!e.isPrimary||!tap)return;
    const {button,x,y}=tap;
    tap=null;
    if(button.contains(e.target as Node) && Math.hypot(e.clientX-x,e.clientY-y)<12) button.click();
  });
  page.addEventListener('click',e=>{
    if(e instanceof PointerEvent && e.pointerType==='touch' && (e.target as Element).closest('button')) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  },{capture:true});
}

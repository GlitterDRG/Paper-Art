import { EXHIBITS, type ExhibitDetail, type ExhibitItem } from '../data/figmaData';

export function renderExhibitsView(container: HTMLElement): void {
  let activeExhibit: ExhibitItem | null = null;
  let activeDetail: ExhibitDetail | null = null;

  function render(): void {
    if (!activeExhibit) {
      container.innerHTML = `
        <div class="figma-screen figma-exhibits-screen">
          <div class="figma-screen-head">
            <h1 class="figma-h1">Экспонаты</h1>
            <p class="figma-subtitle">Архив древней бумаги, рукописей, гравюр и ботанических таблиц</p>
          </div>

          <div class="figma-exhibits-grid">
            ${EXHIBITS.map(
              (ex) => `
                <button type="button" class="exhibit-wall-card" data-exhibit="${ex.id}">
                  <div class="exhibit-frame-box">
                    <span class="exhibit-fastener ${ex.fastener === 'pin' ? 'is-pin' : 'is-clip'}" aria-hidden="true"></span>
                    <div class="exhibit-photo-well">
                      <img src="${ex.plateSrc}" alt="${ex.title}" loading="lazy" />
                    </div>
                  </div>
                  <div class="exhibit-caption-row">
                    <div>
                      <strong>${ex.title}</strong>
                      <span>${ex.dateLine}</span>
                    </div>
                    <span class="exhibit-code">${ex.code}</span>
                  </div>
                </button>
              `
            ).join('')}
          </div>
        </div>
      `;

      container.querySelectorAll<HTMLButtonElement>('[data-exhibit]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const found = EXHIBITS.find((e) => e.id === btn.dataset.exhibit) || null;
          activeExhibit = found;
          activeDetail = found ? found.details[0] : null;
          render();
        });
      });
      return;
    }

    const ex = activeExhibit;
    const det = activeDetail || ex.details[0];

    container.innerHTML = `
      <div class="figma-screen figma-stand-screen">
        <div class="stand-topbar">
          <button type="button" class="stand-back-btn" id="standBackBtn">← Вернуться к экспонатам</button>
          <span class="exhibit-code">${ex.code}</span>
        </div>

        <div class="stand-head">
          <h1 class="figma-h1 stand-title">${ex.title}</h1>
          <p class="figma-subtitle">${ex.standSubtitle} · Наведите курсор на лист для просвета и лупы 2.5×</p>
        </div>

        <div class="stand-layout">
          <div class="stand-viewer" id="standViewer">
            <img class="stand-plate-img" id="standPlateImg" src="${ex.plateSrc}" alt="${ex.title}" />
            <div class="stand-loupe" id="standLoupe" style="background-image:url('${ex.plateSrc}')"></div>
            ${ex.details
              .map(
                (d) => `
                  <button
                    type="button"
                    class="tech-hotspot stand-hotspot ${det.num === d.num ? 'is-active' : ''}"
                    data-det="${d.num}"
                    style="left:${d.xPct}%;top:${d.yPct}%;"
                  >${d.num}</button>
                `
              )
              .join('')}
          </div>

          <aside class="figma-museum-card stand-info-card">
            <div class="figma-museum-card-inner">
              <div class="card-header-bar">
                <span class="card-year-pill">Деталь · 2.5×</span>
                <div class="stand-det-tabs">
                  ${ex.details
                    .map(
                      (d) => `
                        <button type="button" class="stand-det-tab ${det.num === d.num ? 'is-active' : ''}" data-det="${d.num}">
                          ${d.num}
                        </button>
                      `
                    )
                    .join('')}
                </div>
              </div>
              <div class="card-kicker">${det.badge}</div>
              <h3 class="card-title">${det.title}</h3>
              <p class="card-desc">${det.body}</p>
              <div class="stand-light-note">${ex.lightNote}</div>
            </div>
          </aside>
        </div>
      </div>
    `;

    container.querySelector('#standBackBtn')?.addEventListener('click', () => {
      activeExhibit = null;
      activeDetail = null;
      render();
    });

    container.querySelectorAll<HTMLButtonElement>('[data-det]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const num = Number(btn.dataset.det);
        activeDetail = ex.details.find((d) => d.num === num) || ex.details[0];
        render();
      });
    });

    // Interactive 2.5x magnifier loupe on hover
    const viewer = container.querySelector<HTMLElement>('#standViewer');
    const loupe = container.querySelector<HTMLElement>('#standLoupe');
    if (viewer && loupe) {
      viewer.addEventListener('pointermove', (e) => {
        const rect = viewer.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = (x / rect.width) * 100;
        const py = (y / rect.height) * 100;
        loupe.style.opacity = '1';
        loupe.style.left = `${x}px`;
        loupe.style.top = `${y}px`;
        loupe.style.backgroundPosition = `${px}% ${py}%`;
      });
      viewer.addEventListener('pointerleave', () => {
        loupe.style.opacity = '0';
      });
    }
  }

  render();
}

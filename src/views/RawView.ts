import { RAW_MATERIALS, type RawMaterial } from '../data/figmaData';

export function renderRawView(container: HTMLElement): void {
  let current: RawMaterial = RAW_MATERIALS[0];
  let isLifted = false;

  container.innerHTML = `
    <div class="figma-screen figma-raw-screen">
      <div class="figma-screen-head">
        <h1 class="figma-h1">Сырьё</h1>
        <p class="figma-subtitle">Растительное сырьё для бумаги: выберите лист слева для пробы тушью и осмотра на просвет</p>
      </div>

      <div class="figma-raw-grid">
        <div class="figma-raw-list" role="radiogroup" aria-label="Виды сырья">
          ${RAW_MATERIALS.map(
            (m, i) => `
              <button type="button" class="raw-selector-card ${i === 0 ? 'is-active' : ''}" data-raw="${m.id}">
                <div class="raw-thumb">
                  <img src="${m.plateSrc}" alt="${m.name}" />
                </div>
                <div class="raw-selector-meta">
                  <span class="raw-roman">${m.roman}</span>
                  <strong>${m.name}</strong>
                  <em>${m.latin}</em>
                  <p>${m.summary}</p>
                  <span class="raw-color-chip">
                    <i style="background:${m.colorHex};"></i>${m.colorLabel}
                  </span>
                </div>
              </button>
            `
          ).join('')}
        </div>

        <div class="figma-raw-workbench">
          <div class="raw-specimen-stage" id="rawStage">
            <canvas id="rawInkCanvas" width="680" height="240"></canvas>
            <div class="raw-specimen-hint" id="rawHint">Проведите кистью для пробы тушью…</div>
            <div class="raw-specimen-actions">
              <button type="button" class="figma-outline-btn" id="rawLiftBtn">Поднять</button>
              <button type="button" class="figma-outline-btn" id="rawClearBtn">Очистить</button>
            </div>
          </div>

          <div class="raw-info-card" id="rawInfoCard"></div>
        </div>
      </div>
    </div>
  `;

  const canvas = container.querySelector<HTMLCanvasElement>('#rawInkCanvas')!;
  const ctx = canvas.getContext('2d')!;
  const rawStage = container.querySelector<HTMLElement>('#rawStage')!;
  const rawHint = container.querySelector<HTMLElement>('#rawHint')!;
  const liftBtn = container.querySelector<HTMLButtonElement>('#rawLiftBtn')!;
  const clearBtn = container.querySelector<HTMLButtonElement>('#rawClearBtn')!;
  const infoCard = container.querySelector<HTMLElement>('#rawInfoCard')!;

  const inkLayer = document.createElement('canvas');
  inkLayer.width = canvas.width;
  inkLayer.height = canvas.height;
  const inkCtx = inkLayer.getContext('2d')!;

  const texImg = new Image();
  let texReady = false;
  texImg.onload = () => {
    texReady = true;
    drawSheet();
  };
  texImg.src = './assets/figma/specimen-paper.jpg';

  function drawSheet(): void {
    const w = canvas.width;
    const h = canvas.height;
    ctx.save();
    ctx.fillStyle = current.colorHex;
    ctx.fillRect(0, 0, w, h);

    if (texReady) {
      ctx.globalCompositeOperation = 'multiply';
      ctx.globalAlpha = isLifted ? 0.25 : 0.42;
      ctx.drawImage(texImg, 0, 0, w, h);
    }

    if (isLifted) {
      // Backlit luminous glow + visible laid lines & fiber web
      ctx.globalCompositeOperation = 'screen';
      const glow = ctx.createRadialGradient(w * 0.5, h * 0.5, 20, w * 0.5, h * 0.5, w * 0.55);
      glow.addColorStop(0, 'rgba(255, 246, 214, 0.85)');
      glow.addColorStop(1, 'rgba(255, 232, 175, 0.12)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = 'rgba(130, 100, 58, 0.16)';
      ctx.lineWidth = 1;
      for (let y = 10; y < h; y += 9) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(130, 100, 58, 0.12)';
      for (let x = 64; x < w; x += 96) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
    }

    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.drawImage(inkLayer, 0, 0);
    ctx.restore();
  }

  function renderInfo(): void {
    infoCard.innerHTML = `
      <div class="raw-info-top">
        <div>
          <h3>${current.fullTitle}</h3>
          <div class="raw-info-latin">${current.latin} · ${current.colorHex.toLowerCase()}</div>
        </div>
        <span class="raw-fiber-pill">${current.fiberSpec}</span>
      </div>
      <p class="raw-info-desc">${current.description}</p>
      <div class="raw-info-cols">
        <div>
          <div class="card-kicker">ИСТОРИЧЕСКОЕ ПРИМЕНЕНИЕ</div>
          <p>${current.historyUse}</p>
        </div>
        <div>
          <div class="card-kicker">ХАРАКТЕР ТУШИ И ПРОСВЕТА</div>
          <p>${current.inkBehavior}</p>
        </div>
      </div>
      <div class="raw-info-credit">${current.plateCredit}</div>
    `;
  }

  let drawing = false;
  let lastPt: { x: number; y: number } | null = null;

  function getPt(e: PointerEvent): { x: number; y: number } {
    const r = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * canvas.width,
      y: ((e.clientY - r.top) / r.height) * canvas.height,
    };
  }

  function strokeTo(a: { x: number; y: number }, b: { x: number; y: number }): void {
    inkCtx.save();
    inkCtx.lineCap = 'round';
    inkCtx.strokeStyle = 'rgba(31, 27, 22, 0.14)';
    inkCtx.lineWidth = 4.5 + current.bleedRadius * 2.2;
    inkCtx.beginPath();
    inkCtx.moveTo(a.x, a.y);
    inkCtx.lineTo(b.x, b.y);
    inkCtx.stroke();

    inkCtx.strokeStyle = 'rgba(26, 22, 18, 0.88)';
    inkCtx.lineWidth = 4.2;
    inkCtx.beginPath();
    inkCtx.moveTo(a.x, a.y);
    inkCtx.lineTo(b.x, b.y);
    inkCtx.stroke();
    inkCtx.restore();
  }

  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId);
    drawing = true;
    rawHint.classList.add('hidden');
    const pt = getPt(e);
    lastPt = pt;
    strokeTo(pt, { x: pt.x + 0.3, y: pt.y + 0.3 });
    drawSheet();
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!drawing || !lastPt) return;
    const pt = getPt(e);
    strokeTo(lastPt, pt);
    lastPt = pt;
    drawSheet();
  });

  const end = () => {
    drawing = false;
    lastPt = null;
  };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);

  liftBtn.addEventListener('click', () => {
    isLifted = !isLifted;
    liftBtn.textContent = isLifted ? 'Опустить' : 'Поднять';
    rawStage.classList.toggle('is-lifted', isLifted);
    drawSheet();
  });

  clearBtn.addEventListener('click', () => {
    inkCtx.clearRect(0, 0, inkLayer.width, inkLayer.height);
    rawHint.classList.remove('hidden');
    drawSheet();
  });

  container.querySelectorAll<HTMLButtonElement>('[data-raw]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = RAW_MATERIALS.find((m) => m.id === btn.dataset.raw);
      if (!found) return;
      current = found;
      container.querySelectorAll('.raw-selector-card').forEach((c) => {
        c.classList.toggle('is-active', (c as HTMLElement).dataset.raw === current.id);
      });
      renderInfo();
      drawSheet();
    });
  });

  renderInfo();
  drawSheet();
}

import { paperAudio } from '../audio/paperAudio';

interface PaperConfig {
  name: string;
  tint: string;
  tintAlpha: number;
  fiberTint: string;
  meta: string;
}

type PaperKey = 'bamboo' | 'hemp' | 'mulberry';

const PAPER_CONFIGS: Record<PaperKey, PaperConfig> = {
  bamboo: {
    name: 'Бамбук · 竹纸',
    tint: '#f3ebd8',
    tintAlpha: 0.78,
    fiberTint: 'rgba(138, 114, 78, 0.08)',
    meta: 'Сорт: бамбуковая бумага ручного отлива (#F3EBD8) · фактура общедоступного архивного листа',
  },
  hemp: {
    name: 'Конопля · 麻纸',
    tint: '#ebe0c8',
    tintAlpha: 0.74,
    fiberTint: 'rgba(116, 94, 62, 0.10)',
    meta: 'Сорт: конопляная бумага ручного отлива (#EBE0C8) · фактура общедоступного архивного листа',
  },
  mulberry: {
    name: 'Бруссонетия · 楮纸',
    tint: '#f8f3e8',
    tintAlpha: 0.84,
    fiberTint: 'rgba(156, 138, 112, 0.06)',
    meta: 'Сорт: бумага из коры бруссонетии (#F8F3E8) · фактура общедоступного архивного листа',
  },
};

export function mountTodaySection(container: HTMLElement): void {
  container.innerHTML = `
    <section class="exhibition-hall reveal-on-scroll keepsake-section" id="section-today" aria-labelledby="heading-today">
      <header class="keepsake-section-header">
        <h2 id="heading-today" class="keepsake-section-title">Бумага сегодня</h2>
        <p class="keepsake-section-subtitle">Оставьте след на бумаге · памятный лист выставки</p>
      </header>

      <div class="keepsake-stage" aria-label="Памятный лист выставки">
        <div class="keepsake-panel">
          <div class="keepsake-topbar">
            <div>
              <div class="keepsake-lead">Оставьте след на бумаге</div>
              <div class="keepsake-hint">Напишите кистью или добавьте подпись, поставьте музейную печать и сохраните лист</div>
            </div>

            <div class="swatch-group" role="radiogroup" aria-label="Выбор сорта бумаги">
              <button type="button" class="swatch-btn active" data-paper="bamboo" aria-checked="true">
                <span class="swatch-dot" style="background:#f3ebd8;"></span>
                Бамбук · 竹纸
              </button>
              <button type="button" class="swatch-btn" data-paper="hemp" aria-checked="false">
                <span class="swatch-dot" style="background:#ebe0c8;"></span>
                Конопля · 麻纸
              </button>
              <button type="button" class="swatch-btn" data-paper="mulberry" aria-checked="false">
                <span class="swatch-dot" style="background:#f8f3e8;"></span>
                Бруссонетия · 楮纸
              </button>
            </div>
          </div>

          <div class="paper-frame" id="paperFrame">
            <canvas id="keepsakeCanvas" width="1280" height="720"></canvas>
            <div class="canvas-placeholder" id="canvasPlaceholder">Проведите кистью по листу…</div>
          </div>

          <div class="keepsake-controls">
            <div class="inscription-wrap">
              <input
                type="text"
                id="inscriptionInput"
                class="inscription-input"
                maxlength="48"
                placeholder="Ваша подпись или строка (например, «Казань, 2026»)"
                aria-label="Подпись на памятном листе"
              />
            </div>

            <div class="action-group">
              <button type="button" class="btn-pill seal-btn" id="sealBtn">Поставить печать</button>
              <button type="button" class="btn-pill" id="clearBtn">Очистить</button>
              <button type="button" class="btn-pill primary-btn" id="saveBtn">Сохранить PNG</button>
            </div>
          </div>

          <div class="status-line">
            <span id="paperMetaLabel">${PAPER_CONFIGS.bamboo.meta}</span>
            <span id="sealStatus">Печать не поставлена</span>
          </div>
        </div>
      </div>

      <footer class="colophon-footer" id="colophonFooter">
        <div class="torn-band-wrapper">
          <div class="torn-map-underlay" style="background-image: url('./assets/historical/maps/ortelius-asia-1570.webp');" aria-hidden="true"></div>
          <svg class="torn-edge-svg" viewBox="0 0 1440 38" preserveAspectRatio="none" aria-hidden="true">
            <path
              fill="#F5F1E8"
              d="M0,22 L14,20 L29,24 L46,19 L65,21 L82,17 L104,22 L126,18 L149,15 L176,20 L198,17 L224,21 L248,16 L273,19 L302,14 L329,18 L357,15 L388,20 L416,16 L445,19 L478,13 L509,18 L538,15 L569,20 L598,16 L631,19 L662,14 L694,18 L726,15 L759,21 L791,16 L824,19 L856,14 L889,18 L922,15 L954,20 L987,16 L1019,19 L1052,14 L1086,18 L1118,16 L1151,21 L1184,15 L1217,19 L1251,14 L1284,18 L1318,16 L1352,20 L1386,17 L1416,21 L1440,18 L1440,38 L0,38 Z"
            />
          </svg>
          <span style="position:absolute;opacity:0;pointer-events:none;font-family:'LiSu','STLiti','ZCOOL XiaoWei',serif;" aria-hidden="true">感谢参观</span>
          <button
            type="button"
            class="torn-band-bar"
            id="colophonToggle"
            aria-expanded="false"
            aria-controls="colophonDrawer"
          >
            <svg class="chevron-icon" viewBox="0 0 28 16" aria-hidden="true">
              <polyline points="4,3 14,13 24,3" />
            </svg>
            <span class="chevron-caption" id="chevronCaption">Источники, литература и авторы проекта</span>
          </button>
        </div>

        <div class="colophon-drawer" id="colophonDrawer">
          <div class="colophon-drawer-inner">
            <div class="colophon-content">
              <h3 class="sources-heading">Источники изображений и библиография</h3>
              <p class="sources-note">
                Все исторические иллюстрации, карты, ботанические таблицы и фактура бумаги, использованные на сайте,
                происходят из открытых музейных и библиотечных собраний и находятся в общественном достоянии (Public Domain).
              </p>

              <ul class="sources-grid">
                <li class="source-item">
                  <div class="source-title">Art de faire le papier à la Chine (1775)</div>
                  <div class="source-meta">Акварельный альбом процесса изготовления бамбуковой бумаги по записям иезуита Мишеля Бенуа (Michel Benoist). Национальная библиотека Франции (BnF, btv1b7200033r) / Wikimedia Commons · Public Domain.</div>
                </li>
                <li class="source-item">
                  <div class="source-title">Сун Инсин. «Тяньгун кайу» · глава «Шацин» (1637)</div>
                  <div class="source-meta">Пять ксилографий династии Мин о пяти этапах бумажного дела (《天工开物·杀青卷》). World Digital Library (WDL 3021) / Wikimedia Commons · Public Domain.</div>
                </li>
                <li class="source-item">
                  <div class="source-title">Энциклопедия Д. Дидро и Ж. Д’Аламбера · «Papeterie» (1767)</div>
                  <div class="source-meta">Recueil de planches, том IV, гравюры Л.-Ж. Гуссье и Р. Бенара (водяные толчеи, формы и водяные знаки). Париж, 1767 / Wikimedia Commons · Public Domain.</div>
                </li>
                <li class="source-item">
                  <div class="source-title">Ф. М. Бланко. «Flora de Filipinas» (1877–1883)</div>
                  <div class="source-meta">Цветные ботанические литографии: Bambusa bambos (бамбук) и Broussonetia papyrifera (бумажная шелковица). Wikimedia Commons · Public Domain.</div>
                </li>
                <li class="source-item">
                  <div class="source-title">Ф. Э. Кёлер. «Köhler’s Medizinal-Pflanzen» (1887)</div>
                  <div class="source-meta">Ботаническая иллюстрация Cannabis sativa (конопля посевная), табл. 26 / 13. Wikimedia Commons · Public Domain.</div>
                </li>
                <li class="source-item">
                  <div class="source-title">Абрахам Ортелий. «Asiae Nova Descriptio» (1570)</div>
                  <div class="source-meta">Гравированная карта Азии из атласа «Theatrum Orbis Terrarum» (Антверпен, 1570 / 1595). Wikimedia Commons · Public Domain.</div>
                </li>
                <li class="source-item">
                  <div class="source-title">Карта на конопляной бумаге из гробницы Фанматань (II в. до н. э.)</div>
                  <div class="source-meta">Один из древнейших сохранившихся образцов бумажной картографии, Ганьсу, Западная Хань. Wikimedia Commons · Public Domain.</div>
                </li>
                <li class="source-item">
                  <div class="source-title">«Алмазная сутра» (868 г., Дуньхуан)</div>
                  <div class="source-meta">Древнейшая датированная печатная книга на бумаге, пещера Могао № 17. British Library (Or.8210/P.2) / International Dunhuang Project · Public Domain.</div>
                </li>
                <li class="source-item">
                  <div class="source-title">«Предисловие к павильону орхидей» (копия эпохи Тан)</div>
                  <div class="source-meta">Каллиграфия на бумаге (список Фэн Чэнсу по оригиналу Ван Сичжи), собрание Музея Гугун. Wikimedia Commons · Public Domain.</div>
                </li>
                <li class="source-item">
                  <div class="source-title">Текстура старинной бумаги ручного отлива</div>
                  <div class="source-meta">Архивный скан бумажного листа (File:Old paper6.jpg), использованный в качестве фактурной основы памятного листа и фона. Wikimedia Commons · Public Domain.</div>
                </li>
              </ul>

              <hr class="colophon-divider" />

              <div class="credits-block">
                <div class="credits-author">Цянь Синьи</div>
                <ul class="credits-roles">
                  <li>Кураторская концепция</li>
                  <li>Сбор материалов и исследовательская работа</li>
                  <li>Дизайн сайта и визуальная система</li>
                  <li>Написание и редактура текстов</li>
                  <li>Интерактивная разработка</li>
                </ul>

                <div class="credits-thanks-block">
                  <div class="credits-thanks-heading">Особая благодарность</div>
                  <div class="credits-thanks-name">Ван Бэйбэй</div>
                  <div class="credits-thanks-org">
                    Казанский (Приволжский) федеральный университет,<br />
                    Институт дизайна и пространственных искусств
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </section>
  `;

  const canvas = container.querySelector<HTMLCanvasElement>('#keepsakeCanvas');
  const ctx = canvas?.getContext('2d');
  const placeholder = container.querySelector<HTMLDivElement>('#canvasPlaceholder');
  const inscriptionInput = container.querySelector<HTMLInputElement>('#inscriptionInput');
  const sealBtn = container.querySelector<HTMLButtonElement>('#sealBtn');
  const clearBtn = container.querySelector<HTMLButtonElement>('#clearBtn');
  const saveBtn = container.querySelector<HTMLButtonElement>('#saveBtn');
  const paperMetaLabel = container.querySelector<HTMLSpanElement>('#paperMetaLabel');
  const sealStatus = container.querySelector<HTMLSpanElement>('#sealStatus');
  const swatchButtons = Array.from(container.querySelectorAll<HTMLButtonElement>('.swatch-btn'));

  if (
    !canvas ||
    !ctx ||
    !placeholder ||
    !inscriptionInput ||
    !sealBtn ||
    !clearBtn ||
    !saveBtn ||
    !paperMetaLabel ||
    !sealStatus
  ) {
    return;
  }

  const inkCanvas = document.createElement('canvas');
  inkCanvas.width = canvas.width;
  inkCanvas.height = canvas.height;
  const inkCtx = inkCanvas.getContext('2d')!;

  let currentPaper: PaperKey = 'bamboo';
  let hasStrokes = false;
  let hasSeal = false;
  let isDrawing = false;
  let lastPoint: { x: number; y: number } | null = null;
  let lastTime = 0;
  let lastWidth = 4.2;

  const paperTextureImg = new Image();
  let textureLoaded = false;
  paperTextureImg.onload = () => {
    textureLoaded = true;
    renderComposite();
  };
  paperTextureImg.src = './assets/historical/paper-texture.webp';

  // Deterministic organic paper fibers
  let seed = 42197;
  const rand = (): number => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  const organicFibers = Array.from({ length: 140 }, () => ({
    x: rand() * canvas.width,
    y: rand() * canvas.height,
    len: 8 + rand() * 20,
    ang: rand() * Math.PI * 2,
    curve: (rand() - 0.5) * 8,
    w: 0.4 + rand() * 0.7,
  }));

  // Hand-carved Chinese vermilion seal «感谢参观»
  const sealCanvas = document.createElement('canvas');
  sealCanvas.width = 180;
  sealCanvas.height = 180;
  const sealCtx = sealCanvas.getContext('2d')!;

  function drawRoundedRectPath(
    c: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number
  ): void {
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y);
    c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r);
    c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r);
    c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }

  function buildSealStamp(): void {
    const S = sealCanvas.width;
    sealCtx.clearRect(0, 0, S, S);
    let s = 918273;
    const sr = (): number => {
      s = (s * 1664525 + 1013904223) % 4294967296;
      return s / 4294967296;
    };

    sealCtx.save();
    sealCtx.strokeStyle = '#9F261D';
    sealCtx.fillStyle = '#9F261D';
    sealCtx.lineWidth = 7.2;
    drawRoundedRectPath(sealCtx, 11, 11, S - 22, S - 22, 16);
    sealCtx.stroke();

    sealCtx.lineWidth = 2.6;
    sealCtx.globalAlpha = 0.65;
    drawRoundedRectPath(sealCtx, 13.5, 13.5, S - 27, S - 27, 14);
    sealCtx.stroke();
    sealCtx.globalAlpha = 1;

    const chars = [
      { ch: '感', cx: S * 0.695, cy: S * 0.315 },
      { ch: '谢', cx: S * 0.695, cy: S * 0.695 },
      { ch: '参', cx: S * 0.305, cy: S * 0.315 },
      { ch: '观', cx: S * 0.305, cy: S * 0.695 },
    ];
    sealCtx.textAlign = 'center';
    sealCtx.textBaseline = 'middle';
    sealCtx.font = '700 54px "LiSu", "STLiti", "FZLishu-S01S", "ZCOOL XiaoWei", "STKaiti", serif';
    for (const item of chars) {
      sealCtx.save();
      sealCtx.translate(item.cx, item.cy);
      sealCtx.scale(1.06, 0.92);
      sealCtx.fillText(item.ch, 0, 0);
      sealCtx.lineWidth = 1.1;
      sealCtx.strokeText(item.ch, 0, 0);
      sealCtx.restore();
    }
    sealCtx.restore();

    sealCtx.save();
    sealCtx.globalCompositeOperation = 'source-atop';
    const baseGrad = sealCtx.createLinearGradient(S, 0, 0, S);
    baseGrad.addColorStop(0, 'rgba(122, 22, 16, 0.62)');
    baseGrad.addColorStop(0.45, 'rgba(166, 40, 30, 0.35)');
    baseGrad.addColorStop(1, 'rgba(198, 72, 54, 0.55)');
    sealCtx.fillStyle = baseGrad;
    sealCtx.fillRect(0, 0, S, S);
    sealCtx.restore();

    sealCtx.save();
    sealCtx.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 180; i++) {
      const vx = 6 + sr() * (S - 12);
      const vy = 6 + sr() * (S - 12);
      sealCtx.fillStyle = `rgba(0,0,0,${0.25 + sr() * 0.55})`;
      sealCtx.beginPath();
      sealCtx.ellipse(vx, vy, 0.6 + sr() * 2.1, 0.5 + sr() * 1.5, sr() * Math.PI, 0, Math.PI * 2);
      sealCtx.fill();
    }
    sealCtx.restore();
  }

  function drawPaperBase(): void {
    const cfg = PAPER_CONFIGS[currentPaper];
    const w = canvas!.width;
    const h = canvas!.height;
    ctx!.save();
    ctx!.fillStyle = cfg.tint;
    ctx!.fillRect(0, 0, w, h);

    if (textureLoaded) {
      ctx!.globalCompositeOperation = 'multiply';
      ctx!.globalAlpha = 0.42;
      ctx!.drawImage(paperTextureImg, 0, 0, w, h);
      ctx!.globalCompositeOperation = 'source-over';
      ctx!.fillStyle = cfg.tint;
      ctx!.globalAlpha = cfg.tintAlpha * 0.48;
      ctx!.fillRect(0, 0, w, h);
    }

    ctx!.globalCompositeOperation = 'source-over';
    ctx!.strokeStyle = 'rgba(110, 92, 66, 0.045)';
    ctx!.lineWidth = 1;
    for (let y = 12; y < h; y += 11) {
      ctx!.beginPath();
      ctx!.moveTo(0, y);
      ctx!.lineTo(w, y);
      ctx!.stroke();
    }
    ctx!.strokeStyle = 'rgba(110, 92, 66, 0.032)';
    for (let x = 96; x < w; x += 136) {
      ctx!.beginPath();
      ctx!.moveTo(x, 0);
      ctx!.lineTo(x, h);
      ctx!.stroke();
    }

    ctx!.strokeStyle = cfg.fiberTint;
    for (const f of organicFibers) {
      const ex = f.x + Math.cos(f.ang) * f.len;
      const ey = f.y + Math.sin(f.ang) * f.len;
      const cx = (f.x + ex) / 2 + Math.cos(f.ang + Math.PI / 2) * f.curve;
      const cy = (f.y + ey) / 2 + Math.sin(f.ang + Math.PI / 2) * f.curve;
      ctx!.lineWidth = f.w;
      ctx!.beginPath();
      ctx!.moveTo(f.x, f.y);
      ctx!.quadraticCurveTo(cx, cy, ex, ey);
      ctx!.stroke();
    }

    const vignette = ctx!.createRadialGradient(w * 0.5, h * 0.5, w * 0.34, w * 0.5, h * 0.5, w * 0.68);
    vignette.addColorStop(0, 'rgba(92, 72, 46, 0)');
    vignette.addColorStop(1, 'rgba(92, 72, 46, 0.11)');
    ctx!.fillStyle = vignette;
    ctx!.fillRect(0, 0, w, h);

    ctx!.font = '400 16px "PT Serif", Georgia, serif';
    ctx!.fillStyle = 'rgba(92, 78, 60, 0.42)';
    ctx!.textAlign = 'left';
    ctx!.fillText('Искусство изготовления бумаги · 2026', 34, h - 28);
    ctx!.restore();
  }

  function drawInscription(): void {
    const text = inscriptionInput!.value.trim();
    if (!text) return;
    ctx!.save();
    ctx!.font = 'italic 400 28px "PT Serif", Georgia, serif';
    ctx!.fillStyle = 'rgba(34, 28, 22, 0.86)';
    ctx!.textAlign = 'right';
    const rightMargin = hasSeal ? 142 : 40;
    ctx!.fillText(text, canvas!.width - rightMargin, canvas!.height - 36);
    ctx!.restore();
  }

  function drawSeal(): void {
    if (!hasSeal) return;
    const size = 84;
    const x = canvas!.width - size - 36;
    const y = canvas!.height - size - 24;
    ctx!.save();
    ctx!.translate(x + size / 2, y + size / 2);
    ctx!.rotate(-0.038);
    ctx!.globalCompositeOperation = 'multiply';
    ctx!.globalAlpha = 0.92;
    ctx!.drawImage(sealCanvas, -size / 2, -size / 2, size, size);
    ctx!.restore();
  }

  function renderComposite(): void {
    drawPaperBase();
    ctx!.drawImage(inkCanvas, 0, 0);
    drawInscription();
    drawSeal();
  }

  function getCanvasPoint(e: PointerEvent): { x: number; y: number } {
    const rect = canvas!.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas!.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas!.height,
    };
  }

  function drawBrushSegment(
    from: { x: number; y: number },
    to: { x: number; y: number },
    width: number
  ): void {
    inkCtx.save();
    inkCtx.lineCap = 'round';
    inkCtx.lineJoin = 'round';
    inkCtx.strokeStyle = 'rgba(32, 26, 20, 0.14)';
    inkCtx.lineWidth = width + 3.2;
    inkCtx.beginPath();
    inkCtx.moveTo(from.x, from.y);
    inkCtx.lineTo(to.x, to.y);
    inkCtx.stroke();

    inkCtx.strokeStyle = 'rgba(26, 22, 18, 0.88)';
    inkCtx.lineWidth = width;
    inkCtx.beginPath();
    inkCtx.moveTo(from.x, from.y);
    inkCtx.lineTo(to.x, to.y);
    inkCtx.stroke();
    inkCtx.restore();
  }

  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId);
    isDrawing = true;
    hasStrokes = true;
    placeholder.classList.add('hidden');
    const pt = getCanvasPoint(e);
    lastPoint = pt;
    lastTime = performance.now();
    lastWidth = 5.2;
    drawBrushSegment(pt, { x: pt.x + 0.2, y: pt.y + 0.2 }, lastWidth);
    renderComposite();
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!isDrawing || !lastPoint) return;
    const pt = getCanvasPoint(e);
    const now = performance.now();
    const dist = Math.hypot(pt.x - lastPoint.x, pt.y - lastPoint.y);
    const dt = Math.max(1, now - lastTime);
    const speed = dist / dt;
    const targetWidth = Math.max(2.0, Math.min(7.4, 6.8 - speed * 2.4));
    const width = lastWidth * 0.65 + targetWidth * 0.35;
    drawBrushSegment(lastPoint, pt, width);
    lastPoint = pt;
    lastTime = now;
    lastWidth = width;
    renderComposite();
  });

  const endStroke = (): void => {
    isDrawing = false;
    lastPoint = null;
  };
  canvas.addEventListener('pointerup', endStroke);
  canvas.addEventListener('pointercancel', endStroke);
  canvas.addEventListener('pointerleave', endStroke);

  swatchButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.paper as PaperKey | undefined;
      if (!key || !(key in PAPER_CONFIGS)) return;
      currentPaper = key;
      swatchButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-checked', active ? 'true' : 'false');
      });
      paperMetaLabel.textContent = PAPER_CONFIGS[currentPaper].meta;
      paperAudio.playPaperRustle(0.45);
      renderComposite();
    });
  });

  inscriptionInput.addEventListener('input', () => {
    if (inscriptionInput.value.trim().length > 0) {
      placeholder.classList.add('hidden');
    } else if (!hasStrokes) {
      placeholder.classList.remove('hidden');
    }
    renderComposite();
  });

  sealBtn.addEventListener('click', () => {
    hasSeal = !hasSeal;
    sealBtn.textContent = hasSeal ? 'Убрать печать' : 'Поставить печать';
    sealStatus.textContent = hasSeal ? 'Печать «感谢参观» поставлена' : 'Печать не поставлена';
    if (hasSeal) {
      buildSealStamp();
      paperAudio.playPaperRustle(0.6);
    }
    renderComposite();
  });

  clearBtn.addEventListener('click', () => {
    inkCtx.clearRect(0, 0, inkCanvas.width, inkCanvas.height);
    inscriptionInput.value = '';
    hasStrokes = false;
    hasSeal = false;
    sealBtn.textContent = 'Поставить печать';
    sealStatus.textContent = 'Печать не поставлена';
    placeholder.classList.remove('hidden');
    renderComposite();
  });

  saveBtn.addEventListener('click', () => {
    renderComposite();
    const link = document.createElement('a');
    link.download = `bumaga-segodnya-${currentPaper}-2026.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  });

  const colophonFooter = container.querySelector<HTMLElement>('#colophonFooter');
  const colophonToggle = container.querySelector<HTMLButtonElement>('#colophonToggle');
  const chevronCaption = container.querySelector<HTMLSpanElement>('#chevronCaption');

  colophonToggle?.addEventListener('click', () => {
    if (!colophonFooter || !chevronCaption) return;
    const isOpen = colophonFooter.classList.toggle('is-open');
    colophonToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    chevronCaption.textContent = isOpen
      ? 'Свернуть источники и сведения об авторах'
      : 'Источники, литература и авторы проекта';
    if (isOpen) {
      window.setTimeout(() => {
        colophonFooter.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  });

  buildSealStamp();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      buildSealStamp();
      renderComposite();
    });
  }
  renderComposite();
}

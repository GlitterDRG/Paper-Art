import { TECH_STEPS, type TechStep, type TechSubStep } from '../data/figmaData';

export function renderTechView(container: HTMLElement): void {
  let stepIndex = 0;
  let activeSub: TechSubStep | null = null;
  let fireLevel = 0; // 0..3 for Step 2
  let fireOpen = false;
  let fireTimer: number | null = null;

  function render(): void {
    const step: TechStep = TECH_STEPS[stepIndex];

    container.innerHTML = `
      <div class="figma-screen figma-tech-screen">
        <div class="figma-tech-top">
          <div class="figma-screen-head">
            <h1 class="figma-h1">${step.heading}</h1>
            <p class="figma-subtitle">${step.subtitle}</p>
          </div>

          <div class="tech-step-nav" aria-label="Шаги технологии">
            <button type="button" class="tech-arrow-btn" id="techPrev" ${stepIndex === 0 ? 'disabled' : ''} aria-label="Предыдущий шаг">←</button>
            <div class="tech-step-pills">
              ${TECH_STEPS.map(
                (s, idx) => `
                  <button type="button" class="tech-step-pill ${idx === stepIndex ? 'is-active' : ''}" data-step-idx="${idx}">
                    0${s.stepNum}
                  </button>
                `
              ).join('')}
            </div>
            <button type="button" class="tech-arrow-btn" id="techNext" ${stepIndex === TECH_STEPS.length - 1 ? 'disabled' : ''} aria-label="Следующий шаг">→</button>
          </div>
        </div>

        <div class="figma-tech-stage">
          <div class="tech-circle-wrap">
            <img class="tech-ink-ring" src="./assets/figma/ink-ring.png" alt="" aria-hidden="true" />
            <div class="tech-watercolor-circle ${step.isFireHold && fireLevel >= 3 ? 'is-lit' : ''}">
              <img src="${step.watercolorSrc}" alt="${step.footerLabel}" />
            </div>

            ${
              !step.isFireHold
                ? step.subSteps
                    .map(
                      (sub) => `
                        <button
                          type="button"
                          class="tech-hotspot ${activeSub?.num === sub.num ? 'is-active' : ''}"
                          data-sub="${sub.num}"
                          style="left:${sub.xPct}%;top:${sub.yPct}%;"
                          aria-label="${sub.title}"
                        >${sub.num}</button>
                      `
                    )
                    .join('')
                : `
                  <div class="tech-fire-controls">
                    <button type="button" class="tech-fire-btn ${fireLevel >= 3 ? 'is-lit' : ''}" id="fireHoldBtn">
                      ${
                        fireLevel >= 3
                          ? 'Огонь разведён · показать пояснение'
                          : `Удерживайте, чтобы подложить дрова (${fireLevel}/3)`
                      }
                    </button>
                    <div class="tech-fire-bar"><span style="width:${(fireLevel / 3) * 100}%"></span></div>
                  </div>
                `
            }
          </div>

          <aside class="figma-museum-card tech-detail-card ${activeSub || (step.isFireHold && fireOpen) ? 'is-visible' : ''}" id="techDetailCard">
            <div class="figma-museum-card-inner" id="techCardBody"></div>
          </aside>
        </div>

        <div class="figma-tech-footer">
          <strong>${step.footerLabel}</strong>
          <span>${step.sourceLine}</span>
        </div>
      </div>
    `;

    const cardBody = container.querySelector<HTMLElement>('#techCardBody')!;

    if (step.isFireHold && step.fireCard && fireOpen) {
      cardBody.innerHTML = `
        <div class="card-header-bar">
          <span class="card-year-pill">ТЯНЬГУН КАЙУ · 1637</span>
          <button type="button" class="card-close-btn" id="closeTechCard">Закрыть</button>
        </div>
        <div class="card-kicker">${step.fireCard.badge}</div>
        <h3 class="card-title">${step.fireCard.title}</h3>
        <div class="card-plate-wrap">
          <img src="${step.fireCard.woodcutSrc}" alt="${step.fireCard.title}" />
        </div>
        <div class="card-sub">${step.fireCard.woodcutCaption}</div>
        <p class="card-desc">${step.fireCard.body}</p>
        <p class="card-note">${step.fireCard.note}</p>
      `;
    } else if (activeSub) {
      cardBody.innerHTML = `
        <div class="card-header-bar">
          <span class="card-year-pill">ТЯНЬГУН КАЙУ · 1637</span>
          <button type="button" class="card-close-btn" id="closeTechCard">Закрыть</button>
        </div>
        <div class="card-kicker">${activeSub.stageBadge}</div>
        <h3 class="card-title">${activeSub.title}</h3>
        <div class="card-plate-wrap">
          <img src="${activeSub.woodcutSrc}" alt="${activeSub.title}" />
        </div>
        <div class="card-sub">${activeSub.woodcutCaption}</div>
        <p class="card-desc">${activeSub.body}</p>
        <p class="card-note">${activeSub.note}</p>
      `;
    } else {
      cardBody.innerHTML = `
        <div class="map-card-empty">
          <div class="card-kicker">ШАГ ${step.stepNum} ИЗ 6</div>
          <h3>${step.isFireHold ? 'Разведите огонь под чаном' : 'Изучите детали этапа'}</h3>
          <p>${
            step.isFireHold
              ? 'Нажмите или удерживайте кнопку под иллюстрацией, чтобы прогреть деревянный чан и открыть пояснение из трактата «Тяньгун кайу» (1637).'
              : 'Нажмите на точки 1, 2 или 3 вокруг акварельного медальона, чтобы увидеть ксилографию «Тяньгун кайу» (1637) и подробности ремесла.'
          }</p>
        </div>
      `;
    }

    container.querySelector('#closeTechCard')?.addEventListener('click', () => {
      activeSub = null;
      fireOpen = false;
      render();
    });

    container.querySelector('#techPrev')?.addEventListener('click', () => {
      if (stepIndex > 0) {
        stepIndex--;
        activeSub = null;
        fireLevel = 0;
        fireOpen = false;
        render();
      }
    });

    container.querySelector('#techNext')?.addEventListener('click', () => {
      if (stepIndex < TECH_STEPS.length - 1) {
        stepIndex++;
        activeSub = null;
        fireLevel = 0;
        fireOpen = false;
        render();
      }
    });

    container.querySelectorAll<HTMLButtonElement>('[data-step-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stepIndex = Number(btn.dataset.stepIdx || 0);
        activeSub = null;
        fireLevel = 0;
        fireOpen = false;
        render();
      });
    });

    container.querySelectorAll<HTMLButtonElement>('[data-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const num = Number(btn.dataset.sub);
        activeSub = step.subSteps.find((s) => s.num === num) || null;
        render();
      });
    });

    const fireBtn = container.querySelector<HTMLButtonElement>('#fireHoldBtn');
    if (fireBtn) {
      const stopHold = () => {
        if (fireTimer !== null) {
          window.clearInterval(fireTimer);
          fireTimer = null;
        }
      };
      fireBtn.addEventListener('pointerdown', () => {
        if (fireLevel >= 3) {
          fireOpen = true;
          render();
          return;
        }
        fireLevel = Math.min(3, fireLevel + 1);
        if (fireLevel >= 3) fireOpen = true;
        render();
        stopHold();
        fireTimer = window.setInterval(() => {
          if (fireLevel < 3) {
            fireLevel++;
            if (fireLevel >= 3) {
              fireOpen = true;
              stopHold();
            }
            render();
          } else {
            stopHold();
          }
        }, 420);
      });
      fireBtn.addEventListener('pointerup', stopHold);
      fireBtn.addEventListener('pointerleave', stopHold);
    }
  }

  render();
}

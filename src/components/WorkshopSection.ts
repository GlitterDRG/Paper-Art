import {
  MATERIALS,
  WORKSHOP_STEPS,
  type MaterialId,
  type MaterialOption,
} from '../data/workshopData';
import { paperAudio } from '../audio/paperAudio';
import { mountScoopingVat, type ScoopResult } from './ScoopingVat';
import { renderPaperSpecimen } from './PaperSpecimen';

interface WorkshopState {
  materialId: MaterialId;
  stepNumber: number;
  selectedPlateIndex: number;
  scoopResult: ScoopResult | null;
}

export function mountWorkshopSection(container: HTMLElement): { gotoStep: (step: number) => void } {
  const state: WorkshopState = {
    materialId: 'bamboo',
    stepNumber: 1,
    selectedPlateIndex: 0,
    scoopResult: null,
  };

  let cleanupVat: (() => void) | null = null;

  function getMaterial(): MaterialOption {
    return MATERIALS.find((m) => m.id === state.materialId) ?? MATERIALS[0];
  }

  function getStep() {
    return WORKSHOP_STEPS.find((s) => s.number === state.stepNumber) ?? WORKSHOP_STEPS[0];
  }

  function render(): void {
    if (cleanupVat) {
      cleanupVat();
      cleanupVat = null;
    }

    const material = getMaterial();
    const step = getStep();
    const plateIndex = Math.min(state.selectedPlateIndex, step.plates.length - 1);
    const currentPlate = step.plates[plateIndex];

    container.innerHTML = `
      <section class="exhibition-hall reveal-on-scroll" id="section-workshop" aria-labelledby="heading-workshop">
        <div class="paper-sheet exhibition-banner">
          <span class="pin-brass pin-tl" aria-hidden="true"></span>
          <span class="pin-brass pin-tr" aria-hidden="true"></span>
          <h2 id="heading-workshop">Мастерская</h2>
          <p class="exhibition-subtitle">Шесть этапов традиционного ручного отлива бумаги · Интерактивное черпание</p>
        </div>

        <div class="workshop-grid">
          <aside class="materials-rail" aria-label="Выбор растительного сырья">
            <p class="rail-heading">I. Растительное сырьё</p>
            ${MATERIALS.map(
              (m, idx) => `
                <div class="material-card-wrap">
                  <button
                    type="button"
                    class="material-card deckle-edge ${m.id === state.materialId ? 'is-selected' : ''}"
                    data-material="${m.id}"
                    aria-pressed="${m.id === state.materialId}"
                  >
                    ${idx === 1 ? '<span class="clip-metal" aria-hidden="true"></span>' : '<span class="pin-brass pin-tc" aria-hidden="true"></span>'}
                    <img class="material-thumb" src="${m.plateSrc}" alt="${m.nameRu} (${m.latinName})" loading="lazy" />
                    <div class="material-meta">
                      <h3>${m.nameRu}</h3>
                      <div class="material-latin">${m.latinName}</div>
                      <p class="material-note">${m.shortNoteRu}</p>
                    </div>
                  </button>
                </div>
              `
            ).join('')}
          </aside>

          <div class="stage-wrap">
            <div class="paper-sheet deckle-edge stage-sheet is-entering">
              <span class="pin-brass pin-tl" aria-hidden="true"></span>
              <span class="clip-metal" aria-hidden="true"></span>

              <div class="stage-header">
                <div>
                  <span class="stage-kicker">Этап ${step.number} из 6 · Сырьё: ${material.nameRu}</span>
                  <h3>${step.titleRu}</h3>
                  <p class="stage-desc">${step.descriptionRu}</p>
                </div>
                <div class="stage-nav-buttons">
                  <button type="button" class="btn-paper btn-ghost" data-prev-step ${step.number === 1 ? 'disabled' : ''}>
                    ← Назад
                  </button>
                  ${
                    step.number < 6
                      ? `<button type="button" class="btn-paper btn-primary" data-next-step>
                          Далее →
                        </button>`
                      : `<button type="button" class="btn-paper btn-secondary" data-retry>
                          Попробовать снова
                        </button>`
                  }
                </div>
              </div>

              ${renderStageBody(material, step, currentPlate, plateIndex)}
            </div>
          </div>
        </div>

        <div class="drying-line-section" aria-label="Шесть шагов технологии">
          <div class="drying-cord" aria-hidden="true"></div>
          <span class="pin-brass pin-cord-l" aria-hidden="true"></span>
          <span class="pin-brass pin-cord-r" aria-hidden="true"></span>
          <div class="step-tags">
            ${WORKSHOP_STEPS.map((s) => {
              const isActive = s.number === state.stepNumber;
              const isDone = s.number < state.stepNumber || (s.number === 4 && state.scoopResult !== null);
              return `
                <button
                  type="button"
                  class="step-tag deckle-edge ${isActive ? 'is-active' : ''} ${isDone && !isActive ? 'is-done' : ''}"
                  data-goto-step="${s.number}"
                  aria-current="${isActive ? 'step' : 'false'}"
                >
                  <span class="clothespin" aria-hidden="true"></span>
                  <span class="step-num">0${s.number}</span>
                  <span class="step-name">${s.shortTitleRu}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </section>
    `;

    bindEvents(material);
  }

  function renderStageBody(
    material: MaterialOption,
    step: (typeof WORKSHOP_STEPS)[number],
    currentPlate: (typeof WORKSHOP_STEPS)[number]['plates'][number],
    plateIndex: number
  ): string {
    const plateTabs =
      step.plates.length > 1
        ? `<div class="plate-switcher" role="tablist" aria-label="Исторические источники">
            ${step.plates
              .map(
                (p, i) => `
                <button
                  type="button"
                  role="tab"
                  class="plate-tab ${i === plateIndex ? 'is-active' : ''}"
                  data-plate-idx="${i}"
                  aria-selected="${i === plateIndex}"
                >
                  ${p.sourceLabel}
                </button>
              `
              )
              .join('')}
          </div>`
        : '';

    if (step.number === 4) {
      return `
        <div class="scoop-layout">
          <div data-scoop-mount></div>
          <aside class="museum-label-card">
            <span class="pin-brass pin-tc" aria-hidden="true"></span>
            ${plateTabs}
            <div class="historical-frame">
              <img src="${currentPlate.src}" alt="${currentPlate.titleRu}" />
            </div>
            <h4>${currentPlate.titleRu}</h4>
            <p class="attribution-note">${currentPlate.attributionRu}</p>
          </aside>
        </div>
      `;
    }

    if (step.number === 6) {
      const thicknessNote = state.scoopResult
        ? `${state.scoopResult.thicknessLabelRu} · заполнение сетки ${state.scoopResult.coverage}%`
        : 'Стандартная плотность ручного отлива';

      return `
        <div class="result-layout">
          <div class="specimen-frame deckle-edge">
            <span class="pin-brass pin-tl" aria-hidden="true"></span>
            <span class="clip-metal" aria-hidden="true"></span>
            <canvas class="specimen-canvas" width="460" height="340" data-specimen-canvas></canvas>
            <p class="specimen-caption">
              <strong>Ваш образец:</strong> ${material.resultTitleRu}<br />
              ${thicknessNote}
            </p>
          </div>

          <div class="museum-label-card">
            <span class="pin-brass pin-tc" aria-hidden="true"></span>
            <h4>${material.resultTitleRu}</h4>
            <p>${material.resultHistoryRu}</p>
            <strong>Историческое применение:</strong>
            <ul class="result-uses">
              ${material.resultUsesRu.map((u) => `<li>${u}</li>`).join('')}
            </ul>
            ${plateTabs}
            <div class="historical-frame">
              <img src="${currentPlate.src}" alt="${currentPlate.titleRu}" />
            </div>
            <p class="attribution-note">${currentPlate.attributionRu}</p>
          </div>
        </div>
      `;
    }

    return `
      <div class="plate-stage-layout">
        <div>
          ${plateTabs}
          <div class="historical-frame">
            <img src="${currentPlate.src}" alt="${currentPlate.titleRu}" />
          </div>
        </div>
        <aside class="museum-label-card">
          <span class="pin-brass pin-tc" aria-hidden="true"></span>
          <h4>${step.number === 1 ? `${material.nameRu} (${material.latinName})` : currentPlate.titleRu}</h4>
          <p>${step.number === 1 ? material.fiberDescRu : step.actionHintRu}</p>
          <p class="attribution-note">
            <strong>Источник иллюстрации:</strong><br />
            ${currentPlate.attributionRu}
            ${step.number === 1 ? `<br /><br /><strong>Ботаническая карточка:</strong><br />${material.plateAttributionRu}` : ''}
          </p>
        </aside>
      </div>
    `;
  }

  function bindEvents(material: MaterialOption): void {
    container.querySelectorAll<HTMLButtonElement>('[data-material]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.material as MaterialId;
        if (id && id !== state.materialId) {
          state.materialId = id;
          state.scoopResult = null;
          paperAudio.playPaperRustle(0.55);
          render();
        }
      });
    });

    container.querySelectorAll<HTMLButtonElement>('[data-goto-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = Number(btn.dataset.gotoStep);
        if (next >= 1 && next <= 6 && next !== state.stepNumber) {
          state.stepNumber = next;
          state.selectedPlateIndex = 0;
          paperAudio.playPaperRustle(0.45);
          render();
        }
      });
    });

    container.querySelector<HTMLButtonElement>('[data-prev-step]')?.addEventListener('click', () => {
      if (state.stepNumber > 1) {
        state.stepNumber--;
        state.selectedPlateIndex = 0;
        paperAudio.playPaperRustle(0.4);
        render();
      }
    });

    container.querySelector<HTMLButtonElement>('[data-next-step]')?.addEventListener('click', () => {
      if (state.stepNumber < 6) {
        state.stepNumber++;
        state.selectedPlateIndex = 0;
        paperAudio.playPaperRustle(0.5);
        render();
      }
    });

    container.querySelector<HTMLButtonElement>('[data-retry]')?.addEventListener('click', () => {
      state.stepNumber = 1;
      state.selectedPlateIndex = 0;
      state.scoopResult = null;
      paperAudio.playPaperRustle(0.6);
      render();
    });

    container.querySelectorAll<HTMLButtonElement>('[data-plate-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedPlateIndex = Number(btn.dataset.plateIdx) || 0;
        paperAudio.playPaperRustle(0.35);
        render();
      });
    });

    const scoopMount = container.querySelector<HTMLElement>('[data-scoop-mount]');
    if (scoopMount) {
      cleanupVat = mountScoopingVat(scoopMount, material, state.scoopResult, (result) => {
        state.scoopResult = result;
      });
    }

    const specimenCanvas = container.querySelector<HTMLCanvasElement>('[data-specimen-canvas]');
    if (specimenCanvas) {
      renderPaperSpecimen(specimenCanvas, material, state.scoopResult);
    }
  }

  render();

  return {
    gotoStep(step: number) {
      if (step >= 1 && step <= 6) {
        state.stepNumber = step;
        state.selectedPlateIndex = 0;
        render();
      }
    },
  };
}

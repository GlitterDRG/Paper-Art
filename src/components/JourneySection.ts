import { JOURNEY_NODES, type JourneyNode } from '../data/museumData';
import { paperAudio } from '../audio/paperAudio';

export function mountJourneySection(
  container: HTMLElement,
  initialNodeId = JOURNEY_NODES[0].id
): { selectNode: (id: string) => void } {
  let activeId = initialNodeId;

  function render(): void {
    const activeIndex = Math.max(
      0,
      JOURNEY_NODES.findIndex((n) => n.id === activeId)
    );
    const active: JourneyNode = JOURNEY_NODES[activeIndex];

    // Build SVG polyline points up to the active milestone for animated route drawing
    const allPoints = JOURNEY_NODES.map((n) => `${n.xPct * 10},${n.yPct * 6}`).join(' ');
    const activePoints = JOURNEY_NODES.slice(0, activeIndex + 1)
      .map((n) => `${n.xPct * 10},${n.yPct * 6}`)
      .join(' ');

    container.innerHTML = `
      <section class="exhibition-hall reveal-on-scroll" id="section-journey" aria-labelledby="heading-journey">
        <div class="paper-sheet exhibition-banner">
          <span class="pin-brass pin-tl" aria-hidden="true"></span>
          <span class="pin-brass pin-tr" aria-hidden="true"></span>
          <h2 id="heading-journey">Путь бумаги</h2>
          <p class="exhibition-subtitle">Интерактивная карта · История распространения от Древнего Китая до России</p>
        </div>

        <div class="journey-board">
          <div class="map-sheet-wrap">
            <div class="paper-sheet deckle-edge map-sheet">
              <span class="pin-brass pin-tl" aria-hidden="true"></span>
              <span class="pin-brass pin-tr" aria-hidden="true"></span>
              <span class="pin-brass pin-bl" aria-hidden="true"></span>
              <span class="pin-brass pin-br" aria-hidden="true"></span>

              <div class="map-canvas">
                <img
                  class="antique-map-img"
                  src="./assets/historical/maps/ortelius-asia-1570.webp"
                  alt="Абрахам Ортелий. Историческая карта Азии и Евразии (1570)"
                />
                <svg class="map-route-svg" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
                  <polyline class="route-line-base" points="${allPoints}" />
                  <polyline class="route-line-active" points="${activePoints}" />
                </svg>

                ${JOURNEY_NODES.map(
                  (node, idx) => `
                    <button
                      type="button"
                      class="map-pin-btn ${node.id === active.id ? 'is-active' : ''} ${idx < activeIndex ? 'is-visited' : ''}"
                      style="left: ${node.xPct}%; top: ${node.yPct}%;"
                      data-journey-node="${node.id}"
                      aria-pressed="${node.id === active.id}"
                    >
                      <span class="map-pin-dot" aria-hidden="true"></span>
                      <span class="map-pin-tag">${node.cityRu.split('·')[0].trim()} · ${node.yearShort.split(' ')[0]}</span>
                    </button>
                  `
                ).join('')}
              </div>

              <p class="map-source-caption">
                Карта-основа: Абрахам Ортелий, «Asiae Nova Descriptio» из атласа «Theatrum Orbis Terrarum» (1570). Общественное достояние.
              </p>
            </div>
          </div>

          <aside class="specimen-side-wrap">
            <article class="paper-sheet deckle-edge specimen-side-card is-entering" key="${active.id}">
              <span class="clip-metal" aria-hidden="true"></span>
              <span class="stage-kicker">${active.yearShort} · ${active.regionRu}</span>
              <h3>${active.artifactTitleRu}</h3>
              <div class="historical-frame specimen-plate-box">
                <img src="${active.plateSrc}" alt="${active.artifactTitleRu}" />
              </div>
              <p class="specimen-summary">${active.summaryRu}</p>
              <dl class="specimen-meta-list">
                <div><dt>Дата:</dt><dd>${active.artifactDateRu}</dd></div>
                <div><dt>Происхождение:</dt><dd>${active.originRu}</dd></div>
                <div><dt>Состав:</dt><dd>${active.compositionRu}</dd></div>
                <div><dt>Собрание:</dt><dd>${active.collectionRu}</dd></div>
              </dl>
              <p class="attribution-note">${active.attributionRu}</p>
            </article>
          </aside>
        </div>

        <div class="paper-sheet deckle-edge timeline-strip" role="tablist" aria-label="Хронологическая шкала распространения бумаги">
          <span class="pin-brass pin-tl" aria-hidden="true"></span>
          <span class="pin-brass pin-tr" aria-hidden="true"></span>
          <div class="timeline-track">
            ${JOURNEY_NODES.map(
              (node, idx) => `
                <button
                  type="button"
                  role="tab"
                  class="timeline-node-btn ${node.id === active.id ? 'is-active' : ''} ${idx < activeIndex ? 'is-visited' : ''}"
                  data-journey-node="${node.id}"
                  aria-selected="${node.id === active.id}"
                >
                  <span class="timeline-dot" aria-hidden="true"></span>
                  <strong>${node.yearShort}</strong>
                  <span>${node.cityRu.split('·')[0].trim()}</span>
                </button>
              `
            ).join('')}
          </div>
        </div>
      </section>
    `;

    container.querySelectorAll<HTMLButtonElement>('[data-journey-node]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextId = btn.dataset.journeyNode;
        if (nextId && nextId !== activeId) {
          activeId = nextId;
          paperAudio.playPaperRustle(0.45);
          render();
        }
      });
    });
  }

  render();

  return {
    selectNode(id: string) {
      if (JOURNEY_NODES.some((n) => n.id === id)) {
        activeId = id;
        render();
      }
    },
  };
}

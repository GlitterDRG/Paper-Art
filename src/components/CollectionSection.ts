import {
  COLLECTION_ARTIFACTS,
  type CollectionArtifact,
  type CollectionCategory,
} from '../data/museumData';
import { paperAudio } from '../audio/paperAudio';

const FILTERS: { id: CollectionCategory; labelRu: string }[] = [
  { id: 'all', labelRu: 'Все материалы' },
  { id: 'scrolls', labelRu: 'Древние свитки' },
  { id: 'calligraphy', labelRu: 'Каллиграфия' },
  { id: 'engravings', labelRu: 'Гравюры и альбомы' },
  { id: 'botanical', labelRu: 'Растения' },
];

export function mountCollectionSection(
  container: HTMLElement
): { openArtifact: (id: string) => void } {
  let activeFilter: CollectionCategory = 'all';
  let inspectedId: string | null = null;

  function render(): void {
    const items =
      activeFilter === 'all'
        ? COLLECTION_ARTIFACTS
        : COLLECTION_ARTIFACTS.filter((a) => a.category === activeFilter);

    const inspected: CollectionArtifact | undefined = inspectedId
      ? COLLECTION_ARTIFACTS.find((a) => a.id === inspectedId)
      : undefined;

    container.innerHTML = `
      <section class="exhibition-hall reveal-on-scroll" id="section-collection" aria-labelledby="heading-collection">
        <div class="paper-sheet exhibition-banner">
          <span class="pin-brass pin-tl" aria-hidden="true"></span>
          <span class="pin-brass pin-tr" aria-hidden="true"></span>
          <h2 id="heading-collection">Коллекция</h2>
          <p class="exhibition-subtitle">Архив бумаги, рукописей, ботанических таблиц и исторических гравюр</p>
        </div>

        <div class="collection-filters" role="tablist" aria-label="Фильтр экспонатов">
          ${FILTERS.map(
            (f) => `
              <button
                type="button"
                role="tab"
                class="filter-slip ${f.id === activeFilter ? 'is-active' : ''}"
                data-col-filter="${f.id}"
                aria-selected="${f.id === activeFilter}"
              >
                <span class="pin-brass pin-mini" aria-hidden="true"></span>
                ${f.labelRu}
              </button>
            `
          ).join('')}
        </div>

        <div class="collection-grid">
          ${items
            .map(
              (item, idx) => `
                <article class="collection-display ${idx % 3 === 1 ? 'is-staggered' : ''}">
                  <button
                    type="button"
                    class="collection-plate-wrap"
                    data-inspect-artifact="${item.id}"
                    aria-label="Рассмотреть экспонат: ${item.titleRu}"
                  >
                    <div class="paper-sheet deckle-edge collection-plate-sheet">
                      ${
                        idx % 2 === 1
                          ? '<span class="clip-metal" aria-hidden="true"></span>'
                          : '<span class="pin-brass pin-tc" aria-hidden="true"></span>'
                      }
                      <div class="collection-img-frame">
                        <img src="${item.plateSrc}" alt="${item.titleRu}" loading="lazy" />
                      </div>
                      <span class="inspect-badge">Рассмотреть подробно →</span>
                    </div>
                  </button>

                  <div class="paper-sheet collection-label-slip">
                    <span class="pin-brass pin-tc" aria-hidden="true"></span>
                    <h3>${item.titleRu}</h3>
                    <p class="collection-meta">
                      <strong>Дата:</strong> ${item.dateRu}<br />
                      <strong>Происхождение:</strong> ${item.originRu}<br />
                      <strong>Шифр:</strong> ${item.inventoryId}<br />
                      <strong>Права:</strong> ${item.licenseRu}
                    </p>
                    <div class="collection-tags">
                      ${item.tagsRu.map((t) => `<span class="tag-chip">${t}</span>`).join('')}
                    </div>
                  </div>
                </article>
              `
            )
            .join('')}
        </div>

        ${
          inspected
            ? `
              <div class="archival-modal-backdrop" data-close-modal role="dialog" aria-modal="true" aria-label="${inspected.titleRu}">
                <div class="paper-sheet deckle-edge archival-modal-sheet" data-modal-card>
                  <span class="pin-brass pin-tl" aria-hidden="true"></span>
                  <span class="clip-metal" aria-hidden="true"></span>
                  <button type="button" class="btn-paper btn-ghost modal-close-btn" data-close-modal>Закрыть ✕</button>
                  <div class="modal-layout">
                    <div class="historical-frame">
                      <img src="${inspected.plateSrc}" alt="${inspected.titleRu}" />
                    </div>
                    <div>
                      <span class="stage-kicker">${inspected.inventoryId}</span>
                      <h3>${inspected.titleRu}</h3>
                      <p>${inspected.storyRu}</p>
                      <p><strong>Волокно и материал:</strong> ${inspected.fiberNoteRu}</p>
                      <p class="attribution-note">
                        <strong>Дата:</strong> ${inspected.dateRu}<br />
                        <strong>Происхождение:</strong> ${inspected.originRu}<br />
                        <strong>Лицензия и источник:</strong> ${inspected.licenseRu}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            `
            : ''
        }
      </section>
    `;

    container.querySelectorAll<HTMLButtonElement>('[data-col-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const f = btn.dataset.colFilter as CollectionCategory;
        if (f && f !== activeFilter) {
          activeFilter = f;
          paperAudio.playPaperRustle(0.4);
          render();
        }
      });
    });

    container.querySelectorAll<HTMLButtonElement>('[data-inspect-artifact]').forEach((btn) => {
      btn.addEventListener('click', () => {
        inspectedId = btn.dataset.inspectArtifact ?? null;
        paperAudio.playPaperRustle(0.5);
        render();
      });
    });

    container.querySelectorAll<HTMLElement>('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target === el) {
          inspectedId = null;
          paperAudio.playPaperRustle(0.35);
          render();
        }
      });
    });
  }

  render();

  return {
    openArtifact(id: string) {
      activeFilter = 'all';
      inspectedId = id;
      render();
    },
  };
}

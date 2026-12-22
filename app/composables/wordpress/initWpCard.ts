import { Dom } from '@helper/dom.helper';
import { Utilities } from '@helper/utilities.helper';

export default function initWpAccordion(element: HTMLElement): void {
  if (!element) {
    return;
  }

  const cardBlocks = Dom.getAll(element, '.wp-block-jls-garnele-online-card', false);

  Utilities.iterate(cardBlocks, (cardBlock: Element): void => {
    const card = Dom.get(cardBlock as HTMLElement, '.go-card', false);

    if (!card) {
      return;
    }

    const footer = Dom.get(card as HTMLElement, '.card-footer', false);

    if (!footer) {
      return;
    }

    const action = Dom.get(footer as HTMLElement, '.go-card__action', false);

    if (!action) {
      return;
    }

    /* eslint-disable max-len */
    const arrowRightIcon = `
      <span class="nuxt-icon nuxt-icon--custom bi-icon bi-icon-arrow-right">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="currentColor"
          class="icon bi bi-arrow-right"
          viewBox="0 0 16 16"
        >
          <path
            fill-rule="evenodd"
            d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"
          />
        </svg>
      </span>
    `;
    /* eslint-enable max-len */

    const actionText = action.textContent;
    action.innerHTML = `
      <span class="link__text">${actionText}</span>
      ${arrowRightIcon}
    `;
  });
}

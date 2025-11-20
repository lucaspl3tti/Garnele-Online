import { Dom } from '@helper/dom.helper';
import { Utilities } from '@helper/utilities.helper';

export default function (element: HTMLElement): void {
  if (!element) {
    return;
  }

  const wpBtns = Dom.getAll(element, '.wp-element-button', false);

  Utilities.iterate(wpBtns, (wpBtn: Element): void => {
    // check if btn is block btn
    let isBlockBtn = false;
    let isBtnSecondary = false;
    const parentContainer = wpBtn.parentElement;

    if (parentContainer !== null) {
      /* eslint-disable max-len */
      const isButtonContainer = parentContainer.classList.contains('wp-block-button');
      const hasBlockBtnClass = parentContainer.classList.contains('has-custom-width');
      const isWidth25Percent = parentContainer.classList.contains('wp-block-button__width-25');
      /* eslint-enable max-len */

      if (isButtonContainer && hasBlockBtnClass && !isWidth25Percent) {
        isBlockBtn = true;
      }

      if (parentContainer.classList.contains('is-style-outline')) {
        isBtnSecondary = true;
      }
    }

    let openInNewTab = false;
    const downloadable = wpBtn.hasAttribute('download');
    const isLink = wpBtn.hasAttribute('href');
    let href = '';
    const btnText = wpBtn.textContent;
    let btn = null;

    if (isLink) {
      href = wpBtn.getAttribute('href') || '';
      btn = Dom.createElement('a', {
        href: href,
      });

      if (href.includes('.pdf')) {
        openInNewTab = true;
      }
    } else {
      btn = Dom.createElement('button');
    }

    const btnClass = !isBtnSecondary ? 'btn-primary' : 'btn-secondary';

    Dom.addClass(btn, ['go-button', 'btn', btnClass]);
    if (isBlockBtn) {
      Dom.addClass(btn, 'btn-block');
    }

    // btn.classList.add('btn')
    /* eslint-disable max-len */
    btn.innerHTML = `
      ${btnText}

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

    if (downloadable) {
      btn.setAttribute('download', '');
      openInNewTab = true;
    }

    if (openInNewTab) {
      btn.setAttribute('target', '_blank');
      btn.setAttribute('rel', 'noopener noreferrer');
    }

    wpBtn.replaceWith(btn);
  });
}

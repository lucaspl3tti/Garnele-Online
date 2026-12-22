import { Dom } from '@helper/dom.helper';
import { Utilities } from '@helper/utilities.helper';

export default function initWpAccordion(element: HTMLElement): void {
  if (!element) {
    return;
  }

  const accordions = Dom.getAll(element, '.wp-block-accordion', false);

  Utilities.iterate(accordions, (accordion: Element): void => {
    const items = Dom.getAll(accordion as HTMLElement, '.wp-block-accordion-item', false);
    const accordionContext = parseWpContext(accordion);
    const autoclose = (accordionContext?.autoclose as boolean) ?? false;

    Utilities.iterate(items, (item: Element): void => {
      const button = Dom.get(item as HTMLElement, '.wp-block-accordion-heading__toggle');
      const panel = Dom.get(item as HTMLElement, '.wp-block-accordion-panel');
      const icon = Dom.get(item as HTMLElement, '.wp-block-accordion-heading__toggle-icon');

      if (!button || !panel) {
        return;
      }

      // Wrap panel children in an inner div required for the CSS grid-template-rows animation
      const wrapper = Dom.createElement('div');
      Dom.addClass(wrapper, 'wp-block-accordion-panel__inner');

      while (panel.firstChild) {
        wrapper.appendChild(panel.firstChild);
      }

      panel.appendChild(wrapper);

      const itemContext = parseWpContext(item);

      if (itemContext?.openByDefault) {
        openItem(
          item as HTMLElement,
          button as HTMLElement,
          panel as HTMLElement,
          icon as HTMLElement | null,
        );
      } else if (!panel.hasAttribute('inert')) {
        panel.setAttribute('inert', '');
      }

      Dom.listenTo(button as HTMLElement, 'click', (): void => {
        const isOpen = item.classList.contains('is-open');

        if (autoclose && !isOpen) {
          Utilities.iterate(items, (otherItem: Element): void => {
            if (otherItem === item || !otherItem.classList.contains('is-open')) {
              return;
            }

            const otherButton = Dom.get(
              otherItem as HTMLElement,
              '.wp-block-accordion-heading__toggle',
            );
            const otherPanel = Dom.get(
              otherItem as HTMLElement,
              '.wp-block-accordion-panel',
            );
            const otherIcon = Dom.get(
              otherItem as HTMLElement,
              '.wp-block-accordion-heading__toggle-icon',
            );

            closeItem(
              otherItem as HTMLElement,
              otherButton as HTMLElement | null,
              otherPanel as HTMLElement | null,
              otherIcon as HTMLElement | null,
            );
          });
        }

        if (isOpen) {
          closeItem(
            item as HTMLElement,
            button as HTMLElement,
            panel as HTMLElement,
            icon as HTMLElement | null,
          );
        } else {
          openItem(
            item as HTMLElement,
            button as HTMLElement,
            panel as HTMLElement,
            icon as HTMLElement | null,
          );
        }
      });
    });
  });
}

function parseWpContext(element: Element): Record<string, unknown> | null {
  const ctx = element.getAttribute('data-wp-context');

  if (!ctx) {
    return null;
  }

  try {
    return JSON.parse(ctx) as Record<string, unknown>;
  } catch {
    return null;
  }
}

function openItem(
  item: HTMLElement,
  button: HTMLElement,
  panel: HTMLElement,
  icon: HTMLElement | null,
): void {
  Dom.addClass(item, 'is-open');
  button.setAttribute('aria-expanded', 'true');
  panel.removeAttribute('inert');

  if (icon) {
    icon.textContent = '−';
  }
}

function closeItem(
  item: HTMLElement,
  button: HTMLElement | null,
  panel: HTMLElement | null,
  icon: HTMLElement | null,
): void {
  Dom.removeClass(item, 'is-open');

  if (button) {
    button.setAttribute('aria-expanded', 'false');
  }

  if (panel) {
    panel.setAttribute('inert', '');
  }

  if (icon) {
    icon.textContent = '+';
  }
}

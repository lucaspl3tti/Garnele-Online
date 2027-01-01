export default function initWpContent(element: HTMLElement, isLegalPage = false): void {
  initWpButtons(element);
  initWpLinks(element, isLegalPage);
  initWpAccordion(element);
  initWpCard(element);
}

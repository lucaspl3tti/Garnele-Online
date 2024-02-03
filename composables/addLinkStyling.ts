export default function (element: HTMLElement, isLegalPage = false): void {
  if (!element) return
  const links = element.querySelectorAll('a')

  links.forEach((link: HTMLAnchorElement): void => {
    const hasWpBtnClass = link.classList.contains('wp-element-button')
    const hasBtnClass = link.classList.contains('btn')
    const hasTagClass = link.classList.contains('keyword')
    const parentElement = link.parentElement

    if (parentElement) {
      const parentIsImage =
        parentElement.tagName === 'IMG' ||
        parentElement.classList.contains('wp-block-image')
      const parentIsFigure = parentElement.tagName === 'FIGURE'
      const href = link.href

      if (parentIsImage || parentIsFigure)
        return link.setAttribute('target', '_blank')
    }

    if (hasWpBtnClass || hasBtnClass || hasTagClass) return

    if (!isLegalPage) {
      const linkText = link.textContent
      let arrowRightIcon = `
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
      `

      if (link.nextSibling) {
        arrowRightIcon = ''
      }

      link.innerHTML = `
        <span class="link__text">${linkText}</span>
        ${arrowRightIcon}
      `
    }

    // add hover underline class
    const textElement = link.querySelector('.link__text')

    if (textElement === null) return link.classList.add('hover-underline')
    textElement.classList.add('hover-underline')
  })
}

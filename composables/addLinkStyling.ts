export default function (element: HTMLElement, isLegalPage = false): void {
  if (!element) return
  const links = element.querySelectorAll('a')

  links.forEach((link: HTMLAnchorElement): void => {
    const hasWpBtnClass = link.classList.contains('wp-element-button')
    const hasBtnClass = link.classList.contains('btn')
    const hasTagClass = link.classList.contains('keyword')
    let isBreadcrumbItem = false
    let isTocItem = false
    const parentElement = link.parentElement

    if (parentElement) {
      const parentIsImage =
        parentElement.tagName === 'IMG' ||
        parentElement.classList.contains('wp-block-image')
      const parentIsFigure = parentElement.tagName === 'FIGURE'
      const parentIsBreadcrumbItem =
        parentElement.classList.contains('breadcrumb-item')
      const parentIsTocItem =
        parentElement.classList.contains('go-toc-list__item')

      if (parentIsBreadcrumbItem) isBreadcrumbItem = true
      if (parentIsTocItem) isTocItem = true

      if (parentIsImage || parentIsFigure)
        return link.setAttribute('target', '_blank')
    }

    if (
      hasWpBtnClass ||
      hasBtnClass ||
      hasTagClass ||
      isBreadcrumbItem ||
      isTocItem
    ) {
      return
    }

    if (!isLegalPage) {
      const linkText = link.textContent
      /* eslint-disable */
      let arrowRightIcon = `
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
      `
      /* eslint-enable */

      if (link.nextSibling && link.nextSibling.tagName !== 'BR') {
        arrowRightIcon = ''
      }

      link.innerHTML = `
        <span class="link__text">${linkText}</span>
        ${arrowRightIcon}
      `
    }

    // add hover underline class
    const textElement = link.querySelector('.link__text')

    if (textElement === null) {
      link.classList.add('hover-underline')
    } else {
      textElement.classList.add('hover-underline')
    }

    // add logic to open links to other sites in new tab
    const href = link.href
    const startsWithLocalhost = href.startsWith('http://localhost:3000')
    const startsWithLiveUrl = href.startsWith('https://garnele-online.de')
    const startsWithRelativePath = href.startsWith('/')

    if (startsWithLocalhost || startsWithLiveUrl || startsWithRelativePath)
      return
    link.setAttribute('target', '_blank')
    link.setAttribute('rel', 'noopener noreferrer')
  })
}

export default function (
  articleContent: string,
  isElement: boolean = false
): number {
  let articleText

  if (!isElement) {
    const articleTextEl = document.createElement('div')
    articleTextEl.innerHTML = articleContent
    articleText = articleTextEl.innerText
  } else {
    articleText = articleContent
  }

  const wordsArray = articleText.split(' ')
  const wordCount = wordsArray.length

  const wordsPerMinute = 200
  const readTime = Math.ceil(wordCount / wordsPerMinute)

  return readTime
}

interface Article {
  title: { rendered: string }
  excerpt: { rendered: string }
  link: string
  uri: string
  date: string
  categories: Array<number>
}

interface FormattedArticle {
  title: string
  excerpt: string
  link: string
  createDate: string
  meta: Article
}

export default function (
  responseData: Array<Article>,
  isServerFetching = false
): Array<FormattedArticle> {
  const foundArticles: Array<FormattedArticle> = []

  responseData.forEach((article: Article) => {
    const { title, excerpt, link, date, categories } = article

    if (categories.includes(22)) return

    const titleFormatted = isServerFetching
      ? removeHtmlTags(title.rendered)
      : decodeEntities(title.rendered)
    let description = isServerFetching
      ? removeHtmlTags(excerpt.rendered)
      : decodeEntities(excerpt.rendered)
    const slug = link.replace('https://backend.garnele-online.de', '/articles')
    const createDate = formatDate(date)

    if (description.length > 150) {
      description = truncateString(description, 150)
    }

    const articleObject: FormattedArticle = {
      title: titleFormatted,
      excerpt: description,
      link: slug,
      createDate: createDate,
      meta: {
        ...article,
      },
    }

    foundArticles.push(articleObject)
  })

  return foundArticles
}

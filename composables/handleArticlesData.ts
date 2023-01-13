interface Article {
  title: { rendered: string };
  excerpt: { rendered: string };
  link: string,
  date: string,
  categories: Array<number>,
}

export default function (responseData: Array<Article>): any {
  const foundArticles: object[] = []

  responseData.forEach(article => {
    const { title, excerpt, link, date } = article

    if (article.categories.includes(22)) return

    const titleFormatted = decodeEntities(title.rendered)
    let description = excerpt.rendered
    let slug = link.replace(
      'https://backend.garnele-online.de',
      '/articles'
    )
    const createDate = formatDate(date)

    if (description.length > 150)
      description = truncateString(description, 150)

    const articleObject = {
      title: titleFormatted,
      excerpt: description,
      link: slug,
      createDate: createDate,
      meta: {
        ...article
      }
    }

    foundArticles.push(articleObject)
  })

  return foundArticles
}

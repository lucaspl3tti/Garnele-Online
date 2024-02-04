interface Article {
  title: { rendered: string }
  excerpt: { rendered: string }
  link: string
  uri: string
  date: string
  categories: Array<number>
  featured_img: string
  author_meta: { display_name: string }
  content: { rendered: string }
}

interface FormattedArticle {
  title: string
  excerpt: string
  link: string
  createDate: string
  featuredImage: string
  author: string
  content: string
  readTime: number
  meta: Article
}

export default function (
  responseData: Array<Article>,
  isServerFetching = false
): Array<FormattedArticle> {
  const foundArticles: Array<FormattedArticle> = []

  responseData.forEach((article: Article) => {
    const {
      title,
      excerpt,
      link,
      date,
      categories,
      featured_img,
      author_meta,
      content,
    } = article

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

    let featuredImage = featured_img
    if (!featuredImage || featuredImage.length === 0) {
      featuredImage = 'http://garnele-online.de/garnele-online-banner.webp'
    }

    const author = author_meta.display_name

    let readTime = 0
    if (!isServerFetching) {
      readTime = calculateReadtime(content.rendered)
    }

    const articleObject: FormattedArticle = {
      title: titleFormatted,
      excerpt: description,
      link: slug,
      createDate: createDate,
      featuredImage: featuredImage,
      author: author,
      content: content.rendered,
      readTime: readTime,
      meta: {
        ...article,
      },
    }

    foundArticles.push(articleObject)
  })

  return foundArticles
}

import type { FormattedArticle } from '@/interfaces/app/articles.interface';
import type { WpArticle } from '@/interfaces/api/api.interface';

import { Utilities } from '@helper/utilities.helper';

export default function (
  responseData: WpArticle[],
  isServerFetching = false,
): FormattedArticle[] {
  const foundArticles: FormattedArticle[] = [];
  const runtimeConfig = useRuntimeConfig();
  const { wordpressUrl } = runtimeConfig.public;

  Utilities.iterate(responseData, (article: WpArticle) => {
    const {
      title,
      excerpt,
      link,
      date,
      categories,
      featured_img,
      author_meta,
      content,
      published_date,
    } = article;

    if (categories.includes(22)) {
      return;
    }

    // get article title
    const titleFormatted = isServerFetching
      ? removeHtmlTags(title.rendered)
      : decodeEntities(title.rendered);

    // get article description
    let description = isServerFetching
      ? removeHtmlTags(excerpt.rendered)
      : decodeEntities(excerpt.rendered);

    if (description.length > 150) {
      description = truncateString(description, 150);
    }

    // get article slug
    const slug = link.replace(wordpressUrl, '/beitraege');

    // get article dates
    const createDate = formatDate(date);
    const publishedDate = published_date !== ''
      ? formatDate(published_date)
      : '';

    const postedDate = publishedDate !== '' ? publishedDate : createDate;
    const postedDateUnformatted = publishedDate !== '' ? published_date : date;

    // get article posted on data
    const postedOnDate = new Date(postedDateUnformatted);
    const currentDate = new Date();

    const differenceInMilliseconds =
      currentDate.getTime() - postedOnDate.getTime();
    const differenceInMinutes =
      Math.floor(differenceInMilliseconds / (1000 * 60));
    const differenceInHours =
      Math.floor(differenceInMilliseconds / (1000 * 60 * 60));
    const differenceInDays =
      Math.floor(differenceInMilliseconds / (1000 * 60 * 60 * 24));
    let postedOn = '';
    if (differenceInDays < 14) {
      let label = '';

      if (differenceInMinutes < 60) {
        label = `${differenceInMinutes}`;
        label += differenceInMinutes > 1 ? ' Minuten' : ' Minute';
      } else if (differenceInHours < 24) {
        label = `${differenceInHours}`;
        label += differenceInHours > 1 ? ' Stunden' : ' Stunde';
      } else {
        label = `${differenceInDays}`;
        label += differenceInDays > 1 ? ' Tagen' : ' Tag';
      }

      postedOn = `Vor ${label} gepostet`;
    } else {
      postedOn = postedDate;
    }

    // get article image
    let featuredImage = featured_img;
    if (!featuredImage || featuredImage.length === 0) {
      featuredImage = 'https://garnele-online.de/garnele-online-banner.webp';
    }

    // get article author
    const author = author_meta.display_name;

    // get article read time
    let readTime = 0;
    if (!isServerFetching) {
      readTime = calculateReadtime(content.rendered);
    }

    // create new article object
    const articleObject: FormattedArticle = {
      title: titleFormatted,
      excerpt: description,
      link: slug,
      postedOn: postedOn,
      createDate: postedDate,
      createDateUnformatted: postedDateUnformatted,
      featuredImage: featuredImage,
      author: author,
      content: content.rendered,
      readTime: readTime,
      meta: {
        ...article,
      },
    };

    foundArticles.push(articleObject);
  });

  return foundArticles;
}

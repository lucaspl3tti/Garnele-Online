import type { FormattedArticle } from '@/interfaces/app/articles.interface';

import type { GraphQLArticle } from '@/interfaces/api/graphql.interface';

import { ArrayAccess } from '@helper/array-access.helper';
import { Utilities } from '@helper/utilities.helper';

export default function (
  responseData: GraphQLArticle[],
  isServerFetch = false,
): FormattedArticle[] {
  const foundArticles: FormattedArticle[] = [];

  Utilities.iterate(responseData, (article: GraphQLArticle) => {
    const {
      author,
      categories,
      content,
      date,
      excerpt,
      featuredImage,
      link,
      publishedDate,
      title,
    } = article;

    // skip articles that are part of category "Entwurf"
    if (
      categories &&
      ArrayAccess.hasObjectWithValue(categories, 'databaseId', 22)
    ) {
      return;
    }

    // get article title
    let titleFormatted = '';

    if (title) {
      titleFormatted = decodeWpHtml(title, isServerFetch);
    }

    // get article description
    let description = '';

    if (excerpt) {
      description = decodeWpHtml(excerpt, isServerFetch);

      if (description.length > 150) {
        description = truncateString(description, 150);
      }
    }

    // get article slug
    let slug = '';

    if (link) {
      slug = link.replace('https://backend.garnele-online.spletti-pixels.de', '/articles');
    }

    // get article dates
    let createDate = '';
    let publishedDateFormatted = '';

    if (date) {
      createDate = formatDate(date);
    }

    if (publishedDate) {
      publishedDateFormatted = formatDate(publishedDate);
    }

    const postedDate = publishedDateFormatted !== ''
      ? publishedDateFormatted
      : createDate ? createDate : '';

    const postedDateUnformatted = publishedDateFormatted !== ''
      ? publishedDate ? publishedDate : ''
      : date ? date : '';

    // get article posted on data
    const postedOnDate = new Date(postedDateUnformatted);
    const currentDate = new Date();

    /* eslint-disable max-len */
    const differenceInMilliseconds = currentDate.getTime() - postedOnDate.getTime();
    const differenceInMinutes = Math.floor(differenceInMilliseconds / (1000 * 60));
    const differenceInHours = Math.floor(differenceInMilliseconds / (1000 * 60 * 60));
    const differenceInDays = Math.floor(differenceInMilliseconds / (1000 * 60 * 60 * 24));
    /* eslint-enable max-len */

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
    let featuredImageFormatted = '';

    if (!featuredImage || Utilities.isEmpty(featuredImage.sourceUrl)) {
      featuredImageFormatted = 'https://garnele-online.de/garnele-online-banner.webp'; // eslint-disable-line max-len
    } else {
      featuredImageFormatted = featuredImage.sourceUrl!;
    }

    // get article author
    let authorName = '';

    if (author && author.name) {
      authorName = author.name;
    }

    // get article read time
    let readTime = 0;
    if (!isServerFetch && content) {
      readTime = calculateReadtime(content);
    }

    // create new article object
    foundArticles.push({
      title: titleFormatted,
      excerpt: description,
      link: slug,
      postedOn: postedOn,
      createDate: postedDate,
      createDateUnformatted: postedDateUnformatted,
      featuredImage: featuredImageFormatted,
      author: authorName,
      content: content ? content : '',
      readTime: readTime,
      meta: {
        ...article,
      },
    });
  });

  return foundArticles;
}

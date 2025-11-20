/**
 * Module to get all routes from wordpress backend
 */
const axios = require('axios');
const filesystem = require('fs').promises;

const apiBase = 'https://backend.garnele-online.de/wp-json';

/* eslint-disable no-console */
module.exports = async () => {
  const getRoutes = async () => {
    // get all wordpress posts
    const wpPosts = await getAllWpPosts(100);

    // get all wordpress pages
    const wpPages = await getAllWpPages(100);

    const finalWpPageRoutes = [];
    wpPages.forEach((page) => {
      if (
        page === '/sample-page' ||
        page === '/magazin-download-2' ||
        page === '/home'
      ) {
        return;
      }

      finalWpPageRoutes.push(page);
    });

    const wpRoutes = [...finalWpPageRoutes, ...wpPosts];

    return wpRoutes;
  };

  const nuxtRoutes = [...(await getRoutes())];
  console.log(`found ${nuxtRoutes.length + 3} number of routes alltogether`);
  console.log('');

  let fileTxtContent = '';
  nuxtRoutes.forEach(
    (route) => (fileTxtContent = fileTxtContent + `${route}\n`),
  );

  const routesFilename = 'nuxtRoutes.txt';
  const routesFilepath = `serverMiddleware/${routesFilename}`;

  try {
    // Prüfen & löschen, falls da
    try {
      await filesystem.access(routesFilepath); // Datei existiert?
      await filesystem.unlink(routesFilepath); // Dann löschen
      console.log('Old Routes File deleted!');
    } catch (error) { // eslint-disable-line no-unused-vars
      console.error('Old Routes File not found! File could not be deleted!');
    }

    // Schreiben (überschreibt, falls wieder da)
    await filesystem.writeFile(routesFilepath, fileTxtContent);
    console.log('New Routes File Saved!');
  } catch (error) {
    console.error('Error when writing routes file:', error);
  }
};

async function getAllWpPosts(maxCountPerPage) {
  let wpPosts = [];
  let maxCount = maxCountPerPage;
  let currentPage = 1;

  wpPosts = await getWpPostsPerPage(currentPage, maxCountPerPage);

  const isOver100Posts = wpPosts.length >= maxCount;
  await logCurrentCount(wpPosts.length, isOver100Posts, 'article');

  while (wpPosts.length >= maxCount) {
    maxCount += maxCountPerPage;
    ++currentPage;

    console.log('searching for more articles...');

    // get posts from new api page
    wpPosts = [
      ...wpPosts,
      ...(await getWpPostsPerPage(currentPage, maxCountPerPage)),
    ];

    const isOverMaxCountPosts = wpPosts.length >= maxCount;
    await logCurrentCount(wpPosts.length, isOverMaxCountPosts, 'article');
  }

  return wpPosts;
}

async function getWpPostsPerPage(page, maxCountPerPage) {
  let route = `${apiBase}/wp/v2/posts?per_page=${maxCountPerPage}`;
  route += '&categories_exclude=22';

  if (page > 1) {
    route += `&page=${page.toString()}`;
  }

  const wpPosts = await axios
    .get(route)
    .then((response) => {
      const postUrls = [];

      response.data.forEach((post) => {
        const url = `/articles/${post.slug}`;
        postUrls.push(url);
      });

      return postUrls;
    })
    .catch(() => {
      console.log('No more article routes found');
      return [];
    });

  return wpPosts;
}

async function getAllWpPages(maxCountPerPage) {
  let wpPages = [];
  let maxCount = maxCountPerPage;
  let currentPage = 1;

  wpPages = await getWpPagesPerPage(currentPage, maxCountPerPage);

  const isOver100Pages = wpPages.length >= maxCount;
  await logCurrentCount(wpPages.length, isOver100Pages, 'page');

  while (wpPages.length >= maxCount) {
    maxCount += maxCountPerPage;
    ++currentPage;

    console.log('searching for more pages...');

    // get pages from new api page
    wpPages = [
      ...wpPages,
      ...(await getWpPagesPerPage(currentPage, maxCountPerPage)),
    ];

    const isOverMaxCountPosts = wpPages.length >= maxCount;
    await logCurrentCount(wpPages.length, isOverMaxCountPosts, 'page');
  }

  return wpPages;
}

async function getWpPagesPerPage(page, maxCountPerPage) {
  let route = `${apiBase}/wp/v2/pages?per_page=${maxCountPerPage}`;

  if (page > 1) {
    route = `${route}&page=${page.toString()}`;
  }

  const wpPages = await axios
    .get(route)
    .then((response) => {
      const pageUrls = [];

      response.data.forEach((page) => {
        pageUrls.push(`/${page.slug}`);
      });

      return pageUrls;
    })
    .catch(() => {
      console.log('No more page routes found');
      return [];
    });

  return wpPages;
}

function logCurrentCount(pagesCount, isOverMaxCount, type) {
  let postsLogMessage = `found ${pagesCount} number of ${type} routes`;
  postsLogMessage += ` ${!isOverMaxCount ? 'in total' : ''}`;
  console.log(postsLogMessage);
  console.log('');
}
/* eslint-enable no-console */

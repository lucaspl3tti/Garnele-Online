interface GqlPost {
  slug: string;
  modified: string;
}

interface GqlPage {
  uri: string;
  modified: string;
}

interface PostsResponse {
  data: {
    posts: {
      pageInfo: { hasNextPage: boolean; endCursor: string | null };
      nodes: GqlPost[];
    };
  };
}

interface PagesResponse {
  data: {
    pages: {
      pageInfo: { hasNextPage: boolean; endCursor: string | null };
      nodes: GqlPage[];
    };
  };
}

interface GqlCategory {
  slug: string;
  posts: {
    nodes: Array<{ modified: string }>;
  };
}

interface CategoriesResponse {
  data: {
    categories: {
      pageInfo: { hasNextPage: boolean; endCursor: string | null };
      nodes: GqlCategory[];
    };
  };
}

export default defineEventHandler(async () => {
  const { graphqlUrl } = useRuntimeConfig().public;

  const urls: Array<{ loc: string; lastmod?: string }> = [];

  // Fetch all published posts (paginated, draft category excluded)
  let hasNextPage = true;
  let after: string | null = null;

  while (hasNextPage) {
    const result: PostsResponse = await $fetch<PostsResponse>(graphqlUrl, {
      method: 'POST',
      body: {
        query: `
          query SitemapGetPosts($after: String) {
            posts(
              first: 100,
              after: $after,
              where: { categoryNotIn: "22" }
            ) {
              pageInfo { hasNextPage endCursor }
              nodes { slug modified }
            }
          }
        `,
        variables: { after },
      },
    });

    const { posts } = result.data;
    hasNextPage = posts.pageInfo.hasNextPage; // eslint-disable-line prefer-destructuring
    after = posts.pageInfo.endCursor;

    for (const post of posts.nodes) {
      urls.push({ loc: `/beitraege/${post.slug}`, lastmod: post.modified });
    }
  }

  // Fetch all published WP pages (uri gives full hierarchical path)
  hasNextPage = true;
  after = null;

  while (hasNextPage) {
    const result: PagesResponse = await $fetch<PagesResponse>(graphqlUrl, {
      method: 'POST',
      body: {
        query: `
          query SitemapGetPages($after: String) {
            pages(
              first: 100,
              after: $after,
              where: { status: PUBLISH }
            ) {
              pageInfo { hasNextPage endCursor }
              nodes { uri modified }
            }
          }
        `,
        variables: { after },
      },
    });

    const { pages } = result.data;
    hasNextPage = pages.pageInfo.hasNextPage; // eslint-disable-line prefer-destructuring
    after = pages.pageInfo.endCursor;

    for (const page of pages.nodes) {
      // Strip trailing slash from WP uri for Nuxt route matching
      const loc = page.uri.replace(/\/$/, '') || '/';

      // Exclude dev pages from public sitemap
      if (loc.startsWith('/development') || loc === '/sample-page') {
        continue;
      }

      urls.push({ loc, lastmod: page.modified });
    }
  }

  // Fetch all categories (excluding draft category 22)
  hasNextPage = true;
  after = null;

  while (hasNextPage) {
    const result: CategoriesResponse = await $fetch<CategoriesResponse>(graphqlUrl, {
      method: 'POST',
      body: {
        query: `
          query SitemapGetCategories($after: String) {
            categories(
              first: 100,
              after: $after,
              where: { exclude: ["22"] }
            ) {
              pageInfo { hasNextPage endCursor }
              nodes {
                slug
                posts(first: 1, where: { orderby: { field: DATE, order: DESC } }) {
                  nodes { modified }
                }
              }
            }
          }
        `,
        variables: { after },
      },
    });

    const { categories } = result.data;
    hasNextPage = categories.pageInfo.hasNextPage; // eslint-disable-line prefer-destructuring
    after = categories.pageInfo.endCursor;

    for (const category of categories.nodes) {
      const lastmod = category.posts?.nodes?.[0]?.modified ?? undefined;
      urls.push({ loc: `/themen/${category.slug}`, ...(lastmod ? { lastmod } : {}) });
    }
  }

  return urls;
});

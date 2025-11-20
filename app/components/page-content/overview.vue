<template>
  <div ref="pageContent" class="page-content">
    <h1>{{ heading }}</h1>

    <h2 v-if="subheading.length > 0" class="subheading">
      {{ subheading }}
    </h2>

    <div class="sort-articles">
      <go-news-filtering
        id="article-filter"
        :filter-options="filterOptions"
        @filter-change="onChangeFilter"
      />
    </div>

    <go-news-articles
      v-if="!isLoading"
      :articles="newsArticles"
      :error="error"
      :show-article-count="showArticleCount"
      :is-home-page="isHomePage"
      :is-all-articles-page="isAllArticlesPage"
    />

    <div v-if="hasNextPage" class="load-more-articles mt-5">
      <div v-if="isLoadingMore && !isLoading" class="loading">
        <go-loader-dots variant="spinning" theme="dark" size="md" />
      </div>

      <go-button
        v-if="!isLoadingMore && hasNextPage"
        variant="primary"
        @click="onClickLoadMoreArticles"
      >
        Mehr Beiträge laden
        <go-icon name="arrow-right" pack="bi" size="20" />
      </go-button>
    </div>

    <div v-if="isLoading" class="loading">
      <go-loader-dots variant="spinning" theme="dark" size="md" />
    </div>

    <client-only>
      <teleport to="body">
        <div class="notification-container position-fixed p-3 bottom-0 start-0">
          <go-toast
            v-model="successfullLoadMore"
            variant="success"
            title="Weitere Beiträge geladen"
            :interval="500"
          >
            {{ loadMoreNotification }}
          </go-toast>
        </div>
      </teleport>
    </client-only>
  </div>
</template>

<script setup lang="ts">
import type {
  GetWpPostsByCategoryQuery,
  GetWpPostsByTagQuery,
} from '#gql';
import type {
  DropdownItem,
  PageContentOverviewProperties,
} from '@/interfaces/components/misc.interface';
import type { FormattedArticle } from '@/interfaces/app/articles.interface';
import type { GraphQLArticlesQueryFormatted } from '@/interfaces/api/graphql.interface'; // eslint-disable-line max-len
import type { ShallowRef } from 'vue';

import { filterOptionsGeneral } from '@/consts/filter-options.consts';

import { Utilities } from '@helper/utilities.helper';

const properties = withDefaults(defineProps<PageContentOverviewProperties>(), {
  heading: undefined,
  subheading: undefined,
  category: undefined,
  tag: undefined,
  articlesPerRequest: 30,
  showArticleCount: false,
  isAllArticlesPage: false,
  isHomePage: false,
});

checkComponentPropertyValidity(properties.heading, 'heading', 'page-content-overview', true); // eslint-disable-line max-len

const runtimeConfig = useRuntimeConfig();
const pageContent = ref();

const { maxArticlesCount } = runtimeConfig.public;
const isServerFetch = !import.meta.client;
const isLoading = ref(true);
const isLoadingMore = ref(false);
const successfullLoadMore = ref(false);
const loadMoreNotification = ref('');
const error = ref(false);
const newsArticles: ShallowRef<FormattedArticle[]> = shallowRef([]);
const filterOptions: DropdownItem[] = filterOptionsGeneral;
const activeFilter: Ref<DropdownItem|undefined> = ref(filterOptions[0]);
const currentPage = ref(1);
const maxArticles = ref(Number(properties.articlesPerRequest));
const hasNextPage = ref(false);
const currentLastArticleId: Ref<string|null> = ref(null);

onMounted(async () => {
  const articlesData: GetWpPostsByCategoryQuery|GetWpPostsByTagQuery|null = await getArticlesData();

  if (articlesData) {
    handleResponseData(articlesData);

    if (activeFilter.value) {
      filterArticles(activeFilter.value);
    }
  }
});

watch(() => activeFilter.value, async () => {
  if (!activeFilter.value) {
    return;
  }

  filterArticles(activeFilter.value);
});

function handleResponseData(
  response: GetWpPostsByCategoryQuery|GetWpPostsByTagQuery,
  isLoadMore = false,
): void {
  const data: GraphQLArticlesQueryFormatted = transformGraphQLResponse(response); // eslint-disable-line max-len
  const { posts, pageInfo } = data;

  if (!posts || posts.length === 0) {
    isLoading.value = false;
    error.value = true;
    return;
  }

  hasNextPage.value = pageInfo?.hasNextPage || false;
  currentLastArticleId.value = pageInfo?.endCursor || null;

  const news: FormattedArticle[] = [];
  const foundArticles: FormattedArticle[] = handleArticlesGqlData(
    posts,
    isServerFetch,
  );
  Utilities.iterate(foundArticles, (article) => news.push(article));

  if (!isLoadMore) {
    newsArticles.value = [...news];

    if (activeFilter.value) {
      filterArticleByDate(activeFilter.value.value);
    }

    isLoading.value = false;
  } else {
    newsArticles.value = [...newsArticles.value, ...news];

    if (activeFilter.value) {
      filterArticleByDate(activeFilter.value.value);
    }

    // eslint-disable-next-line max-len
    loadMoreNotification.value = `Es wurden erfolgreich weitere ${news.length} Beiträge geladen.`;

    if (properties.isAllArticlesPage) {
      if (newsArticles.value.length !== maxArticlesCount) {
        // eslint-disable-next-line max-len
        loadMoreNotification.value += ` Bisher wurden ${newsArticles.value.length} von ${maxArticlesCount} Beiträgen geladen.`;
      } else {
        // eslint-disable-next-line max-len
        loadMoreNotification.value += ` Es wurden alle ${maxArticlesCount} Beiträge erfolgreich geladen!`;
      }
    } else {
      if (posts.length < maxArticles.value) {
        // eslint-disable-next-line max-len
        loadMoreNotification.value += ' Es wurden alle Beiträge erfolgreich geladen!';
      }
    }

    isLoadingMore.value = false;
    successfullLoadMore.value = true;
  }
}

function onChangeFilter(index: number): void {
  activeFilter.value = filterOptions[index];
}

function filterArticleByDate(sortType: string): void {
  const articlesToSort: FormattedArticle[] = newsArticles.value;

  articlesToSort.sort((article1, article2) => {
    const postedDate1 = new Date(article1.createDateUnformatted);
    const postedDate2 = new Date(article2.createDateUnformatted);

    if (sortType === 'newest') {
      return postedDate2.getTime() - postedDate1.getTime();
    }

    if (sortType === 'oldest') {
      return postedDate1.getTime() - postedDate2.getTime();
    }

    return 0;
  });

  newsArticles.value = [...articlesToSort];
}

async function filterArticles(filter: DropdownItem): Promise<void> {
  switch (filter.key) {
    case 'newest':
      filterArticleByDate('newest');
      break;
    case 'oldest':
      filterArticleByDate('oldest');
      break;
    case 'title-a2z':
      filterArticlesByTitle('a2z');
      break;
    case 'title-z2a':
      filterArticlesByTitle('z2a');
      break;
    case 'readTimeDescending':
      filterArticlesByReadTime('desc');
      break;
    case 'readTimeAscending':
      filterArticlesByReadTime('asc');
      break;
    default:
      break;
  }
}

function filterArticlesByTitle(sortType: string): void {
  const articlesToSort: FormattedArticle[] = newsArticles.value;

  articlesToSort.sort((article1, article2) => {
    const nameA = article1.title.toUpperCase();
    const nameB = article2.title.toUpperCase();

    if (sortType === 'a2z') {
      if (nameA < nameB) {
        return -1;
      }

      if (nameA > nameB) {
        return 1;
      }
    } else if (sortType === 'z2a') {
      if (nameA < nameB) {
        return 1;
      }

      if (nameA > nameB) {
        return -1;
      }
    }

    return 0;
  });

  newsArticles.value = [...articlesToSort];
}

function filterArticlesByReadTime(sortType: string): void {
  const articlesToSort: FormattedArticle[] = newsArticles.value;

  articlesToSort.sort((article1, article2) => {
    if (sortType === 'desc') {
      return article2.readTime - article1.readTime;
    }

    if (sortType === 'asc') {
      return article1.readTime - article2.readTime;
    }

    return 0;
  });

  newsArticles.value = [...articlesToSort];
}

async function onClickLoadMoreArticles(): Promise<void> {
  isLoadingMore.value = true;
  ++currentPage.value;

  const articlesData: GetWpPostsByCategoryQuery|GetWpPostsByTagQuery|null = await getArticlesData(true);

  if (articlesData) {
    handleResponseData(articlesData, true);

    if (activeFilter.value) {
      filterArticles(activeFilter.value);
    }
  }

}

async function getArticlesData(setAfter: boolean = false): Promise<GetWpPostsByCategoryQuery|GetWpPostsByTagQuery|null> {
  let articlesData: GetWpPostsByCategoryQuery|GetWpPostsByTagQuery|null = null;

  if (properties.category) {
    articlesData = await GqlGetWpPostsByCategory({
      categoryId: Number(properties.category),
      amount: Number(maxArticles.value),
      after: setAfter && currentLastArticleId.value ? currentLastArticleId.value : undefined,
    });
  } else if (properties.tag) {
    articlesData = await GqlGetWpPostsByTag({
      tagId: properties.tag.toString(),
      amount: Number(maxArticles.value),
      after: setAfter && currentLastArticleId.value ? currentLastArticleId.value : undefined,
    });
  } else if (properties.isAllArticlesPage) {
    articlesData = await GqlGetWpPosts({
      amount: Number(maxArticles.value),
      after: setAfter && currentLastArticleId.value ? currentLastArticleId.value : undefined,
    });
  }

  return articlesData;
}
</script>

<style lang="scss" scoped>
.sort-articles {
  margin: 30px 0;
}

@include desktop-up {
  .sort-articles {
    margin: 50px 0 30px;
  }
}
</style>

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

    <div v-if="responseLength === maxArticles" class="load-more-articles mt-5">
      <div v-if="isLoadingMore && !isLoading" class="loading">
        <go-loader-dots variant="spinning" theme="dark" size="md" />
      </div>

      <go-button
        v-if="!isLoadingMore && responseLength === maxArticles"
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
  DropdownItem,
  PageContentOverviewProperties,
} from '@/interfaces/components/misc.interface';
import type { FormattedArticle } from '@/interfaces/app/articles.interface';
import type { WpArticle } from '@/interfaces/api/api.interface';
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
  additionalRequestOptions: undefined,
});

checkComponentPropertyValidity(properties.heading, 'heading', 'page-content-overview', true); // eslint-disable-line max-len

const runtimeConfig = useRuntimeConfig();
const pageContent = ref();

const { apiBase, maxArticlesCount } = runtimeConfig.public;
const isServerFetch = !import.meta.client;
const fetchUrl = ref('');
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
const responseLength = ref(0);

onMounted(async () => {
  let defaultFetchUrl = `${apiBase}/wp/v2/posts?per_page=${maxArticles.value}`;
  defaultFetchUrl += `&categories_exclude=22`;

  if (properties.category) {
    fetchUrl.value =
      (
        typeof properties.category === 'string'
        && properties.category.length > 0
      ) ||
      (typeof properties.category === 'number' && properties.category > 0)
        ? `${defaultFetchUrl}&categories=${properties.category}`
        : defaultFetchUrl;
  } else if (properties.tag) {
    fetchUrl.value =
      (
        typeof properties.tag === 'string'
        && properties.tag.length > 0
      ) ||
      (typeof properties.tag === 'number' && properties.tag > 0)
        ? `${defaultFetchUrl}&tags=${properties.tag}`
        : defaultFetchUrl;
  } else if (properties.isAllArticlesPage) {
    fetchUrl.value = defaultFetchUrl;
  }

  if (
    properties.additionalRequestOptions &&
    properties.additionalRequestOptions.length > 0
  ) {
    if (Array.isArray(properties.additionalRequestOptions)) {
      properties.additionalRequestOptions.forEach((option) => {
        fetchUrl.value += `&${option}`;
      });
    } else {
      fetchUrl.value += `&${properties.additionalRequestOptions}`;
    }
  }

  const articlesData: WpArticle[] = await $fetch(fetchUrl.value);
  responseLength.value = articlesData.length;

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
  posts: WpArticle[],
  isLoadMore = false,
): void {
  if (!posts || posts.length === 0) {
    isLoading.value = false;
    error.value = true;
    return;
  }

  const news: FormattedArticle[] = [];
  const foundArticles: FormattedArticle[] = handleArticlesData(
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

  const fetchMoreUrl = `${fetchUrl.value}&page=${currentPage.value}`;
  const articlesData: WpArticle[] = await $fetch(fetchMoreUrl);
  responseLength.value = articlesData.length;

  handleResponseData(articlesData, true);

  if (activeFilter.value) {
    filterArticles(activeFilter.value);
  }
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

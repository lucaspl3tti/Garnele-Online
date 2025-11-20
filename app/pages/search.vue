<template>
  <main ref="mainElement" class="garnele-online garnele-online--search">
    <go-breadcrumb :items="breadcrumbItems" />

    <div class="page-content">
      <h1>Suche</h1>
      <h2 class="subheading">
        Suchergebnisse für: {{ searchTerm }}
      </h2>

      <div v-show="!isLoading && !error" class="search-results">
        <go-news-articles
          v-if="!isLoading"
          :articles="results"
          :error="error"
          additional-class="search-results__articles"
          error-homepage-wording="Beiträge"
          show-article-count
          is-search-page
        />
      </div>
    </div>

    <div v-show="!isLoading && error" class="error">
      Es konnte kein Ergebniss für diese Suche gefunden werden.
    </div>

    <div v-show="isLoading" class="loading">
      <go-loader-dots variant="spinning" theme="dark" size="md" />
    </div>
  </main>
</template>

<script setup lang="ts">
import type { WpArticle } from '@/interfaces/api/api.interface';
import type { FormattedArticle } from '@/interfaces/app/articles.interface';
import type { LocationQueryValue } from 'vue-router';

import { ArrayAccess } from '@helper/array-access.helper';

const { apiBase } = useRuntimeConfig().public;
const route = useRoute();
const mainElement = ref();
const searchTerm: Ref<string|LocationQueryValue[]> = ref('');
const searchTermFormatted = ref('');
const results: Ref<FormattedArticle[]> = ref([]);
const error = ref(false);
const isLoading = ref(true);

const emit = defineEmits(['page-loaded']);

const breadcrumbItems = ref([
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'page', text: 'Suche' },
]);

onMounted(async () => {
  const searchParam = Array.isArray(route.query.value)
    ? ArrayAccess.toCommaSeparatedString(route.query.value as string[])
    : route.query.value;

  if (!searchParam) {
    error.value = true;
    isLoading.value = false;
    return;
  }

  searchTerm.value = searchParam;
  searchTermFormatted.value = decodeURIComponent(searchTerm.value)
    .split('+')
    .join(' ');

  let searchRoute = `${apiBase}/wp/v2/posts?search=${searchTerm.value}`;
  searchRoute += `&per_page=100&categories_exclude=22`;
  const resultsData: WpArticle[] = await $fetch(searchRoute);

  await handleResultsResponse(resultsData);
  isLoading.value = false;
  emit('page-loaded');
});

useHead({
  title: 'Suche',
  meta: [
    {
      name: 'description',
      content: 'Die Suchergebniss-Seite von Garnele-Online.de',
    },
    {
      name: 'robots',
      content: 'noindex, nofollow',
    },
  ],
});

function handleResultsResponse(posts: WpArticle[]) {
  if (!posts || posts.length === 0) {
    error.value = true;
    return;
  }

  error.value = false;

  const foundArticles: FormattedArticle[] = [];
  const articles = handleArticlesData(posts);
  articles.forEach((article) => foundArticles.push(article));

  results.value = [...foundArticles];
}
</script>

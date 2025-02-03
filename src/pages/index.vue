<template>
  <main ref="homepage" class="garnele-online garnele-online--home">
    <div v-show="!isLoading" class="page-content">
      <h1>{{ title }}</h1>

      <div class="page-content">
        <div v-if="!errorHomepage" v-html="html" />

        <div v-else class="error">
          Der Inhalt der Startseite konnte leider nicht erfolgreich geladen
          werden.
        </div>
      </div>

      <div class="newest-articles pt-5">
        <h2 class="text-center">
          Aktuellste Artikel
        </h2>

        <p class="subheading text-center">
          Eine Übersicht der sechs aktuellsten Beiträge des Magazins.
        </p>

        <go-news-articles
          v-if="!isLoading"
          :articles="newestArticles"
          :error="errorArticles"
          additional-class="newest-articles__news"
          error-homepage-wording="Beiträge"
          :show-article-count="false"
          :is-home-page="true"
        />

        <div class="see-all-articles pt-5">
          <go-button
            to="/alle-beitraege"
            variant="primary"
            style="width: 200px"
          >
            Alle Artikel
            <go-icon name="arrow-right" pack="bi" size="20" />
          </go-button>
        </div>
      </div>
    </div>

    <div v-show="isLoading" class="loading">
      <go-loader-dots variant="spinning" theme="dark" size="md" />
    </div>
  </main>
</template>

<script setup lang="ts">
import type { WpArticle, WpPage } from '@/interfaces/api/api.interface';
import type { FormattedArticle } from '@/interfaces/app/articles.interface';

const { apiBase } = useRuntimeConfig().public;
const homepage = ref();
const title = ref('');
const html = ref('');
const newestArticles: Ref<FormattedArticle[]> = ref([]);
const errorHomepage = ref(false);
const errorArticles = ref(false);
const isLoading = ref(true);

const emit = defineEmits(['page-loaded']);


const isServerFetch = !import.meta.client;
const homepageData: WpPage = await $fetch(`${apiBase}/wuxt/v1/slug/home`);
const articlesData: WpArticle[] = await $fetch(`${apiBase}/wp/v2/posts?per_page=50`); // eslint-disable-line max-len
await handleHomepageResponse(homepageData);
await handleArticlesResponse(articlesData);

onMounted(() => {
  // replace button elements and style links correctly
  replaceWpBtns(homepage.value);
  addLinkStyling(homepage.value);

  isLoading.value = false;
  emit('page-loaded');
});

useHead({
  title: 'Garnele-Online - Startseite',
  meta: [
    {
      property: 'og:title',
      content: 'Startseite - Garnele-Online.de',
    },
  ],
});

function handleHomepageResponse(data: WpPage) {
  if (!data) {
    errorHomepage.value = true;
    return;
  }

  errorHomepage.value = false;

  title.value = isServerFetch
    ? removeHtmlTags(data.title.rendered)
    : decodeEntities(data.title.rendered);
  html.value = data.content.rendered;
}

function handleArticlesResponse(posts: WpArticle[]) {
  if (!posts || posts.length === 0) {
    errorArticles.value = true;
    return;
  }

  errorArticles.value = false;

  const shownArticles: FormattedArticle[] = [];
  const articles = handleArticlesData(posts, isServerFetch);
  const latestArticles: FormattedArticle[] = articles.slice(0, 6);
  latestArticles.forEach((article) => shownArticles.push(article));

  newestArticles.value = [...shownArticles];
}
</script>

<style lang="scss">
@include desktop-up {
  .garnele-online--home {
    .page-content {
      padding-top: spacing(6);
    }
  }
}
</style>

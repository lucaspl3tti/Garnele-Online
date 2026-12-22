<template>
  <main ref="homepage" class="garnele-online garnele-online--home">
    <div v-show="!isLoading" class="page-content">
      <h1>{{ title }}</h1>

      <div class="page-content">
        <w-p-content v-if="homepageWp" :node="homepageWp" />

        <div v-else class="error">
          Der Inhalt der Startseite konnte leider nicht erfolgreich geladen
          werden.
        </div>
      </div>

      <div class="newest-articles section pt-5">
        <div class="section-head">
          <div class="section-head__left">
            <h2 class="section-head__title">
              Aktuellste <span class="section-head__title__highlighted">Artikel</span>.
            </h2>

            <p class="newest-article__copy subheading mb-0">
              Eine Übersicht der sechs aktuellsten Beiträge des Magazins.
            </p>
          </div>

          <div class="section-head__right">
            <div class="see-all-articles">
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

        <go-news-articles
          v-if="!isLoading"
          :articles="newestArticles"
          :error="errorArticles"
          additional-class="newest-articles__news"
          error-homepage-wording="Beiträge"
          :show-article-count="false"
          :is-home-page="true"
        />
      </div>
    </div>

    <div v-show="isLoading" class="loading">
      <go-loader-dots variant="spinning" theme="dark" size="md" />
    </div>
  </main>
</template>

<script setup lang="ts">
import type { WithImagePath } from '#wpnuxt';
import type { PostFragment, PageFragment } from '#build/graphql-operations';
import type { GraphQLArticle } from '@/interfaces/api/graphql.interface';
import type { FormattedArticle } from '@/interfaces/app/articles.interface';

const title = ref('');
const newestArticles: Ref<FormattedArticle[]> = ref([]);
const errorHomepage = ref(false);
const errorArticles = ref(false);
const isLoading = ref(false);

const emit = defineEmits(['page-loaded']);

const isServerFetch = !import.meta.client;
const { data: homepageWp } = await usePageByUri({ uri: 'home' });
const { data: posts } = await usePosts({ limit: 6 });
await handleHomepageResponse(homepageWp.value);
await handleArticlesResponse(posts.value);

onMounted(() => {
  // initWpContent(homepage.value);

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

function handleHomepageResponse(data: WithImagePath<PageFragment> | undefined) {
  if (!data) {
    errorHomepage.value = true;
    return;
  }

  errorHomepage.value = false;

  if (data.title) {
    title.value = isServerFetch
      ? removeHtmlTags(data.title)
      : decodeEntities(data.title);
  }
}

function handleArticlesResponse(response: WithImagePath<PostFragment>[] | undefined) {
  const posts: GraphQLArticle[] = transformGraphQLResponse(response);

  if (!posts || posts.length === 0) {
    errorArticles.value = true;
    return;
  }

  errorArticles.value = false;

  const shownArticles: FormattedArticle[] = [];
  const articles = handleArticlesGqlData(posts, isServerFetch);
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

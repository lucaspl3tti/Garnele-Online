<template>
  <main ref="homepage" class="garnele-online garnele-online--home">
    <div v-if="!isLoading" class="page-content">
      <h1>{{ title }}</h1>

      <div class="page-content">
        <div v-if="!errorHomepage" v-html="html" />

        <div v-else class="error">
          Der Inhalt der Startseite konnte leider nicht erfolgreich geladen
          werden.
        </div>
      </div>

      <div class="newest-articles pt-5">
        <h2 class="text-center">Aktuellste Artikel</h2>

        <p class="subheading text-center">
          Eine Übersicht der sechs aktuellsten Beiträge des Magazins.
        </p>

        <news-articles
          v-if="!isLoading"
          :articles="newestArticles"
          :error="errorArticles"
          additional-class="newest-articles__news"
          error-homepage-wording="Beiträge"
          :show-article-count="false"
          :is-home-page="true"
        />

        <div class="see-all-articles pt-5">
          <b-button
            href="/alle-beitraege"
            variant="primary"
            style="width: 200px"
          >
            Alle Artikel
            <go-icon name="arrow-right" pack="bi" size="20" />
          </b-button>
        </div>
      </div>
    </div>

    <div v-else class="loading">
      <b-spinner label="Spinning"></b-spinner>
    </div>
  </main>
</template>

<script setup>
const route = useRoute()
const runtimeConfig = useRuntimeConfig()
const self = getCurrentInstance()
const homepage = ref('')

const { apiBase, graphqlUrl } = runtimeConfig.public
const lastModified = ref('')
const title = ref('')
const html = ref('')
const newestArticles = ref([])
const errorHomepage = ref(false)
const errorArticles = ref(false)
const isLoading = ref(false)

const homepageData = await $fetch(graphqlUrl, {
  method: 'get',
  query: {
    query: `
      query HomePage {
        pageBy(uri: "home") {
          id
          title
          uri
          content
          modified
        }
      }
    `,
  },
  transform(data) {
    return data.data.pageBy
  },
})

const articlesData = await $fetch(`${apiBase}/wp/v2/posts?per_page=50`)
await handleHomepageResponse(homepageData, true)
await handleArticlesResponse(articlesData, true)

onMounted(async () => {
  await handleHomepageResponse(homepageData)

  // Access the element after the component is mounted
  // replace button elements and style links correctly
  replaceWpBtns(homepage.value)
  addLinkStyling(homepage.value)

  await handleArticlesResponse(articlesData)
})

useHead({
  title: 'Garnele-Online - Startseite',
  meta: [
    {
      property: 'og:title',
      content: 'Startseite - Garnele-Online.de',
    },
  ],
})

function handleHomepageResponse(response, isServerResponse = false) {
  const data = response.data.pageBy

  if (!data) {
    errorHomepage.value = true
    return
  }

  errorHomepage.value = false

  title.value = isServerResponse
    ? removeHtmlTags(data.title)
    : decodeEntities(data.title)
  html.value = data.content
}

function handleArticlesResponse(posts, isServerResponse = false) {
  if (!posts || posts.length === 0) {
    errorArticles.value = true
    return
  }

  errorArticles.value = false

  const shownArticles = []
  const articles = handleArticlesData(posts, isServerResponse)
  const latestArticles = articles.slice(0, 6)
  latestArticles.forEach((article) => shownArticles.push(article))
  newestArticles.value = [...shownArticles]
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

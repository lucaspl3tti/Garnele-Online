<template>
  <main ref="mainElement" class="garnele-online garnele-online--search">
    <go-breadcrumb :items="breadcrumbItems" />

    <div class="page-content">
      <h1>Suche</h1>
      <h2 class="subheading">
        Suchergebnisse für: {{ searchTermFormatted }}
      </h2>

      <div v-if="!isLoading && !error" class="search-results">
        <news-articles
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

    <div v-if="!isLoading && error" class="error">
      Es konnte kein Ergebniss für diese Suche gefunden werden.
    </div>

    <div v-if="isLoading" class="loading">
      <b-spinner label="Spinning"></b-spinner>
    </div>
  </main>
</template>

<script setup>
const route = useRoute()
const runtimeConfig = useRuntimeConfig()
const mainElement = ref('')

const { apiBase } = runtimeConfig.public
const searchTerm = ref('')
const searchTermFormatted = ref('')
const results = ref([])
const error = ref(false)
const isLoading = ref(true)

const emit = defineEmits(['page-loaded'])

const breadcrumbItems = ref([
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'page', text: 'Suche' },
])

onMounted(async () => {
  let urlParams = route.href.split('?')

  if (urlParams.length === 1) {
    error.value = true
    isLoading.value = false

    return
  }

  urlParams = urlParams[1].split('&')

  const searchParam = urlParams[0]

  if (!searchParam.includes('value=')) {
    error.value = true
    isLoading.value = false

    return
  }

  searchTerm.value = searchParam.slice(6)
  searchTermFormatted.value = decodeURIComponent(searchTerm.value)
    .split('+')
    .join(' ')

  let searchRoute = `${apiBase}/wp/v2/posts?search=${searchTerm.value}`
  searchRoute += `&per_page=100&categories_exclude=22`
  const resultsData = await $fetch(searchRoute)

  await handleResultsResponse(resultsData)
  isLoading.value = false
  emit('page-loaded')
})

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
})

function handleResultsResponse(posts) {
  if (!posts || posts.length === 0) {
    error.value = true
    return
  }

  error.value = false

  const foundArticles = []
  const articles = handleArticlesData(posts)
  articles.forEach((article) => foundArticles.push(article))
  results.value = [...foundArticles]
}
</script>

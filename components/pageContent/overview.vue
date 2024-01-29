<template>
  <div ref="pageContent" class="page-content">
    <h1>{{ heading }}</h1>

    <!-- <news-search
        :articlesToSearchThrough="allArticles"
        @searched="onSearch"
    /> -->

    <h2 v-if="subheading.length > 0" class="subheading">
      {{ subheading }}
    </h2>

    <div class="sort-articles">
      <filtering
        id="article-filter"
        :filter-options="filterOptions"
        @filter-change="onChangeFilter"
      />
    </div>

    <NewsArticles
      v-if="!isLoading"
      :articles="newsArticles"
      :error="error"
      :show-article-count="false"
      :is-home-page="isHomePage"
    />

    <div
      v-if="isAllArticlesPage && responseLength === maxArticles"
      class="load-more-articles mt-5"
    >
      <div v-if="isLoadingMore && !isLoading" class="loading">
        <b-spinner label="Spinning"></b-spinner>
      </div>

      <b-button
        v-if="!isLoadingMore && responseLength === maxArticles"
        variant="primary"
        @click="onClickLoadMoreArticles"
      >
        Mehr Beiträge laden
        <go-icon name="arrow-right" pack="bi" size="20" />
      </b-button>
    </div>

    <div v-if="isLoading" class="loading">
      <b-spinner label="Spinning"></b-spinner>
    </div>
  </div>
</template>

<script setup>
const properties = defineProps({
  heading: {
    type: String,
    default: '',
    required: true,
  },

  subheading: {
    type: String,
    default: '',
  },

  category: {
    type: String || Number,
    default: null,
  },

  tag: {
    type: String || Number,
    default: null,
  },

  additionalRequestOptions: {
    type: String,
    default: '',
  },

  isAllArticlesPage: {
    type: Boolean,
    default: false,
  },

  isHomePage: {
    type: Boolean,
    default: false,
  },
})

const runtimeConfig = useRuntimeConfig()
// const self = getCurrentInstance();
const pageContent = ref('')

const { apiBase } = runtimeConfig.public
const fetchUrl = ref('')
const isLoading = ref(true)
const isLoadingMore = ref(false)
const error = ref(false)
const newsArticles = shallowRef([])
// const allArticles = ref([])
const filterOptions = [
  {
    key: 'newest',
    value: 'Neueste',
  },
  {
    key: 'title',
    value: 'Titel',
  },
]
const activeFilter = ref({})
const currentPage = ref(1)
const maxArticles = ref(30)
const responseLength = ref(0)

onMounted(async () => {
  const defaultFetchUrl = `${apiBase}/wp/v2/posts?per_page=${maxArticles.value}`

  if (properties.category) {
    fetchUrl.value =
      properties.category.length > 0 || properties.category > 0
        ? `${defaultFetchUrl}&categories=${properties.category}`
        : defaultFetchUrl
  } else if (properties.tag) {
    fetchUrl.value =
      properties.tag.length > 0 || properties.tag > 0
        ? `${defaultFetchUrl}&tags=${properties.tag}`
        : defaultFetchUrl
  }

  if (properties.additionalRequestOptions.length > 0) {
    fetchUrl.value = `${fetchUrl.value}&${properties.additionalRequestOptions}`
  }

  if (fetchUrl.value.length === 0) {
    fetchUrl.value = defaultFetchUrl
  }

  const fetchData = await $fetch(fetchUrl.value)
  responseLength.value = fetchData.length

  await handleResponseData(fetchData)
})

watch(activeFilter, async (newValue) => {
  switch (newValue.key) {
    case 'newest':
      filterArticlesByNewest()
      break
    case 'title':
      filterArticlesByTitle()
      break
    default:
      break
  }
})

function handleResponseData(data, isLoadMore = false) {
  if (!data) {
    error.value = true
    return
  }

  const news = []
  const foundArticles = handleArticlesData(data)
  foundArticles.forEach((article) => news.push(article))

  if (!isLoadMore) {
    newsArticles.value = [...news]
    isLoading.value = false
  } else {
    newsArticles.value = [...newsArticles.value, ...news]
    isLoadingMore.value = false
  }
}

// function onSearch(results) {
//   newsArticles.value = [...results]
// }

function onChangeFilter(index) {
  activeFilter.value = filterOptions[index]
}

function filterArticlesByNewest() {
  const articlesToSort = newsArticles.value

  articlesToSort.sort((article1, article2) => {
    const createDate1 = new Date(article1.meta.date)
    const createDate2 = new Date(article2.meta.date)

    return createDate2 - createDate1
  })

  newsArticles.value = [...articlesToSort]
}

function filterArticlesByTitle() {
  const articlesToSort = newsArticles.value

  articlesToSort.sort((article1, article2) => {
    const nameA = article1.title.toUpperCase()
    const nameB = article2.title.toUpperCase()

    if (nameA < nameB) return -1
    if (nameA > nameB) return 1

    return 0
  })

  newsArticles.value = [...articlesToSort]
}

async function onClickLoadMoreArticles() {
  if (!properties.isAllArticlesPage) return

  isLoadingMore.value = true
  ++currentPage.value

  const fetchMoreUrl = `${fetchUrl.value}&page=${currentPage.value}`
  const fetchData = await $fetch(fetchMoreUrl)
  responseLength.value = fetchData.length

  await handleResponseData(fetchData, isLoadingMore.value)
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

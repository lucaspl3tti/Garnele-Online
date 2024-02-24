<template>
  <div ref="pageContent" class="page-content">
    <h1>{{ heading }}</h1>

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
      :show-article-count="showArticleCount"
      :is-home-page="isHomePage"
      :is-all-articles-page="isAllArticlesPage"
    />

    <div v-if="responseLength === maxArticles" class="load-more-articles mt-5">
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

    <client-only>
      <teleport to="body">
        <div class="notification-container position-fixed p-3 bottom-0 start-0">
          <b-toast
            v-model="successfullLoadMore"
            variant="success"
            title="Weitere Beiträge geladen"
            :interval="500"
          >
            {{ loadMoreNotification }}
          </b-toast>
        </div>
      </teleport>
    </client-only>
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

  articlesPerRequest: {
    type: [Number, String],
    default: 30,
  },

  additionalRequestOptions: {
    type: [String, Array],
    default: '',
  },

  showArticleCount: {
    type: Boolean,
    default: false,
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

const { apiBase, maxArticlesCount } = runtimeConfig.public
const fetchUrl = ref('')
const isLoading = ref(true)
const isLoadingMore = ref(false)
const successfullLoadMore = ref(false)
const loadMoreNotification = ref('')
const error = ref(false)
const newsArticles = shallowRef([])
const filterOptions = [
  {
    key: 'newest',
    value: 'Neueste',
  },
  {
    key: 'oldest',
    value: 'Älteste',
  },
  {
    key: 'title-a2z',
    value: 'Titel A-Z',
  },
  {
    key: 'title-z2a',
    value: 'Titel Z-A',
  },
  {
    key: 'readTimeDescending',
    value: 'Lesezeit absteigend',
  },
  {
    key: 'readTimeAscending',
    value: 'Lesezeit aufsteigend',
  },
]
const activeFilter = ref({})
const currentPage = ref(1)
const maxArticles = ref(Number(properties.articlesPerRequest))
const responseLength = ref(0)

onMounted(async () => {
  let defaultFetchUrl = `${apiBase}/wp/v2/posts?per_page=${maxArticles.value}`
  defaultFetchUrl += `&categories_exclude=22`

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
  } else {
    fetchUrl.value = defaultFetchUrl
  }

  if (properties.additionalRequestOptions.length > 0) {
    if (Array.isArray(properties.additionalRequestOptions)) {
      properties.additionalRequestOptions.forEach((option) => {
        fetchUrl.value += `&${option}`
      })
    } else {
      fetchUrl.value += `&${properties.additionalRequestOptions}`
    }
  }

  const fetchData = await $fetch(fetchUrl.value)
  responseLength.value = fetchData.length

  await handleResponseData(fetchData)
})

watch(activeFilter, async (newValue) => {
  filterArticles(newValue)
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

    loadMoreNotification.value =
      `Es wurden erfolgreich weitere ${news.length} Beiträge geladen.`

    if (properties.isAllArticlesPage) {
      if (newsArticles.value.length !== maxArticlesCount) {
        loadMoreNotification.value +=
          ` Bisher wurden ${newsArticles.value.length}` +
          ` von ${maxArticlesCount} Beiträgen gefunden.`
      } else {
        loadMoreNotification.value +=
          ` Es wurden alle ${maxArticlesCount} Beiträge erfolgreich geladen!`
      }
    } else {
      if (data.length < maxArticles.value) {
        loadMoreNotification.value +=
          ' Es wurden alle Beiträge erfolgreich gefunden!'
      }
    }

    isLoadingMore.value = false
    successfullLoadMore.value = true
  }
}

function onChangeFilter(index) {
  activeFilter.value = filterOptions[index]
}

function filterArticleByDate(sortType) {
  const articlesToSort = newsArticles.value

  articlesToSort.sort((article1, article2) => {
    const createDate1 = new Date(article1.meta.date)
    const createDate2 = new Date(article2.meta.date)

    if (sortType === 'newest') return createDate2 - createDate1
    if (sortType === 'oldest') return createDate1 - createDate2
  })

  newsArticles.value = [...articlesToSort]
}

async function filterArticles(filter) {
  switch (filter.key) {
    case 'newest':
      filterArticleByDate('newest')
      break
    case 'oldest':
      filterArticleByDate('oldest')
      break
    case 'title-a2z':
      filterArticlesByTitle('a2z')
      break
    case 'title-z2a':
      filterArticlesByTitle('z2a')
      break
    case 'readTimeDescending':
      filterArticlesByReadTime('desc')
      break
    case 'readTimeAscending':
      filterArticlesByReadTime('asc')
      break
    default:
      break
  }
}

function filterArticlesByTitle(sortType) {
  const articlesToSort = newsArticles.value

  articlesToSort.sort((article1, article2) => {
    const nameA = article1.title.toUpperCase()
    const nameB = article2.title.toUpperCase()

    if (sortType === 'a2z') {
      if (nameA < nameB) return -1
      if (nameA > nameB) return 1
    } else if (sortType === 'z2a') {
      if (nameA < nameB) return 1
      if (nameA > nameB) return -1
    }

    return 0
  })

  newsArticles.value = [...articlesToSort]
}

function filterArticlesByReadTime(sortType) {
  const articlesToSort = newsArticles.value

  articlesToSort.sort((article1, article2) => {
    if (sortType === 'desc') return article2.readTime - article1.readTime
    if (sortType === 'asc') return article1.readTime - article2.readTime
  })

  newsArticles.value = [...articlesToSort]
}

async function onClickLoadMoreArticles() {
  isLoadingMore.value = true
  ++currentPage.value

  const fetchMoreUrl = `${fetchUrl.value}&page=${currentPage.value}`
  const fetchData = await $fetch(fetchMoreUrl)
  responseLength.value = fetchData.length

  await handleResponseData(fetchData, isLoadingMore.value)
  filterArticles(activeFilter.value)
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

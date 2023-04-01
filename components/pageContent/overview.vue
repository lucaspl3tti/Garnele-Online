<template>
  <div class="page-content">
    <h1>{{ heading }}</h1>

    <!-- <NewsSearch
        :articlesToSearchThrough="allArticles"
        @searched="onSearch"
    /> -->

    <h2 v-if="subheading.length > 0" class="subheading">
      {{ subheading }}
    </h2>

    <div class="sort-articles">
      <Dropdown
        id="article-filter"
        :dropdownItems="filterOptions"
        @dropdown-change="onChangeFilter"
      />
    </div>

    <NewsArticles v-if="!isLoading" :articles="newsArticles" :error="error" />

    <div
      v-if="isAllArticlesPage && responseLength === maxArticles"
      class="load-more-articles mt-5"
    >
      <div v-if="isLoadingMore && !isLoading" class="loading">
        <BSpinner label="Spinning"></BSpinner>
      </div>

      <BButton
        v-if="!isLoadingMore && responseLength === maxArticles"
        variant="primary"
        @click="onClickLoadMoreArticles"
      >
        Mehr Beiträge laden
        <Icon
          name="bi:arrow-right"
          size="24"
          color="currentColor"
          class="bi-arrow-right"
        />
      </BButton>
    </div>

    <div v-if="isLoading" class="loading">
      <BSpinner label="Spinning"></BSpinner>
    </div>
  </div>
</template>

<script>
export default {
  props: {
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
      default: '',
    },

    additionalRequestOptions: {
      type: String,
      default: '',
    },

    isAllArticlesPage: {
      type: Boolean,
      default: false,
    }
  },

  data() {
    return {
      isLoading: false,
      error: false,
      newsArticles: [],
      // allArticles: [],
      filterOptions: [
        {
          key: 'newest',
          value: 'Neueste',
        },
        {
          key: 'title',
          value: 'Titel',
        },
      ],
      activeFilter: {},
      currentPage: 1,
      maxArticles: 30,
      responseLength: 0,
      isLoadingMore: false,
    }
  },

  watch: {
    activeFilter(newValue) {
      if (newValue.key === 'newest') this.filterArticlesByNewest()
      if (newValue.key === 'title') this.filterArticlesByTitle()
    }
  },

  async created() {
    const self = this
    let fetchUrl = this.category.length > 0 || this.category > 0
      ? `${this.$config.public.apiBase}/wp/v2/posts?categories=${this.category}`
      : `${this.$config.public.apiBase}/wp/v2/posts`

    if (this.additionalRequestOptions.length > 0) {
      if (this.category.length > 0 || this.category > 0) {
        fetchUrl = `${fetchUrl}&${this.additionalRequestOptions}`
      } else {
        fetchUrl = `${fetchUrl}?${this.additionalRequestOptions}`
      }
    }

    this.isLoading = true

    await useFetch(fetchUrl, {
      onRequestError({ request, options, error }) {
        self.isLoading = false
        self.error = true
      },
      onResponse({ request, response, options }) {
        self.handleResponse(response)
      },
      onResponseError({ request, response, options }) {
        self.isLoading = false
        self.error = true
      },
    })

    this.activeFilter = this.filterOptions[0]
  },

  methods: {
    handleResponse(response, isLoadMore = false) {
      if (!response.ok || response.status == 404) {
        if (!isLoadMore) this.isLoading = false
        if (isLoadMore) this.isLoadingMore = false
        this.error = true
        return
      }

      this.error = false
      const data = response._data
      this.responseLength = data.length

      const foundArticles = handleArticlesData(data)
      foundArticles.forEach(article => this.newsArticles.push(article))

      // this.allArticles = [...this.newsArticles]
      if (!isLoadMore) this.isLoading = false
      if (isLoadMore) this.isLoadingMore = false
    },

    // onSearch(results) {
    //   this.newsArticles = results
    // },

    onChangeFilter(index) {
      this.activeFilter = this.filterOptions[index]
    },

    filterArticlesByNewest() {
      this.newsArticles.sort((article1, article2) => {
        const createDate1 = new Date(article1.meta.date)
        const createDate2 = new Date(article2.meta.date)

        return createDate2 - createDate1
      })
    },

    filterArticlesByTitle() {
      this.newsArticles.sort((article1, article2) => {
        const nameA = article1.title.toUpperCase()
        const nameB = article2.title.toUpperCase()

        if (nameA < nameB) return -1
        if (nameA > nameB) return 1

        return 0
      })
    },

    async onClickLoadMoreArticles() {
      if (!this.isAllArticlesPage) return
      const self = this
      this.isLoadingMore = true
      ++this.currentPage

      await useFetch(`${this.$config.public.apiBase}/wp/v2/posts?${this.additionalRequestOptions}&page=${this.currentPage}`, {
        onRequestError({ request, options, error }) {
          self.isLoadingMore = false
          self.error = true
        },
        onResponse({ request, response, options }) {
          self.handleResponse(response, true)
        },
        onResponseError({ request, response, options }) {
          self.isLoadingMore = false
          self.error = true
        },
      })
    }
  },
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

<template>
  <div class="page-content">
    <h1>{{ heading }}</h1>

    <!-- <NewsSearch
        :articlesToSearchThrough="allArticles"
        @searched="onSearch"
    /> -->

    <p v-if="subheading.length > 0" class="subheading">
      {{ subheading }}
    </p>

    <NewsArticles v-if="!isLoading" :articles="newsArticles" :error="error" />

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
    }
  },

  data() {
    return {
      isLoading: false,
      error: false,
      newsArticles: [],
      // allArticles: [],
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
        console.log(response)
        self.handleResponse(response)
      },
      onResponseError({ request, response, options }) {
        self.isLoading = false
        self.error = true
      },
    })
  },

  methods: {
    handleResponse(response) {
      if (!response.ok || response.status == 404) {
        this.isLoading = false
        this.error = true
        return
      }

      this.error = false
      const data = response._data

      const foundArticles = handleArticlesData(data)
      foundArticles.forEach(article => this.newsArticles.push(article))

      // this.allArticles = this.newsArticles
      this.isLoading = false
    },

    // onSearch(results) {
    //   this.newsArticles = results
    // },
  },
}
</script>

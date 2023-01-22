<template>
  <main class="garnele-online garnele-online--home">
    <div v-if="!isLoading" class="page-content">
      <h1>{{ title }}</h1>

      <div class="page-content">
        <div v-if="!errorHomepage" v-html="html" />

        <div class="error" v-else>
          Der Inhalt der Startseite konnte leider nicht erfolgreich geladen
          werden.
        </div>
      </div>

      <div class="newest-articles pt-5">
        <h2 class="text-center">Aktuellste Artikel</h2>

        <p class="subheading text-center">
          Eine Übersicht der sechs aktuellsten Beiträge des Magazins.
        </p>

        <NewsArticles
          v-if="!isLoading"
          :articles="newestArticles"
          :error="errorArticles"
          additionalClass="newest-articles__news"
          errorHomepageWording="Beiträge"
          :showArticleCount="false"
        />

        <div class="see-all-articles pt-5">
          <BButton to="/alle-beitraege" variant="secondary" style="width: 200px">
            Alle Artikel
            <Icon
              name="bi:arrow-right"
              size="24"
              color="currentColor"
              class="bi-arrow-right"
            />
          </BButton>
        </div>
      </div>
    </div>

    <div v-else class="loading">
      <BSpinner label="Spinning"></BSpinner>
    </div>
  </main>
</template>

<script>
export default {
  data() {
    return {
      title: '',
      html: '',
      newestArticles: [],
      errorHomepage: false,
      errorArticles: false,
      isLoading: false,
    }
  },

  async created() {
    const self = this
    this.isLoading = true

    // fetch homepage content
    await useFetch(`${this.$config.public.apiBase}/wuxt/v1/slug/home`, {
      onRequestError({ request, options, errorHomepage }) {
        self.errorHomepage = true
      },
      onResponse({ request, response, options }) {
        self.handleHomepageResponse(response)
      },
      onResponseError({ request, response, options }) {
        self.errorHomepage = true
      },
    })

    // replace button elements and style links correctly
    replaceWpBtns(this.$el)
    addLinkStyling(this.$el)

    // fetch the six latest articles
    await useFetch(`${this.$config.public.apiBase}/wp/v2/posts?per_page=50`, {
      onRequestError({ request, options, errorHomepage }) {
        self.errorArticles = true
        self.isLoading = false
      },
      onResponse({ request, response, options }) {
        self.handleArticlesResponse(response)
      },
      onResponseError({ request, response, options }) {
        self.errorArticles = true
        self.isLoading = false
      },
    })
  },

  methods: {
    handleHomepageResponse(response) {
      if (!response.ok || response.status == 404) return (this.errorHomepage = true)

      this.errorHomepage = false
      const data = response._data

      this.title = decodeEntities(data.title.rendered)
      this.html = data.content.rendered
    },

    handleArticlesResponse(response) {
      if (!response.ok || response.status == 404) {
        this.isLoading = false
        this.error = true
        return
      }

      this.errorArticles = false
      const data = response._data

      const foundArticles = handleArticlesData(data)
      const latestArticles = foundArticles.slice(0, 6);
      latestArticles.forEach(article => this.newestArticles.push(article))

      this.isLoading = false
    },
  },
}
</script>

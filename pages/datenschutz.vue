<template>
  <main class="garnele-online garnele-online--page">
    <Head>
      <Title>Garnele-Online - Datenschutzerklärung</Title>
      <Meta
        name="description"
        content="Garnele-Online - Datenschutzerklärung - Privacy Policy"
      />
    </Head>

    <div v-if="!isLoading && !error" class="page-content">
      <h1>{{ title }}</h1>

      <div v-html="html" />
    </div>

    <div v-if="!isLoading && error" class="error">
      Der Content der Datenschutzerklärung konnte leider nicht erfolgreich geladen werden.
      Versuchen Sie es später erneut.
    </div>

    <div v-if="isLoading" class="loading">
      <BSpinner label="Spinning"></BSpinner>
    </div>
  </main>
</template>

<script>
export default {
  data() {
    return {
      title: '',
      excerpt: '',
      html: '',
      error: false,
      isLoading: false,
      isLegalPage: false,
    }
  },

  async created() {
    const self = this
    this.isLoading = true

    await useFetch(`${this.$config.public.apiBase}/wuxt/v1/slug/privacy`, {
      onRequestError({ request, options, error }) {
        self.isLoading = false
        self.error = true
      },
      onResponse({ request, response, options }) {
        self.handleResponseData(response)
      },
      onResponseError({ request, response, options }) {
        self.isLoading = false
        self.error = true
      },
    })

    replaceWpBtns(this.$el)
    addLinkStyling(this.$el, this.isLegalPage)
  },

  methods: {
    handleResponseData(response) {
      this.isLoading = false
      if (!response.ok || response.status == 404) return (this.error = true)

      const data = response._data
      this.isLegalPage = true

      this.error = false
      this.title = data.title.rendered
      this.excerpt = data.excerpt.rendered
      this.html = data.content.rendered
    },
  },
}
</script>

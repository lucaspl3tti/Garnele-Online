<template>
  <main class="garnele-online garnele-online--page">
    <Head>
      <Title>Garnele-Online - {{ title }}</Title>
      <Meta name="description" :content="excerpt" />
    </Head>

    <div v-if="!isLoading && !error" class="page-content">
      <h1>{{ title }}</h1>

      <div v-html="html" />
    </div>

    <div v-if="!isLoading && error" class="error">
      Die gesuchte Seite existiert nicht.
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
    const slug = this.$route.params.slug
    this.isLoading = true

    await useFetch(`${this.$config.public.apiBase}/wuxt/v1/slug/${slug}`, {
      onRequestError({ request, options, error }) {
        self.isLoading = false
        self.error = true
      },
      onResponse({ request, response, options }) {
        const data = response._data

        if (data.slug === 'home') return self.$router.push('/')
        if (data.type === 'post') return self.$router.push(`/articles/${slug}/`)

        self.handleResponseData(response, data)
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
    handleResponseData(response, data) {
      this.isLoading = false
      if (!response.ok || response.status == 404) return (this.error = true)

      if (data.slug === 'legal' || data.slug === 'privacy')
        this.isLegalPage = true

      this.error = false
      this.title = data.title.rendered
      this.excerpt = data.excerpt.rendered
      this.html = data.content.rendered
    },
  },
}
</script>

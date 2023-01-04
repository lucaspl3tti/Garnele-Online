<template>
  <main class="garnele-online garnele-online--article">
    <Head>
      <Title>Garnele-Online.de - Artikel - {{ title }}</Title>
      <Meta name="description" :content="excerpt" />
    </Head>

    <div v-if="!isLoading && !error" class="page-content">
      <h1>{{ title }}</h1>

      <div class="create-date">
        <p>{{ createDate }}</p>
      </div>

      <div v-html="html" />
    </div>

    <div v-if="!isLoading && error" class="error">
      Der gesuchte Artikel existiert nicht.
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
      createDate: '',
      html: '',
      error: false,
      isLoading: false,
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

        if (data.type === 'page') return self.$router.push(`/${slug}`)

        self.handleResponse(response, data)
      },
      onResponseError({ request, response, options }) {
        self.isLoading = false
        self.error = true
      },
    })

    replaceWpBtns(this.$el)
    addLinkStyling(this.$el)
  },

  methods: {
    handleResponse(response, data) {
      this.isLoading = false
      if (!response.ok || response.status == 404) return (this.error = true)

      this.error = false
      this.title = data.title.rendered
      this.excerpt = data.excerpt.rendered
      this.createDate = formatDate(data.date)
      this.html = data.content.rendered
    },
  },
}
</script>

<template>
  <main class="garnele-online garnele-online--home">
    <div v-if="!isLoading" class="page-content">
      <h1>{{ title }}</h1>

      <div v-html="html" />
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
      error: false,
      isLoading: false,
    }
  },

  async created() {
    const self = this
    this.isLoading = true

    await useFetch(`${this.$config.public.apiBase}/wuxt/v1/slug/home`, {
      onRequestError({ request, options, error }) {
        self.error = true
      },
      onResponse({ request, response, options }) {
        self.handleResponse(response)
      },
      onResponseError({ request, response, options }) {
        self.error = true
      },
    })

    replaceWpBtns(this.$el)
    addLinkStyling(this.$el)
  },

  methods: {
    handleResponse(response) {
      if (!response.ok || response.status == 404) return (this.error = true)

      const data = response._data
      this.error = false
      this.isLoading = false

      this.title = data.title.rendered
      this.html = data.content.rendered
    },
  },
}
</script>

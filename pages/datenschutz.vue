<template>
  <main class="garnele-online garnele-online--page">
    <go-breadcrumb :items="breadcrumbItems" />

    <div v-if="!isLoading && !error" class="page-content">
      <h1>{{ title }}</h1>

      <div v-html="html" />
    </div>

    <div v-if="!isLoading && error" class="error">
      Der Content der Datenschutzerklärung konnte leider nicht erfolgreich
      geladen werden. Versuchen Sie es später erneut.
    </div>

    <div v-if="isLoading" class="loading">
      <b-spinner label="Spinning"></b-spinner>
    </div>
  </main>
</template>

<script setup>
const runtimeConfig = useRuntimeConfig()
const mainElement = ref('')

const { apiBase } = runtimeConfig.public
const title = ref('')
const excerpt = ref('')
const html = ref('')
const lastModified = ref('')
const error = ref(false)
const isLoading = ref(false)
const isLegalPage = ref(false)

const emit = defineEmits(['page-loaded'])

const fetchData = await $fetch(`${apiBase}/wuxt/v1/slug/privacy`, {})
await handleResponseData(fetchData, true)

const breadcrumbItems = ref([
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'page', text: 'Datenschutz' },
])

onMounted(async () => {
  await handleResponseData(fetchData)

  // replace button elements and style links correctly
  replaceWpBtns(mainElement.value)
  addLinkStyling(mainElement.value, isLegalPage.value)

  emit('page-loaded')
})

useHead({
  title: 'Datenschutzerklärung',
  meta: [
    {
      name: 'description',
      content: 'Datenschutzerklärung - Privacy Policy',
    },
    {
      property: 'og:title',
      content: 'Datenschutzerklärung - Garnele-Online.de',
    },
  ],
})

function handleResponseData(data, isServerResponse = false) {
  if (!data) {
    error.value = true
    return
  }

  isLegalPage.value = true
  error.value = false

  title.value = isServerResponse
    ? removeHtmlTags(data.title.rendered)
    : decodeEntities(data.title.rendered)
  excerpt.value = isServerResponse
    ? removeHtmlTags(data.excerpt.rendered)
    : decodeEntities(data.excerpt.rendered)
  html.value = data.content.rendered
  lastModified.value = data.lastModified
}
</script>

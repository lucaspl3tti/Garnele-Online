<template>
  <main ref="mainElement" class="garnele-online garnele-online--page">
    <go-breadcrumb :items="breadcrumbItems" />

    <div v-if="!isLoading && !error" class="page-content">
      <h1>{{ title }}</h1>

      <div v-html="html" />
    </div>

    <div v-if="!isLoading && error" class="error">
      Die gesuchte Seite existiert nicht.
    </div>

    <div v-if="isLoading" class="loading">
      <b-spinner label="Spinning"></b-spinner>
    </div>
  </main>
</template>

<script setup>
const route = useRoute()
const slug = route.params.slug
const runtimeConfig = useRuntimeConfig()
const self = getCurrentInstance()
const mainElement = ref('')

const { apiBase } = runtimeConfig.public
const title = ref('')
const excerpt = ref('')
const keywords = ref([])
const type = ref('')
const html = ref('')
const lastModified = ref('')

const breadcrumbItems = ref([])
const error = ref(false)
const isLoading = ref(false)
const isLegalPage = ref(false)

if (slug === 'legal' || slug === 'privacy') {
  isLegalPage.value = true
}

const fetchData = await $fetch(`${apiBase}/wuxt/v1/slug/${slug}`, {})
const siteMeta = await getSeoData(fetchData)
await handleResponseData(fetchData, true)

breadcrumbItems.value = [
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'page', text: title.value },
]

onMounted(async () => {
  if (isLegalPage.value) {
    const legalRoute = slug === 'legal' ? 'impressum' : 'datenschutz'
    navigateTo(legalRoute)
  } else if (type.value === 'post') {
    const postRoute = `/articles/${slug}`
    navigateTo(postRoute)
  }

  await handleResponseData(fetchData)

  // replace button elements and style links correctly
  replaceWpBtns(mainElement.value)
  addLinkStyling(mainElement.value, isLegalPage.value)
})

useHead({
  title: title.value,
  meta: [...siteMeta],
})

function getSeoData(data) {
  title.value = removeHtmlTags(data.title.rendered)

  if (isLegalPage.value) {
    return (excerpt.value =
      slug === 'legal'
        ? 'Impressum - Legal Disclosure'
        : 'Datenschutzerklärung - Privacy Policy')
  }

  excerpt.value = removeHtmlTags(data.excerpt.rendered)

  return [
    {
      name: 'description',
      content: excerpt.value,
    },
    {
      property: 'og:title',
      content: `${title.value} - Garnele-Online.de`,
    },
  ]
}

function handleResponseData(data, isServerResponse = false) {
  if (!data) {
    error.value = true
    return
  }

  error.value = false

  title.value = isServerResponse
    ? removeHtmlTags(data.title.rendered)
    : decodeEntities(data.title.rendered)
  excerpt.value = isServerResponse
    ? removeHtmlTags(data.excerpt.rendered)
    : decodeEntities(data.excerpt.rendered)
  html.value = data.content.rendered
  lastModified.value = data.lastModified
  type.value = data.type
}
</script>

<template>
  <main ref="mainElement" class="garnele-online garnele-online--article">
    <div v-if="!isLoading && !error" class="page-content">
      <h1>{{ title }}</h1>

      <div class="article-header">
        <div class="article-header__top">
          <div class="create-date">
            <p>{{ createDate }}</p>
          </div>

          <!-- <div class="social-sharing">
            <SocialShare
              v-for="network in ['facebook', 'twitter', 'whatsapp']"
              :key="network"
              :network="network"
              :styled="true"
              :label="true"
            />
          </div> -->
        </div>
      </div>

      <div v-html="html" />
    </div>

    <div v-if="!isLoading && error" class="error">
      Der gesuchte Artikel existiert nicht.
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
const featuredImage = ref('')
const html = ref('')
const createDate = ref('')
const lastModified = ref('')
const error = ref(false)
const isLoading = ref(false)

const fetchData = await $fetch(`${apiBase}/wuxt/v1/slug/${slug}`, {})
if (fetchData.type === 'page') {
  throw new Error(
    'Trying to fetch data from normal page as article. Please check your configuration.'
  )
}

const siteMeta = await getSeoData(fetchData)
await handleResponseData(fetchData, true)

onMounted(async () => {
  if (fetchData.type === 'page') {
    return navigateTo(`/${slug}`)
  }

  await handleResponseData(fetchData)

  // replace button elements and style links correctly
  replaceWpBtns(mainElement.value)
  addLinkStyling(mainElement.value)
})

useHead({
  title: `${title.value} - Artikel`,
  meta: [...siteMeta],
})

function getSeoData(data) {
  title.value = removeHtmlTags(data.title.rendered)
  excerpt.value = removeHtmlTags(data.excerpt.rendered)
  featuredImage.value = data.featured_img

  const metaData = [
    {
      name: 'description',
      content: excerpt.value,
    },
    {
      property: 'og:title',
      content: `${title.value} - Artikel - Garnele-Online.de`,
    },
  ]

  if (featuredImage.value && featuredImage.value !== '') {
    metaData.push({
      property: 'og:image',
      content: featuredImage.value,
    })
  }

  return metaData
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
  createDate.value = formatDate(data.date)
  lastModified.value = data.lastModified
}
</script>

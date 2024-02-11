<template>
  <main class="garnele-online garnele-online--news">
    <go-breadcrumb :items="breadcrumbItems" />

    <page-content-overview
      :heading="title"
      :subheading="description"
      :tag="id"
      show-article-count
    />
  </main>
</template>

<script setup>
const route = useRoute()
const id = route.params.id
const runtimeConfig = useRuntimeConfig()

const { apiBase } = runtimeConfig.public
const title = ref('')
const description = ref('')
const breadcrumbItems = ref([])

const emit = defineEmits(['page-loaded'])

const tagData = await $fetch(`${apiBase}/wp/v2/tags/${id}`, {})
title.value = tagData.name
description.value = `Alle Beiträge rund um das Thema "${tagData.name}"`

breadcrumbItems.value = [
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'tags', text: 'Schlagwörter' },
  { id: 'tag', text: title.value },
]

onMounted(() => {
  emit('page-loaded')
})

useHead({
  title: title.value,
  meta: [
    {
      name: 'description',
      content: description.value,
    },
    {
      property: 'og:title',
      content: `${title.value} - Garnele-Online.de`,
    },
  ],
})
</script>

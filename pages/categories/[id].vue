<template>
  <main class="garnele-online garnele-online--category">
    <go-breadcrumb :items="breadcrumbItems" />

    <page-content-overview
      :heading="title"
      :subheading="description"
      :category="id"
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

const categoryData = await $fetch(`${apiBase}/wp/v2/categories/${id}`, {})

title.value = categoryData.name
description.value =
  `Alle Infos und Beiträge rund um die Kategorie "${title.value}".`

breadcrumbItems.value = [
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'categories', text: 'Themen', href: '/categories' },
  { id: 'category', text: title.value },
]

onMounted(() => {
  emit('page-loaded')
})

useHead({
  title: `${title.value} - Kategorie`,
  meta: [
    {
      name: 'description',
      content: description.value,
    },
    {
      property: 'og:title',
      content: `${title.value} - Kategorie - Garnele-Online.de`,
    },
  ],
})

// eslint-disable-next-line
function placeholder() {}
</script>

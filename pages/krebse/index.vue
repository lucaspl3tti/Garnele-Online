<template>
  <main class="garnele-online garnele-online--news">
    <go-breadcrumb :items="breadcrumbItems" />

    <page-content-overview
      heading="Krebse"
      subheading="Hier finden Sie alle Infos und Beiträge rund um Krebse."
      category="8"
      show-article-count
    />
  </main>
</template>

<script setup>
const emit = defineEmits(['page-loaded'])

const breadcrumbItems = ref([
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'category', text: 'Krebse' },
])

onMounted(() => {
  emit('page-loaded')
})

useHead({
  title: 'Krebse',
  meta: [
    {
      name: 'description',
      content: 'Alle Infos und Beiträge rund um Krebse.',
    },
    {
      property: 'og:title',
      content: 'Krebse - Garnele-Online.de',
    },
  ],
})
</script>

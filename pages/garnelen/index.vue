<template>
  <main class="garnele-online garnele-online--news">
    <go-breadcrumb :items="breadcrumbItems" />

    <page-content-overview
      heading="Garnelen"
      subheading="Hier finden Sie alle Infos und Beiträge rund um Garnelen."
      category="7"
      show-article-count
    />
  </main>
</template>

<script setup>
const emit = defineEmits(['page-loaded'])

const breadcrumbItems = ref([
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'category', text: 'Garnelen' },
])

onMounted(() => {
  emit('page-loaded')
})

useHead({
  title: 'Garnelen',
  meta: [
    {
      name: 'description',
      content: 'Alle Infos und Beiträge rund um Garnelen.',
    },
    {
      property: 'og:title',
      content: 'Garnelen - Garnele-Online.de',
    },
  ],
})
</script>

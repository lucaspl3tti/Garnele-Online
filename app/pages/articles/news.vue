<template>
  <main class="garnele-online garnele-online--news">
    <go-breadcrumb :items="breadcrumbItems" />

    <page-content-overview
      heading="Garnele-Online - News"
      :subheading="subheading"
      category="3"
      show-article-count
    />
  </main>
</template>

<script setup lang="ts">
import type { BreadcrumbItem } from '@/interfaces/components/misc.interface';

const emit = defineEmits(['page-loaded']);

const subheading = 'Hier finden Sie alle aktuellen Artikel bzgl. Neuigkeiten und Pressemitteilungen.' // eslint-disable-line

const breadcrumbItems: Ref<BreadcrumbItem[]> = ref([
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'category', text: 'News' },
]);

onMounted(() => {
  emit('page-loaded');
});

useHead({
  title: 'News',
  meta: [
    {
      name: 'description',
      content:
        'Aktuelle Neuigkeiten und Pressemitteilungen aus der Welt der Süßwasseraquaristik.', // eslint-disable-line
    },
    {
      property: 'og:title',
      content: 'News - Garnele-Online.de',
    },
  ],
});
</script>

<template>
  <main class="garnele-online garnele-online--news">
    <go-breadcrumb :items="breadcrumbItems" />

    <page-content-overview
      heading="Garnele-Online - Alle Beiträge"
      subheading="Hier finden Sie alle Beiträge des Magazins."
      show-article-count
      is-all-articles-page
    />
  </main>
</template>

<script setup lang="ts">
import type { BreadcrumbItem } from '@/interfaces/components/misc.interface';

const emit = defineEmits(['page-loaded']);

const breadcrumbItems: Ref<BreadcrumbItem[]> = ref([
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'page', text: 'Alle Beiträge' },
]);

onMounted(() => {
  emit('page-loaded');
});

useHead({
  title: 'Alle Beiträge',
  meta: [
    {
      name: 'description',
      content: 'Beitrags Übersichtsseite von Garnele-Online.de',
    },
    {
      property: 'og:title',
      content: 'Alle Beiträge - Garnele-Online.de',
    },
  ],
});
</script>

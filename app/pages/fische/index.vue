<template>
  <main class="garnele-online garnele-online--news">
    <go-breadcrumb :items="breadcrumbItems" />

    <page-content-overview
      heading="Fische"
      subheading="Hier finden Sie alle Infos und Beiträge rund um Fische."
      category="10"
      show-article-count
    />
  </main>
</template>

<script setup lang="ts">
import type { BreadcrumbItem } from '@/interfaces/components/misc.interface';

const emit = defineEmits(['page-loaded']);

const breadcrumbItems: Ref<BreadcrumbItem[]> = ref([
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'category', text: 'Fische' },
]);

onMounted(() => {
  emit('page-loaded');
});

useHead({
  title: 'Fische',
  meta: [
    {
      name: 'description',
      content: 'Alle Infos und Beiträge rund um Fische.',
    },
    {
      property: 'og:title',
      content: 'Fische - Garnele-Online.de',
    },
  ],
});
</script>

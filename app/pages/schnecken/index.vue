<template>
  <main class="garnele-online garnele-online--news">
    <go-breadcrumb :items="breadcrumbItems" />

    <page-content-overview
      heading="Schnecken"
      subheading="Hier finden Sie alle Infos und Beiträge rund um Schnecken."
      category="24"
      show-article-count
    />
  </main>
</template>

<script setup lang="ts">
import type { BreadcrumbItem } from '@/interfaces/components/misc.interface';

const emit = defineEmits(['page-loaded']);

const breadcrumbItems: Ref<BreadcrumbItem[]> = ref([
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'category', text: 'Schnecken' },
]);

onMounted(() => {
  emit('page-loaded');
});

useHead({
  title: 'Schnecken',
  meta: [
    {
      name: 'description',
      content: 'Alle Infos und Beiträge rund um Schnecken.',
    },
    {
      property: 'og:title',
      content: 'Schnecken - Garnele-Online.de',
    },
  ],
});
</script>

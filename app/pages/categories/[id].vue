<template>
  <main class="garnele-online garnele-online--category">
    <go-breadcrumb :items="breadcrumbItems" />

    <page-content-overview
      :heading="title"
      :subheading="description"
      :category="id.toString()"
      show-article-count
    />
  </main>
</template>

<script setup lang="ts">
import type { WpCategory } from '@/interfaces/api/api.interface';
import type { BreadcrumbItem } from '@/interfaces/components/misc.interface';

const { apiBase } = useRuntimeConfig().public;
const route = useRoute();
const { id } = route.params as { id: string|number };
const title = ref('');
const description = ref('');
const breadcrumbItems: Ref<BreadcrumbItem[]> = ref([]);

const emit = defineEmits(['page-loaded']);

const category: WpCategory = await $fetch(`${apiBase}/wp/v2/categories/${id}`);

if (!category || !category.name) {
  throw createError({
    statusCode: 404,
    message: 'Kategorie wurde nicht gefunden oder hat invalide Daten.',
  });
}

title.value = category.name;
description.value = `Alle Infos und Beiträge rund um die Kategorie "${title.value}".`; // eslint-disable-line max-len

breadcrumbItems.value = [
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'categories', text: 'Themen', href: '/categories' },
  { id: 'category', text: title.value },
];

onMounted(() => {
  emit('page-loaded');
});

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
});
</script>

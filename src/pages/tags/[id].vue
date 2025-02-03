<template>
  <main class="garnele-online garnele-online--news">
    <go-breadcrumb :items="breadcrumbItems" />

    <page-content-overview
      :heading="title"
      :subheading="description"
      :tag="id.toString()"
      show-article-count
    />
  </main>
</template>

<script setup lang="ts">
import type { WpTag } from '@/interfaces/api/api.interface';
import type { BreadcrumbItem } from '@/interfaces/components/misc.interface';

const { apiBase } = useRuntimeConfig().public;
const route = useRoute();
const { id } = route.params as { id: string|number };
const title = ref('');
const description = ref('');
const breadcrumbItems: Ref<BreadcrumbItem[]> = ref([]);

const emit = defineEmits(['page-loaded']);

const tag: WpTag = await $fetch(`${apiBase}/wp/v2/tags/${id}`);

if (!tag || !tag.name) {
  throw createError({
    statusCode: 404,
    message: 'Schlagwort wurde nicht gefunden oder hat invalide Daten.',
  });
}

title.value = tag.name;
description.value = `Alle Beiträge rund um das Thema "${tag.name}"`;

breadcrumbItems.value = [
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'tags', text: 'Schlagwörter' },
  { id: 'tag', text: title.value },
];

onMounted(() => {
  emit('page-loaded');
});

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
});
</script>

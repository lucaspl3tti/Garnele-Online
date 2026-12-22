<template>
  <main
    ref="mainElement"
    :class="[
      'go-page',
      'go-page--wp-test',
      'is-wp-page',
    ]"
  >
  <go-breadcrumb :items="breadcrumbItems" />

  <div v-if="!isLoading" class="page-content">
    <h1>{{ title }}</h1>

    <w-p-content v-if="wpTestData" :node="wpTestData" />
  </div>

    <div v-else class="loading">
      <go-loader-dots variant="spinning" theme="dark" size="md" />
    </div>
  </main>
</template>

<script setup lang="ts">
/* eslint-disable */
import type { WithImagePath } from '#wpnuxt';
import type { PageFragment } from '#build/graphql-operations';
import type { BreadcrumbItem } from '@/interfaces/components/misc.interface';

import { Formatting } from '@helper/formatting.helper';

const isServerFetch = !import.meta.client;
const wpHtml = ref();
const isLoading = ref(true);
const breadcrumbItems: Ref<BreadcrumbItem[]> = ref([]);
const title = ref('');

const emit = defineEmits(['page-loaded']);

const { data: wpTestData } = await usePageByUri({ uri: 'sample-page' });
console.log('wpTestData', wpTestData.value);
handleWpTestData(wpTestData.value);

breadcrumbItems.value = [
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'page', text: title.value },
];

onMounted(() => {
  // initWpContent(mainElement.value);

  emit('page-loaded');

  console.log('kebab to dash case: ', Formatting.camelToDashCase('testThis'));
});

definePageMeta({
  middleware: ['dev-pages-client'],
});

function handleWpTestData(data: WithImagePath<PageFragment> | undefined) {
  if (!data) {
    return;
  }

  if (data.title) {
    title.value = isServerFetch
      ? removeHtmlTags(data.title)
      : decodeEntities(data.title);
  }

  isLoading.value = false;
}
/* eslint-enable */
</script>

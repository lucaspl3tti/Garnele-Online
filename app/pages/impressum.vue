<template>
  <main ref="mainElement" class="garnele-online garnele-online--page">
    <go-breadcrumb :items="breadcrumbItems" />

    <div v-show="!isLoading && !error" class="page-content">
      <h1>{{ title }}</h1>

      <WPContent v-if="wpPageData" :node="wpPageData" />
    </div>

    <div v-show="!isLoading && error" class="error">
      Der Content des Impressums konnte leider nicht erfolgreich geladen werden.
      Versuchen Sie es später erneut.
    </div>

    <div v-show="isLoading" class="loading">
      <go-loader-dots variant="spinning" theme="dark" size="md" />
    </div>
  </main>
</template>

<script setup lang="ts">
import type { WithImagePath } from '#wpnuxt';
import type { PageFragment } from '#build/graphql-operations';
import type { BreadcrumbItem } from '@/interfaces/components/misc.interface';

const mainElement = ref();
const title = ref('');
const error = ref(false);
const isLoading = ref(true);

const emit = defineEmits(['page-loaded']);

const { data: wpPageData } = await usePageByUri({ uri: 'legal' });

if (!wpPageData.value) {
  error.value = true;
} else {
  const page = wpPageData.value as WithImagePath<PageFragment>;
  title.value = removeHtmlTags(page.title ?? '');
  isLoading.value = false;
}

const breadcrumbItems: Ref<BreadcrumbItem[]> = ref([
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'page', text: 'Impressum' },
]);

onMounted(() => {
  emit('page-loaded');
});

useHead({
  title: 'Impressum',
  meta: [
    {
      name: 'description',
      content: 'Impressum - Legal Disclosure',
    },
    {
      property: 'og:title',
      content: 'Impressum - Garnele-Online.de',
    },
  ],
});
</script>

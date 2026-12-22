<template>
  <main ref="mainElement" class="garnele-online garnele-online--page">
    <go-breadcrumb :items="breadcrumbItems" />

    <div v-show="!isLoading && !error" class="page-content">
      <h1>{{ title }}</h1>

      <WPContent v-if="wpPageData" :node="wpPageData" />
    </div>

    <div v-show="!isLoading && error" class="error">
      Der Content der Datenschutzerklärung konnte leider nicht erfolgreich
      geladen werden. Versuchen Sie es später erneut.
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

const { data: wpPageData } = await usePageByUri({ uri: 'privacy' });

if (!wpPageData.value) {
  error.value = true;
} else {
  const page = wpPageData.value as WithImagePath<PageFragment>;
  title.value = removeHtmlTags(page.title ?? '');
  isLoading.value = false;
}

const breadcrumbItems: Ref<BreadcrumbItem[]> = ref([
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'page', text: 'Datenschutz' },
]);

onMounted(() => {
  emit('page-loaded');
});

useHead({
  title: 'Datenschutzerklärung',
  meta: [
    {
      name: 'description',
      content: 'Datenschutzerklärung - Privacy Policy',
    },
    {
      property: 'og:title',
      content: 'Datenschutzerklärung - Garnele-Online.de',
    },
  ],
});
</script>

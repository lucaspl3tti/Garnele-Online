<template>
  <main ref="mainElement" class="garnele-online garnele-online--page">
    <go-breadcrumb :items="breadcrumbItems" />

    <div v-show="!isLoading && !error" class="page-content">
      <h1>{{ title }}</h1>

      <div v-html="html" />
    </div>

    <div v-show="!isLoading && error" class="error">
      Die gesuchte Seite existiert nicht.
    </div>

    <div v-show="isLoading" class="loading">
      <go-loader-dots variant="spinning" theme="dark" size="md" />
    </div>
  </main>
</template>

<script setup lang="ts">
import type { WpPage } from '@/interfaces/api/api.interface';
import type { BreadcrumbItem } from '@/interfaces/components/misc.interface';
import type { Meta } from '@unhead/vue';

const { apiBase } = useRuntimeConfig().public;
const route = useRoute();
const { slug } = route.params as { slug: string };
const mainElement = ref();
const title = ref('');
const excerpt = ref('');
const html = ref('');
const lastModified = ref('');

const breadcrumbItems: Ref<BreadcrumbItem[]> = ref([]);
const error = ref(false);
const isLoading = ref(true);
const isLegalPage = ref(false);

const emit = defineEmits(['page-loaded']);

if (slug === 'legal' || slug === 'privacy') {
  isLegalPage.value = true;
}

const isServerFetch = !import.meta.client;
const fetchData: WpPage = await $fetch(`${apiBase}/wuxt/v1/slug/${slug}`);
const siteMeta: Meta[] = await getSeoData(fetchData);
await handleResponseData(fetchData);

breadcrumbItems.value = [
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'page', text: title.value },
];

onMounted(async () => {
  // replace button elements and style links correctly
  replaceWpBtns(mainElement.value);
  addLinkStyling(mainElement.value, isLegalPage.value);

  emit('page-loaded');
});

definePageMeta({
  middleware: ['legal-pages-client'],
});

useHead({
  title: title.value,
  meta: [...siteMeta],
});

function getSeoData(data: WpPage): Meta[] {
  if (!data) {
    error.value = true;
    return [];
  }

  title.value = isServerFetch
    ? removeHtmlTags(data.title.rendered)
    : decodeEntities(data.title.rendered);

  if (isLegalPage.value) {
    if (slug === 'legal') {
      excerpt.value = 'Impressum - Legal Disclosure';
    } else if (slug === 'privacy') {
      excerpt.value = 'Datenschutzerklärung - Privacy Policy';
    }
  } else {
    excerpt.value = isServerFetch
      ? removeHtmlTags(data.excerpt.rendered)
      : decodeEntities(data.excerpt.rendered);
  }


  return [
    {
      name: 'description',
      content: excerpt.value,
    },
    {
      property: 'og:title',
      content: `${title.value} - Garnele-Online.de`,
    },
  ];
}

function handleResponseData(data: WpPage) {
  if (!data) {
    error.value = true;
    return;
  }

  error.value = false;

  title.value = isServerFetch
    ? removeHtmlTags(data.title.rendered)
    : decodeEntities(data.title.rendered);
  excerpt.value = isServerFetch
    ? removeHtmlTags(data.excerpt.rendered)
    : decodeEntities(data.excerpt.rendered);
  html.value = data.content.rendered;
  lastModified.value = data.modified;

  if (!isServerFetch) {
    isLoading.value = false;
  }
}
</script>

<template>
  <main ref="mainElement" class="garnele-online garnele-online--page">
    <go-breadcrumb :items="breadcrumbItems" />

    <div v-show="!isLoading && !error" class="page-content">
      <h1>{{ title }}</h1>

      <div v-html="html" />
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
import type { WpPage } from '@/interfaces/api/api.interface';
import type { BreadcrumbItem } from '@/interfaces/components/misc.interface';

const { apiBase } = useRuntimeConfig().public;
const mainElement = ref();
const title = ref('');
const excerpt = ref('');
const html = ref('');
const lastModified = ref('');
const error = ref(false);
const isLoading = ref(true);
const isLegalPage = ref(false);

const emit = defineEmits(['page-loaded']);

const isServerFetch = !import.meta.client;
const fetchData: WpPage = await $fetch(`${apiBase}/wuxt/v1/slug/privacy`);
await handleResponseData(fetchData);

const breadcrumbItems: Ref<BreadcrumbItem[]> = ref([
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'page', text: 'Datenschutz' },
]);

onMounted(() => {
  replaceWpBtns(mainElement.value);
  addLinkStyling(mainElement.value, isLegalPage.value);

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

function handleResponseData(data: WpPage) {
  if (!data) {
    error.value = true;
    return;
  }

  isLegalPage.value = true;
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

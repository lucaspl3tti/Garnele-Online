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
import type { GetWpPageQuery, GetWpPostQuery } from '#gql';
import type { BreadcrumbItem } from '@/interfaces/components/misc.interface';
import type { Meta } from '@unhead/vue';

const route = useRoute();
const { slug } = route.params as { slug: string };
const mainElement = ref();
const title = ref('');
const excerpt = ref('');
const type = ref('');
const html = ref('');
const lastModified = ref('');
const isPage = ref(true);

const breadcrumbItems: Ref<BreadcrumbItem[]> = ref([]);
const error = ref(false);
const isLoading = ref(true);
const isLegalPage = ref(false);

const emit = defineEmits(['page-loaded']);

if (slug === 'legal' || slug === 'privacy') {
  isLegalPage.value = true;
}

const isServerFetch = !import.meta.client;
let fetchData: GetWpPageQuery|GetWpPostQuery = null;

fetchData = await GqlGetWpPage({ slug: slug });

if (!fetchData || !fetchData.pageBy) {
  fetchData = await GqlGetWpPost({ slug: slug });
  isPage.value = false;
}

if (!fetchData || (isPage.value && !fetchData.pageBy) || (!isPage.value && !fetchData.post)) {
  throw createError({ status: 404, statusText: 'Page or Article not Found' });
}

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

function getSeoData(response: GetWpPageQuery): Meta[] {
  const data = isPage.value ? response.pageBy : response.post;

  if (!data) {
    error.value = true;
    return [];
  }

  if (data.title) {
    title.value = removeHtmlTags(data.title);
  }

  if (isLegalPage.value) {
    if (slug === 'legal') {
      excerpt.value = 'Impressum - Legal Disclosure';
    } else if (slug === 'privacy') {
      excerpt.value = 'Datenschutzerklärung - Privacy Policy';
    }
  } else {
    if (data.excerpt) {
      excerpt.value = removeHtmlTags(data.excerpt);
    }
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

function handleResponseData(response: GetWpPageQuery) {
  const data = isPage.value ? response.pageBy : response.post;

  if (!data) {
    error.value = true;
    return;
  }

  error.value = false;

  if (data.title) {
    title.value = isServerFetch
      ? removeHtmlTags(data.title)
      : decodeEntities(data.title);
  }

  if (data.excerpt) {
    excerpt.value = isServerFetch
      ? removeHtmlTags(data.excerpt)
      : decodeEntities(data.excerpt);
  }

  if (data.content) {
    html.value = data.content;
  }

  if (data.modified) {
    lastModified.value = data.modified;
  }

  if (data.contentTypeName) {
    type.value = data.contentTypeName;
  }

  if (!isServerFetch) {
    isLoading.value = false;
  }
}
</script>

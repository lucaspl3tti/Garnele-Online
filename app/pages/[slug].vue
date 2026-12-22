<template>
  <main
    ref="mainElement"
    class="garnele-online garnele-online--page"
    :class="[
      'go-page',
      `go-page--${type}`,
      'is-wp-page',
    ]"
  >
    <go-breadcrumb :items="breadcrumbItems" />

    <div v-show="!isLoading && !error" class="page-content">
      <h1>{{ title }}</h1>

      <w-p-content v-if="wpPageData" :node="wpPageData" />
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
import type { WithImagePath } from '#wpnuxt';
import type { PageFragment } from '#build/graphql-operations';
import type { BreadcrumbItem } from '@/interfaces/components/misc.interface';
import type { Meta } from '@unhead/vue';

const router = useRouter();
const route = useRoute();
const { slug } = route.params as { slug: string };
const mainElement = ref();
const title = ref('');
const excerpt = ref('');
const type = ref('');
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
let fetchData;

const { data: wpPageData } = await usePageByUri({ uri: slug });

if (!wpPageData.value) {
  const { data: wpPostData } = await usePostByUri({ uri: slug });

  if (wpPostData.value) {
    router.push({ path: `/beitraege/${slug}` });
  }
} else {
  fetchData = wpPageData.value;
}

if (!fetchData) {
  throw createError({ status: 404, statusText: 'Page or Article not Found' });
}

handleResponseData(fetchData);

const siteMeta: Meta[] = getSeoData(fetchData);
handleResponseData(fetchData);

breadcrumbItems.value = [
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'page', text: title.value },
];

onMounted(async () => {
  emit('page-loaded');
});

definePageMeta({
  middleware: ['blocked-slugs', 'legal-pages-client'],
});

useHead({
  title: title.value,
  meta: [...siteMeta],
});

function getSeoData(data: WithImagePath<PageFragment> | undefined): Meta[] {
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

function handleResponseData(data: WithImagePath<PageFragment> | undefined) {
  if (!data) {
    return;
  }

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

  if (!isServerFetch) {
    isLoading.value = false;
  }
}
</script>

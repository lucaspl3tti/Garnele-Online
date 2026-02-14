<template>
  <main
    ref="mainElement"
    :class="[
      'go-page',
      'go-page--wp-test',
      'is-wp-page',
    ]"
  >
    <go-container v-if="!isLoading">
      <div class="content" v-html="wpHtml" />
    </go-container>

    <div v-else class="loading">
      <go-loader-dots variant="spinning" theme="dark" size="md" />
    </div>
  </main>
</template>

<script setup lang="ts">
/* eslint-disable */
import type { GetWpPageQuery } from '#gql';

import * as helpers from '@/helpers';

const mainElement = ref();
// const runtimeConfig = useRuntimeConfig();
const wpHtml = ref();
const isLoading = ref(true);

const emit = defineEmits(['page-loaded']);

const wpTestData = await GqlGetWpPage({ slug: 'sample-page' });
console.log('wpTestData', wpTestData);
handleWpTestData(wpTestData);

onMounted(() => {
  replaceWpBtns(mainElement.value);
  addLinkStyling(mainElement.value);

  emit('page-loaded');

  console.log('kebab to dash case: ', helpers.Formatting.camelToDashCase('testThis'));
});

definePageMeta({
  middleware: ['dev-pages-client'],
});

function handleWpTestData(response: GetWpPageQuery) {
  const data = response.pageBy;

  if (data && data.content) {
    wpHtml.value = data.content;
  }

  isLoading.value = false;
}
/* eslint-enable */
</script>

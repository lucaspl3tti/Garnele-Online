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
import type { WpPage } from '@/interfaces/api/api.interface';

import * as helpers from '@/helpers';

const mainElement = ref();
const runtimeConfig = useRuntimeConfig();
const { apiBase } = runtimeConfig.public;
const wpHtml = ref();
const isLoading = ref(true);

const emit = defineEmits(['page-loaded']);

const wpTestData: WpPage = await $fetch(`${apiBase}/wuxt/v1/slug/black-demon`);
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

function handleWpTestData(data: WpPage) {
  wpHtml.value = data.content.rendered;
  isLoading.value = false;
}
/* eslint-enable */
</script>

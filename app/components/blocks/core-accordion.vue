<template>
  <div :class="wrapperClass">
    <template
      v-for="(innerBlock, index) in block.innerBlocks"
      :key="innerBlock?.clientId ?? index"
    >
      <block-component v-if="innerBlock" :block="innerBlock" />
    </template>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ block: any }>();

const html = computed(() => props.block?.renderedHtml ?? '');

const wrapperClass = computed(() =>
  html.value.match(/<div[^>]+class="([^"]+)"/i)?.[1] ?? 'wp-block-accordion',
);

const autoclose = computed(() => /&quot;autoclose&quot;:\s*true/.test(html.value));
const openItemId = ref<string | null>(null);

provide('accordionAutoclose', autoclose);
provide('accordionOpenItemId', openItemId);
</script>

<template>
  <details
    :open="isOpen"
    :class="wrapperClass"
  >
    <summary v-html="summaryText" />
    <div v-if="block.innerBlocks?.length">
      <template
        v-for="(innerBlock, index) in block.innerBlocks"
        :key="innerBlock?.clientId ?? index"
      >
        <block-component
          v-if="innerBlock"
          :block="innerBlock"
        />
      </template>
    </div>
  </details>
</template>

<script setup lang="ts">
const props = defineProps({
  block: { type: Object, required: true },
});

const html = computed(() => props.block?.renderedHtml ?? '');

const summaryText = computed(() => {
  return html.value.match(/<summary[^>]*>([\s\S]*?)<\/summary>/i)?.[1]?.trim() ?? '';
});

const isOpen = computed(() => {
  if (props.block.attributes?.showContent != null) {
    return props.block.attributes.showContent;
  }
  return /<details[^>]+open/i.test(html.value);
});

const wrapperClass = computed(() => {
  return props.block.attributes?.className
    ?? html.value.match(/<details[^>]+class="([^"]+)"/i)?.[1]
    ?? undefined;
});
</script>

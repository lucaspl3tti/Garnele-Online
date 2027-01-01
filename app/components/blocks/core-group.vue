<template>
  <div :class="wrapperClass">
    <template
      v-for="innerBlock in block.innerBlocks"
      :key="innerBlock.clientId"
    >
      <block-component v-if="innerBlock" :block="innerBlock" />
    </template>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ block: any }>();

const wrapperClass = computed(() => {
  return props.block?.renderedHtml?.match(/<div[^>]+class="([^"]+)"/i)?.[1] ?? undefined;
});
</script>

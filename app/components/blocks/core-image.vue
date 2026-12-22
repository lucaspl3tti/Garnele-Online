<template>
  <div :class="['wp-core-image', { 'wp-core-image--has-margin': !hasNoMargin }]">
    <NuxtImg
      v-if="imgUrl"
      :src="imgUrl"
      :alt="block?.attributes?.alt"
      :width="block?.attributes?.width ?? void 0"
      :height="block?.attributes?.height ?? void 0"
      :fit="block?.attributes?.scale ?? void 0"
      :class="classes"
    />
    <div
      v-else
      v-sanitize-html="block?.renderedHtml"
      :class="classes"
    />
  </div>
</template>

<script setup>
const props = defineProps({
  block: { type: null, required: true },
  classes: {
    type: Array,
    default: () => [],
  },
  hasNoMargin: {
    type: Boolean,
    default: false,
  },
});

const imgUrl = props.block?.attributes?.url;
</script>

<style scoped lang="scss">
.wp-core-image {
  &--has-margin {
    margin-top: 16px;
    margin-bottom: 16px;
  }
}
</style>

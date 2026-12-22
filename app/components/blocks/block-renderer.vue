<template>
  <div>
    <template
      v-for="block, index in node.editorBlocks"
      :key="index"
    >
      <div class="wp-section">
        <block-component
          v-if="block"
          :block="block"
        />
      </div>
    </template>
  </div>
</template>

<script setup>
defineProps({
  node: { type: null, required: true },
});
</script>

<style lang="scss" scoped>
.wp-section {
  margin: spacing(4) 0;
}
</style>

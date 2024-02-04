<template>
  <div class="go-breadcrumb">
    <b-breadcrumb class="go-breadcrumb__list">
      <b-breadcrumb-item
        v-for="(item, index) in items"
        :key="item.id"
        class="go-breadcrumb__item"
        :href="item.href ? item.href : null"
        :active="!item.href || index === items.length - 1"
      >
        {{ item.text }}
      </b-breadcrumb-item>
    </b-breadcrumb>
  </div>
</template>

<script setup>
const properties = defineProps({
  items: {
    type: Array,
    default: () => [],
    required: true,
  },
})

console.log('items', properties.items)

// eslint-disable-next-line
function placeholder() {}
</script>

<style lang="scss">
.go-breadcrumb {
  margin-bottom: spacing(8);

  &__item {
    &.active {
      color: $color-secondary-700;
    }
  }
}
</style>

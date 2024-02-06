<template>
  <div class="go-breadcrumb">
    <b-breadcrumb class="go-breadcrumb__list">
      <b-breadcrumb-item
        v-for="(item, index) in items"
        :key="item.id"
        class="go-breadcrumb__item"
        :to="item.href ? item.href : null"
        :disabled="!item.href && index !== items.length - 1"
        :active="index === items.length - 1"
      >
        {{ item.text }}
      </b-breadcrumb-item>
    </b-breadcrumb>
  </div>
</template>

<script setup>
// eslint-disable-next-line
const properties = defineProps({
  items: {
    type: Array,
    default: () => [],
    required: true,
  },
})

// eslint-disable-next-line
function placeholder() {}
</script>

<style lang="scss">
.go-breadcrumb {
  margin-bottom: spacing(8);

  &__item {
    &.active {
      color: $color-primary-400;
    }

    .disabled {
      color: $color-black;

      &:hover,
      &:focus,
      &:active {
        color: $color-black !important;
        cursor: default;
      }
    }
  }
}
</style>

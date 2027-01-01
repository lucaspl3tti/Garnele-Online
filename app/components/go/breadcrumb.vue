<template>
  <div class="go-breadcrumb">
    <b-breadcrumb class="go-breadcrumb__list">
      <b-breadcrumb-item
        v-for="(item, index) in items"
        :key="item.id"
        class="go-breadcrumb__item"
        :to="item.href ? item.href : undefined"
        :disabled="!item.href && index !== items.length - 1"
        :active="index === items.length - 1"
      >
        {{ item.text }}
      </b-breadcrumb-item>
    </b-breadcrumb>
  </div>
</template>

<script setup lang="ts">
import type { BreadcrumbProperties } from '@/interfaces/components/misc.interface';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const properties = withDefaults(defineProps<BreadcrumbProperties>(), {
  items: () => [],
});
</script>

<style lang="scss">
.go-breadcrumb {
  margin-bottom: spacing(8);

  &__item {
    font-family: $font-code;
    font-size: 16px;

    a {
      color: $color-secondary-700;

      &:not(.active) {
        &:hover {
          color: $color-secondary;
        }
      }
    }

    &.active {
      color: $color-primary-light;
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

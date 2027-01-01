<template>
  <nuxt-link class="app-search-result-card" :to="link">
    <div class="app-search-result-card__image-wrapper">
      <img
        class="app-search-result-card__image"
        :src="featuredImage"
        :alt="title"
      />
    </div>

    <div class="app-search-result-card__content">
      <p class="app-search-result-card__title">{{ title }}</p>
      <p v-if="meta?.length" class="app-search-result-card__meta">
        {{ meta.join(' · ') }}
      </p>
    </div>

    <go-icon
      name="arrow-right"
      pack="bi"
      size="16"
      class="app-search-result-card__arrow"
      has-no-margin
    />
  </nuxt-link>
</template>

<script setup lang="ts">
import type { AppSearchResultCardProperties } from '@/interfaces/app/general.interface';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const properties = withDefaults(defineProps<AppSearchResultCardProperties>(), {
  featuredImage: undefined,
  link: undefined,
  title: undefined,
  meta: undefined,
});
</script>

<style lang="scss">
.app-search-result-card {
  display: flex;
  align-items: center;
  gap: spacing(4);
  border: 1px solid $color-gray-150;
  border-radius: spacing(3);
  background-color: $color-white;
  padding: spacing(3);
  color: inherit;
  text-decoration: none;
  transition: background $animation-speed, translate $animation-speed, box-shadow $animation-speed;

  &:hover {
    translate: 0 -3px;
    box-shadow: 0 24px 40px -28px rgba($color-black, 18%);
    color: inherit;
    text-decoration: none;
  }

  &__image-wrapper {
    @include flex($justify: center, $align: center);
    flex-shrink: 0;
    width: 100px;
    aspect-ratio: 16/9;
    border-radius: spacing(2.5);
    background: $color-gray-100;
  }

  &__image {
    aspect-ratio: 16/9;
    object-fit: cover;
  }

  &__content {
    flex: 1;
    min-width: 0;
  }

  &__title {
    margin: 0;
    overflow: hidden;
    color: $color-black;
    font-weight: $font-weight-semi-bold;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  &__meta {
    margin: spacing(0.5) 0 0;
    overflow: hidden;
    color: $color-gray-600;
    font-size: $font-size-smaller-mobile;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  &__arrow {
    flex-shrink: 0;
    color: $color-gray-800;
    transition: transform $animation-speed;
  }

  &:hover &__arrow {
    transform: translateX(spacing(1));
  }
}
</style>

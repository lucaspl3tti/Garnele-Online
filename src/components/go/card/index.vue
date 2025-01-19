<template>
  <b-card
    class="go-card"
    :img-src="imgSrc"
    :img-alt="imgAlt"
    :header-class="{ 'd-none': hideHeader}"
  >
    <template #header>
      <slot name="header" />
    </template>

    <template #img>
      <slot name="img" />
    </template>

    <slot />

    <template #footer>
      <slot name="footer" />
    </template>
  </b-card>
</template>

<script setup lang="ts">
import type { CardProperties } from '~/src/interfaces/components/misc.interface'; // eslint-disable-line max-len

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const properties = withDefaults(defineProps<CardProperties>(), {
  imgSrc: undefined,
  imgAlt: undefined,
  hideHeader: false,
});
</script>

<style lang="scss">
.go-card {
  &.card {
      &-title {
          font-size: $font-size-h4-mobile;
      }
  }
}

@include tablet-up {
  .go-card {
    &.card {
        &-title {
            font-size: $font-size-h4;
        }
    }
  }
}

</style>

<template>
  <b-toast
    v-model="model"
    class="go-toast"
    :variant="variant"
    :title="title"
  >
    <slot />
  </b-toast>
</template>

<script setup lang="ts">
import type { ToastProperties } from '@/interfaces/components/misc.interface';

import { colorVariants } from '@/consts/misc.consts';

const model = defineModel<boolean>({ default: false, required: true });
const properties = withDefaults(defineProps<ToastProperties>(), {
  variant: 'primary',
  title: 'Fehler!',
});

checkComponentPropertyValidity(properties.variant, 'variant', 'toast', true, colorVariants); // eslint-disable-line max-len

watch(() => model.value, async () => {
  if (model.value) {
    await delay(3000);
    model.value = false;
  }
});
</script>

<style lang="scss">
.go-toast {
  .toast-header {
    background-color: rgba($color-white, $alpha: 0.2);
    color: $color-white;

    .btn-close {
      opacity: 0.7;
      transition: opacity $animation-speed;
      filter: invert(1);

      &:hover {
        opacity: 1;
      }
    }
  }

  .toast-body {
    width: 100%;
    background-color: $color-white;
    color: $color-black;
  }
}
</style>

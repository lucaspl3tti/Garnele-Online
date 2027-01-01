<template>
  <b-container
    :class="['go-container', `go-container--${size}`]"
    :fluid="isFluid"
  >
    <slot />
  </b-container>
</template>

<script setup lang="ts">
import type { ContainerProperties } from '@/interfaces/components/misc.interface'; // eslint-disable-line max-len
import { sizes } from '@/consts/misc.consts';

const properties = withDefaults(defineProps<ContainerProperties>(), {
  size: 'md',
  isFluid: false,
});

checkComponentPropertyValidity(properties.size, 'size', 'container', true, sizes); // eslint-disable-line max-len
</script>

<style lang="scss">
@include tablet-portrait-up {
  .go-container {
    --container-max-width-desktop-md: 1340px !important;
    --container-max-width-desktop-lg: 1540px !important;
    --container-padding: #{spacing(6)};
    padding: 0 var(--container-padding);

    &--sm {
      --container-max-width-desktop-md: 1380px !important;
      --container-max-width-desktop-lg: 1580px !important;
      --container-padding: #{spacing(3)};

      &.container-fluid {
        --container-padding: #{spacing(5)};
      }
    }

    &--lg {
      --container-max-width-desktop-md: 1280px !important;
      --container-max-width-desktop-lg: 1480px !important;
      --container-padding: #{spacing(9)};

      &.container-fluid {
        --container-padding: #{spacing(11)};
      }
    }

    &.container-fluid {
      --container-padding: #{spacing(8)};
    }
  }
}

@include desktop-medium-up {
  .go-container.container {
    max-width: var(--container-max-width-desktop-md) !important;
  }
}

@include desktop-xlarge-up {
  .go-container.container {
    max-width: var(--container-max-width-desktop-lg) !important;
  }
}
</style>

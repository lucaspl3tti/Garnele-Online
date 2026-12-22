<template>
  <go-button
    :class="[
      'clb-slider__control',
      `clb-slider__control--${type}`,
      { 'disabled': disabled }
    ]"
    :variant="variant"
    is-icon-btn
  >
    <go-icon
      :name="controlIcon"
      pack="bi"
      size="24"
      color="currentColor"
    />
  </go-button>
</template>

<script lang="ts" setup>
import type { ClbSliderControlProperties } from '@/interfaces/components/slider.interfaces';

const properties = withDefaults(defineProps<ClbSliderControlProperties>(), {
  type: undefined,
  disabled: false,
  variant: 'primary',
});

const controlIcon = computed(() => {
  return properties.type === 'prev' ? 'arrow-left' : 'arrow-right';
});
</script>

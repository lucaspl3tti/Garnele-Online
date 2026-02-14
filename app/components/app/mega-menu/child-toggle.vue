<template>
  <div
    :class="[
      'nav-menu__link',
      'nav-menu__link--toggle',
      { toggled: toggled },
    ]"
    @click="(event) => onClickChildToggle(event)"
  >
    <span class="toggle-text hover-underline">
      {{ title }}
    </span>

    <go-icon name="chevron-down" pack="bi" size="24" />
  </div>
</template>

<script setup lang="ts">
import type { MegaMenuChildToggleProperties } from '@/interfaces/app/general.interface'; // eslint-disable-line

const properties = withDefaults(defineProps<MegaMenuChildToggleProperties>(), {
  title: undefined,
  toggled: undefined,
});

checkComponentPropertyValidity(properties.title, 'title', 'app-mgea-menu-child-toggle', true); // eslint-disable-line max-len

const emit = defineEmits(['child-toggled']);

function onClickChildToggle(event: MouseEvent): void {
  emit('child-toggled', event);
}
</script>

<style lang="scss">
.nav-menu__link {
  color: $color-white;

  &:hover {
    color: $color-gray-300;
  }

  &--toggle {
    @include flex($align: center, $gap: spacing(1.5), $inline: true);
    cursor: pointer;

    .nuxt-icon svg,
    .nuxt-icon span {
      transform: rotate(0);
      transition: transform $animation-speed;
    }

    &.toggled {
      .nuxt-icon svg,
      .nuxt-icon span {
        transform: rotate(180deg);
      }
    }
  }
}
</style>

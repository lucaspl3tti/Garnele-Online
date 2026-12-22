<template>
  <button
    type="button"
    :class="[
      'nav-menu__link',
      'nav-menu__link--toggle',
      { toggled: toggled },
    ]"
    :aria-expanded="toggled"
    @click="(event) => onClickChildToggle(event)"
  >
    <span class="toggle-text hover-underline">
      {{ title }}
    </span>

    <go-icon name="chevron-down" pack="bi" size="20" />
  </button>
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
    border: none;
    background: none;
    padding: 0;
    cursor: pointer;

    &:focus-visible {
      border-radius: 2px;
      outline: 2px solid rgba($color-white, 0.6);
      outline-offset: 4px;
    }

    .toggle-text {
      font-weight: 500;
    }

    .go-icon-wrapper {
      transition:
        transform $animation-speed;
    }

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

<template>
  <button
    id="megaMenuToggle"
    :class="['mega-menu-toggle', { toggled: properties.isOpen }]"
    :aria-label="properties.isOpen ? 'Navigation schließen' : 'Navigation öffnen'"
    :aria-expanded="properties.isOpen"
    @click="onClickToggle"
  >
    <svg
      aria-hidden="true"
      focusable="false"
      width="40"
      height="40"
      viewBox="0 0 100 100"
    >
      <!-- eslint-disable -->
      <path
        class="mega-menu-toggle__line mega-menu-toggle__line--line1"
        d="M 20,29.000046 H 80.000231 C 80.000231,29.000046 94.498839,28.817352 94.532987,66.711331 94.543142,77.980673 90.966081,81.670246 85.259173,81.668997 79.552261,81.667751 75.000211,74.999942 75.000211,74.999942 L 25.000021,25.000058"
      />
      <path
        class="mega-menu-toggle__line mega-menu-toggle__line--line2"
        d="M 20,50 H 80"
      />
      <path
        class="mega-menu-toggle__line mega-menu-toggle__line--line3"
        d="M 20,70.999954 H 80.000231 C 80.000231,70.999954 94.498839,71.182648 94.532987,33.288669 94.543142,22.019327 90.966081,18.329754 85.259173,18.331003 79.552261,18.332249 75.000211,25.000058 75.000211,25.000058 L 25.000021,74.999942"
      />
      <!-- eslint-enable -->
    </svg>
  </button>
</template>

<script setup lang="ts">
import type { MegaMenuToggleProperties } from '@/interfaces/app/general.interface';

const properties = defineProps<MegaMenuToggleProperties>();
const emit = defineEmits(['toggled']);

function onClickToggle(): void {
  emit('toggled');
}
</script>

<style lang="scss" scoped>
.mega-menu-toggle {
  display: flex;
  border: none;
  background-color: transparent;
  cursor: pointer;
  padding: 0;
  color: $color-white;
  transition: color $animation-speed;

  &:hover {
    color: $color-gray-300;
  }

  &:focus {
    color: $color-gray-400;
  }

  &:focus-visible {
    box-shadow: none;
    outline: 2px solid $color-secondary;
    outline-offset: 2px;
  }

  &__line {
    transition: stroke-dasharray 600ms cubic-bezier(0.4, 0, 0.2, 1),
      stroke-dashoffset 600ms cubic-bezier(0.4, 0, 0.2, 1);
    fill: none;
    stroke: currentColor; // stylelint-disable-line value-keyword-case
    stroke-width: 6;

    &--line1 {
      stroke-dasharray: 60 207;
      stroke-width: 6;
    }

    &--line2 {
      stroke-dasharray: 60 60;
      stroke-width: 6;
    }

    &--line3 {
      stroke-dasharray: 60 207;
      stroke-width: 6;
    }
  }

  &.toggled {
    .mega-menu-toggle__line--line1 {
      stroke-dasharray: 90 207;
      stroke-dashoffset: -134;
      stroke-width: 6;
    }

    .mega-menu-toggle__line--line2 {
      stroke-dasharray: 1 60;
      stroke-dashoffset: -30;
      stroke-width: 6;
    }

    .mega-menu-toggle__line--line3 {
      stroke-dasharray: 90 207;
      stroke-dashoffset: -134;
      stroke-width: 6;
    }
  }
}

@include desktop-up {
  .mega-menu-toggle {
    & > svg {
      width: 40px;
      height: 40px;
    }
  }
}
</style>

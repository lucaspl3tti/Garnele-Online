<template>
  <b-button
    :class="[
      'go-button',
      {
        'btn-icon': isIconBtn,
        'btn-block': block,
      },
    ]"
    :block="block"
    :disabled="disabled"
    :href="href"
    :loading="loading"
    :pill="pill"
    :pressed="pressed"
    :size="size"
    :squared="squared"
    :tag="tag"
    :to="to"
    :type="type"
    :variant="variant"
  >
    <slot />
  </b-button>
</template>

<script setup lang="ts">
import type { ButtonProperties } from '@/interfaces/components/misc.interface';
import { buttonTypes, colorVariants, sizes } from '@/consts/misc.consts';

const properties = withDefaults(defineProps<ButtonProperties>(), {
  block: false,
  disabled: false,
  href: undefined,
  isIconBtn: false,
  loading: false,
  pill: false,
  pressed: false,
  size: 'md',
  squared: false,
  tag: 'div',
  to: undefined,
  type: 'button',
  variant: 'primary',
});

checkComponentPropertyValidity(properties.size, 'size', 'button', true, sizes);
checkComponentPropertyValidity(properties.tag, 'tag', 'button', true);
checkComponentPropertyValidity(properties.type, 'type', 'button', true, buttonTypes);
checkComponentPropertyValidity(properties.variant, 'variant', 'button', true, colorVariants);
</script>

<style lang="scss">
@mixin button-variant($bg-color, $text-color) {
  border-color: $bg-color;
  background-color: $bg-color;
  color: $text-color;
}

.go-button {
  &.btn {
    @include flex(
      $justify: center,
      $align: center,
      $gap: spacing(1.5),
      $inline: true,
    );
    min-width: 150px;
    height: 50px;
    // stylelint-disable-next-line at-rule-empty-line-before
    @include border($color: $color-black, $radius: 40px);
    background-color: $color-black;
    padding: spacing(3) spacing(5);
    outline: 0;
    color: $color-white;
    font-weight: $font-weight-medium;
    transition: background-color 0.4s ease-out;

    .nuxt-icon svg,
    .nuxt-icon span {
      transition: transform 0.25s ease-in;
    }

    &:hover {
      border-color: $color-gray-800;
      background-color: $color-gray-800;
      color: $color-white;
      text-decoration: none;

      .nuxt-icon {
        svg,
        span {
          transform: scale(1.2);
        }

        &.bi-icon-arrow-right {
          svg,
          span {
            transform: translateX(spacing(2));
          }
        }
      }
    }

    &-block {
      display: flex !important;
      width: 100% !important;
    }
  }

  &.btn-primary {
    @include button-variant($color-primary, $color-white);
    transition: color $animation-speed,
      background-color $animation-speed,
      border-color $animation-speed;

    &:hover {
      @include button-variant($color-primary-400, $color-white);
    }

    &:active {
      @include button-variant($color-primary-700 !important, $color-white);
    }

    &:focus,
    &:focus-visible {
      box-shadow: 0 0 6px 3px rgba($color: $color-primary, $alpha: 80%);
      // stylelint-disable-next-line at-rule-empty-line-before
      @include button-variant($color-primary-500, $color-white);
    }
  }

  &.btn-secondary {
    @include button-variant($color-secondary, $color-white);
    transition: color $animation-speed,
      background-color $animation-speed,
      border-color $animation-speed;

    &:hover {
      @include button-variant($color-secondary-700, $color-white);
    }

    &:active {
      @include button-variant($color-secondary-400 !important, $color-white);
    }

    &:focus,
    &:focus-visible {
      box-shadow: 0 0 6px 3px rgba($color: $color-secondary-700, $alpha: 80%);
      // stylelint-disable-next-line at-rule-empty-line-before
      @include button-variant($color-secondary-500, $color-white);
    }
  }

  &.btn-light {
    @include button-variant($color-white, $color-black);
  }

  &.btn-sm {
    min-width: 120px;
    height: 40px;
    padding: spacing(1) spacing(2);
  }

  &.btn-lg {
    min-width: 170px;
    height: 60px;
  }

  &.btn-icon {
    @include flex($justify: center, $align: center);
    @include size(50px);
    min-width: 0;
    padding: spacing(1.5);

    .nuxt-icon,
    .nuxt-icon svg,
    .nuxt-icon span {
      margin-bottom: 0;
      margin-left: 0;
    }

    .nuxt-icon svg,
    .nuxt-icon span {
      transform: translateX(0) !important;
    }
  }
}
</style>

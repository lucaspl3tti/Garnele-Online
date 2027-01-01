<template>
  <b-badge
    :variant="variant"
    :class="[
      'go-badge',
      `go-badge--${variant}`,
      `go-badge--${size}`,
      {
        'badge-notification': isNotification,
        'go-badge--link': to || href,
      },
    ]"
    :to="to"
    :href="href"
  >
    <slot></slot>
  </b-badge>
</template>

<script setup lang="ts">
import type { BadgeProperties } from '@/interfaces/components/misc.interface';

import { colorVariants, sizesExtra } from '@/consts/misc.consts';

const properties = withDefaults(defineProps<BadgeProperties>(), {
  variant: 'primary',
  to: undefined,
  href: undefined,
  isNotification: false,
  size: 'xs',
});

checkComponentPropertyValidity(properties.size, 'size', 'badge', true, sizesExtra);
checkComponentPropertyValidity(properties.variant, 'variant', 'badge', true, colorVariants);
</script>

<style lang="scss">
@mixin badge-variant($bg-color, $text-color: null, $border-color: $bg-color) {
  border-color: $border-color !important;
  background-color: $bg-color !important;

  @if $text-color {
    color: $text-color !important;
  }
}

.go-badge {
  border: 1px solid transparent;
  font-size: 14px;
  font-weight: $font-weight-medium;
  transition: color $animation-speed, background-color $animation-speed;

  &--primary {
    @include badge-variant(
      rgba($color-primary-700, 0.15),
      $color-primary-700,
      rgba($color-primary-700, 0.25),
    );
  }

  &--secondary {
    @include badge-variant(
      rgba($color-secondary, 0.15),
      $color-secondary-700,
      rgba($color-secondary, 0.25),
    );
  }

  &--success {
    @include badge-variant(
      $color-success-dark,
      $color-white,
    );
  }

  &--danger {
    @include badge-variant(
      $color-danger,
      $color-white,
    );
  }

  &--warning {
    @include badge-variant(
      $color-warning,
      $color-black,
    );
  }

  &--info {
    @include badge-variant(
      $color-info,
      $color-black,
    );
  }

  &--light {
    @include badge-variant(
      $color-background,
      $color-black,
      $color-gray-200,
    );
  }

  &--dark {
    @include badge-variant(
      rgba($color-black, 0.2),
      $color-black,
      rgba($color-black, 0.2),
    );
  }

  &--xs {
    padding: spacing(1.5) spacing(2.5);
  }

  &--sm {
    padding: spacing(2.5) spacing(3.5);
  }

  &--md {
    border-width: 2px;
    padding: spacing(3) spacing(6);
    font-size: 16px;
  }

  &--lg {
    border-width: 2px;
    padding: spacing(4) spacing(7);
    font-size: 16px;
  }

  &--xl {
    border-width: 3px;
    padding: spacing(5) spacing(9);
    font-size: 18px;
  }
}

.go-badge--link {
  &.go-badge {
    &--primary {
      &:hover {
        @include badge-variant(
          color.adjust($color-primary-700, $lightness: 10%),
        );
      }
    }

    &--secondary {
      &:hover {
        @include badge-variant(
          rgba($color-secondary, 0.25),
          $color-secondary-700,
          rgba($color-secondary, 0.35),
        );
      }
    }

    &--success {
      &:hover {
        @include badge-variant(
          color.adjust($color-success-dark, $lightness: -10%),
        );
      }
    }

    &--danger {
      &:hover {
        @include badge-variant(
          color.adjust($color-danger, $lightness: -10%),
        );
      }
    }

    &--warning {
      &:hover {
        @include badge-variant(
          color.adjust($color-warning, $lightness: 10%),
        );
      }
    }

    &--info {
      &:hover {
        @include badge-variant(
          color.adjust($color-info, $lightness: 10%),
        );
      }
    }

    &--light {
      &:hover {
        background-color: $color-gray-300;
      }
    }

    &--dark {
      &:hover {
        @include badge-variant(
          color.adjust($color-black, $lightness: 10%),
        );
      }
    }
  }
}

.badge-notification {
  left: 96% !important;
}
</style>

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

/* eslint-disable max-len */
checkComponentPropertyValidity(properties.size, 'size', 'badge', true, sizesExtra);
checkComponentPropertyValidity(properties.variant, 'variant', 'badge', true, colorVariants);
/* eslint-enable max-len */
</script>

<style lang="scss">
@mixin badgeVariant($bg-color, $text-color: null, $border-color: $bg-color) {
  border-color: $bg-color;
  background-color: $bg-color;

  @if $text-color {
    color: $text-color;
  }
}

.go-badge {
  border: 1px solid transparent;
  font-size: 14px;
  font-weight: $font-weight-normal;
  transition: color $animation-speed, background-color $animation-speed;

  &--primary {
    @include badgeVariant(
      $color-primary-700 !important,
      $color-white !important,
    );
  }

  &--secondary {
    @include badgeVariant(
      $color-secondary !important,
      $color-white !important,
    );
  }

  &--success {
    @include badgeVariant(
      $color-success-dark !important,
      $color-white !important,
    );
  }

  &--danger {
    @include badgeVariant(
      $color-danger !important,
      $color-white !important,
    );
  }

  &--warning {
    @include badgeVariant(
      $color-warning !important,
      $color-black !important,
    );
  }

  &--info {
    @include badgeVariant(
      $color-info !important,
      $color-black !important,
    );
  }

  &--light {
    @include badgeVariant(
      $color-white !important,
      $color-black !important,
      $color-black !important,
    );
  }

  &--dark {
    @include badgeVariant(
      $color-black !important,
      $color-white !important,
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
        @include badgeVariant(
          color.adjust($color-primary-700, $lightness: 10%) !important,
        );
      }
    }

    &--secondary {
      &:hover {
        @include badgeVariant(
          color.adjust($color-secondary, $lightness: -10%) !important,
        );
      }
    }

    &--success {
      &:hover {
        @include badgeVariant(
          color.adjust($color-success-dark, $lightness: -10%) !important,
        );
      }
    }

    &--danger {
      &:hover {
        @include badgeVariant(
          color.adjust($color-danger, $lightness: -10%) !important,
        );
      }
    }

    &--warning {
      &:hover {
        @include badgeVariant(
          color.adjust($color-warning, $lightness: 10%) !important,
        );
      }
    }

    &--info {
      &:hover {
        @include badgeVariant(
          color.adjust($color-info, $lightness: 10%) !important,
        );
      }
    }

    &--light {
      &:hover {
        background-color: $color-gray-300 !important;
      }
    }

    &--dark {
      &:hover {
        @include badgeVariant(
          color.adjust($color-black, $lightness: 10%) !important,
        );
      }
    }
  }
}

.badge-notification {
  left: 96% !important;
}
</style>

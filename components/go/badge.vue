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
    :to="to ? to : null"
    :href="href ? href : null"
  >
    <slot></slot>
  </b-badge>
</template>

<script setup>
// eslint-disable-next-line
const properties = defineProps({
  variant: {
    type: String,
    required: true,
    validator: (value) => {
      return [
        'primary',
        'secondary',
        'success',
        'danger',
        'warning',
        'info',
        'light',
        'dark',
      ].includes(value)
    },
  },

  to: {
    type: String,
    default: null,
  },

  href: {
    type: String,
    default: null,
  },

  isNotification: {
    type: Boolean,
    default: false,
  },

  size: {
    type: String,
    default: 'xs',
    validator: (value) => {
      return ['xs', 'sm', 'md', 'lg', 'xl'].includes(value)
    },
  },
})

// eslint-disable-next-line
function placeholder() {}
</script>

<style lang="scss">
.go-badge {
  border: 1px solid transparent;
  font-weight: $font-weight-normal;
  font-size: 14px;
  transition: color $animation-speed, background-color $animation-speed;

  &--primary {
    border-color: $color-primary-700;
    background-color: $color-primary-700 !important;
    color: $color-white !important;
  }

  &--secondary {
    border-color: $color-secondary;
    background-color: $color-secondary !important;
    color: $color-white !important;
  }

  &--success {
    border-color: $color-success-dark;
    background-color: $color-success-dark !important;
    color: $color-white !important;
  }

  &--danger {
    border-color: $color-danger;
    background-color: $color-danger !important;
    color: $color-white !important;
  }

  &--warning {
    border-color: $color-warning;
    background-color: $color-warning !important;
    color: $color-black !important;
  }

  &--info {
    border-color: $color-info;
    background-color: $color-info !important;
    color: $color-black !important;
  }

  &--light {
    border-color: $color-black;
    background-color: $color-white !important;
    color: $color-black !important;
  }

  &--dark {
    border-color: $color-black;
    background-color: $color-black !important;
    color: $color-white !important;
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
        border-color: lighten($color-primary-700, 10%);
        background-color: lighten($color-primary-700, 10%) !important;
      }
    }

    &--secondary {
      &:hover {
        border-color: darken($color-secondary, 10%);
        background-color: darken($color-secondary, 10%) !important;
      }
    }

    &--success {
      &:hover {
        border-color: darken($color-success-dark, 10%);
        background-color: darken($color-success-dark, 10%) !important;
      }
    }

    &--danger {
      &:hover {
        border-color: darken($color-danger, 10%);
        background-color: darken($color-danger, 10%) !important;
      }
    }

    &--warning {
      &:hover {
        border-color: lighten($color-warning, 10%);
        background-color: lighten($color-warning, 10%) !important;
      }
    }

    &--info {
      &:hover {
        border-color: lighten($color-info, 10%);
        background-color: lighten($color-info, 10%) !important;
      }
    }

    &--light {
      &:hover {
        background-color: $color-gray-300 !important;
      }
    }

    &--dark {
      &:hover {
        border-color: lighten($color-black, 10%);
        background-color: lighten($color-black, 10%) !important;
      }
    }
  }
}

.badge-notification {
  left: 96% !important;
}
</style>

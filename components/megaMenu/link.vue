<template>
  <nuxt-link class="nav-menu__link" :to="target" @click="onClickNavLink">
    <span class="hover-underline">
      {{ title }}
    </span>
    <go-icon name="arrow-right" pack="bi" size="20" />
  </nuxt-link>
</template>

<script setup>
// eslint-disable-next-line
const properties = defineProps({
  target: {
    type: String,
    default: '',
    required: true,
  },

  title: {
    type: String,
    default: '',
    required: true,
  },
})

const emit = defineEmits(['link-click'])

function onClickNavLink() {
  emit('link-click')
}
</script>

<style lang="scss" scoped>
.nav-menu__link {
  color: $color-white;

  &:hover {
    color: $color-gray-300;
  }

  &--toggle {
    cursor: pointer;

    .icon,
    .bi {
      transform: rotate(0);
      transition: transform 0.4s;
    }

    &.toggled {
      .icon,
      .bi {
        transform: rotate(180deg);
      }
    }
  }

  .hover-underline {
    &::after {
      background-color: $color-gray-300;
    }
  }
}
</style>

<template>
  <NuxtLink class="nav-menu__link" :to="target" @click="onClickNavLink">
    <span class="hover-underline">
      {{ title }}
    </span>
    <Icon
      name="bi:arrow-right"
      size="24"
      color="currentColor"
      class="bi-arrow-right"
    />
  </NuxtLink>
</template>

<script>
export default {
  props: {
    target: {
      type: String,
      default: '',
    },

    title: {
      type: String,
      default: '',
    },
  },

  emits: ['link-click'],

  methods: {
    onClickNavLink() {
      this.$emit('link-click')
    },
  },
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

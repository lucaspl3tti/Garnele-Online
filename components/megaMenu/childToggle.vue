<template>
  <div
    class="nav-menu__link nav-menu__link--toggle"
    @click="(event) => onClickChildToggle(event)"
  >
    <span class="toggle-text hover-underline">
      {{ title }}
    </span>
    <go-icon name="chevron-down" pack="bi" size="24" />
  </div>
</template>

<script setup>
// eslint-disable-next-line
const properties = defineProps({
  title: {
    type: String,
    default: '',
    required: true,
  },
})

const emit = defineEmits(['child-toggled'])

function onClickChildToggle(event) {
  emit('child-toggled', event)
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
  }

  .hover-underline {
    &::after {
      background-color: $color-gray-300;
    }
  }
}
</style>

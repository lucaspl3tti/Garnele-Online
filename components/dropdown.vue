<template>
  <b-dropdown :id="`dropdown-${id}`" variant="primary">
    <template #button-content>
      Sortieren nach: {{ this.activeItem?.value }}

      <Icon
        name="bi:chevron-down"
        size="20"
        color="currentColor"
        class="bi-arrow-right"
      />
    </template>

    <b-dropdown-item
      v-for="(item, index) in dropdownItems"
      :key="index"
      @click="onClickDropdownItem(index)"
    >
      {{ item?.value }}
    </b-dropdown-item>
  </b-dropdown>
</template>

<script>
export default {
  props: {
    id: {
      type: String,
      default: '',
      required: true,
    },

    dropdownItems: {
      type: Array,
      default: () => [],
      required: true,
    },
  },

  emits: ['dropdown-change'],

  data() {
    return {
      activeItem: {},
    }
  },

  created () {
    this.activeItem = this.dropdownItems[0]
  },

  methods: {
    onClickDropdownItem(index) {
      this.activeItem = this.dropdownItems[index]
      this.$emit('dropdown-change', index)
    }
  },
}
</script>

<style lang="scss">
.btn.dropdown-toggle {
  .icon {
    margin-left: spacing(1);
    transform: rotate(0);
    transition: transform $animation-speed;
  }

  &.show {
    border-color: $color-secondary-400;
    background-color: $color-secondary-400;

    .icon {
      transform: rotate(180deg);
    }

    &:focus,
    &:focus-visible {
      border-color: $color-secondary-500;
      background-color: $color-secondary-500;
      color: $color-white;
      box-shadow: 0px 0px 6px 3px rgba($color: $color-secondary-700, $alpha: 0.8);
    }
  }

  &::after {
    display: none;
  }
}
</style>

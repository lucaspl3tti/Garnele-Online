<template>
  <div ref="dropdown" class="go-dropdown">
    <b-button
      :id="id"
      :variant="variant"
      :size="size"
      :class="['dropdown-toggle', 'go-dropdown__toggle', ...buttonClasses]"
      @click="onDropdownToggleClick"
    >
      <slot name="button-text">
        {{ toggleText }}
      </slot>

      <icon
        name="bi:chevron-down"
        size="20"
        color="currentColor"
        class="bi-arrow-right"
      />
    </b-button>
    <ul
      ref="dropdownMenu"
      :class="['dropdown-menu', 'go-dropdown__menu', ...dropdownMenuClasses]"
      :aria-labelledby="id"
      :role="dropdownRole"
    >
      <slot name="dropdown-menu">
        <b-dropdown-item
          v-for="(item, index) in dropdownItems"
          :key="index"
          @click="onClickDropdownItem(index)"
        >
          {{ item?.value }}
        </b-dropdown-item>
      </slot>
    </ul>
  </div>
</template>

<script setup>
const properties = defineProps({
  id: {
    type: String,
    default: '',
    required: true,
  },

  variant: {
    type: String,
    default: 'primary',
    validator: (value) => {
      return ['primary', 'secondary'].includes(value)
    },
  },

  size: {
    type: String,
    default: 'md',
    validator: (value) => {
      return ['sm', 'md', 'lg'].includes(value)
    },
  },

  buttonClasses: {
    type: Array,
    default: () => [],
  },

  toggleText: {
    type: String,
    default: 'Toggle dropdown',
  },

  dropdownMenuClasses: {
    type: Array,
    default: () => [],
  },

  dropdownRole: {
    type: String,
    default: 'menu',
  },

  dropdownItems: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['dropdown-item-click'])

const dropdown = ref('')
const dropdownMenu = ref('')
const isOpen = ref(false)

const options = {
  classes: {
    show: 'show',
  },
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})

function onDropdownToggleClick() {
  openDropdown()
}

function handleClickOutside(event) {
  if (!dropdown.value.contains(event.target) && isOpen.value) {
    closeDropdown()
  }
}

function openDropdown() {
  const { classes } = options
  const toggle = dropdown.value.querySelector('.go-dropdown__toggle')
  const menu = dropdownMenu.value

  toggle.classList.toggle(classes.show)
  menu.classList.toggle(classes.show)

  isOpen.value = !isOpen.value
}

function closeDropdown() {
  const { classes } = options
  const toggle = dropdown.value.querySelector('.go-dropdown__toggle')
  const menu = dropdownMenu.value

  toggle.classList.remove(classes.show)
  menu.classList.remove(classes.show)

  isOpen.value = false
}

function onClickDropdownItem(index) {
  closeDropdown()
  emit('dropdown-item-click', index)
}
</script>

<style lang="scss">
.go-dropdown {
  display: inline-block;

  .btn.dropdown-toggle {
    .icon {
      margin-left: spacing(1);
      transform: rotate(0);
      transition: transform $animation-speed;
    }

    &.show {
      border-color: $color-primary-700;
      background-color: $color-primary-700;

      .icon {
        transform: rotate(180deg);
      }

      &:focus,
      &:focus-visible {
        border-color: $color-primary-500;
        background-color: $color-primary-500;
        color: $color-white;
        box-shadow: 0px 0px 6px 3px rgba($color: $color-primary, $alpha: 0.8);
      }
    }

    &::after {
      display: none;
    }
  }

  .dropdown-item {
    &:active {
      background-color: $color-primary-700;
    }
  }
}
</style>

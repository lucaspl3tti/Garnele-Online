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
        <span class="btn-text">
          {{ buttonText }}
        </span>
      </slot>

      <slot name="button-icon">
        <go-icon
          :name="buttonIcon.name"
          :pack="buttonIcon.pack"
          :size="buttonIconSize"
        />
      </slot>
    </b-button>
    <ul
      ref="dropdownMenu"
      :class="[
        'dropdown-menu',
        'go-dropdown__menu',
        !dropdownShowActiveItem ? 'dropdown-menu--hide-active' : '',
        ...dropdownMenuClasses,
      ]"
      :aria-labelledby="id"
      :role="dropdownRole"
    >
      <slot name="dropdown-menu">
        <b-dropdown-item
          v-for="(item, index) in dropdownItems"
          :key="index"
          :active="isActiveItem.key === item.key"
          @click="onClickDropdownItem(index, item.key)"
        >
          <slot :name="`dropdown-menu-item-${item.key}`">
            <slot :name="item.key">
              <go-icon
                v-if="item.icon"
                :name="item.icon.name"
                :pack="item.icon.pack"
                :size="dropdownIconSize"
                has-no-margin
              />
              {{ item?.value }}
            </slot>
          </slot>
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

  buttonText: {
    type: String,
    default: 'Toggle dropdown',
  },

  buttonIcon: {
    type: Object,
    default: () => ({
      name: 'chevron-down',
      pack: 'bi',
    }),
  },

  buttonIconSize: {
    type: [String, Number],
    default: '20',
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

  dropdownShowActiveItem: {
    type: Boolean,
    default: true,
  },

  dropdownIconSize: {
    type: [String, Number],
    default: '20',
  },
})

const emit = defineEmits(['dropdown-item-click'])

const dropdown = ref('')
const dropdownMenu = ref('')
const isOpen = ref(false)
const isActiveItem = ref(properties.dropdownItems[0])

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

function onClickDropdownItem(index, key) {
  if (properties.dropdownShowActiveItem && isActiveItem.value.key === key) {
    return
  }

  isActiveItem.value = properties.dropdownItems[index]

  closeDropdown()
  emit('dropdown-item-click', index)
}
</script>

<style lang="scss">
.go-dropdown {
  position: relative;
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

  .dropdown-menu {
    width: 100%;
    min-width: 0;
    z-index: $z-fixed - 10;

    &--hide-active {
      .dropdown-item {
        &:active,
        &.active {
          background-color: transparent;
          color: $color-black;
          cursor: pointer;

          &:hover {
            background-color: $color-secondary;
            color: $color-white;
            cursor: pointer;
          }
        }
      }
    }

    &.show {
      display: grid;
      gap: spacing(1);
    }
  }

  .dropdown-item {
    transition: background-color 0.33s, color 0.33s;

    .nuxt-icon {
      margin-right: spacing(1) !important;
    }

    &:hover {
      background-color: $color-secondary;
      color: $color-white;
      cursor: pointer;
    }

    &:active,
    &.active {
      background-color: $color-primary-700;
      color: $color-white;
      cursor: default;

      &:hover {
        background-color: $color-primary-700;
        color: $color-white;
        cursor: default;
      }
    }
  }
}
</style>

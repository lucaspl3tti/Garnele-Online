<template>
  <div ref="dropdown" class="go-dropdown">
    <go-button
      :id="id"
      :variant="variant"
      :size="size"
      :class="[
        'dropdown-toggle',
        'go-dropdown__toggle',
        { show: isOpen },
        ...buttonClasses,
      ]"
      :aria-label="buttonText"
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
    </go-button>

    <transition>
      <ul
        v-show="isOpen"
        ref="dropdownMenu"
        :class="[
          'dropdown-menu',
          'go-dropdown__menu',
          { 'dropdown-menu--hide-active': !dropdownShowActiveItem },
          ...dropdownMenuClasses,
        ]"
        :aria-labelledby="id"
        :role="dropdownRole"
      >
        <slot name="dropdown-menu">
          <b-dropdown-item
            v-for="(item, index) in dropdownItems"
            :key="index"
            :active="
              dropdownShowActiveItem &&
              isActiveItem &&
              isActiveItem.key === item.key
            "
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
    </transition>
  </div>
</template>

<script setup lang="ts">
import type {
  DropdownProperties,
  DropdownItem,
} from '@/interfaces/components/misc.interface';

const properties = withDefaults(defineProps<DropdownProperties>(), {
  id: undefined,
  variant: 'primary',
  size: 'md',
  buttonClasses: () => [],
  buttonText: 'Toggle dropdown',
  buttonIcon: () => ({ name: 'chevron-down', pack: 'bi' }),
  buttonIconSize: '20',
  dropdownMenuClasses: () => [],
  dropdownRole: 'menu',
  dropdownItems: undefined,
  dropdownShowActiveItem: true,
  dropdownIconSize: '20',
});

checkComponentPropertyValidity(properties.id, 'id', 'dropdown', true);

const emit = defineEmits(['dropdown-item-click']);

const dropdown = ref();
const dropdownMenu = ref();
const isOpen = ref(false);
const isActiveItem: Ref<DropdownItem|undefined> = ref(
  properties.dropdownShowActiveItem && properties.dropdownItems
    ? properties.dropdownItems[0]
    : undefined,
);

onMounted(() => {
  onClickOutside(dropdown, () => handleClickOutside());
});

function onDropdownToggleClick(): void {
  toggleDropdown();
}

function handleClickOutside(): void {
  closeDropdown();
}

function toggleDropdown(): void {
  isOpen.value = !isOpen.value;
}

function closeDropdown(): void {
  isOpen.value = false;
}

function onClickDropdownItem(index: number, key: string): void {
  if (
    properties.dropdownShowActiveItem &&
    isActiveItem.value &&
    isActiveItem.value.key === key
  ) {
    return;
  }

  // eslint-disable-next-line max-len
  isActiveItem.value = properties.dropdownShowActiveItem && properties.dropdownItems
    ? properties.dropdownItems[index]
    : undefined;

  closeDropdown();
  emit('dropdown-item-click', index);
}
</script>

<style lang="scss">
.go-dropdown {
  position: relative;
  display: inline-block;

  .btn.dropdown-toggle {
    &:hover {
      .nuxt-icon svg,
      .nuxt-icon span {
        transform: translateX(0);
      }
    }

    &.show {
      border-color: $color-primary-700;
      background-color: $color-primary-700;

      .nuxt-icon svg,
      .nuxt-icon span {
        transform: rotate(180deg);
      }

      &:focus,
      &:focus-visible {
        box-shadow: 0 0 6px 3px rgba($color: $color-primary, $alpha: 0.8);
        border-color: $color-primary-500;
        background-color: $color-primary-500;
        color: $color-white;
      }
    }

    &::after {
      display: none;
    }
  }

  .dropdown-menu {
    z-index: $z-fixed - 10;
    display: block;
    width: 100%;
    min-width: 0;
    border-radius: 0;
    padding: 0;
    transition: opacity $animation-speed !important;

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

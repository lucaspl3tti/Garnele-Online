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

    <transition name="dropdown">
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
  initialActiveIndex: 0,
});

checkComponentPropertyValidity(properties.id, 'id', 'dropdown', true);

const emit = defineEmits(['dropdown-item-click']);

const dropdown = ref();
const dropdownMenu = ref();
const isOpen = ref(false);
const isActiveItem: Ref<DropdownItem|undefined> = ref(
  properties.dropdownShowActiveItem && properties.dropdownItems
    ? properties.dropdownItems[properties.initialActiveIndex ?? 0]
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
      box-shadow: 0 4px 12px rgba($color: $color-primary, $alpha: 25%);
      border-color: $color-primary-700;
      background-color: $color-primary-700;

      .nuxt-icon svg,
      .nuxt-icon span {
        transform: rotate(180deg);
      }

      &:focus,
      &:focus-visible {
        box-shadow: 0 0 6px 3px rgba($color: $color-primary, $alpha: 80%);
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
    margin-top: spacing(2);
    box-shadow:
      0 8px 24px rgba($color: $color-black, $alpha: 10%),
      0 2px 6px rgba($color: $color-black, $alpha: 6%);
    border: 1px solid rgba($color-gray-150, 0.7);
    border-radius: 10px;
    background-color: $color-white;
    padding: spacing(2);
    overflow: hidden;

    &--hide-active {
      .dropdown-item {
        &:active,
        &.active {
          background-color: transparent;
          color: $color-black;
          cursor: pointer;

          &:hover {
            background-color: rgba($color-secondary, 0.1);
            color: $color-secondary-700;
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
    border-radius: 6px;
    padding: spacing(2.5) spacing(3);
    transition: background-color 0.2s ease-out, color 0.2s ease-out;

    .nuxt-icon {
      margin-right: spacing(1) !important;
    }

    &:hover {
      background-color: rgba($color-secondary, 0.1);
      color: $color-secondary-700;
      cursor: pointer;
    }

    &:active,
    &.active {
      background-color: rgba($color-primary, 0.12);
      color: $color-primary-700;
      cursor: default;

      &:hover {
        background-color: rgba($color-primary, 0.12);
        color: $color-primary-700;
        cursor: default;
      }
    }
  }

  .dropdown-enter-active {
    transition: opacity 0.2s ease-out, transform 0.2s ease-out;
  }

  .dropdown-leave-active {
    transition: opacity 0.15s ease-in, transform 0.15s ease-in;
  }

  .dropdown-enter-from,
  .dropdown-leave-to {
    opacity: 0;
    transform: translateY(-6px);
  }

  @media (prefers-reduced-motion: reduce) {
    .dropdown-enter-active,
    .dropdown-leave-active {
      transition: opacity 0.15s ease-out;
    }

    .dropdown-enter-from,
    .dropdown-leave-to {
      transform: none;
    }
  }
}
</style>

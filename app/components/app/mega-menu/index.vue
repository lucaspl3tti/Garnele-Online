<template>
  <div ref="menu" class="mega-menu__menu nav-menu">
    <div v-if="!error" class="nav-menu__list-wrapper">
      <ul class="nav-menu__list">
        <app-mega-menu-item
          v-for="(menuItem, itemIndex) in menuItems"
          :id="`menuItem-${menuItem?.id}`"
          :key="itemIndex"
          :menu-item="menuItem"
          :level="0"
          @link-click="onClickNavLink"
        />
      </ul>
    </div>

    <div v-else class="nav-menu__error">
      Menu not found
    </div>
  </div>
</template>

<script setup lang="ts">
import type { MegaMenuNavItem } from '@/interfaces/app/general.interface';
import type { NavItem } from '@/interfaces/api/api.interface';

import { Utilities } from '/helpers/helper//utilities.helper';

const emit = defineEmits(['menu-item-clicked']);

const { apiBase } = useRuntimeConfig().public;
const menu = ref();
const items: MegaMenuNavItem[] = [];
const menuItems: Ref<MegaMenuNavItem[]> = ref([]);
const error = ref(false);

const menuData: NavItem[] = await $fetch(`${apiBase}/custom/wp-menu/5`);
await handleResponseData(menuData);

function handleResponseData(data: NavItem[]): void {
  if (!data || data.length === 0) {
    error.value = true;
    return;
  }

  error.value = false;

  Utilities.iterate(data, (menuItem: NavItem) => {
    handleMenuItemData(menuItem);
  });

  menuItems.value = [...items];
}

function handleMenuItemData(menuItem: NavItem): void {
  const { ID, menu_item_parent, menu_order, title, url } = menuItem;
  let path = url.replace('https://backend.garnele-online.de', '');

  if (Utilities.isEmpty(path)) {
    console.error(`Path of menu item with ID "${ID}" is empty, so it can not be added it to the menu.`); // eslint-disable-line no-console, max-len
    return;
  }

  if (path === '/home/') {
    path = '/';
  }

  // check if slug contains category
  const containsCategorySlug = path.match(/\/category\//);
  if (containsCategorySlug) {
    return;
  }

  const item = {
    id: ID,
    parent: menu_item_parent,
    order: menu_order,
    title,
    slug: path,
    childs: [],
    meta: { ...menuItem },
  };

  if (item.parent != '0') {
    return addItemToParent(item);
  }

  addItemToList(item);
}

function addItemToList(item: MegaMenuNavItem): void {
  items.push(item);
}

function addItemToParent(item: MegaMenuNavItem): void {
  let parentId = null;

  items.forEach((menuItem, index) => {
    if (menuItem.id != item.parent) {
      return;
    }

    parentId = index;
  });

  if (!parentId) {
    items.forEach((menuItem) => {
      menuItem.childs.forEach((child) => {
        if (child.id != item.parent) {
          return;
        }

        child.childs = [...child.childs, item];
      });
    });

    return;
  }

  items[parentId].childs = [...items[parentId].childs, item];
}

function onClickNavLink(): void {
  emit('menu-item-clicked');
}
</script>

<style lang="scss">
.nav-menu {
  height: 100%;

  &__list-wrapper {
    height: 100%;
    padding: spacing(8);
    overflow: auto;
  }

  &__list,
  &__child-list {
    display: grid;
    margin: 0;
    padding: 0;
    color: $color-white;
    font-size: 18px;
    list-style: none;
  }

  &__list {
    gap: spacing(4);
  }

  &__child-list {
    gap: spacing(3);
    max-height: 2000px;
    padding-top: spacing(1);
    padding-left: spacing(5);
    transition: max-height 0.4s ease-in;

    &.hidden {
      pointer-events: none;
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.4s ease-out;

      .nav-menu__item--child {
        pointer-events: none;
        opacity: 0;
      }
    }

    &--childs {
      gap: spacing(2);
      padding-left: spacing(6);
    }
  }

  &__item {
    &--child {
      opacity: 1;
      transition: opacity $animation-speed ease-out;
    }
  }

  &__error {
    padding: spacing(4);
    color: $color-error;
  }
}

@include tablet-only {
  .nav-menu {
    &__list,
    &__child-list {
      font-size: 20px;
    }
  }
}

@include desktop-up {
  .nav-menu {
    &__list-wrapper {
      padding: 65px 40px 40px;
    }
  }
}
</style>

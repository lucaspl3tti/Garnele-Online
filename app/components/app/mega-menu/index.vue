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
import type { GetWpMenuQuery } from '#gql';
import type { MegaMenuNavItem } from '@/interfaces/app/general.interface';
import type { GraphQLMenuItem } from '@/interfaces/api/graphql.interface';

import { ObjectAccess } from '@helper/object-access.helper';
import { Utilities } from '@/helpers/helper/utilities.helper';

const emit = defineEmits(['menu-item-clicked']);

const runtimeConfig = useRuntimeConfig();
const { wordpressUrl } = runtimeConfig.public;
const menu = ref();
const items: MegaMenuNavItem[] = [];
const menuItems: Ref<MegaMenuNavItem[]> = ref([]);
const error = ref(false);

const menuData = await GqlGetWpMenu({ id: '5' });
await handleResponseData(menuData);

function handleResponseData(response: GetWpMenuQuery): void {
  const data = transformGraphQLResponse(response);
  const { menu } = data;

  if (!menu || ObjectAccess.length(menu) === 0) {
    error.value = true;
    return;
  }

  error.value = false;

  Utilities.iterate(menu?.menuItems, (menuItem: GraphQLMenuItem) => {
    const item = handleMenuItemData(menuItem);

    if (item) {
      items.push(item);
    }
  });

  menuItems.value = [...items];
}

function handleMenuItemData(menuItem: GraphQLMenuItem): MegaMenuNavItem|null {
  const {
    databaseId: id,
    parentDatabaseId: parent,
    order,
    label,
    path,
    title,
  } = menuItem;

  if (Utilities.isEmpty(path)) {
    console.error(`Path of menu item with ID "${id}" is empty, so it can not be added it to the menu.`); // eslint-disable-line max-len
    return null;
  }

  // format slug
  let slug = path!.replace(wordpressUrl, '');
  slug = path!.replace('/articles/', '/beitraege/');

  if (slug === '/home/') {
    slug = '/';
  }

  // check if slug contains category
  const containsCategorySlug = slug.match(/\/category\//);
  if (containsCategorySlug) {
    return null;
  }

  // handle child data
  const childs: MegaMenuNavItem[] = [];

  if (menuItem.childItems && menuItem.childItems.length > 0) {
    Utilities.iterate(menuItem.childItems, (child: GraphQLMenuItem) => {
      const childItem = handleMenuItemData(child);

      if (childItem) {
        childs.push(childItem);
      }
    });
  }

  const item: MegaMenuNavItem = {
    id: id || '',
    parent: parent || 0,
    order: order || 0,
    title: title ? title : (label || ''),
    slug,
    childs,
    meta: { ...menuItem },
  };

  return item;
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
    gap: spacing(3);
  }

  &__child-list {
    gap: spacing(3);
    max-height: 2000px;
    margin-top: spacing(1);
    margin-left: spacing(1);
    border-left: 2px solid rgba($color-white, 0.4);
    padding-top: spacing(1);
    padding-left: spacing(4);
    transition:
      max-height 0.4s ease-in,
      padding 0.4s ease-in,
      margin 0.4s ease-in,
      border-left-color 0.4s ease-in;

    &.hidden {
      pointer-events: none;
      max-height: 0;
      margin-top: 0;
      border-left-color: transparent;
      padding-top: 0;
      overflow: hidden;
      transition:
        max-height 0.4s ease-in,
        padding 0.4s ease-in,
        margin 0.4s ease-in,
        border-left-color 0.4s ease-in;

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
      font-size: 15px;
      transition: opacity $animation-speed ease-out;

      .nav-menu__link {
        color: rgba($color-white, 0.72);

        &:hover {
          color: $color-white;
        }
      }
    }
  }

  &__link {
    .go-icon-wrapper {
      transition:
        opacity $animation-speed,
        transform $animation-speed;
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

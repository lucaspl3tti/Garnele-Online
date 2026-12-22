<template>
  <div ref="menu" class="mega-menu__menu">
    <TransitionGroup
      v-if="!error"
      tag="div"
      name="mega-panel"
      class="mega-menu__panels-wrapper"
    >
      <app-mega-menu-panel
        v-for="(panelData, index) in allPanels"
        :key="index"
        :items="panelData"
        :level="index + 1"
        :panel-index="index"
        :parent-item="index > 0 ? levelStack[index - 1] : null"
        :active-child-id="levelStack[index] ? String(levelStack[index].id) : null"
        :current-mobile-panel-index="currentMobilePanelIndex"
        @select="onSelectItem($event, index)"
        @back="goBack"
        @link-click="onLinkClick"
      />
    </TransitionGroup>

    <div v-else class="mega-menu__error">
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
import { NativeEventEmitter } from '@/helpers/helper/event-emitter.helper';

const emit = defineEmits(['menu-item-clicked']);

const runtimeConfig = useRuntimeConfig();
const { wordpressUrl } = runtimeConfig.public;
const menu = ref();
const items: MegaMenuNavItem[] = [];
const menuItems: Ref<MegaMenuNavItem[]> = ref([]);
const error = ref(false);
const levelStack = ref<MegaMenuNavItem[]>([]);

let emitter: InstanceType<typeof NativeEventEmitter>;

const allPanels = computed<MegaMenuNavItem[][]>(() => {
  const panels: MegaMenuNavItem[][] = [menuItems.value];
  for (const item of levelStack.value) {
    panels.push(item.childs);
  }
  return panels;
});

const currentMobilePanelIndex = computed(() => levelStack.value.length);

const menuData = await GqlGetWpMenu({ id: '5' });
await handleResponseData(menuData);

onMounted(() => {
  emitter = new NativeEventEmitter();
  emitter.subscribe('close-all-menu-item-childs', () => {
    levelStack.value = [];
  });
});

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

function onSelectItem(item: MegaMenuNavItem, fromPanelIndex: number): void {
  const currentlySelected = levelStack.value[fromPanelIndex];
  levelStack.value = levelStack.value.slice(0, fromPanelIndex);
  if (String(currentlySelected?.id) !== String(item.id)) {
    levelStack.value.push(item);
  }
}

function goBack(): void {
  levelStack.value.pop();
}

function onLinkClick(): void {
  emit('menu-item-clicked');
}
</script>

<style lang="scss">
.mega-menu {
  &__menu {
    height: 100%;
  }

  &__error {
    padding: spacing(4);
    color: $color-error;
  }
}
</style>

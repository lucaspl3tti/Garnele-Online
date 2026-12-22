<template>
  <li
    :id="id"
    :class="['nav-menu__item', { 'nav-menu__item--child': isChild }]"
  >
    <app-mega-menu-link
      v-if="menuItem?.childs.length === 0"
      :target="menuItem?.slug"
      :title="menuItem?.title"
      @link-click="onClickMegaMenuLink"
    />

    <app-mega-menu-child-toggle
      v-else
      :title="menuItem?.title"
      :toggled="childListToggled"
      @child-toggled="onToggleChild"
    />

    <ul
      v-if="menuItem?.childs.length > 0"
      :class="['nav-menu__child-list', { hidden: !childListToggled }]"
      :inert="!childListToggled"
    >
      <li
        :id="`menuChildItem-level-${level + 1}-${menuItem?.id}`"
        class="nav-menu__item nav-menu__item--child"
        @click="onClickMegaMenuLink"
      >
        <app-mega-menu-link :target="menuItem?.slug" title="Übersicht" />
      </li>

      <app-mega-menu-item
        v-for="(child, index) in menuItem.childs"
        :id="`menuChildItem-level-${level + 1}-${menuItem?.id}`"
         :key="index"
        :menu-item="child"
        is-child
        :parent-is-toggled="childListToggled"
        :level="level + 1"
        @link-click="onClickMegaMenuLink"
      />
    </ul>
  </li>
</template>

<script setup lang="ts">
import type {
  MegaMenuItemProperties,
  MegaMenuItemChildToggleEventDetails,
} from '@/interfaces/app/general.interface';

import { NativeEventEmitter } from '@/helpers/helper/event-emitter.helper';

const properties = withDefaults(defineProps<MegaMenuItemProperties>(), {
  id: undefined,
  level: undefined,
  menuItem: undefined,
  isChild: false,
  parentIsToggled: false,
});

checkComponentPropertyValidity(
  properties.menuItem,
  'menu-item',
  'app-mega-menu-item',
  true,
);

const emit = defineEmits(['link-click']);

let emitter: InstanceType<typeof NativeEventEmitter>;
const childListToggled = ref(false);

onMounted(() => {
  emitter = new NativeEventEmitter();

  emitter.subscribe(
    'toggled-menu-item-child-list',
    (event: CustomEvent<MegaMenuItemChildToggleEventDetails>) => {
      if (event.detail.level !== properties.level) {
        return;
      }

      if (event.detail.menuItemId === properties.menuItem?.id) {
        return;
      }

      childListToggled.value = false;
    },
  );

  emitter.subscribe('close-all-menu-item-childs', () => {
    childListToggled.value = false;
  });
});

watch(() => properties.parentIsToggled, () => {
  if (!properties.parentIsToggled) {
    childListToggled.value = false;
  }
});

function onClickMegaMenuLink(event: MouseEvent) {
  emit('link-click', event);
}
function onToggleChild(event: MouseEvent) {
  childListToggled.value = !childListToggled.value;

  const eventDetails: MegaMenuItemChildToggleEventDetails = {
    event,
    menuItemId: properties.menuItem?.id,
    level: properties.level,
  };

  emitter.publish('toggled-menu-item-child-list', eventDetails);
}
</script>

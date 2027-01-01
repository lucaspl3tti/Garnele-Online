<template>
  <div :class="['mega-menu__panel', `mega-menu__panel--level-${level}`]">
    <button
      v-if="level > 1"
      class="mega-menu__back"
      @click="$emit('back')"
    >
      <go-icon name="chevron-left" pack="bi" size="18" has-no-margin />
      Zurück
    </button>

    <div class="mega-menu__panel-scroll">
      <ul class="mega-menu__list">
        <li v-if="parentItem" class="mega-menu__item mega-menu__item--overview">
          <nuxt-link
            class="mega-menu__panel-link"
            :to="parentItem.slug"
            @click="$emit('link-click')"
          >
            Übersicht
          </nuxt-link>
        </li>

        <li
          v-for="item in items"
          :key="item.id"
          :class="[
            'mega-menu__item',
            { 'mega-menu__item--active': String(item.id) === String(activeChildId) },
          ]"
        >
          <button
            v-if="item.childs.length > 0"
            class="mega-menu__panel-link mega-menu__panel-link--parent"
            @click="$emit('select', item)"
          >
            <span>{{ item.title }}</span>
            <go-icon name="chevron-right" pack="bi" size="16" has-no-margin />
          </button>

          <nuxt-link
            v-else
            class="mega-menu__panel-link"
            :to="item.slug"
            @click="$emit('link-click')"
          >
            {{ item.title }}
          </nuxt-link>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { MegaMenuNavItem, MegaMenuPanelProperties } from '@/interfaces/app/general.interface';

const properties = withDefaults(defineProps<MegaMenuPanelProperties>(), {
  parentItem: null,
  activeChildId: null,
});

checkComponentPropertyValidity(properties.items, 'items', 'app-mega-menu-panel', true);

defineEmits<{
  select: [item: MegaMenuNavItem]
  back: []
  'link-click': []
}>();
</script>

<style lang="scss">
.mega-menu {
  &__panels-wrapper {
    display: flex;
    flex-direction: row;
    height: 100%;
  }

  &__panel {
    pointer-events: all;
    display: flex;
    flex-direction: column;
    width: 25%;
    min-width: 200px;
    height: 100%;
    border-right: 1px solid rgba($color-white, 0.08);
    background-color: $color-primary;
    overflow: hidden;
    color: $color-white;
  }

  &__back {
    display: none;
    flex-shrink: 0;
    align-items: center;
    gap: spacing(2);
    border-bottom: 1px solid rgba($color-white, 0.1);
    background: none;
    padding: spacing(4) spacing(6);
    color: rgba($color-white, 0.7);
    font-size: 15px;
    cursor: pointer;
    transition: color $animation-speed;

    &:hover {
      color: $color-white;
    }
  }

  &__panel-scroll {
    flex: 1;
    padding: spacing(8);
    overflow-y: auto;
  }

  &__list {
    display: grid;
    gap: spacing(1);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__item {
    &--overview {
      margin-bottom: spacing(2);
      border-bottom: 1px solid rgba($color-white, 0.1);
      padding-bottom: spacing(2);
    }

    &--active > .mega-menu__panel-link--parent {
      color: $color-secondary;
    }
  }

  &__panel-link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    background: none;
    padding: spacing(2) 0;
    color: rgba($color-white, 0.85);
    font-size: 17px;
    text-align: left;
    text-decoration: none;
    cursor: pointer;
    transition: color $animation-speed;

    &:hover {
      color: $color-white;
    }

    .go-icon-wrapper {
      flex-shrink: 0;
      opacity: 0.45;
      transition: opacity $animation-speed;
    }

    &:hover .go-icon-wrapper {
      opacity: 1;
    }

    &--parent {
      font-weight: 500;
    }
  }
}

@media (max-width: 991.98px) {
  .mega-menu {
    &__panels-wrapper {
      position: relative;
      overflow: hidden;
    }

    &__panel {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      min-width: unset;
      height: 100%;
    }

    &__back {
      display: flex;
    }

    &__panel-scroll {
      padding: spacing(6);
    }

    &__panel-link {
      padding: spacing(3) 0;
      font-size: 18px;
    }
  }

  .mega-panel-enter-from {
    transform: translateX(100%);
  }

  .mega-panel-enter-active {
    transition: transform $animation-speed ease-out;
  }

  .mega-panel-leave-to {
    transform: translateX(100%);
  }

  .mega-panel-leave-active {
    position: absolute !important;
    transition: transform $animation-speed ease-out;
  }
}

@include desktop-up {
  .mega-menu {
    &__panel-scroll {
      padding: 65px 40px 40px;
    }
  }
}
</style>

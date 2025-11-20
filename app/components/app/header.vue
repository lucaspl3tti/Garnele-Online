<template>
  <header id="headerMain" ref="headerMain" class="header-main">
    <div id="headerMainBar" class="header-main__bar">
      <go-container>
        <div class="header-main__logo">
          <nuxt-link
            to="/"
            aria-label="Back to Homepage"
            @click="onMenuItemClicked"
          >
            <go-icon
              name="logo"
              pack="go"
              size="80"
              has-no-margin
              has-no-default-animation
            />
          </nuxt-link>
        </div>

        <div class="header-main__actions">
          <div class="header-main__search">
            <app-search @toggled="closeMenu" />
          </div>

          <div v-if="isDarkModeEnabled" class="header-main__theme-switch">
            <go-theme-switch />
          </div>

          <div class="header-main__toggle">
            <app-mega-menu-toggle @toggled="onToggledMenu" />
          </div>
        </div>
      </go-container>
    </div>

    <div
      id="megaMenu"
      :class="[
        'header-main__menu',
        'mega-menu',
        toggled ? 'toggled' : 'hidden',
      ]"
    >
      <app-mega-menu @menu-item-clicked="onMenuItemClicked" />
    </div>
  </header>
</template>

<script setup lang="ts">
import { Dom } from '@/helpers/helper/dom.helper';
import { NativeEventEmitter } from '@/helpers/helper/event-emitter.helper';

const runtimeConfig = useRuntimeConfig().public;
const { isDarkModeEnabled } = runtimeConfig;
const headerMain = ref();

let emitter: InstanceType<typeof NativeEventEmitter>;
const toggled = ref(false);

onMounted(() => {
  emitter = new NativeEventEmitter();
  onClickOutside(headerMain, () => handleClickOutside());
});

function onToggledMenu(): void {
  if (!toggled.value) {
    openMenu();
  } else {
    closeMenu();
  }
}

function openMenu(): void {
  toggled.value = true;
}

function closeMenu(): void {
  toggled.value = false;
  emitter.publish('close-all-menu-item-childs');

  if (!headerMain.value) {
    return;
  }

  const toggleElement = Dom.get(headerMain.value, '.mega-menu-toggle');

  if (!toggleElement) {
    return;
  }

  Dom.removeClass(toggleElement, 'toggled');
  toggleElement.removeAttribute('aria-expanded');
}

function handleClickOutside(): void {
  if (toggled.value) {
    closeMenu();
  }
}

function onMenuItemClicked(): void {
  closeMenu();
}
</script>

<style lang="scss">
.header-main {
  &__bar {
    position: fixed;
    top: 0;
    left: 0;
    z-index: $z-fixed;
    width: 100vw;
    max-width: 100%;
    height: 70px;
    box-shadow: 0 2px 6px 0 rgba($color: $color-black, $alpha: 0.5);
    background: $gradient-primary;
    color: $color-white;

    .container {
      display: flex;
      flex-flow: row nowrap;
      justify-content: space-between;
      align-items: center;
      height: 100%;
    }
  }

  &__logo {
    a {
      color: $color-white;

      &:hover {
        color: $color-gray-300;
      }
    }
  }

  &__actions {
    display: flex;
    align-items: center;
    gap: spacing(8);
  }

  &__toggle {
    margin-right: -7px;
  }
}

.mega-menu {
  pointer-events: none;
  position: fixed;
  right: 0;
  bottom: 0;
  z-index: $z-fixed - 1;
  width: 80%;
  height: calc(100% - 70px);
  box-shadow: none;
  background-color: $color-primary;
  transform: translateX(100%);
  transition: transform $animation-speed ease-out;

  &.toggled {
    pointer-events: all;
    box-shadow: -2px 0 6px 0 rgba($color: $color-black, $alpha: 0.5);
    transform: translateX(0);
  }
}

@include tablet-up {
  .mega-menu {
    width: 400px;
  }
}

@include desktop-up {
  .header-main {
    &__bar {
      height: 90px;

      .garnele-online-logo {
        height: 60px;
      }
    }
  }
}
</style>

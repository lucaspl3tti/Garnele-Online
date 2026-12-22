<template>
  <header id="headerMain" ref="headerMain" class="header-main">
    <div id="headerMainBar" class="header-main__bar">
      <go-container is-fluid>
        <div class="header-main__logo">
          <nuxt-link
            class="header-main__logo__link"
            to="/"
            aria-label="Back to Homepage"
            @click="onMenuItemClicked"
          >
            <go-icon
              class="header-main__logo__icon"
              name="logo-simple"
              pack="go"
              size="50"
              has-no-margin
              has-no-default-animation
            />

            <div class="header-main__logo__text">
              <div class="header-main__logo__text-top">
                Garnele-Online.de
              </div>
              <div class="header-main__logo__text-bottom">
                Online-Magazin für Süßwasseraquaristik
              </div>
            </div>
          </nuxt-link>
        </div>

        <div class="header-main__links">
          <nuxt-link
            v-for="link in links"
            :key="link.id"
            :to="link.link"
            :class="['header-main__links__link', { 'is-active': isLinkActive(link) }]"
          >
            {{ link.name }}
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
      :class="['mega-menu-scrim', { toggled }]"
      aria-hidden="true"
      @click="closeMenu"
    />

    <div
      id="megaMenu"
      :class="[
        'header-main__menu',
        'mega-menu',
        toggled ? 'toggled' : 'hidden',
      ]"
      :style="!isMounted ? { display: 'none' } : undefined"
    >
      <app-mega-menu @menu-item-clicked="onMenuItemClicked" />
    </div>
  </header>
</template>

<script setup lang="ts">
import { Dom } from '@/helpers/helper/dom.helper';
import { NativeEventEmitter } from '@/helpers/helper/event-emitter.helper';

const route = useRoute();
const runtimeConfig = useRuntimeConfig().public;
const { isDarkModeEnabled } = runtimeConfig;
const headerMain = ref();

let emitter: InstanceType<typeof NativeEventEmitter>;
const toggled = ref(false);
const isMounted = ref(false);

const links = [
  { id: 'home', name: 'Startseite', link: '/', exact: true },
  { id: 'articles', name: 'Alle Beiträge', link: '/alle-beitraege', exact: false },
  { id: 'categories', name: 'Themen', link: '/themen', exact: false },
  { id: 'dates', name: 'Termine', link: '/beitraege/veranstaltungen-2023', exact: true },
  { id: 'downloads', name: 'Downloads', link: '/downloads', exact: false },
];

function isLinkActive(link: { link: string; exact: boolean }): boolean {
  if (link.exact) {
    return route.path === link.link;
  }
  return route.path.startsWith(link.link);
}

onMounted(() => {
  isMounted.value = true;
  emitter = new NativeEventEmitter();
  onClickOutside(headerMain, () => handleClickOutside());
});

useEventListener('keydown', (event: KeyboardEvent) => {
  if (event.key === 'Escape' && toggled.value) {
    closeMenu();
  }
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

  if (emitter) {
    emitter.publish('close-all-menu-item-childs');
  }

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
    box-shadow: 0 2px 6px 0 rgba($color: $color-black, $alpha: 50%);

    // background: $gradient-primary;
    background-color: $color-primary;
    color: $color-white;

    .container,
    .container-fluid {
      // display: flex;
      // flex-flow: row nowrap;
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
      justify-content: space-between;
      gap: spacing(12);
      height: 100%;
    }
  }

  &__logo {
    &__link {
      display: inline-flex;
      align-items: center;
      gap: spacing(1.5);
      color: $color-white;

      &:hover {
        color: $color-gray-300;
      }

      &:focus {
        color: $color-gray-400;
      }
    }

    &__text {
      &-top {
        font-family: $font-editorial;
        font-size: 18px;
      }

      &-bottom {
        font-family: $font-editorial;
        font-size: 14px;
      }
    }
  }

  &__links {
    display: flex;
    flex-flow: row nowrap;
    align-items: center;
    gap: spacing(1);

    &__link {
      border-radius: 999px;
      background-color: transparent;
      padding: spacing(2.5) spacing(4);
      color: $color-white;
      font-size: 16px;
      font-weight: 500;
      transition: background-color $animation-speed ease-out;

      &.is-active {
        background-color: color.adjust($color-primary, $lightness: -2.5%);
        color: $color-gray-100;
      }

      &:hover:not(.is-active) {
        background-color: color.adjust($color-primary, $lightness: 4%);
        color: $color-gray-100;
      }

      &:focus:not(.is-active) {
        background-color: color.adjust($color-primary, $lightness: 4%);
        color: $color-gray-100;
      }

      &:focus-visible {
        box-shadow: 0 0 10px 2px rgba($color-white, 0.1);
      }
    }
  }

  &__actions {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: spacing(4);
  }

  &__toggle {
    margin-right: -7px;
  }
}

.mega-menu-scrim {
  pointer-events: none;
  position: fixed;
  inset: 0;
  z-index: $z-fixed - 2;
  opacity: 0;
  background-color: rgba($color-black, 0.35);
  transition: opacity $animation-speed ease-out;

  &.toggled {
    pointer-events: all;
    opacity: 1;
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
    box-shadow: -2px 0 6px 0 rgba($color: $color-black, $alpha: 50%);
    transform: translateX(0);
  }
}

// .mega-menu {
//   pointer-events: none;
//   position: fixed;
//   top: 70px;
//   left: 0;
//   z-index: $z-fixed - 1;
//   width: 100vw;
//   max-width: 100%;
//   height: calc(100% - 70px);
//   background-color: transparent;
//   transform: translateX(-100%);
//   transition: transform $animation-speed ease-out;

//   &.toggled {
//     transform: translateX(0);
//   }
// }

@include tablet-down {
  .header-main {
    &__bar {
      .container,
      .container-fluid {
        gap: spacing(4);
      }
    }

    &__logo {
      &__text-bottom {
        font-size: 12px;
      }
    }
  }
}

@include tablet-up {
  .mega-menu {
    width: max(450px, 25%);
  }
}

@include desktop-up {
  .header-main {
    &__bar {
      height: 80px;

      .garnele-online-logo {
        height: 60px;
      }
    }
  }

  // .mega-menu {
  //   top: 80px;
  //   height: calc(100% - 80px);
  // }
}

@include tablet-portrait-down {
  .header-main {
    &__bar {
      .container,
      .container-fluid {
        grid-template-columns: auto auto;
      }
    }

    &__links {
      display: none !important;
    }
  }
}

@media screen and (992px <= width < 1050px) {
  .header-main {
    &__bar {
      .container,
      .container-fluid {
        gap: spacing(8);
      }
    }
  }
}

@media screen and (992px <= width < 1250px) {
  .header-main {
    &__bar {
      .container,
      .container-fluid {
        grid-template-columns: auto auto 1fr;
      }
    }
  }
}
</style>

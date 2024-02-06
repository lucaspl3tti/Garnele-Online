<template>
  <header id="headerMain" ref="headerMain" class="header-main">
    <div id="headerMainBar" class="header-main__bar">
      <b-container>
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
            <go-search />
          </div>

          <div class="header-main__toggle">
            <mega-menu-toggle @toggled="onToggledMenu" />
          </div>
        </div>
      </b-container>
    </div>

    <div
      id="megaMenu"
      :class="[
        'header-main__menu',
        'mega-menu',
        toggled ? 'toggled' : 'hidden',
      ]"
    >
      <mega-menu-nav-menu @menu-item-clicked="onMenuItemClicked" />
    </div>
  </header>
</template>

<script setup>
const self = getCurrentInstance()
const headerMain = ref('')

const toggled = ref(false)

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})

function onToggledMenu() {
  toggled.value = !toggled.value
}

function closeMenu() {
  toggled.value = false

  const toggleElement = headerMain.value.querySelector('.mega-menu-toggle')
  toggleElement.classList.remove('toggled')
  toggleElement.removeAttribute('aria-expanded')
}

function handleClickOutside(event) {
  const { target } = event
  const searchToggle = document.querySelector('#searchToggle')

  if (headerMain.value.contains(target) && !searchToggle.contains(target)) {
    return
  }

  if (toggled.value) {
    closeMenu()
  }
}

function onMenuItemClicked() {
  closeMenu()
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
    background-color: $color-primary;
    color: $color-white;
    box-shadow: 0 2px 6px 0 rgba($color: $color-black, $alpha: 0.5);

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
  position: fixed;
  bottom: 0;
  right: 0;
  z-index: $z-fixed - 1;
  width: 80%;
  height: calc(100% - 70px);
  background-color: $color-primary;
  box-shadow: none;
  transform: translateX(100%);
  pointer-events: none;
  transition: transform $animation-speed ease-out;

  &.toggled {
    box-shadow: -2px 0 6px 0 rgba($color: $color-black, $alpha: 0.5);
    transform: translateX(0);
    pointer-events: all;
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

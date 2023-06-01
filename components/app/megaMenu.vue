<template>
  <header ref="headerMain" id="headerMain" class="header-main">
    <div class="header-main__bar">
      <BContainer>
        <div class="header-main__logo">
          <NuxtLink
            to="/"
            @click="onMenuItemClicked"
            aria-label="Back to Homepage"
          >
            <IconLogo />
          </NuxtLink>
        </div>

        <div class="header-main__toggle">
          <MegaMenuToggle @toggled="onToggledMenu" />
        </div>
      </BContainer>
    </div>

    <div
      id="megaMenu"
      :class="[
        'header-main__menu',
        'mega-menu',
        toggled ? 'toggled' : 'hidden',
      ]"
    >
      <MegaMenuNavMenu @menu-item-clicked="onMenuItemClicked" />
    </div>
  </header>
</template>

<script>
export default {
  data() {
    return {
      toggled: false,
    }
  },

  mounted () {
    document.addEventListener('click', this.handleClickOutside);
  },

  beforeUnmount() {
    document.removeEventListener('click', this.handleClickOutside);
  },

  methods: {
    onToggledMenu() {
      this.toggled = !this.toggled
    },

    closeMenu() {
      this.toggled = false

      const toggleElement = this.$el.querySelector('.mega-menu-toggle')
      toggleElement.classList.remove('toggled')
      toggleElement.removeAttribute('aria-expanded')
    },

    handleClickOutside(event) {
      if (!this.$refs.headerMain.contains(event.target) && this.toggled)
        this.closeMenu()
    },

    onMenuItemClicked() {
      this.closeMenu()
    },
  },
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
      color: inherit;
    }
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

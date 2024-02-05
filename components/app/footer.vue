<template>
  <footer class="footer-main">
    <b-container>
      <div class="footer-main__left">
        <div class="footer-main__socials footer-socials">
          <footer-socials :accounts="socialMediaAccounts" />
        </div>

        <div class="footer-main__logo">
          <nuxt-link to="/">
            <img src="/img/GO1Kopie.jpg" alt="Garnele-Online Original Logo" />
          </nuxt-link>
        </div>
      </div>

      <div class="footer-main__menu footer-menu">
        <div class="footer-menu__copyright">
          © Garnele-Online.de 2006 - {{ new Date().getFullYear() }}
        </div>

        <div class="footer-menu__menu">
          <nav class="footer-menu__nav">
            <ul class="footer-menu__nav-list">
              <li
                v-for="item in footerMenuItems"
                :key="item.name"
                :class="[
                  'footer-menu__nav-item',
                  `footer-menu__nav-item--${item.name}`,
                ]"
              >
                <nuxt-link class="footer-menu__nav-link" :to="item.target">
                  <span class="hover-underline">
                    {{ item.copy }}
                  </span>
                  <client-only>
                    <go-icon name="arrow-right" pack="bi" size="24" />
                  </client-only>
                </nuxt-link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </b-container>
  </footer>
</template>

<script setup>
const socialMediaAccounts = [
  {
    name: 'instagram',
    target: 'https://www.instagram.com/garnele_online',
    icon: 'instagram',
    text: 'Instagram',
  },

  {
    name: 'threads',
    target: 'https://www.threads.net/@garnele_online',
    icon: 'threads',
    text: 'Threads',
  },

  {
    name: 'facebook',
    target: 'https://www.facebook.com/people/Garnele-Online/100089286207739/',
    icon: 'facebook',
    text: 'Facebook',
  },
]

const footerMenuItems = [
  {
    name: 'legal',
    target: '/impressum',
    copy: 'Impressum',
  },

  {
    name: 'privacy',
    target: '/datenschutz',
    copy: 'Datenschutzerklärung',
  },
]

// eslint-disable-next-line
function placeholder() {}
</script>

<style lang="scss" scoped>
.footer-main {
  padding: spacing(12) 0;
  width: 100vw;
  max-width: 100%;
  background-color: $color-primary;
  color: $color-white;
  box-shadow: inset 0 2px 6px 0 rgba($color: $color-black, $alpha: 0.5);

  &__left {
    display: grid;
    align-content: space-between;
    gap: spacing(6);
  }

  .container {
    display: grid;
    gap: spacing(4);
  }
}

.footer-menu {
  display: grid;
  align-content: space-between;
  gap: spacing(5);

  &__copyright {
    order: 1;
    margin: spacing(5) 0;
    color: $color-white;
    font-size: 1.25rem;
  }

  &__menu {
    margin-top: spacing(4);
  }

  &__nav-list {
    display: grid;
    gap: spacing(2);
    list-style: none;
    padding: 0;
    margin: 0;
  }

  &__nav-link {
    color: $color-white;

    &:hover {
      color: $color-gray-300;
    }
  }

  .hover-underline {
    &::after {
      background-color: $color-gray-300;
    }
  }
}

@include tablet-down {
  .footer-main {
    &__left {
      .footer-main__logo {
        order: -1;
      }
    }
  }

  .footer-menu {
    &__nav-link {
      font-size: 14px;
    }

    &__copyright {
      font-size: 16px;
    }
  }
}

@include tablet-up {
  .footer-menu {
    gap: spacing(5);

    &__copyright {
      order: -1;
      margin-top: 0;
    }
  }
}

@include tablet-portrait-up {
  .footer-main {
    .container {
      display: flex;
      flex-flow: row nowrap;
      justify-content: space-between;
    }
  }
}
</style>

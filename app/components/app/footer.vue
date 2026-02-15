<template>
  <footer class="footer-main">
    <go-container>
      <div class="footer-main__left">
        <div class="footer-main__socials footer-socials">
          <app-socials :accounts="socialMediaAccounts" />
        </div>

        <div class="footer-main__logo">
          <nuxt-link to="/">
            <img
              src="@/public/img/GO1Kopie.jpg"
              width="400"
              height="80"
              loading="lazy"
              alt="Garnele-Online Original Logo"
            />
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
                <go-link
                  class="footer-menu__nav-link"
                  theme="light"
                  :title="item.copy"
                  :to="item.target"
                >
                  {{ item.copy }}
                  <template #append>
                    <go-icon name="arrow-right" pack="bi" size="24" />
                  </template>
                </go-link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </go-container>
  </footer>
</template>

<script setup lang="ts">
import type {
  AppSocialItem,
  FooterMenuItem,
} from '@/interfaces/app/general.interface';

const socialMediaAccounts: AppSocialItem[] = [
  {
    name: 'instagram',
    target: 'https://www.instagram.com/garnele_online',
    icon: 'instagram',
    text: 'Instagram',
  },

  {
    name: 'pinterest',
    target: 'https://de.pinterest.com/garneleonline/',
    icon: 'pinterest',
    text: 'Pinterest',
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
];

const footerMenuItems: FooterMenuItem[] = [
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
];
</script>

<style lang="scss">
.footer-main {
  width: 100vw;
  max-width: 100%;
  box-shadow: inset 0 2px 6px 0 rgba($color: $color-black, $alpha: 0.5);
  background: $gradient-primary-reversed;
  padding: spacing(12) 0;
  color: $color-white;

  &__left {
    @include grid($gap: spacing(6));
    align-content: space-between;
  }

  .container {
    @include grid($gap: spacing(4));
  }
}

.footer-menu {
  @include grid($gap: spacing(5));
  align-content: space-between;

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
    @include grid($gap: spacing(2));
    margin: 0;
    padding: 0;
    list-style: none;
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
      @include flex(row nowrap, $justify: space-between);
    }
  }
}
</style>

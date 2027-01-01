<template>
  <footer class="footer-main">
    <go-container>
      <div class="footer-main__top">
        <div class="footer-main__brand">
          <nuxt-link to="/" class="footer-main__brand-logo" aria-label="Zur Startseite">
            <img
              src="@/public/img/GO1Kopie.jpg"
              width="400"
              height="80"
              loading="lazy"
              alt="Garnele-Online Original Logo"
            />
          </nuxt-link>

          <p class="footer-main__brand-copy">
            Ein unabhängiges Online-Magazin für Süßwasseraquaristik seit 2006.
            Ehrlich, ohne Werbung und Garnelen-verliebt.
          </p>
        </div>

        <div class="footer-main__nav">
          <p class="footer-main__section-label">
            Magazin
          </p>

          <nav aria-label="Magazin-Navigation">
            <ul class="footer-main__nav-list">
              <li
                v-for="item in magazinNavItems"
                :key="item.link"
                class="footer-main__nav-item"
              >
                <go-link
                  class="footer-main__nav-link"
                  theme="light"
                  :to="item.link"
                  :title="item.name"
                >
                  {{ item.name }}
                </go-link>
              </li>
            </ul>
          </nav>
        </div>

        <div class="footer-main__social">
          <p class="footer-main__section-label">
            Folge Garnele-Online
          </p>

          <app-socials :accounts="socialMediaAccounts" size="18" variant="circle" />
        </div>
      </div>

      <div class="footer-main__bottom">
        <span class="footer-main__copyright">
          © Garnele-Online.de 2006 - {{ currentYear }}
        </span>

        <nav class="footer-main__legal" aria-label="Rechtliche Informationen">
          <go-link theme="light" to="/impressum" title="Impressum">
            Impressum
          </go-link>

          <go-link theme="light" to="/datenschutz" title="Datenschutzerklärung">
            Datenschutz
          </go-link>
        </nav>
      </div>
    </go-container>
  </footer>
</template>

<script setup lang="ts">
import type { AppSocialItem } from '@/interfaces/app/general.interface';

const currentYear = new Date().getFullYear();

const magazinNavItems = [
  { name: 'Startseite', link: '/' },
  { name: 'Alle Beiträge', link: '/alle-beitraege' },
  { name: 'Themen', link: '/themen' },
  { name: 'FAQs', link: '/haeufige-fragen' },
];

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
</script>

<style lang="scss">
.footer-main {
  position: relative;
  width: 100vw;
  max-width: 100%;
  box-shadow: inset 0 2px 6px 0 rgba($color: $color-black, $alpha: 50%);
  background-color: $color-primary;
  overflow: hidden;
  color: $color-white;

  // Decorative concentric circles (bottom-right, like the design mockup)
  // &::before {
  //   content: '';
  //   pointer-events: none;
  //   position: absolute;
  //   right: -120px;
  //   bottom: -120px;
  //   width: 340px;
  //   height: 340px;
  //   box-shadow:
  //     0 0 0 60px rgba($color-white, 0.04),
  //     0 0 0 120px rgba($color-white, 0.025);
  //   border: 1px solid rgba($color-white, 0.07);
  //   border-radius: 50%;
  // }

  &__top {
    position: relative;
    z-index: 1;
    display: flex;
    flex-flow: row wrap;
    gap: spacing(2);
    padding: spacing(10) 0 spacing(8);
  }

  // --- Brand ---
  &__brand-logo {
    display: inline-flex;
    align-items: center;
    gap: spacing(2);
  }

  &__brand-copy {
    margin-top: spacing(5);
    color: rgba($color-white, 0.8);
    font-size: 15px;
    line-height: 1.7;
    hyphens: auto;
  }

  // --- Section label ---
  &__section-label {
    margin: 0 0 spacing(4);
    color: $color-secondary-400;
    font-family: $font-body;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }

  // --- Magazin nav ---
  &__nav-list {
    margin: 0;
    padding: 0;
    list-style: none;
    @include grid($gap: spacing(2));
  }

  &__nav-link {
    font-size: 16px;

    a.go-link__link {
      color: rgba($color-white, 0.8);
    }

    .hover-underline::after {
      background-color: $color-gray-300;
    }
  }


  // --- Bottom bar ---
  &__bottom {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: spacing(3);
    border-top: 1px solid rgba($color-white, 0.12);
    padding: spacing(6) 0;
  }

  &__copyright {
    color: rgba($color-white, 0.8);
    font-family: $font-code;
    font-size: 14px;
    font-weight: 400;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  &__legal {
    display: flex;
    gap: spacing(5);

    .go-link {
      font-size: 14px;
    }

    .go-link a {
      color: rgba($color-white, 0.8);

      &:hover {
        color: $color-white;
      }
    }
  }
}

@include tablet-up {
  .footer-main {
    &__top {
      gap: spacing(4);
      padding: spacing(16) 0 spacing(12);

      .footer-main__nav {
        margin-left: auto;;
      }
    }

    &__brand {
      max-width: 275px;
    }

    &__bottom {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
    }
  }
}

@include tablet-portrait-up {
  .footer-main {
    &__top {
      gap: spacing(8);
      padding: spacing(12) 0 spacing(10);
    }

    &__brand {
      max-width: 400px;
    }
  }
}

@include desktop-up {
  .footer-main {
    &__brand {
      max-width: 480px;
    }
  }
}
</style>

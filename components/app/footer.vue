<template>
  <footer class="footer-main">
    <BContainer>
      <div class="footer-main__logo">
        <NuxtLink to="/">
          <nuxt-img
            format="webp"
            src="/img/GO1Kopie.jpg"
            alt="Garnele-Online Original Logo"
            width="400px"
            height="80px"
          />
        </NuxtLink>
      </div>

      <div class="footer-main__menu footer-menu">
        <div class="footer-menu__copyright">© Garnele-Online.de 2006 - {{ new Date().getFullYear() }}</div>

        <div class="footer-menu__menu">
          <nav class="footer-menu__nav">
            <ul class="footer-menu__nav-list">
              <li class="footer-menu__nav-item">
                <NuxtLink class="footer-menu__nav-link" to="/impressum">
                  <span class="hover-underline">
                    Legal Disclosure - Impressum
                  </span>
                  <Icon
                    name="bi:arrow-right"
                    size="24"
                    color="currentColor"
                    class="bi-arrow-right"
                  />
                </NuxtLink>
              </li>
              <li class="footer-menu__nav-item">
                <NuxtLink class="footer-menu__nav-link" to="/datenschutz">
                  <span class="hover-underline">
                    Privacy Policy - Datenschutzerklärung
                  </span>
                  <Icon
                    name="bi:arrow-right"
                    size="24"
                    color="currentColor"
                    class="bi-arrow-right"
                  />
                </NuxtLink>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </BContainer>
  </footer>
</template>

<style lang="scss" scoped>
.footer-main {
  padding: spacing(12) 0;
  width: 100vw;
  max-width: 100%;
  background-color: $color-primary;
  color: $color-white;
  box-shadow: inset 0 2px 6px 0 rgba($color: $color-black, $alpha: 0.5);

  .container {
    display: grid;
    gap: spacing(4);
  }
}

.footer-menu {
  &__copyright {
    margin-bottom: spacing(6);
    color: $color-white;
    font-size: 1.25rem;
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

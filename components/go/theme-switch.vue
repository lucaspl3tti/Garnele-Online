<template>
  <client-only>
    <div
      :class="[
        'go-theme-switch',
        { 'go-theme-switch--switched': !isLightMode },
      ]"
      @click="onChangeTheme(isLightMode ? 'light' : 'dark')"
    >
      <div class="go-theme-switch__toggle">
        <div class="go-theme-switch__toggle-indicator">
          <go-icon
            :name="switchIcon"
            pack="fa6-solid"
            :color="switchIconColor"
            size="16"
          />
        </div>
      </div>
    </div>
  </client-only>
</template>

<script setup>
const colorMode = useColorMode()
const isLightMode = computed(() => colorMode.preference === 'light')
const switchIcon = computed(() => isLightMode.value ? 'sun' : 'moon')

const switchIconColor = computed(() => {
  return isLightMode.value
    ? 'var(--theme-switch-icon-color-light)'
    : 'var(--theme-switch-icon-color-dark)'
})

watch(() => isLightMode, (newValue) => onChangeTheme(newValue.value))

function onChangeTheme(currentTheme) {
  const newTheme = currentTheme === 'light' ? 'dark' : 'light'
  colorMode.preference = newTheme
}
</script>

<style lang="scss">
.go-theme-switch {
  --theme-switch-color-light: #{$color-white};
  --theme-switch-icon-color-light: #ffde59;
  --theme-switch-color-dark: #{$color-black};
  --theme-switch-icon-color-dark: #{$color-white};

  &__toggle {
    position: relative;
    display: flex;
    align-items: center;
    width: 56px;
    height: 28px;
    border-radius: 50px;
    padding: 0 spacing(2);
    background-color: $color-white;
    box-shadow:
      inset 0 8px 40px rgba($color: $color-black, $alpha: 0.1),
      inset 0 8px 8px rgba($color: $color-black, $alpha: 0.1),
      inset 0 -4px 4px rgba($color: $color-black, $alpha: 0.1);
    cursor: pointer;
  }

  &__toggle-indicator{
    position: absolute;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background-color: #fff;
    box-shadow: 0 8px 20px rgba($color: $color-black, $alpha: 0.2);
    transition: transform .3s ease;

    .nuxt-icon {
      &.animated{
        animation: spin 0.5s;
      }

      svg {
        top: 0;
        margin: 0;
      }
    }

    .go-icon-wrapper,
    .nuxt-icon,
    svg {
      display: block !important;
    }
  }

  &--switched {
    .go-theme-switch__toggle {
      box-shadow:
        inset 0 8px 40px rgba($color: $color-black, $alpha: 0.2),
        inset 8px 0 8px rgba($color: $color-black, $alpha: 0.2),
        inset 0 -4px 4px rgba($color: $color-black, $alpha: 0.2);
    }

    .go-theme-switch__toggle-indicator {
      transform: translateX(calc(100% - 4px));
      background-color: var(--theme-switch-color-dark);
      box-shadow: 0 8px 40px rgba(0,0,0, .3);
    }
  }
}

@keyframes spin{
  to {
    transform: rotate(360deg);
  }
}
</style>

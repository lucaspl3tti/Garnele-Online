<template>
  <client-only>
    <button
      :class="[
        'go-theme-switch',
        { 'go-theme-switch--switched': !isLightMode },
      ]"
      type="button"
      role="switch"
      :aria-checked="String(!isLightMode)"
      aria-label="Dark Mode umschalten"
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
    </button>
  </client-only>
</template>

<script setup lang="ts">
import type { ColorMode } from '@/types/misc.types';

const colorMode = useColorMode();
const isLightMode = computed(() => colorMode.preference === 'light');
const switchIcon = computed(() => isLightMode.value ? 'sun' : 'moon');

const switchIconColor = computed(() => {
  return isLightMode.value
    ? 'var(--theme-switch-icon-color-light)'
    : 'var(--theme-switch-icon-color-dark)';
});

function onChangeTheme(currentTheme: ColorMode): void {
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  colorMode.preference = newTheme;
}
</script>

<style lang="scss">
.go-theme-switch {
  --theme-switch-color-light: #{$color-white};
  --theme-switch-icon-color-light: #ffde59;
  --theme-switch-color-dark: #{$color-black};
  --theme-switch-icon-color-dark: #{$color-white};
  display: inline-flex;
  border: none;
  background: none;
  padding: 0;
  cursor: pointer;

  &__toggle {
    position: relative;
    @include flex($align: center); // stylelint-disable-line at-rule-empty-line-before
    @include size(56px, 28px);
    box-shadow:
      inset 0 8px 40px rgba($color: $color-black, $alpha: 10%),
      inset 0 8px 8px rgba($color: $color-black, $alpha: 10%),
      inset 0 -4px 4px rgba($color: $color-black, $alpha: 10%);
    border-radius: 50px;
    background-color: $color-white;
    padding: 0 spacing(2);
    cursor: pointer;
  }

  &__toggle-indicator{
    position: absolute;
    // stylelint-disable-next-line at-rule-empty-line-before
    @include flex($justify: center, $align: center);
    @include size(22px);
    box-shadow: 0 8px 20px rgba($color: $color-black, $alpha: 20%);
    border-radius: 50%;
    background-color: $color-white;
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
        inset 0 8px 40px rgba($color: $color-black, $alpha: 20%),
        inset 8px 0 8px rgba($color: $color-black, $alpha: 20%),
        inset 0 -4px 4px rgba($color: $color-black, $alpha: 20%);
    }

    .go-theme-switch__toggle-indicator {
      box-shadow: 0 8px 40px rgba($color-black, $alpha: 30%);
      background-color: var(--theme-switch-color-dark);
      transform: translateX(calc(100% - 4px));
    }
  }
}

@keyframes spin{
  to {
    transform: rotate(360deg);
  }
}
</style>

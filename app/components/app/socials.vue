<template>
  <div
    ref="socialMediaShare"
    :class="['app-socials', variant === 'circle' && 'app-socials--circle']"
  >
    <div
      v-for="account in accounts"
      :key="account.name"
      :class="['app-socials__item', `app-socials__item--${account.name}`]"
    >
      <a
        ref="socialMediaBtn"
        v-b-tooltip.hover.bottom="account.text"
        class="app-socials__item-link"
        :href="account.target"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="`Garnele-Online auf ${account.text}`"
      >
        <go-icon :name="account.icon" pack="bi" :size="properties.size" has-no-margin />
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AppSocials } from '@/interfaces/app/general.interface';

const properties = withDefaults(defineProps<AppSocials>(), {
  accounts: undefined,
  size: '32',
  variant: 'default',
});

checkComponentPropertyValidity(properties.accounts, 'accounts', 'app-socials', true); // eslint-disable-line max-len
</script>

<style lang="scss">
.app-socials {
  @include flex($align: center, $gap: spacing(4));

  &__item-link {
    display: block;
    color: $color-white;

    &:hover {
      color: $color-secondary;

      .icon {
        transform: translateX(0);
      }
    }
  }

  &--circle {
    flex-wrap: wrap;
    gap: spacing(3);

    .app-socials__item-link {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border: 1px solid rgba($color-white, 0.2);
      border-radius: 50%;
      color: rgba($color-white, 0.8);
      transition:
        border-color $animation-speed,
        background-color $animation-speed,
        color $animation-speed;

      &:hover {
        border-color: $color-secondary;
        background-color: rgba($color-secondary, 0.12);
        color: $color-secondary;
      }
    }
  }
}
</style>

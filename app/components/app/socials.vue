<template>
  <div ref="socialMediaShare" class="app-socials">
    <div
      v-for="account in accounts"
      :key="account.name"
      :class="['app-socials__item', `app-socials__item--${account.name}`]"
    >
      <client-only>
        <a
          ref="socialMediaBtn"
          v-b-tooltip.hover.top="account.text"
          class="app-socials__item-link"
          :href="account.target"
          target="_blank"
          rel="noopener noreferrer"
        >
          <go-icon :name="account.icon" pack="bi" size="32" has-no-margin />
        </a>
      </client-only>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AppSocials } from '@/interfaces/app/general.interface';

const properties = withDefaults(defineProps<AppSocials>(), {
  accounts: undefined,
});

checkComponentPropertyValidity(properties.accounts, 'accounts', 'app-socials', true); // eslint-disable-line max-len
</script>

<style lang="scss">
.app-socials {
  @include flex($align: center, $gap: spacing(4));

  &__item-link {
    color: $color-white;

    &:hover {
      color: $color-secondary;

      .icon {
        transform: translateX(0);
      }
    }
  }
}
</style>

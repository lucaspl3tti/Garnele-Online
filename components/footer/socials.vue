<template>
  <div ref="socialMediaShare" class="social-media">
    <div
      v-for="account in accounts"
      :key="account.name"
      :class="['social-media__item', `social-media__item--${account.name}`]"
    >
      <client-only>
        <a
          ref="socialMediaBtn"
          class="social-media__item-link"
          :href="account.target"
          target="_blank"
          rel="noopener noreferrer"
          v-b-tooltip.hover.top="account.text"
        >
          <go-icon :name="account.icon" pack="bi" size="32" />
        </a>
      </client-only>
    </div>
  </div>
</template>

<script setup>
const properties = defineProps({
  accounts: {
    type: Array,
    default: () => [],
    required: true,
  },
})
</script>

<style lang="scss">
.social-media {
  display: flex;
  align-items: center;
  gap: spacing(4);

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

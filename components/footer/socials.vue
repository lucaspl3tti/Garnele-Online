<template>
  <div ref="socialMediaShare" class="social-media">
    <div
      v-for="account in accounts"
      :key="account.name"
      :class="[
        'social-media__item',
        `social-media__item--${account.name}`
      ]"
    >
      <client-only>
        <a
          ref="socialMediaBtn"
          class="social-media__item-link"
          :href="account.target"
          target="_blank"
          rel="noopener noreferrer"
        >
          <go-icon :name="account.icon" pack="bi" size="32" />
        </a>
      </client-only>
    </div>
  </div>
</template>

<script setup>
import Shariff from 'shariff'

const properties = defineProps({
  accounts: {
    type: Array,
    default: () => [],
    required: true,
  }
});

const socialMediaShare = ref('')
const socialMediaBtn = ref('')

const shariffConfig = {
  orientation: 'horizontal',
  buttonStyle: 'icon',
  theme: 'white',
  services: ['facebook', 'twitter', 'whatsapp'],
}

onMounted(() => {
  initializeSharrif(socialMediaShare.value, shariffConfig.value)
})

function initializeSharrif(parentElement, config) {
  new Shariff(parentElement, config)

  const shareButtons = document.querySelectorAll('.shariff-button')
}
</script>

<style lang="scss">
.social-media {
  display: flex;
  align-items: center;
  gap: spacing(4);

  &__item-link {
    color: $color-secondary-600;

    &:hover {
      .icon {
        transform: translateX(0);
      }
    }
  }
}
</style>

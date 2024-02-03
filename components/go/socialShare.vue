<template>
  <div class="go-social-share">
    <go-dropdown
      v-if="!isNoDropdown"
      id="socialShareDropdown"
      variant="primary"
      size="sm"
      button-text="Teilen"
      :dropdown-items="networks"
      dropdown-icon-size="18"
      :dropdown-show-active-item="false"
      @dropdown-item-click="onClickSocialShareItem"
    >
      <template #button-icon>
        <go-icon name="share" pack="bi" size="16" />
      </template>
    </go-dropdown>

    <div v-else class="go-social-share__list social-share-list">
      <client-only>
        <div
          v-for="(network, index) in networks"
          :key="network.key"
          :class="[
            'social-share-list__item',
            `social-share-list__item--${network.key}`,
          ]"
          v-b-tooltip.hover.top="network.value"
          @click="onClickSocialShareItem(index)"
        >
          <go-icon
            :name="network.listIcon.name"
            :pack="network.listIcon.pack"
            size="28"
          />
        </div>
      </client-only>
    </div>

    <client-only>
      <teleport to="body">
        <div class="notification-container position-fixed p-3 bottom-0 start-0">
          <b-toast
            v-model="copySuccessfull"
            variant="success"
            title="Link kopiert!"
          >
            Der Link des Artikels wurde erfolgreich kopiert!
          </b-toast>
        </div>
      </teleport>
    </client-only>
  </div>
</template>

<script setup>
const properties = defineProps({
  networks: {
    type: Array,
    default: () => [],
    required: true,
  },

  isNoDropdown: {
    type: Boolean,
    default: false,
  },
})

const newWindowParams = 'menubar=no,toolbar=no,status=no,width=570,height=570'
const copySuccessfull = ref(false)

function onClickSocialShareItem(index) {
  const clickedItem = properties.networks[index]

  switch (clickedItem.key) {
    case 'copyLink':
      onCopyLinkClick()
      break
    case 'facebook':
      onShareFacebookClick()
      break
    case 'twitter':
      onShareTwitterClick()
      break
    case 'whatsapp':
      onShareWhatsappClick()
      break
    default:
      break
  }
}

function onCopyLinkClick() {
  let hasCopyError = false

  try {
    const currentUrl = window.location.href
    navigator.clipboard.writeText(currentUrl)
  } catch (error) {
    hasCopyError = true
  }

  if (hasCopyError) return

  copySuccessfull.value = true
}

function onShareFacebookClick() {
  const currentUrl = encodeURI(window.location.href)
  const shareUrl = `http://www.facebook.com/sharer/sharer.phpu=${currentUrl}`

  window.open(shareUrl, 'NewWindow', newWindowParams)
}

function onShareTwitterClick() {
  const currentUrl = encodeURI(window.location.href)
  const text = encodeURIComponent(
    'Ich habe diesen interessanten Artikel auf Garnele-Online.de gefunden:'
  )
  const hashtags = encodeURIComponent('')

  const shareUrl = `https://twitter.com/intent/tweet?url=${currentUrl}&text=${text}&hashtags=${hashtags}`

  window.open(shareUrl, 'NewWindow', newWindowParams)
}

function onShareWhatsappClick() {
  const currentUrl = encodeURI(window.location.href)
  const text = encodeURIComponent(
    'Ich habe diesen interessanten Artikel auf Garnele-Online.de gefunden:'
  )

  const shareUrl = `whatsapp://send?text=${text}%20${currentUrl}`

  window.location.href = shareUrl
}
</script>

<style lang="scss">
.go-social-share {
  .go-dropdown {
    .btn.dropdown-toggle {
      min-width: 150px;

      &.show {
        .icon {
          transform: rotate(0);
        }
      }
    }
  }

  .social-share-list {
    display: flex;
    gap: spacing(3);

    &__item {
      &:hover {
        cursor: pointer;
      }
    }
  }
}

@include tablet-up {
  .go-social-share {
    .social-share-list {
      gap: spacing(4);

      &__item {
        transform: scale(1);
        transition: transform $animation-speed;

        &:hover {
          transform: scale(1.2);
        }
      }
    }
  }
}
</style>

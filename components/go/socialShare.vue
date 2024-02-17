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
        <go-icon name="outline-ios-share" pack="ic" size="20" />
      </template>
    </go-dropdown>

    <div v-else class="go-social-share__list social-share-list">
      <client-only>
        <div
          v-for="(network, index) in networks"
          :key="network.key"
          v-b-tooltip.hover.top="network.value"
          :class="[
            'social-share-list__item',
            `social-share-list__item--${network.key}`,
          ]"
          @click="onClickSocialShareItem(index)"
        >
          <go-icon
            :name="network.icon.name"
            :pack="network.icon.pack"
            size="28"
            has-no-margin
          />
        </div>
      </client-only>
    </div>

    <client-only>
      <teleport to="body">
        <div class="notification-container position-fixed p-3 bottom-0 start-0">
          <b-toast
            v-model="showNotification"
            :variant="copySuccessfull ? 'success' : 'danger'"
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
const showNotification = ref(false)

watch(() => copySuccessfull.value, (newValue) => {
  if (newValue.value) showNotification.value = true
})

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
    case 'threads':
      onShareThreadsClick()
      break
    case 'whatsapp':
      onShareWhatsappClick()
      break
    default:
      break
  }
}

async function onCopyLinkClick() {
  const url = window.location.href
  const { copy, copied } = useClipboard()

  await copy(url)

  copySuccessfull.value = copied
}

function onShareFacebookClick() {
  const url = encodeURI(window.location.href)
  const shareUrl = `http://www.facebook.com/sharer/sharer.php?u=${url}`

  window.open(shareUrl, 'NewWindow', newWindowParams)
}

function onShareThreadsClick() {
  const url = encodeURI(window.location.href)
  const text = encodeURIComponent(
    `Ich habe diesen interessanten Artikel auf Garnele-Online gefunden: ${url}`
  )

  const shareUrl = `https://threads.net/intent/post?text=${text}`
  window.open(shareUrl, 'NewWindow', newWindowParams)
}

function onShareTwitterClick() {
  const url = encodeURI(window.location.href)
  const text = encodeURIComponent(
    'Ich habe diesen interessanten Artikel auf Garnele-Online gefunden:'
  )
  const hashtags = encodeURIComponent('')

  const shareUrl =`https://twitter.com/intent/tweet` +
    `?url=${url}&text=${text}&hashtags=${hashtags}`

  window.open(shareUrl, 'NewWindow', newWindowParams)
}

function onShareWhatsappClick() {
  const url = encodeURI(window.location.href)
  const text = encodeURIComponent(
    'Ich habe diesen interessanten Artikel auf Garnele-Online gefunden:'
  )

  const shareUrl = `whatsapp://send?text=${text}%20${url}`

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

    .dropdown-item {
      padding: spacing(1.5) spacing(3);
      font-size: 14px;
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
    .go-dropdown {
      .btn.dropdown-toggle {
        min-width: 170px;
        font-size: 18px;
      }

      .dropdown-item {
        font-size: 16px;
      }
    }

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

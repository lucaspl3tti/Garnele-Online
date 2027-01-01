<template>
  <div class="go-social-share">
    <go-dropdown
      v-if="!isNoDropdown"
      id="socialShareDropdown"
      variant="primary"
      size="sm"
      button-text="Teilen"
    >
      <template #button-icon>
        <go-icon name="outline-ios-share" pack="ic" size="20" />
      </template>

      <template #dropdown-menu>
        <b-dropdown-item
          class="go-social-share__dropdown-item"
          @click="onCopyLinkClick"
        >
          <div class="go-social-share__dropdown-item-link">
            <go-icon
              name="link"
              pack="bi"
              size="18"
              has-no-margin
            />

            Link kopieren
          </div>
        </b-dropdown-item>

        <b-dropdown-item
          v-for="(network) in networks"
          :key="`social-share-item-${network.key}`"
          class="go-social-share__dropdown-item"
        >
          <nuxt-social-share
            class="go-social-share__dropdown-item-link"
            :network="network.key"
            :title="network.value"
            :url="shareUrl"
            :style="[
              network.key === 'email' ? '--color-brand: #000;' : '',
            ]"
          >
            <template #label>{{ network.value }}</template>

            <template #icon>
              <go-icon
                :name="network.iconDropdown
                  ? network.iconDropdown.name
                  : network.icon.name
                "
                :pack="network.iconDropdown
                  ? network.iconDropdown.pack
                  : network.icon.pack
                "
                size="18"
                has-no-margin
              />
            </template>
          </nuxt-social-share>
        </b-dropdown-item>

        <client-only>
          <b-dropdown-item
            v-if="isShareSupported"
            class="go-social-share__dropdown-item"
            @click="useNativeShare"
          >
            <div class="go-social-share__dropdown-item-link">
              <go-icon
                name="share"
                pack="bi"
                size="18"
                has-no-margin
              />

              Weitere Apps...
            </div>
          </b-dropdown-item>
        </client-only>
      </template>
    </go-dropdown>

    <div v-else class="go-social-share__list social-share-list">
      <button
        :class="[
          'social-share-list__item',
          'social-share-list__item--copy-link',
        ]"
        type="button"
        aria-label="Link kopieren"
        @click="onCopyLinkClick"
      >
        <span v-b-tooltip.hover.top="'Link kopieren'">
          <go-icon
            name="link"
            pack="bi"
            size="28"
            has-no-margin
          />
        </span>
      </button>

      <nuxt-social-share
        v-for="(network) in networks"
        :key="network.key"
        :class="[
          'social-share-list__item',
          `social-share-list__item--${network.key}`,
        ]"
        :label="false"
        :network="network.key"
        :title="network.value"
        :url="shareUrl"
      >
        <template #icon>
          <div
            v-b-tooltip.hover.top="network.value"
            class="social-share-list__item-inner"
          >
            <go-icon
              :name="network.icon.name"
              :pack="network.icon.pack"
              size="28"
              has-no-margin
            />
          </div>
        </template>
      </nuxt-social-share>

      <div
        :class="[
          'social-share-list__item',
          `social-share-list__item--copy-link`,
        ]"
        @click="useNativeShare"
      >
        <div
          v-b-tooltip.hover.top="'Weitere Apps...'"
          class="social-share-list__item-inner"
        >
          <go-icon
            name="outline-ios-share"
            pack="ic"
            size="28"
            has-no-margin
          />
        </div>
      </div>
    </div>

    <client-only>
      <teleport to="body">
        <div class="notification-container position-fixed p-3 bottom-0 start-0">
          <go-toast
            v-model="showNotification"
            :variant="copySuccessfull ? 'success' : 'danger'"
            title="Link kopiert!"
          >
            Der Link des Artikels wurde erfolgreich kopiert!
          </go-toast>
        </div>
      </teleport>
    </client-only>
  </div>
</template>

<script setup lang="ts">
import type { SocialShareProperties } from '@/interfaces/components/misc.interface'; // eslint-disable-line max-len
import { useShare } from '@vueuse/core';

const { share, isSupported: isShareSupported } = useShare();

const properties = withDefaults(defineProps<SocialShareProperties>(), {
  networks: undefined,
  isNoDropdown: false,
  title: undefined,
  description: undefined,
});

checkComponentPropertyValidity(properties.networks, 'networks', 'social-share', true); // eslint-disable-line max-len

const route = useRoute();
const runtimeConfig = useRuntimeConfig();
const { siteUrl } = runtimeConfig.public;
const copySuccessfull = ref(false);
const showNotification = ref(false);
const shareUrl = computed(() => `${siteUrl}${route.fullPath}`);

watch(() => copySuccessfull.value, () => {
  if (copySuccessfull.value) {
    showNotification.value = true;
  }
});

async function onCopyLinkClick(): Promise<void> {
  const url = window.location.href;
  const { copy, copied } = useClipboard();

  await copy(url);

  copySuccessfull.value = copied.value;
}

function useNativeShare() {
  const url = window.location.href;

  share({
    title: properties.title,
    text: properties.description,
    url: url,
  });
}
</script>

<style lang="scss">
.go-social-share {
  .go-dropdown {
    .btn.dropdown-toggle {
      min-width: 150px;

      .nuxt-icon svg,
      .nuxt-icon span {
        transform: scale(1);
      }

      &:hover {
        .nuxt-icon svg,
        .nuxt-icon span {
          transform: scale(1.2);
        }
      }
    }

    .dropdown-item {
      padding: spacing(1.5) spacing(3);
      font-size: 14px;

      .go-social-share__dropdown-item-link {
        @include flex($align: center, $gap: spacing(2));
        width: 100%;
        color: $color-black;
      }
    }
  }

  .social-share-list {
    @include flex($align: center,$gap: spacing(3));

    &__item {
      display: block;
      height: 28px;
      border: none;
      background: none;
      padding: 0;
      color: $color-black;

      &:hover {
        cursor: pointer;

        .nuxt-icon {
          & > svg {
            transform: none;
          }
        }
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

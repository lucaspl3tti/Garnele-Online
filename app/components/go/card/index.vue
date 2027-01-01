<template>
  <b-card
    :class="[
      'go-card',
      {
        'is-full-link': isFullLink,
      },
    ]"
    :img-src="imgSrc"
    :img-alt="imgAlt"
    :header-class="{ 'd-none': hideHeader}"
    :footer-class="{ 'd-none': hideFooter}"
  >
    <nuxt-link
      v-if="isFullLink && link"
      class="go-card__full-link"
      :to="link"
      :title="linkText"
    />
    <template #header>
      <slot name="header" />
    </template>

    <template #img>
      <slot name="img" />
    </template>

    <slot />

    <template #footer>
      <slot name="footer" />

      <slot name="action">
          <component
            :is="linkElementTag"
            v-if="link"
            class="go-card__action"
            :href="!isFullLink ? link : undefined"
          >
            {{ linkText }}
            <go-icon name="arrow-right" pack="bi" size="20" />
          </component>
      </slot>
    </template>
  </b-card>
</template>

<script setup lang="ts">
import type { CardProperties } from '@/interfaces/components/misc.interface'; // eslint-disable-line max-len

const properties = withDefaults(defineProps<CardProperties>(), {
  imgSrc: undefined,
  imgAlt: undefined,
  showFooterAlways: undefined,
  hideHeader: false,
  link: undefined,
  linkText: 'Mehr erfahren',
  isFullLink: false,
});

const linkElementTag = computed(() => properties.isFullLink ? 'div' : 'a');

const hideFooter = computed(() => !properties.showFooterAlways && !properties.link);
</script>

<style lang="scss">
.go-card {
  &.card {
    height: 100%;
    box-shadow: none;
    border: 1px solid $color-gray-150;
    border-radius: 20px;
    background-color: $color-white;
    overflow: hidden;
    transition: all 0.2s ease-in-out;

    &.is-full-link {
      &:hover {
        box-shadow: 0 24px 40px -28px rgba($color-black, 18%);
        translate: 0 -4px;
        cursor: pointer;

        .go-card__action {
          color: $color-secondary-700;

          .nuxt-icon svg,
          .nuxt-icon span {
            translate: spacing(1) 0;
          }
        }
      }
    }

    .card-body {
      display: flex;
      flex-flow: column;
      padding-bottom: 0;
    }

    .card-title {
      font-family: $font-editorial;
    }

    .card-text {
      margin: 0 0 spacing(3);
      font-size: 18px;

      p {
        margin-bottom: 0;
      }
    }

    .card-footer {
      margin: 0 spacing(4);
      border-top: 1px solid $color-gray-200;
      border-radius: 0 0 12px 12px;
      background-color: $color-white;
      padding: spacing(2) 0 spacing(4);
    }
  }

  &__image-wrapper {
    position: relative;

    img {
      display: block;
      width: 100%;
      aspect-ratio: 3/2;
      border-radius: 12px 12px 0 0;
      object-fit: cover;
    }
  }

  &__full-link {
    position: absolute;
    inset: 0;
  }

  &__action {
    @include flex($align: center, $gap: spacing(1.5), $inline: true);
    color: $color-secondary-700;
    font-size: 18px;
    transition: color $animation-speed;

    .nuxt-icon svg,
    .nuxt-icon span {
      margin-bottom: 0;
      transition: translate $animation-speed, transform $animation-speed;
    }
  }
}

@include tablet-up {
  .go-card {
    &.card {
        &-title {
          font-size: $font-size-h4;
        }
    }
  }
}

</style>

<template>
  <span
    :class="[
      'go-link',
      `go-link--${theme}`,
    ]"
  >
    <nuxt-link
      v-if="!isExternal"
      :to="to"
      :title="title"
    >
      <span :class="[{ 'hover-underline': !noUnderline }]"><slot /></span>
      <slot name="append" />
    </nuxt-link>

    <a
      v-else
      :href="to"
      :target="target"
      :rel="rel"
      :title="title"
    >
      <span :class="[{ 'hover-underline': !noUnderline }]"><slot /></span>
      <slot name="append" />
    </a>
  </span>
</template>

<script setup lang="ts">
import type { LinkProperties } from '@/interfaces/components/misc.interface';
import { colorVariantsBasic, linkTarget } from '@/consts/misc.consts';

const properties = withDefaults(defineProps<LinkProperties>(), {
  to: '',
  title: '',
  theme: 'secondary',
  target: '_blank',
  isExternal: false,
  noUnderline: false,
});

/* eslint-disable max-len */
checkComponentPropertyValidity(properties.to, 'to', 'link', true);
checkComponentPropertyValidity(properties.title, 'title', 'link', true);
checkComponentPropertyValidity(properties.theme, 'theme', 'link', true, colorVariantsBasic);
checkComponentPropertyValidity(properties.target, 'target', 'link', true, linkTarget);
/* eslint-enable max-len */

const rel = computed<string>((): string => properties.target === '_blank'
  ? 'noopener noreferrer'
  : '',
);
</script>

<style lang="scss">
.go-link {
  a {
    @include flex($align: center, $gap: spacing(1.5), $inline: true);
    color: $color-secondary;
    transition: color $animation-speed, background-size $animation-speed;

    .nuxt-icon svg,
    .nuxt-icon span {
      margin-left: spacing(1.5);
      transform: translateX(0);
      transition: transform $animation-speed;
    }

    &:hover {
      color: $color-secondary-700;

      .nuxt-icon svg,
      .nuxt-icon span {
        transform: translateX(spacing(1));
      }
    }
  }

  &.go-link--primary {
    a {
      color: $color-primary;

      &:hover {
        color: color.adjust($color-primary, $lightness: -10%);
      }
    }
  }

  &.go-link--light {
    a {
      color: $color-white;

      &:hover {
        color: $color-gray-300;
      }
    }
  }

  &.go-link--dark {
    a {
      color: $color-black;

      &:hover {
        color: $color-black;
      }
    }
  }
}
</style>

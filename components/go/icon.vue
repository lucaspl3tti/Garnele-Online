<template>
  <span class="go-icon-wrapper">
    <nuxt-icon
      v-if="pack === 'go'"
      :name="name"
      :class="`nuxt-icon--go go-icon go-icon-${name}`"
      filled
      :style="`width: ${size}px; height: ${size}px; color: ${color};`"
    />

    <span
      v-else
      :class="`nuxt-icon nuxt-icon--custom ${pack}-icon ${pack}-icon-${name}`"
      :style="`width: ${size}px; height: ${size}px;`"
    >
      <icon
        :name="`${pack}:${name}`"
        :size="size"
        :color="color"
        :style="`width: ${size}px; height: ${size}px;`"
      />
    </span>
  </span>
</template>

<script setup>
/**
 * GO Pack:
 * Uses the nuxt-icons module to easily import all svgs from ~/assets/icons
 * For documentation look at: https://nuxt.com/modules/icons
 *
 * Other Packs:
 * Uses the <icon /> component from the nuxt-icon module.
 * For all available icons look here: https://icones.js.org
 */

const properties = defineProps({
  name: {
    type: String,
    default: 'arrow-right',
  },

  pack: {
    type: String,
    default: 'bi',
  },

  size: {
    type: [String, Number],
    default: '24',
  },

  color: {
    type: String,
    default: 'currentColor',
  },
})
</script>

<style lang="scss">
.nuxt-icon {
  &--go {
    & > svg {
      width: inherit;
      height: inherit;
    }
  }

  &--custom {
    position: relative;

    svg {
      position: relative;
      top: 0;
      width: inherit;
      height: inherit;
    }
  }
}
</style>

<template>
  <span class="go-icon-wrapper">
    <nuxt-icon
      v-if="pack === 'go'"
      :name="name"
      :class="[`nuxt-icon--go`, ...getIconClasses()]"
      filled
      :style="`width: ${size}px; height: ${size}px; color: ${color};`"
    />

    <span
      v-else
      :class="['nuxt-icon', 'nuxt-icon--custom', ...getIconClasses()]"
      :style="`width: ${size}px; height: ${size}px;`"
    >
      <client-only>
        <icon
          :name="`${pack}:${name}`"
          :size="size"
          :color="color"
          :style="`width: ${size}px; height: ${size}px;`"
        />
      </client-only>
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

  hasNoMargin: {
    type: Boolean,
    default: false,
  },

  hasNoDefaultAnimation: {
    type: Boolean,
    default: false,
  },
})

function getIconClasses() {
  return [
    `${properties.pack}-icon`,
    `${properties.pack}-icon-${properties.name}`,
    properties.hasNoMargin ? 'nuxt-icon--no-margin' : '',
    properties.hasNoDefaultAnimation ? 'nuxt-icon--no-default-animation' : '',
  ]
}
</script>

<style lang="scss">
.go-icon-wrapper {
  display: inline-block;
}

.nuxt-icon {
  display: inline-block;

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

  &--no-margin {
    margin: 0 !important;

    svg {
      margin: 0 !important;
    }
  }

  &--no-default-animation {
    svg {
      transform: translateX(0) !important;
    }
  }

  svg {
    top: -1px;
    margin-left: spacing(1);
    margin-bottom: 0;
  }
}
</style>

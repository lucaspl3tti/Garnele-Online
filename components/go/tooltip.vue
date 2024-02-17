<template>
  <div class="go-tooltip">
    <rx-tooltip-provider>
      <rx-tooltip-root>
        <rx-tooltip-trigger as-child>
          <slot name="trigger">
            <b-button
              variant="primary"
              size="md"
              class="go-tooltip__trigger"
            >
              <span class="btn-text">
                {{ triggerText }}
              </span>

              <go-icon
                v-if="triggerIcon"
                :name="triggerIcon.name"
                :pack="triggerIcon.pack"
                size="24"
              />
            </b-button>
          </slot>
        </rx-tooltip-trigger>
        <rx-tooltip-portal>
          <rx-tooltip-content>
            <slot>{{ text }}</slot>
            <rx-tooltip-arrow size="8" />
          </rx-tooltip-content>
        </rx-tooltip-portal>
      </rx-tooltip-root>
    </rx-tooltip-provider>
  </div>
</template>

<script setup>
// eslint-disable-next-line
const properties = defineProps({
  text: {
    type: String,
    default: '',
  },

  triggerText: {
    type: String,
    default: '',
  },

  triggerIcon: {
    type: Object,
    default: () => ({}),
  },
})
</script>

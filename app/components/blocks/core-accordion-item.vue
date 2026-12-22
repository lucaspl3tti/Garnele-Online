<template>
  <div class="wp-block-accordion-item" :class="{ 'is-open': isOpen }">
    <h3 class="wp-block-accordion-heading">
      <button
        type="button"
        class="wp-block-accordion-heading__toggle"
        :aria-expanded="isOpen"
        @click="toggle"
      >
        <span class="wp-block-accordion-heading__toggle-title" v-html="headingTitle" />
        <span class="wp-block-accordion-heading__toggle-icon" aria-hidden="true" />
      </button>
    </h3>
    <div class="wp-block-accordion-panel">
      <div class="wp-block-accordion-panel__inner">
        <template
          v-for="(innerBlock, index) in panelBlocks"
          :key="innerBlock?.clientId ?? index"
        >
          <BlockComponent v-if="innerBlock" :block="innerBlock" />
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ComputedRef, Ref } from 'vue';

const props = defineProps<{ block: any }>();

const html = computed(() => props.block?.renderedHtml ?? '');

const autoclose = inject<ComputedRef<boolean>>('accordionAutoclose', computed(() => false));
const openItemId = inject<Ref<string | null>>('accordionOpenItemId', ref(null));
const itemId = props.block?.clientId ?? '';

const localOpen = ref(/&quot;openByDefault&quot;:\s*true/.test(html.value));

const isOpen = computed({
  get: () => (autoclose.value ? openItemId.value === itemId : localOpen.value),
  set: (val: boolean) => {
    if (autoclose.value) {
      openItemId.value = val ? itemId : null;
    } else {
      localOpen.value = val;
    }
  },
});

function toggle() {
  isOpen.value = !isOpen.value;
}

const headingBlock = computed(() =>
  (props.block?.innerBlocks as any[] | undefined)
    ?.find((b) => b?.name === 'core/accordion-heading'),
);

const headingTitle = computed(() => {
  const hHtml: string = headingBlock.value?.renderedHtml ?? '';
  return hHtml.match(
    /<span class="wp-block-accordion-heading__toggle-title">([\s\S]*?)<\/span>/i,
  )?.[1]?.trim() ?? '';
});

const panelBlock = computed(() =>
  (props.block?.innerBlocks as any[] | undefined)
    ?.find((b) => b?.name === 'core/accordion-panel'),
);

const panelBlocks = computed(() => (panelBlock.value?.innerBlocks as any[]) ?? []);
</script>

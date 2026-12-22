<template>
  <go-dropdown
    :id="`dropdown-${id}`"
    variant="primary"
    :dropdown-items="filterOptions"
    :initial-active-index="initialIndex"
    @dropdown-item-click="onClickDropdownItem"
  >
    <template #button-text>
      Sortieren nach: {{ activeItem?.value }}
    </template>
  </go-dropdown>
</template>

<script setup lang="ts">
import type { FilteringProperties } from '@/interfaces/components/misc.interface'; // eslint-disable-line max-len

const properties = withDefaults(defineProps<FilteringProperties>(), {
  id: undefined,
  filterOptions: undefined,
  initialIndex: 0,
});

checkComponentPropertyValidity(properties.id, 'id', 'filtering', true);
checkComponentPropertyValidity(properties.filterOptions, 'filter-options', 'filtering', true); // eslint-disable-line max-len

const emit = defineEmits(['filter-change']);

const activeItem = ref(properties.filterOptions[properties.initialIndex ?? 0]);

function onClickDropdownItem(index: number) {
  activeItem.value = properties.filterOptions[index];
  emit('filter-change', index);
}
</script>

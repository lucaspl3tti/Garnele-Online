<template>
  <go-dropdown
    :id="`dropdown-${id}`"
    variant="primary"
    :dropdown-items="filterOptions"
    @dropdown-item-click="onClickDropdownItem"
  >
    <template #button-text>
      Sortieren nach: {{ activeItem?.value }}
    </template>
  </go-dropdown>
</template>

<script setup>
const properties = defineProps({
  id: {
    type: String,
    default: '',
    required: true,
  },

  filterOptions: {
    type: Array,
    default: () => [],
    required: true,
  },
})

const emit = defineEmits(['filter-change'])

const activeItem = ref(properties.filterOptions[0])

function onClickDropdownItem(index) {
  activeItem.value = properties.filterOptions[index]
  emit('filter-change', index)
}
</script>

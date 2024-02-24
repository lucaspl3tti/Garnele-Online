<template>
  <main class="garnele-online garnele-online--styleguide">
    <go-breadcrumb :items="breadcrumbItems" />

    <div class="page-content">
      <go-tooltip
        text="This is a tooltip!"
        trigger-text="hover me"
        :trigger-icon="{ name: 'arrow-right', pack: 'bi' }"
      />
    </div>
  </main>
</template>

<script setup>
const emit = defineEmits(['page-loaded'])

const breadcrumbItems = ref([
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'styleguide', text: 'Styleguide' },
])

onMounted(() => {
  emit('page-loaded')
})

// eslint-disable-next-line
function placeholder() {}
</script>

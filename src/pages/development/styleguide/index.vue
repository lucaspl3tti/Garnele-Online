<template>
  <main class="garnele-online garnele-online--styleguide">
    <go-breadcrumb :items="breadcrumbItems" />

    <div v-show="!isLoading" class="page-content">
      Dies ist ein Test!
    </div>

    <div v-show="isLoading" class="loading">
      <go-loader-dots variant="spinning" theme="dark" size="md" />
    </div>
  </main>
</template>

<script setup lang="ts">
import type { BreadcrumbItem } from '@/interfaces/components/misc.interface';

const emit = defineEmits(['page-loaded']);
const isLoading = ref(true);

const breadcrumbItems: Ref<BreadcrumbItem[]> = ref([
  { id: 'home', text: 'Garnele-Online.de', href: '/' },
  { id: 'styleguide', text: 'Styleguide' },
]);

definePageMeta({
  middleware: ['dev-pages-client'],
});

onMounted(() => {
  isLoading.value = false;
  emit('page-loaded');
});
</script>

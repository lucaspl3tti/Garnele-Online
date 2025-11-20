<template>
  <b-form-group
    :id="id"
    :label="label"
    :label-for="labelFor"
    :description="description"
  >
    <slot />
  </b-form-group>
</template>

<script setup lang="ts">
import type { FormGroupProperties } from '@/interfaces/components/form.interface'; // eslint-disable-line max-len

const properties = withDefaults(defineProps<FormGroupProperties>(), {
  id: undefined,
  label: undefined,
  labelFor: undefined,
  description: undefined,
});

checkComponentPropertyValidity(properties.id, 'id', 'form-group', true);
</script>

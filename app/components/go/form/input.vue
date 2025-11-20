<template>
  <b-form-input
    :id="id"
    v-model="model"
    :type="type"
    :placeholder="placeholder"
    :trim="trim"
  >
    <slot />
  </b-form-input>
</template>

<script setup lang="ts">
import type { FormInput } from '@/interfaces/components/form.interface';
import { inputTypes } from '@/consts/misc.consts';

const model = defineModel<string|null>({ default: null, required: true });

const properties = withDefaults(defineProps<FormInput>(), {
  id: undefined,
  type: 'text',
  placeholder: undefined,
  trim: false,
});

checkComponentPropertyValidity(properties.id, 'id', 'form-input', true);
checkComponentPropertyValidity(properties.type, 'type', 'form-input', true, inputTypes); // eslint-disable-line max-len
</script>

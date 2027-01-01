<template>
  <component
    :is="componentToRender"
    v-if="componentToRender"
    :block="block"
    :style="blockStyle"
  />
</template>

<script setup>
import { pascalCase } from 'scule';
import { computed, resolveComponent, getCurrentInstance } from 'vue';

const properties = defineProps({
  block: { type: null, required: true },
});

const registrationCache = new Map();
const instance = getCurrentInstance();

function isComponentRegistered(name) {
  if (registrationCache.has(name)) {
    return registrationCache.get(name);
  }

  if (!instance) {
    registrationCache.set(name, false);
    return false;
  }

  const appComponents = instance.appContext.components;
  const isGlobal = name in appComponents;
  const localComponents = instance.type.components;
  const isLocal = !!(localComponents && name in localComponents);
  const result = isGlobal || isLocal;

  registrationCache.set(name, result);
  return result;
}
const { hot } = import.meta;
if (hot) {
  hot.on('vite:beforeUpdate', () => {
    registrationCache.clear();
  });
}

const blockStyle = computed(() => {
  const html = properties.block?.renderedHtml ?? '';
  const firstTag = html.match(/^\s*<[^>]+>/)?.[0] ?? '';
  const matchedStyles = firstTag.match(/style="([^"]+)"/i)?.[1];

  return matchedStyles ?? undefined;
});

const componentToRender = computed(() => {
  if (properties.block.parentClientId === null || properties.block.parentClientId === void 0) {
    if (properties.block.name) {
      const componentName = pascalCase(properties.block.name);

      if (isComponentRegistered(componentName)) {
        return resolveComponent(componentName);
      }
    }
    return resolveComponent('EditorBlock');
  }
  return void 0;
});
</script>

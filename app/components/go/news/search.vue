<template>
  <client-only>
    <go-form class="news__search" @submit.prevent="onSubmit">
      <go-form-group
        id="form-group-news-search"
        description="Suche nach Artikel-Namen."
        label="Suchtext eingeben..."
        label-for="news-search-input"
      >
        <go-form-input id="news-search-input" v-model="searchText" trim />
      </go-form-group>

      <go-button type="submit" variant="secondary" is-icon-btn>
        Submit
      </go-button>
    </go-form>
  </client-only>
</template>

<script setup lang="ts">
import type { NewsSearch } from '@/interfaces/components/news.interface';

const properties = withDefaults(defineProps<NewsSearch>(), {
  articlesToSearchThrough: undefined,
});

checkComponentPropertyValidity(properties.articlesToSearchThrough, 'articles-to-search-through', 'news-search', true); // eslint-disable-line max-len

const emit = defineEmits(['searched']);

const searchText = ref('');

function onSubmit(): void {
  const results = [...properties.articlesToSearchThrough].filter((article) => {
    article.title.includes(searchText.value);
  });

  emit('searched', results);
}
</script>

<template>
  <client-only>
    <b-form class="news__search" @submit.prevent="onSubmit">
      <b-form-group
        id="form-group-news-search"
        description="Suche nach Artikel-Namen."
        label="Suchtext eingeben..."
        label-for="news-search-input"
      >
        <b-form-input id="news-search-input" v-model="searchText" trim />
      </b-form-group>

      <b-button type="submit" variant="secondary" class="btn-icon">
        Submit
      </b-button>
    </b-form>
  </client-only>
</template>

<script>
export default {
  props: {
    articlesToSearchThrough: {
      type: Array,
      default: () => [],
    },
  },

  emits: ['searched'],

  data() {
    return {
      searchText: '',
    }
  },

  methods: {
    onSubmit() {
      const results = this.articlesToSearchThrough.filter((article) =>
        article.title.includes(this.searchText)
      )

      this.$emit('searched', results)
    },
  },
}
</script>

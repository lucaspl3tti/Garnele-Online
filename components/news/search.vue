<template>
  <BForm @submit.prevent="onSubmit" class="news__search">
    <BFormGroup
      id="form-group-news-search"
      description="Suche nach Artikel-Namen."
      label="Suchtext eingeben..."
      label-for="news-search-input"
    >
      <BFormInput id="news-search-input" v-model="searchText" trim />
    </BFormGroup>

    <BButton type="submit" variant="secondary" class="btn-icon">Submit</BButton>
  </BForm>
</template>

<script>
export default {
  emits: ['searched'],

  props: {
    articlesToSearchThrough: {
      type: Array,
      default: () => []
    },
  },

  data() {
    return {
      searchText: ''
    }
  },

  methods: {
    onSubmit() {
      const results =
        this.articlesToSearchThrough.filter(article => article.title.includes(this.searchText))

      this.$emit('searched', results)
    },
  },
}
</script>

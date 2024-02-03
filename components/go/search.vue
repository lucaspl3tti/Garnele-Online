<template>
  <client-only>
    <div ref="search" class="go-search" @submit.prevent="onSubmitSearch">
      <form
        v-if="showSearchInput"
        ref="searchForm"
        class="go-search__form"
      >
        <b-form-input
          ref="searchInput"
          id="search-input"
          v-model="searchText"
          placeholder="Suchtext eingeben..."
          trim
        />

        <b-button type="submit" variant="secondary">
          <span class="btn-text">Suchen</span>
          <go-icon name="search" pack="bi" size="20" />
        </b-button>
      </form>

      <div class="go-search__toggle" @click="onClickSearchToggle">
        <go-icon name="search" pack="bi" size="24" />
      </div>
    </div>
  </client-only>
</template>

<script setup>
const properties = defineProps({
  isNotHiddenInitially: {
    type: Boolean,
    default: false,
  }
})

const search = ref('')
const searchForm = ref('')
const searchInput = ref('')

const searchText = ref('')
const showSearchInput = ref(false)

function onSubmitSearch() {
  if (searchText.value.length === 0) return

  showSearchInput.value = false

  const searchValue = encodeURIComponent(searchText.value)
  searchText.value = ''

  window.location.href = `/search?value=${searchValue}`
}

async function onClickSearchToggle() {
  if (showSearchInput.value) {
    search.value.classList.remove('show-search')
    await sleep(330)
  }

  showSearchInput.value = !showSearchInput.value

  if (showSearchInput.value) {
    await sleep(330)
    search.value.classList.add('show-search')

    await sleep(330)
    searchInput.value.focus()
  }
}
</script>

<style lang="scss">
.go-search {
  &.show-search {
    .go-search__form {
      opacity: 1;
    }
  }

  &__form {
    position: absolute;
    top: 70px;
    left: 0;
    display: flex;
    align-items: center;
    gap: spacing(3);
    width: 100vw;
    padding: spacing(4) spacing(6);
    background-color: $color-primary;
    box-shadow:
      0 2px 6px 0 rgba($color: $color-black, $alpha: 0.5),
      inset 0 7px 9px -7px rgba($color: $color-black, $alpha: 0.65);
    opacity: 0;
    transition: opacity $animation-speed;

    .form-control {
      flex: 1 1 auto;
      width: auto;
      height: 50px;
    }
  }

  &__toggle {
    cursor: pointer;
  }
}

@include tablet-down {
  .go-search {
    &__form {
      .btn {
        min-width: 0;
        width: 50px;
        height: 50px;
        padding: spacing(3);

        .btn-text {
          display: none;
        }

        .nuxt-icon {
          margin-left: 0;
        }
      }
    }
  }
}

@include tablet-up {
  .go-search {
    &__form {
      justify-content: center;

      .form-control {
        flex: 0 0 auto;
        width: 500px;
      }

      .btn {
        .nuxt-icon {
          margin-left: spacing(2);
        }
      }
    }

    &__toggle {
      transform: scale(1);
      transition: transform $animation-speed;

      &:hover {
        transform: scale(1.2);
      }
    }
  }
}

@include desktop-up {
  .go-search {
    &__form {
      top: 90px;
      padding: spacing(6);
    }
  }
}
</style>

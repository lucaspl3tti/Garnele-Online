<template>
  <div ref="search" class="go-search" @submit.prevent="onSubmitSearch">
    <transition>
      <form v-if="toggled" ref="searchForm" class="go-search__form">
        <b-form-input
          id="search-input"
          ref="searchInput"
          v-model="searchText"
          placeholder="Suchtext eingeben..."
          trim
        />

        <b-button type="submit" variant="secondary">
          <span class="btn-text">Suchen</span>
          <go-icon name="search" pack="bi" size="20" />
        </b-button>
      </form>
    </transition>

    <client-only>
      <div
        id="searchToggle"
        ref="searchToggle"
        v-b-tooltip.hover.bottom="'Suchen'"
        class="go-search__toggle"
        @click="onClickSearchToggle"
      >
        <go-icon name="search" pack="bi" size="24" has-no-margin />
      </div>
    </client-only>
  </div>
</template>

<script setup>
// eslint-disable-next-line
const properties = defineProps({
  isNotHiddenInitially: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['toggled'])

const search = ref('')
const searchForm = ref('')
const searchInput = ref('')
const searchToggle = ref('')

const searchText = ref('')
const toggled = ref(false)

onMounted(() => {
  onClickOutside(search, (event) => handleClickOutside(event))
})

function onSubmitSearch() {
  if (searchText.value.length === 0) return

  toggled.value = false

  const searchValue = encodeURIComponent(searchText.value)
  searchText.value = ''

  window.location.href = `/search?value=${searchValue}`
}

async function onClickSearchToggle() {
  toggled.value = !toggled.value
  await sleep(100)
  const { focused } = useFocus(searchInput, { initialValue: true })

  if (toggled.value) {
    emit('toggled')

    await sleep(500)
    focused.value = true
  }
}

async function handleClickOutside(event) {
  const { target } = event
  const headerMainBar = document.querySelector('#headerMainBar')
  const megaMenuToggle = document.querySelector('#megaMenuToggle')

  if (headerMainBar.contains(target) && !megaMenuToggle.contains(target)) {
    return
  }

  if (toggled.value) {
    toggled.value = false
  }
}
</script>

<style lang="scss">
.go-search {
  &__form {
    position: absolute;
    top: 70px;
    left: 0;
    display: flex;
    align-items: center;
    gap: spacing(3);
    width: 100%;
    border-radius: 0 0 32px 32px;
    padding: spacing(5) spacing(6);
    background-color: $color-primary;
    box-shadow: 0 2px 6px 0 rgba($color: $color-black, $alpha: 0.5),
      inset 0 7px 9px -7px rgba($color: $color-black, $alpha: 0.65);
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

        .nuxt-icon,
        .nuxt-icon svg {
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
          transform: scale(1);

          svg {
            top: -3px;
          }
        }

        &:hover {
          .nuxt-icon {
            transform: scale(1.2);
          }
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

@include tablet-portrait-up {
  .go-search {
    &__form {
      width: 90%;
      left: 50%;
      transform: translateX(-50%);
    }
  }
}

@include desktop-up {
  .go-search {
    &__form {
      top: 90px;
      width: 80%;
      padding: spacing(6);
    }
  }
}
</style>

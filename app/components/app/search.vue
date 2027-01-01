<template>
  <div class="go-search">
    <div
      id="searchToggle"
      v-b-tooltip.hover.bottom="'Suchen'"
      class="go-search__toggle"
      tabindex="0"
      role="button"
      :aria-expanded="toggled"
      aria-label="Suchen"
      @click="onClickSearchToggle"
      @keydown.enter.prevent="onClickSearchToggle"
      @keydown.space.prevent="onClickSearchToggle"
    >
      <go-icon name="search" pack="bi" size="22" has-no-margin />
    </div>

    <teleport to="body">
      <transition name="search-overlay">
        <div v-if="toggled" class="go-search__overlay" @click.self="closeSearch">
          <div class="go-search__overlay-content">
            <div class="go-search__overlay-header">
              <div>
                <span class="go-search__label">Suche im Magazin</span>
                <h2 class="go-search__heading">Finde Beiträge und Themen</h2>
              </div>
              <button
                class="go-search__close"
                type="button"
                aria-label="Suche schließen"
                @click="closeSearch"
              >
                <go-icon name="x-lg" pack="bi" size="18" has-no-margin />
              </button>
            </div>

            <form
              class="go-search__form"
              @submit.prevent="onSubmitSearch"
              @keydown="onSearchKeydown"
              @keyup="onSearchKeyup"
            >
              <div class="go-search__input-wrapper">
                <go-icon
                  name="search"
                  pack="bi"
                  size="18"
                  class="go-search__input-icon"
                  has-no-margin
                />
                <label for="search-input" class="visually-hidden">
                  Suchbegriff eingeben
                </label>
                <go-form-input
                  id="search-input"
                  ref="searchInput"
                  v-model="searchText"
                  placeholder="Suchtext eingeben..."
                  trim
                />
              </div>
              <go-button tag="button" type="submit" variant="primary">
                <span class="btn-text">Suchen</span>
                <go-icon name="arrow-right" pack="bi" size="18" />
              </go-button>
            </form>

            <div class="go-search__body">
              <div class="go-search__section go-search__topics">
                <div class="go-search__section-headline">
                  Beliebte Themen
                </div>

                <div class="go-search__topics__list">
                  <go-badge
                    v-for="topic in topics"
                    :key="topic.id"
                    pill
                    size="md"
                    :title="topic.name"
                    :to="`/search?value=${topic.name}`"
                    variant="secondary"
                    @click="($event: MouseEvent) => onClickTopicBadge($event, topic.name)"
                  >
                    {{ topic.name }}
                  </go-badge>
                </div>
              </div>

              <div
                v-if="searchInitiated"
                class="go-search__section go-search__top-results"
              >
                <div class="go-search__section-headline">
                  Direkte Treffer
                </div>

                <div class="go-search__top-results__list">
                  <div v-if="isSearching" class="go-search__top-results__loading">
                    <go-loader-dots theme="dark" />
                  </div>

                  <template v-else-if="searchResults.length > 0">
                    <app-search-result-card
                      v-for="result in searchResults"
                      :key="result.link"
                      :featured-image="result.featuredImage"
                      :link="result.link"
                      :title="result.title"
                      :meta="getResultMeta(result)"
                      @click="closeSearch"
                    />

                    <go-button
                      class="go-search__show-results"
                      tag="button"
                      variant="primary"
                      @click="onSubmitSearch"
                    >
                      <span class="btn-text">Zeige alle Ergebnisse</span>
                      <go-icon name="arrow-right" pack="bi" size="18" />
                    </go-button>
                  </template>

                  <p v-else class="go-search__top-results__empty">
                    Keine Ergebnisse für „{{ searchText }}" gefunden.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </teleport>
  </div>
</template>

<script setup lang="ts">
import type { AppSearchProperties } from '@/interfaces/app/general.interface';
import type { FormattedArticle } from '@/interfaces/app/articles.interface';
import transformGraphQLResponse from '@/composables/wordpress/graphql/transformGraphQLResponse';
import handleArticlesGqlData from '@/composables/wordpress/graphql/handleArticlesGqlData';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const properties = withDefaults(defineProps<AppSearchProperties>(), {
  isNotHiddenInitially: false,
});

const emit = defineEmits(['toggled']);

const searchInput = ref();
const searchText = ref('');
const toggled = ref(false);
const searchResults = ref<FormattedArticle[]>([]);
const isSearching = ref(false);
const searchInitiated = ref(false);

const topics = ref([
  { id: 'garnelen', name: 'Garnelen' },
  { id: 'krebse', name: 'Krebse' },
  { id: 'fische', name: 'Fische' },
  { id: 'pflanzen', name: 'Pflanzen' },
  { id: 'events', name: 'Events' },
]);

function closeSearch() {
  toggled.value = false;
  searchText.value = '';
  searchResults.value = [];
  searchInitiated.value = false;
}

function getResultMeta(article: FormattedArticle): string[] {
  const meta = article.meta as any;
  const tags: string[] = (meta?.tags ?? [])
    .map((t: any) => t.name as string)
    .filter(Boolean);

  return [...new Set([article.category, ...tags].filter(Boolean))].slice(0, 3) as string[];
}

let typingTimer: ReturnType<typeof setTimeout> | undefined;

function onSearchKeydown() {
  clearTimeout(typingTimer);
}

function onSearchKeyup() {
  clearTimeout(typingTimer);

  if (searchText.value.length < 2) {
    searchResults.value = [];
    searchInitiated.value = false;
    return;
  }

  typingTimer = setTimeout(() => void performSearch(), 500);
}

async function performSearch() {
  searchInitiated.value = true;
  isSearching.value = true;

  try {
    const raw = await GqlSearchWpPosts({ searchValue: searchText.value, amount: 5 });
    const transformed = transformGraphQLResponse(raw);
    searchResults.value = handleArticlesGqlData(transformed.posts ?? []);
  } finally {
    isSearching.value = false;
  }
}

onBeforeUnmount(() => clearTimeout(typingTimer));

function onSubmitSearch() {
  if (searchText.value.length === 0) {return;}

  const searchValue = encodeURIComponent(searchText.value);
  closeSearch();

  window.location.href = `/search?value=${searchValue}`;
}

function onClickTopicBadge(event: MouseEvent,topic: string) {
  event.preventDefault();
  window.location.href = `/search?value=${topic}`;
}

async function onClickSearchToggle() {
  toggled.value = !toggled.value;

  if (toggled.value) {
    emit('toggled');

    await delay(100);
    const { focused } = useFocus(searchInput, { initialValue: true });
    await delay(400);
    focused.value = true;
  }
}

useEventListener('keydown', (event: KeyboardEvent) => {
  if (event.key === 'Escape' && toggled.value) {
    closeSearch();
  }
});
</script>

<style lang="scss">
.go-search {
  &__toggle {
    display: flex;
    cursor: pointer;
    color: $color-white;
    transition: color $animation-speed;

    &:hover {
      color: $color-gray-300;
    }

    &:focus {
      color: $color-gray-400;
    }

    &:focus-visible {
      box-shadow: 0 0 10px 2px rgba($color-white, 0.1);
    }
  }

  &__overlay {
    position: fixed;
    inset: 0;
    z-index: $z-model;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    background: rgba($color: $color-black, $alpha: 50%);
    padding-top: spacing(20);
    backdrop-filter: blur(4px);
  }

  &__overlay-content {
    width: min(95%, 760px);
    box-shadow: 0 8px 32px rgba($color: $color-black, $alpha: 15%);
    border-radius: spacing(6) spacing(6) 0 0;

    // background: $color-background;
    background-color: rgba($color-secondary-050, 0.96);
    padding: spacing(8) spacing(10);
  }

  &__overlay-header {
    @include flex($justify: space-between, $align: flex-end);
    margin-bottom: spacing(6);
  }

  &__label {
    display: block;
    margin-bottom: spacing(2);
    color: $color-secondary;
    font-size: $font-size-smaller-mobile;
    font-weight: $font-weight-bold;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  &__heading {
    margin: 0;
    color: $color-black;
    font-family: $font-editorial;
    font-size: $font-size-h2-mobile;
    font-weight: $font-weight-normal;
  }

  &__close {
    @include flex($justify: center, $align: center);
    @include size(40px, 40px);
    flex-shrink: 0;
    border: 1.5px solid $color-gray-200;
    border-radius: 50%;
    background: transparent;
    color: $color-black;
    cursor: pointer;
    transition: background $animation-speed, border-color $animation-speed;

    &:hover {
      border-color: $color-gray-400;
      background: $color-gray-050;
    }
  }

  &__form {
    display: flex;
    align-items: center;
    gap: spacing(3);
    margin-bottom: spacing(4);
  }

  &__input-wrapper {
    position: relative;
    flex: 1;

    .go-search__input-icon {
      pointer-events: none;
      position: absolute;
      top: 50%;
      left: spacing(4);
      z-index: 1;
      color: $color-gray-500;
      transform: translateY(-50%);
    }

    .form-control {
      height: 54px;
      padding-left: spacing(11);
    }
  }

  &__section {
    margin-top: spacing(4);
    border-top: 1px solid $color-gray-200;
    padding-top: spacing(3);
  }

  &__section-headline {
    color: $color-secondary;
    font-weight: 600;
  }

  &__topics {
    &__list {
      display: flex;
      flex-flow: row wrap;
      gap: spacing(2);
      padding-top: spacing(2);
    }
  }

  &__top-results {
    &__list {
      display: grid;
      gap: spacing(2);
      margin-top: spacing(2);
    }

    &__loading {
      @include flex(center, center);
      padding: spacing(4) 0;
    }

    &__empty {
      margin: spacing(3) 0 0;
      color: $color-gray-500;
      font-size: $font-size-smaller;
    }
  }

  &__show-results {
    justify-self: flex-start;
  }
}

.search-overlay-enter-active,
.search-overlay-leave-active {
  transition: opacity $animation-speed;

  .go-search__overlay-content {
    transition: transform $animation-speed ease-out, opacity $animation-speed;
  }
}

.search-overlay-enter-from,
.search-overlay-leave-to {
  opacity: 0;

  .go-search__overlay-content {
    opacity: 0;
    transform: translateY(24px);
  }
}

@include tablet-down {
  .go-search {
    &__overlay {
      padding-top: spacing(10);
    }

    &__overlay-content {
      padding: spacing(6);
    }

    &__heading {
      font-size: $font-size-h3-mobile;
    }

    &__form {
      flex-direction: column;
      align-items: stretch;

      .go-button.btn {
        width: 100%;
      }
    }

    &__footer {
      flex-direction: column;
      align-items: flex-start;
    }

    &__top-results {
      .app-search-result-card {
        &:nth-of-type(4),
        &:nth-of-type(5) {
          display: none;
        }
      }
    }
  }
}
</style>

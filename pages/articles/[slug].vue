<template>
  <main ref="mainElement" class="garnele-online garnele-online--article">
    <go-breadcrumb :items="breadcrumbItems" />

    <div v-if="!isLoading && !error" class="page-content">
      <article class="article">
        <header class="article-header">
          <div class="article-header__title">
            <h1>{{ title }}</h1>

            <p v-html="excerpt" />
          </div>

          <div
            :class="[
              'article-header__info',
              { 'article-header__info--no-toc': !hasToc },
            ]"
          >
            <div class="article-meta">
              <div class="article-author">
                <p>Von {{ author }}</p>
              </div>

              <div class="article-meta__other">
                <p class="meta-info">
                  <span class="create-date">{{ createDate }}</span>
                  <client-only>
                    <span class="read-time">
                      | Lesezeit: {{ readTime }}min
                    </span>
                  </client-only>
                  <span class="last-modified">
                    <br />{{ lastModifiedTime }}
                  </span>
                </p>
              </div>
            </div>

            <div v-if="hasToc" class="article-toc">
              <client-only>
                <p
                  :class="['article-toc__toggle', { show: isOpenToc }]"
                  @click="onClickTocToggle"
                >
                  Inhaltsverzeichnis
                  <go-icon name="chevron-down" pack="bi" size="20" />
                </p>
              </client-only>
            </div>

            <div class="social-sharing">
              <go-social-share :networks="sharingNetworks" />
            </div>

            <div class="article-read">
              <go-speech-synthehis :text="text" />
            </div>
          </div>

          <div class="article-header__toc">
            <client-only>
              <transition>
                <go-table-of-contents
                  v-show="isOpenToc"
                  content-selector="#articleContent"
                  @loaded-headings="onLoadedHeadings"
                  @clicked-item="onClickTocItem"
                />
              </transition>
            </client-only>
          </div>
        </header>

        <section class="article-content">
          <div id="articleContent" ref="articleElement" v-html="html" />
        </section>

        <footer class="article-footer">
          <div class="more-on-topic">
            <div class="more-on-topic__title">
              <p class="h6">
                Mehr zum Thema
              </p>
            </div>

            <div class="more-on-topic__topics">
              <nuxt-link
                v-for="(category, index) in articleCategories"
                :key="index"
                class="keyword keyword--category"
                :to="`/categories/${category}`"
              >
                {{ category.name }}
              </nuxt-link>

              <nuxt-link
                v-for="keyword in keywords"
                :key="keyword.id"
                class="keyword keyword--tag"
                :to="`/tags/${keyword.id}`"
              >
                {{ keyword.name }}
              </nuxt-link>
            </div>
          </div>

          <div class="social-sharing">
            <div class="social-sharing__title">
              <p class="h6">
                Teilen
              </p>
            </div>

            <go-social-share :networks="sharingNetworks" is-no-dropdown />
          </div>
        </footer>
      </article>
    </div>

    <div v-if="!isLoading && error" class="error">
      Der gesuchte Artikel existiert nicht.
    </div>

    <div v-if="isLoading" class="loading">
      <b-spinner label="Spinning"></b-spinner>
    </div>
  </main>
</template>

<script setup>
const route = useRoute()
const router = useRouter()
const slug = route.params.slug
const runtimeConfig = useRuntimeConfig()
const mainElement = ref('')
const articleElement = ref('')

const { apiBase } = runtimeConfig.public
const title = ref('')
const excerpt = ref('')
const featuredImage = ref('')
const author = ref('')
const tags = ref([])
const keywords = ref([])
const html = ref('')
const text = ref('')
const createDate = ref('')
const lastModified = ref('')
const lastModifiedTime = ref('')
const readTime = ref('')
const categories = ref([])
const articleCategories = ref([])
const mainCategory = ref({})

const breadcrumbItems = ref([])
const error = ref(false)
const isLoading = ref(false)
const hasToc = ref(true)
const isOpenToc = ref(false)
const tocElement = ref(null)

const emit = defineEmits(['page-loaded'])

const sharingNetworks = [
  {
    key: 'copyLink',
    value: 'Link kopieren',
    icon: {
      pack: 'bi',
      name: 'link',
    },
  },
  {
    key: 'facebook',
    value: 'Facebook',
    icon: {
      pack: 'logos',
      name: 'facebook',
    },
  },
  {
    key: 'threads',
    value: 'Threads',
    icon: {
      pack: 'bi',
      name: 'threads',
    },
  },
  {
    key: 'twitter',
    value: 'Twitter',
    icon: {
      pack: 'logos',
      name: 'twitter',
    },
  },
  {
    key: 'whatsapp',
    value: 'WhatsApp',
    icon: {
      pack: 'logos',
      name: 'whatsapp-icon',
    },
  },
]

const fetchData = await $fetch(`${apiBase}/wuxt/v1/slug/${slug}`, {})
if (fetchData.type === 'page') {
  throw new Error(
    'Trying to fetch data from normal page as article.' +
    ' Please check your configuration.'
  )
}

const siteMeta = await getSeoData(fetchData)
await handleResponseData(fetchData, true)
await calculateLastModifiedTime()
await getBreadcrumbData()
await getPostCategories()

onMounted(async () => {
  if (fetchData.type === 'page') {
    return navigateTo(`/${slug}`)
  }

  await handleResponseData(fetchData)

  // replace button elements and style links correctly
  replaceWpBtns(mainElement.value)
  addLinkStyling(mainElement.value)

  text.value = articleElement.value.textContent
  readTime.value = calculateReadtime(html.value)
  emit('page-loaded')
})

useHead({
  title: `${title.value} - Artikel`,
  meta: [...siteMeta],
})

async function getSeoData(data) {
  title.value = removeHtmlTags(data.title.rendered)
  excerpt.value = removeHtmlTags(data.excerpt.rendered)
  featuredImage.value = data.featured_img

  await getPostKeywords(data)

  const metaData = [
    {
      name: 'description',
      content: excerpt.value,
    },
    {
      property: 'og:title',
      content: `${title.value} - Artikel - Garnele-Online.de`,
    },
  ]

  if (featuredImage.value && featuredImage.value !== '') {
    metaData.push({
      property: 'og:image',
      content: featuredImage.value,
    })
  }

  if (keywords.value.length !== 0) {
    let formattedTags = ''
    keywords.value.forEach((tag) => {
      if (formattedTags.length === 0) return (formattedTags = `${tag.name}`)
      formattedTags = `${formattedTags}, ${tag.name}`
    })

    metaData.push({
      name: 'keywords',
      content: formattedTags,
    })
  }

  return metaData
}

async function getPostKeywords(data) {
  const { tags } = data
  const foundTags = []

  for (const tagId of tags) {
    const tag = await $fetch(`${apiBase}/wp/v2/tags/${tagId}`, {})
    foundTags.push(tag)
  }

  keywords.value = [...foundTags]
}

async function getPostCategories() {
  const allCategories = categories.value
  const foundCategories = []

  for (const categoryId of allCategories) {
    const category = await $fetch(`${apiBase}/wp/v2/categories/${categoryId}`)
    foundCategories.push(category)
  }

  articleCategories.value = [...foundCategories]
}

async function handleResponseData(data, isServerResponse = false) {
  if (!data) {
    error.value = true
    return
  }

  error.value = false

  title.value = isServerResponse
    ? removeHtmlTags(data.title.rendered)
    : decodeEntities(data.title.rendered)
  excerpt.value = isServerResponse
    ? removeHtmlTags(data.excerpt.rendered)
    : decodeEntities(data.excerpt.rendered)
  author.value = data.author_meta.display_name
  html.value = data.content.rendered
  createDate.value = formatDate(data.date)
  lastModified.value = data.modified
  categories.value = data.categories
  tags.value = data.tags
}

async function getBreadcrumbData() {
  await getMainArticleCategory()

  const items = [
    { id: 'home', text: 'Garnele-Online.de', href: '/' },
    { id: 'categories', text: 'Themen', href: '/categories' },
    {
      id: 'category',
      text: mainCategory.value.name,
      href: `/categories/${mainCategory.value.id}`,
    },
    { id: 'article', text: title.value, href: route.href },
  ]

  breadcrumbItems.value = [...items]
}

async function getMainArticleCategory() {
  const firstCategory = categories.value[0]

  const categoryData = await $fetch(
    `${apiBase}/wp/v2/categories/${firstCategory.toString()}`
  )
  const { id, name, slug } = categoryData

  mainCategory.value = {
    id,
    name,
    slug,
    meta: categoryData,
  }
}

function calculateLastModifiedTime() {
  const postedOnDate = new Date(lastModified.value)
  const currentDate = new Date()

  const differenceInMilliseconds =
    currentDate.getTime() - postedOnDate.getTime()
  const differenceInMinutes =
    Math.floor(differenceInMilliseconds / (1000 * 60))
  const differenceInHours =
    Math.floor(differenceInMilliseconds / (1000 * 60 * 60))
  const differenceInDays =
    Math.floor(differenceInMilliseconds / (1000 * 60 * 60 * 24))

  if (differenceInDays < 14) {
    let label = 'vor '

    if (differenceInMinutes < 60) {
      label += `${differenceInMinutes}`
      label += differenceInMinutes > 1 ? ' Minuten' : ' Minute'
    } else if (differenceInHours < 24) {
      label += `${differenceInHours}`
      label += differenceInHours > 1 ? ' Stunden' : ' Stunde'
    } else {
      label += `${differenceInDays}`
      label += differenceInDays > 1 ? ' Tagen' : ' Tag'
    }

    lastModifiedTime.value = `Zuletzt ${label} aktualisiert`
  } else {
    lastModifiedTime.value =
      `Zuletzt am ${formatDate(postedOnDate)} aktualisiert`
  }
}

function onLoadedHeadings(event) {
  if (event.count <= 2) return hasToc.value = false
  tocElement.value = event.el
}

function onClickTocToggle() {
  isOpenToc.value = !isOpenToc.value
}

async function onClickTocItem(id) {
  const { isMobile } = useDevice()
  const marginTop = isMobile ? 120 : 150
  let paddingTop = tocElement.value.offsetHeight
  paddingTop += marginTop

  router.options.scrollBehavior = (to) => getRouterOptions(to, paddingTop)

  isOpenToc.value = false
  await router.push({ hash: `#${id}` })

  router.options.scrollBehavior = (to) => getRouterOptions(to, marginTop)
}

function getRouterOptions(to, paddingTop) {
  if (to.hash) {
    return {
      el: to.hash,
      top: paddingTop,
      behavior: 'smooth'
    }
  }

  return {
    behavior: 'smooth'
  }
}
</script>

<style lang="scss">
.garnele-online--article {
  .article-header {
    margin: 0 0 spacing(8);

    &__info {
      display: flex;
      flex-flow: row wrap;
      justify-content: space-between;
      align-items: center;
      gap: spacing(2);
      margin: spacing(6) 0 0;
      border-top: 1px solid $color-gray-300;
      border-bottom: 1px solid $color-gray-300;
      padding: spacing(2) 0;

      &--no-toc {
        .article-read {
          margin-left: auto;
          margin-right: 2px;
        }
      }

      p {
        margin: 0;
      }
    }

    .meta-info {
      font-size: 16px;
    }

    .article-meta {
      flex: 0 0 calc(75% - spacing(1));
    }

    .social-sharing {
      flex: 0 0 calc(25% - spacing(1));
    }

    .article-toc {
      font-size: 18px;
      text-align: left;

      &__toggle {
        cursor: pointer;

        &:hover {
          color: $color-secondary;
        }

        .nuxt-icon svg {
          transform: rotate(0);
          transition: transform $animation-speed;
        }

        &.show {
          .nuxt-icon svg {
            transform: rotate(180deg);
          }
        }
      }
    }
  }

  .article-footer {
    display: grid;
    gap: spacing(4);
    margin-top: spacing(8);
    padding: spacing(6) 0 spacing(3);

    .social-sharing {
      margin-top: spacing(4);
    }

    .more-on-topic,
    .social-sharing {
      &__title {
        border-bottom: 1px solid $color-gray-300;
        margin: 0 0 spacing(2);

        h6 {
          margin: 0;
          padding-bottom: spacing(1);
        }
      }
    }
  }

  .more-on-topic {
    &__topics {
      display: flex;
      flex-flow: row wrap;
      gap: spacing(2);
    }

    .keyword {
      margin: 0;
      border: 1px solid $color-secondary;
      border-radius: 15px;
      padding: spacing(1) spacing(4);
      background-color: $color-secondary;
      color: $color-white;
      font-size: 12px;
      transition: border-color $animation-speed,
        background-color $animation-speed;

      &:hover {
        border-color: $color-secondary-700;
        background-color: $color-secondary-700;
      }
    }
  }
}

@include tablet-down {
  .garnele-online--article {
    .article-header {
      .article-toc {
        margin-top: spacing(3);
      }

      .social-sharing {
        .dropdown-toggle {
          width: 40px;
          min-width: 40px;

          .btn-text {
            display: none;
          }

          .nuxt-icon {
            margin-left: 0;

            svg {
              margin: -2px 0 0;
            }
          }
        }

        .dropdown-menu {
          right: 0;
          width: auto;
        }
      }
    }
  }
}

@include tablet-up {
  .garnele-online--article {
    .article-footer {
      justify-content: space-between;
      grid-template-columns: 2fr 1fr;
      gap: spacing(20);
      padding: spacing(8) 0 spacing(3);

      .social-sharing {
        display: flex;
        flex-direction: column;
        margin-top: 0;

        &__title {
          width: 100%;
          text-align: left;
        }
      }

      .more-on-topic,
      .social-sharing {
        &__title {
          margin: 0 0 spacing(4);
        }
      }
    }

    .more-on-topic {
      .keyword {
        font-size: 16px;
      }
    }
  }
}

@include tablet-to-desktop {
  .garnele-online--article {
    .article-header {
      .article-meta,
      .social-sharing {
        flex: 0 0 calc(50% - spacing(1));
      }
    }
  }
}

@include desktop-down {
  .garnele-online--article {
    .article-header {
      .article-meta {
        order: 1;
      }

      .social-sharing {
        order: 2;
        display: flex;
        justify-content: flex-end;
      }

      .article-toc {
        order: 3;
      }

      .article-read {
        order: 4;
      }
    }
  }
}

@include desktop-up {
  .garnele-online--article {
    .article-header {
      .article-meta,
      .social-sharing {
        flex: 0 0 auto;
      }

      .social-sharing {
        order: 4;
      }

      .article-toc {
        margin: 0 auto;
      }

      .article-read {
        order: 3;
        margin-right: spacing(3);
      }
    }

    .article-footer {
      padding: spacing(12) 0 spacing(4);
    }
  }
}
</style>

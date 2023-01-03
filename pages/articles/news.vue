<template>
  <main class="garnele-online garnele-online--news">
    <Head>
      <Title>Garnele-Online.de - News-Artikel</Title>
      <Meta name="description" content="News Artikel von Garnele-Online.de" />
    </Head>

    <div class="page-content">
      <h1>Garnele-Online - News</h1>

      <!-- <NewsSearch
        :articlesToSearchThrough="allArticles"
        @searched="onSearch"
      /> -->

      <div v-if="!isLoading && newsArticles.length > 0" class="news">
        <BCard
          v-for="(article, index) in newsArticles"
          :key="index"
          :title="article.title"
        >
          <BCardText>
            <span class="published-date">{{ article.publishedOn }}</span>
            <span class="article-excerpt" v-html="article.excerpt" />
          </BCardText>

          <BButton :to="article.link" variant="primary" class="btn-block">
            Zum Artikel
            <Icon
              name="bi:arrow-right"
              size="24"
              color="currentColor"
              class="bi-arrow-right"
            />
          </BButton>
        </BCard>
      </div>

      <div
        v-if="!isLoading && (error || newsArticles.length === 0)"
        class="error"
      >
        Es wurden keine Artikel gefunden.
      </div>

      <div v-if="isLoading" class="loading">
        <BSpinner label="Spinning"></BSpinner>
      </div>
    </div>
  </main>
</template>

<script>
export default {
  data() {
    return {
      isLoading: false,
      error: false,
      newsArticles: [],
      // allArticles: [],
    }
  },

  async created() {
    const self = this
    this.isLoading = true

    await useFetch(`${this.$config.public.apiBase}/wp/v2/posts?categories=3`, {
      onRequestError({ request, options, error }) {
        self.isLoading = false
        self.error = true
      },
      onResponse({ request, response, options }) {
        self.handleResponse(response)
      },
      onResponseError({ request, response, options }) {
        self.isLoading = false
        self.error = true
      },
    })
  },

  methods: {
    handleResponse(response) {
      if (!response.ok || response.status == 404) {
        this.isLoading = false
        this.error = true
        return
      }

      this.error = false
      const data = response._data

      data.forEach(article => {
        const { title, excerpt, link, date } = article
        const titleFormatted = decodeEntities(title.rendered)
        let description = excerpt.rendered
        let slug = link.replace(
          'https://backend.garnele-online.de',
          '/articles'
        )
        const publishedDate = formatDate(date)

        if (description.length > 150) {
          description = truncateString(description, 150)
        }

        const newsArticle = {
          title: titleFormatted,
          excerpt: description,
          link: slug,
          publishedOn: publishedDate,
        }

        this.newsArticles.push(newsArticle)
      })

      // this.allArticles = this.newsArticles
      this.isLoading = false
    },

    // onSearch(results) {
    //   this.newsArticles = results
    // },
  },
}
</script>

<style lang="scss">
.news {
  display: flex;
  flex-flow: column;
  gap: spacing(4);
  margin-top: spacing(10);

  .card {
    height: 320px;
    background-color: $color-white;
    border: 0 solid $color-gray-400;
    border-radius: 8px;
    box-shadow: 0 0 6px 0 rgba($color: $color-black, $alpha: 0.35);

    &-body {
      display: flex;
      flex-flow: column;
    }

    .published-date {
      font-size: $font-size-small-mobile;
    }

    .btn {
      margin-top: auto;
    }
  }
}

@include tablet-up {
  .news {
    flex-flow: row wrap;

    .card {
      height: 400px;
      flex: 0 0 calc(50% - spacing(4));
      max-width: calc(50% - spacing(4));

      .published-date {
        font-size: $font-size-smaller;
      }
    }
  }
}

@include tablet-portrait-up {
  .news {
    .card {
      height: 320px;
    }
  }
}

@include desktop-up {
  .news {
    .card {
      height: 400px;
      flex: 0 0 calc(33.333% - (spacing(8) / 3));
      max-width: calc(33.333% - (spacing(8) / 3));
    }
  }
}

@media (min-width: 1400px) {
  .news {
    .card {
      height: 380px;
    }
  }
}

@include desktop-large-up {
  .news {
    .card {
      height: 320px;
    }
  }
}
</style>

<template>
  <div class="mega-menu__menu nav-menu">
    <div v-if="!error" class="nav-menu__list-wrapper">
      <ul class="nav-menu__list">
        <li
          v-for="(menuItem, itemIndex) in menuItems"
          :id="`menuItem-${menuItem?.id}`"
          :key="itemIndex"
          class="nav-menu__item"
        >
          <MegaMenuLink
            v-if="menuItem?.childs.length === 0"
            :target="menuItem?.slug"
            :title="menuItem?.title"
            @link-click="onClickNavLink"
          />

          <MegaMenuChildToggle
            v-else
            :title="menuItem?.title"
            @child-toggled="event => onClickChildToggle(event, menuItem.id)"
          />

          <ul
            v-if="menuItem?.childs.length > 0"
            :id="`menuChildList-${menuItem.id}`"
            class="nav-menu__child-list hidden"
          >
            <li
              :id="`menuChildItem-${menuItem?.id}`"
              class="nav-menu__item nav-menu__item--child"
              @click="onClickNavLink"
            >
              <MegaMenuLink :target="menuItem?.slug" title="Übersicht" />
            </li>

            <li
              v-for="(childItem, childIndex) in menuItem.childs"
              :id="`menuChildItem-${childItem?.id}`"
              :key="childIndex"
              class="nav-menu__item nav-menu__item--child"
            >
              <MegaMenuLink
                v-if="childItem?.childs.length === 0"
                :target="childItem?.slug"
                :title="childItem?.title"
                @link-click="onClickNavLink"
              />

              <MegaMenuChildToggle
                v-else
                :title="childItem?.title"
                @child-toggled="
                  event => onClickChildToggle(event, childItem.id)
                "
              />

              <ul
                v-if="childItem?.childs.length > 0"
                :id="`menuChildList-${childItem.id}`"
                class="nav-menu__child-list nav-menu__child-list--childs hidden"
              >
                <li
                  :id="`menuChildItem-${childItem?.id}`"
                  class="nav-menu__item nav-menu__item--child"
                  @click="onClickNavLink"
                >
                  <MegaMenuLink :target="childItem?.slug" title="Übersicht" />
                </li>

                <li
                  v-for="(childChildItem, childChildIndex) in childItem.childs"
                  :id="`menuChildItem-${childChildItem?.id}`"
                  :key="childChildIndex"
                  class="nav-menu__item nav-menu__item--child"
                  @click="onClickNavLink"
                >
                  <MegaMenuLink
                    :target="childChildItem?.slug"
                    :title="childChildItem?.title"
                  />
                </li>
              </ul>
            </li>
          </ul>
        </li>
      </ul>
    </div>

    <div v-else class="nav-menu__error">Menu not found</div>
  </div>
</template>

<script>
export default {
  emits: ['menu-item-clicked'],

  data() {
    return {
      menuItems: [],
      error: false,
    }
  },

  async created() {
    const self = this

    await useFetch(`${this.$config.public.apiBase}/custom/wp-menu/5`, {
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

  // mounted () {
  //   document.addEventListener('click', event => this.onClickOutside(event))
  // },

  methods: {
    handleResponse(response) {
      if (!response.ok || response.status == 404) return (this.error = true)

      const data = response._data
      this.error = false

      data.forEach(menuItem => {
        const { ID, menu_item_parent, menu_order, title, url } = menuItem
        let slug = url.replace('https://backend.garnele-online.de', '')

        if (slug === '/home/') slug = '/'

        const containsCategorySlug = slug.match(/\/category\//)
        if (containsCategorySlug) return

        const item = {
          id: ID,
          parent: menu_item_parent,
          order: menu_order,
          title,
          slug,
          childs: [],
          meta: {
            ...menuItem,
          },
        }

        if (item.parent != '0') {
          this.addItemToParent(item)
          return
        }
        this.addItemToList(item)
      })
    },

    addItemToList(item) {
      this.menuItems = [...this.menuItems, item]
    },

    addItemToParent(item) {
      let parentId = null
      this.menuItems.forEach((menuItem, index) => {
        if (menuItem.id != item.parent) return
        parentId = index
      })

      if (parentId === null) {
        this.menuItems.forEach(menuItem => {
          menuItem.childs.forEach(child => {
            if (child.id != item.parent) return

            child.childs = [...child.childs, item]
          })
        })

        return
      }

      this.menuItems[parentId].childs = [
        ...this.menuItems[parentId].childs,
        item,
      ]
    },

    onClickChildToggle(event, listId) {
      let path = event.composedPath()

      // get clicked menu element from event
      let clickedItem = path.filter(
        element =>
          element.classList?.value == 'nav-menu__link nav-menu__link--toggle' ||
          element.classList?.value ==
            'nav-menu__link nav-menu__link--toggle toggled'
      )
      clickedItem = clickedItem[0]

      const childList = this.$el.querySelector(`#menuChildList-${listId}`)

      if (childList.classList.contains('toggled')) {
        this.closeChildChildLists(childList)
      }

      childList.classList.toggle('hidden')
      childList.classList.toggle('toggled')
      clickedItem.classList.toggle('toggled')
    },

    closeChildChildLists(childList) {
      const childChildToggleLinks = childList.querySelectorAll(
        '.nav-menu__link--toggle'
      )
      const childChildLists = childList.querySelectorAll(
        '[id^="menuChildList"]'
      )

      if (childChildToggleLinks.length > 0)
        this.closeChildToggleLinks(childChildToggleLinks)

      if (childChildLists.length > 0) this.closeChildLists(childChildLists)
    },

    onClickNavLink() {
      const navToggleLinks = this.$el.querySelectorAll(
        '.nav-menu__link--toggle'
      )
      const childLists = this.$el.querySelectorAll('[id^="menuChildList"]')

      this.closeChildToggleLinks(navToggleLinks)
      this.closeChildLists(childLists)

      this.$emit('menu-item-clicked')
    },

    closeChildToggleLinks(toggleLinks) {
      toggleLinks.forEach(toggleLink => {
        toggleLink.classList.remove('toggled')
      })
    },

    closeChildLists(childLists) {
      childLists.forEach(childList => {
        childList.classList.add('hidden')
        childList.classList.remove('toggled')
      })
    },

    // onClickOutside(event) {
    //   // console.log(event.target.classList)
    //   let classList = [...event.target.classList]
    //   let targetIsNavMenu = classList.filter(cls => cls.includes('nav-menu') || cls.includes('toggle-text') || cls.includes('icon') || cls.includes('mega-menu-toggle'))
    //   targetIsNavMenu = targetIsNavMenu.length > 0 ? true : false

    //   if (!targetIsNavMenu) this.onClickNavLink()
    // }
  },
}
</script>

<style lang="scss" scoped>
.nav-menu {
  height: 100%;

  &__list-wrapper {
    height: 100%;
    padding: spacing(8);
    // padding-top: 100px;
    overflow: auto;
  }

  &__list,
  &__child-list {
    list-style: none;
    display: grid;
    margin: 0;
    padding: 0;
    color: $color-white;
    font-size: $font-size-normal;
  }

  &__list {
    gap: spacing(4);
  }

  &__child-list {
    gap: spacing(3);
    padding-top: spacing(1);
    padding-left: spacing(5);
    max-height: 2000px;
    transition: max-height 0.4s ease-in;

    &.hidden {
      max-height: 0;
      overflow: hidden;
      pointer-events: none;
      transition: max-height 0.4s ease-out;

      .nav-menu__item--child {
        opacity: 0;
        pointer-events: none;
      }
    }

    &--childs {
      gap: spacing(2);
      padding-left: spacing(6);
    }
  }

  &__item {
    &--child {
      opacity: 1;
      transition: opacity $animation-speed ease-out;
    }
  }
}

// @include tablet-portrait-up {
//   .nav-menu {
//     &__list-wrapper {
//       padding-top: spacing(8);
//     }
//   }
// }

@include desktop-up {
  .nav-menu {
    &__list-wrapper {
      padding: 65px 40px 40px;
    }
  }
}
</style>

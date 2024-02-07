<template>
  <client-only>
    <div ref="menu" class="mega-menu__menu nav-menu">
      <div v-if="!error" class="nav-menu__list-wrapper">
        <ul class="nav-menu__list">
          <li
            v-for="(menuItem, itemIndex) in menuItems"
            :id="`menuItem-${menuItem?.id}`"
            :key="itemIndex"
            class="nav-menu__item"
          >
            <mega-menu-link
              v-if="menuItem?.childs.length === 0"
              :target="menuItem?.slug"
              :title="menuItem?.title"
              @link-click="onClickNavLink"
            />

            <mega-menu-child-toggle
              v-else
              :title="menuItem?.title"
              @child-toggled="
                (event) => onClickChildToggle(event, menuItem.id, 1)
              "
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
                <mega-menu-link :target="menuItem?.slug" title="Übersicht" />
              </li>

              <li
                v-for="(childItem, childIndex) in menuItem.childs"
                :id="`menuChildItem-${childItem?.id}`"
                :key="childIndex"
                class="nav-menu__item nav-menu__item--child"
              >
                <mega-menu-link
                  v-if="childItem?.childs.length === 0"
                  :target="childItem?.slug"
                  :title="childItem?.title"
                  @link-click="onClickNavLink"
                />

                <mega-menu-child-toggle
                  v-else
                  :title="childItem?.title"
                  @child-toggled="
                    (event) => onClickChildToggle(event, childItem.id, 2)
                  "
                />

                <ul
                  v-if="childItem?.childs.length > 0"
                  :id="`menuChildChildList-${childItem.id}`"
                  :class="[
                    'nav-menu__child-list',
                    'nav-menu__child-list--childs',
                    'hidden'
                  ]"
                >
                  <li
                    :id="`menuChildItem-${childItem?.id}`"
                    class="nav-menu__item nav-menu__item--child"
                    @click="onClickNavLink"
                  >
                    <mega-menu-link
                      :target="childItem?.slug"
                      title="Übersicht"
                    />
                  </li>

                  <li
                    v-for="(
                      childChildItem, childChildIndex
                    ) in childItem.childs"
                    :id="`menuChildItem-${childChildItem?.id}`"
                    :key="childChildIndex"
                    class="nav-menu__item nav-menu__item--child"
                    @click="onClickNavLink"
                  >
                    <mega-menu-link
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

      <div v-else class="nav-menu__error">
        Menu not found
      </div>
    </div>
  </client-only>
</template>

<script setup>
const runtimeConfig = useRuntimeConfig()
const menu = ref('')

const emit = defineEmits(['menu-item-clicked'])

const { apiBase } = runtimeConfig.public
let items = []
const menuItems = ref([])
const error = ref(false)

const fetchData = await $fetch(`${apiBase}/custom/wp-menu/5`)
await handleResponseData(fetchData)

function handleResponseData(data) {
  if (!data) {
    error.value = true
    return
  }

  error.value = false

  data.forEach((menuItem) => {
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
      meta: { ...menuItem },
    }

    if (item.parent != '0') {
      addItemToParent(item)
      return
    }

    addItemToList(item)
  })

  menuItems.value = [...items]
}

function addItemToList(item) {
  items = [...items, item]
}

function addItemToParent(item) {
  let parentId = null

  items.forEach((menuItem, index) => {
    if (menuItem.id != item.parent) return
    parentId = index
  })

  if (!parentId) {
    items.forEach((menuItem) => {
      menuItem.childs.forEach((child) => {
        if (child.id != item.parent) return

        child.childs = [...child.childs, item]
      })
    })

    return
  }

  items[parentId].childs = [...items[parentId].childs, item]
}

function onClickChildToggle(event, listId, level) {
  const path = event.composedPath()

  // get clicked menu element from event
  let clickedItem = path.filter(
    (element) =>
      element.classList?.value == 'nav-menu__link nav-menu__link--toggle' ||
      element.classList?.value ==
        'nav-menu__link nav-menu__link--toggle toggled'
  )
  clickedItem = clickedItem[0]

  let childList
  if (level === 1) {
    childList = menu.value.querySelector(`#menuChildList-${listId}`)
  } else if (level === 2) {
    childList = menu.value.querySelector(`#menuChildChildList-${listId}`)
  }

  if (childList.classList.contains('toggled')) {
    closeChildChildLists(childList)
  } else {
    closeOtherChildToggles()
  }

  childList.classList.toggle('hidden')
  childList.classList.toggle('toggled')
  clickedItem.classList.toggle('toggled')
}

function closeChildChildLists(childList) {
  const childChildToggleLinks = childList.querySelectorAll(
    '.nav-menu__link--toggle'
  )
  const childChildLists = childList.querySelectorAll(
    '[id^="menuChildList"], [id^="menuChildChildList"]'
  )

  if (childChildToggleLinks.length > 0) {
    closeChildToggleLinks(childChildToggleLinks)
  }

  if (childChildLists.length > 0) {
    closeChildLists(childChildLists)
  }
}

function closeOtherChildToggles() {
  const toggledChildLists = menu.value.querySelectorAll(
    '[id^="menuChildList"].toggled'
  )

  if (toggledChildLists.length > 0) {
    toggledChildLists.forEach((toggledList) => {
      const listToggle = toggledList.previousSibling
      listToggle.classList.remove('toggled')

      toggledList.classList.add('hidden')
      toggledList.classList.remove('toggled')
    })
  }
}

function onClickNavLink() {
  const navToggleLinks = menu.value.querySelectorAll('.nav-menu__link--toggle')
  const childLists = menu.value.querySelectorAll('[id^="menuChildList"]')

  closeChildToggleLinks(navToggleLinks)
  closeChildLists(childLists)

  emit('menu-item-clicked')
}

function closeChildToggleLinks(toggleLinks) {
  toggleLinks.forEach((toggleLink) => {
    toggleLink.classList.remove('toggled')
  })
}

function closeChildLists(childLists) {
  childLists.forEach((childList) => {
    childList.classList.add('hidden')
    childList.classList.remove('toggled')
  })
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
    font-size: 18px;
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

  &__error {
    padding: spacing(4);
    color: $color-error;
  }
}

@include tablet-to-portrait {
  .nav-menu {
    &__list,
    &__child-list {
      font-size: 20px;
    }
  }
}

@include desktop-up {
  .nav-menu {
    &__list-wrapper {
      padding: 65px 40px 40px;
    }
  }
}
</style>

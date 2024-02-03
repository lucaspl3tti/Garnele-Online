<template>
  <div>
    <div>
      <app-mega-menu />

      <b-container class="main-container">
        <slot />
      </b-container>

      <app-footer />
    </div>

    <go-scroll-to-top />
  </div>
</template>

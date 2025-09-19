<template>
  <div class="nav" :class="{active: scrolled > 150}">
    <div class="container">
      <div class="nav__container">
        <router-link class="logo" to="/">
          <img :src="Logo" alt="svg">
        </router-link>
        <button class="nav__menu" @click="burger = true">
          <img alt="svg" :src="menuIcon">
        </button>
        <ul class="nav__container-list" :class="{active: burger}">
          <button class="nav__close" @click="burger = false">
            <img :src="closeIcon" alt="svg">
          </button>

          <li v-for="item in links" :key="item.name">
            <router-link @click="burger = false" :to="item.url" class="nav__container-list-link">
              {{ item.name }}
            </router-link>
          </li>

          <li>
            <router-link @click="burger = false" to="/search"  class="nav__container-list-link">
              <img :src="searchIcon" alt="svg">
            </router-link>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import menuIcon from '@/assets/images/icons8-menu.svg'
import closeIcon from '@/assets/images/icons8-close.svg'
import Logo from '@/assets/images/Logo.svg'
import searchIcon from "@/assets/images/search.svg"
import {ref} from "vue";

const links = ref([
  {name: 'Main', url: '/'},
  {name: 'Films', url: '/movie'},
  {name: 'Serials', url: '/tv'}
])

window.addEventListener('scroll', () => scrolled.value = scrollY)

let burger = ref(false);
let scrolled = ref(0)
</script>

<style src="./Navbar.scss">

</style>

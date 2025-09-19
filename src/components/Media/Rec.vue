<script setup>
import {imgUrlFull} from "@/apiUrl.js";

const props = defineProps({
  rec: Array,
  type: String
})
</script>

<template>
  <div class="main__rec">
    <div class="container">
      <h2 class="main__rec-title">Recommendations</h2>
      <div class="main__rec-list">
        <router-link
            v-for="item in rec" :key="item.id"
            :to="`/${type}/${item.id}`"
            class="main__rec-list-item"
        >
          <img
              v-lazy="imgUrlFull + item.backdrop_path"
              alt=""
              class="main__rec-list-item-img"
          >
          <h2 class="main__rec-list-item-title">{{ item.name || item.title }}</h2>
        </router-link>
      </div>
    </div>
  </div>
</template>

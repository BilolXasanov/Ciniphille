<template>
  <Transition name="upcoming">
    <div class="main__upcoming-item" v-if="activeItem == i">
      <img :src="imgUrlFull + movie.backdrop_path" alt="jpg" class="main__upcoming-item-img">
      <div class="main__upcoming-item-content">
        <h1 class="main__upcoming-item-content-title">
          {{ movie.original_title }}
        </h1>
        <p class="main__upcoming-item-content-text">
          {{ movie.overview }}
        </p>
        <BtnMoreName type="movie" :id="movie.id"/>
      </div>
      <div class="main__upcoming-item-next" @click="$emit('nextSlide')">
        <img :src="imgUrlFull + nextMovie.backdrop_path" alt="jpg" class="main__upcoming-item-next-img">
        <div class="main__upcoming-item-next-info">
          <span>Next</span>
          <h2>{{nextMovie.title}}</h2>
        </div>
      </div>
    </div>
  </Transition>

</template>

<script setup>
import {imgUrlFull} from "@/apiUrl.js";
import BtnMoreName from "@/components/UI/BtnMore.vue";

const props = defineProps({
  movie: {
    type: Object
  },
  i: {
    type: Number
  },
  activeItem: {
    type: Number
  },
  nextMovie: {
    type: Object
  }
})
</script>

<style src="./Upcoming.scss">

</style>
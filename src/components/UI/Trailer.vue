<template>
  <router-link to="/" class="trailer">
    <img :src="iconPlay" alt="svg">
    <span class="trailer__text">Watch th trailer</span>
  </router-link>
</template>

<script setup>
import iconPlay from "@/assets/images/play.png"

const props = defineProps({
  type: String,
  id: Number
})
</script>

<style lang="scss" scoped>
.trailer {
  width: max-content;
  background: #149A93;
  border-radius: 10px;
  padding: 10px 15px;
  display: flex;
  align-items: center;
  gap: 10px;
  &__text {
    font-size: 20px;
    line-height: 150%;
    font-family: 'Raleway';
    color: white;
  }
}
</style>
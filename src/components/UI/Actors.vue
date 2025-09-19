<template>
  <div class="actors" v-if="actors">

    <div class="actors__item" v-for="actor in actors" :key="actors.id">
      <img v-lazy="imgUrl + actor.profile_path" alt="">
      <span>{{ actor.name }}</span>

    </div>
  </div>
</template>

<script setup>
import {useActors} from "@/stores/actors.js";
import {computed} from "vue";
import { imgUrl } from "@/apiUrl.js";

const props = defineProps({
  type: String,
  id: Number,
  count: Number
});

const actorsStore = useActors();
actorsStore.getActors({type: props.type, id: props.id});

const actors = computed(() => {
  let actorsArray =
      props.type == 'movie' ? actorsStore.actorsMovie :
          props.type == 'tv' ? actorsStore.actorsTv : ''
  if(actorsArray) {
    return actorsArray.slice(0,props.count);
  }
})

</script>

<style lang="scss" scoped>
.actors {
  max-width: 450px;
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  &__item {
    background: rgba(20, 20, 20, 0.5);
    border: 1px solid #ffffff;
    border-radius: 25px;
    display: flex;
    align-items: center;
    gap: 10px;
    padding-right: 15px;
    & img {
      width: 45px;
      height: 50px;
      border-radius: 50%;
      object-fit: cover;
    }
    & span {
      font-size: 16px;
      line-height: 188%;
      font-family: 'Raleway';
      color: white;
    }
  }
}
</style>

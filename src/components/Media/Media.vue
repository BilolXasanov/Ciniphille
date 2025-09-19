<template>
  <div class="main__media" v-if="item">
    <Intro :type="type" :item="item"/>
    <Info/>
    <Rec :type="type" :rec="rec"/>
  </div>
  <Loader v-else />
</template>

<script setup>
  import Intro from "@/components/Media/Intro.vue";
  import './Media.scss'
  import {useItemId} from "@/stores/itemId.js";
  import {useRoute} from "vue-router";
  import {computed, onBeforeMount} from "vue";
  import Loader from "@/components/UI/Loader.vue";
  import Info from "@/components/Media/Info.vue";
  import Rec from "@/components/Media/Rec.vue";
  import {useRec} from "@/stores/rec.js";


  const route = useRoute();

  const recStore = useRec();

  const itemStore = useItemId();

  const props = defineProps({
    type: String
  })

  itemStore.getItemId({type: props.type, id: route.params.id});
  recStore.getRecom({type: props.type, id: route.params.id})

  const item = computed(() => props.type === 'movie' ? itemStore.movie : props.type === 'tv' ? itemStore.tv : '')
  const rec = computed(() => {
   let array = props.type == 'movie' ? recStore.recomMovie : props.type == 'tv' ? recStore.recomTv : ''
    if(array) {
      return array.slice(0,4)
    }
  })

  onBeforeMount(() => {
    itemStore.movie = itemStore.tv = null
  })
</script>

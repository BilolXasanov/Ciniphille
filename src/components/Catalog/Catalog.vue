<template>
  <div class="main__catalog" v-if="allContent">
    <div class="container">
        <h2 class="main__catalog-title">
          {{ title }}
        </h2>
      <div class="main__catalog-list">
        <CatalogItem
          v-for="item in allContent"
          :key="item.id"
          :item="item"
          :type="type"
        />
      </div>
    </div>
  </div>
  <Loader v-if="loading"/>
</template>

<script setup>
import { computed, watchEffect, ref, onMounted } from "vue";
import CatalogItem from "@/components/Catalog/CatalogItem.vue";
import { usePopular } from "@/stores/popular.js";
import "./Catalog.scss";
import Loader from "@/components/UI/Loader.vue";

const props = defineProps({
  type: String,
});

const popularStore = usePopular();

let currentPage = ref(1)
let allContent = ref([])
let loading = ref(false)

const getContent = async () => {
  if(!loading.value) {
    loading.value = true
    await popularStore.getPopular({ type: props.type, page: currentPage.value });
    const popular =
      props.type === "movie"
          ? popularStore.popularMovies
          : props.type === "tv"
              ? popularStore.popularTvs
              : ''
    allContent.value.push(...popular)
    setTimeout(() => loading.value = false, 1000);
    currentPage.value++
  }
}

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

const handleScroll = () => {
  if (window.scrollY + window.innerHeight >= document.body.scrollHeight) {
    getContent();
  }
};

watchEffect(() => {
  if (props.type) {
    getContent();
  }
});

const title = computed(() =>
    props.type === "movie" ? "All films" : props.type === "tv" ? "All serials" : ""
);
</script>

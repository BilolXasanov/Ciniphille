<template>
  <div class="main__search">
    <div class="container">
      <input
          class="main__search-input"
          placeholder="Search films and serials..."
          type="text"
          v-model="text"
      >
      <div class="main__search-list" v-if="searchArray">
        <SearchContent
            v-for="item in searchArray"
            :key="item.id"
            :item="item"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import {computed, ref, watch} from "vue";
import './Search.scss'
import SearchContent from "@/components/Search/SearchContent.vue";
import {useSearch} from "@/stores/search.js";

const searchStore = useSearch();

const text = ref('')

const searchArray = computed(() => searchStore.result);

let timer = null;

watch(text, (val) => {
  clearTimeout(timer)
  timer = setTimeout(() => {
    searchStore.searching(val);
  }, 500);
})

</script>

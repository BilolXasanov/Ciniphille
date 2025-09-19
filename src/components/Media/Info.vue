<template>
  <div class="main__info" >
    <div class="main__info-item" v-for="item in info" :key="item.name">
      <span class="main__info-item-name">{{item.name}}</span>
      <span class="main__info-item-text">{{item.text}}</span>

    </div>

  </div>
</template>

<script setup>
  import {computed} from "vue";

  const props = defineProps({
    item: Object
  })

  const info = computed(() => {
    return [
      {
        name: 'Budget',
        text: '$185, 000, 000.00'
      },
      {
        name: 'Fees',
        text: '$463, 220, 826.00'
      },
      {
        name: 'Status',
        text: 'Released'
      },
      {
        name: 'Original title',
        text: 'Shan-chi'
      },
    ]
  })

</script>

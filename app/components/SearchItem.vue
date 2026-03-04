<template>  
<NuxtLink :to="`/details/${id}`">
  <div class="item">
    <img class="align thumbnail":src=sprites.front_default>
    <div class="text align">
        <div>{{ capitalize(name) }}</div>
    </div>
  </div>
</NuxtLink>
</template>

<script>
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'search-item',
  props: {
    id: Number,
    name: String,
    sprites: Object
  },
})
</script>

<style>
.thumbnail {
    border-right: solid 3px #3466AF;
    width: 96px;
}
.align {
    display: inline-block;
}
.text {
    align-items: center;
    margin: auto;
}
</style>
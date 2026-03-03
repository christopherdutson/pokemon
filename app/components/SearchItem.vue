<template>  
<NuxtLink :to="`/details/${id}`">
  <div class="item">
    <img class="align" width="96px" :src=sprites.front_default><div class="text align"><div>{{ capitalize(name) }}</div></div>
  </div>
</NuxtLink>
</template>
<!-- </router-link> -->
<script>
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'search-item',
  props: {
    id: Number,
    name: String,
    sprites: Object
  },
//   setup(props) {
//     console.log(props.name)
//     console.log(props.image)
//   }
})
// TODO: Make compatible with mobile
</script>
<style>
.item {
    font-size: 50px;
    border-radius: 15px;
    display: flex;
    margin-bottom: 20px;
    background-color: #FFCB05;
    border: 10px solid #3466AF;
    padding: 0px;
}

.align {
    display: inline-block;
}
.text {
    align-items: center;
    margin: auto;
}
</style>
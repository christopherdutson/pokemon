<template> 
<div class="details">
    <img width="430px" :src="pokemon.sprites.other.home.front_default">
    <div class="buffer">
        <div class="info">Name: {{ capitalize(pokemon.name) }}</div>
        <div class="info">Height: {{ pokemon.height }}</div>
        <div class="info">Weight: {{ pokemon.weight }}</div>
        <div class="info">Abilities: {{ getAbilities(pokemon.abilities) }}</div>
    </div>
</div>
<NuxtLink :to="`/`">
    <div class="back_button">Back</div>
</NuxtLink>
</template>

<script>
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'poke-details',
  props: {
    pokemon: Object, 
  },
})
// TODO: Make compatible with mobile and share css
</script>
<style>
.details {
    font-size: 50px;
    border-radius: 15px;
    margin-bottom: 20px;
    background-color: #FFCB05;
    border: 10px solid #3466AF;
    padding: 0px;
}
.buffer {
    margin: 10px;
}
.align {
    display: inline-block;
}
.info {
    font-size: 20px;
    margin-bottom: 5px;
}
.text {
    align-items: center;
    margin: auto;
}
.back_button {
    background-color: red;
    border: 2px solid black;
    color: white;
    border-radius: 15px;
    padding: 10px;
    font-size: 20px;
    margin-bottom: 20px;
    text-align: center;
}
</style>
<template> 
<div class="details">
    <img v-if="pokemon" class="picture" @click="shouldDance = !shouldDance" :src="shouldDance ? pokemon.sprites.other.showdown.front_default : pokemon.sprites.other.home.front_default"> 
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

<script setup lang="ts">
import { ref } from 'vue'
const props = defineProps<{
  pokemon: Pokemon
}>();
const shouldDance = ref(false)
</script>

<style>
.details {
    font-size: clamp(1.5rem, 7vw, 3rem);
    border-radius: 15px;
    margin-bottom: 20px;
    background-color: #FFCB05;
    border: 10px solid #3466AF;
    padding: 0px;
}
.buffer {
    margin: 10px;
    margin-top: 0px;
}
.picture {
    max-width: 100%;
    width: 430px;
    border-bottom: solid 5px #3466AF;
}
.align {
    display: inline-block;
}
.info {
    font-size: 1rem;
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
    font-size: 1rem;
    margin-bottom: 20px;
    text-align: center;
}
</style>
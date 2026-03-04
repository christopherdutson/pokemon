<script setup lang="ts">
import { ref, computed } from 'vue';
const searchString = ref('');
const { data: allPokemon, pending, error } = await useAsyncData('dashboard-data', async () => {
  const allIds = [...Array(60).keys()];
  return await Promise.all(allIds.map(i => $fetch<Pokemon>(`https://pokeapi.co/api/v2/pokemon/${i+1}/`))); 
});
const filteredPokemon = computed(() => {
    return allPokemon.value?.filter(p => p.name.toLowerCase().includes(searchString.value.toLowerCase()));
})
</script>

<template>
  <poke-header :name="'Priority Pokedex'"></poke-header>
  <div class="center">
    <div v-if="pending">Fetching Pokemon...</div>
    <div v-else-if="error">Team Rocket Intervened. Try Reloading the page.</div>
    <div v-else>
        <search-box v-model="searchString"></search-box>
        <search-item v-for="p in filteredPokemon" :id=p.id :name="p.name" :sprites="p.sprites">
        </search-item>
    </div>
  </div>
</template>
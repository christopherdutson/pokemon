<script setup lang="ts">
const { data: allPokemon, pending, error } = await useAsyncData('dashboard-data', async () => {
  // TODO: paginate and move to backend
  const rawPokemon = await Promise.all([...Array(60).keys()].map(i => $fetch<Pokemon>(`https://pokeapi.co/api/v2/pokemon/${i+1}/`))); 
    return rawPokemon.map(p => p);
  })
</script>

<template>
  <poke-header :name="'Priority Pokedex'"></poke-header>
  <div class="center">
    <div v-if="pending">Fetching Pokemon...</div>
    <div v-else-if="error">Team Rocket Intervened. Try Reloading the page.</div>
    <div v-else>
        <search-item v-for="p in allPokemon" :id=p.id :name="p.name" :sprites="p.sprites">
        </search-item>
    </div>
  </div>
</template>

<style>
body {
  width: 100%;
  margin: 0px;
  font-family: rockwell;
  font-weight: bold;
}

.center {
    width: 450px;
    margin: auto;
}
</style>
<script setup lang="ts">
    import { ref, computed } from 'vue';
    const searchString = ref('');
    let pokemonIds = ref<number[]>([...Array(60).keys()]);
    let allPokemon = ref<Pokemon[]>();
    async function fetchPokemon() {
        // 1025 total pokemon
        return await Promise.all(pokemonIds.value.map(i => $fetch<Pokemon>(`https://pokeapi.co/api/v2/pokemon/${(i%1024)+1}/`)));
    }

    // Initialize
    const { data, pending, error } = await useAsyncData('dashboard-data', async () => {
        return fetchPokemon(); 
    });
    allPokemon.value = data.value;
    const filteredPokemon = computed(() => {
        return allPokemon.value?.filter(p => p.name.toLowerCase().includes(searchString.value.toLowerCase()));
    });

    // Get next page of Pokemon
    async function nextPage() {
        pokemonIds.value = pokemonIds.value.map(id => id + 60);
        allPokemon.value = await fetchPokemon();
    }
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
    <div class="item" @click="nextPage"><div class="center-text">More</div></div>
  </div>
</template>

<style>
.center-text {
    text-align: center;
    margin: auto;
}
</style>
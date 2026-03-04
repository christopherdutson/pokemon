<template>
  <poke-header :name="capitalize(data?.name)"></poke-header>
  <div class="center">
    <poke-details v-if="data" :pokemon="data"></poke-details>
  </div>
</template>

<script setup lang="ts">
  const route = useRoute();
  const id = route.params.id;

  const { data } = await useAsyncData(`item-${id}`, () =>
    $fetch<Pokemon>(`https://pokeapi.co/api/v2/pokemon/${id}/`)
  )
</script>
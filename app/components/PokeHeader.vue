<template>
    <header>{{ name }}</header>
</template>

<script>
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'poke-header',
  props: {
    name: String,
  },
})
</script>

<style>
header {
  font-size: clamp(1.5rem, 7vw, 3rem);
  width: 100%;
  padding: 20px;
  background-color: #FFCB05;
  border-bottom: 10px solid #3466AF;
  margin-bottom: 20px;
  text-align: center;
}
</style>
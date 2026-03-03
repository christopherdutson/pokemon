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
  font-size: 50px;
  width: 100%;
  padding: 20px;
  background-color: #FFCB05;
  border-bottom: 10px solid #3466AF;
  margin-bottom: 20px;
  text-align: center;
}
</style>
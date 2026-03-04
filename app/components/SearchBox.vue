<template>
    <div class="searchWrapper">
        <label for="search">Search </label><input type="text" v-model="model" name="search"/>
    </div>
</template>

<script setup lang="ts">
    const model = defineModel<string>()
</script>

<style>
input {
    border-radius: 10px;
    min-width: 70px;
    flex: 1;
    font-size: clamp(1rem, 3vw, 1.5rem);
    padding: 5px;
    font-family: rockwell;
    background-color: #FFFF50;
}

label {
    padding-right: 10px;
    margin: auto;
    font-size: clamp(1.2rem, 5vw, 2rem);
}

.searchWrapper {
    max-width: 100%;
    border-radius: 15px;
    display: flex;
    flex-wrap: wrap;
    margin-bottom: 20px;
    background-color: #FFCB05;
    border: 10px solid #3466AF;
    padding: 10px;
}
</style>
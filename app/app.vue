<!-- 'npm run dev -- -o' -->

<template>
  <NuxtPage />
  <link rel="icon" type="image/png" href="~/public/favicon.png" />
</template>

<script setup>
import '../assets/css/main.css';
useHead({
  link: [
    {
      rel: 'icon',
      type: 'image/png',
      href: '/favicon.png'
    }
  ],
  meta: [
    {
      name: 'viewport',
      content: 'width=device-width, initial-scale=1'
    }
  ]
})
</script>
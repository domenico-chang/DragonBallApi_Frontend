<template>
  <div class="db-hero">
    <img
      class="db-hero-logo"
      src="https://web.dragonball-api.com/images-compress/logo_dragonballapi.webp"
      alt="Dragon Ball API logo"
    />

    <h1>{{ title }}</h1>

    <p v-if="subtitle">
      {{ subtitle }}
    </p>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: 'The Dragon Ball API',
  },
  subtitle: {
    type: String,
    default: '',
  },
})
</script>

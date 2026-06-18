<template>
  <div class="db-loading">
    <q-spinner-dots color="primary" size="56px" />
    <p>{{ message }}</p>
  </div>
</template>

<script setup>
defineProps({
  message: {
    type: String,
    default: 'Cargando...'
  }
})
</script>
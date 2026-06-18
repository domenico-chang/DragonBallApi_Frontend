<template>
  <q-card class="db-card db-planet-card cursor-pointer" @click="$emit('select', planet.id)">
    <div class="db-card-image-wrap db-planet-image-wrap">
      <img class="db-card-image db-planet-image" :src="planet.image" :alt="planet.name" />
    </div>

    <div class="db-card-info">
      <div class="db-card-heading">
        <h2>{{ planet.name }}</h2>
        <p>{{ planet.isDestroyed ? 'Destroyed' : 'Not destroyed' }}</p>
      </div>

      <p class="db-card-description">
        {{ shortDescription }}
      </p>
    </div>
  </q-card>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  planet: {
    type: Object,
    required: true,
  },
})

defineEmits(['select'])

const shortDescription = computed(() => {
  const description = props.planet.description || 'No description available.'
  return description.length > 130 ? `${description.slice(0, 130)}...` : description
})
</script>

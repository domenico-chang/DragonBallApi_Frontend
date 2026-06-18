<template>
  <q-card class="db-card db-character-card cursor-pointer" @click="$emit('select', character.id)">
    <div class="db-card-image-wrap">
      <img class="db-card-image" :src="character.image" :alt="character.name" />
    </div>

    <div class="db-card-info">
      <div class="db-card-heading">
        <h2>{{ character.name }}</h2>
        <p>{{ character.race || 'Unknown' }} - {{ character.gender || 'Unknown' }}</p>
      </div>

      <div class="db-card-stats">
        <div class="db-stat">
          <span class="db-stat-label">Base KI:</span>
          <span class="db-stat-value">{{ character.ki || 'N/A' }}</span>
        </div>

        <div class="db-stat">
          <span class="db-stat-label">Total KI:</span>
          <span class="db-stat-value">{{ character.maxKi || 'N/A' }}</span>
        </div>

        <div class="db-stat">
          <span class="db-stat-label">Affiliation:</span>
          <span class="db-stat-value">{{ character.affiliation || 'N/A' }}</span>
        </div>
      </div>
    </div>
  </q-card>
</template>

<script setup>
defineProps({
  character: {
    type: Object,
    required: true,
  },
})

defineEmits(['select'])
</script>

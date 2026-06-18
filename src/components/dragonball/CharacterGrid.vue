<template>
  <div>
    <div v-if="items.length && type === 'characters'" class="db-grid">
      <CharacterCard
        v-for="item in items"
        :key="item.id"
        :character="item"
        @select="$emit('select', $event)"
      />
    </div>

    <div v-else-if="items.length && type === 'planets'" class="db-grid">
      <PlanetCard
        v-for="item in items"
        :key="item.id"
        :planet="item"
        @select="$emit('select', $event)"
      />
    </div>

    <q-banner v-else class="db-result-banner">
      {{ emptyMessage }}
    </q-banner>
  </div>
</template>

<script setup>
import CharacterCard from './CharacterCard.vue'
import PlanetCard from './PlanetCard.vue'

defineProps({
  items: {
    type: Array,
    default: () => [],
  },
  type: {
    type: String,
    default: 'characters',
  },
  emptyMessage: {
    type: String,
    default: 'No se encontraron resultados.',
  },
})

defineEmits(['select'])
</script>

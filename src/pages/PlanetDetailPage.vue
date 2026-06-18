<template>
  <q-page class="db-page">
    <section class="db-container">
      <q-btn flat color="dark" icon="arrow_back" label="Volver" class="q-mb-md" @click="goBack" />

      <LoadingState v-if="loading" message="Cargando planeta..." />

      <q-banner v-else-if="error" class="db-error-banner">
        {{ error }}
      </q-banner>

      <article v-else-if="planet" class="db-detail-card db-planet-detail">
        <div class="db-detail-image-section">
          <img
            class="db-detail-image db-planet-detail-image"
            :src="planet.image"
            :alt="planet.name"
          />
        </div>

        <div class="db-detail-content">
          <h1>{{ planet.name }}</h1>

          <p class="db-detail-subtitle">
            {{ planet.isDestroyed ? 'Planeta destruido' : 'Planeta existente' }}
          </p>

          <p class="db-description">
            {{ planet.description || 'Este planeta no tiene descripción.' }}
          </p>

          <div class="q-mt-xl">
            <h2>Personajes de este planeta</h2>

            <CharacterGrid
              v-if="characters.length"
              type="characters"
              :items="characters"
              empty-message="Este planeta no tiene personajes asociados."
              @select="goToCharacter"
            />

            <q-banner v-else class="db-result-banner">
              Este planeta no tiene personajes asociados.
            </q-banner>
          </div>
        </div>
      </article>
    </section>
  </q-page>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import LoadingState from '../components/dragonball/LoadingState.vue'
import CharacterGrid from '../components/dragonball/CharacterGrid.vue'
import { getPlanetById } from '../services/dragonballApi.js'

const route = useRoute()
const router = useRouter()

const planet = ref(null)
const loading = ref(false)
const error = ref('')

const characters = computed(() => planet.value?.characters ?? [])

async function fetchPlanet() {
  loading.value = true
  error.value = ''

  try {
    planet.value = await getPlanetById(route.params.id)
  } catch (err) {
    error.value = err.message || 'No se pudo cargar el planeta.'
  } finally {
    loading.value = false
  }
}

function goBack() {
  router.back()
}

function goToCharacter(id) {
  router.push({
    name: 'character-detail',
    params: { id },
  })
}

onMounted(fetchPlanet)
</script>

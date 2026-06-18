<template>
  <q-page class="db-page">
    <section class="db-container">
      <q-btn flat color="dark" icon="arrow_back" label="Volver" class="q-mb-md" @click="goBack" />

      <LoadingState v-if="loading" message="Cargando personaje..." />

      <q-banner v-else-if="error" class="db-error-banner">
        {{ error }}
      </q-banner>

      <article v-else-if="character" class="db-detail-card">
        <div class="db-detail-image-section">
          <img class="db-detail-image" :src="character.image" :alt="character.name" />
        </div>

        <div class="db-detail-content">
          <h1>{{ character.name }}</h1>

          <p class="db-detail-subtitle">
            {{ character.race || 'Sin raza' }} -
            {{ character.gender || 'Sin género' }}
          </p>

          <div class="db-detail-stats">
            <div>
              <span>Base KI</span>
              <strong>{{ character.ki || 'No disponible' }}</strong>
            </div>

            <div>
              <span>Total KI</span>
              <strong>{{ character.maxKi || 'No disponible' }}</strong>
            </div>

            <div>
              <span>Afiliación</span>
              <strong>{{ character.affiliation || 'No disponible' }}</strong>
            </div>
          </div>

          <p class="db-description">
            {{ character.description || 'Este personaje no tiene descripción.' }}
          </p>

          <div v-if="character.originPlanet" class="q-mt-lg">
            <h2>Planeta de origen</h2>

            <q-card
              flat
              bordered
              class="db-linked-card cursor-pointer"
              @click="goToPlanet(character.originPlanet.id)"
            >
              <img :src="character.originPlanet.image" :alt="character.originPlanet.name" />

              <div>
                <h3>{{ character.originPlanet.name }}</h3>
                <p>
                  {{
                    character.originPlanet.isDestroyed ? 'Planeta destruido' : 'Planeta existente'
                  }}
                </p>
              </div>
            </q-card>
          </div>

          <div v-if="transformations.length" class="q-mt-xl">
            <h2>Transformaciones</h2>

            <div class="db-transformations">
              <q-card
                v-for="transformation in transformations"
                :key="transformation.id"
                flat
                bordered
                class="db-transformation-card"
              >
                <img :src="transformation.image" :alt="transformation.name" />

                <h3>{{ transformation.name }}</h3>
                <p>KI: {{ transformation.ki || 'No disponible' }}</p>
              </q-card>
            </div>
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
import { getCharacterById } from '../services/dragonballApi'

const route = useRoute()
const router = useRouter()

const character = ref(null)
const loading = ref(false)
const error = ref('')

const transformations = computed(() => character.value?.transformations ?? [])

async function fetchCharacter() {
  loading.value = true
  error.value = ''

  try {
    character.value = await getCharacterById(route.params.id)
  } catch (err) {
    error.value = err.message || 'No se pudo cargar el personaje.'
  } finally {
    loading.value = false
  }
}

function goBack() {
  router.back()
}

function goToPlanet(id) {
  if (!id) return

  router.push({
    name: 'planet-detail',
    params: { id },
  })
}

onMounted(fetchCharacter)
</script>

<template>
  <q-page class="db-page">
    <section class="db-container">
      <HeroSection
        title="Planets"
        subtitle="Explora planetas, filtra por nombre o estado de destrucción y revisa sus personajes."
      />

      <SearchBar
        title="Buscar planetas"
        :parameters="filterParameters"
        :options-map="optionsMap"
        :mode="mode"
        :limit="limit"
        @filter-change="handleFilterChange"
        @mode-change="handleModeChange"
        @limit-change="handleLimitChange"
      />

      <q-banner v-if="!loading && !error" class="db-result-banner">
        <strong>{{ planets.length }}</strong>
        planeta(s) mostrado(s)
        <span v-if="mode === 'paginated' && meta?.totalItems"> de {{ meta.totalItems }} </span>
      </q-banner>

      <LoadingState v-if="loading" message="Cargando planetas..." />

      <q-banner v-else-if="error" class="db-error-banner">
        {{ error }}
      </q-banner>

      <CharacterGrid
        v-else
        type="planets"
        :items="planets"
        empty-message="No se encontraron planetas con ese filtro."
        @select="goToPlanet"
      />

      <div v-if="mode === 'paginated' && meta?.totalPages > 1" class="db-pagination">
        <q-pagination
          v-model="page"
          :max="meta.totalPages"
          :max-pages="7"
          boundary-numbers
          direction-links
          color="primary"
        />
      </div>
    </section>
  </q-page>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'

import HeroSection from '../components/dragonball/HeroSection.vue'
import SearchBar from '../components/dragonball/SearchBar.vue'
import CharacterGrid from '../components/dragonball/CharacterGrid.vue'
import LoadingState from '../components/dragonball/LoadingState.vue'

import {
  getAllPlanets,
  getPlanets,
  getUniqueValues,
  normalizeList,
} from '../services/dragonballApi'

const router = useRouter()

const planets = ref([])
const meta = ref(null)
const loading = ref(false)
const error = ref('')

const mode = ref('paginated')
const page = ref(1)
const limit = ref(10)
const filters = ref({})

const optionsMap = ref({
  name: [],
  isDestroyed: ['true', 'false'],
})

const filterParameters = [
  { label: 'Nombre', value: 'name' },
  { label: '¿Está destruido?', value: 'isDestroyed' },
]

async function loadSuggestions() {
  try {
    const allPlanets = await getAllPlanets()

    optionsMap.value = {
      name: getUniqueValues(allPlanets, 'name'),
      isDestroyed: ['true', 'false'],
    }
  } catch (err) {
    console.error('No se pudieron cargar sugerencias:', err)
  }
}

async function fetchPlanets() {
  loading.value = true
  error.value = ''

  try {
    if (mode.value === 'all') {
      const allPlanets = await getAllPlanets(filters.value)

      planets.value = allPlanets
      meta.value = {
        totalItems: allPlanets.length,
        totalPages: 1,
        currentPage: 1,
      }
    } else {
      const data = await getPlanets({
        page: page.value,
        limit: limit.value,
        filters: filters.value,
      })

      planets.value = normalizeList(data)

      meta.value = data?.meta ?? {
        totalItems: planets.value.length,
        totalPages: 1,
        currentPage: page.value,
      }
    }
  } catch (err) {
    error.value = err.message || 'Ocurrió un error al cargar planetas.'
    planets.value = []
    meta.value = null
  } finally {
    loading.value = false
  }
}

function handleFilterChange(newFilters) {
  filters.value = newFilters
  page.value = 1
  fetchPlanets()
}

function handleModeChange(newMode) {
  mode.value = newMode
  page.value = 1
  fetchPlanets()
}

function handleLimitChange(newLimit) {
  limit.value = Number(newLimit)
  page.value = 1
  fetchPlanets()
}

function goToPlanet(id) {
  router.push({
    name: 'planet-detail',
    params: { id },
  })
}

watch(page, () => {
  if (mode.value === 'paginated') {
    fetchPlanets()
  }
})

onMounted(async () => {
  await loadSuggestions()
  await fetchPlanets()
})
</script>

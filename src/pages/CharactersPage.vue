<template>
  <q-page class="db-page">
    <section class="db-container">
      <HeroSection
        title="Characters"
        subtitle="Busca, filtra y navega entre los personajes de Dragon Ball."
      />

      <SearchBar
        title="Buscar personajes"
        :parameters="filterParameters"
        :options-map="optionsMap"
        :mode="mode"
        :limit="limit"
        @filter-change="handleFilterChange"
        @mode-change="handleModeChange"
        @limit-change="handleLimitChange"
      />

      <q-banner v-if="!loading && !error" class="db-result-banner">
        <strong>{{ characters.length }}</strong>
        personaje(s) mostrado(s)
        <span v-if="mode === 'paginated' && meta?.totalItems"> de {{ meta.totalItems }} </span>
      </q-banner>

      <LoadingState v-if="loading" message="Cargando personajes..." />

      <q-banner v-else-if="error" class="db-error-banner">
        {{ error }}
      </q-banner>

      <CharacterGrid
        v-else
        type="characters"
        :items="characters"
        empty-message="No se encontraron personajes con ese filtro."
        @select="goToCharacter"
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
  getAllCharacters,
  getCharacters,
  getUniqueValues,
  normalizeList,
} from '../services/dragonballApi'

const router = useRouter()

const characters = ref([])
const meta = ref(null)
const loading = ref(false)
const error = ref('')

const mode = ref('paginated')
const page = ref(1)
const limit = ref(10)
const filters = ref({})

const optionsMap = ref({
  name: [],
  race: [],
  gender: [],
  affiliation: [],
})

const filterParameters = [
  { label: 'Nombre', value: 'name' },
  { label: 'Raza', value: 'race' },
  { label: 'Género', value: 'gender' },
  { label: 'Afiliación', value: 'affiliation' },
]

async function loadSuggestions() {
  try {
    const allCharacters = await getAllCharacters()

    optionsMap.value = {
      name: getUniqueValues(allCharacters, 'name'),
      race: getUniqueValues(allCharacters, 'race'),
      gender: getUniqueValues(allCharacters, 'gender'),
      affiliation: getUniqueValues(allCharacters, 'affiliation'),
    }
  } catch (err) {
    console.error('No se pudieron cargar sugerencias:', err)
  }
}

async function fetchCharacters() {
  loading.value = true
  error.value = ''

  try {
    if (mode.value === 'all') {
      const allCharacters = await getAllCharacters(filters.value)

      characters.value = allCharacters
      meta.value = {
        totalItems: allCharacters.length,
        totalPages: 1,
        currentPage: 1,
      }
    } else {
      const data = await getCharacters({
        page: page.value,
        limit: limit.value,
        filters: filters.value,
      })

      characters.value = normalizeList(data)

      meta.value = data?.meta ?? {
        totalItems: characters.value.length,
        totalPages: 1,
        currentPage: page.value,
      }
    }
  } catch (err) {
    error.value = err.message || 'Ocurrió un error al cargar personajes.'
    characters.value = []
    meta.value = null
  } finally {
    loading.value = false
  }
}

function handleFilterChange(newFilters) {
  filters.value = newFilters
  page.value = 1
  fetchCharacters()
}

function handleModeChange(newMode) {
  mode.value = newMode
  page.value = 1
  fetchCharacters()
}

function handleLimitChange(newLimit) {
  limit.value = Number(newLimit)
  page.value = 1
  fetchCharacters()
}

function goToCharacter(id) {
  router.push({
    name: 'character-detail',
    params: { id },
  })
}

watch(page, () => {
  if (mode.value === 'paginated') {
    fetchCharacters()
  }
})

onMounted(async () => {
  await loadSuggestions()
  await fetchCharacters()
})
</script>

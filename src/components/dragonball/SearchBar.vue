<template>
  <section class="db-toolbar-panel">
    <div class="db-toolbar-title">
      <h2>{{ title }}</h2>
      <p>Elige un parámetro, escribe y selecciona una sugerencia.</p>
    </div>

    <div class="db-filters-row">
      <q-select
        v-model="selectedParameter"
        class="db-filter-param"
        outlined
        dense
        emit-value
        map-options
        :options="parameters"
        label="Parámetro"
      />

      <div class="db-search-value">
        <q-input
          v-model="searchText"
          outlined
          dense
          clearable
          label="Valor del filtro"
          @focus="focused = true"
          @click="focused = true"
          @update:model-value="focused = true"
          @blur="hideSuggestions"
        />

        <div v-if="showSuggestions" class="db-suggestion-list">
          <button
            v-for="option in filteredSuggestions"
            :key="option"
            type="button"
            @mousedown.prevent="selectSuggestion(option)"
          >
            {{ option }}
          </button>
        </div>
      </div>

      <q-btn outline color="dark" no-caps label="Limpiar" @click="clearFilter" />
    </div>

    <div class="db-mode-row">
      <q-btn-toggle
        v-model="localMode"
        spread
        no-caps
        unelevated
        toggle-color="primary"
        color="grey-3"
        text-color="dark"
        :options="[
          { label: 'Paginado', value: 'paginated' },
          { label: 'Mostrar todo', value: 'all' },
        ]"
      />

      <q-select
        v-if="localMode === 'paginated'"
        v-model="localLimit"
        class="db-limit-select"
        outlined
        dense
        emit-value
        map-options
        label="Por página"
        :options="[
          { label: '5', value: 5 },
          { label: '10', value: 10 },
          { label: '20', value: 20 },
        ]"
      />
    </div>
  </section>
</template>

<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  title: {
    type: String,
    default: 'Buscar',
  },
  parameters: {
    type: Array,
    required: true,
  },
  optionsMap: {
    type: Object,
    default: () => ({}),
  },
  mode: {
    type: String,
    default: 'paginated',
  },
  limit: {
    type: Number,
    default: 10,
  },
})

const emit = defineEmits(['filter-change', 'mode-change', 'limit-change'])

const selectedParameter = ref(props.parameters[0]?.value ?? 'name')
const searchText = ref('')
const focused = ref(false)
const localMode = ref(props.mode)
const localLimit = ref(props.limit)

let debounceTimer = null

const suggestions = computed(() => {
  return props.optionsMap[selectedParameter.value] ?? []
})

const filteredSuggestions = computed(() => {
  const text = (searchText.value || '').toLowerCase().trim()

  if (!text) {
    return suggestions.value
  }

  return suggestions.value.filter((option) => String(option).toLowerCase().includes(text))
})

const showSuggestions = computed(() => {
  return focused.value && filteredSuggestions.value.length > 0
})

function emitFilter() {
  const value = searchText.value?.trim()

  if (!value) {
    emit('filter-change', {})
    return
  }

  emit('filter-change', {
    [selectedParameter.value]: value,
  })
}

function emitFilterDebounced() {
  clearTimeout(debounceTimer)

  debounceTimer = setTimeout(() => {
    emitFilter()
  }, 350)
}

function selectSuggestion(option) {
  searchText.value = String(option)
  focused.value = true
  emitFilter()
}

function hideSuggestions() {
  setTimeout(() => {
    focused.value = false
  }, 120)
}

function clearFilter() {
  searchText.value = ''
  emit('filter-change', {})
}

watch(searchText, () => {
  emitFilterDebounced()
})

watch(selectedParameter, () => {
  searchText.value = ''
  emit('filter-change', {})
})

watch(localMode, (value) => {
  emit('mode-change', value)
})

watch(localLimit, (value) => {
  emit('limit-change', value)
})
</script>

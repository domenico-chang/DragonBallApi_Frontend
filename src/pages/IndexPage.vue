<template>
  <q-page class="db-page">
    <section class="db-container">
      <HeroSection
        title="The Dragon Ball API"
        subtitle="Explora personajes, planetas, transformaciones y datos del universo Dragon Ball usando Vue + Quasar."
      />

      <div class="db-home-actions">
        <q-btn
          color="primary"
          unelevated
          no-caps
          size="lg"
          label="Ver personajes"
          :to="{ name: 'characters' }"
        />

        <q-btn
          color="dark"
          outline
          no-caps
          size="lg"
          label="Ver planetas"
          :to="{ name: 'planets' }"
        />
      </div>
    </section>
  </q-page>
</template>

<script setup>
import HeroSection from '../components/dragonball/HeroSection.vue'
</script>

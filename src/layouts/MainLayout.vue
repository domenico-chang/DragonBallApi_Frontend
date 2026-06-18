<template>
  <q-layout view="hHh lpR fFf" class="db-app">
    <q-header elevated class="db-header">
      <q-toolbar class="db-toolbar">
        <router-link to="/" class="db-brand">
          <img
            class="db-brand-img"
            src="https://web.dragonball-api.com/images-compress/android-icon-192x192.webp"
            alt="Dragon Ball icon"
          />
        </router-link>

        <q-space />

        <div class="db-nav">
          <q-btn flat no-caps label="Characters" :to="{ name: 'characters' }" />
          <q-btn flat no-caps label="Planets" :to="{ name: 'planets' }" />
          <q-btn
            unelevated
            no-caps
            color="primary"
            label="support us"
            href="https://web.dragonball-api.com/support"
            target="_blank"
          />
        </div>
      </q-toolbar>
    </q-header>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>

  <AppFooter />
</template>

<script setup>
import AppFooter from '../components/dragonball/AppFooter.vue'
</script>

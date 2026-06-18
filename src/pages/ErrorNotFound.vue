<template>
  <q-page class="db-page flex flex-center">
    <div class="text-center">
      <h1 class="text-h2 text-weight-bold">404</h1>
      <p class="text-h6">Esta ruta no existe.</p>

      <q-btn
        color="primary"
        no-caps
        label="Volver al inicio"
        :to="{ name: 'home' }"
      />
    </div>
  </q-page>
</template>
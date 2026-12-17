<script setup>
defineProps({
  experiencia: Object,

})
</script>

<template>
  <h2>{{ experiencia.titulo }}</h2>
  <p>{{ experiencia.puesto }}</p>
  <ul v-for="descripcion in experiencia.descripcion" :key="descripcion">
    <li>{{ descripcion.exp  }}</li>

  </ul>

</template>

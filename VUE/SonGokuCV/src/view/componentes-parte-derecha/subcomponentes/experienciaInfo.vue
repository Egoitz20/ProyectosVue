<script setup>
defineProps({
  experiencia: Object,

})
</script>

<template>
  <h3>{{ experiencia.titulo }}</h3>
  <p>{{ experiencia.puesto }}</p>
  <ul v-for="descripcion in experiencia.descripcion" :key="descripcion">
    <li>{{ descripcion.exp  }}</li>

  </ul>

</template>

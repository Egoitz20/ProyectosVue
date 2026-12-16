<script setup>
defineProps({
  title: String,
  datosPersonales: Object,
})
</script>

<template>
  <h2>{{ title }}</h2>
  <h3>UBICACIÓN</h3>
  <p>{{ datosPersonales.Ubicacion }}</p>
  <h3>ESPECIE</h3>
  <p>{{ datosPersonales.Especie }}</p>
  <h3>NACIMIENTO</h3>
  <p>{{ datosPersonales.Nacimiento }}</p>
  <h3>ESPECIALIDAD</h3>
  <p>{{ datosPersonales.Especialidad }}</p>
</template>

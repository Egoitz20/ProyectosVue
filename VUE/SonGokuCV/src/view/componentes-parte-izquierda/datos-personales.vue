<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: String,
  datosPersonales: Object,
  ubicacion: Object,
})

// Se usa computed ya que devuelve una variable reactiva
const ubiFiltro = computed(() => {
  // 1 - .filter recorre un array y devueleve un nuevo array si se cumple la condiciónç
  // 2- " (ubi) " es el objeto del array como si fuera la :key de un for
  const filtro = props.ubicacion.filter((ubi) => ubi.nombre === 'Monte Paoz Tierra')

  return filtro
})
</script>

<template>
  <h2>{{ title }}</h2>
  <h3>UBICACIÓN</h3>
  <p v-for="ubi in ubiFiltro" :key="ubi.nombre">
    {{ ubi.nombre }}
  </p>
  <h3>ESPECIE</h3>
  <p>{{ datosPersonales.Especie }}</p>
  <h3>NACIMIENTO</h3>
  <p>{{ datosPersonales.Nacimiento }}</p>
  <h3>ESPECIALIDAD</h3>
  <p>{{ datosPersonales.Especialidad }}</p>
  <hr />
</template>

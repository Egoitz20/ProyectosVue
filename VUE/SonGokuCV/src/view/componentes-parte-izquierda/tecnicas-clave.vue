<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: String,
  tecnicas: Object,
  transformaciones: Object,
})

// Se usa computed ya que devuelve una variable reactiva
const transformacionesFiltradas = computed(() => {
  // 1 - .filter recorre un array y devueleve un nuevo array si se cumple la condiciónç
  // 2- " (transform) " es el objeto del array como si fuera la :key de un for
  const filtro = props.transformaciones.filter(
    (transform) => transform.nombre === 'Kaio-Ken' || transform.nombre === 'Ultra Instinct',
  )

  return filtro
})
</script>

<template>
  <h2>{{ title }}</h2>
  <p v-for="tecnica in tecnicas" :key="tecnica.nombre">
    {{ tecnica.nombre }}
  </p>
  <p v-for="transform in transformacionesFiltradas" :key="transform.nombre">
    {{ transform.nombre }}
  </p>
  <hr />
</template>

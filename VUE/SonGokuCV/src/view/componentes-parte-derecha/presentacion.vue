<script setup>
defineProps({
  title: Object,
  nombre: Object,
  datos: Object,
  disponibilidad: Object,
  ubicaciones: Object,
})

const rutaImagen = '../../../public/img/mountain.png'
</script>

<template>
  <h6>{{ title }}</h6>
  <h1>{{ nombre }}</h1>
  <p v-for="dato in datos" :key="dato.descripcion">
    {{ dato.descripcion }}
  </p>

  <p v-for="ubicacion in ubicaciones" :key="ubicacion.nombre">
    {{ ubicacion.nombre }}
  </p>

  <p>{{ disponibilidad }}</p>

  <img v-bind:src="rutaImagen" v-bind:alt="fondo" />
</template>

<script setup>
defineProps({
  title: String,
  idiomas: Object,
})
</script>

<template>
  <h2>{{ title }}</h2>

  <p v-for="len in idiomas" :key="len.nombre">
    {{ len.nombre }}
    {{ len.nivel }}
  </p>
  <hr />
</template>

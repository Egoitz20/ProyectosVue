<script setup>
defineProps({
  title: String,
  competencias: Object,
})
</script>

<template>
  <h2>{{ title }}</h2>
  <p v-for="competencia in competencias" :key="competencia.nombre">
    {{ competencia.nombre }} {{ competencia.valor }}
  </p>
  <hr />
</template>

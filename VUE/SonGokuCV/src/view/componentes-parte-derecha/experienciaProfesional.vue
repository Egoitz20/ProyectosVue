<script setup>
import ExperienciaInfo from './subcomponentes/experienciaInfo.vue'

defineProps({
  experiencias: Object,
})
</script>

<template>
  <h2>{{ experiencias.titulo }}</h2>
  <div v-for="experiencia in experiencias.trabajos" :key="experiencia.titulo">
    <ExperienciaInfo :experiencia="experiencia" />
  </div>
</template>

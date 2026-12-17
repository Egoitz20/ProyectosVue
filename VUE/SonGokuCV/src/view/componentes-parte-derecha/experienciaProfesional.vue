<script setup>
import ExperienciaInfo from './subcomponentes/experienciaInfo.vue'

defineProps({
  experiencias: Object,
})
</script>

<template>
  <p>{{ experiencias.titulo }}</p>
  <div v-for="experiencia in experiencias.trabajos" :key="experiencia.titulo">
    <ExperienciaInfo :experiencia="experiencia" />
  </div>
</template>

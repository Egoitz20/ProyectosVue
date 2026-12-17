<script setup>
defineProps({
  titulo: Object,
  introduccion: Object,
  descripcion: Object,
})
</script>

<template>
  <h6>{{ titulo }}</h6>
  <p>{{ introduccion }}</p>
  <p>{{ descripcion }}</p>
</template>

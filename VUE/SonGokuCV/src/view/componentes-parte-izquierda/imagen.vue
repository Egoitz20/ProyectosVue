<script setup>
const rutaImagen = '../../../public/img/goku-avatar.jpg'
</script>

<template>
  <img v-bind:src="rutaImagen" v-bind:alt="avatar" />
</template>

<!-- src/componentes/listadoTareas.vue -->

<script setup>
import { useRouter } from 'vue-router'
import { useTareas } from '@/js/tareas'

const { listaTarea } = useTareas()
const router = useRouter()

function irNuevaTarea() {
  router.push('/new')
}
</script>

<template>
  <h2>Listado Tareas</h2>

  <table>
    <thead>
      <tr>
        <th>Izena</th>
        <th>Textua</th>
        <th>Data Amaiera</th>
        <th>Eginda</th>
        <th>Mota</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="tarea in listaTarea" :key="tarea.id">
        <td>{{ tarea.nombre }}</td>
        <td>{{ tarea.descripción }}</td>
        <td>{{ tarea.fechaFin }}</td>
        <td>
          <input type="checkbox" v-model="tarea.realizado" />
        </td>
        <td>{{ tarea.tipo }}</td>
      </tr>
    </tbody>
  </table>

  <br />
  <button @click="irNuevaTarea">Ataza berria</button>
</template>

<style scoped>
th,
td {
  border: 1px solid black;
}
</style>

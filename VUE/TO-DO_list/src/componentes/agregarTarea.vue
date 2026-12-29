<!-- src/componentes/agregarTarea.vue -->
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTareas } from '@/js/tareas'

const { agregarTarea } = useTareas()
const router = useRouter()

const nombre = ref('')
const descripcion = ref('')
const fechaFin = ref('')
const opcion = ref('Ez')
const tipo = ref('')

const nombresTipo = {
  P: 'Pertsonala',
  EL: 'Etxeko Lana',
  K: 'Kirola',
  C: 'Cita',
  O: 'Ozioa',
}

function obtenerDatosForm() {
  agregarTarea({
    nombre: nombre.value,
    descripcion: descripcion.value,
    fechaFin: fechaFin.value,
    realizado: opcion.value === 'Bai',
    tipo: nombresTipo[tipo.value] || tipo.value,
  })

  router.push('/')
}

function irHome() {
  router.push('/')
}
</script>

<template>
  <h2>Agregar Tarea</h2>

  <form @submit.prevent="obtenerDatosForm">
    <input type="text" v-model="nombre" id="nombre" placeholder="Izena..." required />
    <br />

    <input type="text" v-model="descripcion" id="descripcion" placeholder="Textua..." required />
    <br />

    <input type="date" v-model="fechaFin" id="fechaFin" required />
    <br />

    <label>Ataza eginda? : </label>
    <input type="radio" v-model="opcion" value="Bai" id="opcion-si" />
    <label for="opcion-si">Bai</label>

    <input type="radio" v-model="opcion" value="Ez" id="opcion-no" />
    <label for="opcion-no">Ez</label>
    <br />

    <select v-model="tipo" id="tipo">
      <option value="">-- ... --</option>
      <option value="P">Pertsonala</option>
      <option value="EL">Etxeko Lana</option>
      <option value="K">Kirola</option>
      <option value="C">Cita</option>
      <option value="O">Ozioa</option>
    </select>
    <br />

    <input type="submit" value="Bidali" />
  </form>

  <br /><br />
  <button @click="irHome">Itzuli</button>
</template>

<style scoped></style>

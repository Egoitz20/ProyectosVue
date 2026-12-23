<script setup>
import { ref } from 'vue'

const nombre = ref('')
const descripcion = ref('')
const fechaFin = ref('')
const opcion = ref('')
const tipo = ref('')

const datosGuardados = ref([])

function obtenerDatosForm() {
    datosGuardados.value = [
        nombre.value,
        descripcion.value, 
        fechaFin.value, 
        opcion.value, 
        tipo.value
    ]
}

</script>

<template>

    <h1>Agregar Tarea</h1>

    <!-- Evita que la página se recargue al enviar-->
    <form @submit.prevent="obtenerDatosForm">
        <input type="text" v-model="nombre"  id="nombre" placeholder="Izena...">
        <br>
        <input type="text" v-model="descripcion" id="descripcion" placeholder="Textua...">
        <br>
        <input type="date" v-model="fechaFin" id="fechaFin">
        <br>
        <input type="radio" v-model="opcion" value="Bai" id="opcion-si">
        <label>Bai</label>
        <input type="radio" v-model="opcion" value="Ez" id="opcion-no">
        <label>Ez</label>
        <br>
        <select v-model="tipo" id="tipo">
            <option value="">-- ... --</option>
            <option value="E">Erraza</option>
            <option value="N">Normala</option>
            <option value="S">Saia</option>
            <option value="OS">Oso Saia</option>
        </select>
        <br>
        <input type="submit" value="Bidali">
    </form>

<p v-if="datosGuardados.length > 0">
    {{ datosGuardados }}
</p>
    

</template>

<style scoped>

</style>
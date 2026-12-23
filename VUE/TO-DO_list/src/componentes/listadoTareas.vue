<script setup>

const listaTarea = [
    { 
        id: 1, 
        nombre: 'Crear el array para las tareas', 
        descripción: 'Se creara un array donde se almacenaran todas las tareas disponibles', 
        fechaFin: '12/12/2027',
        realizado: true, 
        tipo: 'Normal' 
    }, 
     { 
        id: 2, 
        nombre: 'Crear una descripcion asociada a esa tarea', 
        descripción: 'Agregación de descripciones', 
        fechaFin: '12/12/2025', 
        realizado: true, 
        tipo: 'Dificil' 
    }, 
     { 
        id: 3, 
        nombre: 'Exponer un calendario y poner la fecha fin', 
        descripción: 'Calendarios realizados', 
        fechaFin: '12/08/2026', 
        realizado: false, 
        tipo: 'Facil' 
    }, 
     { 
        id: 4, 
        nombre: 'Configurar si se ha realizado o no la tarea', 
        descripción: 'Tarjetas realizadas', 
        fechaFin: '12/12/2029', 
        realizado: true, 
        tipo: 'Imposible' 
    }, 
     { 
        id: 5, 
        nombre: 'asignar el tipo de tarea', 
        descripción: 'Información del tipo de tarea', 
        fechaFin: '13/05/2024', 
        realizado: false, 
        tipo: 'Normal' 
    }, 
    
 ]


</script>

<template>

    <h1>Listado Tereas</h1>
 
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
                <td> {{ tarea.nombre }} </td>
                <td> {{ tarea.descripción }} </td>
                <td> {{ tarea.fechaFin }} </td>
                <td> {{ tarea.realizado }} </td>
                <td> {{ tarea.tipo }} </td>
            </tr>
        </tbody>
    </table>


</template>

<style scoped>
th, td  {
    border: 1px solid black;
}

</style>
<script setup>

</script>

<template>

    <h1>Agregar Tarea</h1>

    <form action="">
        <input type="text" name="nombre" id="nombre" placeholder="Izena...">
        <br>
        <input type="text" name="descripcion" id="descripcion" placeholder="Textua...">
        <br>
        <input type="date" name="fechaFin" id="fechaFin">
        <br>
        <input type="radio" name="opcion" id="opcion-si">
        <label>Bai</label>
        <input type="radio" name="opcion" id="opcion-no">
        <label>Ez</label>
        <br>
        <select name="tipo" id="tipo">
            <option value="">-- ... --</option>
            <option value="E">Erraza</option>
            <option value="N">Normala</option>
            <option value="S">Saia</option>
            <option value="OS">Oso Saia</option>
        </select>
    </form>

</template>

<style scoped>

</style>
<script setup>
import Competencias from './componentes-parte-izquierda/competencias.vue'
import DatosPersonales from './componentes-parte-izquierda/datos-personales.vue'
// import DatosInfo from './componentes-parte-izquierda/datosInfo.vue'
import Imagen from './componentes-parte-izquierda/imagen.vue'

const cvDatos = {
  Nombre: 'Son Goku',
  Eslogan: '«Siempre hay alguien más fuerte. Por eso nunca dejo de entrenar.»',
  Disponibilidad: 'Disponibilidad inmediata',

  /* apartados: [
    { nombre: 'Datos Personales', data: [{ Ubicacion: 'Monte Paoz Tierra' }] },
    {
      nombre: 'Comepetencias',
    },
  ],
  */

  'Datos Titulo': [
    {
      'Dato-1': 'Guerrero Saiyan · ',
      'Dato-2': 'Maestro de Artes Marciales · ',
      'Dato-3': 'Defensor de la Tierra',
    },
  ],
  'Datos Personales': {
    Ubicacion: 'Monte Paoz Tierra',
    'Ubicacion-2': 'Planeta Tierra',
    Especie: 'Saiyan',
    Nacimiento: 'Año 737',
    Especialidad: 'Artes Marciales',
  },

  Competencias: {
    atributos: [
      { nombre: 'Artes Marciales', valor: '1/5' },
      { nombre: 'Control del KI', valor: '2/5' },
      { nombre: 'Velocidad', valor: '3/5' },
      { nombre: 'Reflejos', valor: '4/5' },
      { nombre: 'Trabajo en equipo', valor: '5/5' },
      { nombre: 'Estrategia', valor: '5/5' },
    ],
  },
  /* Competencia:
    {
      'Artes marciales': '5/5',
      'Control del KI': '5/5',
      Velocidad: '5/5',
      Reflejos: '5/5',
      'Trabajo en equipo': '4/5',
      Estrategia: '4/5',
    },*/

  'Tecnicas Clave': [
    { nombre: 'Genkidama' },
    { nombre: 'Kaio-ken' },
    { nombre: 'Kamehameha' },
    { nombre: 'Shunkan Ido' },
    { nombre: 'Ultra Instinct' },
  ],
  Transformaciones: [
    {
      'Transformación-1': 'Super Saiyan',
      'Transformación-2': 'Super Saiyan Blue',
      'Transformación-3': 'KI divino',
    },
  ],
  Idiomas: [
    {
      'Idioma-1': 'Idioma de la Tierra',
      'Idioma-2': 'Idioma Saiyan',
    },
  ],
}
</script>

<template>
  <!-- {{ cvDatos }} -->
  <!-- <DatosInfo :data="cvDatos.apartados[0]" /> -->

  <!-- __________INICIO Parte izquierda del CV INICIO__________ -->
  <Imagen />
  <DatosPersonales title="DATOS PERSONALES" :datosPersonales="cvDatos['Datos Personales']" />
  <Competencias title="COMPETENCIAS" :competencias="cvDatos.Competencias.atributos" />
  <!-- __________FIN Parte izquierda del CV FIN__________ -->
</template>

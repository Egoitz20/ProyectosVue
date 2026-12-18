<script setup>
import experienciaProfesional from './componentes-parte-derecha/experienciaProfesional.vue'
import Perfil from './componentes-parte-derecha/perfil.vue'
import Presentacion from './componentes-parte-derecha/presentacion.vue'
import Competencias from './componentes-parte-izquierda/competencias.vue'
import DatosPersonales from './componentes-parte-izquierda/datos-personales.vue'
import Eslogan from './componentes-parte-izquierda/eslogan.vue'
import Idiomas from './componentes-parte-izquierda/idiomas.vue'
// import DatosInfo from './componentes-parte-izquierda/datosInfo.vue'
import Imagen from './componentes-parte-izquierda/imagen.vue'
import TecnicasClave from './componentes-parte-izquierda/tecnicas-clave.vue'

const cvDatos = {
  Nombre: 'Son Goku',
  Documento: 'CURRICULUM VITAE · ARTES MARCIALES',
  Eslogan: '«Siempre hay alguien más fuerte. Por eso nunca dejo de entrenar.»',
  Disponibilidad: 'Disponibilidad inmediata',

  /* apartados: [
    { nombre: 'Datos Personales', data: [{ Ubicacion: 'Monte Paoz Tierra' }] },
    {
      nombre: 'Comepetencias',
    },
  ],
  */

  /*
  'Datos Titulo': [
    {
      'Dato-1': 'Guerrero Saiyan · ',
      'Dato-2': 'Maestro de Artes Marciales · ',
      'Dato-3': 'Defensor de la Tierra',
    },
  ], */

  'Datos Titulo': {
    datos: [
      { descripcion: 'Guerrero Saiyan · ' },
      { descripcion: 'Maestro de Artes Marciales · ' },
      { descripcion: 'Defensor de la Tierra' },
    ],
  },

  'Datos Personales': {
    Ubicaciones: [{ nombre: 'Monte Paoz Tierra' }, { nombre: 'Planeta Tierra' }],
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

  Habilidades: {
    tecnicas: [{ nombre: 'Genkidama' }, { nombre: 'Kamehameha' }, { nombre: 'Shunkan Ido' }],
    transformaciones: [
      { nombre: 'Kaio-Ken' },
      { nombre: 'Ultra Instinct' },
      { nombre: 'Super Saiyan' },
      { nombre: 'Super Saiyan Blue' },
      { nombre: 'KI divino' },
    ],
  },

  Idiomas: {
    idioma: [
      { nombre: 'Idioma de la Tierra', nivel: 'Nativo' },
      { nombre: 'Idioma Saiyan', nivel: 'Nativo' },
    ],
  },

  Perfil: [
    { titulo: 'PERFIL PROFESIONAL' },
    { introduccion: 'Guerrero orientado a la superación' },
    {
      descripcion:
        'Especialista en combate cuerpo a cuerpo, control del Ki y defensa planetaria. Experiencia en enfrentamientos de máxima exigencia y participación en torneos oficiales. Destaca por su aprendizaje rápido, adaptación en combate y capacidad para superar sus propios límites.',
    },
  ],

  Experiencias: {
    titulo: 'Experiencia profesional',
    trabajos: [
      {
        titulo: 'Defensor de la Tierra',
        puesto: 'Tierra · Año 737 — Actualidad',
        descripcion: [
          { exp: 'Protección de la Tierra frente a amenazas externas.' },
          { exp: 'Combate contra enemigos de nivel planetario y universal.' },
          { exp: 'Entrenamiento continuo y desarrollo de nuevas técnicas.' },
          { exp: 'Trabajo en equipo con los Guerreros Z.' },
        ],
        estado: 'Puesto Actual',
      },
      {
        titulo: 'Guerrero Saiyan',
        puesto: 'Planeta Vegeta / Tierra · Experiencia previa',
        descripcion: [
          { exp: 'Entrenamiento físico y dominio progresivo del Ki.' },
          { exp: 'Experiencia frente a adversarios de dificultad extrema.' },
        ],
        estado: 'Alta exigencia',
      },
      {
        titulo: 'Competidor — Tenkaichi Budokai',
        puesto: 'Tierra · 21.º, 22.º y 23.º ediciones',
        descripcion: [
          { exp: '21.º: subcampeón tras enfrentarse a Jackie Chun.' },
          { exp: '22.º: semifinalista y tercer puesto del torneo.' },
          { exp: '23.º: campeón tras derrotar a Piccolo Jr. en la final.' },
        ],
        estado: 'Campeón',
      },
    ],
  },
}
</script>

<template>
  <!-- {{ cvDatos }} -->
  <!-- <DatosInfo :data="cvDatos.apartados[0]" /> -->
  <div class="d-flex flex-row mb-2">
    <!-- __________INICIO Parte izquierda del CV INICIO__________ -->
    <div class="p-2 bg-primary-subtle">
      <Imagen />
      <DatosPersonales
        title="DATOS PERSONALES"
        :datosPersonales="cvDatos['Datos Personales']"
        :ubicacion="cvDatos['Datos Personales'].Ubicaciones"
      />
      <Competencias title="COMPETENCIAS" :competencias="cvDatos.Competencias.atributos" />
      <TecnicasClave
        title="TÉCNICAS CLAVE"
        :tecnicas="cvDatos.Habilidades.tecnicas"
        :transformaciones="cvDatos.Habilidades.transformaciones"
      />
      <Idiomas title="IDIOMAS" :idiomas="cvDatos.Idiomas.idioma" />
      <Eslogan :eslogan="cvDatos.Eslogan" :nombre="cvDatos.Nombre" />
    </div>
    <!-- __________FIN Parte izquierda del CV FIN__________ -->

    <!--************************************************************************ -->
    <!--************************************************************************ -->
    <!--************************************************************************ -->

    <!-- __________INICIO Parte derecha del CV INICIO__________ -->
    <div class="p-2">
      <Presentacion
        :title="cvDatos.Documento"
        :nombre="cvDatos.Nombre"
        :datos="cvDatos['Datos Titulo'].datos"
        :disponibilidad="cvDatos.Disponibilidad"
        :ubicaciones="cvDatos['Datos Personales'].Ubicaciones"
      />

      <Perfil
        :titulo="cvDatos.Perfil[0].titulo"
        :introduccion="cvDatos.Perfil[1].introduccion"
        :descripcion="cvDatos.Perfil[2].descripcion"
      />

      <experienciaProfesional :experiencias="cvDatos.Experiencias" />
    </div>

    <!-- __________FIN Parte derecha del CV FIN__________ -->
  </div>
</template>

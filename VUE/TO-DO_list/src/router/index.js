// src/router/index.js

import { createRouter, createWebHistory } from 'vue-router'

import ListadoTareas from '@/componentes/listadoTareas.vue'
import AgregarTarea from '@/componentes/agregarTarea.vue'

const routes = [
  {
    path: '/',
    component: ListadoTareas,
  },
  {
    path: '/new',
    component: AgregarTarea,
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router

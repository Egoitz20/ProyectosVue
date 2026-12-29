import { ref, watch } from 'vue'

const tareasIniciales = [
  {
    nombre: 'Sacar al perro',
    descripcion: 'Se sacara al perro durante 15 minutos',
    fechaFin: '12/12/2027',
    realizado: false,
    tipo: 'Personal',
  },
  {
    nombre: 'Hacer los ejercicios de matematicas',
    descripcion: 'Aprender a multpicar y a dividir',
    fechaFin: '12/12/2025',
    realizado: false,
    tipo: 'Tareas de clase',
  },
  {
    nombre: 'Ir a entrenar',
    descripcion: 'Se ra al gimnasio durante 2 horas',
    fechaFin: '12/08/2026',
    realizado: false,
    tipo: 'Deporte',
  },
  {
    nombre: 'Comprar rosas a Lucia',
    descripcion: 'Lucia saldra de la carcel y para recibirla habra que comprarla rosas',
    fechaFin: '12/12/2029',
    realizado: false,
    tipo: 'Cita',
  },
  {
    nombre: 'Jugar al billar con los amigos',
    descripcion: 'Se queda en el bar para jugar con los amigos al billar',
    fechaFin: '13/05/2024',
    realizado: false,
    tipo: 'Ocio',
  },
]

// Carga desde localStorage si existe, o usa las iniciales
const listaTarea = ref(JSON.parse(localStorage.getItem('tareas')) || tareasIniciales)

// Guarda automáticamente cada vez que cambie la lista (al añadir o marcar checkbox)
watch(
  listaTarea,
  (nuevasTareas) => {
    localStorage.setItem('tareas', JSON.stringify(nuevasTareas))
  },
  { deep: true },
)

export function useTareas() {
  function agregarTarea(nuevaTarea) {
    listaTarea.value.push({
    ...nuevaTarea,
    })
  }

  return {
    listaTarea,
    agregarTarea,
  }
}

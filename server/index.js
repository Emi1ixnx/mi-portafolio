import express from 'express'

const app = express()
const PUERTO = 3001

const proyectos = [
  { id: 1, nombre: 'NexusTI', descripcion: 'Panel de servidores con Bootstrap' },
  { id: 2, nombre: 'Mi portafolio', descripcion: 'Esta página, hecha con React' },
  { id: 3, nombre: 'Tarea de programación', descripcion: 'Aplicación web para gestionar tareas'},
  { id: 4, nombre: 'Calculadora', descripcion: 'Calculadora simple hecha con HTML, CSS y JS' },
]

app.get('/api/proyectos', (req, res) => {
  res.json(proyectos)
})

app.listen(PUERTO, () => {
  console.log(`Servidor listo en http://localhost:${PUERTO}`)
})
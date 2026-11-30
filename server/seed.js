import mongoose from 'mongoose'
import Proyecto from './models/Proyecto.js'

await mongoose.connect(process.env.MONGODB_URI)

await Proyecto.deleteMany()
await Proyecto.insertMany([
  { nombre: 'NexusTI', descripcion: 'Panel de servidores con Bootstrap' },
  { nombre: 'Mi portafolio', descripcion: 'Esta página, hecha con React' },
])

console.log('Proyectos guardados')
await mongoose.disconnect()
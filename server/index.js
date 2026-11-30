import express from 'express'
import mongoose from 'mongoose'
import Proyecto from './models/Proyecto.js'

const app = express()
const PUERTO = 3001

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Conectado a MongoDB'))
  .catch(err => console.error('Error de conexión:', err.message))


app.get('/api/proyectos', async (req, res) => {
  try {
    const proyectos = await Proyecto.find()
    res.json(proyectos)
  } catch (err) {
    res.status(500).json({ error: 'No se pudieron leer los proyectos' })
  }
})

app.listen(PUERTO, () => {
  console.log(`Servidor listo en http://localhost:${PUERTO}`)
})
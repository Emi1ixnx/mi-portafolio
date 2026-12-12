import express from 'express'
import mongoose from 'mongoose'
import Proyecto from './models/Proyecto.js'
import Mensaje from './models/Mensaje.js'

const app = express()
const PUERTO = 3001

app.use(express.json())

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

app.post('/api/contacto', async (req, res) => {
  try {
    const { nombre, correo, mensaje } = req.body
    if (!nombre || !correo || !mensaje) {
      return res.status(400).json({ error: 'Faltan datos' })
    }
    await Mensaje.create({ nombre, correo, mensaje })
    res.status(201).json({ ok: true })
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: 'Datos inválidos' })
    }
    res.status(500).json({ error: 'No se pudo guardar el mensaje' })
  }
})

app.listen(PUERTO, () => {
  console.log(`Servidor listo en http://localhost:${PUERTO}`)
})
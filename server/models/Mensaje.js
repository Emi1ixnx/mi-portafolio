import mongoose from 'mongoose'

const mensajeSchema = new mongoose.Schema({
    nombre: { type: String, required: true, trim: true, maxlength: 80 },
    correo: { type: String, required: true, trim: true, maxlength: 120 },
    mensaje: { type: String, required: true, trim: true, maxlength: 1000 },
    fecha: { type: Date, default: Date.now },
})

export default mongoose.model('Mensaje', mensajeSchema)
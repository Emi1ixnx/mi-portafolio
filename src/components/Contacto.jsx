import { useState } from 'react'

function Contacto() {
    const [datos, setDatos] = useState({ nombre: '', correo: '', mensaje: '' })
    const [estado, setEstado] = useState('')

    function cambiar(e) {
        setDatos({ ...datos, [e.target.name]: e.target.value })
    }

    async function enviar(e) {
        e.preventDefault()
        setEstado('Enviando...')
        try {
            const res = await fetch('/api/contacto', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos),
            })
            if (!res.ok) throw new Error()
            setDatos({ nombre: '', correo: '', mensaje: '' })
            setEstado('Mensaje enviado, gracias')
        } catch {
            setEstado('No se pudo enviar. Intenta de nuevo')
        }
    }

    return (
        <section id="contacto" className="py-5">
            <h2>Contacto</h2>
            <form onSubmit={enviar} className="col-md-6">
                <div className="mb-3">
                    <label htmlFor="nombre" className="form-label">Nombre</label>
                    <input id="nombre" name="nombre" className="form-control"
                        value={datos.nombre} onChange={cambiar} required maxLength={80} />
                </div>
                <div className="mb-3">
                    <label htmlFor="correo" className="form-label">Correo</label>
                    <input id="correo" name="correo" type="email" className="form-control"
                        value={datos.correo} onChange={cambiar} required maxLength={120} />
                </div>
                <div className="mb-3">
                    <label htmlFor="mensaje" className="form-label">Mensaje</label>
                    <textarea id="mensaje" name="mensaje" rows="4" className="form-control"
                        value={datos.mensaje} onChange={cambiar} required maxLength={1000} />
                </div>
                <button type="submit" className="btn btn-primary">Enviar</button>
                <p className="mt-3">{estado}</p>
            </form>
        </section>
    )
}

export default Contacto
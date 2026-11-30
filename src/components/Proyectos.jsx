import { useState, useEffect } from 'react'
import Proyecto from './Proyecto'

function Proyectos() {
  const [proyectos, setProyectos] = useState([])

  useEffect(() => {
    fetch('/api/proyectos')
      .then(res => res.json())
      .then(datos => setProyectos(datos))
  }, [])

  return (
    <section id="proyectos" className="py-5">
      <h2>Proyectos</h2>
      <div className="row g-4">
        {proyectos.map(p => (
          <Proyecto key={p._id} nombre={p.nombre} descripcion={p.descripcion} />
        ))}
      </div>
    </section>
  )
}

export default Proyectos
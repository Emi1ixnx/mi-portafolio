import Proyecto from './Proyecto'

const proyectos = [
  { id: 1, nombre: 'NexusTI', descripcion: 'Panel de servidores con Bootstrap' },
  { id: 2, nombre: 'Mi portafolio', descripcion: 'Esta página, hecha con React' },
  { id: 3, nombre: 'Tarea de programación', descripcion: 'Aplicación web para gestionar tareas'}
]

function Proyectos() {
  return (
    <section id="proyectos" className="py-5">
      <h2>Proyectos</h2>
      <div className="row g-4">
        {proyectos.map(p => (
          <Proyecto key={p.id} nombre={p.nombre} descripcion={p.descripcion} />
        ))}
      </div>
    </section>
  )
}

export default Proyectos
function Proyecto({ nombre, descripcion }) {
  return (
    <div className="col-md-4">
      <div className="card h-100">
        <div className="card-body">
          <h3 className="card-title h5">{nombre}</h3>
          <p className="card-text">{descripcion}</p>
        </div>
      </div>
    </div>
  )
}

export default Proyecto
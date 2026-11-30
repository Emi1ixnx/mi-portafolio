function Navbar() {
  return (
    <nav className="navbar bg-body-tertiary">
      <div className="container">
        <a className="navbar-brand" href="#inicio">Emiliano Aguilar</a>
        <div className="navbar-nav flex-row gap-3">
          <a className="nav-link" href="#proyectos">Proyectos</a>
          <a className="nav-link" href="#contacto">Contacto</a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar